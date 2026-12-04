/**
 * oneEngine — the audit's worked examples, run through the ONE surviving
 * cycle engine (predict.analyzeCycle) and through the Coach-facing context
 * builder, proving every surface reads the same answer from the same input.
 *
 * The figures below are the hand-computed proofs from the 2026-12-04 cycle
 * system audit (bloom-cycle-system-audit-2026-12-04.md, D4). Before this
 * slice, a second engine (intel.analyseCycle) answered the same input with
 * a different window (Dec 20–24) and a different confidence ("moderate ·
 * 66") — that engine and the canonical bridge are deleted; these tests pin
 * the surviving engine's answers so the disagreement cannot return.
 */

import { describe, expect, it } from "vitest";

import { analyzeCycle, type PeriodLog } from "./predict";
import { buildCycleContext } from "@/lib/womens/context";

const log = (start: string, excluded = false): PeriodLog => ({
  id: `log-${start}`,
  start,
  end: null,
  flow: "medium",
  ...(excluded ? { excluded: true } : {}),
});

/* Audit Example 1: starts 2026-08-03, 08-31, 09-28 (EXCLUDED), 10-27, 11-24;
   today 2026-12-04. Hand proof: lengths [28, 28], weighted average 28,
   cycle day 11, follicular, next start 2026-12-22, confidence low, window
   Dec 19–25, ovulation Dec 8, fertile Dec 3–9. */
const EXAMPLE_1_LOGS: PeriodLog[] = [
  log("2026-08-03"),
  log("2026-08-31"),
  log("2026-09-28", true),
  log("2026-10-27"),
  log("2026-11-24"),
];
const EXAMPLE_1_TODAY = "2026-12-04";

describe("audit Example 1 — one engine, the hand-computed answer", () => {
  const a = analyzeCycle(EXAMPLE_1_LOGS, EXAMPLE_1_TODAY);

  it("honours the exclusion: lengths [28, 28], average 28", () => {
    expect(a.cycleLengths).toEqual([28, 28]);
    expect(Math.round(a.averageLength)).toBe(28);
    expect(a.stats.excludedCycles).toBe(1);
  });

  it("places today: cycle day 11, follicular", () => {
    expect(a.cycleDay).toBe(11);
    expect(a.phase).toBe("follicular");
    expect(a.phaseLabel).toBe("Follicular");
  });

  it("predicts next start 2026-12-22 at low confidence, window Dec 19–25", () => {
    expect(a.nextStart).toBe("2026-12-22");
    expect(a.confidence).toBe("low");
    expect(a.nextWindow).toEqual({ from: "2026-12-19", to: "2026-12-25", spread: 3 });
  });

  it("ovulation Dec 8, fertile window Dec 3–9", () => {
    expect(a.ovulationDate).toBe("2026-12-08");
    expect(a.fertileStart).toBe("2026-12-03");
    expect(a.fertileEnd).toBe("2026-12-09");
  });
});

/* Audit Example 2 (exclusion stress): starts 2026-08-03, 08-31, 10-10
   (EXCLUDED), 11-07. Hand proof: lengths [28], average 28, next start
   2026-12-05, confidence low. Ignoring the flag would give average 32,
   next Dec 9, medium — the answer the deleted second engine's class of
   bug produced. */
const EXAMPLE_2_LOGS: PeriodLog[] = [
  log("2026-08-03"),
  log("2026-08-31"),
  log("2026-10-10", true),
  log("2026-11-07"),
];

describe("audit Example 2 — exclusion stress", () => {
  const a = analyzeCycle(EXAMPLE_2_LOGS, EXAMPLE_1_TODAY);

  it("lengths [28], average 28, next 2026-12-05, low confidence", () => {
    expect(a.cycleLengths).toEqual([28]);
    expect(Math.round(a.averageLength)).toBe(28);
    expect(a.nextStart).toBe("2026-12-05");
    expect(a.confidence).toBe("low");
  });
});

describe("one input → one answer on every surface", () => {
  it("the Coach-facing context builder reports the engine's figures verbatim", () => {
    const a = analyzeCycle(EXAMPLE_1_LOGS, EXAMPLE_1_TODAY);
    const ctx = buildCycleContext({
      logs: EXAMPLE_1_LOGS,
      today: EXAMPLE_1_TODAY,
      mode: "tracking",
    });
    expect(ctx.state).toBe("available");
    if (ctx.state !== "available") return;
    expect(ctx.cycleDay).toBe(a.cycleDay);
    expect(ctx.phase).toBe(a.phase);
    expect(ctx.nextStart).toBe(a.nextStart);
    expect(ctx.confidence).toBe(a.confidence);
    expect(ctx.nextWindow).toEqual(a.nextWindow);
  });
});
