import { describe, expect, it } from "vitest";

import {
  buildCorpusProfile,
  buildFixtureProfile,
  buildOwnerProfile,
  corpusBodiesFor,
  corpusCells,
  generateCorpusDays,
  isCleanDay,
  judgeRun,
  type CorpusRun,
  type CellVerdict,
} from "./planQualityFixtures";

/**
 * W9 (M-275) validation corpus, layered path: the same 500 cells
 * with the dish library withheld (1 body per cell × 3 threaded
 * days = 1,500 composed days), plus the two NAMED runs the spec
 * seats inside the corpus: the owner's own profile on the dish
 * path, and the §2 lose fixtures (the Assessment-built person of
 * planComposition, layered, targets { kcal: 1654, proteinG: 154 }).
 * PLAN_QUALITY_MEASURE=1 logs without asserting (baseline mode).
 */

const MEASURE = process.env["PLAN_QUALITY_MEASURE"] === "1";
const CELLS = corpusCells();
const GOALS = [...new Set(CELLS.map((c) => c.goal))];

const runs: CorpusRun[] = [];
const verdicts: CellVerdict[] = [];
const refusals: string[] = [];

function pushRun(run: CorpusRun): void {
  runs.push(run);
  verdicts.push(judgeRun(run));
}

function runGoal(goal: string): void {
  for (const cell of CELLS.filter((c) => c.goal === goal)) {
    const body = corpusBodiesFor(cell)[0];
    const profile = buildCorpusProfile(cell, body);
    const label = `${cell.label}/${body.name}/layered`;
    try {
      const plans = generateCorpusDays(profile, { dishes: false, label });
      pushRun({ label, cell, layered: true, plans, profile });
    } catch (err) {
      refusals.push(`${label}: ${err instanceof Error ? err.message : String(err)}`);
    }
  }
}

describe("W9 corpus · layered path", () => {
  for (const goal of GOALS) {
    it(`cells: ${goal}`, { timeout: 900_000 }, () => {
      runGoal(goal);
    });
  }

  it("named runs: the owner (dish) and the §2 fixtures (layered)", { timeout: 300_000 }, () => {
    const owner = buildOwnerProfile();
    try {
      const plans = generateCorpusDays(owner, { dishes: true, label: "owner" });
      pushRun({ label: "owner/named", cell: null, layered: false, plans, profile: owner });
      for (const plan of plans) {
        console.log(
          `[w9-corpus named] owner ${plan.day}: kcal=${Math.round(
            plan.meals.reduce(
              (a, m) =>
                a +
                m.dishes.reduce((x, d) => x + d.nutrients.kcal, 0) +
                m.suggestions.reduce((x, s) => x + s.nutrients.kcal, 0),
              0,
            ),
          )}/${plan.targets.kcal} clean=${isCleanDay(plan)}`,
        );
      }
    } catch (err) {
      refusals.push(`owner: ${err instanceof Error ? err.message : String(err)}`);
    }
    const fixture = buildFixtureProfile();
    try {
      const plans = generateCorpusDays(fixture, { dishes: false, label: "fixture" });
      pushRun({ label: "fixture/named", cell: null, layered: true, plans, profile: fixture });
      for (const plan of plans) {
        console.log(
          `[w9-corpus named] fixture ${plan.day}: targets=${plan.targets.kcal}/${plan.targets.proteinG} clean=${isCleanDay(plan)}`,
        );
      }
      if (!MEASURE) {
        for (const plan of plans) {
          expect(plan.targets).toEqual({ kcal: 1654, proteinG: 154 });
        }
      }
    } catch (err) {
      refusals.push(`fixture: ${err instanceof Error ? err.message : String(err)}`);
    }
  });

  it("report + aggregate bar", { timeout: 60_000 }, () => {
    const days = runs.flatMap((r) => r.plans);
    const clean = days.filter(isCleanDay).length;
    const passed = verdicts.filter((v) => v.pass).length;
    console.log(
      `[w9-corpus layered] cells=${verdicts.length} passed=${passed} ` +
        `days=${days.length} clean=${clean} cleanRate=${((clean / days.length) * 100).toFixed(1)}% ` +
        `refusals=${refusals.length}`,
    );
    for (const v of verdicts.filter((v) => !v.pass).slice(0, 40)) {
      console.log(`[w9-corpus layered] FAIL ${v.label}: ${v.problems.slice(0, 6).join(" · ")}`);
    }
    for (const r of refusals.slice(0, 20)) console.log(`[w9-corpus layered] REFUSED ${r}`);
    if (!MEASURE) {
      expect(refusals).toEqual([]);
      expect(verdicts.length).toBe(502);
      expect(passed / verdicts.length).toBeGreaterThanOrEqual(0.95);
      const hard = verdicts.flatMap((v) =>
        v.problems.filter(
          (p) =>
            p.includes("pattern-violation") ||
            p.includes("raw-basis") ||
            p.includes("split-") ||
            p.includes("dish-repeat") ||
            p.includes("base-repeat") ||
            p.includes("unnamed-"),
        ),
      );
      expect(hard).toEqual([]);
    }
  });
});
