/**
 * Idempotency keys for billing intents — the client half.
 *
 * A purchase intent (this tier, this period, this tap) gets ONE key,
 * minted when the intent first forms and reused by every retry of
 * that same intent, so the billing function can claim the key once
 * and replay the stored answer instead of creating a second
 * subscription or order at the provider. A definitive answer from
 * the function (the checkout is ready, or payments are not
 * configured) ends the intent: the caller clears the key and the
 * next intent mints a fresh one. A provider error keeps the key —
 * the retry IS the same intent and must replay as one.
 *
 * The registry is deliberately in-memory and per-scope: a key never
 * outlives the page session that formed the intent, and scopes
 * (`create_order:premium:yearly`, `cancel_subscription`, …) never
 * share a key.
 */

/** Mint a fresh idempotency key. crypto.randomUUID when the runtime
 *  offers it (the key then also passes the function's UUID-friendly
 *  shape check); otherwise a timestamp + random fallback in the same
 *  allowed alphabet. */
export function newIdempotencyKey(): string {
  const cryptoObj = (globalThis as { crypto?: Crypto }).crypto;
  if (cryptoObj && typeof cryptoObj.randomUUID === "function") {
    return cryptoObj.randomUUID();
  }
  const randomPart = () =>
    Math.floor(Math.random() * 0xffffffff)
      .toString(16)
      .padStart(8, "0");
  return `key-${Date.now().toString(36)}-${randomPart()}${randomPart()}`;
}

const intentKeys = new Map<string, string>();

/** The current key for an intent scope, minting one if the scope has
 *  none. Repeated calls return the SAME key until it is cleared. */
export function intentKeyFor(scope: string): string {
  const existing = intentKeys.get(scope);
  if (existing) return existing;
  const key = newIdempotencyKey();
  intentKeys.set(scope, key);
  return key;
}

/** End an intent: the next intentKeyFor(scope) mints a fresh key. */
export function clearIntentKey(scope: string): void {
  intentKeys.delete(scope);
}
