/**
 * Nutrition — drinks (W8, M-274; Grand Phase build 5).
 *
 * A Drink is a RECIPE over the reference foods, built exactly the
 * way the dish layer is built (./dishes): named ingredient lines
 * with grams, and no nutrient values of its own — its panel exists
 * only as the computation `drinkNutrients`, summing its lines
 * through the log's own math. The provenance kind is `recipe` and
 * its label says where the numbers come from. A drink's dietary
 * patterns are likewise COMPUTED from its lines, never asserted.
 *
 * Why a separate layer from dishes: drinks are PLANNED
 * differently. A dish is a meal; a drink is a moment — the day
 * gains drink slots (a morning drink, a post-activity drink on
 * training days, an evening wind-down, and a pre-authorised
 * hunger-bridge drink) that sit beside the meals and spend from
 * the day's remaining budget under the hunger-bridge budget law
 * (W7 spec §5): a seated drink's kcal come out of what the
 * composed day has left, the protein anchor is never displaced
 * (the drinks pass runs after every meal pass and touches no
 * meal), and a slot whose drink does not fit stays empty rather
 * than pushing the day over.
 *
 * The shelves are DERIVED, never asserted — the derivation below
 * is the one implementation, re-run by drinks.test.ts over every
 * shipped drink, so a shelf can never drift from the values:
 *
 *   LOSE — the serving is ≤ 150 kcal AND carries a satiety leg:
 *     protein ≥ 5 g, OR fibre ≥ 3 g (reported values only — an
 *     unreported nutrient can only fail a leg, never pass one),
 *     OR the volume route: energy density ≤ 0.6 kcal/g over a
 *     serving of ≥ 150 g (Rolls' very-low band, the water-preload
 *     mechanism) — with the drink form of the WHO free-sugars
 *     screen on that leg: free sugars over 5 g per serving close
 *     the volume route, so a sugar drink cannot ride its water
 *     onto the shelf. Free sugars are computed on the WHO 2015
 *     definition: sugars intrinsic to whole fruit/vegetables and
 *     milk sugars are exempt; juice-form and added sugars count
 *     (the same screen curation.ts runs for foods, and the same
 *     ≤ 5 g line its bridge rule sets for drinks).
 *   GAIN — the serving is ≥ 300 kcal. The leg is labelled, never
 *     hidden: `protein` when the serving carries ≥ 10 g protein,
 *     `energy` when it does not.
 *   GENERAL HEALTH — not on lose or gain, AND (fibre ≥ 2 g, OR a
 *     whole fruit/vegetable ingredient of ≥ 100 g — whole form
 *     only: a juice-form line earns no fruit leg, because juicing
 *     strips the fibre and frees the sugars, OR protein ≥ 5 g),
 *     AND added sugars (honey and granulated-sugar lines) are
 *     ≤ 25% of the serving's calories.
 *
 * A drink may sit on no shelf at all — most plain juices do, by
 * these tests. That is the honest answer the research note asks
 * for: juice is a category to log, not to recommend. Juice-base
 * drinks are therefore also never SEATED by the plan's drinks
 * layer (the raw-basis precedent: a food can be in the library,
 * loggable, and still never served by the composer).
 *
 * Copy honesty, binding on every surface that renders these:
 * no drink burns fat, detoxes anything, or melts anything.
 * Drinks help inside a day's budget — by replacing a higher-
 * calorie drink, by filling the stomach before or between
 * meals, by carrying protein or fibre, or (for gain) by adding
 * calories that are easier to drink than to chew. The reasons
 * copy in src/lib/reasons.ts says exactly that, in plain words.
 */

import type { PlanReason } from "@/lib/reasons";
import { RECIPE_PROVENANCE_LABEL } from "./dishes";
import type { LabelledNutrients } from "./labels";
import { nutrientsForGrams, sumNutrients } from "./math";
import { patternAllowsClassification, type PlanGoalProfile, type PlanPattern } from "./plan";
import { REFERENCE_FOODS } from "./referenceFoods";
import type { Food, FoodProvenance, GoalShelf, Nutrients } from "./types";

/* --------------------------------- types --------------------------------- */

/** What the cup is built on — the drink's family, pinned per drink
 *  in the library like a food's classification. */
export type DrinkBase =
  | "tea-coffee"
  | "dairy"
  | "protein-shake"
  | "fruit"
  | "vegetable"
  | "herbal-infused"
  | "juice";

export const DRINK_BASES: readonly DrinkBase[] = [
  "tea-coffee",
  "dairy",
  "protein-shake",
  "fruit",
  "vegetable",
  "herbal-infused",
  "juice",
];

/** The day-moments a drink may be placed at (the W7 moment
 *  vocabulary, drink subset). Pinned per drink in the library. */
export type DrinkMoment =
  | "morning"
  | "pre_activity"
  | "mid_morning"
  | "post_activity"
  | "evening"
  | "hunger_bridge";

export const DRINK_MOMENTS: readonly DrinkMoment[] = [
  "morning",
  "pre_activity",
  "mid_morning",
  "post_activity",
  "evening",
  "hunger_bridge",
];

export interface DrinkLine {
  /** A reference food id — reference foods only. */
  foodId: string;
  /** Grams of the food in ONE serving of the drink. */
  grams: number;
}

export interface Drink {
  id: string;
  name: string;
  base: DrinkBase;
  moments: DrinkMoment[];
  /** The recipe's lines, per serving. */
  lines: DrinkLine[];
  /** Free water in the serving, in ml — a method fact (see the
   *  library header), never a costed line. Absent = no free water
   *  beyond what the lines themselves carry. */
  waterMl?: number;
  /** A safety or preparation line that must travel with the
   *  entry (the research note's binding cautions), where one
   *  applies. Absent on most drinks. */
  caution?: string;
}

/** The shelves a drink can sit on — the food GoalShelf vocabulary
 *  minus `muscle` (drinks are not muscle foods; a gain drink with
 *  a protein leg is how protein rides this layer). */
export type DrinkShelf = Exclude<GoalShelf, "muscle">;

export interface DrinkShelves {
  shelves: DrinkShelf[];
  /** On the gain shelf: whether the serving carries the protein
   *  leg (≥ 10 g) or is an energy-only build. Null off the shelf. */
  gainLeg: "protein" | "energy" | null;
}

/** One drink seated in a composed day (the plan layer's output). */
export interface DrinkSlot {
  moment: DrinkMoment;
  drinkId: string;
  /** The drink's name, as the library states it. */
  name: string;
  /** `drinkNutrients` for the serving, computed at generation
   *  time — never stored on the drink itself. */
  nutrients: Nutrients;
  provenance: FoodProvenance;
}

/* ------------------------------- nutrients ------------------------------- */

function foodById(foods: readonly Food[], drink: Drink, foodId: string): Food {
  const food = foods.find((f) => f.id === foodId);
  if (!food) throw new Error(`drink ${drink.id}: line names unknown food ${foodId}`);
  return food;
}

/** The provenance a drink's computed nutrients travel under. */
export function drinkProvenance(drink: Drink): FoodProvenance {
  return { kind: "recipe", sourceId: drink.id, label: RECIPE_PROVENANCE_LABEL };
}

/**
 * Per-serving nutrients for a drink, computed — the ONLY way a
 * drink's numbers exist, exactly as `dishNutrients` is for dishes.
 * Throws on a line naming a food outside the given set: a drink
 * with an unresolvable line is a data error, and it fails loudly
 * rather than silently under-counting.
 */
export function drinkNutrients(
  drink: Drink,
  foods: readonly Food[] = REFERENCE_FOODS,
): LabelledNutrients {
  const parts = drink.lines.map((line) =>
    nutrientsForGrams(foodById(foods, drink, line.foodId).per100g, line.grams),
  );
  return { nutrients: sumNutrients(parts), label: RECIPE_PROVENANCE_LABEL, estimate: false };
}

/** The serving's total grams: its lines plus its free water. The
 *  denominator of every energy-density test. */
export function drinkServingGrams(drink: Drink): number {
  return drink.lines.reduce((a, line) => a + line.grams, 0) + (drink.waterMl ?? 0);
}

/* ------------------------------- derivation ------------------------------ */

/** The sweetener lines whose sugars are ADDED sugars by identity:
 *  honey and granulated sugar, the library's two sweetener
 *  records. */
const SWEETENER_FOOD_IDS: ReadonlySet<string> = new Set(["usda-169640", "usda-334247"]);

/**
 * The drink's free sugars in grams, on the WHO 2015 definition:
 * sugars in juice-form and manufactured lines count; sugars
 * intrinsic to whole fruit/vegetables and milk sugars do not.
 * Computed on REPORTED sugar only — an unreported line
 * contributes nothing it cannot prove, the conservative direction
 * for a screen that can only close a leg.
 */
export function drinkFreeSugarG(drink: Drink, foods: readonly Food[] = REFERENCE_FOODS): number {
  let total = 0;
  for (const line of drink.lines) {
    const food = foodById(foods, drink, line.foodId);
    if (food.per100g.sugarG === undefined) continue;
    const group = food.classification?.group;
    const wholeProduce =
      (group === "fruits" || group === "vegetables") && (food.curation?.kind ?? "food") === "food";
    if (wholeProduce || group === "dairy") continue;
    total += (food.per100g.sugarG * line.grams) / 100;
  }
  return total;
}

/** Added sugars in kcal: the sweetener lines' sugar grams at
 *  4 kcal/g. */
function drinkAddedSugarKcal(drink: Drink, foods: readonly Food[]): number {
  let grams = 0;
  for (const line of drink.lines) {
    if (!SWEETENER_FOOD_IDS.has(line.foodId)) continue;
    const food = foodById(foods, drink, line.foodId);
    if (food.per100g.sugarG === undefined) continue;
    grams += (food.per100g.sugarG * line.grams) / 100;
  }
  return grams * 4;
}

/** Grams of whole-form fruit/vegetable lines (juice-form lines
 *  earn no fruit leg — see the module header). */
function drinkWholeProduceG(drink: Drink, foods: readonly Food[]): number {
  let total = 0;
  for (const line of drink.lines) {
    const food = foodById(foods, drink, line.foodId);
    const group = food.classification?.group;
    if (
      (group === "fruits" || group === "vegetables") &&
      (food.curation?.kind ?? "food") === "food"
    ) {
      total += line.grams;
    }
  }
  return total;
}

const LOSE_MAX_KCAL = 150;
const LOSE_PROTEIN_LEG_G = 5;
const LOSE_FIBRE_LEG_G = 3;
const VOLUME_MAX_KCAL_PER_G = 0.6;
const VOLUME_MIN_SERVING_G = 150;
const VOLUME_FREE_SUGAR_MAX_G = 5;
const GAIN_MIN_KCAL = 300;
const GAIN_PROTEIN_LEG_G = 10;
const GENERAL_FIBRE_LEG_G = 2;
const GENERAL_WHOLE_PRODUCE_LEG_G = 100;
const GENERAL_PROTEIN_LEG_G = 5;
const GENERAL_ADDED_SUGAR_MAX_SHARE = 0.25;

/**
 * The shelf derivation — the one implementation (see the module
 * header for the tests and their sources). Fibre is judged on the
 * computed panel, which carries fibre only when at least one line
 * reports it, summed over the lines that do: a floor, so a leg it
 * passes is honestly passed and a leg it fails may only be
 * under-measured, never over-claimed.
 */
export function deriveDrinkShelves(
  drink: Drink,
  foods: readonly Food[] = REFERENCE_FOODS,
): DrinkShelves {
  const { nutrients } = drinkNutrients(drink, foods);
  const servingG = drinkServingGrams(drink);
  const fibreG = nutrients.fibreG ?? null;
  const shelves: DrinkShelf[] = [];

  const volumeLeg =
    servingG > 0 &&
    nutrients.kcal / servingG <= VOLUME_MAX_KCAL_PER_G &&
    servingG >= VOLUME_MIN_SERVING_G &&
    drinkFreeSugarG(drink, foods) <= VOLUME_FREE_SUGAR_MAX_G;
  const lose =
    nutrients.kcal <= LOSE_MAX_KCAL &&
    (nutrients.proteinG >= LOSE_PROTEIN_LEG_G ||
      (fibreG !== null && fibreG >= LOSE_FIBRE_LEG_G) ||
      volumeLeg);
  if (lose) shelves.push("lose");

  const gain = nutrients.kcal >= GAIN_MIN_KCAL;
  if (gain) shelves.push("gain");

  if (!lose && !gain) {
    const leg =
      (fibreG !== null && fibreG >= GENERAL_FIBRE_LEG_G) ||
      drinkWholeProduceG(drink, foods) >= GENERAL_WHOLE_PRODUCE_LEG_G ||
      nutrients.proteinG >= GENERAL_PROTEIN_LEG_G;
    const sugarOk =
      nutrients.kcal > 0 &&
      drinkAddedSugarKcal(drink, foods) <= GENERAL_ADDED_SUGAR_MAX_SHARE * nutrients.kcal;
    if (leg && sugarOk) shelves.push("general_health");
  }

  return {
    shelves,
    gainLeg: gain ? (nutrients.proteinG >= GAIN_PROTEIN_LEG_G ? "protein" : "energy") : null,
  };
}

/** The shelves of a shipped drink, re-derived from its own values. */
export function drinkShelvesOf(drink: Drink, foods: readonly Food[] = REFERENCE_FOODS): DrinkShelf[] {
  return deriveDrinkShelves(drink, foods).shelves;
}

/**
 * Hunger-bridge eligibility for a drink, on the W7 bridge rule
 * (curation.ts `bridgeEligible`, drink form): a serving of
 * ≤ 150 kcal with a satiety leg (the lose legs above), and sugar
 * ≤ 5 g per serving where sugar is reported at all.
 */
export function drinkBridgeEligible(drink: Drink, foods: readonly Food[] = REFERENCE_FOODS): boolean {
  const { nutrients } = drinkNutrients(drink, foods);
  if (nutrients.kcal > LOSE_MAX_KCAL) return false;
  const servingG = drinkServingGrams(drink);
  const satiety =
    nutrients.proteinG >= LOSE_PROTEIN_LEG_G ||
    (nutrients.fibreG !== undefined && nutrients.fibreG >= LOSE_FIBRE_LEG_G) ||
    (servingG > 0 &&
      nutrients.kcal / servingG <= VOLUME_MAX_KCAL_PER_G &&
      servingG >= VOLUME_MIN_SERVING_G &&
      drinkFreeSugarG(drink, foods) <= VOLUME_FREE_SUGAR_MAX_G);
  if (!satiety) return false;
  if (nutrients.sugarG !== undefined && nutrients.sugarG > VOLUME_FREE_SUGAR_MAX_G) return false;
  return true;
}

/* -------------------------------- patterns ------------------------------- */

const ALL_PATTERNS: readonly PlanPattern[] = [
  "vegetarian",
  "eggetarian",
  "vegan",
  "ovo_vegetarian",
  "pescatarian",
  "non_vegetarian",
];

/**
 * The dietary patterns a drink suits, derived from its ingredient
 * lines via the plan composer's existing pattern rule — the dish
 * rule, unchanged: a drink suits a pattern exactly when EVERY
 * line's food does, and a line whose food Bloom has not classified
 * makes the drink suit nothing.
 */
export function drinkPatterns(
  drink: Drink,
  foods: readonly Food[] = REFERENCE_FOODS,
): PlanPattern[] {
  const lineFoods = drink.lines.map((line) => foodById(foods, drink, line.foodId));
  if (lineFoods.some((f) => !f.classification)) return [];
  return ALL_PATTERNS.filter((pattern) =>
    lineFoods.every((f) => patternAllowsClassification(pattern, f.classification!)),
  );
}

/* -------------------------------- caffeine ------------------------------- */

/**
 * The caffeinated records: the brewed and instant coffees and the
 * prepared tea in the shipped set. The decaffeinated records are
 * deliberately absent — a decaf coffee is an evening drink, and
 * the distinction is the record's own, not a guess. Caffeine here
 * is an identity fact (the plan times caffeinated drinks away
 * from the evening), never a dose claim: the library carries no
 * caffeine values, so none are stated.
 */
const CAFFEINE_FOOD_IDS: ReadonlySet<string> = new Set([
  "usda-174873", // tea, instant, unsweetened, prepared with water
  "usda-173230", // tea, instant, unsweetened, powder
  "usda-171881", // coffee, brewed, breakfast blend
  "usda-171890", // coffee, brewed
  "usda-174130", // coffee, instant, prepared
  "usda-171893", // coffee, instant, powder
  "usda-174126", // coffee, instant, half the caffeine
  "usda-171897", // coffee, instant, with chicory
]);

/** True when any line of the drink is a caffeinated record. */
export function drinkHasCaffeine(drink: Drink): boolean {
  return drink.lines.some((line) => CAFFEINE_FOOD_IDS.has(line.foodId));
}

/* ------------------------------ plan composition -------------------------- */

/* FNV-1a over the day + slot + drink id — the rotation hash the
   composer uses for foods (plan.ts), duplicated here as it is in
   dishBrowse.ts: picks are deterministic per day, so the app and
   the server engine compose the same day from the same inputs. */
function fnv1a(text: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

/** The shelf order a goal profile draws from: its own shelf
 *  first, then the honest neighbour. Lose draws only from lose —
 *  a heavier drink is never a loss drink by courtesy. */
/* Shelf preference per goal profile, scanned in order: the
   day's own shelf first, always. Gain and recomp end on the
   lose shelf as a last resort — a gain day whose remainder
   cannot afford any gain or general drink can still seat a
   two-kcal tea rather than no morning drink at all; the heavy
   drinks win whenever they fit. A lose day never leaves its own
   shelf: seating a gain drink on a loss day is the one move this
   layer must never make. */
const SHELF_PREFERENCE: Record<PlanGoalProfile, readonly DrinkShelf[]> = {
  lose: ["lose"],
  gain: ["gain", "general_health", "lose"],
  recomp: ["gain", "general_health", "lose"],
  maintain: ["general_health", "lose"],
};

export interface DrinkSlotInput {
  /** The day key the plan is composed for — the rotation seed. */
  day: string;
  goalProfile: PlanGoalProfile;
  /** The person's pattern, resolved (null = no pattern filter). */
  pattern: PlanPattern | null;
  /** The day's remaining kcal budget after every meal pass —
   *  the drinks layer spends from this and nothing else. */
  remainingKcal: number;
  /** The plan's own training signal: the snack placement is
   *  "before_training", so the day carries a post-activity slot. */
  trainingDay: boolean;
  /** The drink pool — the shipped library by default. */
  drinks?: readonly Drink[];
  foods?: readonly Food[];
}

const SLOT_ORDER: readonly DrinkMoment[] = ["morning", "post_activity", "evening", "hunger_bridge"];

const SLOT_REASON_KIND: Record<
  DrinkMoment,
  "drink-morning" | "drink-post-activity" | "drink-evening" | "drink-bridge"
> = {
  morning: "drink-morning",
  pre_activity: "drink-morning",
  mid_morning: "drink-bridge",
  post_activity: "drink-post-activity",
  evening: "drink-evening",
  hunger_bridge: "drink-bridge",
};

/**
 * Compose the day's drink slots. Pure and deterministic: the
 * same inputs compose the same slots on the app and on the
 * server engine. Slots are attempted in day order (morning,
 * post-activity, evening, hunger bridge); each seated drink
 * spends its kcal from the remaining budget, and a slot with no
 * drink that fits — by shelf, moment, pattern, caffeine (the
 * evening slot is caffeine-free) and budget — stays empty. No
 * drink is seated twice in a day. Juice-base drinks are never
 * seated (see the module header). The bridge slot additionally
 * requires bridge eligibility on the W7 rule.
 */
/** One attempted slot's outcome, for the plan-quality judge
 *  (method 21, W9): a slot is AFFORDABLE when the remainder at its
 *  turn covers the cheapest drink passing every non-budget filter
 *  (shelf, moment, pattern, caffeine, bridge eligibility) — an
 *  affordable slot left unseated is a quality miss; an
 *  unaffordable one is no miss at all. */
export interface DrinkAttempt {
  moment: DrinkMoment;
  affordable: boolean;
  seated: boolean;
}

export function composeDrinkSlots(input: DrinkSlotInput): {
  slots: DrinkSlot[];
  reasons: PlanReason[];
  attempts: DrinkAttempt[];
} {
  const drinks = input.drinks ?? [];
  const foods = input.foods ?? REFERENCE_FOODS;
  const shelvesWanted = SHELF_PREFERENCE[input.goalProfile];
  let remaining = input.remainingKcal;
  const used = new Set<string>();
  const slots: DrinkSlot[] = [];
  const reasons: PlanReason[] = [];
  const attempts: DrinkAttempt[] = [];

  for (const moment of SLOT_ORDER) {
    if (moment === "post_activity" && !input.trainingDay) continue;
    const fitting: { drink: Drink; nutrients: Nutrients; shelfRank: number }[] = [];
    for (const drink of drinks) {
      if (used.has(drink.id)) continue;
      if (drink.base === "juice") continue;
      if (!drink.moments.includes(moment)) continue;
      const { shelves } = deriveDrinkShelves(drink, foods);
      const shelfRank = shelvesWanted.findIndex((s) => shelves.includes(s));
      if (shelfRank < 0) continue;
      if (input.pattern !== null && !drinkPatterns(drink, foods).includes(input.pattern)) {
        continue;
      }
      if (moment === "evening" && drinkHasCaffeine(drink)) continue;
      if (moment === "hunger_bridge" && !drinkBridgeEligible(drink, foods)) continue;
      const { nutrients } = drinkNutrients(drink, foods);
      fitting.push({ drink, nutrients, shelfRank });
    }
    const affordable = fitting.some((c) => c.nutrients.kcal <= remaining);
    const candidates = fitting.filter((c) => c.nutrients.kcal <= remaining);
    candidates.sort(
      (a, b) =>
        a.shelfRank - b.shelfRank ||
        fnv1a(`${input.day}:${moment}:${a.drink.id}`) - fnv1a(`${input.day}:${moment}:${b.drink.id}`) ||
        a.drink.id.localeCompare(b.drink.id),
    );
    const pick = candidates[0];
    attempts.push({ moment, affordable, seated: pick !== undefined });
    if (!pick) continue;
    used.add(pick.drink.id);
    remaining -= pick.nutrients.kcal;
    slots.push({
      moment,
      drinkId: pick.drink.id,
      name: pick.drink.name,
      nutrients: pick.nutrients,
      provenance: drinkProvenance(pick.drink),
    });
    reasons.push({
      kind: SLOT_REASON_KIND[moment],
      name: pick.drink.name,
      kcal: Math.round(pick.nutrients.kcal),
      proteinG: Math.round(pick.nutrients.proteinG * 10) / 10,
    });
  }
  return { slots, reasons, attempts };
}
