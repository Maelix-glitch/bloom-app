import { describe, expect, it } from "vitest";

import {
  bmiBandOf,
  bmiOf,
  bodyTargetsOf,
  calorieFloor,
  hydrationStatus,
  isBodyReady,
  type BodyProfile,
} from "./body";

const profile: BodyProfile = {
  units: "metric",
  heightCm: 175,
  weightKg: 82,
  targetWeightKg: 70,
  age: 30,
  sex: "female",
  activity: "light",
  goal: "lose",
  rateKgPerWeek: 0.5,
  updatedAt: "",
};

describe("body · BMI", () => {
  it("computes BMI and its band at the Indian-consensus boundaries", () => {
    expect(bmiOf(175, 70)).toBe(22.9);
    expect(bmiBandOf(18.4)).toBe("underweight");
    expect(bmiBandOf(18.5)).toBe("healthy");
    expect(bmiBandOf(22.9)).toBe("healthy");
    /* Misra et al. 2009 / ESI 2022 for Asian Indians (M-219, F-08):
       overweight from 23, obese from 25 — not the WHO 25/30. */
    expect(bmiBandOf(23)).toBe("overweight");
    expect(bmiBandOf(24.9)).toBe("overweight");
    expect(bmiBandOf(25)).toBe("obese");
    expect(bmiBandOf(30)).toBe("obese");
  });

  it("needs a height, a weight and an age before it offers targets", () => {
    expect(isBodyReady({ ...profile, heightCm: null })).toBe(false);
    expect(bodyTargetsOf({ ...profile, age: null }, "2026-10-30")).toBeNull();
  });
});

describe("body · energy and water", () => {
  it("uses Mifflin–St Jeor, activity and the goal rate", () => {
    const targets = bodyTargetsOf(profile, "2026-10-30")!;
    // 10*82 + 6.25*175 - 5*30 - 161 = 1602.75
    expect(targets.bmr).toBe(1603);
    expect(targets.tdee).toBe(Math.round(1603 * 1.375));
    expect(targets.calories).toBe(targets.tdee - 550);
    /* M-219 (F-05): at BMI 26.8 the protein band multiplies the
       healthy-ceiling reference weight (22.9 × 1.75² = 70.1 kg),
       not the 82 kg scale weight. M-268 re-pin: the lose band is
       2.2 g/kg now (ISSN hypocaloric retention), not 1.8. */
    expect(targets.proteinG).toBe(Math.round(70.1 * 2.2));
    /* M-219 (F-07): drinking-water share of EFSA's total-water AI —
       female base 1,500 ml + 150 light-activity allowance. */
    expect(targets.waterMl).toBe(1650);
  });

  it("never recommends eating below the safety floor", () => {
    /* M-268 re-pin: the old fixture (60 kg, stated 1 kg/wk) no
       longer reaches the floor — the 1%-of-body-weight pace cap
       slows it to 0.6 kg/wk first, and its target lands above the
       floor. The floor fixture is now a lighter sedentary profile
       whose capped pace (0.5 kg/wk at 50 kg) still asks for more
       than the floor allows: tdee 1,540 − 550 = 990 < 1,200. */
    const aggressive = bodyTargetsOf(
      { ...profile, weightKg: 50, activity: "sedentary", rateKgPerWeek: 1 },
      "2026-10-30",
    )!;
    expect(aggressive.floorApplied).toBe(true);
    expect(aggressive.calories).toBe(calorieFloor("female"));
  });

  it("projects a goal date only from a real goal weight", () => {
    const targets = bodyTargetsOf(profile, "2026-10-30")!;
    expect(targets.weeksToGoal).toBe(24); // 12 kg at 0.5 kg/week
    expect(targets.goalDate).toBe("2027-04-16");
    expect(bodyTargetsOf({ ...profile, targetWeightKg: null }, "2026-10-30")!.weeksToGoal).toBeNull();
  });

  it("gives recomposition maintenance energy at the highest protein band", () => {
    const recomp = bodyTargetsOf({ ...profile, goal: "recomp" }, "2026-10-30")!;
    const maintain = bodyTargetsOf({ ...profile, goal: "maintain" }, "2026-10-30")!;
    /* Same energy as maintenance — no deficit, no surplus, floor intact. */
    expect(recomp.calories).toBe(recomp.tdee);
    expect(recomp.calories).toBe(maintain.calories);
    expect(recomp.calorieDelta).toBe(0);
    /* 2.2 g/kg on the reference weight — jointly the highest band
       since M-268: lose rose to meet it (a deficit is as
       protein-demanding as recomp), above gain (1.8) and maintain
       (1.4) on the same basis. */
    expect(recomp.proteinG).toBe(Math.round(70.1 * 2.2));
    expect(recomp.proteinG).toBe(bodyTargetsOf(profile, "2026-10-30")!.proteinG);
    expect(recomp.proteinG).toBeGreaterThan(
      bodyTargetsOf({ ...profile, goal: "gain" }, "2026-10-30")!.proteinG,
    );
    expect(recomp.proteinG).toBeGreaterThan(maintain.proteinG);
    /* M-268: recomp carries no delivered pace — the trend
       proposal judges lose/gain only, and maintenance energy is
       not a pace. */
    expect(recomp.expectedRateKgPerWeek).toBeNull();
    /* No scale timeline, even with an explicit goal weight on file; with
       none, the target weight is the current weight, as for maintain. */
    expect(recomp.targetWeightKg).toBe(70);
    expect(recomp.weeksToGoal).toBeNull();
    expect(recomp.goalDate).toBeNull();
    expect(bodyTargetsOf({ ...profile, goal: "recomp", targetWeightKg: null }, "2026-10-30")!.targetWeightKg).toBe(82);
  });

  it("turns water left into glasses, and closes at target", () => {
    const status = hydrationStatus(2700, 1200);
    expect(status.remaining).toBe(1500);
    expect(status.glasses).toBe(6);
    expect(hydrationStatus(2700, 3000).met).toBe(true);
  });
});

describe("body · M-268 targets pass", () => {
  it("caps the loss pace at 1% of body weight per week", () => {
    /* 60 kg, stated 0.75 kg/wk: the flat cap allows it, the
       body-weight cap does not — 1% of 60 kg is 0.6 kg/wk, and
       the deficit is built from the capped pace (tdee 1,902 −
       0.6 × 1,100 = 1,242). A slower stated pace stands: the
       base profile's 0.5 at 82 kg (cap 0.82) is untouched. */
    const capped = bodyTargetsOf(
      { ...profile, weightKg: 60, rateKgPerWeek: 0.75 },
      "2026-10-30",
    )!;
    expect(capped.rateKgPerWeek).toBe(0.6);
    expect(capped.calories).toBe(1242);
    expect(capped.expectedRateKgPerWeek).toBe(0.6);
    const base = bodyTargetsOf(profile, "2026-10-30")!;
    expect(base.rateKgPerWeek).toBe(0.5);
  });

  it("rails the deficit at 40% of estimated needs", () => {
    /* The rail binds in a narrow band: the pace's deficit must
       pass 40% of needs while the floor does not dominate. Female,
       80 kg, 142 cm, 68 y, active: tdee 2,048; the 0.75 pace asks
       825 (40.3%); the floor (1,200) does not bind; the target
       rises to 60% of needs = 1,229 and says which rail held it. */
    const railed = bodyTargetsOf(
      {
        ...profile,
        weightKg: 80,
        heightCm: 142,
        age: 68,
        activity: "active",
        rateKgPerWeek: 0.75,
      },
      "2026-10-30",
    )!;
    expect(railed.tdee).toBe(2048);
    expect(railed.floorApplied).toBe(false);
    expect(railed.deficitCapApplied).toBe(true);
    expect(railed.calories).toBe(1229);
    /* And the base profile's ordinary deficit is not railed. */
    expect(bodyTargetsOf(profile, "2026-10-30")!.deficitCapApplied).toBe(false);
  });

  it("never sets a target below 1,000 kcal, across a profile sweep", () => {
    /* The ICMR-NIN rail's second half: guaranteed by the sex
       floors (1,200 to 1,500), pinned here so a future floor
       change cannot silently break it. */
    for (const sex of ["female", "male", "unspecified"] as const) {
      for (const weightKg of [40, 60, 90, 130]) {
        for (const activity of ["sedentary", "very-active"] as const) {
          const t = bodyTargetsOf(
            { ...profile, sex, weightKg, activity, rateKgPerWeek: 0.75 },
            "2026-10-30",
          )!;
          expect(t.calories).toBeGreaterThanOrEqual(1000);
        }
      }
    }
  });

  it("sets the gain surplus at +15% of maintenance", () => {
    /* Base profile as gain: tdee 2,204 → 2,204 × 1.15 = 2,535,
       not the old pace-derived flat add (2,204 + 550 = 2,754). */
    const gain = bodyTargetsOf({ ...profile, goal: "gain" }, "2026-10-30")!;
    expect(gain.tdee).toBe(2204);
    expect(gain.calories).toBe(2535);
    expect(gain.calorieDelta).toBe(331);
    expect(gain.proteinG).toBe(Math.round(70.1 * 1.8));
    /* The delivered pace the trend proposal judges against:
       331 × 7 / 7,700 = 0.3 kg/wk. */
    expect(gain.expectedRateKgPerWeek).toBe(0.3);
  });

  it("adds the hot-day allowance after the water clamp, only when switched on", () => {
    /* Off by default: the base profile's figure is unchanged. */
    expect(bodyTargetsOf(profile, "2026-10-30")!.waterMl).toBe(1650);
    /* On: exactly +500 ml on the same profile. */
    expect(bodyTargetsOf(profile, "2026-10-30", { heatAllowance: true })!.waterMl).toBe(2150);
    /* After the clamp, not into it: the largest base + bonus
       (male, very active: 1,900 + 700 = 2,600) rises to 3,100 —
       the allowance is never silently eaten by the 3,000 cap. */
    const maxed = bodyTargetsOf(
      { ...profile, sex: "male", activity: "very-active" },
      "2026-10-30",
      { heatAllowance: true },
    )!;
    expect(maxed.waterMl).toBe(3100);
  });
});
