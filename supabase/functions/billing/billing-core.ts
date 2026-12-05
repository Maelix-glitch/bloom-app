/**
 * billing-core — the pure logic of the billing edge function:
 * provider configuration, Razorpay webhook signature verification,
 * and the mapping from verified provider events to entitlement
 * writes. No Deno APIs and no fetch here (WebCrypto only, which
 * Deno and Node both provide) so vitest exercises the exact code the
 * function bundles — the vitalis-core pattern.
 *
 * The provider seam, honestly: everything provider-shaped sits
 * behind env keys; while they are absent the function answers a
 * clean `payments_not_configured` state and the app shows exactly
 * that — never an error page, never a fake checkout. The owner's
 * Razorpay account was activated 2026-11-19 and test keys supplied
 * 2026-11-20, so the rails below go live as the secrets are set —
 * no code changes, only `supabase secrets set`:
 *
 *   RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET     — API credentials
 *   RAZORPAY_WEBHOOK_SECRET                   — webhook signing secret
 *   RAZORPAY_PLAN_PREMIUM_MONTHLY             — plan ids created in
 *   RAZORPAY_PLAN_PREMIUM_YEARLY                the Razorpay dashboard
 *   RAZORPAY_PLAN_PREMIUM_PLUS_MONTHLY          at the prices in
 *   RAZORPAY_PLAN_PREMIUM_PLUS_YEARLY           src/lib/billing/plans.ts
 *
 * Two checkout rails share this one seam and the one entitlement
 * writer:
 *   · Subscriptions (create_checkout): a Razorpay Subscription
 *     against a dashboard Plan; the price lives in the Plan.
 *   · Orders (create_order): a one-time Razorpay Order for one
 *     period, priced from PLAN_PRICES_PAISE below — the server's
 *     own table, never a client-sent amount — paid through the
 *     Standard Web Checkout modal (checkout.js). The client may
 *     confirm its own payment via verify_payment (HMAC of
 *     order_id|payment_id), but that grants NOTHING: the plan
 *     activates only when the verified webhook reports
 *     payment.captured for the order, amount checked against the
 *     same price table.
 *
 * Money never moves on a client's word: a subscription activates
 * ONLY from a webhook event whose HMAC signature verified against
 * the webhook secret, and the tier comes from the notes the checkout
 * itself wrote at creation — never from anything in the event the
 * client could influence. Verified events are also recorded in
 * billing_webhook_events (keyed by the SHA-256 of the raw body)
 * before they are acted on, so a replayed delivery is ignored.
 *
 * Money moving BACK is honoured the same way (M-326): a verified
 * refund.processed — Razorpay's documented "the refund is
 * successfully processed" event — or a lost dispute revokes what
 * the payment bought, through the revoke mapping below and the
 * revoke_refunded_payment RPC. (Razorpay's documented refund
 * events are refund.created / refund.processed / refund.failed /
 * refund.speed_changed; there is NO payment.refunded event in
 * Razorpay's set — that name is Stripe's. Only refund.processed
 * acts: created is not yet money back, failed never will be.)
 */

export type PaidTier = "premium" | "premium_plus";
export type PaidPeriod = "monthly" | "yearly";

export interface RazorpayConfig {
  keyId: string;
  keySecret: string;
  webhookSecret: string;
  planIds: Record<string, string>;
}

/** Build the config from an env map (Deno.env in the function, a
 *  plain object in tests). Missing pieces stay empty strings; the
 *  caller decides what "configured" means via the helpers below. */
export function razorpayConfigFromEnv(env: Record<string, string | undefined>): RazorpayConfig {
  const get = (k: string) => (env[k] ?? "").trim();
  return {
    keyId: get("RAZORPAY_KEY_ID"),
    keySecret: get("RAZORPAY_KEY_SECRET"),
    webhookSecret: get("RAZORPAY_WEBHOOK_SECRET"),
    planIds: {
      premium_monthly: get("RAZORPAY_PLAN_PREMIUM_MONTHLY"),
      premium_yearly: get("RAZORPAY_PLAN_PREMIUM_YEARLY"),
      premium_plus_monthly: get("RAZORPAY_PLAN_PREMIUM_PLUS_MONTHLY"),
      premium_plus_yearly: get("RAZORPAY_PLAN_PREMIUM_PLUS_YEARLY"),
    },
  };
}

/** Checkout can be offered only when API credentials AND the plan id
 *  for the requested tier+period exist. */
export function checkoutConfigured(config: RazorpayConfig, tier: PaidTier, period: PaidPeriod): boolean {
  return Boolean(config.keyId && config.keySecret && planIdFor(config, tier, period));
}

export function webhookConfigured(config: RazorpayConfig): boolean {
  return Boolean(config.webhookSecret);
}

export function planIdFor(config: RazorpayConfig, tier: PaidTier, period: PaidPeriod): string | null {
  return config.planIds[`${tier}_${period}`] || null;
}

/* ------------------------------------------------------------------ */
/* Autopay plans (M-222)                                              */
/*                                                                    */
/* The subscription rail's price lives in a Razorpay Plan. Plans are  */
/* no longer only dashboard-made: the function ENSURES the four Bloom */
/* plans exist — a dashboard plan id from the env secrets wins when   */
/* set (the original arrangement), otherwise the id persisted in      */
/* public.billing_plans, otherwise a plan created through the API     */
/* from THIS price table and persisted. The amount a plan carries     */
/* always comes from PLAN_PRICES_PAISE — the same server table the    */
/* Orders rail prices from — never a second source, never the         */
/* client. If the billing_plans table is absent (the M-222 migration  */
/* not yet applied) the lookup fails and the caller answers the       */
/* honest not-ready state: no plan id is ever fabricated.             */
/* ------------------------------------------------------------------ */

export function planKeyFor(tier: PaidTier, period: PaidPeriod): string {
  return `${tier}_${period}`;
}

export interface RazorpayPlanBody {
  name: string;
  period: PaidPeriod;
  interval: 1;
  item: { name: string; amount: number; currency: "INR"; description: string };
  notes: { kind: typeof ORDER_NOTES_KIND; tier: PaidTier; period: PaidPeriod };
}

const PLAN_DISPLAY_NAMES: Record<PaidTier, string> = {
  premium: "Bloom Premium",
  premium_plus: "Bloom Premium Plus",
};

export function buildPlanBody(tier: PaidTier, period: PaidPeriod): RazorpayPlanBody {
  const name = `${PLAN_DISPLAY_NAMES[tier]} — ${period === "monthly" ? "Monthly" : "Yearly"}`;
  return {
    name,
    period,
    interval: 1,
    item: {
      name,
      amount: orderAmountPaiseFor(tier, period),
      currency: "INR",
      description: `${PLAN_DISPLAY_NAMES[tier]} on Bloom Vitalis, billed ${period}.`,
    },
    notes: { kind: ORDER_NOTES_KIND, tier, period },
  };
}

/** The M-222 subscription rail needs only the API credentials to
 *  start: plan ids are resolved (env → billing_plans → ensured via
 *  the API) rather than required up front the way the legacy
 *  create_checkout rail required them. */
export function subscriptionConfigured(config: RazorpayConfig): boolean {
  return Boolean(config.keyId && config.keySecret);
}

export function parseCheckoutRequest(body: unknown): { tier: PaidTier; period: PaidPeriod } | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;
  const tier = b["tier"];
  const period = b["period"];
  if (tier !== "premium" && tier !== "premium_plus") return null;
  if (period !== "monthly" && period !== "yearly") return null;
  return { tier, period };
}

/* ------------------------------------------------------------------ */
/* Orders rail (Standard Web Checkout)                                */
/*                                                                    */
/* A one-time Order buys ONE period of a tier. Unlike the             */
/* subscription rail — where the price lives in a dashboard Plan —    */
/* an Order carries its amount, so the server prices it from its      */
/* own table: PLAN_PRICES_PAISE mirrors the IN prices in              */
/* src/lib/billing/plans.ts (× 100), pinned equal by tests the way    */
/* the credit allowances are mirrored. A client-sent amount is        */
/* never read, anywhere on this rail.                                 */
/* ------------------------------------------------------------------ */

export const PLAN_PRICES_PAISE: Record<PaidTier, Record<PaidPeriod, number>> = {
  /* M-214 (2026-11-22): yearly rose to ₹4,999 / ₹9,999 — monthly
     unchanged. A payment captured at the old yearly amount no longer
     equals this table and so activates nothing, which is correct:
     it was not a payment for the current offer. */
  premium: { monthly: 59900, yearly: 499900 },
  premium_plus: { monthly: 99900, yearly: 999900 },
};

/** Razorpay refuses orders under ₹1; Bloom's cheapest period is far
 *  above this, so the floor is a guard on the table, not a price. */
export const MIN_ORDER_PAISE = 100;

export function orderAmountPaiseFor(tier: PaidTier, period: PaidPeriod): number {
  return PLAN_PRICES_PAISE[tier][period];
}

export function isOrderAmountValid(paise: number): boolean {
  return Number.isInteger(paise) && paise >= MIN_ORDER_PAISE;
}

/** The Orders rail needs only the API credentials — no dashboard
 *  Plans — so it can open before the subscription rail does. */
export function ordersConfigured(config: RazorpayConfig): boolean {
  return Boolean(config.keyId && config.keySecret);
}

/** The notes every Bloom plan order carries. The webhook attributes
 *  a captured payment ONLY through these notes (plus the amount
 *  check) — they are written here, server-side, at creation, and
 *  Razorpay copies them onto the payment entity. */
export const ORDER_NOTES_KIND = "bloom_plan";

export interface RazorpayOrderBody {
  amount: number;
  currency: "INR";
  receipt: string;
  notes: { user_id: string; tier: PaidTier; period: PaidPeriod; kind: typeof ORDER_NOTES_KIND };
}

export function buildOrderBody(input: {
  tier: PaidTier;
  period: PaidPeriod;
  userId: string;
  receipt: string;
}): RazorpayOrderBody {
  return {
    amount: orderAmountPaiseFor(input.tier, input.period),
    currency: "INR",
    receipt: input.receipt,
    notes: { user_id: input.userId, tier: input.tier, period: input.period, kind: ORDER_NOTES_KIND },
  };
}

export function parseVerifyRequest(
  body: unknown,
): { orderId: string; paymentId: string; signature: string } | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;
  const orderId = b["razorpay_order_id"];
  const paymentId = b["razorpay_payment_id"];
  const signature = b["razorpay_signature"];
  if (typeof orderId !== "string" || !orderId) return null;
  if (typeof paymentId !== "string" || !paymentId) return null;
  if (typeof signature !== "string" || !signature) return null;
  return { orderId, paymentId, signature };
}

/* ------------------------------------------------------------------ */
/* Webhook signature verification (Razorpay: HMAC-SHA256 of the raw   */
/* body with the webhook secret, hex, in x-razorpay-signature).       */
/* ------------------------------------------------------------------ */

async function hmacSha256Hex(secret: string, message: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** Constant-time comparison over the hex strings — a signature check
 *  should not leak how much of a guess was right. */
function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function verifyRazorpaySignature(
  rawBody: string,
  signature: string | null,
  secret: string,
): Promise<boolean> {
  if (!signature || !secret) return false;
  const expected = await hmacSha256Hex(secret, rawBody);
  return timingSafeEqual(expected, signature.trim().toLowerCase());
}

/**
 * Checkout payment verification (Standard Web Checkout): after the
 * modal hands the browser razorpay_payment_id + razorpay_order_id +
 * razorpay_signature, the signature is HMAC-SHA256 of
 * `${order_id}|${payment_id}` under the KEY SECRET (not the webhook
 * secret — two different secrets for two different channels).
 * A verified signature tells the client its payment is genuine so
 * the UI can say so honestly; it grants NOTHING by itself. The plan
 * still activates only from the verified payment.captured webhook.
 */
export async function verifyPaymentSignature(
  orderId: string,
  paymentId: string,
  signature: string | null,
  keySecret: string,
): Promise<boolean> {
  if (!signature || !keySecret || !orderId || !paymentId) return false;
  const expected = await hmacSha256Hex(keySecret, `${orderId}|${paymentId}`);
  return timingSafeEqual(expected, signature.trim().toLowerCase());
}

/* ------------------------------------------------------------------ */
/* Webhook replay protection                                          */
/*                                                                    */
/* Razorpay's signature scheme carries no timestamp and its payloads */
/* no unique event id, so a captured genuine webhook (body +          */
/* signature) could otherwise be replayed verbatim and honoured       */
/* again (pentest 2026-11-19, M4). The dedupe key is the SHA-256 of   */
/* the RAW body: a verbatim replay hashes identically, while every    */
/* genuine new event (a fresh charge, a later lifecycle change) has   */
/* a different body and a different key. The function records the     */
/* key in billing_webhook_events BEFORE acting on the event; a        */
/* primary-key collision means "already processed — ignore".          */
/* ------------------------------------------------------------------ */

async function sha256Hex(message: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(message));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function webhookEventKey(rawBody: string): Promise<string> {
  return sha256Hex(rawBody);
}

/* ------------------------------------------------------------------ */
/* Verified event → entitlement write                                 */
/* ------------------------------------------------------------------ */

export type WebhookAction =
  | {
      kind: "activate";
      userId: string;
      plan: PaidTier;
      providerSubscriptionId: string;
      providerCustomerId: string | null;
      periodStart: string | null;
      periodEnd: string | null;
    }
  | {
      kind: "status";
      userId: string;
      status: "past_due" | "cancelled" | "expired";
      periodEnd: string | null;
    }
  | {
      kind: "revoke";
      /** Set when the payload itself attributes the payment (the
       *  Orders rail: the payment entity carries the notes the
       *  checkout wrote). Null on the subscription rail, whose
       *  payment entities name only the provider subscription —
       *  the caller resolves the member from it, or ignores the
       *  event; attribution is never guessed here either. */
      userId: string | null;
      plan: PaidTier | null;
      /** The provider id the entitlement row carries for this
       *  purchase: the order id (Orders rail) or the subscription
       *  id (Autopay rail). The caller checks the live row still
       *  carries it before revoking, so a refund for a superseded
       *  purchase never touches the current entitlement. */
      providerSubscriptionId: string | null;
      providerPaymentId: string;
      /** The refund id (rfnd_…) or dispute id (disp_…): the
       *  clawback's dedupe ref. The same refund can surface under
       *  more than one delivery; the RPC ledgers the clawback
       *  under this ref and a second arrival is a no-op. */
      refundRef: string;
      refundedAt: string | null;
      source: "refund" | "dispute";
    }
  | { kind: "ignore"; event: string };

function asRecord(v: unknown): Record<string, unknown> | null {
  return v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : null;
}

function unixToIso(v: unknown): string | null {
  const n = typeof v === "number" ? v : Number(v);
  if (!Number.isFinite(n) || n <= 0) return null;
  return new Date(n * 1000).toISOString();
}

/** The end of the period a one-time order buys: one calendar month
 *  or year after the capture instant (UTC, the way the provider's
 *  own subscription periods are expressed). */
function addPeriod(startIso: string, period: PaidPeriod): string | null {
  const d = new Date(startIso);
  if (Number.isNaN(d.getTime())) return null;
  if (period === "monthly") d.setUTCMonth(d.getUTCMonth() + 1);
  else d.setUTCFullYear(d.getUTCFullYear() + 1);
  return d.toISOString();
}

/**
 * A captured one-time payment (the Orders rail) → the same
 * "activate" write the subscription rail produces, through the same
 * RPC. Every guard must hold, else the event is ignored:
 *   · the payment entity says status "captured" and currency INR;
 *   · its notes are the ones create_order wrote (kind bloom_plan,
 *     a user id, a paid tier, a period);
 *   · the captured amount equals the server price for that
 *     tier+period — a payment for any other amount buys nothing.
 * The write is idempotent the way the subscription one is: the
 * caller records the raw-body key before acting (a replayed
 * delivery is dropped there), and activate_subscription only ever
 * tops credits UP to the tier allowance.
 */
function mapCapturedPayment(root: Record<string, unknown> | null, event: string): WebhookAction {
  const pay = asRecord(asRecord(root?.["payload"])?.["payment"]);
  const entity = asRecord(pay?.["entity"]);
  if (!entity) return { kind: "ignore", event };
  if (entity["status"] !== "captured" || entity["currency"] !== "INR") {
    return { kind: "ignore", event };
  }
  const notes = asRecord(entity["notes"]) ?? {};
  const userId = typeof notes["user_id"] === "string" ? notes["user_id"] : "";
  const tier = notes["tier"];
  const period = notes["period"];
  if (
    notes["kind"] !== ORDER_NOTES_KIND ||
    !userId ||
    (tier !== "premium" && tier !== "premium_plus") ||
    (period !== "monthly" && period !== "yearly")
  ) {
    return { kind: "ignore", event };
  }
  const amount = typeof entity["amount"] === "number" ? entity["amount"] : Number(entity["amount"]);
  if (!Number.isInteger(amount) || amount !== orderAmountPaiseFor(tier, period)) {
    return { kind: "ignore", event };
  }
  const orderId = typeof entity["order_id"] === "string" ? entity["order_id"] : "";
  if (!orderId) return { kind: "ignore", event };
  const periodStart = unixToIso(entity["created_at"]);
  const periodEnd = periodStart ? addPeriod(periodStart, period) : null;
  return {
    kind: "activate",
    userId,
    plan: tier,
    providerSubscriptionId: orderId,
    providerCustomerId: null,
    periodStart,
    periodEnd,
  };
}

/**
 * A payment whose money went back → the "revoke" write, shared by
 * the refund and dispute mappers below. Every guard must hold,
 * else the event is ignored:
 *   · the returned amount covers the WHOLE payment. Bloom sells
 *     whole periods; a partial refund or partial dispute has no
 *     honest mapping onto a partial period, so it is left for the
 *     owner to sort by hand (the refund page already promises
 *     exactly that) rather than revoked by halves here;
 *   · the payment is attributable: either it carries the notes
 *     create_order wrote (kind bloom_plan, a user id, a paid tier,
 *     a period) AND its amount equals the server price for that
 *     tier+period — the same guards as mapCapturedPayment — or it
 *     names the provider subscription that produced it, in which
 *     case the caller resolves the member from that id.
 */
function mapRevokedPayment(
  entity: Record<string, unknown>,
  input: { ref: unknown; returnedAmount: unknown; at: unknown; source: "refund" | "dispute" },
  event: string,
): WebhookAction {
  const paymentId = typeof entity["id"] === "string" ? entity["id"] : "";
  const ref = typeof input.ref === "string" ? input.ref : "";
  if (!paymentId || !ref) return { kind: "ignore", event };
  if (entity["currency"] !== "INR") return { kind: "ignore", event };
  const paid = typeof entity["amount"] === "number" ? entity["amount"] : Number(entity["amount"]);
  const returned =
    typeof input.returnedAmount === "number"
      ? input.returnedAmount
      : Number(input.returnedAmount);
  if (!Number.isInteger(paid) || paid <= 0 || !Number.isInteger(returned) || returned !== paid) {
    return { kind: "ignore", event };
  }
  const refundedAt = unixToIso(input.at);

  const notes = asRecord(entity["notes"]) ?? {};
  const userId = typeof notes["user_id"] === "string" ? notes["user_id"] : "";
  const tier = notes["tier"];
  const period = notes["period"];
  if (
    notes["kind"] === ORDER_NOTES_KIND &&
    userId &&
    (tier === "premium" || tier === "premium_plus") &&
    (period === "monthly" || period === "yearly") &&
    paid === orderAmountPaiseFor(tier, period)
  ) {
    const orderId = typeof entity["order_id"] === "string" ? entity["order_id"] : "";
    if (!orderId) return { kind: "ignore", event };
    return {
      kind: "revoke",
      userId,
      plan: tier,
      providerSubscriptionId: orderId,
      providerPaymentId: paymentId,
      refundRef: ref,
      refundedAt,
      source: input.source,
    };
  }

  const subscriptionId =
    typeof entity["subscription_id"] === "string" ? entity["subscription_id"] : "";
  if (subscriptionId) {
    return {
      kind: "revoke",
      userId: null,
      plan: null,
      providerSubscriptionId: subscriptionId,
      providerPaymentId: paymentId,
      refundRef: ref,
      refundedAt,
      source: input.source,
    };
  }
  return { kind: "ignore", event };
}

/**
 * refund.processed — the refund has actually been paid back to the
 * member (refund.created only says one was opened; refund.failed
 * says the money never moved). The payload carries the refund
 * entity and the payment entity side by side; the pair must agree
 * on the payment id before either is believed.
 */
function mapProcessedRefund(root: Record<string, unknown> | null, event: string): WebhookAction {
  const payloadRec = asRecord(root?.["payload"]);
  const refundEntity = asRecord(asRecord(payloadRec?.["refund"])?.["entity"]);
  const entity = asRecord(asRecord(payloadRec?.["payment"])?.["entity"]);
  if (!refundEntity || !entity) return { kind: "ignore", event };
  if (refundEntity["status"] !== "processed") return { kind: "ignore", event };
  if (
    typeof refundEntity["payment_id"] === "string" &&
    refundEntity["payment_id"] !== entity["id"]
  ) {
    return { kind: "ignore", event };
  }
  return mapRevokedPayment(
    entity,
    {
      ref: refundEntity["id"],
      returnedAmount: refundEntity["amount"],
      at: refundEntity["created_at"],
      source: "refund",
    },
    event,
  );
}

/**
 * payment.dispute.lost — the bank took the money and the dispute
 * is settled against the merchant (payment.dispute.created only
 * opens the case, and a dispute that is later won returns the
 * money, so neither created nor won revokes anything). The
 * dispute entity and the payment entity ride together; the pair
 * must agree on the payment id.
 */
function mapLostDispute(root: Record<string, unknown> | null, event: string): WebhookAction {
  const payloadRec = asRecord(root?.["payload"]);
  const disputeEntity = asRecord(asRecord(payloadRec?.["dispute"])?.["entity"]);
  const entity = asRecord(asRecord(payloadRec?.["payment"])?.["entity"]);
  if (!disputeEntity || !entity) return { kind: "ignore", event };
  if (
    typeof disputeEntity["payment_id"] === "string" &&
    disputeEntity["payment_id"] !== entity["id"]
  ) {
    return { kind: "ignore", event };
  }
  return mapRevokedPayment(
    entity,
    {
      ref: disputeEntity["id"],
      returnedAmount: disputeEntity["amount"],
      at: disputeEntity["created_at"],
      source: "dispute",
    },
    event,
  );
}

/**
 * Map a VERIFIED Razorpay webhook payload to the entitlement write
 * it authorises. Subscription lifecycle events act, and so does a
 * captured one-time payment for a Bloom plan order; everything else
 * is ignored (and still answered 200 by the caller, so the provider
 * does not retry noise). Attribution comes from the notes the
 * checkout wrote (user_id + tier): an event that cannot be
 * attributed to a Bloom user and a paid tier is ignored, never
 * guessed at.
 */
export function mapRazorpayEvent(payload: unknown): WebhookAction {
  const root = asRecord(payload);
  const event = typeof root?.["event"] === "string" ? (root["event"] as string) : "";
  if (event === "payment.captured") return mapCapturedPayment(root, event);
  if (event === "refund.processed") return mapProcessedRefund(root, event);
  if (event === "payment.dispute.lost") return mapLostDispute(root, event);
  const sub = asRecord(asRecord(root?.["payload"])?.["subscription"]);
  const entity = asRecord(sub?.["entity"]);
  if (!entity) return { kind: "ignore", event };

  const notes = asRecord(entity["notes"]) ?? {};
  const userId = typeof notes["user_id"] === "string" ? notes["user_id"] : "";
  const tier = notes["tier"];
  const periodStart = unixToIso(entity["current_start"]);
  const periodEnd = unixToIso(entity["current_end"]);
  const subscriptionId = typeof entity["id"] === "string" ? entity["id"] : "";
  const customerId = typeof entity["customer_id"] === "string" ? entity["customer_id"] : null;

  switch (event) {
    case "subscription.activated":
    case "subscription.charged": {
      if (!userId || (tier !== "premium" && tier !== "premium_plus") || !subscriptionId) {
        return { kind: "ignore", event };
      }
      return {
        kind: "activate",
        userId,
        plan: tier,
        providerSubscriptionId: subscriptionId,
        providerCustomerId: customerId,
        periodStart,
        periodEnd,
      };
    }
    case "subscription.cancelled":
      if (!userId) return { kind: "ignore", event };
      return { kind: "status", userId, status: "cancelled", periodEnd };
    case "subscription.halted":
      /* Razorpay halts a subscription when a charge fails past every
         retry: no further debits will happen, but the period the
         member already paid for still runs to current_end. The
         entitlement write therefore uses the "cancelled" status —
         the one billing_effective_tier keeps alive until the period
         end — so the plan lapses AT the period end, never instantly
         mid-paid-period (M-222). The raw provider status is kept in
         the billing_subscriptions tracking row. */
      if (!userId) return { kind: "ignore", event };
      return { kind: "status", userId, status: "cancelled", periodEnd };
    case "subscription.authenticated":
      /* The mandate (UPI AutoPay / card e-mandate) was authorised.
         No money has moved and nothing is owed yet: entitlement
         arrives only with subscription.charged. Recorded in the
         tracking row by the caller; never an entitlement write. */
      return { kind: "ignore", event };
    case "subscription.expired":
    case "subscription.completed":
      if (!userId) return { kind: "ignore", event };
      return { kind: "status", userId, status: "expired", periodEnd };
    case "subscription.pending":
    case "subscription.paused":
      if (!userId) return { kind: "ignore", event };
      return { kind: "status", userId, status: "past_due", periodEnd };
    default:
      return { kind: "ignore", event };
  }
}

/* ------------------------------------------------------------------ */
/* Subscription tracking (M-222)                                      */
/*                                                                    */
/* public.billing_subscriptions is the autopay rail's own record:     */
/* one row per provider subscription, written when the function       */
/* creates the subscription and refreshed by every verified           */
/* subscription webhook. It is NOT the entitlement — that stays the   */
/* public.subscriptions row the RPCs write — so entitlement reads     */
/* never change. The status kept here is the provider's own word      */
/* (halted stays halted), even where the entitlement write above      */
/* deliberately maps it onto the status vocabulary the RPC allows.   */
/* ------------------------------------------------------------------ */

export interface SubscriptionTrackingRow {
  providerSubscriptionId: string;
  userId: string;
  planKey: string | null;
  tier: PaidTier | null;
  period: PaidPeriod | null;
  status: string;
  periodStart: string | null;
  periodEnd: string | null;
}

const TRACKING_STATUS_BY_EVENT: Record<string, string> = {
  "subscription.authenticated": "authenticated",
  "subscription.activated": "active",
  "subscription.charged": "active",
  "subscription.pending": "pending",
  "subscription.paused": "paused",
  "subscription.resumed": "active",
  "subscription.halted": "halted",
  "subscription.cancelled": "cancelled",
  "subscription.completed": "completed",
  "subscription.expired": "expired",
};

/** Derive the tracking row for a verified subscription webhook
 *  payload, or null when the payload carries no attributable
 *  subscription (a payment event, a shapeless body, notes the
 *  checkout never wrote). */
export function trackingRowForEvent(payload: unknown): SubscriptionTrackingRow | null {
  const root = asRecord(payload);
  const event = typeof root?.["event"] === "string" ? (root["event"] as string) : "";
  const status = TRACKING_STATUS_BY_EVENT[event];
  if (!status) return null;
  const entity = asRecord(asRecord(asRecord(root?.["payload"])?.["subscription"])?.["entity"]);
  if (!entity) return null;
  const subscriptionId = typeof entity["id"] === "string" ? entity["id"] : "";
  const notes = asRecord(entity["notes"]) ?? {};
  const userId = typeof notes["user_id"] === "string" ? notes["user_id"] : "";
  if (!subscriptionId || !userId) return null;
  const tier =
    notes["tier"] === "premium" || notes["tier"] === "premium_plus" ? notes["tier"] : null;
  const period =
    notes["period"] === "monthly" || notes["period"] === "yearly" ? notes["period"] : null;
  return {
    providerSubscriptionId: subscriptionId,
    userId,
    planKey: tier && period ? planKeyFor(tier, period) : null,
    tier,
    period,
    status,
    periodStart: unixToIso(entity["current_start"]),
    periodEnd: unixToIso(entity["current_end"]),
  };
}
