import { describe, expect, it } from "vitest";

import {
  planQualityOf,
  type PlanQualityContext,
} from "./composition";
import {
  parsePlanValue,
  planValueOf,
  type PlanMeal,
  type PlanSuggestion,
} from "./plan";
import type { NutritionTargets } from "./targets";
import type { Food, FoodGroup, Nutrients } from "./types";
import { buildOwnerProfile, generateCorpusDays } from "./planQualityFixtures";

/**
 * Method 21 (W9) — the plan-quality judge, on hand-built days.
 * The panels are stated directly (the judge reads served panels,
 * as it does on a real plan), so each test moves exactly one
 * quality and reads the dimension it should move.
 */

function food(id: string, group: FoodGroup, per100g: Nutrients, extra?: Partial<Food["classification"]>): Food {
  return {
    id,
    name: `Test ${id}`,
    per100g,
    servings: [],
    provenance: { kind: "usda", sourceId: id, label: "test" },
    classification: {
      group,
      containsEgg: group === "eggs",
      containsDairy: group === "dairy",
      isFlesh: false,
      isFish: false,
      ...extra,
    },
  };
}

const FOODS: Food[] = [
  food("t-egg", "eggs", { kcal: 143, proteinG: 12.6, carbsG: 0.7, fatG: 9.5 }),
  food("t-dal", "pulses_legumes", { kcal: 116, proteinG: 9, carbsG: 20, fatG: 0.4 }),
  food("t-rice", "cereals_grains", { kcal: 130, proteinG: 2.7, carbsG: 28, fatG: 0.3 }),
  food("t-veg", "vegetables", { kcal: 25, proteinG: 2, carbsG: 4, fatG: 0.2 }),
  food("t-milk", "dairy", { kcal: 61, proteinG: 3.2, carbsG: 4.8, fatG: 3.3 }),
  food("t-fruit", "fruits", { kcal: 89, proteinG: 1.1, carbsG: 23, fatG: 0.3 }),
  food("t-nuts", "nuts_seeds", { kcal: 579, proteinG: 21, carbsG: 22, fatG: 49 }),
  food("t-oil", "fats_oils", { kcal: 884, proteinG: 0, carbsG: 0, fatG: 100 }),
];
const BY_ID = new Map(FOODS.map((f) => [f.id, f]));

function sug(
  foodId: string,
  grams: number,
  nutrients: Nutrients,
  layer?: PlanSuggestion["layer"],
): PlanSuggestion {
  return {
    foodId,
    name: `Test ${foodId}`,
    grams,
    nutrients,
    provenance: { kind: "usda", sourceId: foodId, label: "test" },
    ...(layer ? { layer } : {}),
  };
}

function mainMeal(meal: "breakfast" | "lunch" | "dinner", withMilkOil = false): PlanMeal {
  const suggestions = [
    sug("t-egg", 120, { kcal: 172, proteinG: 15, carbsG: 1, fatG: 11.4, sodiumMg: 170, fibreG: 0 }, "protein"),
    sug("t-dal", 200, { kcal: 232, proteinG: 18, carbsG: 40, fatG: 0.8, sodiumMg: 10, fibreG: 6 }, "protein"),
    sug("t-rice", 130, { kcal: 169, proteinG: 3.5, carbsG: 36, fatG: 0.4, sodiumMg: 5 }, "base"),
    sug("t-veg", 160, { kcal: 40, proteinG: 3.2, carbsG: 6.4, fatG: 0.3, sodiumMg: 60, fibreG: 4 }, "vegetable"),
  ];
  if (withMilkOil) {
    suggestions.push(
      sug("t-milk", 320, { kcal: 195, proteinG: 10.2, carbsG: 15, fatG: 10.6, sodiumMg: 140 }, "finishing"),
      sug("t-oil", 5, { kcal: 44, proteinG: 0, carbsG: 0, fatG: 5 }, "fat"),
    );
  }
  const kcal = suggestions.reduce((a, s) => a + s.nutrients.kcal, 0);
  const proteinG = suggestions.reduce((a, s) => a + s.nutrients.proteinG, 0);
  return { meal, kcal, proteinG, dishes: [], suggestions, note: null };
}

function snackMeal(): PlanMeal {
  const suggestions = [
    sug("t-fruit", 120, { kcal: 107, proteinG: 1.3, carbsG: 27, fatG: 0.4, sodiumMg: 1, fibreG: 3 }),
    sug("t-nuts", 15, { kcal: 87, proteinG: 3.2, carbsG: 3.3, fatG: 7.4 }),
  ];
  return {
    meal: "snack",
    occasion: "evening",
    kcal: 194,
    proteinG: 4.5,
    dishes: [],
    suggestions,
    note: null,
  };
}

/** The clean reference day: 2,272 kcal, 134 g protein, every
 *  floor met, 8 groups, fat 25%, cereal 22%, fibre 33 g reported,
 *  sodium 876 mg reported. */
function cleanDay(): { meals: PlanMeal[]; targets: NutritionTargets } {
  return {
    meals: [mainMeal("breakfast", true), mainMeal("lunch"), mainMeal("dinner"), snackMeal()],
    targets: { kcal: 2272, proteinG: 134 },
  };
}

function ctx(overrides?: Partial<PlanQualityContext>): PlanQualityContext {
  return {
    byFoodId: BY_ID,
    dishById: new Map(),
    judge: { india: true, loss: false },
    goalProfile: "maintain",
    perMealProteinAimG: 32,
    ...overrides,
  };
}

function scaled(meals: PlanMeal[], f: number): PlanMeal[] {
  return meals.map((meal) => ({
    ...meal,
    suggestions: meal.suggestions.map((s) => ({
      ...s,
      nutrients: {
        kcal: s.nutrients.kcal * f,
        proteinG: s.nutrients.proteinG * f,
        carbsG: s.nutrients.carbsG * f,
        fatG: s.nutrients.fatG * f,
        ...(s.nutrients.fibreG !== undefined ? { fibreG: s.nutrients.fibreG * f } : {}),
        ...(s.nutrients.sodiumMg !== undefined ? { sodiumMg: s.nutrients.sodiumMg * f } : {}),
      },
    })),
  }));
}

describe("planQualityOf — the method-21 judge", () => {
  it("a clean day scores 100 with no unmet lines; absent inputs stay unscored", () => {
    const { meals, targets } = cleanDay();
    const quality = planQualityOf(meals, targets, ctx());
    expect(quality.score).toBe(100);
    expect(quality.cost).toBe(0);
    expect(quality.unmet).toEqual([]);
    expect(quality.dimensions.energy).toBe(100);
    expect(quality.dimensions.proteinDay).toBe(100);
    expect(quality.dimensions.proteinPerMeal).toBe(100);
    /* The spread dimension judges food-composed meals too —
       before method 21 the spread cost silently zeroed them. */
    expect(quality.dimensions.proteinSpread).toBe(100);
    expect(quality.dimensions.variety).toBe(100);
    expect(quality.dimensions.coverage).toBe(100);
    expect(quality.dimensions.fatCereal).toBe(100);
    expect(quality.dimensions.sodiumFibre).toBe(100);
    expect(quality.dimensions.timing).toBe(100);
    expect(quality.dimensions.drinks).toBeNull();
    expect(quality.dimensions.window).toBeNull();
  });

  it("energy: full inside ±3%, zero at ±10%, graded between", () => {
    const { meals, targets } = cleanDay();
    const over = planQualityOf(scaled(meals, 1.08), targets, ctx());
    expect(over.dimensions.energy).toBeCloseTo(100 * ((0.1 - 0.08) / 0.07), 0);
    expect(over.unmet.some((u) => u.dimension === "energy")).toBe(true);
    const way = planQualityOf(scaled(meals, 1.12), targets, ctx());
    expect(way.dimensions.energy).toBe(0);
  });

  it("protein per meal: a main under its aim loses its share and is named", () => {
    const { meals, targets } = cleanDay();
    const lunch = meals[1]!;
    const lighter: PlanMeal = {
      ...lunch,
      suggestions: lunch.suggestions.filter((s) => s.foodId !== "t-dal"),
    };
    const quality = planQualityOf([meals[0]!, lighter, meals[2]!, meals[3]!], targets, ctx());
    expect(quality.dimensions.proteinPerMeal).toBeCloseTo((2 / 3) * 100, 0);
    const unmet = quality.unmet.find((u) => u.dimension === "proteinPerMeal");
    expect(unmet?.meal).toBe("lunch");
    expect(unmet?.line).toBe(32);
  });

  it("absence is never failure: unreported fibre and sodium leave their legs unscored", () => {
    const { meals, targets } = cleanDay();
    const silent = meals.map((meal) => ({
      ...meal,
      suggestions: meal.suggestions.map((s) => {
        const { fibreG: _f, sodiumMg: _s, ...rest } = s.nutrients;
        return { ...s, nutrients: rest };
      }),
    }));
    const quality = planQualityOf(silent, targets, ctx());
    /* Only the salty-dish leg remains, and it is met. */
    expect(quality.dimensions.sodiumFibre).toBe(100);
    expect(quality.unmet.some((u) => u.dimension === "sodiumFibre")).toBe(false);
  });

  it("drinks: an affordable slot left empty scores zero and is named in the data (never in copy)", () => {
    const { meals, targets } = cleanDay();
    const missed = planQualityOf(
      meals,
      targets,
      ctx({
        drinkAttempts: [
          { moment: "morning", affordable: true, seated: false },
          { moment: "evening", affordable: false, seated: false },
        ],
      }),
    );
    expect(missed.dimensions.drinks).toBe(0);
    expect(missed.unmet).toContainEqual({
      dimension: "drinks",
      measured: 0,
      line: 1,
      name: "morning",
    });
    const seated = planQualityOf(
      meals,
      targets,
      ctx({ drinkAttempts: [{ moment: "morning", affordable: true, seated: true }] }),
    );
    expect(seated.dimensions.drinks).toBe(100);
    const unaffordable = planQualityOf(
      meals,
      targets,
      ctx({ drinkAttempts: [{ moment: "morning", affordable: false, seated: false }] }),
    );
    expect(unaffordable.dimensions.drinks).toBeNull();
  });

  it("window: the same anchor on all three days zeroes the dimension and names it", () => {
    const { meals, targets } = cleanDay();
    const priorDay: PlanMeal[] = [
      {
        meal: "lunch",
        kcal: 600,
        proteinG: 40,
        dishes: [],
        suggestions: [
          sug("t-dal", 300, { kcal: 348, proteinG: 27, carbsG: 60, fatG: 1.2 }, "protein"),
          sug("t-rice", 150, { kcal: 195, proteinG: 4, carbsG: 42, fatG: 0.5 }, "base"),
        ],
        note: null,
      },
    ];
    const quality = planQualityOf(meals, targets, ctx({ window: [priorDay, priorDay] }));
    expect(quality.dimensions.window).toBe(0);
    expect(quality.unmet.some((u) => u.dimension === "window" && u.measured === 3)).toBe(true);
    /* One prior day sharing the anchor prices it (anchor 20 +
       anchoring kind 15) but never zeroes. */
    const one = planQualityOf(meals, targets, ctx({ window: [priorDay] }));
    expect(one.dimensions.window).toBe(65);
  });

  it("cost: a loss day's overage is priced harder than the same day on maintenance", () => {
    const { meals, targets } = cleanDay();
    const over = scaled(meals, 1.08);
    const lose = planQualityOf(over, targets, ctx({ goalProfile: "lose", judge: { india: true, loss: true } }));
    const maintain = planQualityOf(over, targets, ctx({ goalProfile: "maintain" }));
    expect(lose.cost).toBeGreaterThan(maintain.cost);
    expect(lose.dimensions.energy).toBe(maintain.dimensions.energy);
  });
});

describe("plan quality — storage", () => {
  it("a generated plan carries its verdict, and the verdict round-trips the parser", () => {
    const [plan] = generateCorpusDays(buildOwnerProfile(), { dishes: true, label: "quality-test" });
    expect(plan).toBeDefined();
    expect(plan!.quality).toBeDefined();
    expect(plan!.quality!.score).toBeGreaterThanOrEqual(0);
    expect(plan!.quality!.score).toBeLessThanOrEqual(100);
    const back = parsePlanValue(planValueOf(plan!));
    expect(back?.quality).toEqual(plan!.quality);
    /* A verdict outside its bounds is not one Bloom wrote. */
    const tampered = JSON.parse(JSON.stringify(planValueOf(plan!))) as {
      plan: { quality: { score: number } };
    };
    tampered.plan.quality.score = 140;
    expect(parsePlanValue(tampered)).toBeNull();
  });
});
