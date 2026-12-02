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
import { generatePlan, unmatchedDislikeTerms, type DailyPlan } from "./plan";
import { REFERENCE_FOODS } from "./referenceFoods";
import type { LogEntry } from "./types";

/**
 * W9 stage 5 (M-275): portion realism wired (E3) and the unusable
 * dislike named. The fixtures regenerate the owner's day with a
 * log that speaks about one served food: three logs at 60% of the
 * planned portion mature the signal (≥ 3 logs, ≥ 25% divergence),
 * and the composer's aim for that food scales by the ratio —
 * where a cap or a floor binds instead, the portion does not move
 * and the plan does NOT claim it learned anything.
 */

const PROVENANCE = { source: "user_reported", recordedAt: "2026-06-01T07:00:00Z" } as const;
const DAY = "2026-11-16";

function ownerProfile(dislikedFoods: string[] = []): HealthProfile {
  return {
    ...emptyProfile("user-1", "2026-06-01T07:00:00Z"),
    ageYears: 30,
    sex: "male",
    height: observation(quantity(178, "cm"), PROVENANCE),
    weight: observation(quantity(100, "kg"), PROVENANCE),
    goal: "gain",
    activity: "moderate",
    rateKgPerWeek: 0.25,
    dietary: { ...EMPTY_DIETARY, pattern: "eggetarian", mealsPerDay: 3, dislikedFoods },
    constraints: {
      ...EMPTY_CONSTRAINTS,
      pregnantOrBreastfeeding: false,
      eatingDisorderHistory: false,
    },
  };
}

function gen(profile: HealthProfile, extra: object = {}): DailyPlan {
  const safety = classifySafety(toSafetyInput(profile));
  const outcome = generatePlan({
    profile,
    safety,
    gatedOutcome: targetsFor(profile, safety, DAY),
    foods: REFERENCE_FOODS,
    day: DAY,
    now: `${DAY}T03:00:00.000Z`,
    id: "plan-portion",
    ...extra,
  });
  if (!outcome.ok) throw new Error("plan refused");
  return outcome.plan;
}

let seq = 0;
function foodEntry(day: string, foodId: string, name: string, grams: number): LogEntry {
  seq += 1;
  const food = REFERENCE_FOODS.find((f) => f.id === foodId)!;
  return {
    id: `e-${seq}`,
    day,
    meal: "lunch",
    foodId,
    snapshot: null,
    name,
    amount: { grams },
    nutrients: {
      kcal: (food.per100g.kcal * grams) / 100,
      proteinG: (food.per100g.proteinG * grams) / 100,
      carbsG: 0,
      fatG: 0,
    },
    provenance: { kind: "usda", sourceId: foodId, label: "USDA" },
    source: "search",
    createdAt: `${day}T12:00:00.000Z`,
  } as LogEntry;
}

/** Three logs of one of the day's served foods at 60% of its
 *  planned grams — a mature portion signal by the E3 bar. */
function matureLogFor(
  plan: DailyPlan,
  foodId: string,
): { entries: LogEntry[]; planned: number; typical: number; meal: string } {
  for (const meal of plan.meals) {
    const s = meal.suggestions.find((x) => x.foodId === foodId);
    if (s) {
      const typical = Math.round(s.grams * 0.6);
      return {
        entries: ["2026-11-13", "2026-11-14", "2026-11-15"].map((d) =>
          foodEntry(d, foodId, s.name, typical),
        ),
        planned: s.grams,
        typical,
        meal: meal.meal,
      };
    }
  }
  throw new Error(`food ${foodId} not served in the fixture plan`);
}

const gramsIn = (plan: DailyPlan, meal: string, foodId: string): number | undefined =>
  plan.meals.find((m) => m.meal === meal)?.suggestions.find((s) => s.foodId === foodId)?.grams;

describe("portion realism, wired (W9 E3)", () => {
  /* Probed on this fixture (2026-11-30): the day serves provolone
     at 60 g in lunch's protein layer; three 36 g logs scale its
     aim by 0.6 and the recomposed day serves 35 g. The egg at
     lunch is cap-bound at 120 g — its aim sits far above the cap,
     so the same signal moves nothing there. */
  const CHEESE_ID = (() => {
    const plan = gen(ownerProfile());
    const s = plan.meals
      .find((m) => m.meal === "lunch")
      ?.suggestions.find((x) => x.name === "Cheese, provolone, reduced fat");
    if (!s) throw new Error("fixture lost its provolone");
    return s.foodId;
  })();

  it("a mature signal scales the served portion and the plan names it, with both figures", () => {
    const profile = ownerProfile();
    const day1 = gen(profile);
    const { entries, planned, typical, meal } = matureLogFor(day1, CHEESE_ID);
    expect(planned).toBe(60);
    expect(typical).toBe(36);
    const learned = gen(profile, { recentLog: entries, storedPlan: day1 });
    expect(gramsIn(learned, meal, CHEESE_ID)).toBe(35);
    expect(learned.reasons?.filter((r) => r.kind === "portion-learned")).toEqual([
      {
        kind: "portion-learned",
        name: "Cheese, provolone, reduced fat",
        plannedGrams: 60,
        typicalGrams: 36,
      },
    ]);
    /* The same log without the stored plan teaches no portion —
       the signal is measured against a plan's servings. */
    const control = gen(profile, { recentLog: entries });
    expect(control.reasons?.some((r) => r.kind === "portion-learned")).toBe(false);
    expect(gramsIn(control, meal, CHEESE_ID)).toBe(60);
  });

  it("two logs are display-grade only: the portion does not move and nothing is claimed", () => {
    const profile = ownerProfile();
    const day1 = gen(profile);
    const { entries, meal } = matureLogFor(day1, CHEESE_ID);
    const learned = gen(profile, { recentLog: entries.slice(0, 2), storedPlan: day1 });
    expect(learned.reasons?.some((r) => r.kind === "portion-learned")).toBe(false);
    expect(gramsIn(learned, meal, CHEESE_ID)).toBe(60);
  });

  it("a cap-bound portion does not move, and the plan does not claim it did", () => {
    const profile = ownerProfile();
    const day1 = gen(profile);
    const egg = day1.meals
      .find((m) => m.meal === "lunch")
      ?.suggestions.find((x) => x.name.startsWith("Egg, whole"));
    if (!egg) throw new Error("fixture lost its egg");
    const { entries, meal } = matureLogFor(day1, egg.foodId);
    const learned = gen(profile, { recentLog: entries, storedPlan: day1 });
    expect(gramsIn(learned, meal, egg.foodId)).toBe(egg.grams);
    expect(
      learned.reasons?.some((r) => r.kind === "portion-learned" && r.name === egg.name),
    ).toBe(false);
  });
});

describe("dislikes that match nothing are named (W9 §3.1)", () => {
  it("unmatchedDislikeTerms reads the pool the filter runs over", () => {
    expect(unmatchedDislikeTerms(ownerProfile(["spicy", "oily"]), REFERENCE_FOODS)).toEqual([
      "spicy",
      "oily",
    ]);
    /* "rice" names real foods in the library — the dislike bites. */
    expect(unmatchedDislikeTerms(ownerProfile(["rice"]), REFERENCE_FOODS)).toEqual([]);
    /* Under the filter's own 3-char floor, a term is not a term. */
    expect(unmatchedDislikeTerms(ownerProfile(["ox"]), REFERENCE_FOODS)).toEqual([]);
  });

  it("the plan carries the naming, and a matched dislike stays silent", () => {
    const plan = gen(ownerProfile(["spicy"]));
    expect(plan.reasons?.filter((r) => r.kind === "dislike-unmatched")).toEqual([
      { kind: "dislike-unmatched", term: "spicy" },
    ]);
    const matched = gen(ownerProfile(["rice"]));
    expect(matched.reasons?.some((r) => r.kind === "dislike-unmatched")).toBe(false);
  });
});
