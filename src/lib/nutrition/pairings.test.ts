import { describe, expect, it } from "vitest";
import { REFERENCE_FOODS } from "./referenceFoods";
import { pairingFacts, pairingScore, pairingWants, rolesOf } from "./pairings";
import type { Food } from "./types";

/* W7 (M-273): the pairing rules over combo roles. Fixtures are
   minimal foods carrying only what the rules read — roles, group,
   flesh/fish flags, name, kind — so each rule is judged on its
   own terms; the last test runs the facts over the real library. */

function food(partial: Partial<Food> & { name: string }): Food {
  return {
    id: partial.name,
    per100g: { kcal: 100, proteinG: 5, carbsG: 10, fatG: 2 },
    servings: [{ grams: 100 }],
    provenance: { kind: "usda", sourceId: "fixture", label: "fixture" },
    ...partial,
  } as Food;
}

const cereal = food({ name: "rice", curation: { shelves: [], kind: "food", moments: [], comboRoles: ["cereal"] } });
const pulse = food({ name: "dal", curation: { shelves: [], kind: "food", moments: [], comboRoles: ["pulse", "iron_source"] } });
const lemon = food({ name: "lemon", curation: { shelves: [], kind: "food", moments: [], comboRoles: ["vitamin_c_source"] } });
const oil = food({
  name: "oil",
  classification: { group: "fats_oils", containsEgg: false, containsDairy: false, isFlesh: false, isFish: false },
  curation: { shelves: [], kind: "food", moments: [], comboRoles: ["fat_carrier"] },
});
const carrot = food({
  name: "carrot",
  classification: { group: "vegetables", containsEgg: false, containsDairy: false, isFlesh: false, isFish: false },
  curation: { shelves: [], kind: "food", moments: [], comboRoles: [] },
});
const milk = food({ name: "milk", curation: { shelves: [], kind: "drink", moments: [], comboRoles: ["calcium_source"] } });
const egg = food({ name: "egg", curation: { shelves: [], kind: "food", moments: [], comboRoles: ["vitamin_d_source"] } });
const tea = food({ name: "Tea, black, brewed", curation: { shelves: [], kind: "drink", moments: [], comboRoles: [] } });

describe("pairings · wants and scores", () => {
  it("a meal with cereal but no pulse wants a pulse, and scores one", () => {
    const wants = pairingWants([cereal]);
    expect(wants.has("pulse")).toBe(true);
    expect(pairingScore(pulse, wants)).toBeGreaterThan(0);
    expect(pairingScore(lemon, wants)).toBe(0);
  });

  it("a meal with plant iron but no vitamin C wants vitamin C", () => {
    const wants = pairingWants([pulse]);
    expect(wants.has("vitamin_c_source")).toBe(true);
    expect(wants.has("cereal")).toBe(true);
  });

  it("a meal with vegetables but no fat carrier wants a fat carrier", () => {
    const wants = pairingWants([carrot]);
    expect(wants.has("fat_carrier")).toBe(true);
    expect(pairingScore(oil, wants)).toBe(1);
  });

  it("a complete meal wants nothing", () => {
    expect(pairingWants([cereal, pulse, lemon, oil, carrot]).size).toBe(0);
  });
});

describe("pairings · day facts", () => {
  const main = (portions: { food: Food; grams: number }[]) => ({ isMain: true, portions });
  const snack = (portions: { food: Food; grams: number }[]) => ({ isMain: false, portions });

  it("P1 needs substantive amounts in the mains", () => {
    expect(pairingFacts([main([{ food: cereal, grams: 200 }, { food: pulse, grams: 80 }])]).cerealPulse).toBe(true);
    expect(pairingFacts([main([{ food: cereal, grams: 200 }, { food: pulse, grams: 20 }])]).cerealPulse).toBe(false);
    expect(pairingFacts([snack([{ food: cereal, grams: 200 }, { food: pulse, grams: 80 }])]).cerealPulse).toBe(false);
  });

  it("P2 fires only in the same main meal", () => {
    expect(pairingFacts([main([{ food: pulse, grams: 80 }, { food: lemon, grams: 20 }])]).vitaminCIron).toBe(true);
    expect(
      pairingFacts([main([{ food: pulse, grams: 80 }]), main([{ food: lemon, grams: 20 }])]).vitaminCIron,
    ).toBe(false);
  });

  it("P3 is a whole-day rule", () => {
    expect(
      pairingFacts([main([{ food: milk, grams: 200 }]), main([{ food: egg, grams: 50 }])]).calciumVitaminD,
    ).toBe(true);
    expect(pairingFacts([main([{ food: milk, grams: 200 }])]).calciumVitaminD).toBe(false);
  });

  it("P4 pairs a fat carrier with a vegetable in one meal", () => {
    expect(pairingFacts([main([{ food: carrot, grams: 70 }, { food: oil, grams: 10 }])]).fatVegetable).toBe(true);
    expect(pairingFacts([main([{ food: carrot, grams: 70 }])]).fatVegetable).toBe(false);
  });

  it("P5 needs an iron main and a tea or coffee drink on the same day", () => {
    expect(
      pairingFacts([main([{ food: pulse, grams: 80 }]), snack([{ food: tea, grams: 250 }])]).teaNearIron,
    ).toBe(true);
    expect(pairingFacts([main([{ food: pulse, grams: 80 }])]).teaNearIron).toBe(false);
  });
});

describe("pairings · the real library", () => {
  it("every combo role is carried by real foods", () => {
    const roles = new Set(REFERENCE_FOODS.flatMap((f) => rolesOf(f)));
    for (const role of [
      "cereal", "pulse", "protein_anchor", "iron_source", "vitamin_c_source",
      "calcium_source", "vitamin_d_source", "fat_carrier", "leafy_green", "slow_protein",
    ] as const) {
      expect(roles.has(role), role).toBe(true);
    }
  });
});
