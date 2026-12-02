/**
 * Module 06 acceptance (Nutrition Intelligence spec §4.4, §12.1 #4):
 * the preparation-basis pass.
 *
 * The rule under test: a raw/dry-basis food record — dry pulses, dry
 * grains, flours, whose per-100 g values describe an ingredient cooked
 * from dry — is never presented as a portion to eat. Not as a composed
 * suggestion, not as a top-up, not as a swap candidate. It remains
 * searchable, loggable, and a dish ingredient (a recipe's lines are
 * quantities a method cooks). Yield-based cooked conversion is NOT
 * pinned here because it does not exist yet: its factors wait on
 * source verification (spec §4.2), and an unsourced factor is not
 * shipped.
 */
import { describe, expect, it } from "vitest";

import {
  DIETARY_PATTERNS,
  EMPTY_CONSTRAINTS,
  EMPTY_DIETARY,
  emptyProfile,
  toSafetyInput,
  type DietaryPattern,
  type HealthProfile,
} from "@/lib/vitalis/domain/profile";
import { observation } from "@/lib/vitalis/domain/provenance";
import { quantity } from "@/lib/vitalis/domain/units";
import { classifySafety } from "@/lib/vitalis/safety/classify";
import { targetsFor } from "@/lib/vitalis/calc/body";
import { DISH_LIBRARY, findDish } from "./data/dishLibrary";
import { createEntryFromFood } from "./entries";
import { parseFood, parseFoodPreparation } from "./parse";
import { generatePlan, type DailyPlan } from "./plan";
import { PREPARATION_STATES, isRawBasisFood } from "./preparation";
import { swapsFor } from "./swaps";
import type { Food } from "./types";
import { USDA_REFERENCE_FOODS, findUsdaReference } from "./usdaReference";

const NOW = "2026-11-15T03:00:00.000Z";
const PROVENANCE = { source: "user_reported", recordedAt: "2026-06-01T07:00:00Z" } as const;
const BY_ID = new Map(USDA_REFERENCE_FOODS.map((f) => [f.id, f]));

/** The pinned raw-basis set: every dry cereal/flour record and every
 *  dry pulse record in the shipped set. If the data changes, this
 *  fails loudly and a human re-judges the new food's basis — the set
 *  is never silently re-derived from names. */
const RAW_BASIS_IDS = [
  // dry cereals, millets, flours, semolina
  "usda-2512381",
  "usda-2512380",
  "usda-2710825",
  "usda-2346396",
  "usda-2346397",
  "usda-2512379",
  "usda-2710842",
  "usda-2512378",
  "usda-168874",
  "usda-170284",
  "usda-168893",
  "usda-168936",
  "usda-168867",
  "usda-168886",
  "usda-174288",
  "usda-169714",
  "usda-168933",
  /* PF-1 (2026-11-19): vital wheat gluten — a dry flour-family
     powder, cooked from dry like the flours above. */
  "usda-168147",
  // dry pulses & legumes (mature seeds, dry/raw form)
  "usda-2644283",
  "usda-174284",
  "usda-2644282",
  "usda-173734",
  "usda-175193",
  "usda-173745",
  "usda-175199",
  "usda-174270",
  "usda-172436",
  "usda-174256",
  "usda-174259",
  "usda-170419",
  "usda-173758",
  /* PF-1 (2026-11-19): the meat extender — dry textured soy protein,
     soaked and cooked from dry like the dry pulses above. */
  "usda-174268",
  /* W7 (M-273, 2026-11-29): the wave's dry staples and raw flesh —
     dry grains, millets, flours and dry pulses in their raw
     basis, plus the wave's uncooked meats and fish, pinned by
     the same rule (a human re-judges each new food's basis). */
  "usda-1104705",
  "usda-1104766",
  "usda-167829",
  "usda-167833",
  "usda-167837",
  "usda-167839",
  "usda-167889",
  "usda-167895",
  "usda-167901",
  "usda-167907",
  "usda-168234",
  "usda-168238",
  "usda-168242",
  "usda-168246",
  "usda-168249",
  "usda-168251",
  "usda-168286",
  "usda-168305",
  "usda-168314",
  "usda-168316",
  "usda-168361",
  "usda-168381",
  "usda-168607",
  "usda-168656",
  "usda-168660",
  "usda-168734",
  "usda-168872",
  "usda-168885",
  "usda-168888",
  "usda-168892",
  "usda-168896",
  "usda-168915",
  "usda-168937",
  "usda-169565",
  "usda-169699",
  "usda-169713",
  "usda-169722",
  "usda-169726",
  "usda-169738",
  "usda-169739",
  "usda-169741",
  "usda-169745",
  "usda-169747",
  "usda-170682",
  "usda-170685",
  "usda-170687",
  "usda-170688",
  "usda-170804",
  "usda-170831",
  "usda-171057",
  "usda-171060",
  "usda-171077",
  "usda-171111",
  "usda-171116",
  "usda-171194",
  "usda-171195",
  "usda-171231",
  "usda-171456",
  "usda-171458",
  "usda-171509",
  "usda-171654",
  "usda-171661",
  "usda-171664",
  "usda-171667",
  "usda-171949",
  "usda-171950",
  "usda-171951",
  "usda-171952",
  "usda-171953",
  "usda-171967",
  "usda-171968",
  "usda-171969",
  "usda-172128",
  "usda-172396",
  "usda-172410",
  "usda-172423",
  "usda-172564",
  "usda-172565",
  "usda-172566",
  "usda-172598",
  "usda-172601",
  "usda-172602",
  "usda-173623",
  "usda-173634",
  "usda-173641",
  "usda-173727",
  "usda-173737",
  "usda-173738",
  "usda-173741",
  "usda-173742",
  "usda-173744",
  "usda-173747",
  "usda-173748",
  "usda-173749",
  "usda-173751",
  "usda-173754",
  "usda-173760",
  "usda-173791",
  "usda-173800",
  "usda-173801",
  "usda-173845",
  "usda-173851",
  "usda-173853",
  "usda-173855",
  "usda-173904",
  "usda-173920",
  "usda-173965",
  "usda-173969",
  "usda-174048",
  "usda-174182",
  "usda-174184",
  "usda-174186",
  "usda-174188",
  "usda-174192",
  "usda-174252",
  "usda-174254",
  "usda-174255",
  "usda-174285",
  "usda-174421",
  "usda-174465",
  "usda-174467",
  "usda-174468",
  "usda-174469",
  "usda-174770",
  "usda-174772",
  "usda-175165",
  "usda-175186",
  "usda-175188",
  "usda-175189",
  "usda-175190",
  "usda-175192",
  "usda-175195",
  "usda-175196",
  "usda-175201",
  "usda-175202",
  "usda-175204",
  "usda-175205",
  "usda-175206",
  "usda-175208",
  "usda-175210",
  "usda-175238",
  "usda-175250",
  "usda-175292",
  "usda-175293",
  "usda-175294",
  "usda-175296",
  "usda-2003587",
  "usda-2003588",
  "usda-2003589",
  "usda-2261421",
  "usda-2512371",
  "usda-2512372",
  "usda-2514743",
  "usda-2644281",
  "usda-2644284",
  "usda-2646169",
  "usda-2646173",
  "usda-2646174",
  "usda-2646175",
  "usda-2684440",
  "usda-2684446",
  "usda-2710819",
  "usda-2710820",
  "usda-2710827",
  "usda-2710828",
  "usda-2710830",
  "usda-2710839",
  "usda-2710841",
  "usda-2727572",
  "usda-2727573",
  "usda-2727574",
  "usda-330869",
  "usda-334898",
  "usda-334963",
  "usda-335109",
  "usda-789951",
  "usda-790085",
  "usda-790146",
];

describe("preparation · the shipped reference set", () => {
  it("every reference food carries a pinned preparation state (spec §12.1 #4)", () => {
    /* 158 since PF-1 (2026-11-19); 1,158 since W7 (M-273, 2026-11-29)
       added the 1,000-food wave. */
    expect(USDA_REFERENCE_FOODS.length).toBe(1158);
    for (const food of USDA_REFERENCE_FOODS) {
      expect(food.preparation, food.id).toBeDefined();
      expect(PREPARATION_STATES).toContain(food.preparation!.state);
    }
  });

  it("the raw-basis set is exactly the pinned dry staples", () => {
    const raw = USDA_REFERENCE_FOODS.filter(isRawBasisFood)
      .map((f) => f.id)
      .sort();
    expect(raw).toEqual([...RAW_BASIS_IDS].sort());
  });

  it("the four defect records are raw-basis, by name", () => {
    /* The records the owner’s screenshot and the spec (§4.1) name:
       grams of these were presented as portions to eat. */
    for (const name of [
      "Lentils, dry",
      "Mung beans, mature seeds, raw",
      "Peas, green, raw",
      "Beans, black, mature seeds, raw",
    ]) {
      const food = USDA_REFERENCE_FOODS.find((f) => f.name === name)!;
      expect(food, name).toBeDefined();
      expect(isRawBasisFood(food), name).toBe(true);
    }
  });

  it("the top-up set carries no raw-basis staples (spec §4.4 rule 4)", () => {
    /* Top-ups draw on dairy and egg protein foods and on milk/curd and
       nuts/seeds for energy. Their records say "raw" where USDA means
       fresh — portioned as bought, so the basis rule does not bite
       and the top-up layer is unaffected by this pass. */
    for (const id of ["usda-171287", "usda-2346393", "usda-172430", "usda-322892", "usda-330137"]) {
      expect(isRawBasisFood(BY_ID.get(id)!), id).toBe(false);
    }
  });

  it("the cooked soy forms keep their P4 standing: prepared, not dry", () => {
    expect(BY_ID.get("usda-172448")!.preparation!.state).toBe("cooked_unspecified"); // tofu
    expect(BY_ID.get("usda-174272")!.preparation!.state).toBe("cooked_unspecified"); // tempeh
    expect(BY_ID.get("usda-168410")!.preparation!.state).toBe("as_purchased"); // edamame
    for (const id of ["usda-172448", "usda-174272", "usda-168410"]) {
      expect(isRawBasisFood(BY_ID.get(id)!), id).toBe(false);
    }
    /* …while dry soybeans, a dry seed, are raw-basis. */
    expect(isRawBasisFood(BY_ID.get("usda-174270")!)).toBe(true);
  });
});

describe("preparation · isRawBasisFood semantics", () => {
  const food = (partial: Partial<Food>): Food => ({
    id: "x",
    name: "X",
    per100g: { kcal: 100, proteinG: 10, carbsG: 10, fatG: 2 },
    servings: [],
    provenance: { kind: "usda", sourceId: "0", label: "USDA FoodData Central" },
    ...partial,
  });
  const cls = (group: Food["classification"] extends { group: infer G } | undefined ? G : never) => ({
    group,
    containsEgg: false,
    containsDairy: false,
    isFlesh: false,
    isFish: false,
  });

  it("a pinned state decides, whatever the group", () => {
    expect(
      isRawBasisFood(food({ classification: cls("pulses_legumes"), preparation: { state: "as_purchased" } })),
    ).toBe(false);
    expect(
      isRawBasisFood(food({ classification: cls("vegetables"), preparation: { state: "raw" } })),
    ).toBe(true);
    expect(
      isRawBasisFood(food({ classification: cls("pulses_legumes"), preparation: { state: "boiled" } })),
    ).toBe(false);
  });

  it("an unclaimed basis fails safe in the staple groups only", () => {
    /* Spec §4.4 rule 1: state unclaimed for a pulses/grains food is
       treated as raw-basis — in those groups the dry form is the
       default a record describes. Anywhere else, absence is not
       suspicion: a user's own food is served on its own values. */
    expect(isRawBasisFood(food({ classification: cls("pulses_legumes") }))).toBe(true);
    expect(isRawBasisFood(food({ classification: cls("cereals_grains") }))).toBe(true);
    expect(isRawBasisFood(food({ classification: cls("vegetables") }))).toBe(false);
    expect(isRawBasisFood(food({}))).toBe(false);
  });
});

describe("preparation · parser", () => {
  it("parses a pinned basis; a malformed one drops whole, the food survives unclaimed", () => {
    expect(parseFoodPreparation({ state: "raw" })).toEqual({ state: "raw" });
    expect(parseFoodPreparation({ state: "microwaved" })).toBeNull();
    expect(parseFoodPreparation({ state: "raw", yieldToCookedPer100g: 280 })).toEqual({
      state: "raw",
      yieldToCookedPer100g: 280,
    });
    /* A yield outside its sane range is a half-parsed basis — dropped
       whole rather than carried in part. */
    expect(parseFoodPreparation({ state: "raw", yieldToCookedPer100g: 0 })).toBeNull();
    const parsed = parseFood({
      id: "usda-1",
      name: "Some food",
      per100g: { kcal: 100, proteinG: 10, carbsG: 10, fatG: 2 },
      servings: [],
      provenance: { kind: "usda", sourceId: "1", label: "USDA FoodData Central" },
      preparation: { state: "microwaved" },
    });
    expect(parsed).not.toBeNull();
    expect(parsed!.preparation).toBeUndefined();
  });
});

/* ------------------------- generated plans (property) ---------------------- */

function fullProfile(pattern: DietaryPattern | null): HealthProfile {
  return {
    ...emptyProfile("user-1", "2026-06-01T07:00:00Z"),
    ageYears: 30,
    sex: "male",
    height: observation(quantity(178, "cm"), PROVENANCE),
    weight: observation(quantity(80, "kg"), PROVENANCE),
    goal: "maintain",
    activity: "moderate",
    rateKgPerWeek: 0,
    dietary: { ...EMPTY_DIETARY, pattern, mealsPerDay: 3 },
    constraints: {
      ...EMPTY_CONSTRAINTS,
      pregnantOrBreastfeeding: false,
      eatingDisorderHistory: false,
    },
  };
}

function gen(profile: HealthProfile, dishes?: readonly unknown[]): DailyPlan {
  const day = "2026-11-15";
  const safety = classifySafety(toSafetyInput(profile));
  const outcome = generatePlan({
    profile,
    safety,
    gatedOutcome: targetsFor(profile, safety, day),
    fallbackTargets: null,
    foods: USDA_REFERENCE_FOODS,
    ...(dishes ? { dishes: dishes as never } : {}),
    day,
    now: NOW,
    id: "plan-prep",
  });
  if (!outcome.ok) throw new Error(`plan refused: ${JSON.stringify(outcome.refusal)}`);
  return outcome.plan;
}

describe("preparation · no generated plan serves a raw-basis portion", () => {
  const patterns: (DietaryPattern | null)[] = [null, ...DIETARY_PATTERNS];
  for (const pattern of patterns) {
    it(`pattern ${pattern ?? "unanswered"} — layered fallback and dish top-ups alike`, () => {
      for (const dishes of [undefined, DISH_LIBRARY] as const) {
        const plan = gen(fullProfile(pattern), dishes);
        for (const meal of plan.meals) {
          for (const s of meal.suggestions) {
            const food = BY_ID.get(s.foodId);
            expect(food, s.foodId).toBeDefined();
            expect(isRawBasisFood(food!), `${pattern}: ${food!.name}`).toBe(false);
          }
        }
      }
    });
  }

  it("raw-basis foods remain dish ingredients — the recipe path is untouched", () => {
    /* The basis gate binds portions, not recipes: a served dish may
       still be built from dry lentils and raw rice, because its
       method cooks them and its panel is the cooked dish's. */
    const plan = gen(fullProfile("eggetarian"), DISH_LIBRARY);
    const servedDishes = plan.meals.flatMap((m) => m.dishes);
    expect(servedDishes.length).toBeGreaterThan(0);
    const lineFoodIds = servedDishes.flatMap((d) => findDish(d.dishId)!.lines.map((l) => l.foodId));
    expect(lineFoodIds.some((id) => RAW_BASIS_IDS.includes(id))).toBe(true);
  });
});

describe("preparation · the swap surface", () => {
  const logOf = (food: Food, grams: number) => {
    const entry = createEntryFromFood({
      food,
      amount: { grams },
      meal: "lunch",
      day: "2026-11-15",
      source: "search",
      now: NOW,
    });
    if (!entry) throw new Error("entry refused");
    return entry;
  };

  it("never offers a raw-basis candidate — dry soybeans for green peas", () => {
    /* On protein density per kcal, dry soybeans (8.2 g/100 kcal) beat
       green peas (6.7) — before this pass they were the swap. The
       pool here is the raw reference set on purpose: the basis
       judgement is the surface's own, not the caller's. */
    const peas = findUsdaReference("usda-170419")!;
    const entry = logOf(peas, 150);
    const options = swapsFor(entry, peas, USDA_REFERENCE_FOODS, "protein");
    expect(options.length).toBeGreaterThan(0);
    expect(options.some((o) => o.food.id === "usda-174270")).toBe(false);
    for (const option of options) expect(isRawBasisFood(option.food)).toBe(false);
  });

  it("a cereals entry's swaps are never raw-basis (W7: cooked cereals now exist)", () => {
    const rice = findUsdaReference("usda-2512381")!;
    const entry = logOf(rice, 100);
    const options = swapsFor(entry, rice, USDA_REFERENCE_FOODS, "protein");
    /* Before W7 every other cereal record was raw-basis and the
       answer was an empty list. The wave added cooked-basis cereals,
       so swaps exist now — and the invariant that matters still
       holds: no raw-basis candidate is ever offered. */
    expect(options.length).toBeGreaterThan(0);
    for (const option of options) expect(isRawBasisFood(option.food)).toBe(false);
  });
});
