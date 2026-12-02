/**
 * M-244 (research R-2511-04) — the per-meal protein aim.
 *
 * ISSN 2017: 0.25 g/kg per meal. Bloom reads the weight on the
 * engine's OWN protein basis (body.ts: above BMI 23 the basis is
 * the healthy-ceiling weight, 22.9 × height²), recovered from the
 * resolved targets as proteinG ÷ goal band. These tests pin the
 * derivation, including against bodyTargetsOf itself, so a future
 * change to either side fails loudly instead of drifting.
 *
 * M-268 (Grand Phase targets pass): the aim is per-goal — 0.40
 * g/kg for gain and recomp (the even-distribution literature's
 * working figure), the ISSN 0.25 floor kept for lose and
 * maintain — and the bands it divides by moved with body.ts
 * (lose 2.2, gain 1.8).
 */
import { describe, expect, it } from "vitest";
import { bodyTargetsOf, type BodyProfile } from "../health/body";
import { perMealProteinAimG, PER_MEAL_PROTEIN_AIM_G_PER_KG } from "./plan";

function bodyProfile(over: Partial<BodyProfile>): BodyProfile {
  return {
    units: "metric",
    heightCm: 165,
    weightKg: 95,
    targetWeightKg: 60,
    age: 19,
    sex: "male",
    activity: "sedentary",
    goal: "lose",
    rateKgPerWeek: 0.75,
    updatedAt: "2026-11-25T00:00:00.000Z",
    ...over,
  };
}

describe("M-244 · per-meal protein aim (per-goal g/kg on the engine's basis)", () => {
  it("the aims are per-goal: 0.40 for the muscle goals, the ISSN floor for the rest", () => {
    expect(PER_MEAL_PROTEIN_AIM_G_PER_KG).toEqual({
      lose: 0.25,
      gain: 0.4,
      maintain: 0.25,
      recomp: 0.4,
    });
  });

  it("owner-shaped targets: 137 g on the lose band reads a 62.3 kg basis, aim 15.6 g", () => {
    /* M-268 re-pin: the lose band is 2.2 now, so the owner's
       165 cm basis (62.3 kg) carries 137 g, not 112 g.
       137 / 2.2 = 62.3 kg; 62.3 × 0.25 = 15.6 g per main meal —
       the lose AIM is unchanged, because its per-kg figure and
       the basis both held; only the band moved. */
    expect(perMealProteinAimG({ kcal: 1350, proteinG: 137 }, "lose")).toBe(15.6);
  });

  it("each goal band recovers its own basis", () => {
    expect(perMealProteinAimG({ kcal: 2000, proteinG: 140 }, "maintain")).toBe(25);
    /* M-268 re-pin: gain's band is 1.8 and its aim 0.40 —
       144 / 1.8 = 80 kg basis; 80 × 0.40 = 32 g. */
    expect(perMealProteinAimG({ kcal: 2600, proteinG: 144 }, "gain")).toBe(32);
    /* Recomp: 176 / 2.2 = 80 kg basis; 80 × 0.40 = 32 g. */
    expect(perMealProteinAimG({ kcal: 2200, proteinG: 176 }, "recomp")).toBe(32);
  });

  it("agrees with bodyTargetsOf for an overweight profile (reference-weight basis)", () => {
    const targets = bodyTargetsOf(bodyProfile({}), "2026-11-25");
    expect(targets).not.toBeNull();
    /* body.ts basis for 165 cm: 22.9 × 1.65² = 62.3 kg (rounded to
       62.3 in the source); the aim must be that basis × 0.25,
       within the rounding body.ts applies to proteinG first. */
    const aim = perMealProteinAimG(
      { kcal: targets!.calories, proteinG: targets!.proteinG },
      "lose",
    );
    expect(aim).toBeGreaterThanOrEqual(15.4);
    expect(aim).toBeLessThanOrEqual(15.7);
  });

  it("agrees with bodyTargetsOf for a healthy-weight profile (scale-weight basis)", () => {
    const targets = bodyTargetsOf(
      bodyProfile({ weightKg: 60, targetWeightKg: 60, goal: "maintain" }),
      "2026-11-25",
    );
    expect(targets).not.toBeNull();
    /* 60 kg × 1.4 = 84 g protein; basis 60 kg; aim 15 g. */
    expect(targets!.proteinG).toBe(84);
    expect(
      perMealProteinAimG({ kcal: targets!.calories, proteinG: targets!.proteinG }, "maintain"),
    ).toBe(15);
  });
});
