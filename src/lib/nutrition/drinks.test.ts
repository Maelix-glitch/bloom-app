import { describe, expect, it } from "vitest";
import { DRINK_LIBRARY } from "./data/drinkLibrary";
import {
  composeDrinkSlots,
  deriveDrinkShelves,
  drinkBridgeEligible,
  drinkFreeSugarG,
  drinkHasCaffeine,
  drinkNutrients,
  drinkPatterns,
  drinkServingGrams,
  drinkShelvesOf,
  type Drink,
} from "./drinks";
import { findReferenceFood, REFERENCE_FOODS } from "./referenceFoods";

/* W8 (M-274, 2026-11-29): the drinks-system pins. The law this
   file holds, on the W7 precedent: a drink's shelves are a
   function of its own computed panel (src/lib/nutrition/drinks.ts),
   re-derived here for every shipped drink — a shelf that drifts
   from the values fails. Counts below are measured on the
   shipped library, with the owner's floors as the binding
   assertions (lose ≥ 100 by his order; gain ≥ 60 by the floor
   rule, target ~100). */

const byId = new Map(DRINK_LIBRARY.map((d) => [d.id, d]));
const drink = (id: string): Drink => {
  const found = byId.get(id);
  if (!found) throw new Error(`test names unknown drink ${id}`);
  return found;
};

describe("W8 drinks · the library", () => {
  it("holds 252 drinks with unique ids", () => {
    expect(DRINK_LIBRARY.length).toBe(252);
    expect(byId.size).toBe(DRINK_LIBRARY.length);
  });

  it("every line names a shipped reference food, at a sane gram weight", () => {
    for (const d of DRINK_LIBRARY) {
      expect(d.lines.length, d.id).toBeGreaterThan(0);
      const seen = new Set<string>();
      for (const line of d.lines) {
        expect(findReferenceFood(line.foodId), `${d.id} → ${line.foodId}`).not.toBeNull();
        expect(line.grams, `${d.id} → ${line.foodId}`).toBeGreaterThan(0);
        expect(line.grams, `${d.id} → ${line.foodId}`).toBeLessThanOrEqual(1000);
        expect(seen.has(line.foodId), `${d.id} repeats ${line.foodId}`).toBe(false);
        seen.add(line.foodId);
      }
      expect(drinkServingGrams(d), d.id).toBeGreaterThanOrEqual(50);
      expect(drinkServingGrams(d), d.id).toBeLessThanOrEqual(1200);
    }
  });

  it("no two drinks share a name", () => {
    const names = DRINK_LIBRARY.map((d) => d.name);
    expect(new Set(names).size).toBe(names.length);
  });
});

describe("W8 drinks · the derivation", () => {
  it("shelf census: lose 106, gain 95, general health 28, 23 on no shelf", () => {
    const counts = { lose: 0, gain: 0, general_health: 0, none: 0 };
    for (const d of DRINK_LIBRARY) {
      const { shelves } = deriveDrinkShelves(d);
      if (shelves.length === 0) counts.none++;
      for (const s of shelves) counts[s]++;
    }
    expect(counts.lose).toBe(106);
    expect(counts.lose).toBeGreaterThanOrEqual(100);
    expect(counts.gain).toBe(95);
    expect(counts.gain).toBeGreaterThanOrEqual(60);
    expect(counts.general_health).toBe(28);
    expect(counts.none).toBe(23);
  });

  it("gain legs are labelled in the derivation: 90 protein, 5 energy", () => {
    let protein = 0;
    let energy = 0;
    for (const d of DRINK_LIBRARY) {
      const { gainLeg } = deriveDrinkShelves(d);
      if (gainLeg === "protein") protein++;
      if (gainLeg === "energy") energy++;
    }
    expect(protein).toBe(90);
    expect(energy).toBe(5);
    /* The energy-leg drinks are the sweet lassis and fruit
       milkshakes — gain builds whose protein stays under the leg,
       named as energy, never silently protein. */
    expect(deriveDrinkShelves(drink("drink-mango-lassi-sweet")).gainLeg).toBe("energy");
    expect(deriveDrinkShelves(drink("drink-pb-banana-shake")).gainLeg).toBe("protein");
  });

  it("every lose drink passes the lose test on its own computed panel", () => {
    for (const d of DRINK_LIBRARY) {
      if (!drinkShelvesOf(d).includes("lose")) continue;
      const { nutrients } = drinkNutrients(d);
      expect(nutrients.kcal, d.id).toBeLessThanOrEqual(150);
      const servingG = drinkServingGrams(d);
      const leg =
        nutrients.proteinG >= 5 ||
        (nutrients.fibreG !== undefined && nutrients.fibreG >= 3) ||
        (nutrients.kcal / servingG <= 0.6 &&
          servingG >= 150 &&
          drinkFreeSugarG(d) <= 5);
      expect(leg, d.id).toBe(true);
    }
  });

  it("sugar drinks cannot ride the volume route: panakam and the plain juices sit on no shelf", () => {
    for (const id of [
      "drink-panakam",
      "drink-nimbu-pani",
      "drink-orange-juice",
      "drink-apple-juice",
      "drink-pomegranate-juice",
      "drink-grape-juice",
      "drink-gondhoraj-ghol-sweet",
    ]) {
      expect(drinkShelvesOf(drink(id)), id).toEqual([]);
    }
    /* The free-sugar figure is the reason: panakam's sugar is
       nearly its whole panel. */
    expect(drinkFreeSugarG(drink("drink-panakam"))).toBeGreaterThan(25);
    /* Whole-fruit sugars are intrinsic, not free: the watermelon
       blend keeps its volume leg honestly. */
    expect(drinkFreeSugarG(drink("drink-watermelon-mint-blend"))).toBe(0);
    expect(drinkShelvesOf(drink("drink-watermelon-mint-blend"))).toContain("lose");
  });

  it("juice-form lines earn no fibre or fruit leg from their source fruit", () => {
    /* Orange juice's own panel: a 250 g glass carries half a gram
       of reported fibre — the fruit's 5 g stayed in the pulp. */
    const { nutrients } = drinkNutrients(drink("drink-orange-juice"));
    expect(nutrients.fibreG).toBeLessThan(1);
    expect(nutrients.sugarG).toBeGreaterThan(20);
  });

  it("computed panels are the library's numbers, not the recipe's hopes", () => {
    const whey = drinkNutrients(drink("drink-whey-water")).nutrients;
    expect(whey.kcal).toBe(106);
    expect(whey.proteinG).toBe(23.4);
    const mass = drinkNutrients(drink("drink-classic-mass-shake")).nutrients;
    expect(mass.kcal).toBeGreaterThan(1000);
    expect(mass.proteinG).toBeGreaterThan(60);
    const chaas = drinkNutrients(drink("drink-masala-chaas")).nutrients;
    expect(chaas.kcal).toBeLessThan(100);
    expect(chaas.proteinG).toBeGreaterThan(5);
  });

  it("bridge truth: 83 drinks pass the bridge rule on their own values", () => {
    let bridge = 0;
    for (const d of DRINK_LIBRARY) if (drinkBridgeEligible(d)) bridge++;
    expect(bridge).toBe(83);
    /* Every drink the library tags for the bridge moment passes
       the rule — the tag cannot drift from the numbers. */
    for (const d of DRINK_LIBRARY) {
      if (d.moments.includes("hunger_bridge")) {
        expect(drinkBridgeEligible(d), d.id).toBe(true);
      }
    }
  });

  it("patterns are computed from the lines: a milk chaas suits no vegan day", () => {
    expect(drinkPatterns(drink("drink-masala-chaas"))).not.toContain("vegan");
    expect(drinkPatterns(drink("drink-masala-chaas"))).toContain("vegetarian");
    expect(drinkPatterns(drink("drink-salted-sattu"))).toContain("vegan");
    expect(drinkPatterns(drink("drink-whey-water"))).not.toContain("vegan");
    expect(drinkPatterns(drink("drink-soy-protein-water"))).toContain("vegan");
  });

  it("caffeine is the record's own fact: decaf is an evening drink, brewed coffee is not", () => {
    expect(drinkHasCaffeine(drink("drink-black-coffee"))).toBe(true);
    expect(drinkHasCaffeine(drink("drink-unsweetened-tea"))).toBe(true);
    expect(drinkHasCaffeine(drink("drink-decaf-coffee"))).toBe(false);
    expect(drinkHasCaffeine(drink("drink-masala-chaas"))).toBe(false);
  });
});

describe("W8 drinks · composition", () => {
  const base = {
    day: "2026-11-30",
    drinks: DRINK_LIBRARY,
    foods: REFERENCE_FOODS,
  };

  it("seats the day's slots from the goal shelf, inside the remaining budget", () => {
    const { slots } = composeDrinkSlots({
      ...base,
      goalProfile: "lose",
      pattern: "non_vegetarian",
      remainingKcal: 400,
      trainingDay: false,
    });
    expect(slots.map((s) => s.moment)).toEqual(["morning", "evening", "hunger_bridge"]);
    const spent = slots.reduce((a, s) => a + s.nutrients.kcal, 0);
    expect(spent).toBeLessThanOrEqual(400);
    for (const slot of slots) {
      expect(drinkShelvesOf(drink(slot.drinkId))).toContain("lose");
      expect(slot.provenance.kind).toBe("recipe");
    }
  });

  it("is deterministic: the same inputs compose the same slots", () => {
    const input = {
      ...base,
      goalProfile: "gain" as const,
      pattern: "non_vegetarian" as const,
      remainingKcal: 900,
      trainingDay: true,
    };
    expect(composeDrinkSlots(input)).toEqual(composeDrinkSlots(input));
  });

  it("a spent day seats nothing it cannot afford", () => {
    const { slots } = composeDrinkSlots({
      ...base,
      goalProfile: "lose",
      pattern: "non_vegetarian",
      remainingKcal: 10,
      trainingDay: false,
    });
    for (const slot of slots) expect(slot.nutrients.kcal).toBeLessThanOrEqual(10);
    const spent = slots.reduce((a, s) => a + s.nutrients.kcal, 0);
    expect(spent).toBeLessThanOrEqual(10);
  });

  it("the post-activity slot fires only on the plan's training signal", () => {
    const trained = composeDrinkSlots({
      ...base,
      goalProfile: "gain",
      pattern: "non_vegetarian",
      remainingKcal: 1200,
      trainingDay: true,
    });
    expect(trained.slots.map((s) => s.moment)).toContain("post_activity");
    const rested = composeDrinkSlots({
      ...base,
      goalProfile: "gain",
      pattern: "non_vegetarian",
      remainingKcal: 1200,
      trainingDay: false,
    });
    expect(rested.slots.map((s) => s.moment)).not.toContain("post_activity");
  });

  it("the evening slot is caffeine-free and no drink is seated twice", () => {
    const { slots } = composeDrinkSlots({
      ...base,
      goalProfile: "gain",
      pattern: "non_vegetarian",
      remainingKcal: 1500,
      trainingDay: true,
    });
    const evening = slots.find((s) => s.moment === "evening");
    if (evening) expect(drinkHasCaffeine(drink(evening.drinkId))).toBe(false);
    expect(new Set(slots.map((s) => s.drinkId)).size).toBe(slots.length);
  });

  it("juice is never seated, on any goal", () => {
    for (const goalProfile of ["lose", "gain", "maintain", "recomp"] as const) {
      const { slots } = composeDrinkSlots({
        ...base,
        goalProfile,
        pattern: "non_vegetarian",
        remainingKcal: 1500,
        trainingDay: true,
      });
      for (const slot of slots) {
        expect(drink(slot.drinkId).base, `${goalProfile} → ${slot.drinkId}`).not.toBe("juice");
      }
    }
  });

  it("a vegan day seats only vegan drinks", () => {
    const { slots } = composeDrinkSlots({
      ...base,
      goalProfile: "lose",
      pattern: "vegan",
      remainingKcal: 600,
      trainingDay: true,
    });
    expect(slots.length).toBeGreaterThan(0);
    for (const slot of slots) {
      expect(drinkPatterns(drink(slot.drinkId)), slot.drinkId).toContain("vegan");
    }
  });

  it("every seated drink is named by exactly one reason, with its measured panel", () => {
    const { slots, reasons } = composeDrinkSlots({
      ...base,
      goalProfile: "recomp",
      pattern: "non_vegetarian",
      remainingKcal: 800,
      trainingDay: true,
    });
    expect(reasons.length).toBe(slots.length);
    for (const [i, slot] of slots.entries()) {
      const reason = reasons[i]!;
      if (
        reason.kind === "drink-morning" ||
        reason.kind === "drink-post-activity" ||
        reason.kind === "drink-evening" ||
        reason.kind === "drink-bridge"
      ) {
        expect(reason.name).toBe(slot.name);
        expect(reason.kcal).toBe(Math.round(slot.nutrients.kcal));
      } else {
        throw new Error(`unexpected reason kind ${reason.kind}`);
      }
    }
  });
});
