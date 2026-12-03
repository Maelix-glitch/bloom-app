/**
 * W9 (M-275) validation corpus — shared fixture builders and judges.
 *
 * The corpus the plan-quality spec (§5) runs: goal (4) × pattern (5)
 * × country shelf (5) × activity (5) = 500 cells; two bodies per cell
 * from the fixed 8-body roster (the planMatrix1000 roster), assigned
 * deterministically by cell index; three consecutive days per run,
 * threading `recentPlans` (newest first) and `storedPlan` exactly as
 * the app threads its own stored plan. The layered corpus runs the
 * same cells with the dish library withheld (one body per cell).
 * The owner's own profile and the §2 lose fixtures run as NAMED
 * cells inside the corpus files.
 *
 * Deterministic by construction: fixed day keys, a fixed `now`, no
 * wall clock anywhere — the gated engine computes every guide.
 *
 * Judging speaks the spec's two languages:
 *  · HARD, every day (§5.1): no pattern violation, no allergen
 *    serving, meal splits sum exactly to the targets, no intra-day
 *    dish repeat (the method-14 accompaniment base excepted), no
 *    raw-basis food served as a portion, and every out-of-band or
 *    below-line figure NAMED by a reason on the plan itself.
 *  · QUALITY, per cell (§5.2): ≥90% of days inside the energy band,
 *    ≥90% inside the protein band, mean quality score ≥ 80 (once
 *    the judge exists — method 21), no sub-55 day whose weakest
 *    dimension is unnamed, no anchor repeated across all three days
 *    unless the cell's own pool census proves it forced, and no
 *    affordable drink slot left empty.
 *
 * A day is CLEAN (the headline rate) when it sits inside both bands
 * and carries no quality reason at all.
 */

import {
  EMPTY_BEHAVIOURAL,
  EMPTY_CONSTRAINTS,
  EMPTY_DIETARY,
  emptyProfile,
  toSafetyInput,
  type ActivityLevel,
  type DietaryPattern,
  type HealthProfile,
  type Sex,
} from "@/lib/vitalis/domain/profile";
import { observation } from "@/lib/vitalis/domain/provenance";
import { quantity } from "@/lib/vitalis/domain/units";
import { classifySafety } from "@/lib/vitalis/safety/classify";
import { targetsFor } from "@/lib/vitalis/calc/body";
import { EMPTY_ANSWERS, toHealthProfile, type AssessmentState } from "@/lib/assessment/state";
import { DISH_LIBRARY } from "./data/dishLibrary";
import { DRINK_LIBRARY } from "./data/drinkLibrary";
import { dishPatterns } from "./dishes";
import { composeDrinkSlots, type DrinkMoment } from "./drinks";
import { dayCompositionFacts } from "./composition";
import { isRawBasisFood } from "./preparation";
import { REFERENCE_FOODS } from "./referenceFoods";
import {
  floorTotalsOf,
  generatePlan,
  patternAllowsClassification,
  planPatternOf,
  type DailyPlan,
  type PlanGenerationInput,
} from "./plan";
import type { Food, FoodGroup } from "./types";

export const CORPUS_NOW = "2026-11-16T03:00:00.000Z";
const PROVENANCE = { source: "user_reported", recordedAt: "2026-06-01T07:00:00Z" } as const;
/** The three consecutive corpus days, fixed for every cell. */
export const CORPUS_DAYS = ["2026-11-16", "2026-11-17", "2026-11-18"] as const;

/* ------------------------------ the axes --------------------------------- */

export const CORPUS_GOALS = ["lose", "gain", "maintain", "recomp"] as const;
export type CorpusGoal = (typeof CORPUS_GOALS)[number];
export const CORPUS_PATTERNS: DietaryPattern[] = [
  "vegetarian",
  "eggetarian",
  "vegan",
  "pescatarian",
  "omnivore",
];
export const CORPUS_ACTIVITIES: ActivityLevel[] = [
  "sedentary",
  "light",
  "moderate",
  "active",
  "very_active",
];

export interface CorpusShelf {
  key: string;
  country: string | null;
  foodSide: HealthProfile["dietary"]["foodSide"];
  cuisine: HealthProfile["dietary"]["cuisinePreference"];
}
export const CORPUS_SHELVES: CorpusShelf[] = [
  { key: "IN-south", country: "IN", foodSide: "south_indian", cuisine: "south_indian" },
  { key: "IN-north", country: "IN", foodSide: "north_indian", cuisine: "north_indian" },
  { key: "IN-noside", country: "IN", foodSide: null, cuisine: null },
  { key: "BG", country: "BG", foodSide: null, cuisine: null },
  { key: "none", country: null, foodSide: null, cuisine: null },
];

export interface CorpusBody {
  name: string;
  sex: Sex;
  ageYears: number;
  heightCm: number;
  weightKg: number;
}
/** The fixed roster (planMatrix1000's BODIES): sex, age 22–68,
 *  height 155–188 cm, weight 52–112 kg. Activity is a corpus axis
 *  of its own, so the roster carries none. */
export const CORPUS_BODIES: CorpusBody[] = [
  { name: "F24-158-52", sex: "female", ageYears: 24, heightCm: 158, weightKg: 52 },
  { name: "F38-165-68", sex: "female", ageYears: 38, heightCm: 165, weightKg: 68 },
  { name: "F55-160-74", sex: "female", ageYears: 55, heightCm: 160, weightKg: 74 },
  { name: "F68-155-60", sex: "female", ageYears: 68, heightCm: 155, weightKg: 60 },
  { name: "M22-172-62", sex: "male", ageYears: 22, heightCm: 172, weightKg: 62 },
  { name: "M30-178-80", sex: "male", ageYears: 30, heightCm: 178, weightKg: 80 },
  { name: "M45-183-97", sex: "male", ageYears: 45, heightCm: 183, weightKg: 97 },
  { name: "M34-188-112", sex: "male", ageYears: 34, heightCm: 188, weightKg: 112 },
];

export interface CorpusCell {
  index: number;
  goal: CorpusGoal;
  pattern: DietaryPattern;
  shelf: CorpusShelf;
  activity: ActivityLevel;
  label: string;
}

export function corpusCells(): CorpusCell[] {
  const cells: CorpusCell[] = [];
  let index = 0;
  for (const goal of CORPUS_GOALS) {
    for (const pattern of CORPUS_PATTERNS) {
      for (const shelf of CORPUS_SHELVES) {
        for (const activity of CORPUS_ACTIVITIES) {
          cells.push({
            index,
            goal,
            pattern,
            shelf,
            activity,
            label: `${goal}/${pattern}/${shelf.key}/${activity}`,
          });
          index += 1;
        }
      }
    }
  }
  return cells;
}

/** The two roster bodies a cell runs, assigned by cell index. */
export function corpusBodiesFor(cell: CorpusCell): [CorpusBody, CorpusBody] {
  return [
    CORPUS_BODIES[cell.index % CORPUS_BODIES.length]!,
    CORPUS_BODIES[(cell.index + 5) % CORPUS_BODIES.length]!,
  ];
}

export function buildCorpusProfile(cell: CorpusCell, body: CorpusBody): HealthProfile {
  return {
    ...emptyProfile(`user-w9-${cell.index}`, "2026-06-01T07:00:00Z"),
    ageYears: body.ageYears,
    sex: body.sex,
    height: observation(quantity(body.heightCm, "cm"), PROVENANCE),
    weight: observation(quantity(body.weightKg, "kg"), PROVENANCE),
    goal: cell.goal,
    activity: cell.activity,
    rateKgPerWeek: cell.goal === "lose" ? 0.5 : cell.goal === "gain" ? 0.3 : 0,
    dietary: {
      ...EMPTY_DIETARY,
      pattern: cell.pattern,
      mealsPerDay: 3,
      cuisinePreference: cell.shelf.cuisine,
      budgetTier: null,
      country: cell.shelf.country,
      foodSide: cell.shelf.foodSide,
    },
    constraints: {
      ...EMPTY_CONSTRAINTS,
      pregnantOrBreastfeeding: false,
      eatingDisorderHistory: false,
    },
    behavioural: EMPTY_BEHAVIOURAL,
  };
}

/** The owner's own profile as a named cell: his stated answers
 *  (92 kg, very active, recomp, omnivore, India → South, 3 meals). */
export function buildOwnerProfile(): HealthProfile {
  return {
    ...emptyProfile("user-w9-owner", "2026-06-01T07:00:00Z"),
    ageYears: 19,
    sex: "male",
    height: observation(quantity(165, "cm"), PROVENANCE),
    weight: observation(quantity(92, "kg"), PROVENANCE),
    goal: "recomp",
    activity: "very_active",
    rateKgPerWeek: 0,
    dietary: {
      ...EMPTY_DIETARY,
      pattern: "omnivore",
      mealsPerDay: 3,
      cuisinePreference: "south_indian",
      budgetTier: null,
      country: "IN",
      foodSide: "south_indian",
    },
    constraints: {
      ...EMPTY_CONSTRAINTS,
      pregnantOrBreastfeeding: false,
      eatingDisorderHistory: false,
    },
    behavioural: EMPTY_BEHAVIOURAL,
  };
}

/** The §2 lose-fixture person, built through the Assessment mapping
 *  exactly as planComposition builds her (female, 30, 175 cm, 82 kg,
 *  lose, light — targets { kcal: 1654, proteinG: 154 }). */
export function buildFixtureProfile(): HealthProfile {
  const state: AssessmentState = {
    version: 1,
    status: "complete",
    step: "summary",
    answers: {
      ...EMPTY_ANSWERS,
      ageYears: 30,
      heightCm: 175,
      weightKg: 82,
      sex: "female",
      goal: "lose",
      activity: "light",
      pregnantOrBreastfeeding: false,
      eatingDisorderHistory: false,
      unexplainedWeightChange: false,
    },
    consents: [],
    startedAt: "2026-11-10T03:00:00.000Z",
    completedAt: "2026-11-10T03:05:00.000Z",
    updatedAt: "2026-11-10T03:05:00.000Z",
  };
  return toHealthProfile(state, "user-w9-fixture");
}

/* ------------------------------ generation ------------------------------- */

/**
 * Compose the three corpus days for one profile, threading the
 * window the way the app does: each later day receives the earlier
 * plans as `recentPlans` (newest first, at most two) and the most
 * recent as `storedPlan`. Throws on a gated refusal — a cell the
 * engine refuses is a corpus finding, printed by the caller.
 */
export function generateCorpusDays(
  profile: HealthProfile,
  opts: { dishes: boolean; label: string },
): DailyPlan[] {
  const safety = classifySafety(toSafetyInput(profile));
  const plans: DailyPlan[] = [];
  for (const day of CORPUS_DAYS) {
    const gated = targetsFor(profile, safety, day);
    if (!gated.ok) throw new Error(`gated outcome refused for ${opts.label} on ${day}`);
    const prior = plans.slice(-2).reverse();
    const input = {
      profile,
      safety,
      gatedOutcome: gated,
      foods: REFERENCE_FOODS,
      ...(opts.dishes ? { dishes: DISH_LIBRARY } : {}),
      ...(prior.length > 0
        ? { storedPlan: prior[0], recentPlans: prior }
        : {}),
      day,
      now: CORPUS_NOW,
      id: `plan-w9-${opts.label}-${day}`,
    } as PlanGenerationInput;
    const outcome = generatePlan(input);
    if (!outcome.ok) {
      throw new Error(`plan refused: ${opts.label}: ${JSON.stringify(outcome.refusal)}`);
    }
    plans.push(outcome.plan);
  }
  return plans;
}

/* ------------------------------- judging --------------------------------- */

const FOOD_BY_ID = new Map(REFERENCE_FOODS.map((f) => [f.id, f]));
const DISH_BY_ID = new Map(DISH_LIBRARY.map((d) => [d.id, d]));

export function dayKcal(plan: DailyPlan): number {
  return plan.meals.reduce(
    (sum, meal) =>
      sum +
      meal.dishes.reduce((a, d) => a + d.nutrients.kcal, 0) +
      meal.suggestions.reduce((a, s) => a + s.nutrients.kcal, 0),
    0,
  );
}

export function dayProtein(plan: DailyPlan): number {
  return plan.meals.reduce(
    (sum, meal) =>
      sum +
      meal.dishes.reduce((a, d) => a + d.nutrients.proteinG, 0) +
      meal.suggestions.reduce((a, s) => a + s.nutrients.proteinG, 0),
    0,
  );
}

export function inEnergyBand(plan: DailyPlan): boolean {
  return Math.abs(dayKcal(plan) / plan.targets.kcal - 1) <= 0.05;
}

export function inProteinBand(plan: DailyPlan): boolean {
  const share = dayProtein(plan) / plan.targets.proteinG;
  return share >= 0.95 && share <= 1.1;
}

/** The reason kinds that mark a day as less than clean: every kind
 *  the composition pass (and, from method 21, the judge) can name
 *  against the day's own figures. Learning, adaptation, pairing and
 *  drink reasons are not quality marks. */
export const QUALITY_REASON_KINDS: ReadonlySet<string> = new Set([
  "kcal-off-guide",
  "protein-under",
  "protein-over",
  "fat-share-over",
  "cereal-share-over",
  "fat-source-repeat",
  "style-repeat",
  "base-repeat",
  "fibre-shortfall",
  "sodium-over",
  "veg-shortfall",
  "fruit-shortfall",
  "milk-curd-shortfall",
  "protein-sources-few",
  "food-groups-few",
  "meal-protein-aim-missed",
  "window-repeat",
]);

export function qualityKindsOf(plan: DailyPlan): string[] {
  return (plan.reasons ?? [])
    .map((r) => r.kind)
    .filter((k) => QUALITY_REASON_KINDS.has(k));
}

/** A clean day: inside both bands, no quality reason named. */
export function isCleanDay(plan: DailyPlan): boolean {
  return inEnergyBand(plan) && inProteinBand(plan) && qualityKindsOf(plan).length === 0;
}

function reasonKinds(plan: DailyPlan): Set<string> {
  return new Set((plan.reasons ?? []).map((r) => r.kind));
}

/**
 * The §5.1 hard bar for one day, as problem strings (empty = pass).
 * Naming checks mirror compositionReasons' own conditions exactly —
 * the corpus recomputes the figure and requires the plan to have
 * named it; a figure the composer does not name anywhere (reported
 * discipline: unreported fibre/sodium is absence, not failure) is
 * not required.
 */
export function hardProblems(plan: DailyPlan, profile: HealthProfile): string[] {
  const problems: string[] = [];
  const kinds = reasonKinds(plan);
  const pattern = planPatternOf(profile.dietary.pattern);

  /* Pattern + raw basis, over dishes and plain foods alike. */
  if (pattern) {
    for (const meal of plan.meals) {
      for (const d of meal.dishes) {
        const dish = DISH_BY_ID.get(d.dishId);
        if (dish && !dishPatterns(dish).includes(pattern)) {
          problems.push(`pattern-violation:${d.dishId}`);
        }
      }
      for (const s of meal.suggestions) {
        const food = FOOD_BY_ID.get(s.foodId);
        if (food?.classification && !patternAllowsClassification(pattern, food.classification)) {
          problems.push(`pattern-violation:${s.foodId}`);
        }
      }
    }
  }
  for (const meal of plan.meals) {
    for (const s of meal.suggestions) {
      const food = FOOD_BY_ID.get(s.foodId);
      if (food && isRawBasisFood(food)) problems.push(`raw-basis:${s.foodId}`);
    }
  }

  /* Splits sum exactly to the targets (whole kcal; protein in
     tenths, the lib's own rounding). */
  const splitKcal = plan.meals.reduce((a, m) => a + m.kcal, 0);
  if (splitKcal !== Math.round(plan.targets.kcal)) {
    problems.push(`split-kcal:${splitKcal}!=${Math.round(plan.targets.kcal)}`);
  }
  const splitProteinTenths = plan.meals.reduce((a, m) => a + Math.round(m.proteinG * 10), 0);
  if (splitProteinTenths !== Math.round(plan.targets.proteinG * 10)) {
    problems.push(`split-protein:${splitProteinTenths}!=${Math.round(plan.targets.proteinG * 10)}`);
  }

  /* No intra-day dish repeat; the method-14 base may serve twice. */
  const dishIds: string[] = [];
  let baseCount = 0;
  for (const meal of plan.meals) {
    for (const d of meal.dishes) {
      if (d.role === "base") baseCount += 1;
      else dishIds.push(d.dishId);
    }
  }
  if (new Set(dishIds).size !== dishIds.length) problems.push("dish-repeat");
  if (baseCount > 2) problems.push("base-repeat");

  /* Bands + floors: every miss must be named. */
  const kcal = dayKcal(plan);
  const protein = dayProtein(plan);
  if (!inEnergyBand(plan) && !kinds.has("kcal-off-guide")) {
    problems.push(`unnamed-energy:${Math.round(kcal)}/${plan.targets.kcal}`);
  }
  if (!inProteinBand(plan)) {
    if (protein < plan.targets.proteinG && !kinds.has("protein-under")) {
      problems.push(`unnamed-protein-under:${Math.round(protein)}/${plan.targets.proteinG}`);
    }
    if (protein > plan.targets.proteinG && !kinds.has("protein-over")) {
      problems.push(`unnamed-protein-over:${Math.round(protein)}/${plan.targets.proteinG}`);
    }
  }
  const totals = floorTotalsOf(plan.meals, FOOD_BY_ID, DISH_BY_ID);
  if (totals.vegG < 400 && !kinds.has("veg-shortfall")) problems.push(`unnamed-veg:${Math.round(totals.vegG)}`);
  if (totals.fruitG < 100 && !kinds.has("fruit-shortfall")) problems.push(`unnamed-fruit:${Math.round(totals.fruitG)}`);
  if (totals.milkCurdG < 300 && !kinds.has("milk-curd-shortfall")) {
    problems.push(`unnamed-milk-curd:${Math.round(totals.milkCurdG)}`);
  }
  const facts = dayCompositionFacts(plan.meals, FOOD_BY_ID, DISH_BY_ID);
  if (facts.kcal > 0) {
    const fatPct = Math.round(((facts.fatG * 9) / facts.kcal) * 100);
    if (fatPct > 30 && !kinds.has("fat-share-over")) problems.push(`unnamed-fat:${fatPct}%`);
    if (profile.dietary.country === "IN") {
      const cerealPct = Math.round((facts.cerealKcal / facts.kcal) * 100);
      if (cerealPct > 45 && !kinds.has("cereal-share-over")) {
        problems.push(`unnamed-cereal:${cerealPct}%`);
      }
    }
  }
  const fatRepeat = [...facts.fatSourceCounts.values()].some((c) => c > 1);
  if (fatRepeat && !kinds.has("fat-source-repeat")) problems.push("unnamed-fat-source-repeat");
  const styleCeiling = plan.goalProfile === "lose" ? 3 : 2;
  const styleRepeat = [...facts.styleCounts.entries()].some(
    ([style, count]) => count > styleCeiling && style !== "other",
  );
  if (styleRepeat && !kinds.has("style-repeat")) problems.push("unnamed-style-repeat");
  /* Method 22 (M-289): the base spread, mirrored from
     compositionReasons — a single-base day must name it. */
  const basedMains = [...facts.baseCounts.values()].reduce((a, b) => a + b, 0);
  if (basedMains >= 2 && facts.baseCounts.size === 1 && !kinds.has("base-repeat")) {
    problems.push("unnamed-base-repeat");
  }
  if (facts.fibreReported && facts.fibreG < 25 && !kinds.has("fibre-shortfall")) {
    problems.push(`unnamed-fibre:${facts.fibreG.toFixed(1)}`);
  }
  if (facts.sodiumReported && facts.sodiumMg >= 2000 && !kinds.has("sodium-over")) {
    problems.push(`unnamed-sodium:${Math.round(facts.sodiumMg)}`);
  }
  /* Protein sources + food groups, counted as compositionReasons
     counts them. */
  const proteinSources = new Set<string>();
  const groups = new Set<FoodGroup>();
  for (const meal of plan.meals) {
    for (const s of meal.suggestions) {
      if (s.layer === "protein") proteinSources.add(s.foodId);
      else if (s.nutrients.proteinG >= 5) proteinSources.add(s.foodId);
      const group = FOOD_BY_ID.get(s.foodId)?.classification?.group;
      if (group) groups.add(group);
    }
    for (const d of meal.dishes) {
      if (d.nutrients.proteinG >= 5) proteinSources.add(`dish:${d.dishId}`);
      const dish = DISH_BY_ID.get(d.dishId);
      if (dish) {
        for (const line of dish.lines) {
          const group = FOOD_BY_ID.get(line.foodId)?.classification?.group;
          if (group) groups.add(group);
        }
      }
    }
  }
  if (proteinSources.size < 3 && !kinds.has("protein-sources-few")) {
    problems.push(`unnamed-protein-sources:${proteinSources.size}`);
  }
  if (groups.size < 8 && !kinds.has("food-groups-few")) {
    problems.push(`unnamed-food-groups:${groups.size}`);
  }
  return problems;
}

/** The day's anchor identities: main-meal dish ids (non-base), and
 *  for food-composed mains the protein-layer food carrying the most
 *  protein. The window rule reads these across the three days. */
export function anchorIdsOf(plan: DailyPlan): string[] {
  const anchors: string[] = [];
  for (const meal of plan.meals) {
    if (meal.meal === "snack") continue;
    for (const d of meal.dishes) {
      if (d.role !== "base") anchors.push(d.dishId);
    }
    if (meal.dishes.length === 0) {
      let best: { foodId: string; proteinG: number } | null = null;
      for (const s of meal.suggestions) {
        if (s.layer === "protein" && (best === null || s.nutrients.proteinG > best.proteinG)) {
          best = { foodId: s.foodId, proteinG: s.nutrients.proteinG };
        }
      }
      if (best) anchors.push(best.foodId);
    }
  }
  return anchors;
}

/** Pattern-eligible, main-capable dish census per pattern — the
 *  pool a window exemption is proved against. Computed once. */
const censusCache = new Map<string, number>();
export function anchorPoolCensus(pattern: DietaryPattern): number {
  const planPattern = planPatternOf(pattern);
  if (!planPattern) return DISH_LIBRARY.length;
  const cached = censusCache.get(planPattern);
  if (cached !== undefined) return cached;
  let count = 0;
  for (const dish of DISH_LIBRARY) {
    if (dish.category !== "main" && dish.category !== "rice" && dish.category !== "breakfast") {
      continue;
    }
    if (dishPatterns(dish).includes(planPattern)) count += 1;
  }
  censusCache.set(planPattern, count);
  return count;
}

/** Drink slots a fresh pass would seat for this plan's own inputs;
 *  every seated moment must be present on the plan (an affordable
 *  slot left empty is a miss; an unaffordable one never seats). */
export function drinkMisses(plan: DailyPlan, profile: HealthProfile): DrinkMoment[] {
  const seated = composeDrinkSlots({
    day: plan.day,
    goalProfile: plan.goalProfile,
    pattern: planPatternOf(profile.dietary.pattern),
    remainingKcal: plan.targets.kcal - dayKcal(plan),
    trainingDay: false,
    drinks: DRINK_LIBRARY,
    foods: REFERENCE_FOODS,
  }).slots;
  const present = new Set((plan.drinks ?? []).map((d) => d.moment));
  return seated.filter((s) => !present.has(s.moment)).map((s) => s.moment);
}

/* ---------------------------- cell verdicts ------------------------------ */

export interface CorpusRun {
  label: string;
  cell: CorpusCell | null;
  layered: boolean;
  plans: DailyPlan[];
  profile: HealthProfile;
}

export interface CellVerdict {
  label: string;
  pass: boolean;
  problems: string[];
}

/** The §5.2 quality bar for one run (one profile × three days). */
export function judgeRun(run: CorpusRun): CellVerdict {
  const problems: string[] = [];
  const days = run.plans;
  for (const plan of days) {
    for (const p of hardProblems(plan, run.profile)) {
      problems.push(`${plan.day}:${p}`);
    }
    for (const moment of drinkMisses(plan, run.profile)) {
      problems.push(`${plan.day}:drink-empty:${moment}`);
    }
    const quality = (plan as { quality?: { score: number; unmet: unknown[] } }).quality;
    if (quality && quality.score < 55 && quality.unmet.length === 0) {
      problems.push(`${plan.day}:unnamed-weak-day:${quality.score}`);
    }
  }
  const energyShare = days.filter(inEnergyBand).length / days.length;
  if (energyShare < 0.9) problems.push(`energy-band:${(energyShare * 100).toFixed(0)}%`);
  const proteinShare = days.filter(inProteinBand).length / days.length;
  if (proteinShare < 0.9) problems.push(`protein-band:${(proteinShare * 100).toFixed(0)}%`);
  const scores = days
    .map((p) => (p as { quality?: { score: number } }).quality?.score)
    .filter((s): s is number => typeof s === "number");
  if (scores.length === days.length && scores.length > 0) {
    const mean = scores.reduce((a, b) => a + b, 0) / scores.length;
    if (mean < 80) problems.push(`mean-score:${mean.toFixed(1)}`);
  }
  /* Window: an anchor on all three days is a failure unless the
     pattern's own anchor pool is too small to fill three days. */
  if (days.length === 3 && run.cell) {
    const perDay = days.map((p) => new Set(anchorIdsOf(p)));
    const shared = [...perDay[0]!].filter((a) => perDay[1]!.has(a) && perDay[2]!.has(a));
    if (shared.length > 0 && anchorPoolCensus(run.cell.pattern) >= 3) {
      problems.push(`window-anchor:${shared.join(",")}`);
    }
  }
  return { label: run.label, pass: problems.length === 0, problems };
}
