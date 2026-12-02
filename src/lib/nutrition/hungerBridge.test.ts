import { describe, expect, it } from "vitest";
import { REFERENCE_FOODS } from "./referenceFoods";
import { bridgeEligible, curationInputOf } from "./curation";
import { hungerBridgeOptions } from "./hungerBridge";

/* W7 (M-273): the hunger bridge, judged on the real library.
   Every option the helper returns must be a food the derivation
   itself calls bridge-eligible, sized at a pinned serving of
   ≤150 kcal that also fits the day's remaining budget — the
   bridge spends from the day, it never adds to it. */

describe("hunger bridge", () => {
  it("returns only eligible options inside the remaining budget", () => {
    const options = hungerBridgeOptions(REFERENCE_FOODS, { goalProfile: "lose", remainingKcal: 400 });
    expect(options.length).toBeGreaterThan(0);
    expect(options.length).toBeLessThanOrEqual(3);
    for (const option of options) {
      expect(option.food.curation!.moments).toContain("hunger_bridge");
      expect(bridgeEligible(curationInputOf(option.food))).toBe(true);
      expect(option.kcal).toBeLessThanOrEqual(150);
      expect(option.kcal).toBeLessThanOrEqual(400);
      const satiety =
        option.proteinG >= 5 ||
        (option.fibreG !== null && option.fibreG >= 3) ||
        (option.food.per100g.kcal <= 60 && option.grams >= 150);
      expect(satiety, option.food.id).toBe(true);
    }
  });

  it("a nearly-spent day offers only what fits the remainder", () => {
    /* A volume-leg drink (250 ml of an unsweetened infusion at a
       few kcal) honestly fits a 20 kcal remainder — the law is
       that nothing offered ever exceeds the budget left. */
    const options = hungerBridgeOptions(REFERENCE_FOODS, { goalProfile: "lose", remainingKcal: 20 });
    for (const option of options) expect(option.kcal).toBeLessThanOrEqual(20);
  });

  it("gain prefers the protein leg first", () => {
    const options = hungerBridgeOptions(REFERENCE_FOODS, {
      goalProfile: "gain",
      remainingKcal: 500,
      limit: 10,
    });
    expect(options.length).toBeGreaterThan(1);
    expect(options[0]!.leg).toBe("protein");
    const firstNonProtein = options.findIndex((o) => o.leg !== "protein");
    const lastProtein = options.map((o) => o.leg).lastIndexOf("protein");
    if (firstNonProtein !== -1) expect(lastProtein).toBeLessThan(firstNonProtein);
  });

  it("the limit is honoured", () => {
    expect(
      hungerBridgeOptions(REFERENCE_FOODS, { goalProfile: "maintain", remainingKcal: 500, limit: 1 }).length,
    ).toBe(1);
  });
});
