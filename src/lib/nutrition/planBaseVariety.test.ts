import { describe, expect, it } from "vitest";

import {
  compositionCost,
  dayCompositionFacts,
  emptyCompositionFacts,
  planQualityOf,
  type PlanQualityContext,
} from "./composition";
import { DISH_LIBRARY } from "./data/dishLibrary";
import { REFERENCE_FOODS } from "./referenceFoods";
import { dishNutrients, type Dish } from "./dishes";
import { dishBaseFamilyOf } from "./gravyStyle";
import type { PlanDish, PlanMeal } from "./plan";
import {
  buildCorpusProfile,
  corpusBodiesFor,
  corpusCells,
  generateCorpusDays,
  hardProblems,
} from "./planQualityFixtures";

/**
 * Method 22 (M-289) — the base spread. The audit that ordered it
 * measured 216 real composed days on method 21: 70% of main
 * meals gravy-style, 26% of days curry-only, 68% of days with
 * one base anchoring two or more mains, rice alone on 44% of
 * mains. These tests pin the machinery that now sees a base:
 * the family derivation, the day facts, the soft cost, the
 * judge's fourth variety leg, and the naming contract (a day
 * that still lands on one base says so, or the corpus fails it).
 */

const DISH_BY_ID = new Map(DISH_LIBRARY.map((d) => [d.id, d]));
const FOOD_BY_ID = new Map(REFERENCE_FOODS.map((f) => [f.id, f]));

function dish(id: string): Dish {
  const d = DISH_BY_ID.get(id);
  if (!d) throw new Error(`dish missing: ${id}`);
  return d;
}

function planDish(d: Dish, role: PlanDish["role"], servings: number): PlanDish {
  const perServing = dishNutrients(d).nutrients;
  const nutrients = Object.fromEntries(
    Object.entries(perServing).map(([k, v]) => [k, typeof v === "number" ? v * servings : v]),
  ) as typeof perServing;
  return {
    dishId: d.id,
    name: d.name.en,
    hindi: d.name.hindi,
    role,
    servings,
    nutrients,
    provenance: { kind: "recipe", sourceId: d.id, label: d.name.en },
  };
}

function mainMeal(meal: PlanMeal["meal"], dishes: PlanDish[]): PlanMeal {
  return {
    meal,
    kcal: dishes.reduce((a, d) => a + d.nutrients.kcal, 0),
    proteinG: dishes.reduce((a, d) => a + d.nutrients.proteinG, 0),
    dishes,
    suggestions: [],
    note: null,
  };
}

/** Two gravy anchors, each served its base — the preview day
 *  that started the audit, rebuilt from real library dishes. */
function curryDay(secondBaseId: string): PlanMeal[] {
  return [
    mainMeal("lunch", [
      planDish(dish("dish-malvani-chicken-curry"), "anchor", 1),
      planDish(dish("dish-steamed-rice"), "base", 0.5),
    ]),
    mainMeal("dinner", [
      planDish(dish("dish-intl-thai-green-chicken-curry"), "anchor", 1),
      planDish(dish(secondBaseId), "base", 0.5),
    ]),
  ];
}

describe("dishBaseFamilyOf — the plate's base, derived from its grain", () => {
  it("reads the accompaniment dishes themselves", () => {
    expect(dishBaseFamilyOf(dish("dish-steamed-rice"))).toBe("rice");
    expect(dishBaseFamilyOf(dish("dish-phulka-roti"))).toBe("wheat");
  });

  it("reads a one-pot dish's own grain", () => {
    expect(dishBaseFamilyOf(dish("dish-veg-pulao"))).toBe("rice");
    expect(dishBaseFamilyOf(dish("dish-bajra-roti"))).toBe("millet");
    expect(dishBaseFamilyOf(dish("dish-rava-idli"))).toBe("wheat");
    /* The recipe, not the name: the lentil "bolognese" is built
       on quinoa, and the derivation says so. */
    expect(dishBaseFamilyOf(dish("dish-intl-lentil-bolognese"))).toBe("other-grain");
  });

  it("answers null where the plate carries no base of its own", () => {
    /* A gravy curry: its base is the accompaniment, not itself. */
    expect(dishBaseFamilyOf(dish("dish-malvani-chicken-curry"))).toBeNull();
    /* A dal: grain-free by recipe. */
    expect(dishBaseFamilyOf(dish("dish-langarwali-dal"))).toBeNull();
  });
});

describe("baseCounts — the day's bases, counted", () => {
  it("counts the served base beside each gravy anchor", () => {
    const facts = dayCompositionFacts(curryDay("dish-steamed-rice"), FOOD_BY_ID, DISH_BY_ID);
    expect(Object.fromEntries(facts.baseCounts)).toEqual({ rice: 2 });
  });

  it("counts a spread when the second base differs", () => {
    const facts = dayCompositionFacts(curryDay("dish-phulka-roti"), FOOD_BY_ID, DISH_BY_ID);
    expect(Object.fromEntries(facts.baseCounts)).toEqual({ rice: 1, wheat: 1 });
  });

  it("counts an anchor's own grain when no base is served", () => {
    const meals = [
      mainMeal("lunch", [planDish(dish("dish-veg-pulao"), "anchor", 1)]),
      mainMeal("dinner", [
        planDish(dish("dish-malvani-chicken-curry"), "anchor", 1),
        planDish(dish("dish-steamed-rice"), "base", 0.5),
      ]),
    ];
    const facts = dayCompositionFacts(meals, FOOD_BY_ID, DISH_BY_ID);
    expect(Object.fromEntries(facts.baseCounts)).toEqual({ rice: 2 });
  });
});

describe("the soft cost and the judge — a single-base day pays, a spread does not", () => {
  it("compositionCost: exactly the 0.25 term separates one base from two", () => {
    const base = emptyCompositionFacts();
    base.kcal = 2000;
    base.fatG = 50;
    base.vegG = 500;
    base.fruitG = 150;
    const judge = { india: false, loss: false };
    const one = { ...base, baseCounts: new Map([["rice", 2]]) };
    const two = { ...base, baseCounts: new Map([["rice", 1], ["wheat", 1]]) };
    expect(compositionCost(one, judge) - compositionCost(two, judge)).toBeCloseTo(0.25, 9);
    /* Fewer than two based mains: nothing to spread, no term. */
    const oneMain = { ...base, baseCounts: new Map([["rice", 1]]) };
    expect(compositionCost(oneMain, judge)).toBeCloseTo(compositionCost(two, judge), 9);
  });

  it("planQualityOf: the variety leg drops and names the base", () => {
    const judgeDay = (meals: PlanMeal[]) => {
      const kcal = meals.reduce((a, m) => a + m.kcal, 0);
      const proteinG = meals.reduce((a, m) => a + m.proteinG, 0);
      const ctx: PlanQualityContext = {
        byFoodId: FOOD_BY_ID,
        dishById: DISH_BY_ID,
        judge: { india: true, loss: false },
        goalProfile: "maintain",
        perMealProteinAimG: 20,
      };
      return planQualityOf(meals, { kcal, proteinG }, ctx);
    };
    const single = judgeDay(curryDay("dish-steamed-rice"));
    const spread = judgeDay(curryDay("dish-phulka-roti"));
    expect(single.dimensions.variety).not.toBeNull();
    expect(spread.dimensions.variety).not.toBeNull();
    /* One leg at 50 instead of 100, over four legs: 12.5 points. */
    expect(spread.dimensions.variety! - single.dimensions.variety!).toBeCloseTo(12.5, 0);
    const unmet = single.unmet.find((u) => u.dimension === "variety" && u.name === "rice");
    expect(unmet).toMatchObject({ measured: 1, line: 2 });
    expect(spread.unmet.some((u) => u.dimension === "variety" && u.name === "rice")).toBe(false);
  });
});

describe("integration — real composed days", () => {
  it(
    "a thin shelf still composes (vegan, Bulgaria, lose): the term degrades, never blocks",
    { timeout: 600_000 },
    () => {
      const cell = corpusCells().find(
        (c) =>
          c.pattern === "vegan" && c.shelf.key === "BG" && c.goal === "lose" && c.activity === "sedentary",
      )!;
      const profile = buildCorpusProfile(cell, corpusBodiesFor(cell)[0]);
      const plans = generateCorpusDays(profile, { dishes: true, label: cell.label });
      expect(plans).toHaveLength(3);
      for (const plan of plans) expect(plan.methodVersion).toBe(22);
    },
  );

  it(
    "every single-base day names itself (the corpus naming contract)",
    { timeout: 600_000 },
    () => {
      const cell = corpusCells().find(
        (c) =>
          c.pattern === "vegetarian" &&
          c.shelf.key === "IN-south" &&
          c.goal === "lose" &&
          c.activity === "light",
      )!;
      const profile = buildCorpusProfile(cell, corpusBodiesFor(cell)[0]);
      const plans = generateCorpusDays(profile, { dishes: true, label: cell.label });
      for (const plan of plans) {
        const problems = hardProblems(plan, profile).filter((p) => p === "unnamed-base-repeat");
        expect(problems).toEqual([]);
      }
    },
  );

  it(
    "the audit's worst corner now spreads its bases (lose, vegetarian, IN-South)",
    { timeout: 900_000 },
    () => {
      /* The pre-22 measurement over this corner: single-base
         days were the norm (the lose slice measured 51% and the
         IN-South slice 59% across the full batch). On method 22
         the same cells measure zero single-base days; the pin
         holds the aggregate with margin, and every day must
         either spread, have too few based mains to spread, or
         name itself. */
      const cells = corpusCells().filter(
        (c) =>
          c.pattern === "vegetarian" &&
          c.shelf.key === "IN-south" &&
          c.goal === "lose" &&
          (c.activity === "light" || c.activity === "moderate"),
      );
      let days = 0;
      let spreadDays = 0;
      for (const cell of cells) {
        for (const body of corpusBodiesFor(cell)) {
          const profile = buildCorpusProfile(cell, body);
          const plans = generateCorpusDays(profile, { dishes: true, label: cell.label });
          for (const plan of plans) {
            days += 1;
            const facts = dayCompositionFacts(plan.meals, FOOD_BY_ID, DISH_BY_ID);
            const basedMains = [...facts.baseCounts.values()].reduce((a, b) => a + b, 0);
            if (facts.baseCounts.size >= 2) spreadDays += 1;
            const named = (plan.reasons ?? []).some((r) => r.kind === "base-repeat");
            expect(
              facts.baseCounts.size >= 2 || basedMains < 2 || named,
              `${cell.label}/${body.name}: single-base day, unnamed`,
            ).toBe(true);
          }
        }
      }
      expect(days).toBe(12);
      expect(spreadDays).toBeGreaterThanOrEqual(9);
    },
  );
});
