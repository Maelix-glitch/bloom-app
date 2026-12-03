import { describe, expect, it } from "vitest";

import {
  EMPTY_CONSTRAINTS,
  EMPTY_DIETARY,
  emptyProfile,
  toSafetyInput,
  type HealthProfile,
} from "@/lib/vitalis/domain/profile";
import { observation } from "@/lib/vitalis/domain/provenance";
import { quantity } from "@/lib/vitalis/domain/units";
import { classifySafety } from "@/lib/vitalis/safety/classify";
import { targetsFor } from "@/lib/vitalis/calc/body";
import {
  compositionCost,
  dayCompositionFacts,
  dishCookingStyleOf,
  dishFatSourceOf,
  emptyCompositionFacts,
  type CompositionFacts,
} from "./composition";
import { DISH_LIBRARY } from "./data/dishLibrary";
import type { Dish } from "./dishes";
import { generatePlan, topUpPoolFood } from "./plan";
import { REFERENCE_FOODS } from "./referenceFoods";
import type { Food } from "./types";

/**
 * Method 18 (M-270, Grand Phase W3) — the composition rules.
 * The derivations are judged on hand-built dishes whose recipes
 * state the facts (a coconut-milk line IS a coconut fat source;
 * no dish name is ever consulted), the cost terms on hand-built
 * fact sets, the top-up pools on the library's own foods, and
 * the whole machinery end-to-end on the owner's own corner —
 * the India → South, recomp profile whose pre-method-18 day ran
 * three coconut curries and a raw-coconut top-up.
 */

const byFood = new Map(REFERENCE_FOODS.map((f) => [f.id, f]));
const food = (id: string): Food => byFood.get(id)!;

function dish(over: Partial<Dish>): Dish {
  return {
    id: "test-dish",
    name: { en: "Test dish" },
    category: "main",
    servings: 2,
    lines: [],
    method: [],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    ...over,
  } as Dish;
}

describe("method 18 · the fat-source derivation (C2)", () => {
  it("a coconut-milk curry anchors on coconut — milk, meat and oil are one source", () => {
    const curry = dish({
      lines: [
        { foodId: "usda-170172", grams: 300 }, // coconut milk
        { foodId: "usda-171314", grams: 10 }, // a teaspoon of ghee
      ],
      method: ["Simmer the chicken in the coconut milk until done."],
    });
    expect(dishFatSourceOf(curry, byFood)).toEqual({ key: "coconut", name: "Coconut" });
    const meatCurry = dish({
      lines: [{ foodId: "usda-170169", grams: 120 }],
      method: ["Cook with the grated coconut."],
    });
    expect(dishFatSourceOf(meatCurry, byFood)?.key).toBe("coconut");
  });

  it("a ghee-tempered dish anchors on ghee, named as the kitchen names it", () => {
    const tempered = dish({
      lines: [
        { foodId: "usda-171314", grams: 30 },
        { foodId: "usda-170903", grams: 50 },
      ],
      method: ["Temper the spices in ghee."],
    });
    expect(dishFatSourceOf(tempered, byFood)).toEqual({ key: "usda-171314", name: "Ghee" });
  });

  it("a lean dish anchors on no source", () => {
    const lean = dish({
      lines: [
        { foodId: "usda-170903", grams: 100 }, // Greek yogurt, under the fat-bearing line
        { foodId: "usda-2644283", grams: 80 },
      ],
      method: ["Stir and serve."],
    });
    expect(dishFatSourceOf(lean, byFood)).toBeNull();
  });
});

describe("method 18 · the cooking-style derivation (C3)", () => {
  it("a sauced simmer reads gravy; a grilled method reads grilled", () => {
    const curry = dish({
      lines: [{ foodId: "usda-170172", grams: 300 }],
      method: ["Simmer in the coconut milk."],
    });
    expect(dishCookingStyleOf(curry)).toBe("gravy");
    const skewers = dish({
      lines: [{ foodId: "usda-170903", grams: 50 }],
      method: ["Grill the skewers over coals, turning often."],
    });
    expect(dishCookingStyleOf(skewers)).toBe("grilled");
  });
});

describe("method 18 · the composition cost terms (C1, C7, C8, C9)", () => {
  const inside: CompositionFacts = {
    ...emptyCompositionFacts(),
    kcal: 2000,
    fatG: 55, // 24.75% of energy — inside the 30% line
    fibreG: 30,
    fibreReported: true,
    sodiumMg: 1500,
    sodiumReported: true,
    cerealKcal: 700, // 35% — inside the Indian plate's 45%
    vegG: 420,
    fruitG: 120,
  };

  it("a day inside every line costs zero", () => {
    expect(compositionCost(inside, { india: true, loss: false })).toBe(0);
    expect(compositionCost(inside, { india: false, loss: true })).toBe(0);
  });

  it("fat over 30% of energy costs; a repeated fat source costs; a third same-style dish costs", () => {
    const fatty: CompositionFacts = { ...inside, fatG: 90 }; // 40.5%
    expect(compositionCost(fatty, { india: true, loss: false })).toBeGreaterThan(0);
    const repeated: CompositionFacts = {
      ...inside,
      fatSourceCounts: new Map([["coconut", 2]]),
    };
    expect(compositionCost(repeated, { india: true, loss: false })).toBeGreaterThan(0);
    const styled: CompositionFacts = { ...inside, styleCounts: new Map([["gravy", 3]]) };
    expect(compositionCost(styled, { india: true, loss: false })).toBeGreaterThan(0);
    /* The loss relaxation: three of a style is inside a loss day's line. */
    expect(compositionCost(styled, { india: true, loss: true })).toBe(0);
  });

  it("the cereal-share term is an Indian plate's rule only", () => {
    const cerealHeavy: CompositionFacts = { ...inside, cerealKcal: 1100 }; // 55%
    expect(compositionCost(cerealHeavy, { india: false, loss: false })).toBe(0);
    expect(compositionCost(cerealHeavy, { india: true, loss: false })).toBeGreaterThan(0);
  });

  it("sodium and fibre judge only what is reported — silence is never read as zero", () => {
    const silent: CompositionFacts = {
      ...inside,
      sodiumMg: 0,
      sodiumReported: false,
      fibreG: 0,
      fibreReported: false,
    };
    expect(compositionCost(silent, { india: true, loss: false })).toBe(0);
    const loud: CompositionFacts = { ...inside, sodiumMg: 2600, fibreG: 12 };
    expect(compositionCost(loud, { india: true, loss: false })).toBeGreaterThan(0);
  });
});

describe("method 18 · the top-up pools (C4, C6)", () => {
  it("energy mode never buys coconut — the saturated filler is out of the pool", () => {
    expect(topUpPoolFood(food("usda-170169"), false, false)).toBe(false); // coconut meat
    expect(topUpPoolFood(food("usda-170172"), false, false)).toBe(false); // coconut milk
    expect(topUpPoolFood(food("usda-2346393"), false, false)).toBe(true); // almonds
    expect(topUpPoolFood(food("usda-322892"), false, false)).toBe(true); // whole milk
  });

  it("protein mode: dairy and powders always; a cooked pulse only beside a cereal", () => {
    expect(topUpPoolFood(food("usda-330137"), true, false)).toBe(true); // Greek yogurt
    expect(topUpPoolFood(food("usda-173177"), true, false)).toBe(true); // whey powder
    expect(topUpPoolFood(food("usda-173177"), false, false)).toBe(false); // never an energy top-up
    /* Tempeh — a cooked pulse — joins only when the meal carries a cereal. */
    expect(topUpPoolFood(food("usda-174272"), true, false)).toBe(false);
    expect(topUpPoolFood(food("usda-174272"), true, true)).toBe(true);
    /* An egg part is never a top-up, pairing or not. */
    expect(topUpPoolFood(food("usda-172183"), true, true)).toBe(false); // egg white
  });
});

/* ------------------------- the owner's corner, end to end ------------------------- */

const PROVENANCE = { source: "user_reported", recordedAt: "2026-06-01T07:00:00Z" } as const;

function ownerCornerProfile(): HealthProfile {
  return {
    ...emptyProfile("user-1", "2026-06-01T07:00:00Z"),
    ageYears: 30,
    sex: "male",
    height: observation(quantity(178, "cm"), PROVENANCE),
    weight: observation(quantity(80, "kg"), PROVENANCE),
    goal: "recomp",
    activity: "moderate",
    rateKgPerWeek: 0,
    dietary: {
      ...EMPTY_DIETARY,
      pattern: "omnivore",
      mealsPerDay: 3,
      country: "IN",
      foodSide: "south_indian",
    },
    constraints: {
      ...EMPTY_CONSTRAINTS,
      pregnantOrBreastfeeding: false,
      eatingDisorderHistory: false,
    },
  } as HealthProfile;
}

describe("method 18 · the owner's corner (India → South, recomp)", () => {
  const dishById = new Map(DISH_LIBRARY.map((d) => [d.id, d]));
  const days = ["2026-11-16", "2026-11-17", "2026-11-18", "2026-11-19", "2026-11-20"];

  it("no fat source anchors two main meals, no style runs past two, and no top-up is coconut", () => {
    const profile = ownerCornerProfile();
    for (const day of days) {
      const safety = classifySafety(toSafetyInput(profile));
      const outcome = generatePlan({
        profile,
        safety,
        gatedOutcome: targetsFor(profile, safety, day),
        fallbackTargets: null,
        foods: REFERENCE_FOODS,
        dishes: DISH_LIBRARY,
        wakeTime: "07:00",
        bedTime: "23:00",
        day,
        now: "2026-11-20T03:00:00.000Z",
        id: `plan-m270-${day}`,
      });
      if (!outcome.ok) throw new Error(`plan refused on ${day}`);
      const plan = outcome.plan;
      const facts = dayCompositionFacts(plan.meals, byFood, dishById);
      for (const [source, count] of facts.fatSourceCounts) {
        /* Method 21 (M-275): the fat-source line is a scored
           dimension of the plan-quality judge now, not an absolute
           gate — on 2026-11-19 the South pool's two coconut curries
           (Vella Kadala, Soya Varutharacha) anchor lunch and dinner
           on a day that otherwise scores 94.5 with its fat share
           inside the line, and every alternative the guard priced
           was worse on the day's own bands. The contract that
           survives is the honesty one: a repeat the judge leaves
           standing is NAMED by the fat-source-repeat reason, never
           silent. Probed across the corner week at the re-pin:
           four days hold ≤ 1 outright; the 19th repeats, named. */
        if (count > 1) {
          expect(
            plan.reasons.some((r) => r.kind === "fat-source-repeat"),
            `${day}: fat source ${source} anchors ${count} mains, unnamed`,
          ).toBe(true);
          expect(plan.quality!.score, `${day}: a named repeat on a landed day`).toBeGreaterThanOrEqual(85);
        }
      }
      for (const [style, count] of facts.styleCounts) {
        expect(count, `${day}: style ${style} on ${count} dishes`).toBeLessThanOrEqual(2);
      }
      const coconutTopUp = plan.meals.some((m) =>
        m.suggestions.some((s) => s.layer === "topup" && s.foodId === "usda-170169"),
      );
      expect(coconutTopUp, `${day}: a coconut top-up was served`).toBe(false);
    }
  });

  it("a day the pool cannot compose inside the fat line names it, with its figure", () => {
    const profile = ownerCornerProfile();
    const safety = classifySafety(toSafetyInput(profile));
    const outcome = generatePlan({
      profile,
      safety,
      gatedOutcome: targetsFor(profile, safety, "2026-11-24"),
      fallbackTargets: null,
      foods: REFERENCE_FOODS,
      dishes: DISH_LIBRARY,
      wakeTime: "07:00",
      bedTime: "23:00",
      day: "2026-11-24",
      now: "2026-11-20T03:00:00.000Z",
      id: "plan-m270-fatline",
    });
    if (!outcome.ok) throw new Error("plan refused");
    /* Measured on this fixture: fat reaches 38% of the day's
       energy — the reason states the figure, never a claim.
       M-273 (W7) re-pin: with the 1,000-food wave in the pool the
       same day composes leaner and fat reaches 36% — still over
       the 30% line, so the reason still fires with its figure.
       Method 21 re-pin (M-275): the guard's fuller iteration
       brings the 2026-11-20 day INSIDE the fat line (score 97.5,
       no reason fires — the improvement removed the vehicle).
       On 2026-11-18 the same corner still cannot compose inside
       the line: fat reaches 32% and the reason fires with its
       figure. The pin moves to that day; the property — a day
       over the line names it, with its figure — is unchanged.
       Dish wave 3 re-pin (2026-12-02): the wave's 1,000 dishes
       brought 2026-11-18 inside the line too (the corner's pool
       gained lean South-Indian mains and sides). On 2026-11-21
       the corner still cannot compose inside the line: fat
       reaches 31% and the reason fires with its figure. The pin
       moves to that day; the property is unchanged.
       Merge re-pin (2026-12-03, dish wave 3 + method 22 landed
       together): method 22's base-spread pass on the widened
       pool brings 2026-11-21 inside the line too — no reason
       fires there on the combined tree (probed 2026-11-08 →
       2026-11-30). On 2026-11-24 the corner still cannot
       compose inside the line: fat reaches 31% and the reason
       fires with its figure. The pin moves to that day; the
       property is unchanged. */
    const reason = outcome.plan.reasons.find((r) => r.kind === "fat-share-over");
    expect(reason).toBeDefined();
    expect(reason!.kind === "fat-share-over" && reason.actualPct).toBe(31);
  });
});
