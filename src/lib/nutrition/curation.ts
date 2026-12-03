/**
 * Nutrition — curation derivation (W7, M-273; spec: phase-w7-food-system §1/§5).
 *
 * The goal shelves are DERIVED, never asserted: this module is the one
 * implementation of the shelf tests, run by the generators when they
 * emit a food's `curation.shelves` and re-run by the test suite over
 * every shipped food, so a shipped tag can never drift from the shipped
 * values. Kind, moments and combo roles are pinned identity facts (they
 * live in the generators); only shelves and hunger-bridge eligibility
 * are computed here, because only they are functions of the numbers.
 *
 * The tests, on the record's own per-100 g values and preparation basis:
 *
 *   MUSCLE — protein density ≥ 5 g/100 kcal (Regulation (EC) No
 *     1924/2006 "high protein": ≥ 20% of energy from protein), OR
 *     protein density ≥ 3 g/100 kcal (the same Annex's "source of
 *     protein": ≥ 12%) AND a standard serving carrying ≥ 15 g protein
 *     [Bloom choice: the serving leg, so real-portion protein carriers
 *     like a glass of milk are not excluded by a density-only rule].
 *   LOSE — energy density ≤ 1.5 kcal/g (Rolls' Volumetrics low band;
 *     Rolls 2007, Nutrition Bulletin 2017 — the bands the CDC uses)
 *     AND one satiety leg: protein density ≥ 3 g/100 kcal, OR fibre
 *     density ≥ 1.5 g/100 kcal (the Annex's per-100-kcal "source of
 *     fibre"), OR fibre ≥ 3 g/100 g (its per-100 g form), OR the
 *     volume route (ED ≤ 0.6 with a portion ≥ 150 g). PLUS the sugar
 *     screen: sugar reported over 10 g/100 g excludes the food unless
 *     it is a whole fruit or plain dairy — WHO's free-sugars definition
 *     (2015) excludes sugars intrinsic to whole fruit/vegetables and
 *     milk, so the screen targets added/free-sugar carriers.
 *   GAIN — energy density ≥ 1.5 kcal/g (Rolls medium band and up) AND
 *     (protein density ≥ 3 g/100 kcal OR the food is a nut/seed, a fat
 *     or oil, or dairy) AND NOT sugar-dominant (sugar reported over
 *     25 g/100 g with protein density under 3 is candy, not a gain
 *     food). No authority publishes a "foods for gaining" test; this
 *     is a [Bloom choice] assembled from the published parts above
 *     plus ICMR-NIN Guideline 15's HFSS exclusion.
 *   GENERAL HEALTH — fibre ≥ 3 g/100 g OR fibre density ≥ 1.5 g/100
 *     kcal OR any shipped micronutrient at a meaningful level per
 *     100 g (calcium ≥ 100 mg, iron ≥ 2 mg, vitamin C ≥ 20 mg,
 *     potassium ≥ 300 mg, magnesium ≥ 50 mg — each roughly a tenth or
 *     more of an adult daily reference intake [Bloom choice]) OR the
 *     food is a vegetable or a fruit (ICMR-NIN 2024's plate and WHO's
 *     ≥ 400 g fruit-and-vegetables guidance: produce is on this shelf
 *     by identity, not only by panel luck).
 *
 * An unreported optional nutrient can only fail a leg, never pass one
 * — the conservative direction, as everywhere in this library.
 */

import type { Food, FoodGroup, GoalShelf } from "./types";

/** The structural minimum the derivation reads — the generators call
 *  it with scan records shaped exactly like this. */
export interface CurationInput {
  per100g: Food["per100g"];
  servings: readonly { grams: number }[];
  group: FoodGroup | null;
  kind: "food" | "drink" | "shake";
}

/** Grams of protein per 100 kcal (protein at 4 kcal/g: 5 ≡ 20% of
 *  energy, 3 ≡ 12%). Zero when the food carries no energy. */
export function proteinDensity(per100g: Food["per100g"]): number {
  return per100g.kcal > 0 ? (per100g.proteinG / per100g.kcal) * 100 : 0;
}

/** Kilocalories per gram (Rolls' energy-density bands: very low
 *  < 0.6, low 0.6–1.5, medium 1.5–4.0, high > 4.0). */
export function energyDensity(per100g: Food["per100g"]): number {
  return per100g.kcal / 100;
}

/** Grams of fibre per 100 kcal, or null when fibre is unreported —
 *  unreported fibre can never qualify a food. */
export function fibreDensity(per100g: Food["per100g"]): number | null {
  if (per100g.fibreG === undefined || per100g.kcal <= 0) return null;
  return (per100g.fibreG / per100g.kcal) * 100;
}

const atServing = (per100gValue: number, grams: number): number => (per100gValue * grams) / 100;

/** The §1.2 shelf tests. Returns every shelf the food passes, in the
 *  canonical order lose, gain, muscle, general_health. */
export function deriveShelves(input: CurationInput): GoalShelf[] {
  const { per100g, servings, group } = input;
  const pd = proteinDensity(per100g);
  const ed = energyDensity(per100g);
  const fd = fibreDensity(per100g);
  const shelves: GoalShelf[] = [];

  /* LOSE */
  const loseSatiety =
    pd >= 3 ||
    (fd !== null && fd >= 1.5) ||
    (per100g.fibreG !== undefined && per100g.fibreG >= 3) ||
    (ed <= 0.6 && servings.some((s) => s.grams >= 150));
  const loseSugarScreen =
    per100g.sugarG === undefined || per100g.sugarG <= 10 || group === "fruits" || group === "dairy";
  if (ed <= 1.5 && loseSatiety && loseSugarScreen) shelves.push("lose");

  /* GAIN */
  const gainCarrier =
    pd >= 3 || group === "nuts_seeds" || group === "fats_oils" || group === "dairy";
  const sugarDominant = per100g.sugarG !== undefined && per100g.sugarG > 25 && pd < 3;
  if (ed >= 1.5 && gainCarrier && !sugarDominant) shelves.push("gain");

  /* MUSCLE */
  const servingLeg =
    pd >= 3 && servings.some((s) => atServing(per100g.proteinG, s.grams) >= 15);
  if (pd >= 5 || servingLeg) shelves.push("muscle");

  /* GENERAL HEALTH */
  const microLeg =
    (per100g.calciumMg !== undefined && per100g.calciumMg >= 100) ||
    (per100g.ironMg !== undefined && per100g.ironMg >= 2) ||
    (per100g.vitaminCMg !== undefined && per100g.vitaminCMg >= 20) ||
    (per100g.potassiumMg !== undefined && per100g.potassiumMg >= 300) ||
    (per100g.magnesiumMg !== undefined && per100g.magnesiumMg >= 50);
  if (
    (per100g.fibreG !== undefined && per100g.fibreG >= 3) ||
    (fd !== null && fd >= 1.5) ||
    microLeg ||
    group === "vegetables" ||
    group === "fruits"
  ) {
    shelves.push("general_health");
  }

  return shelves;
}

/**
 * Hunger-bridge eligibility (spec §5): some serving of the food is
 * ≤ 150 kcal [Bloom choice ceiling, the top of the observed planner
 * snack band] AND carries a satiety leg — protein ≥ 5 g, fibre ≥ 3 g,
 * or the volume route (ED ≤ 0.6 at a portion ≥ 150 g). Drinks must
 * also be unsweetened in fact: sugar ≤ 5 g per serving where sugar is
 * reported. A food with no servings cannot be sized, so it cannot be
 * a bridge food. The `hunger_bridge` moment pin is re-derived against
 * this function by test, so the pin cannot drift from the numbers.
 */
export function bridgeEligible(input: CurationInput): boolean {
  const { per100g, servings, kind } = input;
  const ed = energyDensity(per100g);
  return servings.some((s) => {
    if (atServing(per100g.kcal, s.grams) > 150) return false;
    const satiety =
      atServing(per100g.proteinG, s.grams) >= 5 ||
      (per100g.fibreG !== undefined && atServing(per100g.fibreG, s.grams) >= 3) ||
      (ed <= 0.6 && s.grams >= 150);
    if (!satiety) return false;
    if (kind === "drink" && per100g.sugarG !== undefined) {
      if (atServing(per100g.sugarG, s.grams) > 5) return false;
    }
    return true;
  });
}

/** The curation input for a shipped Food (group from its pinned
 *  classification; kind from its pinned curation, defaulting to
 *  "food" for an uncurated record). */
export function curationInputOf(food: Food): CurationInput {
  return {
    per100g: food.per100g,
    servings: food.servings,
    group: food.classification?.group ?? null,
    kind: food.curation?.kind ?? "food",
  };
}

/** Re-derive a shipped food's shelves from its own values. */
export function shelvesOf(food: Food): GoalShelf[] {
  return deriveShelves(curationInputOf(food));
}

/** Re-derive a shipped food's bridge eligibility from its own values. */
export function isBridgeEligible(food: Food): boolean {
  return bridgeEligible(curationInputOf(food));
}
