import { describe, expect, it } from "vitest";

import {
  addDays,
  analyzeCycle,
  assessLogDraft,
  describeNextPeriod,
  describeNextPeriodShort,
  effectiveMaxPlausible,
  fertileEstimateGate,
  MAX_BLEED_DAYS,
  validateLogDraft,
  type PeriodLog,
} from "./predict";

const TODAY = "2026-09-07";
const ago = (n: number) => addDays(TODAY, -n);

const existing: PeriodLog[] = [
  { id: "a", start: ago(64), end: ago(60), flow: "medium" },
  { id: "b", start: ago(35), end: ago(31), flow: "medium" },
  { id: "c", start: ago(6), end: null, flow: "heavy" },
];

describe("validateLogDraft, the hard walls", () => {
  it("refuses a future start", () => {
    expect(validateLogDraft({ start: addDays(TODAY, 1) }, existing, TODAY).start).toMatch(/future/);
  });

  it("refuses a duplicate start and points at editing", () => {
    expect(validateLogDraft({ start: ago(6) }, existing, TODAY).start).toMatch(/already have/);
  });

  it("refuses a start inside another period's span", () => {
    expect(validateLogDraft({ start: ago(33) }, existing, TODAY).start).toMatch(/falls inside/);
  });

  it("allows the same start while editing that entry", () => {
    expect(validateLogDraft({ start: ago(6) }, existing, TODAY, "c")).toEqual({});
  });

  it("allows a two-year-old date (warned, not blocked) but refuses ten-year-old ones", () => {
    expect(validateLogDraft({ start: ago(800) }, existing, TODAY)).toEqual({});
    expect(validateLogDraft({ start: ago(3700) }, existing, TODAY).start).toMatch(/years back/);
  });

  it("refuses an end before the start, a future end, and an absurd bleed length", () => {
    expect(validateLogDraft({ start: ago(6), end: ago(7) }, [], TODAY).end).toMatch(/before/);
    expect(validateLogDraft({ start: ago(6), end: addDays(TODAY, 1) }, [], TODAY).end).toMatch(
      /future/,
    );
    expect(
      validateLogDraft({ start: ago(140), end: ago(140 - MAX_BLEED_DAYS - 1) }, [], TODAY).end,
    ).toMatch(/more than/);
  });

  it("allows a real long bleed past the old 30-day cap", () => {
    /* Census fix: a true end more than 30 days after the start used to be
       refused on every path, so a long episode could never be closed. The
       ceiling is now the engine's hard cycle bound (90 days). */
    expect(validateLogDraft({ start: ago(45), end: ago(1) }, [], TODAY)).toEqual({});
    expect(validateLogDraft({ start: ago(100), end: ago(11) }, [], TODAY)).toEqual({});
  });

  it("allows a long-but-real bleed of 12 days", () => {
    expect(validateLogDraft({ start: ago(20), end: ago(9) }, [], TODAY)).toEqual({});
  });

  it("refuses an end date that runs into the next logged period", () => {
    // editing "b" (35 days ago) so its end lands on / past c's start (6 days ago)
    const errors = validateLogDraft({ start: ago(35), end: ago(6) }, existing, TODAY, "b");
    expect(errors.end).toMatch(/runs into/);
  });

  it("still refuses notes longer than 400 characters", () => {
    expect(
      validateLogDraft({ start: ago(1), notes: "x".repeat(401) }, [], TODAY).notes,
    ).toBeDefined();
  });
});

describe("assessLogDraft, soft margins that still save", () => {
  it("warns (does not block) when a start lands too close to the previous one", () => {
    const a = assessLogDraft({ start: ago(2) }, existing, TODAY);
    expect(a.errors).toEqual({});
    expect(a.gapBefore).toBe(4);
    expect(a.warnings.map((w) => w.key)).toEqual(["gap"]);
    expect(a.warnings[0]!.message).toMatch(/left out of your average/);
  });

  it("warns when a start is noticeably earlier than the person's own average", () => {
    const a = assessLogDraft({ start: addDays(ago(6), 0) }, existing.slice(0, 2), TODAY, null, {
      averageLength: 29,
    });
    // ago(6) is 29 days after b → no warning
    expect(a.warnings).toEqual([]);
    const early = assessLogDraft({ start: ago(15) }, existing.slice(0, 2), TODAY, null, {
      averageLength: 29,
    });
    expect(early.warnings[0]!.message).toMatch(/earlier than your usual/);
  });

  it("warns about a bleed longer than ten days but keeps it", () => {
    const a = assessLogDraft({ start: ago(20), end: ago(9) }, [], TODAY);
    expect(a.errors).toEqual({});
    expect(a.warnings[0]!.key).toBe("end");
    expect(a.warnings[0]!.message).toMatch(/12 days/);
  });

  it("warns about a very old date instead of refusing it", () => {
    const a = assessLogDraft({ start: ago(900) }, [], TODAY);
    expect(a.errors).toEqual({});
    expect(a.warnings[0]!.key).toBe("start");
  });

  it("is quiet for an ordinary, on-rhythm entry", () => {
    const a = assessLogDraft({ start: ago(6), end: ago(2) }, existing.slice(0, 2), TODAY, null, {
      averageLength: 29,
    });
    expect(a.errors).toEqual({});
    expect(a.warnings).toEqual([]);
  });
});

describe("analyzeCycle, what the check-ins rely on", () => {
  it("a genuinely long last bleed does not redefine the usual period length", () => {
    /* A 20-day episode is recorded truth, but the averaged history (<= 15
       day bound) stays the "usual length" — one episode must not stretch
       every phase window. */
    const logs: PeriodLog[] = [
      { id: "a", start: ago(90), end: ago(86) }, // 5 days
      { id: "b", start: ago(61), end: ago(57) }, // 5 days
      { id: "c", start: ago(32), end: ago(13) }, // 20 days
    ];
    const a = analyzeCycle(logs, TODAY);
    expect(a.periodLength).toBe(5);
  });

  it("excludes implausible gaps and flags them with a midpoint suggestion", () => {
    const logs: PeriodLog[] = [
      { id: "x", start: ago(100) },
      { id: "y", start: ago(10) },
    ];
    const a = analyzeCycle(logs, TODAY);
    expect(a.cycleLengths).toEqual([]);
    expect(a.isGeneric).toBe(true);
    expect(a.gaps[0]!.suggestedMissedDate).toBe(ago(55));
  });

  it("reports lateness only from three days past the prediction (medium+ confidence)", () => {
    const logs: PeriodLog[] = [
      { id: "a", start: ago(118) },
      { id: "b", start: ago(89) },
      { id: "c", start: ago(60) },
      { id: "d", start: ago(31) }, // 3 steady cycles → medium; average 29 → due 2 days ago
    ];
    expect(analyzeCycle(logs, TODAY).confidence).toBe("medium");
    expect(analyzeCycle(logs, TODAY).isLate).toBe(false);
    expect(analyzeCycle(logs, addDays(TODAY, 1)).isLate).toBe(true);
  });

  it("waits a week before calling a rough estimate late (low confidence)", () => {
    const logs: PeriodLog[] = [
      { id: "a", start: ago(89) },
      { id: "b", start: ago(60) },
      { id: "c", start: ago(31) }, // only 2 usable cycles → low; due 2 days ago
    ];
    expect(analyzeCycle(logs, TODAY).confidence).toBe("low");
    expect(analyzeCycle(logs, addDays(TODAY, 4)).isLate).toBe(false); // 6 days past
    expect(analyzeCycle(logs, addDays(TODAY, 5)).isLate).toBe(true); // 7 days past
    expect(
      analyzeCycle(logs, addDays(TODAY, 5)).flags.find((f) => f.kind === "late")?.title,
    ).toMatch(/past a rough estimate/);
  });

  it("is never late against the population fallback", () => {
    // one period, a natural 35-day body: on day 32 the 28-day guess is 3 days "past"
    const logs: PeriodLog[] = [{ id: "a", start: ago(31), end: ago(27) }];
    const a = analyzeCycle(logs, TODAY);
    expect(a.isGeneric).toBe(true);
    expect(a.lateBy).toBe(3);
    expect(a.isLate).toBe(false);
    expect(a.flags.map((f) => f.kind)).not.toContain("late");
    // and the honest window is wide
    expect(a.nextWindow?.spread).toBe(4);
  });

  it("does not call a 54-day cycle 'luteal' when there is no pattern to be late against", () => {
    const logs: PeriodLog[] = [{ id: "a", start: ago(54), end: ago(50) }];
    const a = analyzeCycle(logs, TODAY);
    expect(a.isGeneric).toBe(true);
    expect(a.cycleDay).toBe(55);
    expect(a.phase).toBe("late");
    expect(a.phaseLabel).toBe("Past predicted date");
    expect(a.overdue).toBe(true);
    expect(a.overdueDays).toBe(27);
    const flag = a.flags.find((f) => f.id === "overdue");
    expect(flag?.title).toMatch(/Day 55/);
    expect(flag?.action?.start).toBe(TODAY);
  });

  it("keeps a reasonably long cycle inside the grace window as luteal", () => {
    // 40 days on a 28-day placeholder is 12 past — still inside the 14-day grace
    const logs: PeriodLog[] = [{ id: "a", start: ago(39), end: ago(35) }];
    const a = analyzeCycle(logs, TODAY);
    expect(a.overdue).toBe(false);
    expect(a.phase).toBe("luteal");
  });

  it("gives a window that widens as confidence falls", () => {
    const steady: PeriodLog[] = [0, 1, 2, 3, 4].map((i) => ({
      id: `s${i}`,
      start: ago(10 + (4 - i) * 28),
    }));
    const high = analyzeCycle(steady, TODAY);
    expect(high.confidence).toBe("high");
    expect(high.nextWindow?.spread).toBe(1);

    const uneven: PeriodLog[] = [
      { id: "a", start: ago(129) },
      { id: "b", start: ago(108) }, // 21
      { id: "c", start: ago(70) }, // 38
      { id: "d", start: ago(44) }, // 26
      { id: "e", start: ago(0) }, // 44
    ];
    const low = analyzeCycle(uneven, TODAY);
    expect(low.confidence).toBe("low");
    expect(low.nextWindow!.spread).toBeGreaterThanOrEqual(3);
    expect(low.nextWindow!.from < low.nextStart!).toBe(true);
    expect(low.nextWindow!.to > low.nextStart!).toBe(true);
  });
});

describe("fertileEstimateGate, when a calendar estimate would be a guess", () => {
  it("never judges on fewer than three measured cycles", () => {
    expect(fertileEstimateGate([]).suppressed).toBe(false);
    expect(fertileEstimateGate([21, 40]).suppressed).toBe(false);
  });

  it("suppresses when recent cycles spread over more than 9 days", () => {
    const g = fertileEstimateGate([26, 33, 24, 35]);
    expect(g.suppressed).toBe(true);
    expect(g.reason).toMatch(/24 to 35 days/);
  });

  it("suppresses when most recent cycles sit outside 21-35 days", () => {
    expect(fertileEstimateGate([38, 39, 38]).suppressed).toBe(true);
    expect(fertileEstimateGate([19, 20, 28]).suppressed).toBe(true);
  });

  it("keeps estimates for a steady record inside the range", () => {
    expect(fertileEstimateGate([27, 29, 28, 30]).suppressed).toBe(false);
    expect(fertileEstimateGate([27, 29, 28, 30]).reason).toBeNull();
  });

  it("analyzeCycle withholds the fertile dates and says why", () => {
    const logs: PeriodLog[] = [
      { id: "a", start: ago(140) },
      { id: "b", start: ago(114) }, // 26
      { id: "c", start: ago(81) }, // 33
      { id: "d", start: ago(57) }, // 24
      { id: "e", start: ago(22) }, // 35
    ];
    const a = analyzeCycle(logs, TODAY);
    expect(a.fertileSuppressed).toBe(true);
    expect(a.ovulationDate).toBeNull();
    expect(a.fertileStart).toBeNull();
    expect(a.fertileEnd).toBeNull();
    expect(a.forecast[0]!.fertileStart).toBeNull();
    // the next-period window still stands — it is a range, not a date claim
    expect(a.nextStart).not.toBeNull();
  });
});

describe("analyzeCycle, long cycles are a rhythm, not a mistake", () => {
  const longHistory: PeriodLog[] = [
    { id: "a", start: ago(155) },
    { id: "b", start: ago(103) }, // 52
    { id: "c", start: ago(55) }, // 48
    { id: "d", start: ago(0) }, // 55
  ];

  it("accepts consistent long cycles once two consecutive gaps agree", () => {
    const a = analyzeCycle(longHistory, TODAY);
    expect(a.longCyclesAccepted).toBe(true);
    expect(a.maxPlausible).toBe(55);
    expect(a.cycleLengths).toEqual([52, 48, 55]);
    expect(a.isGeneric).toBe(false);
    expect(a.confidence).not.toBe("none");
    expect(a.flags.map((f) => f.kind)).not.toContain("anomaly");
    expect(a.flags.map((f) => f.kind)).toContain("long-cycles");
    expect(Math.round(a.averageLength)).toBeGreaterThan(48);
  });

  it("still treats a single long gap in an otherwise ordinary record as a probable missed log", () => {
    const logs: PeriodLog[] = [
      { id: "a", start: ago(115) },
      { id: "b", start: ago(87) }, // 28
      { id: "c", start: ago(29) }, // 58 — alone
      { id: "d", start: ago(0) }, // 29
    ];
    const a = analyzeCycle(logs, TODAY);
    expect(a.longCyclesAccepted).toBe(false);
    expect(a.cycleLengths).toEqual([28, 29]);
    expect(a.gaps[1]!.plausible).toBe(false);
  });

  it("honours what the person confirmed, up to the hard ceiling", () => {
    const logs: PeriodLog[] = [
      { id: "a", start: ago(87) },
      { id: "b", start: ago(29) }, // 58 — alone, but confirmed
      { id: "c", start: ago(0) }, // 29
    ];
    expect(analyzeCycle(logs, TODAY).cycleLengths).toEqual([29]);
    const confirmed = analyzeCycle(logs, TODAY, { personalMaxPlausible: 58 });
    expect(confirmed.cycleLengths).toEqual([58, 29]);
    expect(confirmed.maxPlausible).toBe(58);
    // a 200-day postpartum gap is never one cycle, whatever was confirmed
    const huge = analyzeCycle(
      [
        { id: "x", start: ago(229) },
        { id: "y", start: ago(29) },
        { id: "z", start: ago(0) },
      ],
      TODAY,
      { personalMaxPlausible: 200 },
    );
    expect(huge.maxPlausible).toBe(90);
    expect(huge.gaps[0]!.plausible).toBe(false);
  });

  it("effectiveMaxPlausible needs agreement, not just length", () => {
    const o = { maxPlausible: 45, hardMaxPlausible: 90, longCycleAgreement: 7 };
    expect(effectiveMaxPlausible([28, 60, 29], o)).toBe(45);
    expect(effectiveMaxPlausible([50, 70], o)).toBe(45); // 20 days apart — not a rhythm
    expect(effectiveMaxPlausible([50, 56], o)).toBe(56);
    expect(effectiveMaxPlausible([95, 96], o)).toBe(45); // beyond the hard ceiling
  });
});

describe("describeNextPeriod, one sentence every surface can quote", () => {
  const steady = (n: number, len: number, lastStartAgo: number): PeriodLog[] =>
    Array.from({ length: n }, (_, i) => {
      const s = addDays(TODAY, -lastStartAgo - (n - 1 - i) * len);
      return { id: `p${i}`, start: s, end: addDays(s, 4), flow: "medium" as const };
    });

  it("gives an estimated window even at high confidence (H-1: never a bare date)", () => {
    const a = analyzeCycle(steady(6, 28, 10), TODAY);
    expect(a.confidence).toBe("high");
    expect(describeNextPeriod(a)).toMatch(/^Next period estimated between .+ and .+$/);
    expect(describeNextPeriodShort(a)).toMatch(/^est\. /);
  });

  it("gives a window at medium confidence", () => {
    /* four periods → three cycles; too few for "high", steady enough for "medium" */
    const a = analyzeCycle(steady(4, 28, 10), TODAY);
    expect(a.confidence).toBe("medium");
    expect(describeNextPeriod(a)).toMatch(/^Next period estimated between .+ and .+$/);
  });

  it("calls a low-confidence estimate rough and shows the window", () => {
    /* the audit's example: 21 / 38 / 26 / 44 — ±9 days, which is "low" */
    const logs: PeriodLog[] = [
      { id: "a", start: addDays(TODAY, -139), flow: "medium" },
      { id: "b", start: addDays(TODAY, -118), flow: "medium" }, // 21
      { id: "c", start: addDays(TODAY, -80), flow: "medium" }, // 38
      { id: "d", start: addDays(TODAY, -54), flow: "medium" }, // 26
      { id: "e", start: addDays(TODAY, -10), flow: "medium" }, // 44
    ];
    const a = analyzeCycle(logs, TODAY);
    expect(a.confidence).toBe("low");
    expect(describeNextPeriod(a)).toMatch(/^Next period roughly estimated between .+ and .+$/);
    expect(describeNextPeriodShort(a)).toMatch(/^est\. /);
  });

  it("never dresses the 28-day fallback up as a prediction", () => {
    const a = analyzeCycle([{ id: "only", start: addDays(TODAY, -10), flow: "medium" }], TODAY);
    expect(a.confidence).toBe("none");
    expect(describeNextPeriod(a)).toMatch(
      /starting assumption of a 28-day cycle, not your pattern yet/,
    );
    expect(describeNextPeriodShort(a)).toBe("guide only (28-day)");
  });

  it("says how late, once the engine calls it late", () => {
    const a = analyzeCycle(steady(6, 28, 31), TODAY); // 3 days past a high-confidence estimate
    expect(a.isLate).toBe(true);
    expect(describeNextPeriod(a)).toMatch(/^3 days later than predicted \(.*\)$/);
    expect(describeNextPeriodShort(a)).toBe("3d late");
  });

  it("points at a future-dated entry instead of predicting from it", () => {
    const a = analyzeCycle([{ id: "z", start: addDays(TODAY, 3), flow: null }], TODAY);
    expect(describeNextPeriod(a)).toMatch(/starts .*, a date in the future$/);
    expect(describeNextPeriodShort(a)).toMatch(/^starts /);
  });

  it("has nothing to say with nothing logged", () => {
    expect(describeNextPeriod(analyzeCycle([], TODAY))).toBeNull();
    expect(describeNextPeriodShort(analyzeCycle([], TODAY))).toBeNull();
  });
});

describe("analyzeCycle, exclude-a-cycle (Wave B8)", () => {
  const fourSteady = (excludedId?: string): PeriodLog[] =>
    [112, 84, 56, 28].map((n, i) => ({
      id: `p${i}`,
      start: ago(n),
      end: ago(n - 4),
      ...(excludedId === `p${i}` ? { excluded: true } : {}),
    }));

  it("drops the intervals touching an excluded period from the lengths", () => {
    expect(analyzeCycle(fourSteady(), TODAY).cycleLengths).toEqual([28, 28, 28]);
    const a = analyzeCycle(fourSteady("p1"), TODAY);
    /* p1 sits between p0 and p2: both touching intervals leave the maths,
       only p2 → p3 still counts. The record itself is untouched. */
    expect(a.cycleLengths).toEqual([28]);
    expect(a.stats.excludedCycles).toBe(1);
    /* The predict-path "cycles logged" stat counts counted lengths (the
       canonical projection counts entries instead — a pre-existing
       divergence between the two producers, not this change). */
    expect(a.stats.cyclesLogged).toBe(1);
  });

  it("explains an excluded-adjacent gap instead of suggesting a missed period", () => {
    const logs: PeriodLog[] = [
      { id: "x", start: ago(100) },
      { id: "y", start: ago(10), excluded: true },
    ];
    const a = analyzeCycle(logs, TODAY);
    expect(a.gaps[0]!.plausible).toBe(false);
    expect(a.gaps[0]!.suggestedMissedDate).toBeNull();
    expect(a.gaps[0]!.reason).toMatch(/excluded/);
  });

  it("keeps an excluded period's bleed out of the bleed average", () => {
    const logs: PeriodLog[] = [
      { id: "a", start: ago(90), end: ago(86) }, // 5 days
      { id: "b", start: ago(61), end: ago(50), excluded: true }, // 12 days, excluded
      { id: "c", start: ago(32), end: ago(28) }, // 5 days
    ];
    /* Counted, the 12-day bleed would pull the average to ~7.3. */
    expect(analyzeCycle(logs, TODAY).stats.averageBleed).toBe(5);
  });
});
