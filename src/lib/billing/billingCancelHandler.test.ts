/**
 * M-272: the billing function's cancel-subscription HANDLER
 * (supabase/functions/billing/index.ts, handleCancelSubscription),
 * exercised end to end with the provider and the database faked.
 *
 * The function is Deno code — an esm.sh import and the Deno global
 * keep it from being imported by vitest directly — so this suite
 * loads the REAL source, transpiles it, swaps its two imports for
 * the real billing-core plus fake Supabase clients, and drives the
 * real request dispatcher. fetch is stubbed throughout: no live
 * Razorpay call is ever made and no live cancellation can happen.
 *
 * What is pinned (the M-272 defects):
 *   · the provider cancel body must carry cancel_at_cycle_end as a
 *     BOOLEAN true — Razorpay documents a boolean; the number 1 the
 *     handler used to send is rejected by the provider, which is
 *     why the in-app Cancel button answered "That didn't go
 *     through just now" while the provider-side webhooks completed
 *     the cancellation on their own;
 *   · a failed cancel_requested_at tracking write must surface as a
 *     500, never a silent 200 cancel_scheduled.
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
   they are handed to the evaluated module below. */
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

const ENTITLEMENT_ROW = {
  provider_subscription_id: "sub_testcancel123",
  status: "active",
  current_period_end: "2026-12-04T18:30:00.000Z",
  cancel_at_period_end: false,
};

interface Scenario {
  providerOk: boolean;
  providerStatus: number;
  rpcError: { message: string } | null;
  trackError: { message: string } | null;
}

interface Records {
  fetches: { url: string; method?: string; body?: unknown }[];
  rpcs: { name: string; args: Record<string, unknown> }[];
  updates: { table: string; payload: Record<string, unknown> }[];
}

type ServeHandler = (req: Request) => Promise<Response>;

/** Evaluate the real function source with faked seams and return
    the request handler it registers with Deno.serve. */
function loadHandler(scenario: Scenario, records: Records): ServeHandler {
  const admin = {
    from(table: string) {
      if (table === "subscriptions") {
        return {
          select: () => ({
            eq: () => ({
              maybeSingle: async () => ({ data: ENTITLEMENT_ROW, error: null }),
            }),
          }),
        };
      }
      if (table === "billing_subscriptions") {
        return {
          update: (payload: Record<string, unknown>) => {
            records.updates.push({ table, payload });
            return { eq: async () => ({ error: scenario.trackError }) };
          },
        };
      }
      throw new Error(`unexpected table ${table}`);
    },
    rpc: async (name: string, args: Record<string, unknown>) => {
      records.rpcs.push({ name, args });
      return { error: scenario.rpcError };
    },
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

  vi.stubGlobal(
    "fetch",
    async (url: unknown, init?: { method?: string; body?: unknown }) => {
      records.fetches.push({ url: String(url), method: init?.method, body: init?.body });
      return { ok: scenario.providerOk, status: scenario.providerStatus } as Response;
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

function cancelRequest(): Request {
  return new Request("https://example.test/billing", {
    method: "POST",
    headers: {
      Authorization: "Bearer test-jwt",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ action: "cancel_subscription" }),
  });
}

const OK: Scenario = { providerOk: true, providerStatus: 200, rpcError: null, trackError: null };

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("billing cancel-subscription handler (M-272)", () => {
  it("sends cancel_at_cycle_end as a boolean true, flags the entitlement, marks tracking, answers 200", async () => {
    const records: Records = { fetches: [], rpcs: [], updates: [] };
    const handler = loadHandler(OK, records);

    const res = await handler(cancelRequest());

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({
      state: "cancel_scheduled",
      period_end: ENTITLEMENT_ROW.current_period_end,
    });

    /* The provider call: one POST to the subscription's cancel URL,
       and the body carries the flag as a real JSON boolean. */
    expect(records.fetches).toHaveLength(1);
    const call = records.fetches[0];
    expect(call.method).toBe("POST");
    expect(call.url).toBe(
      `https://api.razorpay.com/v1/subscriptions/${ENTITLEMENT_ROW.provider_subscription_id}/cancel`,
    );
    const sent = JSON.parse(String(call.body)) as Record<string, unknown>;
    expect(typeof sent["cancel_at_cycle_end"]).toBe("boolean");
    expect(sent["cancel_at_cycle_end"]).toBe(true);

    /* The entitlement flag goes through the same RPC the webhook
       uses, with the cancel flag set and the status untouched. */
    expect(records.rpcs).toEqual([
      {
        name: "set_subscription_status",
        args: {
          p_user_id: USER_ID,
          p_status: "active",
          p_period_end: ENTITLEMENT_ROW.current_period_end,
          p_cancel_at_period_end: true,
        },
      },
    ]);

    /* The tracking row is marked with the request time. */
    expect(records.updates).toHaveLength(1);
    expect(records.updates[0].table).toBe("billing_subscriptions");
    expect(typeof records.updates[0].payload["cancel_requested_at"]).toBe("string");
  });

  it("answers 502 provider_error and writes NOTHING when the provider rejects the cancel", async () => {
    const records: Records = { fetches: [], rpcs: [], updates: [] };
    const handler = loadHandler({ ...OK, providerOk: false, providerStatus: 400 }, records);

    const res = await handler(cancelRequest());

    expect(res.status).toBe(502);
    expect(await res.json()).toEqual({ state: "provider_error" });
    expect(records.fetches).toHaveLength(1);
    expect(records.rpcs).toEqual([]);
    expect(records.updates).toEqual([]);
  });

  it("answers 500 write_failed — never a silent 200 — when the tracking write fails", async () => {
    const records: Records = { fetches: [], rpcs: [], updates: [] };
    const handler = loadHandler(
      { ...OK, trackError: { message: "tracking write boom" } },
      records,
    );

    const res = await handler(cancelRequest());

    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ error: "write_failed" });
    /* The provider cancel and the entitlement flag DID land — only
       the tracking mark failed, and that failure is now surfaced. */
    expect(records.fetches).toHaveLength(1);
    expect(records.rpcs).toHaveLength(1);
    expect(records.updates).toHaveLength(1);
  });
});
