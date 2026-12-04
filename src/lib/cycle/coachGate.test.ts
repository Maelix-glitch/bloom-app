/**
 * The client half of the Coach cycle gate (M-304, audit F-26/D6):
 * cycle facts leave the device only for a person who has not opted
 * out, whose mode is tracking or paused, and whose record holds real
 * entries of BOTH kinds. The server half states the same rule over
 * the synced account record (cycleGateCore.test.ts).
 */

import { describe, expect, it } from "vitest";

import { coachCycleAllowed } from "./coachGate";

describe("coach cycle gate — the client rule", () => {
  it("refuses when the person opted out of cycle tracking, even with a full record", () => {
    expect(
      coachCycleAllowed({ optedOut: true, mode: "tracking", periods: 3, dayLogs: 12 }),
    ).toBe(false);
  });

  it("refuses when the cycle mode is off, even with a full record", () => {
    expect(
      coachCycleAllowed({ optedOut: false, mode: "off", periods: 3, dayLogs: 12 }),
    ).toBe(false);
  });

  it("refuses when there are day logs but no period logs", () => {
    expect(
      coachCycleAllowed({ optedOut: false, mode: "tracking", periods: 0, dayLogs: 12 }),
    ).toBe(false);
  });

  it("refuses when there are period logs but no day logs", () => {
    expect(
      coachCycleAllowed({ optedOut: false, mode: "tracking", periods: 3, dayLogs: 0 }),
    ).toBe(false);
  });

  it("allows tracking with both kinds of entries", () => {
    expect(
      coachCycleAllowed({ optedOut: false, mode: "tracking", periods: 3, dayLogs: 12 }),
    ).toBe(true);
  });

  it("allows paused with both kinds of entries (paused still speaks, without predicting)", () => {
    expect(
      coachCycleAllowed({ optedOut: false, mode: "paused", periods: 1, dayLogs: 1 }),
    ).toBe(true);
  });
});
