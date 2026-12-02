/**
 * Billing idempotency — the billing function's claim-and-replay
 * layer (supabase/functions/billing/index.ts, withIdempotency),
 * exercised end to end with the provider and the database faked,
 * on the exact harness of billingCancelHandler.test.ts: the REAL
 * source is transpiled, its two imports are swapped for the real
 * billing-core plus fake Supabase clients, and the real request
 * dispatcher is driven. fetch is stubbed throughout: no live
 * Razorpay call is ever made.
 *
 * What is pinned:
 *   · the same key sent twice runs the provider call EXACTLY once —
 *     the second answer is the stored replay, byte-identical;
 *   · a different key is a different intent and runs again;
 *   · a claim row still in flight (response_status NULL) answers
 *     409 in_progress and never reaches the provider;
 *   · a request with NO key behaves exactly as before.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { afterEach, describe, expect, it, vi } from "vitest";
import * as ts from "typescript";

import * as billingCore from "../../../supabase/functions/billing/billing-core";

const INDEX_SOURCE = readFileSync(
  fileURLToPath(new URL("../../../supabase/functions/billing/index.ts", import.meta.url)),
  "utf8",
);

/* The names index.ts imports from ./billing-core.ts, in the order
   they are handed to the evaluated module below. This list is FIXED
   (billingCancelHandler.test.ts pins the same one): the
   idempotency layer must live inside index.ts and import nothing
   new from billing-core. */
const CORE_NAMES = [
  "buildOrderBody",
  "buildPlanBody",
  "checkoutConfigured",
  "isOrderAmountValid",
  "mapRazorpayEvent",
  "ordersConfigured",
  "parseCheckoutRequest",
  "parseVerifyRequest",
  "planIdFor",
  "planKeyFor",
  "razorpayConfigFromEnv",
  "subscriptionConfigured",
  "trackingRowForEvent",
  "verifyPaymentSignature",
  "verifyRazorpaySignature",
  "webhookConfigured",
  "webhookEventKey",
] as const;

const USER_ID = "11111111-2222-3333-4444-555555555555";
const ANON_KEY = "anon-key-for-tests";
const SERVICE_KEY = "service-key-for-tests";

const ENV: Record<string, string> = {
  SUPABASE_URL: "https://example.supabase.co",
  SUPABASE_ANON_KEY: ANON_KEY,
  SUPABASE_SERVICE_ROLE_KEY: SERVICE_KEY,
  RAZORPAY_KEY_ID: "rzp_test_123",
  RAZORPAY_KEY_SECRET: "test-secret",
  RAZORPAY_WEBHOOK_SECRET: "whsec_test",
  RAZORPAY_PLAN_PREMIUM_MONTHLY: "plan_pm",
  RAZORPAY_PLAN_PREMIUM_YEARLY: "plan_py",
  RAZORPAY_PLAN_PREMIUM_PLUS_MONTHLY: "plan_qm",
  RAZORPAY_PLAN_PREMIUM_PLUS_YEARLY: "plan_qy",
};

const KEY_A = "3f6b0f62-1c6a-4c5f-9d8e-2a7b4c5d6e7f";
const KEY_B = "9a8b7c6d-5e4f-4a3b-2c1d-0e9f8a7b6c5d";

interface IdemRow {
  user_id: string;
  idempotency_key: string;
  action: string;
  response_status: number | null;
  response_body: unknown;
}

interface Records {
  fetches: { url: string; method: string | undefined; body?: unknown }[];
  idemRows: IdemRow[];
}

type ServeHandler = (req: Request) => Promise<Response>;

/** A thenable query-chain fake for billing_idempotency_keys over an
    in-memory row array: select…eq…eq…maybeSingle, insert (with the
    unique-pair violation as a 23505), update…eq…eq and
    delete…eq…eq — the exact builder shapes index.ts uses. */
function idemTable(records: Records) {
  const matches = (row: IdemRow, filters: Record<string, unknown>) =>
    Object.entries(filters).every(
      ([col, val]) => (row as unknown as Record<string, unknown>)[col] === val,
    );
  const selectChain = () => {
    const filters: Record<string, unknown> = {};
    const builder: Record<string, unknown> = {
      eq: (col: string, val: unknown) => {
        filters[col] = val;
        return builder;
      },
      maybeSingle: async () => {
        const row = records.idemRows.find((r) => matches(r, filters));
        return { data: row ? { ...row } : null, error: null };
      },
    };
    return builder;
  };
  return {
    select: () => selectChain(),
    insert: async (row: Omit<IdemRow, "response_status" | "response_body">) => {
      const dupe = records.idemRows.some(
        (r) => r.user_id === row.user_id && r.idempotency_key === row.idempotency_key,
      );
      if (dupe) {
        return { error: { code: "23505", message: "duplicate key value violates unique constraint" } };
      }
      records.idemRows.push({ ...row, response_status: null, response_body: null });
      return { error: null };
    },
    update: (payload: Partial<IdemRow>) => {
      const filters: Record<string, unknown> = {};
      const builder: Record<string, unknown> = {
        eq: (col: string, val: unknown) => {
          filters[col] = val;
          return builder;
        },
        then: (resolve: (v: { error: null }) => void) => {
          const row = records.idemRows.find((r) => matches(r, filters));
          if (row) Object.assign(row, payload);
          resolve({ error: null });
        },
      };
      return builder;
    },
    delete: () => {
      const filters: Record<string, unknown> = {};
      const builder: Record<string, unknown> = {
        eq: (col: string, val: unknown) => {
          filters[col] = val;
          return builder;
        },
        then: (resolve: (v: { error: null }) => void) => {
          records.idemRows = records.idemRows.filter((r) => !matches(r, filters));
          resolve({ error: null });
        },
      };
      return builder;
    },
  };
}

/** Evaluate the real function source with faked seams and return
    the request handler it registers with Deno.serve. */
function loadHandler(records: Records): ServeHandler {
  const admin = {
    from(table: string) {
      if (table === "billing_idempotency_keys") return idemTable(records);
      throw new Error(`unexpected table ${table}`);
    },
    rpc: async () => ({ error: null }),
  };
  const userClient = {
    auth: {
      getUser: async () => ({
        data: { user: { id: USER_ID, email: "member@example.test" } },
      }),
    },
  };
  const createClient = (_url: string, key: string) =>
    key === SERVICE_KEY ? admin : userClient;

  let serveHandler: ServeHandler | null = null;
  const deno = {
    env: { get: (k: string) => ENV[k] },
    serve: (handler: ServeHandler) => {
      serveHandler = handler;
    },
  };

  let fetchCount = 0;
  vi.stubGlobal(
    "fetch",
    async (url: unknown, init?: { method?: string; body?: unknown }) => {
      records.fetches.push({ url: String(url), method: init?.method, body: init?.body });
      fetchCount += 1;
      const n = fetchCount;
      return {
        ok: true,
        status: 200,
        json: async () => ({
          id: `sub_created_${n}`,
          short_url: `https://rzp.io/i/sub_created_${n}`,
        }),
      } as Response;
    },
  );

  const { outputText } = ts.transpileModule(INDEX_SOURCE, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  });
  const body = outputText
    .replace(/import\s*\{\s*createClient\s*\}\s*from\s*"https:\/\/esm\.sh\/@supabase\/supabase-js@2";?/, "")
    .replace(/import\s*\{[\s\S]*?\}\s*from\s*"\.\/billing-core\.ts";?/, "");
  expect(body).not.toMatch(/^import\s/m);
  expect(body).not.toContain("esm.sh/@supabase");

  const core = billingCore as unknown as Record<string, unknown>;
  const evaluate = new Function(
    "Deno",
    "createClient",
    ...CORE_NAMES,
    body,
  ) as (...args: unknown[]) => void;
  evaluate(deno, createClient, ...CORE_NAMES.map((name) => core[name]));

  if (!serveHandler) throw new Error("the function never registered a serve handler");
  return serveHandler;
}

function checkoutRequest(idempotencyKey?: string): Request {
  return new Request("https://example.test/billing", {
    method: "POST",
    headers: {
      Authorization: "Bearer test-jwt",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      action: "create_checkout",
      tier: "premium",
      period: "monthly",
      ...(idempotencyKey ? { idempotency_key: idempotencyKey } : {}),
    }),
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("billing idempotency handler", () => {
  it("(a) the same key twice runs the provider exactly once and replays the stored response", async () => {
    const records: Records = { fetches: [], idemRows: [] };
    const handler = loadHandler(records);

    const first = await handler(checkoutRequest(KEY_A));
    const firstBody = await first.json();
    const second = await handler(checkoutRequest(KEY_A));
    const secondBody = await second.json();

    expect(first.status).toBe(200);
    expect(second.status).toBe(200);
    expect(secondBody).toEqual(firstBody);
    expect(firstBody).toMatchObject({ state: "ready", subscription_id: "sub_created_1" });

    /* One provider call, one claim row, completed with the stored
       response. */
    expect(records.fetches).toHaveLength(1);
    expect(records.fetches[0]!.url).toBe("https://api.razorpay.com/v1/subscriptions");
    expect(records.idemRows).toHaveLength(1);
    expect(records.idemRows[0]).toMatchObject({
      user_id: USER_ID,
      idempotency_key: KEY_A,
      action: "create_checkout",
      response_status: 200,
    });
    expect(records.idemRows[0]!.response_body).toEqual(firstBody);
  });

  it("(b) a different key is a different intent — the provider runs again", async () => {
    const records: Records = { fetches: [], idemRows: [] };
    const handler = loadHandler(records);

    const first = await handler(checkoutRequest(KEY_A));
    const firstBody = await first.json();
    const second = await handler(checkoutRequest(KEY_B));
    const secondBody = await second.json();

    expect(first.status).toBe(200);
    expect(second.status).toBe(200);
    expect(records.fetches).toHaveLength(2);
    expect(secondBody).not.toEqual(firstBody);
    expect(secondBody).toMatchObject({ subscription_id: "sub_created_2" });
    expect(records.idemRows).toHaveLength(2);
  });

  it("(c) a claim still in flight answers 409 in_progress and never reaches the provider", async () => {
    const records: Records = {
      fetches: [],
      idemRows: [
        {
          user_id: USER_ID,
          idempotency_key: KEY_A,
          action: "create_checkout",
          response_status: null,
          response_body: null,
        },
      ],
    };
    const handler = loadHandler(records);

    const res = await handler(checkoutRequest(KEY_A));

    expect(res.status).toBe(409);
    expect(await res.json()).toEqual({ state: "in_progress" });
    expect(records.fetches).toHaveLength(0);
    expect(records.idemRows).toHaveLength(1);
  });

  it("(d) a keyless request behaves exactly as before — the provider runs, no claim is written", async () => {
    const records: Records = { fetches: [], idemRows: [] };
    const handler = loadHandler(records);

    const res = await handler(checkoutRequest());

    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ state: "ready", subscription_id: "sub_created_1" });
    expect(records.fetches).toHaveLength(1);
    expect(records.idemRows).toHaveLength(0);
  });
});
