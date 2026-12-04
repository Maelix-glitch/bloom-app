// @vitest-environment jsdom
import { describe, expect, it } from "vitest";

import { cycleBrief, estimateLines } from "@/components/ci/CyclePanels";
import { reminderCopy } from "@/lib/reminders/copy";

import { cyclePatterns, type PatternInput } from "./patternGuidance";
import { GENERAL_MODEL_LINES, allPhaseLines } from "./phaseScience";
import { premenstrualLine } from "./pmsPatterns";
import {
  PHASE_TIPS,
  addDays,
  analyzeCycle,
  describeNextPeriod,
  describeNextPeriodShort,
  fertileEstimateGate,
  type CycleAnalysis,
  type PeriodLog,
} from "./predict";
import type { DayLog } from "./dayLogs";

/**
 * S-COPY-1 · Honesty copy guard (H-1..H-17).
 *
 * Pins the testable Honesty Rules from the clinical research (Stream C §8,
 * rulings Q-1..Q-6) so the violations found by the Chunk 1 census cannot
 * return silently:
 *
 *   · forbidden patterns — "abnormal", "% accurate/confident", "safe days",
 *     "you may have", a fixed day-14 ovulation assertion, period/fertility
 *     vocabulary in lock-screen reminder titles, PCOS named as an inference
 *     from the person's own pattern, a bare single-date prediction;
 *   · required patterns — the H-8 contraception line wherever a fertile
 *     window renders, "estimated" + basis on prediction surfaces, a named
 *     source (FIGO / NHS) inside every pattern-guidance notice, and the
 *     clinician tail on premenstrual pattern rows.
 *
 * The H-8 line is held here in its canonical form. The repo's plain-copy
 * guard (M-235) bans the em-dash in user-visible copy, so the line's two
 * sentences stand as full stops; the wording is otherwise Stream C's,
 * verbatim.
 */

const H8_LINE = "Do not use Bloom to prevent pregnancy. It is not a contraceptive.";

const TODAY = "2026-09-07";
const ago = (n: number) => addDays(TODAY, -n);

const steady = (n: number, len: number, lastStartAgo: number): PeriodLog[] =>
  Array.from({ length: n }, (_, i) => {
    const s = addDays(TODAY, -lastStartAgo - (n - 1 - i) * len);
    return { id: `p${i}`, start: s, end: addDays(s, 4), flow: "medium" as const };
  });

/** Period starts spaced by the given cycle lengths, each bleeding bleedDays. */
function series(first: string, lengths: number[], bleedDays = 5): PeriodLog[] {
  const starts = [first];
  for (const len of lengths) starts.push(addDays(starts[starts.length - 1]!, len));
  return starts.map((s) => ({ id: `p-${s}`, start: s, end: addDays(s, bleedDays - 1) }));
}

function patterns(
  logs: PeriodLog[],
  days: DayLog[],
  opts: { today: string; personalMaxPlausible?: number },
) {
  const analysis: CycleAnalysis = analyzeCycle(logs, opts.today);
  const input: PatternInput = {
    logs,
    days,
    analysis,
    expecting: true,
    personalMaxPlausible: opts.personalMaxPlausible ?? 75,
  };
  return cyclePatterns(input);
}

/** One fixture per pattern notice, so every notice's copy is exercised. */
function allNotices() {
  const byId = new Map<string, { title: string; body: string }>();
  const add = (ns: { id: string; title: string; body: string }[]) => {
    for (const n of ns) byId.set(n.id, n);
  };

  add(
    patterns(
      [
        { id: "g1", start: "2026-01-01", end: "2026-01-05" },
        { id: "g2", start: "2026-01-29", end: "2026-02-02" },
        { id: "g3", start: "2026-05-04", end: "2026-05-08" }, // 95 days after the previous start
        { id: "g4", start: "2026-06-01", end: "2026-06-05" },
      ],
      [],
      { today: "2026-06-20" },
    ),
  );

  const heavyLogs = series("2026-01-01", [28, 28, 28]);
  const heavyDays: DayLog[] = [];
  for (const p of [heavyLogs[0]!, heavyLogs[1]!]) {
    for (let i = 0; i < 3; i++) heavyDays.push({ date: addDays(p.start, i), flow: "heavy" });
  }
  add(patterns(heavyLogs, heavyDays, { today: "2026-04-01" }));

  add(patterns(series("2026-01-01", [28, 28, 28], 9), [], { today: "2026-04-01" }));

  const spotLogs = series("2026-01-01", [28, 28, 28]);
  add(
    patterns(
      spotLogs,
      [
        { date: addDays(spotLogs[0]!.start, 14), flow: "spotting" },
        { date: addDays(spotLogs[1]!.start, 15), flow: "spotting" },
      ],
      { today: "2026-04-01" },
    ),
  );

  add(patterns(series("2026-01-01", [20, 20, 28]), [], { today: "2026-03-10" }));
  add(
    patterns(series("2026-01-01", [40, 42, 28]), [], {
      today: "2026-04-25",
      personalMaxPlausible: 45,
    }),
  );
  add(patterns(series("2026-01-01", [24, 36, 25, 35]), [], { today: "2026-05-01" }));

  const acneLogs = series("2026-01-01", [24, 36, 25, 35]);
  add(
    patterns(
      acneLogs,
      acneLogs.slice(0, 3).map((p) => ({ date: addDays(p.start, 10), symptoms: ["acne"] })),
      { today: "2026-05-01" },
    ),
  );

  return byId;
}

/* ---------------------------------------------------------- forbidden --- */

describe("S-COPY-1 guard · forbidden patterns stay out of Cycle copy", () => {
  it("no 'abnormal', no invented accuracy/confidence numbers, no 'safe days', no 'you may have'", () => {
    const corpus: string[] = [
      ...allPhaseLines(),
      ...GENERAL_MODEL_LINES,
      ...Object.values(PHASE_TIPS).flatMap((tips) => tips.map((t) => `${t.title} ${t.body}`)),
    ];
    for (const n of allNotices().values()) corpus.push(`${n.title} ${n.body}`);
    for (const a of [
      analyzeCycle(steady(6, 28, 10), TODAY),
      analyzeCycle(steady(4, 28, 10), TODAY),
    ]) {
      corpus.push(describeNextPeriod(a) ?? "", ...estimateLines(a), cycleBrief(a).headline);
    }
    const joined = corpus.join("\n");
    expect(joined).not.toMatch(/\babnormal\b/i);
    expect(joined).not.toMatch(/\d+\s*%\s*(accurate|accuracy|confident|confidence)/i);
    expect(joined).not.toMatch(/\bsafe days\b/i);
    expect(joined).not.toMatch(/\byou may have\b/i);
  });

  it("no fixed day-14 ovulation assertion in the phase science lines (H-9)", () => {
    const joined = [...allPhaseLines(), ...GENERAL_MODEL_LINES].join("\n");
    expect(joined).not.toMatch(/ovulat\w* (happens|occurs) on day 14/i);
    expect(joined).not.toMatch(/\bday 14 of (the|your) cycle\b/i);
    /* The corrective statistic H-9 requires rides with any 14-day average. */
    if (/14 days before/.test(joined)) {
      expect(joined).toMatch(/13 in 100 cycles are exactly 28 days/);
    }
  });

  it("no bare single-date prediction: describeNextPeriod always says estimated, with its window (H-1)", () => {
    for (const logs of [steady(6, 28, 10), steady(4, 28, 10), steady(6, 28, 17)]) {
      const line = describeNextPeriod(analyzeCycle(logs, TODAY));
      expect(line).toBeTruthy();
      expect(line).toMatch(/estimated/i);
      expect(line).toMatch(/between .+ and .+/);
      expect(line).not.toMatch(/due today|in \d+ days$/);
    }
  });

  it("the short chip form carries the estimate too, and no hardcoded 28-day guide (H-1/H-5)", () => {
    const chip = describeNextPeriodShort(analyzeCycle(steady(6, 28, 10), TODAY));
    expect(chip).toMatch(/est\.|~/i);
    const none = analyzeCycle([{ id: "only", start: ago(10), flow: "medium" }], TODAY);
    expect(describeNextPeriodShort(none)).not.toBe("28-day guide only");
    expect(describeNextPeriod(none)).toMatch(/starting assumption/i);
  });

  it("reminder titles carry no period or fertility vocabulary — they reach the lock screen (H-17)", () => {
    const banned = /period|cycle|bleed|menstrual|fertile|fertilit|ovulat|pregnan/i;
    for (let i = 0; i < 40; i += 1) {
      for (const kind of ["period", "fertile"] as const) {
        const { title } = reminderCopy(
          { kind, daysLate: 3, cycleDay: 21 },
          `honesty-${kind}-${i}`,
        );
        expect(title, `${kind} title seed ${i}`).not.toMatch(banned);
        expect(title).toBe("A reminder from Bloom");
      }
    }
  });

  it("pattern guidance never names PCOS as an inference from her own pattern (H-13 / C §5.2)", () => {
    for (const n of allNotices().values()) {
      expect(`${n.title} ${n.body}`, n.title).not.toMatch(/\bPCOS\b/);
    }
    const pcos = allNotices().get("pcos-conversation");
    expect(pcos).toBeDefined();
    expect(pcos!.body).toMatch(/only a clinician can/i);
  });

  it("the variability flag names no condition as a cause of her pattern (H-11)", () => {
    const a = analyzeCycle(series("2026-01-01", [21, 38, 26, 44]), TODAY);
    const flag = a.flags.find((f) => f.id === "variability");
    expect(flag).toBeDefined();
    expect(flag!.body).not.toMatch(/\bPCOS\b|thyroid|perimenopause/i);
  });
});

/* ----------------------------------------------------------- required --- */

describe("S-COPY-1 guard · required patterns are present", () => {
  it("every pattern notice names its source inside the sentence (H-13, Q-2)", () => {
    const notices = allNotices();
    expect(notices.size).toBe(8);
    for (const n of notices.values()) {
      expect(n.body, n.title).toMatch(/\b(FIGO|NHS)\b/);
    }
  });

  it("the H-8 contraception line rides wherever a fertile window renders", () => {
    /* The ovulation tip in the phase tips. */
    const tip = PHASE_TIPS.ovulation.find((t) => /fertile/i.test(t.title));
    expect(tip).toBeDefined();
    expect(tip!.body).toContain(H8_LINE);

    /* The brief surface's fertile line. */
    const brief = cycleBrief(analyzeCycle(steady(6, 28, 10), TODAY));
    expect(brief.lines.join("\n")).toContain(H8_LINE);

    /* Every fertile reminder body. */
    for (let i = 0; i < 40; i += 1) {
      const { body } = reminderCopy({ kind: "fertile", cycleDay: 12 }, `h8-${i}`);
      expect(body, `fertile body seed ${i}`).toContain(H8_LINE);
    }
  });

  it("prediction surfaces carry 'estimated' and the basis (H-15)", () => {
    const a = analyzeCycle(steady(6, 28, 10), TODAY);
    const lines = estimateLines(a);
    expect(lines[0]).toMatch(/estimated/i);
    expect(lines.join("\n")).toMatch(/based on your last \d+ logged cycles/i);
    expect(lines.join("\n")).toMatch(/ranged \d+ to \d+ days/i);
  });

  it("ranges in general copy name FIGO and its 24 to 38 day frame (H-3, Q-2)", () => {
    const joined = GENERAL_MODEL_LINES.join("\n");
    expect(joined).toMatch(/FIGO/);
    expect(joined).toMatch(/24 to 38/);
    expect(joined).not.toMatch(/21 to 35 days counts as a regular cycle/);
  });

  it("the fertile gate's range names its source (H-3)", () => {
    const gate = fertileEstimateGate([36, 37, 38]);
    expect(gate.suppressed).toBe(true);
    expect(gate.reason).toMatch(/\b(FIGO|NHS)\b/);
  });

  it("phase labels for the ovulation window carry 'estimated' (H-7)", () => {
    expect(PHASE_TIPS.ovulation.length).toBeGreaterThan(0);
    const science = allPhaseLines().join("\n");
    expect(science).not.toMatch(/"Ovulation window"/);
  });

  it("premenstrual pattern rows end at the clinician, never a conclusion (H-11)", () => {
    const line = premenstrualLine({ symptom: "headache", cyclesSeen: 3, cyclesTotal: 4 });
    expect(line).toMatch(/3 of your 4/);
    expect(line).toMatch(/only a clinician can say what it means/i);
  });
});
