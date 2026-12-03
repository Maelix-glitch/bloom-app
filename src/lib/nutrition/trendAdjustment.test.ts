/**
 * M-268 (Grand Phase targets pass) — the weight-trend proposal.
 *
 * The trigger gates, the sign of the step in all four directions,
 * the ±200 kcal cap, and the ×1,100 math — pinned against
 * hand-computed fixtures. The proposal is an estimate from the
 * weigh-in record; these tests pin the arithmetic and the
 * silences (too few entries, too short a span, the wrong goal,
 * a gap inside the noise tolerance), never a health outcome.
 */
import { describe, expect, it } from "vitest";
import type { WeighIn } from "../health/body";
import {
  TREND_KCAL_PER_KG_WEEK,
  TREND_MAX_STEP_KCAL,
  trendProposalFor,
} from "./trendAdjustment";

function weighIns(...entries: [string, number][] ): WeighIn[] {
  return entries.map(([date, kg]) => ({ date, kg }));
}

/* A 21-day lose record: 80.0 → 79.6 kg over 20 days = −0.14 kg/wk
   against a delivered pace of 0.5 kg/wk. */
const SLOW_LOSS = weighIns(
  ["2026-11-01", 80.0],
  ["2026-11-08", 79.9],
  ["2026-11-15", 79.7],
  ["2026-11-21", 79.6],
);

describe("M-268 · trend proposal trigger gates", () => {
  it("stays silent with fewer than 4 weigh-ins", () => {
    expect(
      trendProposalFor({
        weighIns: SLOW_LOSS.slice(0, 3),
        goal: "lose",
        expectedRateKgPerWeek: 0.5,
        today: "2026-11-21",
      }),
    ).toBeNull();
  });

  it("stays silent when the span is under 14 days", () => {
    expect(
      trendProposalFor({
        weighIns: weighIns(
          ["2026-11-10", 80.0],
          ["2026-11-13", 79.8],
          ["2026-11-17", 79.6],
          ["2026-11-20", 79.4],
        ),
        goal: "lose",
        expectedRateKgPerWeek: 0.5,
        today: "2026-11-20",
      }),
    ).toBeNull();
  });

  it("never proposes for recomp or maintain, however the record moves", () => {
    for (const goal of ["recomp", "maintain"] as const) {
      expect(
        trendProposalFor({
          weighIns: SLOW_LOSS,
          goal,
          expectedRateKgPerWeek: 0.5,
          today: "2026-11-21",
        }),
      ).toBeNull();
    }
  });

  it("stays silent when the target delivered no pace to judge against", () => {
    expect(
      trendProposalFor({
        weighIns: SLOW_LOSS,
        goal: "lose",
        expectedRateKgPerWeek: null,
        today: "2026-11-21",
      }),
    ).toBeNull();
  });

  it("stays silent when the trend matches the pace (gap inside the tolerance)", () => {
    /* 80.0 → 78.6 over 20 days = −0.49 kg/wk against 0.5 expected:
       implied error (−0.5 − (−0.49)) × 1,100 = −11 kcal/day. */
    expect(
      trendProposalFor({
        weighIns: weighIns(
          ["2026-11-01", 80.0],
          ["2026-11-08", 79.6],
          ["2026-11-15", 79.1],
          ["2026-11-21", 78.6],
        ),
        goal: "lose",
        expectedRateKgPerWeek: 0.5,
        today: "2026-11-21",
      }),
    ).toBeNull();
  });

  it("reads only the last 35 days: older weigh-ins are history, not trend", () => {
    /* A steep old drop outside the window must not leak in: the
       windowed record is the slow loss above. */
    const proposal = trendProposalFor({
      weighIns: [...weighIns(["2026-09-01", 95.0]), ...SLOW_LOSS],
      goal: "lose",
      expectedRateKgPerWeek: 0.5,
      today: "2026-11-21",
    });
    expect(proposal).not.toBeNull();
    expect(proposal!.fromDate).toBe("2026-11-01");
    expect(proposal!.points).toBe(4);
  });
});

describe("M-268 · trend proposal math", () => {
  it("the conversion constant is the engine's own: 7,700 ÷ 7 = 1,100", () => {
    expect(TREND_KCAL_PER_KG_WEEK).toBe(1100);
  });

  it("losing slower than the pace proposes a lower target, capped at −200", () => {
    /* Actual −0.14 kg/wk (rounded from −0.4 kg over 20 days);
       implied = (−0.5 − (−0.14)) × 1,100 = −396 → capped −200. */
    const proposal = trendProposalFor({
      weighIns: SLOW_LOSS,
      goal: "lose",
      expectedRateKgPerWeek: 0.5,
      today: "2026-11-21",
    })!;
    expect(proposal.spanDays).toBe(20);
    expect(proposal.weightChangeKg).toBe(-0.4);
    expect(proposal.actualKgPerWeek).toBe(-0.14);
    expect(proposal.expectedKgPerWeek).toBe(-0.5);
    expect(proposal.impliedErrorKcal).toBe(-396);
    expect(proposal.proposedDeltaKcal).toBe(-TREND_MAX_STEP_KCAL);
  });

  it("losing faster than the pace proposes a higher target", () => {
    /* 80.0 → 77.4 over 20 days = −0.91 kg/wk against −0.5:
       implied = (−0.5 − (−0.91)) × 1,100 = +451 → capped +200. */
    const proposal = trendProposalFor({
      weighIns: weighIns(
        ["2026-11-01", 80.0],
        ["2026-11-08", 79.2],
        ["2026-11-15", 78.2],
        ["2026-11-21", 77.4],
      ),
      goal: "lose",
      expectedRateKgPerWeek: 0.5,
      today: "2026-11-21",
    })!;
    expect(proposal.impliedErrorKcal).toBe(451);
    expect(proposal.proposedDeltaKcal).toBe(200);
  });

  it("gaining slower than the pace proposes a higher target, uncapped under the cap", () => {
    /* 60.0 → 60.4 over 20 days = +0.14 kg/wk against +0.3:
       implied = (0.3 − 0.14) × 1,100 = +176, under the cap. */
    const proposal = trendProposalFor({
      weighIns: weighIns(
        ["2026-11-01", 60.0],
        ["2026-11-08", 60.1],
        ["2026-11-15", 60.3],
        ["2026-11-21", 60.4],
      ),
      goal: "gain",
      expectedRateKgPerWeek: 0.3,
      today: "2026-11-21",
    })!;
    expect(proposal.expectedKgPerWeek).toBe(0.3);
    expect(proposal.impliedErrorKcal).toBe(176);
    expect(proposal.proposedDeltaKcal).toBe(176);
  });

  it("gaining faster than the pace proposes a lower target", () => {
    /* 60.0 → 61.8 over 20 days = +0.63 kg/wk against +0.3:
       implied = (0.3 − 0.63) × 1,100 = −363 → capped −200. */
    const proposal = trendProposalFor({
      weighIns: weighIns(
        ["2026-11-01", 60.0],
        ["2026-11-08", 60.6],
        ["2026-11-15", 61.2],
        ["2026-11-21", 61.8],
      ),
      goal: "gain",
      expectedRateKgPerWeek: 0.3,
      today: "2026-11-21",
    })!;
    expect(proposal.impliedErrorKcal).toBe(-363);
    expect(proposal.proposedDeltaKcal).toBe(-200);
  });

  it("holding steady on a loss goal is the largest downward signal", () => {
    /* No change at all against −0.5 expected:
       implied = (−0.5 − 0) × 1,100 = −550 → capped −200. */
    const proposal = trendProposalFor({
      weighIns: weighIns(
        ["2026-11-01", 80.0],
        ["2026-11-08", 80.1],
        ["2026-11-15", 79.9],
        ["2026-11-21", 80.0],
      ),
      goal: "lose",
      expectedRateKgPerWeek: 0.5,
      today: "2026-11-21",
    })!;
    expect(proposal.actualKgPerWeek).toBe(0);
    expect(proposal.proposedDeltaKcal).toBe(-200);
  });
});
