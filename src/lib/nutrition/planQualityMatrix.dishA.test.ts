import { describe, expect, it } from "vitest";

import {
  buildCorpusProfile,
  corpusBodiesFor,
  corpusCells,
  generateCorpusDays,
  isCleanDay,
  judgeRun,
  type CorpusRun,
  type CellVerdict,
} from "./planQualityFixtures";

/**
 * W9 (M-275) validation corpus, dish path, goals lose + gain:
 * 250 cells × 2 bodies × 3 threaded days = 1,500 composed days.
 * The §5 bar lives in planQualityFixtures.judgeRun; this file runs
 * the cells, prints the verdicts, and (outside MEASURE mode)
 * asserts the aggregate: ≥95% of cells pass in full, and every
 * hard problem is a failure wherever it lands.
 * PLAN_QUALITY_MEASURE=1 logs without asserting (baseline mode).
 */

const MEASURE = process.env["PLAN_QUALITY_MEASURE"] === "1";
const CELLS = corpusCells().filter((c) => c.goal === "lose" || c.goal === "gain");
const PATTERNS = [...new Set(CELLS.map((c) => c.pattern))];

const runs: CorpusRun[] = [];
const verdicts: CellVerdict[] = [];
const refusals: string[] = [];

function runPattern(pattern: string): void {
  for (const cell of CELLS.filter((c) => c.pattern === pattern)) {
    for (const body of corpusBodiesFor(cell)) {
      const profile = buildCorpusProfile(cell, body);
      const label = `${cell.label}/${body.name}`;
      try {
        const plans = generateCorpusDays(profile, { dishes: true, label });
        const run: CorpusRun = { label, cell, layered: false, plans, profile };
        runs.push(run);
        verdicts.push(judgeRun(run));
      } catch (err) {
        refusals.push(`${label}: ${err instanceof Error ? err.message : String(err)}`);
      }
    }
  }
}

describe("W9 corpus · dish path · lose + gain", () => {
  for (const pattern of PATTERNS) {
    it(`cells: ${pattern}`, { timeout: 900_000 }, () => {
      runPattern(pattern);
    });
  }

  it("report + aggregate bar", { timeout: 60_000 }, () => {
    const days = runs.flatMap((r) => r.plans);
    const clean = days.filter(isCleanDay).length;
    const passed = verdicts.filter((v) => v.pass).length;
    console.log(
      `[w9-corpus dishA] cells=${verdicts.length} passed=${passed} ` +
        `days=${days.length} clean=${clean} cleanRate=${((clean / days.length) * 100).toFixed(1)}% ` +
        `refusals=${refusals.length}`,
    );
    for (const v of verdicts.filter((v) => !v.pass).slice(0, 40)) {
      console.log(`[w9-corpus dishA] FAIL ${v.label}: ${v.problems.slice(0, 6).join(" · ")}`);
    }
    for (const r of refusals.slice(0, 20)) console.log(`[w9-corpus dishA] REFUSED ${r}`);
    if (!MEASURE) {
      expect(refusals).toEqual([]);
      expect(verdicts.length).toBe(500);
      expect(passed / verdicts.length).toBeGreaterThanOrEqual(0.95);
      /* Hard problems fail individually too, not only via the
         aggregate — a cell inside the passing 95% may still carry
         quality misses, never a §5.1 breach. */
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
