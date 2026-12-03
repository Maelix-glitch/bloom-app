import type { ComboRole, Food } from "./types";

/* W7 (M-273, 2026-11-29) — combinations are RULES over combo
   roles, never records (spec §4). Each rule names the roles it
   joins, the scope it judges (one meal, the day's mains, the
   whole day), what it fixes, and its source. The solver reads
   them two ways: the top-up sort prefers a candidate that
   completes a pairing the meal is missing (pairingWants /
   pairingScore — a low-priority tie-break, never a pool gate),
   and the finished day is judged for the pairings it actually
   landed (pairingReasonsForDay), whose words live in
   src/lib/reasons.ts like every other plan reason.
 *
 * Status per rule:
 *  P1 cereal+pulse — judged on the day's mains; top-up tie-break.
 *  P2 vitamin C + plant iron — judged per meal; top-up tie-break.
 *  P3 calcium + vitamin D — judged on the whole day.
 *  P4 fat + carotenoid vegetable — judged per meal; top-up
 *     tie-break. Bloom ships no carotenoid field, so the
 *     vegetable leg is the vegetables food group itself (orange
 *     and green vegetables are the carotenoid carriers; the copy
 *     says "vegetables", nothing narrower it cannot prove).
 *  P5 tea/coffee keep-apart — copy-only nudge, fired when a day
 *     holds both an iron-source main and a tea/coffee drink.
 *  P6 calcium/iron keep-apart — data only for now: it is
 *     surfaced only for users whose logs run iron-low, a signal
 *     the composer does not hold, so no reason kind exists yet.
 *     Never a block, by the spec's own word.
 *  P7 carb + protein before activity — served by the W3 snack
 *     placement machinery ("Before training" seats the occasion);
 *     no separate reason.
 *  P8 slow protein before bed — served by the W3 pre-sleep pass
 *     and its own pre-sleep-protein reason; the pairing is listed
 *     here so the rule set is complete in one place. */

export interface Pairing {
  id: "P1" | "P2" | "P3" | "P4" | "P5" | "P6" | "P7" | "P8";
  scope: "mains" | "meal" | "day";
  roles: readonly ComboRole[];
  source: string;
}

export const PAIRINGS: readonly Pairing[] = [
  { id: "P1", scope: "mains", roles: ["cereal", "pulse"], source: "ICMR-NIN 2024, Guideline 8" },
  { id: "P2", scope: "meal", roles: ["iron_source", "vitamin_c_source"], source: "Hurrell & Egli 2010" },
  { id: "P3", scope: "day", roles: ["calcium_source", "vitamin_d_source"], source: "IOM 2011 (Calcium and Vitamin D DRIs)" },
  { id: "P4", scope: "meal", roles: ["fat_carrier"], source: "Brown et al. 2004" },
  { id: "P5", scope: "day", roles: ["iron_source"], source: "Hurrell & Egli 2010" },
  { id: "P6", scope: "day", roles: ["calcium_source", "iron_source"], source: "Hurrell & Egli 2010" },
  { id: "P7", scope: "meal", roles: ["protein_anchor"], source: "ISSN nutrient timing, Kerksick et al. 2017" },
  { id: "P8", scope: "meal", roles: ["slow_protein"], source: "Trommelen & van Loon 2016" },
];

export function rolesOf(food: Food): readonly ComboRole[] {
  return food.curation?.comboRoles ?? [];
}

export function hasRole(food: Food, role: ComboRole): boolean {
  return rolesOf(food).includes(role);
}

/** Plant iron: an iron_source that is not flesh or fish (the
 *  non-haem iron P2/P5 speak about). */
export function isPlantIron(food: Food): boolean {
  return hasRole(food, "iron_source") && !(food.classification?.isFlesh || food.classification?.isFish);
}

/** The partner roles a meal is missing, for the meal-scope
 *  pairings (P1's two legs, P2's two legs, P4's fat leg against
 *  a vegetable). Used by the top-up tie-break: a candidate
 *  carrying a wanted role is preferred, all else equal. */
export function pairingWants(mealFoods: readonly Food[]): ReadonlySet<ComboRole> {
  const roles = new Set<ComboRole>();
  let hasVegetable = false;
  for (const food of mealFoods) {
    for (const role of rolesOf(food)) roles.add(role);
    if (food.classification?.group === "vegetables") hasVegetable = true;
  }
  const plantIron = mealFoods.some(isPlantIron);
  const wants = new Set<ComboRole>();
  if (roles.has("cereal") && !roles.has("pulse")) wants.add("pulse");
  if (roles.has("pulse") && !roles.has("cereal")) wants.add("cereal");
  if (plantIron && !roles.has("vitamin_c_source")) wants.add("vitamin_c_source");
  if (roles.has("vitamin_c_source") && !plantIron) wants.add("iron_source");
  if (hasVegetable && !roles.has("fat_carrier")) wants.add("fat_carrier");
  return wants;
}

export function pairingScore(candidate: Food, wants: ReadonlySet<ComboRole>): number {
  let score = 0;
  for (const role of rolesOf(candidate)) if (wants.has(role)) score += 1;
  return score;
}

/** The pairing facts of a finished day, as structured facts the
 *  caller turns into plan reasons. Meals are judged from the
 *  foods they serve (suggestions plus dish ingredient lines,
 *  resolved by the caller into foods). */
export interface PairingFacts {
  /** P1: cereal and pulse both present in main meals, in
   *  substantive amounts (pulse ≥ 50 g, cereal ≥ 100 g). */
  cerealPulse: boolean;
  /** P2: some meal pairs a plant-iron food with a vitamin C food. */
  vitaminCIron: boolean;
  /** P3: the day holds both a calcium source and a vitamin D source. */
  calciumVitaminD: boolean;
  /** P4: some meal pairs a fat carrier with a vegetable. */
  fatVegetable: boolean;
  /** P5: the day holds an iron-source main meal and a tea/coffee drink. */
  teaNearIron: boolean;
}

export function pairingFacts(
  meals: readonly { isMain: boolean; portions: readonly { food: Food; grams: number }[] }[],
): PairingFacts {
  let cerealG = 0;
  let pulseG = 0;
  let vitaminCIron = false;
  let fatVegetable = false;
  let calcium = false;
  let vitaminD = false;
  let ironMain = false;
  let teaOrCoffee = false;
  for (const meal of meals) {
    const roles = new Set<ComboRole>();
    let vegetable = false;
    for (const { food, grams } of meal.portions) {
      for (const role of rolesOf(food)) roles.add(role);
      if (food.classification?.group === "vegetables") vegetable = true;
      if (hasRole(food, "calcium_source")) calcium = true;
      if (hasRole(food, "vitamin_d_source")) vitaminD = true;
      if (food.curation?.kind === "drink" && /\b(tea|coffee)\b/i.test(food.name)) teaOrCoffee = true;
      if (meal.isMain) {
        if (hasRole(food, "cereal")) cerealG += grams;
        if (hasRole(food, "pulse")) pulseG += grams;
      }
    }
    if (meal.isMain) {
      if (meal.portions.some((p) => isPlantIron(p.food)) && roles.has("vitamin_c_source")) vitaminCIron = true;
      if (meal.portions.some((p) => isPlantIron(p.food))) ironMain = true;
    }
    if (vegetable && roles.has("fat_carrier")) fatVegetable = true;
  }
  return {
    cerealPulse: cerealG >= 100 && pulseG >= 50,
    vitaminCIron,
    calciumVitaminD: calcium && vitaminD,
    fatVegetable,
    teaNearIron: ironMain && teaOrCoffee,
  };
}
