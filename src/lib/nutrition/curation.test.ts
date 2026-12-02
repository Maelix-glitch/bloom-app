import { describe, expect, it } from "vitest";
import { REFERENCE_FOODS } from "./referenceFoods";
import { USDA_REFERENCE_FOODS } from "./usdaReference";
import { USDA_REFERENCE_FOODS_RAW } from "./data/usdaReferenceData";
import { COFID_REFERENCE_FOODS_RAW } from "./data/cofidReferenceData";
import { AFCD_REFERENCE_FOODS_RAW } from "./data/afcdReferenceData";
import { CNF_REFERENCE_FOODS_RAW } from "./data/cnfReferenceData";
import { bridgeEligible, curationInputOf, deriveShelves } from "./curation";

/* W7 (M-273, 2026-11-29): the food-system pins. The library grew
   from 168 foods to 1,168 — 1,000 new USDA FoodData Central foods
   chosen by the generator's measured scan, plus the original 168
   retro-tagged by the SAME derivation. M-282 (2026-12-02): the
   Canadian wave adds 40 CNF foods, curated and derived by the same
   rules — 1,208 in total. M-286 (2026-12-02): Canadian wave 2 adds
   210 more CNF foods under the same derivation — 1,418 in total.
   The law this file holds:
   a food's goal shelves are a function of its own published
   per-100 g values (src/lib/nutrition/curation.ts), re-derived
   here for every food — a tag that drifts from the values fails.
   Shelf counts below are measured on the shipped set, with the
   spec's floors as the binding assertions. */

describe("W7 curation · the library", () => {
  it("holds 1,418 reference foods — 1,208 plus the 210-food Canadian wave 2", () => {
    expect(REFERENCE_FOODS.length).toBe(1418);
    expect(USDA_REFERENCE_FOODS.length).toBe(1158);
  });

  it("every reference food carries a curation block", () => {
    for (const food of REFERENCE_FOODS) {
      expect(food.curation, food.id).toBeDefined();
    }
  });

  it("parser survival: every generated set parses to its full raw length", () => {
    expect(USDA_REFERENCE_FOODS.length).toBe(USDA_REFERENCE_FOODS_RAW.length);
    expect(REFERENCE_FOODS.length).toBe(
      USDA_REFERENCE_FOODS_RAW.length +
        COFID_REFERENCE_FOODS_RAW.length +
        AFCD_REFERENCE_FOODS_RAW.length +
        CNF_REFERENCE_FOODS_RAW.length,
    );
  });

  it("shelf truth: re-deriving shelves from each food's own values reproduces its tags", () => {
    for (const food of REFERENCE_FOODS) {
      expect(deriveShelves(curationInputOf(food)), food.id).toEqual(food.curation!.shelves);
    }
  });

  it("bridge truth: every hunger-bridge food passes the bridge rule on its own values", () => {
    let bridge = 0;
    for (const food of REFERENCE_FOODS) {
      if (!food.curation!.moments.includes("hunger_bridge")) continue;
      bridge += 1;
      expect(bridgeEligible(curationInputOf(food)), food.id).toBe(true);
    }
    /* Measured on the shipped set: 286 bridge foods. The floor
       keeps the bridge a real shelf, not a token tag. */
    expect(bridge).toBeGreaterThanOrEqual(250);
  });

  it("shelf census clears the spec floors (measured counts in the comment)", () => {
    /* Measured 2026-11-29 on the shipped 1,168: lose 625,
       gain 491, muscle 784, general_health 1,065. Re-measured
       2026-12-02 on the shipped 1,208 (M-282): lose 638,
       gain 515, muscle 814, general_health 1,094. Re-measured
       2026-12-02 on the shipped 1,418 (M-286): lose 697,
       gain 663, muscle 1,006, general_health 1,269. */
    const count = (shelf: string) =>
      REFERENCE_FOODS.filter((f) => f.curation!.shelves.includes(shelf as never)).length;
    expect(count("muscle")).toBeGreaterThanOrEqual(350);
    expect(count("lose")).toBeGreaterThanOrEqual(400);
    expect(count("gain")).toBeGreaterThanOrEqual(300);
    expect(count("general_health")).toBeGreaterThanOrEqual(550);
  });

  it("drinks, shakes and combo roles are real shelves, not tokens", () => {
    /* Measured: 68 drinks, 12 shake bases, 1,320 foods carrying
       at least one combo role (2026-12-02, after M-286; after M-282:
       68 drinks and 1,111 combo-role foods). Ready-to-drink shakes exist in
       FDC only as branded products, which the pipeline excludes
       by founding rule — shake variety lives in the dish layer;
       the food-level shake shelf is bases (powders, dry milk,
       Greek yogurt, kefir), as the spec states. */
    expect(REFERENCE_FOODS.filter((f) => f.curation!.kind === "drink").length).toBeGreaterThanOrEqual(50);
    expect(REFERENCE_FOODS.filter((f) => f.curation!.kind === "shake").length).toBeGreaterThanOrEqual(10);
    expect(
      REFERENCE_FOODS.filter((f) => f.curation!.comboRoles.length > 0).length,
    ).toBeGreaterThanOrEqual(250);
  });

  it("no duplicate (name, preparation basis) pairs", () => {
    const seen = new Set<string>();
    for (const food of REFERENCE_FOODS) {
      const key = `${food.name.toLowerCase().replace(/\s+/g, " ").trim()}|${food.preparation?.state ?? ""}`;
      expect(seen.has(key), `${food.id} duplicates ${key}`).toBe(false);
      seen.add(key);
    }
  });

  it("value sanity: energy and macro bounds hold across the whole library", () => {
    for (const food of REFERENCE_FOODS) {
      /* Pure fats and oils are the ceiling: FDC rounds them to
         900 kcal per 100 g (measured max, four records). */
      expect(food.per100g.kcal, food.id).toBeLessThanOrEqual(900);
      /* Protein + carbs + fat can total at most the food itself;
         measured max is exactly 100.0 (fibre rides inside the
         carb figure in these sources, so it is not added again). */
      const macroSum = food.per100g.proteinG + food.per100g.carbsG + food.per100g.fatG;
      expect(macroSum, food.id).toBeLessThanOrEqual(101);
    }
  });
});
