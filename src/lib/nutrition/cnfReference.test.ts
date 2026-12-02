import { createHash } from "node:crypto";

import { describe, expect, it } from "vitest";

import { CATALOG } from "../vitalis/evidence/catalog";
import { productUseAllowed } from "../vitalis/evidence/licensing";
import { canonicalise } from "../vitalis/evidence/seed/canonical";
import {
  CNF_REFERENCE_FOODS_RAW,
  CNF_REFERENCE_FINGERPRINT,
} from "./data/cnfReferenceData";
import { foodDisplayName } from "./displayName";
import { provenanceLabel } from "./labels";
import {
  CNF_REFERENCE_FOODS,
  CNF_REFERENCE_RETRIEVED_ON,
  CNF_REFERENCE_VERSION,
  cnfDataStamp,
  cnfDatasetVersionLine,
  findCnfReference,
} from "./cnfReference";
import {
  REFERENCE_FOODS,
  findReferenceFood,
  referenceDataStamp,
  searchReferenceFoods,
} from "./referenceFoods";
import { USDA_REFERENCE_FOODS, referenceProvenanceGate, registrySourceGate } from "./usdaReference";

/**
 * M-230: the second multi-source wave — healthy, high-protein foods only
 * (owner directive, 2026-11-24). These three foods ship from the
 * Canadian Nutrient File (CNF), Health Canada's national
 * food-composition database (Open Government Licence – Canada v2.0).
 * Every shipped row carries CNF Food Source Code 37 — Health Canada's
 * own CNF Sampling and Analysis Program (SNAP-CAN). CNF rows the file
 * republishes from the USDA (source code 0) were rejected for this wave:
 * a USDA value under a Canadian label would be a mislabelled value.
 * This suite pins each entry to the cited source with the same rigour
 * the USDA and CoFID suites pin theirs: exact values, fingerprint,
 * licence gate — and the wave's bar, tested.
 *
 * M-282 (2026-12-02): the Canadian food wave extends the set from 3
 * to 43 foods — the full defensible curated SNAP-CAN set (the census
 * and gates are recorded in scripts/nutrition-cnf-wave-pins.mjs).
 * The M-230 assertions below stay scoped to the original three: the
 * high-protein bar was that wave's scope, and the wave foods are
 * pinned on their own terms — complete panels, exact values on a
 * per-family sample, honest classification (the turkey set IS flesh,
 * and says so).
 */

const EXPECTED: Record<
  string,
  { name: string; per100g: Record<string, number>; group: string; containsDairy: boolean }
> = {
  "cnf-6995": {
    name: "Yogourt (yogurt), fresh cheese-type (quark), fat free, plain, unsalted",
    per100g: {
      kcal: 64, proteinG: 11.23, carbsG: 3.49, fatG: 0.239, fibreG: 0,
      sodiumMg: 34, potassiumMg: 146, magnesiumMg: 11, calciumMg: 121, ironMg: 0.12, vitaminCMg: 0,
    },
    group: "dairy",
    containsDairy: true,
  },
  "cnf-6999": {
    name: "Kefir, plain, low fat (0.5-1.9% M.F.)",
    per100g: {
      kcal: 37, proteinG: 3.09, carbsG: 3, fatG: 1.42, fibreG: 0,
      sodiumMg: 38, potassiumMg: 154, magnesiumMg: 10, calciumMg: 107, ironMg: 0.09, vitaminCMg: 1.5,
    },
    group: "dairy",
    containsDairy: true,
  },
  "cnf-6330": {
    name: "Plant-based beverage, soy beverage, plain, unsweetened, fortified, refrigerated and/or shelf-stable",
    per100g: {
      kcal: 32, proteinG: 2.73, carbsG: 2.25, fatG: 1.39, fibreG: 0.6,
      sodiumMg: 26, potassiumMg: 131, magnesiumMg: 19, calciumMg: 113, ironMg: 0.53, vitaminCMg: 0.22,
    },
    group: "pulses_legumes",
    containsDairy: false,
  },
};

describe("the CNF reference set (M-230, extended M-282)", () => {
  it("ships 43 foods, parsed whole by the strict N1 parser", () => {
    expect(CNF_REFERENCE_FOODS_RAW.length).toBe(43);
    expect(CNF_REFERENCE_FOODS.length).toBe(CNF_REFERENCE_FOODS_RAW.length);
    /* The M-230 three are all still here, unchanged. */
    for (const id of Object.keys(EXPECTED)) {
      expect(findCnfReference(id), id).not.toBeNull();
    }
  });

  it("carries the CNF's exact published values for every M-230 pick, per 100 g", () => {
    for (const [id, expected] of Object.entries(EXPECTED)) {
      const food = findCnfReference(id)!;
      expect(food.name, id).toBe(expected.name);
      expect(food.per100g, id).toEqual(expected.per100g);
      /* The CNF panel ships no portion rows for these foods: no
         servings are invented for them. */
      expect(food.servings, id).toEqual([]);
    }
  });

  it("clears the M-230 bar, scoped to the M-230 three: high protein, whole foods, nothing sweetened", () => {
    for (const id of Object.keys(EXPECTED)) {
      const food = findCnfReference(id)!;
      const { proteinG, kcal } = food.per100g;
      const proteinShare = (proteinG * 4) / kcal;
      /* Quark clears the 10 g line outright. Kefir and the soy beverage
         are drinks: protein provides ~33% and ~34% of their energy —
         protein-forward by design, and the soy beverage is the CNF's
         explicitly unsweetened row. */
      expect(proteinG >= 10 || proteinShare >= 0.2, food.id).toBe(true);
      expect(food.classification.isFlesh, food.id).toBe(false);
    }
    expect(findCnfReference("cnf-6330")!.name).toContain("unsweetened");
  });

  /* M-282: the Canadian wave's own pins. The generator pins every
     wave value against the CNF's CSVs and the fingerprint below pins
     the whole set; this block pins the wave's shape — 40 foods, each
     with a complete 11-nutrient panel — plus exact values for one
     food per family and the classification facts that matter. */
  it("the M-282 wave: 40 foods, each with a complete CNF panel and no invented servings", () => {
    const wave = CNF_REFERENCE_FOODS.filter((f) => !(f.id in EXPECTED));
    expect(wave.length).toBe(40);
    const fields = [
      "kcal", "proteinG", "carbsG", "fatG", "fibreG", "sodiumMg",
      "potassiumMg", "magnesiumMg", "calciumMg", "ironMg", "vitaminCMg",
    ];
    for (const food of wave) {
      for (const field of fields) {
        expect(typeof food.per100g[field as keyof typeof food.per100g], `${food.id} ${field}`).toBe("number");
      }
      expect(food.servings, food.id).toEqual([]);
      expect(food.provenance.kind, food.id).toBe("cnf");
      expect(food.curation!.shelves.length, food.id).toBeGreaterThanOrEqual(1);
    }
  });

  it("the M-282 wave: exact published values, one food per family", () => {
    const samples: Record<string, Record<string, number>> = {
      "cnf-28": { kcal: 310, proteinG: 6.59, carbsG: 8.3, fatG: 28.461, fibreG: 0, sodiumMg: 422, potassiumMg: 237, magnesiumMg: 16, calciumMg: 131, ironMg: 0.19, vitaminCMg: 0 },
      "cnf-715": { kcal: 172, proteinG: 31.105, carbsG: 0, fatG: 4.361, fibreG: 0, sodiumMg: 48.151, potassiumMg: 347.932, magnesiumMg: 20.077, calciumMg: 6.243, ironMg: 0.338, vitaminCMg: 0 },
      "cnf-4446": { kcal: 368, proteinG: 9.461, carbsG: 74.79, fatG: 2.549, fibreG: 2.964, sodiumMg: 0.494, potassiumMg: 130.39, magnesiumMg: 26.364, calciumMg: 20.75, ironMg: 5.155, vitaminCMg: 0 },
      "cnf-464": { kcal: 849, proteinG: 0, carbsG: 0, fatG: 96, fibreG: 0, sodiumMg: 0, potassiumMg: 0, magnesiumMg: 0, calciumMg: 0, ironMg: 0, vitaminCMg: 0 },
      "cnf-72": { kcal: 56, proteinG: 3.22, carbsG: 4, fatG: 3.092, fibreG: 0, sodiumMg: 32, potassiumMg: 179, magnesiumMg: 12, calciumMg: 91, ironMg: 0.21, vitaminCMg: 1.3 },
    };
    for (const [id, per100g] of Object.entries(samples)) {
      expect(findCnfReference(id)!.per100g, id).toEqual(per100g);
    }
  });

  it("the M-282 wave: classification and preparation state the facts", () => {
    /* The turkey set is flesh and says so — a vegetarian pattern
       must be able to exclude it. */
    for (const id of ["cnf-688", "cnf-690", "cnf-715", "cnf-6873"]) {
      const food = findCnfReference(id)!;
      expect(food.classification.isFlesh, id).toBe(true);
      expect(food.classification.isFish, id).toBe(false);
      expect(food.classification.containsDairy, id).toBe(false);
    }
    expect(findCnfReference("cnf-715")!.preparation).toEqual({ state: "roasted" });
    expect(findCnfReference("cnf-690")!.preparation).toEqual({ state: "as_purchased" });
    /* Cake flour is a dry staple: the raw basis, like every flour. */
    expect(findCnfReference("cnf-4446")!.preparation).toEqual({ state: "raw" });
    expect(findCnfReference("cnf-4446")!.classification.group).toBe("cereals_grains");
    /* Soy yogurt groups with the pulses, like the soy beverage;
       coconut and hemp beverages with the nuts and seeds. */
    expect(findCnfReference("cnf-6987")!.classification.group).toBe("pulses_legumes");
    expect(findCnfReference("cnf-6987")!.classification.containsDairy).toBe(false);
    expect(findCnfReference("cnf-7479")!.classification.group).toBe("nuts_seeds");
    expect(findCnfReference("cnf-7807")!.classification.group).toBe("nuts_seeds");
    expect(findCnfReference("cnf-72")!.classification.group).toBe("dairy");
  });

  it("is labelled with its real source — the word USDA appears nowhere on these foods", () => {
    for (const food of CNF_REFERENCE_FOODS) {
      expect(food.provenance.kind).toBe("cnf");
      expect(food.provenance.label).toBe("Canadian Nutrient File (Health Canada)");
      expect(provenanceLabel(food.provenance)).toBe("Canadian Nutrient File (Health Canada)");
      const stamp = cnfDataStamp(food)!;
      expect(stamp).toBe(
        `Canadian Nutrient File · Health Canada · 2026 files · retrieved ${CNF_REFERENCE_RETRIEVED_ON}`,
      );
      for (const surface of [food.id, food.name, food.provenance.label, stamp]) {
        expect(surface, food.id).not.toContain("USDA");
      }
    }
    expect(foodDisplayName(findCnfReference("cnf-6995")!)).toEqual({
      en: "Quark",
      hindi: "क्वार्क",
    });
    expect(foodDisplayName(findCnfReference("cnf-6330")!)).toEqual({
      en: "Soya milk (unsweetened)",
      hindi: "सोया दूध",
    });
  });

  it("is classified and based like the foods they are", () => {
    for (const [id, expected] of Object.entries(EXPECTED)) {
      const food = findCnfReference(id)!;
      expect(food.classification.group, id).toBe(expected.group);
      expect(food.classification.containsDairy, id).toBe(expected.containsDairy);
      expect(food.classification.containsEgg, id).toBe(false);
      expect(food.classification.isFlesh, id).toBe(false);
      expect(food.classification.isFish, id).toBe(false);
      expect(food.preparation, id).toEqual({ state: "as_purchased" });
    }
  });

  it("carries the content fingerprint of exactly the data it ships", () => {
    const fingerprint = createHash("sha256")
      .update(canonicalise(CNF_REFERENCE_FOODS), "utf8")
      .digest("hex");
    expect(fingerprint).toBe(CNF_REFERENCE_FINGERPRINT);
  });

  it("the fingerprint is tamper-evident: a single changed value breaks it", () => {
    const quark = findCnfReference("cnf-6995")!;
    const tampered = [{ ...quark, per100g: { ...quark.per100g, proteinG: 3.5 } }];
    const fingerprint = createHash("sha256").update(canonicalise(tampered), "utf8").digest("hex");
    expect(fingerprint).not.toBe(CNF_REFERENCE_FINGERPRINT);
  });

  it("the version stamp names the dataset, the licence and the release", () => {
    expect(CNF_REFERENCE_VERSION.dataset).toBe("Canadian Nutrient File (CNF)");
    expect(CNF_REFERENCE_VERSION.licence).toBe("Open Government Licence – Canada v2.0");
    expect(CNF_REFERENCE_VERSION.releases).toBe("2026 files (open.canada.ca)");
    expect(CNF_REFERENCE_VERSION.retrievedOn).toBe(CNF_REFERENCE_RETRIEVED_ON);
    expect(CNF_REFERENCE_VERSION.fingerprint).toBe(CNF_REFERENCE_FINGERPRINT);
    expect(cnfDatasetVersionLine()).toContain("fingerprint f0f23db7");
  });

  it("passes the licence gate through the registry, honestly derived", () => {
    expect(registrySourceGate("ca-cnf-2026")).toBe(true);
    for (const food of CNF_REFERENCE_FOODS) {
      expect(referenceProvenanceGate(food.provenance), food.id).toBe(true);
    }
    const source = CATALOG.sources.find((s) => s.id === "ca-cnf-2026")!;
    expect(source.license).toBe("ogl-canada-2.0");
    /* The row's stored answer and the licence's derived answer agree. */
    expect(source.productUseAllowed).toBe(productUseAllowed(source.license));
    expect(source.productUseAllowed).toBe(true);
  });

  it("joins the combined library without touching the USDA set", () => {
    /* W7 (M-273, 2026-11-29): the USDA set grew 158 → 1,158 with the
       1,000-food wave; M-282 (2026-12-02) grows this set 3 → 43, so
       the combined library is 1,208. */
    expect(USDA_REFERENCE_FOODS.length).toBe(1158);
    expect(USDA_REFERENCE_FOODS.every((f) => f.provenance.kind === "usda")).toBe(true);
    expect(REFERENCE_FOODS.length).toBe(1208);
    expect(findReferenceFood("cnf-6995")?.provenance.kind).toBe("cnf");
    expect(findReferenceFood("cnf-7743")?.provenance.kind).toBe("cnf");
    expect(searchReferenceFoods("quark")[0]?.id).toBe("cnf-6995");
    expect(searchReferenceFoods("kefir")[0]?.id).toBe("cnf-6999");
    expect(searchReferenceFoods("bocconcini")[0]?.id).toBe("cnf-7743");
    /* The stamp dispatch keeps each set's own name on its own foods. */
    const quark = findCnfReference("cnf-6995")!;
    expect(referenceDataStamp(quark)).toBe(cnfDataStamp(quark));
    expect(referenceDataStamp(USDA_REFERENCE_FOODS[0]!)).toContain("USDA FoodData Central");
  });
});
