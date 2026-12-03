/**
 * The billing intent registry: one key per intent, reused across
 * retries of that intent, replaced once the intent is cleared, and
 * never shared across scopes.
 */
import { describe, expect, it } from "vitest";

import { clearIntentKey, intentKeyFor, newIdempotencyKey } from "./idempotency";

describe("newIdempotencyKey", () => {
  it("mints keys in the function's accepted shape (8–128 chars of [A-Za-z0-9_-])", () => {
    for (let i = 0; i < 20; i++) {
      const key = newIdempotencyKey();
      expect(key.length).toBeGreaterThanOrEqual(8);
      expect(key.length).toBeLessThanOrEqual(128);
      expect(key).toMatch(/^[A-Za-z0-9_-]+$/);
    }
  });

  it("mints a different key each time", () => {
    expect(newIdempotencyKey()).not.toBe(newIdempotencyKey());
  });
});

describe("intentKeyFor / clearIntentKey", () => {
  it("returns the same key for a scope until it is cleared", () => {
    const scope = "create_order:premium:yearly";
    const first = intentKeyFor(scope);
    expect(intentKeyFor(scope)).toBe(first);
    expect(intentKeyFor(scope)).toBe(first);
  });

  it("a cleared scope mints a new key", () => {
    const scope = "create_subscription:premium_plus:monthly";
    const first = intentKeyFor(scope);
    clearIntentKey(scope);
    const second = intentKeyFor(scope);
    expect(second).not.toBe(first);
    expect(intentKeyFor(scope)).toBe(second);
  });

  it("scopes are independent — clearing one keeps the other's key", () => {
    const a = intentKeyFor("create_checkout:premium:monthly");
    const b = intentKeyFor("cancel_subscription");
    expect(a).not.toBe(b);
    clearIntentKey("create_checkout:premium:monthly");
    expect(intentKeyFor("cancel_subscription")).toBe(b);
    expect(intentKeyFor("create_checkout:premium:monthly")).not.toBe(a);
  });

  it("clearing a scope that has no key is a no-op", () => {
    expect(() => clearIntentKey("never-minted")).not.toThrow();
  });
});
