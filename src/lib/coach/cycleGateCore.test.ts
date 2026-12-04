/**
 * The coach function's server-side cycle gate — the exact pure module
 * the deployed function bundles
 * (supabase/functions/coach/cycle-gate-core.ts), exercised the way
 * consent-core is (M-304, audit F-26/D6).
 *
 * The properties that matter:
 *   · a request carrying no cycle facts is untouched — the gate
 *     never invents a strip (or a read) where there is nothing to
 *     verify;
 *   · a read that does not answer strips as strip_unverified —
 *     unverified facts are never cited, and the strip is not an
 *     error: the Coach answers with the "does NOT track a cycle"
 *     line instead;
 *   · the synced mode decides before the data counts: off (or no
 *     readable mode) strips as strip_mode_off;
 *   · both kinds of synced data must exist — periods alone or day
 *     entries alone strip as strip_no_data, the same rule the client
 *     gate states (src/lib/cycle/coachGate.ts).
 */

import { describe, expect, it } from "vitest";

import {
  countRows,
  decideCycleGate,
  extractCycleMode,
  type CycleGateRead,
} from "../../../supabase/functions/coach/cycle-gate-core";

/** A cycle_state PostgREST result carrying the given settings. */
const stateRows = (settings: unknown): unknown => [{ settings }];

const okRead = (overrides: Partial<Extract<CycleGateRead, { ok: true }>> = {}): CycleGateRead => ({
  ok: true,
  stateRows: stateRows({ mode: "tracking" }),
  periodRows: [{ id: "p1" }],
  entryRows: [{ date: "2026-12-01" }],
  ...overrides,
});

describe("cycle gate — nothing to strip", () => {
  it("keeps a request with no cycle facts, even when the read failed", () => {
    expect(decideCycleGate({ ok: false }, false)).toEqual({ kind: "keep" });
  });

  it("keeps a request with no cycle facts, whatever the record holds", () => {
    expect(decideCycleGate(okRead(), false)).toEqual({ kind: "keep" });
  });
});

describe("cycle gate — fail closed on evidence", () => {
  it("strips as unverified when the reads did not answer", () => {
    expect(decideCycleGate({ ok: false }, true)).toEqual({ kind: "strip_unverified" });
  });
});

describe("cycle gate — the synced mode decides first", () => {
  it("strips as mode-off when the synced mode is off", () => {
    expect(decideCycleGate(okRead({ stateRows: stateRows({ mode: "off" }) }), true)).toEqual({
      kind: "strip_mode_off",
    });
  });

  it("strips as mode-off when the account has no cycle_state row", () => {
    expect(decideCycleGate(okRead({ stateRows: [] }), true)).toEqual({
      kind: "strip_mode_off",
    });
  });

  it("strips as mode-off when the settings carry no readable mode", () => {
    expect(decideCycleGate(okRead({ stateRows: stateRows({}) }), true)).toEqual({
      kind: "strip_mode_off",
    });
  });
});

describe("cycle gate — both kinds of synced data must exist", () => {
  it("strips as no-data when there are periods but no day entries", () => {
    expect(decideCycleGate(okRead({ entryRows: [] }), true)).toEqual({
      kind: "strip_no_data",
    });
  });

  it("strips as no-data when there are day entries but no periods", () => {
    expect(decideCycleGate(okRead({ periodRows: [] }), true)).toEqual({
      kind: "strip_no_data",
    });
  });

  it("keeps a tracking record with both kinds of data", () => {
    expect(decideCycleGate(okRead(), true)).toEqual({ kind: "keep" });
  });

  it("keeps a paused record with both kinds of data", () => {
    expect(decideCycleGate(okRead({ stateRows: stateRows({ mode: "paused" }) }), true)).toEqual({
      kind: "keep",
    });
  });
});

describe("cycle gate — the row readers", () => {
  it("extractCycleMode reads the mode out of the settings document", () => {
    expect(extractCycleMode(stateRows({ mode: "paused" }))).toBe("paused");
  });

  it("extractCycleMode yields null for unreadable shapes", () => {
    expect(extractCycleMode(null)).toBeNull();
    expect(extractCycleMode([])).toBeNull();
    expect(extractCycleMode([{}])).toBeNull();
    expect(extractCycleMode(stateRows({ mode: 42 }))).toBeNull();
  });

  it("countRows counts arrays and treats anything else as none", () => {
    expect(countRows([{ id: 1 }, { id: 2 }])).toBe(2);
    expect(countRows(null)).toBe(0);
    expect(countRows({})).toBe(0);
  });
});
