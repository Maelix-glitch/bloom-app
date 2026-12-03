/**
 * Nutrition — the day-composition derivations (plan method 18,
 * M-270; Grand Phase W3, composition + meal timing).
 *
 * Method 17 and everything before it judged a composed day on its
 * energy and protein bands, its per-meal sanity and its protein
 * spread. The composition evidence pass (Grand Phase research,
 * 2026-11-28) named the qualities those terms cannot see — the
 * owner's own live day was the type specimen: three coconut-milk
 * curries and a raw-coconut top-up, protein met, the day fat-led
 * and style-flat. This module derives those qualities from the
 * plan's own data — dish recipes, food records, served panels —
 * never from dish names or guesses:
 *
 *  · the day's FAT SHARE of energy (fat at 9 kcal/g, the Atwater
 *    factor the source data itself uses) against the 30%-of-energy
 *    total-fat ceiling (WHO 2023 total-fat guideline; ICMR-NIN
 *    DGI 2024 states the same share). The companion saturated-fat
 *    ceiling (≤10%, WHO 2023) is deliberately NOT encoded: Bloom's
 *    food data carries no saturated-fat values for any food, and a
 *    ceiling judged on invented values would be a fabricated
 *    number. Saturated fat is policed by the two honest proxies
 *    below — the fat-source rule and the top-up rule (plan.ts).
 *  · the day's dominant FAT SOURCE per main meal: the fat-bearing
 *    line (≥ 20 g fat per 100 g) contributing the most fat to the
 *    dish, with the coconut foods (oil, meat, milk) read as ONE
 *    source — they are one fat in three forms. A day whose mains
 *    anchor on one source is how a day silently breaks its fat
 *    budget (composition evidence §2: budget, don't ban — one
 *    anchoring meal per source is the aim).
 *  · each main dish's COOKING STYLE, derived from its method text
 *    and the gravy derivation (./gravyStyle), for the style-spread
 *    rule: at most two dishes a day sharing one dominant style
 *    (sensory-specific satiety, Embling et al. 2021; ICMR-NIN G1
 *    variety). No trial tests the exact rule — it is a soft
 *    solver preference, priced like one, and relaxed on loss
 *    plans, where repetition is an adherence aid (Hagerman et
 *    al., Health Psychology 2025/26).
 *  · the day's FIBRE (floor 25 g — WHO 2023; ICMR-NIN 2024) and
 *    SODIUM (ceiling 2,000 mg — WHO; ICMR-NIN G11), summed over
 *    the panels that REPORT them: an absent field is never read
 *    as zero, so both totals are floors when any served item
 *    stays silent, and the cost terms below judge only what is
 *    proven (sodium over the ceiling on reported values alone is
 *    certain; fibre under its floor is priced on the reported
 *    floor, the direction a floor can honestly push).
 *  · a SALTY dish: a main dish whose reported sodium is at least
 *    600 mg a serving — a third of the day's ceiling in one plate.
 *    At most one a day (the ceiling is guideline; the one-a-day
 *    mechanism is practice convention, composition evidence §4).
 *  · the day's CEREAL SHARE of energy on Indian plans, against
 *    the ICMR-NIN My Plate cap of ~45% — the check that stops
 *    rice and roti quietly crowding out the protein and vegetable
 *    groups. Judged only when the plan's country is India; other
 *    plans are not held to an Indian plate.
 *  · the day's vegetable and fruit grams, the floorTotalsOf walk
 *    restated over served panels (ICMR-NIN My Plate: vegetables
 *    400 g + fruit 100 g) — the floors the layered composer chases
 *    per meal, priced here at day level so the dish guard's
 *    re-picks can chase them too.
 *  · the day's BASE SPREAD (method 22, M-289): the base family
 *    each main meal's plate sits on — the accompaniment beside a
 *    gravy anchor, else the anchor's own grain (./gravyStyle).
 *    A day whose based mains all sit on one family pays a soft
 *    term: before this term the engine could not see a base at
 *    all, and measured days sat on rice at two or three mains
 *    while the style ceiling watched only the cooking style.
 *
 * Everything here is a SOFT cost in the day guard's objective
 * (see plan.ts `dayCost`): each term is weighted below the band
 * terms, so composition shapes the choice among days that land
 * their bands and never outvotes landing them; a pool that cannot
 * satisfy a term leaves the day at its closest, and the plan's
 * reasons name the true figure (compositionReasons in plan.ts).
 */

import { dishBaseFamilyOf, dishIsGravyStyle } from "./gravyStyle";
import type { Dish } from "./dishes";
import type { DrinkAttempt } from "./drinks";
import type { PlanGoalProfile, PlanMeal, PlanSuggestion, PlanTimeline } from "./plan";
import type { NutritionTargets } from "./targets";
import type { Food, FoodGroup, Meal, Nutrients } from "./types";

/* ------------------------------- constants ------------------------------- */

/** Total fat's ceiling as a share of the day's energy (WHO 2023;
 *  ICMR-NIN DGI 2024). Fat's energy is counted at 9 kcal per gram. */
export const FAT_ENERGY_LIMIT = 0.3;
export const FAT_KCAL_PER_G = 9;

/** The day's fibre floor, grams (WHO 2023; ICMR-NIN 2024). */
export const FIBRE_FLOOR_G = 25;

/** The day's sodium ceiling, mg — the same figure planView's
 *  PLAN_SODIUM_CEILING_MG judges displayed plans against (WHO's
 *  under-5 g salt; ICMR-NIN G11): one ceiling, both surfaces. */
export const DAY_SODIUM_CEILING_MG = 2000;

/** A main dish at or above this reported sodium per serving is a
 *  salty dish — a third of the day's ceiling in one plate. */
export const SALTY_DISH_SODIUM_MG = 600;
export const SALTY_DISHES_PER_DAY = 1;

/** Cereals' cap as a share of the day's energy on Indian plans
 *  (ICMR-NIN My Plate for the Day, 2024). */
export const CEREAL_ENERGY_LIMIT = 0.45;

/** The vegetable and fruit floors, grams (ICMR-NIN My Plate) —
 *  the same figures plan.ts's FLOOR_VEGETABLES_G / FLOOR_FRUIT_G
 *  hold for the layered composer: one floor, both composers. */
export const DAY_VEGETABLES_FLOOR_G = 400;
export const DAY_FRUIT_FLOOR_G = 100;

/** Dishes sharing one dominant cooking style that a day aims to
 *  stay within; loss plans get one more (repetition aids a
 *  deficit's adherence — see the header). */
export const STYLE_PER_DAY = 2;
export const STYLE_PER_DAY_LOSS = 3;

/** The milk-and-curd floor, grams (ICMR-NIN My Plate) — the same
 *  figure plan.ts's FLOOR_MILK_CURD_G holds for the layered
 *  composer: one floor, both composers. */
export const DAY_MILK_CURD_FLOOR_G = 300;

/** The day's food-group span aim (ICMR-NIN: foods from at least
 *  8 groups a day) and its distinct-protein-sources aim — the
 *  figures plan.ts's AIM_FOOD_GROUPS / AIM_DISTINCT_PROTEIN_SOURCES
 *  hold: one aim, both surfaces. */
export const AIM_FOOD_GROUPS = 8;
export const AIM_PROTEIN_SOURCES = 3;

/* ------------------------------ derivations ------------------------------ */

/** The coconut foods, by reference id: one fat in three forms —
 *  the oil, the meat and the milk expressed from it. A day that
 *  anchors two mains on any of them anchors both on coconut.
 *  Exported for the top-up rule (plan.ts): coconut is the one
 *  predominantly-saturated fat in the energy top-up pool, and a
 *  calorie gap never buys it (method 18, C4). */
export const COCONUT_FOOD_IDS: ReadonlySet<string> = new Set([
  "usda-330458", // oil, coconut
  "usda-170169", // coconut meat, raw
  "usda-170172", // coconut milk, raw
]);

/** The clarified butter the library carries — named in copy as
 *  the kitchen names it. */
const GHEE_FOOD_ID = "usda-171314";

/** Milk/curd for the day floor: the dairy group's fluid and
 *  fermented foods. The protein-bearing dairy foods (Greek
 *  yogurt, cottage cheese, hard cheeses) are protein-layer
 *  foods; what remains in this set is milk and plain curd/yogurt
 *  — the foods the ICMR 300 ml floor is stated in. (Moved here
 *  from plan.ts at method 21 so the composition facts can tally
 *  the floor beside the others; plan.ts re-exports both names.) */
const isMilkOrCurd = (food: Food): boolean =>
  food.classification?.group === "dairy" && food.per100g.proteinG < 5;

/** The reference milk-and-curd foods, pinned by id (the
 *  COOKED_SOY_FORM_IDS pattern): the dairy group's milks and
 *  curd/yogurts. No nutrient threshold separates them honestly —
 *  Greek yogurt (hung curd) carries 10.3 g of protein per 100 g,
 *  more than cottage cheese, yet it IS curd; the cheeses and
 *  cottage cheese are protein foods. A census test pins this set
 *  against the reference data so a data refresh cannot drift it. */
export const MILK_CURD_FOOD_IDS: ReadonlySet<string> = new Set([
  "usda-322559", // Milk, nonfat, fluid
  "usda-322892", // Milk, whole, 3.25% milkfat
  "usda-2259793", // Yogurt, plain, whole milk
  "usda-330137", // Yogurt, Greek, plain, nonfat (hung curd)
  /* PF-1 (2026-11-19): the lowfat Greek yogurt is the same curd at a
     lower fat level — it joins its nonfat sibling; the skimmed milk
     powder is milk in dry form (36 g of protein per 100 g, so the
     protein heuristic alone would miss it) — it is milk, and a
     serving made from it tallies as milk. */
  "usda-170903", // Yogurt, Greek, plain, lowfat (hung curd)
  "usda-172195", // Milk, dry, nonfat (skimmed milk powder)
  /* W7 (M-273, 2026-11-29): the wave's milks and curd/yogurts, judged
     the same way — the fluid milks and plain yogurts join the set;
     the whole-milk Greek yogurt is the same hung curd as its pinned
     siblings. The wave's cheeses stay out, as all cheeses do. */
  "usda-2259792", // Buttermilk, low fat
  "usda-2647437", // Yogurt, plain, nonfat
  "usda-322228", // Milk, lowfat, fluid, 1% milkfat
  "usda-321359", // Milk, reduced fat, fluid, 2% milkfat
  "usda-2259794", // Yogurt, Greek, plain, whole milk (hung curd)
]);

/** Whether a SERVED portion counts toward the day's milk-and-curd
 *  floor tally (P12 fix). Composition keeps using isMilkOrCurd —
 *  Greek yogurt is a protein-layer food when the composer places
 *  it — but the TALLY measures what the person actually ate, and a
 *  bowl of curd is curd however it was composed: before this fix a
 *  day serving the Enriched Fruit and Curd Bowl (125 g of Greek
 *  yogurt a serving) tallied 0 g and the note said so, falsely.
 *  Own foods keep the protein heuristic — there are no ids to pin. */
export const countsTowardMilkCurdFloor = (food: Food): boolean =>
  MILK_CURD_FOOD_IDS.has(food.id) || isMilkOrCurd(food);

/** A recipe line is a fat source only when the food itself is
 *  fat-bearing: below this density the line's fat is the protein's
 *  own, not a cooking fat the dish is anchored on. */
const FAT_SOURCE_MIN_FAT_G_PER_100G = 20;

export interface FatSource {
  /** The source's identity: "coconut" for the coconut class, the
   *  food's own id otherwise (mustard oil is not groundnut oil). */
  key: string;
  /** The name the plan's reasons may speak, or null when the
   *  source has no honest short name (copy then speaks of "one
   *  fat source" without naming it). */
  name: string | null;
}

/**
 * A main dish's dominant fat source: among its fat-bearing lines,
 * the one contributing the most fat per serving. Null when no line
 * is fat-bearing — a lean dish anchors on no source. Derived from
 * the recipe's own lines and the foods' own fat values, never
 * from the dish's name.
 */
export function dishFatSourceOf(
  dish: Dish,
  byFoodId: ReadonlyMap<string, Food>,
): FatSource | null {
  let best: { source: FatSource; fatG: number } | null = null;
  for (const line of dish.lines) {
    const food = byFoodId.get(line.foodId);
    if (!food || food.per100g.fatG < FAT_SOURCE_MIN_FAT_G_PER_100G) continue;
    const fatG = (food.per100g.fatG * line.grams) / 100 / dish.servings;
    if (fatG <= 0) continue;
    const source: FatSource = COCONUT_FOOD_IDS.has(food.id)
      ? { key: "coconut", name: "Coconut" }
      : food.id === GHEE_FOOD_ID
        ? { key: food.id, name: "Ghee" }
        : { key: food.id, name: null };
    if (!best || fatG > best.fatG) best = { source, fatG };
  }
  return best?.source ?? null;
}

export type CookingStyle =
  | "gravy"
  | "grilled"
  | "fried"
  | "steamed"
  | "roasted"
  | "simmered"
  | "other";

const STYLE_GRILL = /\bgrill|\btandoor|\bskewer|barbecue|barbeque/;
const STYLE_FRY = /\bfry|fried|frying|deep[- ]fry|shallow[- ]fry/;
const STYLE_STEAM = /\bsteam/;
const STYLE_ROAST = /\broast|\bbake|baked|baking|\boven\b/;
const STYLE_SIMMER = /\bsimmer|\bboil/;

/**
 * A dish's dominant cooking style, from its method text — the
 * method is the dish (the dishTags precedent). Gravy-style is the
 * recipe derivation's own answer (./gravyStyle); the dry finishes
 * are read from the method's verbs in the order a cook would name
 * them. A method that speaks of none of these is "other" — the
 * spread rule counts it like any style but the reasons never name
 * it (there is no honest word for a style not derived).
 */
export function dishCookingStyleOf(dish: Dish): CookingStyle {
  if (dishIsGravyStyle(dish)) return "gravy";
  const text = dish.method.map((s) => s.toLowerCase()).join(" ");
  if (STYLE_GRILL.test(text)) return "grilled";
  if (STYLE_FRY.test(text)) return "fried";
  if (STYLE_STEAM.test(text)) return "steamed";
  if (STYLE_ROAST.test(text)) return "roasted";
  if (STYLE_SIMMER.test(text)) return "simmered";
  return "other";
}

/* The composition judge asks for a dish's fat source and style on
   every candidate simulation — the derivations walk the dish's
   lines and method each time. Both are pure in the dish (library
   dishes are immutable values), so they are derived once per dish
   object and cached. */
const derivationCache = new WeakMap<
  Dish,
  { source: FatSource | null; style: CookingStyle }
>();

function dishDerivations(
  dish: Dish,
  byFoodId: ReadonlyMap<string, Food>,
): { source: FatSource | null; style: CookingStyle } {
  const cached = derivationCache.get(dish);
  if (cached) return cached;
  const derived = {
    source: dishFatSourceOf(dish, byFoodId),
    style: dishCookingStyleOf(dish),
  };
  derivationCache.set(dish, derived);
  return derived;
}

/* --------------------------------- facts --------------------------------- */

/** One measured slice of a day (a dish at a scale, a food portion,
 *  a meal, the whole day — the same shape at every level, so a
 *  swap can be judged as rest + candidate). Absence is preserved
 *  per optional field exactly as sumNutrients preserves it: fibre
 *  and sodium carry a `reported` flag, and a total over reporters
 *  only is a floor, never the whole. */
export interface CompositionFacts {
  kcal: number;
  fatG: number;
  fibreG: number;
  fibreReported: boolean;
  sodiumMg: number;
  sodiumReported: boolean;
  /** Energy from cereals/grains-group foods, kcal. */
  cerealKcal: number;
  vegG: number;
  fruitG: number;
  /** Milk-and-curd grams (the ICMR 300 g floor's tally — the
   *  countsTowardMilkCurdFloor rule, method 21). */
  milkCurdG: number;
  /** The distinct food groups served (suggestion groups + dish
   *  line groups) — the coverage judge's span (method 21). */
  groups: Set<FoodGroup>;
  /** Main-meal anchors per fat source key. */
  fatSourceCounts: Map<string, number>;
  fatSourceNames: Map<string, string | null>;
  /** Main-dish anchors per cooking style. */
  styleCounts: Map<string, number>;
  /** Main meals per base family (method 22, M-289): the base a
   *  main meal's plate sits on — the accompaniment served beside
   *  a gravy anchor when one is served, else the anchor's own
   *  grain (./gravyStyle dishBaseFamilyOf). A main meal with
   *  neither (a dry plate, a salad) counts nothing: absence is
   *  not a base. Food-composed meals carry no dish base and
   *  count nothing either — the layered composer's grain layer
   *  is priced by the cereal-share term, not here. */
  baseCounts: Map<string, number>;
  /** Main dishes over the salty line. */
  saltyDishes: number;
}

export function emptyCompositionFacts(): CompositionFacts {
  return {
    kcal: 0,
    fatG: 0,
    fibreG: 0,
    fibreReported: false,
    sodiumMg: 0,
    sodiumReported: false,
    cerealKcal: 0,
    vegG: 0,
    fruitG: 0,
    milkCurdG: 0,
    groups: new Set(),
    fatSourceCounts: new Map(),
    fatSourceNames: new Map(),
    styleCounts: new Map(),
    baseCounts: new Map(),
    saltyDishes: 0,
  };
}

function addPanel(facts: CompositionFacts, n: Nutrients): void {
  facts.kcal += n.kcal;
  facts.fatG += n.fatG;
  if (n.fibreG !== undefined) {
    facts.fibreG += n.fibreG;
    facts.fibreReported = true;
  }
  if (n.sodiumMg !== undefined) {
    facts.sodiumMg += n.sodiumMg;
    facts.sodiumReported = true;
  }
}

function addLineGroups(
  facts: CompositionFacts,
  food: Food,
  grams: number,
  kcal: number,
): void {
  const group = food.classification?.group;
  if (group !== undefined) facts.groups.add(group);
  if (group === "vegetables") facts.vegG += grams;
  else if (group === "fruits") facts.fruitG += grams;
  else if (group === "cereals_grains") facts.cerealKcal += kcal;
  if (countsTowardMilkCurdFloor(food)) facts.milkCurdG += grams;
}

/** A plain food portion's facts (a suggestion): its panel, and its
 *  group grams. A portion anchors no fat source and carries no
 *  cooking style — those are dish facts. */
export function foodCompositionFacts(food: Food, nutrients: Nutrients, grams: number): CompositionFacts {
  const facts = emptyCompositionFacts();
  addPanel(facts, nutrients);
  addLineGroups(facts, food, grams, nutrients.kcal);
  return facts;
}

/** A dish's facts at a scale: `servedPanel` is the dish's nutrient
 *  panel AT `servings` (a PlanDish's stored panel, or a candidate's
 *  scaled panel); its lines' group grams and cereal energy ride
 *  beside it; and — for a main meal's anchor — its fat source,
 *  cooking style and saltiness join the day's counts. `anchor` is
 *  true only for the dish that IS the meal: a base beside it
 *  (steamed rice) contributes its panel and its cereal energy but
 *  anchors nothing and has no style of its own in the count. */
export function dishCompositionFacts(
  dish: Dish,
  servedPanel: Nutrients,
  servings: number,
  byFoodId: ReadonlyMap<string, Food>,
  anchor: boolean,
): CompositionFacts {
  const facts = emptyCompositionFacts();
  addPanel(facts, servedPanel);
  for (const line of dish.lines) {
    const food = byFoodId.get(line.foodId);
    if (!food) continue;
    const grams = (line.grams / dish.servings) * servings;
    addLineGroups(facts, food, grams, (food.per100g.kcal * grams) / 100);
  }
  if (anchor) {
    const derived = dishDerivations(dish, byFoodId);
    if (derived.source) {
      facts.fatSourceCounts.set(derived.source.key, 1);
      facts.fatSourceNames.set(derived.source.key, derived.source.name);
    }
    facts.styleCounts.set(derived.style, 1);
    const sodiumPerServing =
      servedPanel.sodiumMg !== undefined && servings > 0
        ? servedPanel.sodiumMg / servings
        : undefined;
    if (sodiumPerServing !== undefined && sodiumPerServing >= SALTY_DISH_SODIUM_MG) {
      facts.saltyDishes = 1;
    }
  }
  return facts;
}

/** Sum two fact sets (counts merge; a name learned on either side
 *  is kept). */
export function addCompositionFacts(into: CompositionFacts, from: CompositionFacts): void {
  into.kcal += from.kcal;
  into.fatG += from.fatG;
  into.fibreG += from.fibreG;
  into.fibreReported = into.fibreReported || from.fibreReported;
  into.sodiumMg += from.sodiumMg;
  into.sodiumReported = into.sodiumReported || from.sodiumReported;
  into.cerealKcal += from.cerealKcal;
  into.vegG += from.vegG;
  into.fruitG += from.fruitG;
  into.milkCurdG += from.milkCurdG;
  for (const group of from.groups) into.groups.add(group);
  for (const [key, count] of from.fatSourceCounts) {
    into.fatSourceCounts.set(key, (into.fatSourceCounts.get(key) ?? 0) + count);
  }
  for (const [key, name] of from.fatSourceNames) {
    if (!into.fatSourceNames.has(key)) into.fatSourceNames.set(key, name);
  }
  for (const [key, count] of from.styleCounts) {
    into.styleCounts.set(key, (into.styleCounts.get(key) ?? 0) + count);
  }
  for (const [key, count] of from.baseCounts) {
    into.baseCounts.set(key, (into.baseCounts.get(key) ?? 0) + count);
  }
  into.saltyDishes += from.saltyDishes;
}

/** Subtract one fact set from another (the rest-of-day judgement
 *  in a swap: counts never go below zero). */
export function subtractCompositionFacts(
  into: CompositionFacts,
  from: CompositionFacts,
): void {
  into.kcal -= from.kcal;
  into.fatG -= from.fatG;
  into.fibreG -= from.fibreG;
  into.sodiumMg -= from.sodiumMg;
  into.cerealKcal -= from.cerealKcal;
  into.vegG -= from.vegG;
  into.fruitG -= from.fruitG;
  into.milkCurdG -= from.milkCurdG;
  /* `groups` is a set: it cannot be subtracted honestly (the rest
     of the day may serve the same group), so a subtraction leaves
     it — the swap judgements that subtract price compositionCost,
     which never reads the span. */
  for (const [key, count] of from.fatSourceCounts) {
    const next = (into.fatSourceCounts.get(key) ?? 0) - count;
    if (next > 0) into.fatSourceCounts.set(key, next);
    else into.fatSourceCounts.delete(key);
  }
  for (const [key, count] of from.styleCounts) {
    const next = (into.styleCounts.get(key) ?? 0) - count;
    if (next > 0) into.styleCounts.set(key, next);
    else into.styleCounts.delete(key);
  }
  for (const [key, count] of from.baseCounts) {
    const next = (into.baseCounts.get(key) ?? 0) - count;
    if (next > 0) into.baseCounts.set(key, next);
    else into.baseCounts.delete(key);
  }
  into.saltyDishes -= from.saltyDishes;
}

export function cloneCompositionFacts(facts: CompositionFacts): CompositionFacts {
  const out = emptyCompositionFacts();
  addCompositionFacts(out, facts);
  out.fibreReported = facts.fibreReported;
  out.sodiumReported = facts.sodiumReported;
  return out;
}

/** A whole meal's facts: its dishes (the first is the anchor; a
 *  base beside it is not) plus its suggestions. A PlanDish's stored
 *  panel is its served panel, so the facts read the plan as it
 *  stands — the same numbers the plan's checks judge. */
export function mealCompositionFacts(
  meal: PlanMeal,
  byFoodId: ReadonlyMap<string, Food>,
  dishById: ReadonlyMap<string, Dish>,
): CompositionFacts {
  const facts = emptyCompositionFacts();
  meal.dishes.forEach((planDish, i) => {
    const dish = dishById.get(planDish.dishId);
    if (!dish) return;
    /* The fat-source, style and saltiness counts are MAIN-meal
       facts (the rules they serve are stated over mains); a snack
       dish contributes its panel and its groups, never a count. */
    const anchor = i === 0 && meal.meal !== "snack";
    addCompositionFacts(
      facts,
      dishCompositionFacts(dish, planDish.nutrients, planDish.servings, byFoodId, anchor),
    );
  });
  for (const s of meal.suggestions) {
    const food = byFoodId.get(s.foodId);
    if (!food) continue;
    addCompositionFacts(facts, foodCompositionFacts(food, s.nutrients, s.grams));
  }
  /* Method 22 (M-289): the meal's base — a main meal only, and
     only when the plate sits on one. The accompaniment served
     beside the anchor IS the plate's base when one is served
     (the anchor is gravy-style, which by the derivation carries
     no grain of its own); otherwise the anchor's own grain is
     the base. Read once per meal, from the dishes as placed. */
  if (meal.meal !== "snack" && meal.dishes.length > 0) {
    const anchorDish = dishById.get(meal.dishes[0]!.dishId);
    const basePlanDish = meal.dishes.find((d) => d.role === "base");
    const baseDish = basePlanDish ? dishById.get(basePlanDish.dishId) : undefined;
    const family =
      (baseDish ? dishBaseFamilyOf(baseDish) : null) ??
      (anchorDish ? dishBaseFamilyOf(anchorDish) : null);
    if (family) facts.baseCounts.set(family, 1);
  }
  return facts;
}

/** The whole day's facts, over every meal as served. */
export function dayCompositionFacts(
  meals: readonly PlanMeal[],
  byFoodId: ReadonlyMap<string, Food>,
  dishById: ReadonlyMap<string, Dish>,
): CompositionFacts {
  const facts = emptyCompositionFacts();
  for (const meal of meals) {
    addCompositionFacts(facts, mealCompositionFacts(meal, byFoodId, dishById));
  }
  return facts;
}

/* ---------------------------------- cost ---------------------------------- */

export interface CompositionJudge {
  /** The plan's country is India — the cereal-share term applies
   *  (the My Plate cap is an Indian plate's rule). */
  india: boolean;
  /** A loss plan: the style ceiling relaxes by one (see header). */
  loss: boolean;
}

/** One term's ceiling: no single composition quality may outweigh
 *  the band terms it rides beside (the protein-spread precedent:
 *  a shaping weight, never a veto). */
const TERM_CAP = 0.5;

/**
 * The composition cost of a measured day: how far its qualities
 * sit outside the evidence lines, each priced relative to the
 * line it crossed and capped. Zero exactly when every measured
 * quality is inside its line. Judged on SERVED totals (the facts'
 * own kcal), not on the day's guide — the qualities are properties
 * of the food, not of the target.
 */
export function compositionCost(
  facts: CompositionFacts,
  judge: CompositionJudge,
): number {
  let cost = 0;
  if (facts.kcal > 0) {
    const fatShare = (facts.fatG * FAT_KCAL_PER_G) / facts.kcal;
    if (fatShare > FAT_ENERGY_LIMIT) {
      cost += Math.min(TERM_CAP, 0.5 * ((fatShare - FAT_ENERGY_LIMIT) / FAT_ENERGY_LIMIT));
    }
    if (judge.india) {
      const cerealShare = facts.cerealKcal / facts.kcal;
      if (cerealShare > CEREAL_ENERGY_LIMIT) {
        cost += Math.min(TERM_CAP, 0.4 * ((cerealShare - CEREAL_ENERGY_LIMIT) / CEREAL_ENERGY_LIMIT));
      }
    }
  }
  for (const count of facts.fatSourceCounts.values()) {
    if (count > 1) cost += Math.min(TERM_CAP, 0.25 * (count - 1));
  }
  const styleCeiling = judge.loss ? STYLE_PER_DAY_LOSS : STYLE_PER_DAY;
  for (const count of facts.styleCounts.values()) {
    if (count > styleCeiling) cost += Math.min(TERM_CAP, 0.25 * (count - styleCeiling));
  }
  /* Method 22 (M-289): the base spread — a day whose based main
     meals (two or more) all sit on ONE base family pays the
     fat-source repeat's price. A soft term like every other
     here: a pool that honestly offers no second base pays it
     and the day still composes, named by its reason. A day with
     fewer than two based mains has nothing to spread. */
  const basedMains = [...facts.baseCounts.values()].reduce((a, b) => a + b, 0);
  if (basedMains >= 2 && facts.baseCounts.size < 2) {
    cost += Math.min(TERM_CAP, 0.25);
  }
  if (facts.saltyDishes > SALTY_DISHES_PER_DAY) {
    cost += Math.min(TERM_CAP, 0.2 * (facts.saltyDishes - SALTY_DISHES_PER_DAY));
  }
  if (facts.sodiumReported && facts.sodiumMg > DAY_SODIUM_CEILING_MG) {
    cost += Math.min(
      TERM_CAP,
      0.4 * ((facts.sodiumMg - DAY_SODIUM_CEILING_MG) / DAY_SODIUM_CEILING_MG),
    );
  }
  if (facts.fibreReported && facts.fibreG < FIBRE_FLOOR_G) {
    cost += Math.min(TERM_CAP, 0.3 * ((FIBRE_FLOOR_G - facts.fibreG) / FIBRE_FLOOR_G));
  }
  if (facts.vegG < DAY_VEGETABLES_FLOOR_G) {
    cost += Math.min(TERM_CAP, 0.4 * ((DAY_VEGETABLES_FLOOR_G - facts.vegG) / DAY_VEGETABLES_FLOOR_G));
  }
  if (facts.fruitG < DAY_FRUIT_FLOOR_G) {
    cost += Math.min(TERM_CAP, 0.3 * ((DAY_FRUIT_FLOOR_G - facts.fruitG) / DAY_FRUIT_FLOOR_G));
  }
  return cost;
}

/* ------------------------- the quality judge ------------------------------ */
/* Method 21 (W9, M-275): planQualityOf — the ONE judge of a composed
   day, extending this module's facts. Eleven dimensions, each
   scored 0–100 against the evidence lines the spec names; the
   headline is their weighted mean over the dimensions that could
   be scored. ABSENCE IS NEVER FAILURE: a dimension whose inputs
   are not there (unreported fibre/sodium, no drink attempts, no
   prior days, a relative timeline) is UNSCORED — it leaves the
   denominator rather than failing the day. Hard lines (pattern,
   allergens, safety, the raw-basis ban, the split invariant) are
   gates elsewhere in the composer, never scores here.
   `planQualityCost` re-expresses the same measurement as the
   guard's scalar (plan.ts dayCost = dayBandCost + planQualityCost),
   so the composer's acceptance and the stored verdict can never
   drift into two systems. The finished plan stores
   { score, dimensions, unmet } computed once at compose time. */

export type PlanQualityDimension =
  | "energy"
  | "proteinDay"
  | "proteinPerMeal"
  | "proteinSpread"
  | "variety"
  | "coverage"
  | "fatCereal"
  | "sodiumFibre"
  | "timing"
  | "drinks"
  | "window";

export const PLAN_QUALITY_DIMENSIONS: readonly PlanQualityDimension[] = [
  "energy",
  "proteinDay",
  "proteinPerMeal",
  "proteinSpread",
  "variety",
  "coverage",
  "fatCereal",
  "sodiumFibre",
  "timing",
  "drinks",
  "window",
];

/** The headline weights (spec §1.1): the bands carry the day, so
 *  energy and protein weigh most; the window weighs like a
 *  first-class quality because repetition is what the person
 *  feels across days. */
export const PLAN_QUALITY_WEIGHTS: Record<PlanQualityDimension, number> = {
  energy: 3,
  proteinDay: 3,
  proteinPerMeal: 2,
  proteinSpread: 1,
  variety: 2,
  coverage: 2,
  fatCereal: 1,
  sodiumFibre: 1,
  timing: 1,
  drinks: 1,
  window: 2,
};

/** One unmet line, as data: the dimension, the measured figure
 *  and the line it missed. `name` carries the subject where the
 *  miss has one (a style, a fat source, a repeated anchor);
 *  `meal` the slot where the miss sits in one meal. */
export interface PlanQualityUnmet {
  dimension: PlanQualityDimension;
  measured: number;
  line: number;
  name?: string;
  meal?: Meal;
}

export interface PlanQuality {
  /** Weighted mean over the scored dimensions, 0–100. */
  score: number;
  /** The guard's scalar form of the same measurement. */
  cost: number;
  dimensions: Record<PlanQualityDimension, number | null>;
  unmet: PlanQualityUnmet[];
}

/** What a stored plan carries: the judge's verdict without the
 *  guard's scalar (recomputed wherever the guard runs). */
export type PlanQualityRecord = Omit<PlanQuality, "cost">;

export interface PlanQualityContext {
  byFoodId: ReadonlyMap<string, Food>;
  dishById: ReadonlyMap<string, Dish>;
  judge: CompositionJudge;
  /** The day's goal, for the loss-day asymmetries (energy overage
   *  priced harder; the pre-sleep fork). */
  goalProfile: PlanGoalProfile;
  /** The per-meal protein aim the gated engine set for this day,
   *  consumed exactly as composed (the M-82 basis is the
   *  engine's; the judge never recomputes it). */
  perMealProteinAimG: number;
  /** The day's timeline, when composed — the last-meal line is
   *  judged on its own output, and only when it carries times. */
  timeline?: PlanTimeline | null;
  /** The drinks pass's attempts, when it ran. */
  drinkAttempts?: readonly DrinkAttempt[] | null;
  /** Up to two most recent prior days' meals, newest first —
   *  the window dimension's whole input. */
  window?: readonly (readonly PlanMeal[])[] | null;
}

const round1 = (v: number): number => Math.round(v * 10) / 10;
const clampScore = (v: number): number => Math.min(100, Math.max(0, v));

function mealProteinOf(meal: PlanMeal): number {
  return (
    meal.dishes.reduce((a, d) => a + d.nutrients.proteinG, 0) +
    meal.suggestions.reduce((a, s) => a + s.nutrients.proteinG, 0)
  );
}



/** Protein sources, counted exactly as compositionReasons counts
 *  them: protein-layer foods by id, other items carrying real
 *  protein (≥ 5 g), dishes carrying real protein by dish id. */
function proteinSourcesOf(
  meals: readonly PlanMeal[],
): Set<string> {
  const sources = new Set<string>();
  for (const meal of meals) {
    for (const s of meal.suggestions) {
      if (s.layer === "protein") sources.add(s.foodId);
      else if (s.nutrients.proteinG >= 5) sources.add(s.foodId);
    }
    for (const d of meal.dishes) {
      if (d.nutrients.proteinG >= 5) sources.add(`dish:${d.dishId}`);
    }
  }
  return sources;
}

/* ------------------------- window anchor facts ---------------------------- */

const PROTEIN_KIND_NAMES: Record<string, string> = {
  eggs: "Eggs",
  dairy: "Dairy",
  pulses_legumes: "Pulses",
  fish: "Fish",
  flesh: "Meat",
  nuts_seeds: "Nuts and seeds",
  cereals_grains: "Cereals",
  vegetables: "Vegetables",
  fruits: "Fruit",
  fats_oils: "Fats and oils",
  other: "Other",
  unclassified: "Unclassified",
};

function proteinKindKeyOf(food: Food): string {
  const cls = food.classification;
  if (!cls) return "unclassified";
  if (cls.isFish) return "fish";
  if (cls.isFlesh) return "flesh";
  return cls.group;
}

interface MealAnchor {
  id: string;
  name: string;
  kind: string;
}

/** A main meal's anchor: its dish (the first seat), or — on a
 *  food-composed meal — the protein-layer food carrying the most
 *  protein. The kind is the anchor's dominant protein line's
 *  classification, derived the same way for both paths. */
function mealAnchorOf(
  meal: PlanMeal,
  byFoodId: ReadonlyMap<string, Food>,
  dishById: ReadonlyMap<string, Dish>,
): MealAnchor | null {
  const firstDish = meal.dishes[0];
  if (firstDish) {
    const dish = dishById.get(firstDish.dishId);
    let kind = "unclassified";
    if (dish) {
      let bestProtein = 0;
      for (const line of dish.lines) {
        const food = byFoodId.get(line.foodId);
        if (!food) continue;
        const protein = (food.per100g.proteinG * line.grams) / 100 / dish.servings;
        if (protein > bestProtein) {
          bestProtein = protein;
          kind = proteinKindKeyOf(food);
        }
      }
    }
    return { id: firstDish.dishId, name: dish?.name.en ?? firstDish.dishId, kind };
  }
  let best: PlanSuggestion | null = null;
  for (const s of meal.suggestions) {
    if (s.layer === "protein" && (best === null || s.nutrients.proteinG > best.nutrients.proteinG)) {
      best = s;
    }
  }
  if (!best) return null;
  const food = byFoodId.get(best.foodId);
  return {
    id: best.foodId,
    name: food?.name ?? best.foodId,
    kind: food ? proteinKindKeyOf(food) : "unclassified",
  };
}

interface DayAnchorFacts {
  /** Anchor id → display name, over the day's main meals. */
  anchors: Map<string, string>;
  /** The protein kind anchoring the day: a kind on at least two
   *  mains (or the only main's kind). Null when no kind anchors. */
  anchorKind: string | null;
  /** The day's modal cooking style ("other" excluded — it has
   *  no honest name and the spread rule never names it). */
  modalStyle: string | null;
}

function dayAnchorFacts(
  meals: readonly PlanMeal[],
  facts: CompositionFacts,
  byFoodId: ReadonlyMap<string, Food>,
  dishById: ReadonlyMap<string, Dish>,
): DayAnchorFacts {
  const anchors = new Map<string, string>();
  const kindCounts = new Map<string, number>();
  let mains = 0;
  for (const meal of meals) {
    if (meal.meal === "snack") continue;
    mains += 1;
    const anchor = mealAnchorOf(meal, byFoodId, dishById);
    if (!anchor) continue;
    anchors.set(anchor.id, anchor.name);
    kindCounts.set(anchor.kind, (kindCounts.get(anchor.kind) ?? 0) + 1);
  }
  let anchorKind: string | null = null;
  let anchorKindCount = 0;
  for (const [kind, count] of kindCounts) {
    if ((count >= 2 || (mains === 1 && count === 1)) && count > anchorKindCount) {
      anchorKind = kind;
      anchorKindCount = count;
    }
  }
  let modalStyle: string | null = null;
  let modalCount = 0;
  for (const [style, count] of facts.styleCounts) {
    if (style !== "other" && count > modalCount) {
      modalStyle = style;
      modalCount = count;
    }
  }
  return { anchors, anchorKind, modalStyle };
}

/* ------------------------------ the judge --------------------------------- */

export function planQualityOf(
  meals: readonly PlanMeal[],
  targets: NutritionTargets,
  ctx: PlanQualityContext,
): PlanQuality {
  const facts = dayCompositionFacts(meals, ctx.byFoodId, ctx.dishById);
  const dimensions: Record<PlanQualityDimension, number | null> = {
    energy: null,
    proteinDay: null,
    proteinPerMeal: null,
    proteinSpread: null,
    variety: null,
    coverage: null,
    fatCereal: null,
    sodiumFibre: null,
    timing: null,
    drinks: null,
    window: null,
  };
  const unmet: PlanQualityUnmet[] = [];
  const mains = meals.filter((m) => m.meal !== "snack");
  const dayProtein = meals.reduce((a, m) => a + mealProteinOf(m), 0);

  /* ① Energy (×3): full marks inside the ±3% reconciliation aim,
     zero at ±10%. (The cost form at the foot prices a loss day's
     overage at 1.25× its underage, per the spec's asymmetry.) */
  {
    const dev = Math.abs(facts.kcal - targets.kcal) / targets.kcal;
    dimensions.energy =
      dev <= 0.03 ? 100 : dev >= 0.1 ? 0 : 100 * ((0.1 - dev) / (0.1 - 0.03));
    if (dimensions.energy < 100) {
      unmet.push({ dimension: "energy", measured: Math.round(facts.kcal), line: targets.kcal });
    }
  }

  /* ② Protein, day (×3): full inside the 95–110% band, zero at
     ≤80% or ≥130% of the guide. */
  {
    const share = dayProtein / targets.proteinG;
    dimensions.proteinDay =
      share >= 0.95 && share <= 1.1
        ? 100
        : share < 0.95
          ? clampScore(100 * ((share - 0.8) / (0.95 - 0.8)))
          : clampScore(100 * ((1.3 - share) / (1.3 - 1.1)));
    if (dimensions.proteinDay < 100) {
      unmet.push({
        dimension: "proteinDay",
        measured: round1(dayProtein),
        line: targets.proteinG,
      });
    }
  }

  /* ③ Protein per meal (×2): the share of main meals reaching
     the engine's per-meal aim. */
  if (mains.length > 0) {
    let met = 0;
    for (const meal of mains) {
      const protein = mealProteinOf(meal);
      if (protein >= ctx.perMealProteinAimG) met += 1;
      else {
        unmet.push({
          dimension: "proteinPerMeal",
          measured: round1(protein),
          line: ctx.perMealProteinAimG,
          meal: meal.meal,
        });
      }
    }
    dimensions.proteinPerMeal = (met / mains.length) * 100;
  }

  /* ④ Protein spread (×1): each main carrying 20–45% of the
     guide. The stated range contains the day's own even split by
     construction (M-268 splits protein evenly), so the range
     widens just enough to hold it for two-meal and one-meal
     days — for the standard three-main day it is the spec's
     range verbatim. Dish and food meals are judged alike (the
     pre-21 spread cost silently zeroed food-composed meals). */
  if (mains.length > 0) {
    const low = Math.min(0.2, 0.9 / mains.length);
    const high = Math.max(0.45, 1.1 / mains.length);
    let inside = 0;
    for (const meal of mains) {
      const share = mealProteinOf(meal) / targets.proteinG;
      if (share >= low && share <= high) inside += 1;
      else {
        unmet.push({
          dimension: "proteinSpread",
          measured: Math.round(share * 100),
          line: share < low ? Math.round(low * 100) : Math.round(high * 100),
          meal: meal.meal,
        });
      }
    }
    dimensions.proteinSpread = (inside / mains.length) * 100;
  }

  /* ⑤ Variety (×2): style ceiling, one anchor per fat source,
     at least three distinct protein sources, and (method 22,
     M-289) a spread of bases across the day's main meals — the
     mean of the four legs. The base leg is full marks whenever
     the day has fewer than two based mains (nothing to spread)
     or its based mains span two or more base families; a day
     sitting on one base throughout scores the style leg's
     one-step price and names the base. */
  {
    const styleCeiling = ctx.judge.loss ? STYLE_PER_DAY_LOSS : STYLE_PER_DAY;
    let styleScore = 100;
    for (const [style, count] of facts.styleCounts) {
      if (count > styleCeiling && style !== "other") {
        styleScore = Math.min(styleScore, clampScore(100 - 50 * (count - styleCeiling)));
        unmet.push({ dimension: "variety", measured: count, line: styleCeiling, name: style });
      }
    }
    let fatScore = 100;
    for (const [key, count] of facts.fatSourceCounts) {
      if (count > 1) {
        fatScore = Math.min(fatScore, clampScore(100 - 50 * (count - 1)));
        unmet.push({
          dimension: "variety",
          measured: count,
          line: 1,
          name: facts.fatSourceNames.get(key) ?? key,
        });
      }
    }
    const sources = proteinSourcesOf(meals);
    const sourceScore = clampScore((sources.size / AIM_PROTEIN_SOURCES) * 100);
    if (sources.size < AIM_PROTEIN_SOURCES) {
      unmet.push({ dimension: "variety", measured: sources.size, line: AIM_PROTEIN_SOURCES });
    }
    let baseScore = 100;
    const basedMains = [...facts.baseCounts.values()].reduce((a, b) => a + b, 0);
    if (basedMains >= 2 && facts.baseCounts.size < 2) {
      baseScore = 50;
      const family = [...facts.baseCounts.keys()][0]!;
      unmet.push({ dimension: "variety", measured: facts.baseCounts.size, line: 2, name: family });
    }
    dimensions.variety = (styleScore + fatScore + sourceScore + baseScore) / 4;
  }

  /* ⑥ Coverage (×2): the group span and the three gram floors,
     each leg scored as the share of its line reached. */
  {
    const legs: number[] = [];
    const groupScore = clampScore((facts.groups.size / AIM_FOOD_GROUPS) * 100);
    legs.push(groupScore);
    if (facts.groups.size < AIM_FOOD_GROUPS) {
      unmet.push({ dimension: "coverage", measured: facts.groups.size, line: AIM_FOOD_GROUPS });
    }
    const floorLeg = (actual: number, floor: number, name: string): void => {
      legs.push(clampScore((actual / floor) * 100));
      if (actual < floor) {
        unmet.push({ dimension: "coverage", measured: Math.round(actual), line: floor, name });
      }
    };
    floorLeg(facts.vegG, DAY_VEGETABLES_FLOOR_G, "vegetables");
    floorLeg(facts.fruitG, DAY_FRUIT_FLOOR_G, "fruit");
    floorLeg(facts.milkCurdG, DAY_MILK_CURD_FLOOR_G, "milk-curd");
    dimensions.coverage = legs.reduce((a, b) => a + b, 0) / legs.length;
  }

  /* ⑦ Fat + cereal shares (×1): full at the ceilings, zero at
     fat 45% / cereal 65% of energy; the worse leg carries the
     dimension. Cereal is judged on Indian plans only. */
  if (facts.kcal > 0) {
    const fatShare = (facts.fatG * FAT_KCAL_PER_G) / facts.kcal;
    const fatScore =
      fatShare <= FAT_ENERGY_LIMIT
        ? 100
        : clampScore(100 * ((0.45 - fatShare) / (0.45 - FAT_ENERGY_LIMIT)));
    if (fatShare > FAT_ENERGY_LIMIT) {
      unmet.push({
        dimension: "fatCereal",
        measured: round1(fatShare * 100),
        line: Math.round(FAT_ENERGY_LIMIT * 100),
        name: "fat",
      });
    }
    let score = fatScore;
    if (ctx.judge.india) {
      const cerealShare = facts.cerealKcal / facts.kcal;
      const cerealScore =
        cerealShare <= CEREAL_ENERGY_LIMIT
          ? 100
          : clampScore(100 * ((0.65 - cerealShare) / (0.65 - CEREAL_ENERGY_LIMIT)));
      if (cerealShare > CEREAL_ENERGY_LIMIT) {
        unmet.push({
          dimension: "fatCereal",
          measured: round1(cerealShare * 100),
          line: Math.round(CEREAL_ENERGY_LIMIT * 100),
          name: "cereal",
        });
      }
      score = Math.min(score, cerealScore);
    }
    dimensions.fatCereal = score;
  }

  /* ⑧ Sodium + fibre (×1): reported values only — an unreported
     field leaves its leg unscored, never failed. */
  {
    const legs: number[] = [];
    if (facts.sodiumReported) {
      legs.push(
        facts.sodiumMg <= DAY_SODIUM_CEILING_MG
          ? 100
          : clampScore(100 * (1 - (facts.sodiumMg - DAY_SODIUM_CEILING_MG) / DAY_SODIUM_CEILING_MG)),
      );
      if (facts.sodiumMg > DAY_SODIUM_CEILING_MG) {
        unmet.push({
          dimension: "sodiumFibre",
          measured: Math.round(facts.sodiumMg),
          line: DAY_SODIUM_CEILING_MG,
          name: "sodium",
        });
      }
    }
    if (facts.fibreReported) {
      legs.push(clampScore((facts.fibreG / FIBRE_FLOOR_G) * 100));
      if (facts.fibreG < FIBRE_FLOOR_G) {
        unmet.push({
          dimension: "sodiumFibre",
          measured: round1(facts.fibreG),
          line: FIBRE_FLOOR_G,
          name: "fibre",
        });
      }
    }
    legs.push(clampScore(100 - 50 * Math.max(0, facts.saltyDishes - SALTY_DISHES_PER_DAY)));
    if (facts.saltyDishes > SALTY_DISHES_PER_DAY) {
      unmet.push({
        dimension: "sodiumFibre",
        measured: facts.saltyDishes,
        line: SALTY_DISHES_PER_DAY,
        name: "salty-dishes",
      });
    }
    dimensions.sodiumFibre = legs.reduce((a, b) => a + b, 0) / legs.length;
  }

  /* ⑨ Timing (×1): the day's structure as composed — mains and
     snack occasions carrying food, the pre-sleep rule on
     gain/recomp days, and the last regular meal at least two
     hours before bed, judged on the timeline's own output when
     it carries a clock. */
  {
    const legs: number[] = [];
    if (mains.length > 0) {
      const fed = mains.filter((m) => m.dishes.length + m.suggestions.length > 0).length;
      legs.push((fed / mains.length) * 100);
      for (const meal of mains) {
        if (meal.dishes.length + meal.suggestions.length === 0) {
          unmet.push({ dimension: "timing", measured: 0, line: 1, meal: meal.meal });
        }
      }
    }
    const snackMeals = meals.filter((m) => m.meal === "snack");
    if (snackMeals.length > 0) {
      const fed = snackMeals.filter((m) => m.dishes.length + m.suggestions.length > 0).length;
      legs.push((fed / snackMeals.length) * 100);
    }
    const preSleep = snackMeals.find((m) => m.occasion === "pre_sleep");
    if (preSleep) {
      let slowProteinG = 0;
      for (const s of preSleep.suggestions) {
        const group = ctx.byFoodId.get(s.foodId)?.classification?.group;
        if (group === "dairy" || group === "eggs" || group === "pulses_legumes") {
          slowProteinG += s.nutrients.proteinG;
        }
      }
      for (const d of preSleep.dishes) {
        const dish = ctx.dishById.get(d.dishId);
        if (!dish) continue;
        for (const line of dish.lines) {
          const food = ctx.byFoodId.get(line.foodId);
          const group = food?.classification?.group;
          if (!food || (group !== "dairy" && group !== "eggs" && group !== "pulses_legumes")) {
            continue;
          }
          slowProteinG +=
            ((food.per100g.proteinG * line.grams) / 100 / dish.servings) * d.servings;
        }
      }
      legs.push(slowProteinG >= 5 ? 100 : 0);
      if (slowProteinG < 5) {
        unmet.push({
          dimension: "timing",
          measured: round1(slowProteinG),
          line: 5,
          name: "pre-sleep-protein",
        });
      }
    } else if (
      (ctx.goalProfile === "gain" || ctx.goalProfile === "recomp") &&
      dayProtein < targets.proteinG - 5
    ) {
      legs.push(0);
      unmet.push({ dimension: "timing", measured: 0, line: 1, name: "pre-sleep" });
    }
    const timeline = ctx.timeline;
    if (timeline && timeline.anchor === "sleep_log") {
      const toMinutes = (t: string): number => {
        const [h, m] = t.split(":").map(Number);
        return (h ?? 0) * 60 + (m ?? 0);
      };
      const sleep = timeline.items.find((i) => i.kind === "sleep" && i.time !== null);
      const eating = timeline.items.filter(
        (i) => i.kind === "meal" && i.time !== null && i.preSleep !== true,
      );
      const last = eating[eating.length - 1];
      if (sleep?.time && last?.time) {
        let gap = toMinutes(sleep.time) - toMinutes(last.time);
        if (gap < 0) gap += 24 * 60;
        legs.push(gap >= 120 ? 100 : 0);
        if (gap < 120) {
          unmet.push({ dimension: "timing", measured: gap, line: 120, name: "last-meal" });
        }
      }
    }
    if (legs.length > 0) {
      dimensions.timing = legs.reduce((a, b) => a + b, 0) / legs.length;
    }
  }

  /* ⑩ Drinks (×1): of the slots the remainder could afford, the
     share actually seated. No attempt data — or no affordable
     slot — leaves the dimension unscored. This dimension carries
     NO user-facing reason (spec §1.3): a miss is a corpus defect,
     not a sentence in the plan. */
  if (ctx.drinkAttempts && ctx.drinkAttempts.length > 0) {
    const affordable = ctx.drinkAttempts.filter((a) => a.affordable);
    if (affordable.length > 0) {
      const seated = affordable.filter((a) => a.seated).length;
      dimensions.drinks = (seated / affordable.length) * 100;
      for (const attempt of affordable) {
        if (!attempt.seated) {
          unmet.push({ dimension: "drinks", measured: 0, line: 1, name: attempt.moment });
        }
      }
    }
  }

  /* ⑪ Window (×2): today against up to two prior days. The same
     anchor on all three days zeroes the dimension and is named;
     lesser repetitions price down. A single prior day can price
     but never zero — three days running is the named defect. */
  if (ctx.window && ctx.window.length > 0) {
    const today = dayAnchorFacts(meals, facts, ctx.byFoodId, ctx.dishById);
    const priors = ctx.window
      .slice(0, 2)
      .map((priorMeals) =>
        dayAnchorFacts(
          priorMeals,
          dayCompositionFacts(priorMeals, ctx.byFoodId, ctx.dishById),
          ctx.byFoodId,
          ctx.dishById,
        ),
      );
    const sharedAll =
      priors.length === 2
        ? [...today.anchors.keys()].filter(
            (id) => priors[0]!.anchors.has(id) && priors[1]!.anchors.has(id),
          )
        : [];
    if (sharedAll.length > 0) {
      dimensions.window = 0;
      const first = sharedAll.sort()[0]!;
      unmet.push({
        dimension: "window",
        measured: 3,
        line: 2,
        name: today.anchors.get(first) ?? first,
      });
    } else {
      let penalty = 0;
      let sharedCount = 0;
      for (const prior of priors) {
        for (const id of today.anchors.keys()) {
          if (prior.anchors.has(id)) sharedCount += 1;
        }
      }
      penalty += Math.min(40, 20 * sharedCount);
      let kindRepeats = 0;
      if (today.anchorKind) {
        for (const prior of priors) {
          if (prior.anchorKind === today.anchorKind) kindRepeats += 1;
        }
      }
      penalty += Math.min(30, 15 * kindRepeats);
      if (kindRepeats === 2 && today.anchorKind) {
        unmet.push({
          dimension: "window",
          measured: 3,
          line: 2,
          name: PROTEIN_KIND_NAMES[today.anchorKind] ?? today.anchorKind,
        });
      }
      let styleRepeats = 0;
      if (today.modalStyle) {
        for (const prior of priors) {
          if (prior.modalStyle === today.modalStyle) styleRepeats += 1;
        }
      }
      penalty += Math.min(20, 10 * styleRepeats);
      dimensions.window = clampScore(100 - penalty);
    }
  }

  /* Headline + cost: one measurement, two forms. */
  let weighted = 0;
  let weightSum = 0;
  let cost = 0;
  for (const dimension of PLAN_QUALITY_DIMENSIONS) {
    const score = dimensions[dimension];
    if (score === null) continue;
    const weight = PLAN_QUALITY_WEIGHTS[dimension];
    weighted += weight * score;
    weightSum += weight;
    let term = weight * (1 - score / 100) * 0.25;
    if (
      dimension === "energy" &&
      ctx.goalProfile === "lose" &&
      facts.kcal > targets.kcal
    ) {
      term *= 1.25;
    }
    cost += term;
  }
  return {
    score: weightSum > 0 ? round1(weighted / weightSum) : 100,
    cost,
    dimensions,
    unmet: unmet.slice(0, 24),
  };
}
