import { bridgeEligible, curationInputOf } from "./curation";
import type { Food } from "./types";

/* W7 (M-273, 2026-11-29) — the hunger bridge (spec §5). A user
   hungry between moments gets a designed answer, not a broken
   day: a small drink or light food, offered reactively, sized
   so the day still lands.
 *
 * This module is the pure half: given the food pool, the day's
 * goal profile and the kcal REMAINING in the day, it returns the
 * eligible bridge options in the order they should be offered.
 * Eligibility is the spec's rule, re-derived here from each
 * food's own values (bridgeEligible in curation.ts): the food
 * carries the hunger_bridge moment AND a serving of ≤150 kcal
 * with a satiety leg — protein ≥5 g, fibre ≥3 g, or the volume
 * route (ED ≤0.6 with a portion ≥150 g); drinks additionally
 * unsweetened or ≤5 g sugar per serving where reported.
 *
 * The budget law the caller (the Day Arc surface) applies: the
 * bridge has NO planned share — it spends from the day's
 * remaining budget, and when room must be made the solver trims
 * optional/top-up items first, NEVER the protein anchor; the
 * day's protein target is untouched. For gain/recomp the
 * protein leg is preferred (the bridge doubles as a protein
 * top-up); for everyone, water is offered first in the surface's
 * copy — thirst and hunger are easily confused. The words live
 * with the surface; this module returns data only. */

export type BridgeLeg = "protein" | "fibre" | "volume";

export interface BridgeOption {
  food: Food;
  /** The pinned serving the option is sized at. */
  grams: number;
  kcal: number;
  proteinG: number;
  fibreG: number | null;
  leg: BridgeLeg;
}

function legOf(food: Food, grams: number): BridgeLeg {
  const at = (v: number) => (v * grams) / 100;
  if (at(food.per100g.proteinG) >= 5) return "protein";
  if (food.per100g.fibreG !== undefined && at(food.per100g.fibreG) >= 3) return "fibre";
  return "volume";
}

export function hungerBridgeOptions(
  foods: readonly Food[],
  opts: { goalProfile: "lose" | "gain" | "maintain" | "recomp"; remainingKcal: number; limit?: number },
): BridgeOption[] {
  const preferProtein = opts.goalProfile === "gain" || opts.goalProfile === "recomp";
  const options: BridgeOption[] = [];
  for (const food of foods) {
    if (!food.curation?.moments.includes("hunger_bridge")) continue;
    if (!bridgeEligible(curationInputOf(food))) continue;
    /* The option is sized at the food's first serving that both
       passes the bridge rule and fits the remaining budget. */
    for (const serving of food.servings) {
      const kcal = (food.per100g.kcal * serving.grams) / 100;
      if (kcal > 150 || kcal > opts.remainingKcal) continue;
      const leg = legOf(food, serving.grams);
      const proteinG = (food.per100g.proteinG * serving.grams) / 100;
      const fibreG =
        food.per100g.fibreG !== undefined ? (food.per100g.fibreG * serving.grams) / 100 : null;
      /* A serving that fits the budget but fails the satiety leg
         at THIS size is not the bridge serving — keep looking.
         Drinks also re-check the sugar leg at this serving. */
      const satiety =
        proteinG >= 5 ||
        (fibreG !== null && fibreG >= 3) ||
        (food.per100g.kcal <= 60 && serving.grams >= 150);
      if (!satiety) continue;
      if (
        food.curation?.kind === "drink" &&
        food.per100g.sugarG !== undefined &&
        (food.per100g.sugarG * serving.grams) / 100 > 5
      ) {
        continue;
      }
      options.push({ food, grams: serving.grams, kcal, proteinG, fibreG, leg });
      break;
    }
  }
  options.sort((a, b) => {
    if (preferProtein) {
      const pa = a.leg === "protein" ? 0 : 1;
      const pb = b.leg === "protein" ? 0 : 1;
      if (pa !== pb) return pa - pb;
    }
    return a.kcal - b.kcal || a.food.id.localeCompare(b.food.id);
  });
  return options.slice(0, opts.limit ?? 3);
}
