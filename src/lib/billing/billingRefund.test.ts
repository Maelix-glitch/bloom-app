/**
 * M-326: refund revocation. The gap: the billing webhook honoured
 * money arriving and lifecycle changes, but a refund was invisible
 * to it — a member refunded in full kept Premium and every credit
 * the payment granted. Three layers are pinned here:
 *
 *   · the mapper (billing-core): a VERIFIED refund.processed — the
 *     documented Razorpay event for money actually paid back
 *     (refund.created / refund.failed never act; Razorpay has no
 *     payment.refunded event) — or a lost dispute maps to a
 *     "revoke" write, fully attributed or not at all;
 *   · the handler (index.ts), driven end to end with the database
 *     faked, the way the M-272 cancel suite drives it: a signed
 *     refund revokes through the RPC exactly once, a verbatim
 *     re-delivery is a duplicate, a bad signature changes nothing;
 *   · the migration: revoke_refunded_payment ends the entitlement
 *     at the refund instant and claws the grant back floored at
 *     zero, idempotent per refund id via the credit ledger.
 */
import { createHmac } from "node:crypto";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { afterEach, describe, expect, it, vi } from "vitest";
import * as ts from "typescript";

import * as billingCore from "../../../supabase/functions/billing/billing-core";
import { mapRazorpayEvent } from "../../../supabase/functions/billing/billing-core";

const USER_ID = "11111111-2222-3333-4444-555555555555";
const REFUND_AT = new Date(1795000000 * 1000).toISOString();

/* ---------------------------------------------------------- mapper */

const ORDER_PAYMENT = {
  id: "pay_order1",
  amount: 59900,
  currency: "INR",
  status: "refunded",
  order_id: "order_abc",
  notes: { kind: "bloom_plan", user_id: USER_ID, tier: "premium", period: "monthly" },
};

const refundPayload = (
  refund: Record<string, unknown>,
  payment: Record<string, unknown>,
  event = "refund.processed",
) => ({ event, payload: { refund: { entity: refund }, payment: { entity: payment } } });

const FULL_REFUND = {
  id: "rfnd_1",
  payment_id: "pay_order1",
  amount: 59900,
  currency: "INR",
  status: "processed",
  created_at: 1795000000,
};

describe("mapRazorpayEvent — refunds and disputes (M-326)", () => {
  it("a processed FULL refund of a Bloom order payment → revoke, attributed by the notes", () => {
    const action = mapRazorpayEvent(refundPayload(FULL_REFUND, ORDER_PAYMENT));
    expect(action.kind).toBe("revoke");
    if (action.kind === "revoke") {
      expect(action.userId).toBe(USER_ID);
      expect(action.plan).toBe("premium");
      expect(action.providerSubscriptionId).toBe("order_abc");
      expect(action.providerPaymentId).toBe("pay_order1");
      expect(action.refundRef).toBe("rfnd_1");
      expect(action.refundedAt).toBe(REFUND_AT);
      expect(action.source).toBe("refund");
    }
  });

  it("a partial refund revokes nothing — whole periods only, the owner sorts partials", () => {
    expect(
      mapRazorpayEvent(refundPayload({ ...FULL_REFUND, amount: 10000 }, ORDER_PAYMENT)).kind,
    ).toBe("ignore");
  });

  it("refund.created and refund.failed never act — only processed money counts", () => {
    expect(mapRazorpayEvent(refundPayload(FULL_REFUND, ORDER_PAYMENT, "refund.created")).kind).toBe(
      "ignore",
    );
    expect(mapRazorpayEvent(refundPayload(FULL_REFUND, ORDER_PAYMENT, "refund.failed")).kind).toBe(
      "ignore",
    );
    expect(
      mapRazorpayEvent(refundPayload({ ...FULL_REFUND, status: "pending" }, ORDER_PAYMENT)).kind,
    ).toBe("ignore");
  });

  it("a refund whose payment is not a Bloom purchase is ignored, never guessed", () => {
    const foreign = { id: "pay_x", amount: 5000, currency: "INR", notes: {} };
    expect(mapRazorpayEvent(refundPayload({ ...FULL_REFUND, payment_id: "pay_x", amount: 5000 }, foreign)).kind).toBe(
      "ignore",
    );
    /* the notes claim Bloom but the amount is not the server price */
    const wrongAmount = { ...ORDER_PAYMENT, amount: 12345 };
    expect(
      mapRazorpayEvent(refundPayload({ ...FULL_REFUND, amount: 12345 }, wrongAmount)).kind,
    ).toBe("ignore");
    /* the refund names a different payment than the payload carries */
    expect(
      mapRazorpayEvent(refundPayload({ ...FULL_REFUND, payment_id: "pay_other" }, ORDER_PAYMENT))
        .kind,
    ).toBe("ignore");
  });

  it("a subscription payment's refund → revoke keyed by the provider subscription, member unresolved", () => {
    const subPayment = {
      id: "pay_sub1",
      amount: 99900,
      currency: "INR",
      status: "refunded",
      subscription_id: "sub_xyz",
      notes: {},
    };
    const action = mapRazorpayEvent(
      refundPayload(
        { ...FULL_REFUND, id: "rfnd_2", payment_id: "pay_sub1", amount: 99900 },
        subPayment,
      ),
    );
    expect(action.kind).toBe("revoke");
    if (action.kind === "revoke") {
      expect(action.userId).toBeNull();
      expect(action.plan).toBeNull();
      expect(action.providerSubscriptionId).toBe("sub_xyz");
      expect(action.refundRef).toBe("rfnd_2");
    }
  });

  it("a lost dispute revokes; a merely opened one does not", () => {
    const dispute = {
      id: "disp_1",
      payment_id: "pay_order1",
      amount: 59900,
      currency: "INR",
      status: "lost",
      created_at: 1795000000,
    };
    const lost = mapRazorpayEvent({
      event: "payment.dispute.lost",
      payload: { dispute: { entity: dispute }, payment: { entity: ORDER_PAYMENT } },
    });
    expect(lost.kind).toBe("revoke");
    if (lost.kind === "revoke") {
      expect(lost.source).toBe("dispute");
      expect(lost.refundRef).toBe("disp_1");
      expect(lost.userId).toBe(USER_ID);
    }
    expect(
      mapRazorpayEvent({
        event: "payment.dispute.created",
        payload: { dispute: { entity: { ...dispute, status: "open" } }, payment: { entity: ORDER_PAYMENT } },
      }).kind,
    ).toBe("ignore");
    /* a partial dispute (less than the whole payment) revokes nothing */
    expect(
      mapRazorpayEvent({
        event: "payment.dispute.lost",
        payload: {
          dispute: { entity: { ...dispute, amount: 5000 } },
          payment: { entity: ORDER_PAYMENT },
        },
      }).kind,
    ).toBe("ignore");
  });
});

/* --------------------------------------------------------- handler */

const INDEX_SOURCE = readFileSync(
  fileURLToPath(new URL("../../../supabase/functions/billing/index.ts", import.meta.url)),
  "utf8",
);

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

const WEBHOOK_SECRET = "whsec_test";
const ENV: Record<string, string> = {
  SUPABASE_URL: "https://example.supabase.co",
  SUPABASE_ANON_KEY: "anon-key-for-tests",
  SUPABASE_SERVICE_ROLE_KEY: "service-key-for-tests",
  RAZORPAY_KEY_ID: "rzp_test_123",
  RAZORPAY_KEY_SECRET: "secret_test",
  RAZORPAY_WEBHOOK_SECRET: WEBHOOK_SECRET,
  RAZORPAY_PLAN_PREMIUM_MONTHLY: "plan_pm",
  RAZORPAY_PLAN_PREMIUM_YEARLY: "plan_py",
  RAZORPAY_PLAN_PREMIUM_PLUS_MONTHLY: "plan_qm",
  RAZORPAY_PLAN_PREMIUM_PLUS_YEARLY: "plan_qy",
};

interface Scenario {
  /** subscriptions rows, keyed by the column the handler looks up. */
  subByUser: Record<string, Record<string, unknown> | null>;
  subByProviderId: Record<string, Record<string, unknown> | null>;
  rpcResult: { clawed: number; shortfall: number; already: boolean };
}

interface Records {
  receipts: string[];
  rpcs: { name: string; args: Record<string, unknown> }[];
  lookups: { column: string; value: unknown }[];
  trackingUpdates: Record<string, unknown>[];
}

type ServeHandler = (req: Request) => Promise<Response>;

function loadHandler(scenario: Scenario, records: Records): ServeHandler {
  const seenReceipts = new Set<string>();
  const admin = {
    from(table: string) {
      if (table === "billing_webhook_events") {
        return {
          insert: async (row: { event_key: string }) => {
            if (seenReceipts.has(row.event_key)) {
              return { error: { code: "23505", message: "duplicate key" } };
            }
            seenReceipts.add(row.event_key);
            records.receipts.push(row.event_key);
            return { error: null };
          },
          delete: () => ({
            eq: async (_col: string, key: string) => {
              seenReceipts.delete(key);
              return { error: null };
            },
          }),
        };
      }
      if (table === "subscriptions") {
        return {
          select: () => ({
            eq: (column: string, value: unknown) => {
              records.lookups.push({ column, value });
              return {
                maybeSingle: async () => ({
                  data:
                    column === "user_id"
                      ? (scenario.subByUser[String(value)] ?? null)
                      : (scenario.subByProviderId[String(value)] ?? null),
                  error: null,
                }),
              };
            },
          }),
        };
      }
      if (table === "billing_subscriptions") {
        return {
          update: (payload: Record<string, unknown>) => {
            records.trackingUpdates.push(payload);
            return { eq: async () => ({ error: null }) };
          },
        };
      }
      throw new Error(`unexpected table ${table}`);
    },
    rpc: async (name: string, args: Record<string, unknown>) => {
      records.rpcs.push({ name, args });
      return { data: [scenario.rpcResult], error: null };
    },
  };
  const userClient = {
    auth: { getUser: async () => ({ data: { user: { id: USER_ID, email: "m@example.test" } } }) },
  };
  const createClient = (_url: string, key: string) =>
    key === ENV["SUPABASE_SERVICE_ROLE_KEY"] ? admin : userClient;

  let serveHandler: ServeHandler | null = null;
  const deno = {
    env: { get: (k: string) => ENV[k] },
    serve: (handler: ServeHandler) => {
      serveHandler = handler;
    },
  };
  vi.stubGlobal("fetch", async () => ({ ok: true, status: 200 }) as Response);

  const { outputText } = ts.transpileModule(INDEX_SOURCE, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  });
  const body = outputText
    .replace(
      /import\s*\{\s*createClient\s*\}\s*from\s*"https:\/\/esm\.sh\/@supabase\/supabase-js@2";?/,
      "",
    )
    .replace(/import\s*\{[\s\S]*?\}\s*from\s*"\.\/billing-core\.ts";?/, "");
  expect(body).not.toMatch(/^import\s/m);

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

function webhookRequest(payload: unknown, secret: string = WEBHOOK_SECRET): Request {
  const raw = JSON.stringify(payload);
  const signature = createHmac("sha256", secret).update(raw).digest("hex");
  return new Request("https://example.test/billing", {
    method: "POST",
    headers: { "x-razorpay-signature": signature, "Content-Type": "application/json" },
    body: raw,
  });
}

const ORDER_REFUND_BODY = refundPayload(FULL_REFUND, ORDER_PAYMENT);
const LIVE_ORDER_ROW = {
  user_id: USER_ID,
  plan: "premium",
  provider_subscription_id: "order_abc",
};

const BASE: Scenario = {
  subByUser: { [USER_ID]: LIVE_ORDER_ROW },
  subByProviderId: {},
  rpcResult: { clawed: 300, shortfall: 0, already: false },
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("billing webhook — refund revocation handler (M-326)", () => {
  it("a signed full refund revokes through the RPC exactly once, with the refund's own facts", async () => {
    const records: Records = { receipts: [], rpcs: [], lookups: [], trackingUpdates: [] };
    const handler = loadHandler(BASE, records);

    const res = await handler(webhookRequest(ORDER_REFUND_BODY));

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, handled: "revoke", clawed: 300, already: false });
    expect(records.rpcs).toEqual([
      {
        name: "revoke_refunded_payment",
        args: {
          p_user_id: USER_ID,
          p_plan: "premium",
          p_refunded_at: REFUND_AT,
          p_ref: "rfnd_1",
        },
      },
    ]);
  });

  it("a verbatim re-delivery is a duplicate — the RPC never runs twice", async () => {
    const records: Records = { receipts: [], rpcs: [], lookups: [], trackingUpdates: [] };
    const handler = loadHandler(BASE, records);

    await handler(webhookRequest(ORDER_REFUND_BODY));
    const second = await handler(webhookRequest(ORDER_REFUND_BODY));

    expect(await second.json()).toEqual({ ok: true, handled: "duplicate" });
    expect(records.rpcs).toHaveLength(1);
  });

  it("a second, different delivery of the SAME refund reaches the RPC, which answers already — no double claw", async () => {
    const records: Records = { receipts: [], rpcs: [], lookups: [], trackingUpdates: [] };
    const handler = loadHandler(
      { ...BASE, rpcResult: { clawed: 0, shortfall: 0, already: true } },
      records,
    );
    /* a companion delivery with a different body (an extra field)
       passes the raw-body receipt and lands on the RPC's own
       per-refund dedupe — pinned in the migration tests below. */
    const companion = { ...ORDER_REFUND_BODY, account_id: "acc_1" };
    const res = await handler(webhookRequest(companion));

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, handled: "revoke", clawed: 0, already: true });
    expect(records.rpcs).toHaveLength(1);
  });

  it("a bad signature changes nothing: no receipt, no lookup, no RPC", async () => {
    const records: Records = { receipts: [], rpcs: [], lookups: [], trackingUpdates: [] };
    const handler = loadHandler(BASE, records);

    const res = await handler(webhookRequest(ORDER_REFUND_BODY, "the-wrong-secret"));

    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: "invalid_signature" });
    expect(records.receipts).toEqual([]);
    expect(records.lookups).toEqual([]);
    expect(records.rpcs).toEqual([]);
  });

  it("a subscription payment's refund resolves the member from the provider subscription id", async () => {
    const records: Records = { receipts: [], rpcs: [], lookups: [], trackingUpdates: [] };
    const handler = loadHandler(
      {
        subByUser: {},
        subByProviderId: {
          sub_xyz: { user_id: USER_ID, plan: "premium_plus", provider_subscription_id: "sub_xyz" },
        },
        rpcResult: { clawed: 800, shortfall: 0, already: false },
      },
      records,
    );
    const body = refundPayload(
      { ...FULL_REFUND, id: "rfnd_2", payment_id: "pay_sub1", amount: 99900 },
      { id: "pay_sub1", amount: 99900, currency: "INR", status: "refunded", subscription_id: "sub_xyz", notes: {} },
    );

    const res = await handler(webhookRequest(body));

    expect(res.status).toBe(200);
    expect(records.rpcs).toEqual([
      {
        name: "revoke_refunded_payment",
        args: { p_user_id: USER_ID, p_plan: "premium_plus", p_refunded_at: REFUND_AT, p_ref: "rfnd_2" },
      },
    ]);
    /* the autopay tracking row follows the entitlement */
    expect(records.trackingUpdates).toHaveLength(1);
    expect(records.trackingUpdates[0]?.["status"]).toBe("refunded");
  });

  it("a refund for a superseded purchase — or no live entitlement — revokes nothing", async () => {
    const records: Records = { receipts: [], rpcs: [], lookups: [], trackingUpdates: [] };
    const handler = loadHandler(
      {
        subByUser: {
          [USER_ID]: { user_id: USER_ID, plan: "premium", provider_subscription_id: "order_NEWER" },
        },
        subByProviderId: {},
        rpcResult: { clawed: 300, shortfall: 0, already: false },
      },
      records,
    );

    const res = await handler(webhookRequest(ORDER_REFUND_BODY));

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, handled: "revoke_unattributed" });
    expect(records.rpcs).toEqual([]);
  });
});

/* ------------------------------------------------------- migration */

const MIGRATION = readFileSync(
  fileURLToPath(
    new URL("../../../supabase/migrations/20261205_refund_revocation.sql", import.meta.url),
  ),
  "utf8",
);

describe("revoke_refunded_payment migration (M-326)", () => {
  it("creates the RPC and keeps it service-role only", () => {
    expect(MIGRATION).toContain("create or replace function public.revoke_refunded_payment(");
    expect(MIGRATION).toContain(
      "grant execute on function public.revoke_refunded_payment(uuid, text, timestamptz, text) to service_role",
    );
    expect(MIGRATION).toContain("from authenticated");
  });

  it("ends the entitlement at the refund instant", () => {
    expect(MIGRATION).toContain("status = 'cancelled'");
    expect(MIGRATION).toContain("current_period_end = coalesce(p_refunded_at, now())");
  });

  it("claws back at most the tier allowance, floored at zero, and ledgers it", () => {
    expect(MIGRATION).toContain("v_allowance := public.billing_tier_allowance(p_plan)");
    expect(MIGRATION).toContain("v_claw := least(v_balance, v_allowance)");
    expect(MIGRATION).toContain("balance = balance - v_claw");
    expect(MIGRATION).toContain("'refund_clawback'");
    expect(MIGRATION).toContain("monthly_allowance = v_free_allowance");
  });

  it("is idempotent per refund id — a second delivery of the same refund is a no-op", () => {
    expect(MIGRATION).toContain("where reason = 'refund_clawback' and ref = p_ref");
    expect(MIGRATION).toContain("return query select 0, 0, true");
  });
});
