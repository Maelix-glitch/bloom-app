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
import { DISH_LIBRARY } from "./data/dishLibrary";
import { dayCaretakerOf } from "./dayRhythm";
import {
  expandSnackOccasionSplits,
  generatePlan,
  parsePlanValue,
  planValueOf,
  type DailyPlan,
  type MealSplit,
  type SnackPlacement,
} from "./plan";
import { REFERENCE_FOODS } from "./referenceFoods";

/**
 * Method 18 (M-270, Grand Phase W3) — the snack occasions and
 * the pre-sleep serving. The snack's 10% of the day is served as
 * two occasions (mid-morning + evening); gain and recomp days
 * carry a third, the pre-sleep slow-protein serving, seated by
 * the clock inside the last two hours before bed and flagged on
 * its timeline item so the Day Arc keeps its last-meal judgement
 * on the day's regular meals. The splits still sum EXACTLY to
 * the day's targets — the split invariant is the plan's identity
 * and the occasions preserve it by construction.
 */

const NOW = "2026-11-20T03:00:00.000Z";
const PROVENANCE = { source: "user_reported", recordedAt: "2026-06-01T07:00:00Z" } as const;
const FRAME = { wakeTime: "07:00", bedTime: "23:00" } as const;

function profile(goal: string, dietary: Record<string, unknown> = {}): HealthProfile {
  return {
    ...emptyProfile("user-1", "2026-06-01T07:00:00Z"),
    ageYears: 30,
    sex: "male",
    height: observation(quantity(178, "cm"), PROVENANCE),
    weight: observation(quantity(80, "kg"), PROVENANCE),
    goal,
    activity: "moderate",
    rateKgPerWeek: 0,
    dietary: { ...EMPTY_DIETARY, pattern: "omnivore", mealsPerDay: 3, ...dietary },
    constraints: {
      ...EMPTY_CONSTRAINTS,
      pregnantOrBreastfeeding: false,
      eatingDisorderHistory: false,
    },
  } as HealthProfile;
}

function gen(
  p: HealthProfile,
  day: string,
  extra: { snackPlacement?: SnackPlacement } = {},
): DailyPlan {
  const safety = classifySafety(toSafetyInput(p));
  const outcome = generatePlan({
    profile: p,
    safety,
    gatedOutcome: targetsFor(p, safety, day),
    fallbackTargets: null,
    foods: REFERENCE_FOODS,
    dishes: DISH_LIBRARY,
    ...FRAME,
    ...(extra.snackPlacement ? { snackPlacement: extra.snackPlacement } : {}),
    day,
    now: NOW,
    id: `plan-m270-${day}`,
  });
  if (!outcome.ok) throw new Error(`plan refused: ${JSON.stringify(outcome.refusal)}`);
  return outcome.plan;
}

describe("method 18 · the occasion splits", () => {
  it("the occasions sum exactly to the snack split they divide", () => {
    const splits: MealSplit[] = [
      { meal: "breakfast", kcal: 685, proteinG: 40 },
      { meal: "snack", kcal: 274, proteinG: 40 },
    ];
    for (const withPreSleep of [false, true]) {
      const out = expandSnackOccasionSplits(splits, withPreSleep);
      const occasions = out.filter((s) => s.meal === "snack");
      expect(occasions.map((s) => s.occasion)).toEqual(
        withPreSleep ? ["mid_morning", "evening", "pre_sleep"] : ["mid_morning", "evening"],
      );
      expect(occasions.reduce((a, s) => a + s.kcal, 0)).toBe(274);
      expect(occasions.reduce((a, s) => a + Math.round(s.proteinG * 10), 0)).toBe(400);
    }
    /* No snack slot: the splits pass through untouched. */
    const mains: MealSplit[] = [{ meal: "lunch", kcal: 900, proteinG: 60 }];
    expect(expandSnackOccasionSplits(mains, true)).toEqual(mains);
  });
});

describe("method 18 · the composed occasions", () => {
  it("a recomp day carries three snack occasions and its splits still sum to the targets", () => {
    const plan = gen(profile("recomp"), "2026-11-20");
    const snacks = plan.meals.filter((m) => m.meal === "snack");
    expect(snacks.map((m) => m.occasion)).toEqual(["mid_morning", "evening", "pre_sleep"]);
    expect(plan.meals.reduce((a, m) => a + m.kcal, 0)).toBe(Math.round(plan.targets.kcal));
    expect(plan.meals.reduce((a, m) => a + Math.round(m.proteinG * 10), 0)).toBe(
      Math.round(plan.targets.proteinG * 10),
    );
    /* The pre-sleep item sits by the clock at bed − 30, flagged,
       after the wind-down — the deliberate exception, stated. */
    const items = plan.timeline!.items;
    const pre = items.find((i) => i.occasion === "pre_sleep")!;
    expect(pre.time).toBe("22:30");
    expect(pre.preSleep).toBe(true);
    expect(pre.label).toBe("Before bed");
    const windDown = items.findIndex((i) => i.kind === "wind_down");
    expect(items.indexOf(pre)).toBeGreaterThan(windDown);
    expect(items.indexOf(pre)).toBe(items.length - 2);
  });

  it("maintain and lose days carry two occasions and no pre-sleep seat", () => {
    for (const goal of ["maintain", "lose"]) {
      const plan = gen(profile(goal), "2026-11-20");
      const snacks = plan.meals.filter((m) => m.meal === "snack");
      expect(snacks.map((m) => m.occasion), goal).toEqual(["mid_morning", "evening"]);
      expect(plan.timeline!.items.some((i) => i.preSleep)).toBe(false);
    }
  });

  it("the Day Arc judges the last REGULAR meal and carries the serving separately", () => {
    const plan = gen(profile("recomp"), "2026-11-20");
    const care = dayCaretakerOf({
      wakeTime: "07:00",
      sleepGoalMinutes: 480,
      movementGoalMinutes: 30,
      screenGoalMinutes: 60,
      meals: plan.meals,
      timeline: plan.timeline,
    });
    expect(care.lastMeal?.label).toBe("Dinner");
    expect(care.lastMeal?.time).toBe("20:30");
    expect(care.lastMealInsideWindow).toBe(false);
    expect(care.preSleep?.time).toBe("22:30");
    expect(care.preSleep?.label).toBe("Before bed");
  });

  it("before_training seats the evening occasion 90 minutes before dinner", () => {
    const plan = gen(profile("maintain"), "2026-11-20", { snackPlacement: "before_training" });
    const evening = plan.timeline!.items.find((i) => i.occasion === "evening")!;
    const dinner = plan.timeline!.items.find((i) => i.meal === "dinner")!;
    expect(dinner.time).toBe("20:30");
    expect(evening.time).toBe("19:00");
    expect(plan.inputs.snackPlacement).toBe("before_training");
  });

  it("the pre-sleep pass trades the composed snack for a slow-protein closing when the day runs short", () => {
    /* The owner's corner on 2026-11-21: measured — the day ends
       protein-short, and the occasion serves a dairy top-up in
       place of its composed snack, named by its reason.
       Method 22 re-pin (M-289): the base-spread pass re-composes
       the 2026-11-21 day and it no longer runs short (157.2 g of
       its 160 g guide — the composed Kozhi Cutlet covers the
       gap, so no trade fires, correctly). The pin moves to
       2026-11-19, where the same corner still ends short
       (153.5 g) and the trade fires with the same pick; the
       property — a short day trades its pre-sleep snack for a
       slow-protein closing, named — is unchanged. */
    /* W7 re-pin (M-273, 2026-11-29): the wave widened the dairy
       pool, and the pass's slow-protein pick on this day is now a
       nonfat mozzarella serving — a casein cheese, the same
       slow-protein class the yogurt served from. The trade itself
       (one top-up suggestion, the pre-sleep-protein reason) is
       unchanged; the pick is pinned as measured.
       Method 21 re-pin (M-275): the guard's fuller iteration
       re-shapes the day the pass closes, and its pick on this day
       is now a nonfat cheddar serving — the same casein-cheese
       slow-protein class. The trade is unchanged; the pick is
       pinned as measured.
       Dish wave 3 re-pin (M-288): the wave's Spinach Egg White
       Bhurji is itself a slow-protein closing, and on 2026-11-21
       the composer now seats it as the pre-sleep DISH — the day
       no longer runs short there, so no trade fires. On
       2026-11-20 the same corner still runs short: the occasion
       holds no dish, the pass trades in the nonfat cheddar
       top-up, and the reason fires. The pin moves to that day;
       the trade and the pick are unchanged.
       Merge re-pin (2026-12-03, dish wave 3 + method 22 landed
       together): on the combined tree the base-spread pass
       re-composes 2026-11-20 and the composer seats a dish at
       the occasion there, so no trade fires (probed 2026-11-08
       → 2026-11-30). On 2026-11-21 — the corner's original
       day — the combined day runs short again: the occasion
       holds no dish, the pass trades in the nonfat cheddar
       top-up, and the reason fires. The pin returns to that
       day; the trade and the pick are unchanged. */
    const plan = gen(profile("recomp", { country: "IN", foodSide: "south_indian" }), "2026-11-21");
    const pre = plan.meals.find((m) => m.occasion === "pre_sleep")!;
    expect(pre.dishes).toEqual([]);
    expect(pre.suggestions).toHaveLength(1);
    expect(pre.suggestions[0]!.layer).toBe("topup");
    expect(pre.suggestions[0]!.name).toContain("cheddar");
    expect(plan.reasons.some((r) => r.kind === "pre-sleep-protein")).toBe(true);
  });
});

describe("method 18 · storage", () => {
  it("a plan with occasions and a flagged pre-sleep item round-trips exactly", () => {
    const plan = gen(profile("recomp"), "2026-11-20");
    const parsed = parsePlanValue(JSON.parse(JSON.stringify(planValueOf(plan))));
    expect(parsed).toEqual(plan);
  });

  it("a duplicated occasion refuses the plan whole", () => {
    const plan = gen(profile("recomp"), "2026-11-20");
    const raw = JSON.parse(JSON.stringify(planValueOf(plan)));
    const evening = raw.plan.meals.find(
      (m: { occasion?: string }) => m.occasion === "evening",
    );
    evening.occasion = "mid_morning";
    expect(parsePlanValue(raw)).toBeNull();
  });

  it("a preSleep flag on any other occasion refuses the plan whole", () => {
    const plan = gen(profile("recomp"), "2026-11-20");
    const raw = JSON.parse(JSON.stringify(planValueOf(plan)));
    const eveningItem = raw.plan.timeline.items.find(
      (i: { occasion?: string }) => i.occasion === "evening",
    );
    eveningItem.preSleep = true;
    expect(parsePlanValue(raw)).toBeNull();
  });

  it("an occasion on a main meal refuses the plan whole", () => {
    const plan = gen(profile("recomp"), "2026-11-20");
    const raw = JSON.parse(JSON.stringify(planValueOf(plan)));
    const lunch = raw.plan.meals.find((m: { meal: string }) => m.meal === "lunch");
    lunch.occasion = "evening";
    expect(parsePlanValue(raw)).toBeNull();
  });
});
