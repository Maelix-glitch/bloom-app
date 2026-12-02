/**
 * Canadian food wave pins (M-282, 2026-12-02) — 40 additional CNF foods.
 *
 * Produced by a census of the Canadian Nutrient File 2026 download
 * (open.canada.ca dataset 1b6139bd) under the licence verified for
 * this set: the Open Government Licence – Canada v2.0 (see the header
 * of scripts/nutrition-cnf-reference.mjs). The census examined all
 * 5,993 CNF foods; the wave's scope is Food Source Code 37
 * (SNAP-CAN, Health Canada's own Sampling and Analysis Program) —
 * 1,019 foods, the same source pin M-230 set. The other source codes
 * are USDA-derived (0/1/3/4/6/10/11/12), manufacturer-supplied (26),
 * recipe compilations (35), or older/other compilations (9/20/23/24/
 * 28): none is shipped as a CNF reference food.
 *
 * From the 1,019, the wave's gates removed, in order:
 *   - 651 in whole CNF groups the library does not ship as reference
 *     foods (Baked Products 188, Babyfoods 98, Sausages and Luncheon
 *     meats 105, Soups/Sauces/Gravies 96, Mixed Dishes 93, Breakfast
 *     cereals 71 — the W7 USDA scan excluded the same classes;
 *     breakfast cereals here are all branded products, and branded
 *     records never ship);
 *   - 120 formulated or flavoured products (energy drinks, vitamin
 *     waters, flavoured yogurts and milks, processed cheese products,
 *     cheese blends/strings/spreads, milkshakes, eggnog, a meal
 *     replacement, a brand-named cheese);
 *   - 3 already shipped by M-230 (codes 6330, 6995, 6999);
 *   - 205 duplicates and family variants: a CNF record that is the
 *     same food in the same form as a library record is a duplicate
 *     however its values differ (brick, brie, cheddar, gouda,
 *     mozzarella, parmesan, provolone, ricotta, swiss, feta and goat
 *     cheeses; whole/2%/1%/skim cow milk; whole-wheat and
 *     all-purpose flour; plain nonfat and Greek yogurts; rice,
 *     almond and soy beverages); a form the library lacks was kept
 *     only when its protein or fat sits at least 15% AND at least
 *     1 g/100 g away from the nearest library form (the W7 family
 *     rule), and within the CNF pool the turkey cut grid collapses
 *     to the all-classes representative of each kept cut/form.
 *   40 foods remain. Every one carries a complete 11-nutrient CNF
 *   panel; every one derives at least one goal shelf from its own
 *   values (shelves are DERIVED in the generator, never pinned here).
 *
 * Values below are pinned exactly as CNF publishes them, like the
 * M-230 set: if a future CNF release changes a value, generation
 * fails and a human re-checks the pick. Classification, preparation
 * and curation (kind / moments / comboRoles) are pinned identity
 * facts, derived by the same mechanical rules as the M-230 set:
 * group from the food's identity, moments by kind/group, roles by
 * the food's own values and group (protein_anchor at protein
 * density >= 3 g/100 kcal, iron_source at iron >= 2 mg/100 g,
 * vitamin_c_source at vitamin C >= 20 mg/100 g, calcium_source at
 * calcium >= 50 mg/100 g, fat_carrier for fats_oils / nuts_seeds
 * foods, slow_protein for dairy at >= 3 g protein/100 g, the group
 * roles cereal / pulse). No hunger_bridge moment is pinned: the CNF
 * panel ships no portions, so no CNF food can be bridge-sized.
 */

export const CNF_WAVE_PICKS = [
  { code: 28, expect: "Cheese, cream cheese product, plain" },
  { code: 72, expect: "Milk, fluid, goat, whole, vitamin d and folic acid added, 3.25% M.F." },
  { code: 464, expect: "Animal fat, lard (pork)" },
  { code: 688, expect: "Turkey, all classes, meat and skin, raw" },
  { code: 689, expect: "Turkey, all classes, meat and skin, roasted" },
  { code: 690, expect: "Turkey, all classes, meat only, raw" },
  { code: 691, expect: "Turkey, all classes, meat only, roasted" },
  { code: 710, expect: "Turkey, all classes, dark meat only, raw" },
  { code: 711, expect: "Turkey, all classes, dark meat only, roasted" },
  { code: 714, expect: "Turkey, all classes, breast, meat and skin, raw" },
  { code: 715, expect: "Turkey, all classes, breast, meat and skin, roasted" },
  { code: 718, expect: "Turkey, all classes, wing, meat and skin, raw" },
  { code: 719, expect: "Turkey, all classes, wing, meat and skin, roasted" },
  { code: 4446, expect: "Grains, wheat flour, white, cake flour" },
  { code: 5299, expect: "Cream, sour, light" },
  { code: 5563, expect: "Cheese, cream cheese product, plain, light" },
  { code: 6866, expect: "Turkey, all classes, leg, meat only, raw" },
  { code: 6873, expect: "Turkey, all classes, leg, meat only, roasted" },
  { code: 6961, expect: "Yogourt (yogurt), 2-3.9% M.F., plain" },
  { code: 6975, expect: "Yogourt (yogurt), rich/Mediterranean style, 6-9% M.F., plain" },
  { code: 6987, expect: "Yogourt (yogurt), soy, plain" },
  { code: 7024, expect: "Milk, fluid, buttermilk, whole, 3.25% M.F." },
  { code: 7121, expect: "Yogourt (yogurt), goat, plain" },
  { code: 7463, expect: "Margarine, tub, non-hydrogenated, canola oil (includes some sunflower oil)" },
  { code: 7475, expect: "Margarine, tub, non-hydrogenated, canola oil (includes some sunflower oil), Calorie-reduced" },
  { code: 7479, expect: "Plant-based beverage, coconut beverage, plain, unsweetened, fortified, refrigerated" },
  { code: 7719, expect: "Milk, fluid, goat, vitamin A, D and folic acid added, 2% M.F." },
  { code: 7732, expect: "Cheese, asiago" },
  { code: 7743, expect: "Cheese, bocconcini" },
  { code: 7744, expect: "Cheese, bocconcini, light" },
  { code: 7745, expect: "Cheese, curds" },
  { code: 7753, expect: "Cheese, edam, mini wheel, light" },
  { code: 7754, expect: "Cheese, feta, light" },
  { code: 7755, expect: "Cheese, friulano" },
  { code: 7757, expect: "Cheese, havarti" },
  { code: 7758, expect: "Cheese, havarti, light" },
  { code: 7762, expect: "Cheese, oka, with rind" },
  { code: 7766, expect: "Cheese, swiss, light" },
  { code: 7785, expect: "Shortening, household, all-vegetable, soybean oil and hydrogenated palm oil" },
  { code: 7807, expect: "Plant-based beverage, hemp beverage, plain, unsweetened, calcium-fortified, shelf-stable" },
];

export const CNF_WAVE_VALUES = {
  28: { kcal: 310, proteinG: 6.59, carbsG: 8.3, fatG: 28.461, fibreG: 0, sodiumMg: 422, potassiumMg: 237, magnesiumMg: 16, calciumMg: 131, ironMg: 0.19, vitaminCMg: 0 },
  72: { kcal: 56, proteinG: 3.22, carbsG: 4, fatG: 3.092, fibreG: 0, sodiumMg: 32, potassiumMg: 179, magnesiumMg: 12, calciumMg: 91, ironMg: 0.21, vitaminCMg: 1.3 },
  464: { kcal: 849, proteinG: 0, carbsG: 0, fatG: 96, fibreG: 0, sodiumMg: 0, potassiumMg: 0, magnesiumMg: 0, calciumMg: 0, ironMg: 0, vitaminCMg: 0 },
  688: { kcal: 143, proteinG: 20.939, carbsG: 0, fatG: 5.954, fibreG: 0, sodiumMg: 54.138, potassiumMg: 302.249, magnesiumMg: 16.03, calciumMg: 5.339, ironMg: 0.415, vitaminCMg: 0 },
  689: { kcal: 192, proteinG: 29.916, carbsG: 0, fatG: 7.097, fibreG: 0, sodiumMg: 62.509, potassiumMg: 312.149, magnesiumMg: 17.739, calciumMg: 8.6, ironMg: 0.578, vitaminCMg: 0 },
  690: { kcal: 116, proteinG: 21.595, carbsG: 0, fatG: 2.716, fibreG: 0, sodiumMg: 55.956, potassiumMg: 316.735, magnesiumMg: 16.956, calciumMg: 5.475, ironMg: 0.433, vitaminCMg: 0 },
  691: { kcal: 175, proteinG: 30.77, carbsG: 0, fatG: 4.872, fibreG: 0, sodiumMg: 61.538, potassiumMg: 317.569, magnesiumMg: 18.347, calciumMg: 8.323, ironMg: 0.601, vitaminCMg: 0 },
  710: { kcal: 127, proteinG: 19.405, carbsG: 0, fatG: 4.938, fibreG: 0, sodiumMg: 68.195, potassiumMg: 293.879, magnesiumMg: 14.356, calciumMg: 5.736, ironMg: 0.654, vitaminCMg: 0 },
  711: { kcal: 196, proteinG: 29.187, carbsG: 0, fatG: 7.901, fibreG: 0, sodiumMg: 78.301, potassiumMg: 283.033, magnesiumMg: 16.302, calciumMg: 11.198, ironMg: 1.001, vitaminCMg: 0 },
  714: { kcal: 129, proteinG: 22.832, carbsG: 0, fatG: 3.482, fibreG: 0, sodiumMg: 68.583, potassiumMg: 284.161, magnesiumMg: 13.356, calciumMg: 5.74, ironMg: 0.638, vitaminCMg: 0 },
  715: { kcal: 172, proteinG: 31.105, carbsG: 0, fatG: 4.361, fibreG: 0, sodiumMg: 48.151, potassiumMg: 347.932, magnesiumMg: 20.077, calciumMg: 6.243, ironMg: 0.338, vitaminCMg: 0 },
  718: { kcal: 168, proteinG: 20.187, carbsG: 0, fatG: 9.482, fibreG: 0, sodiumMg: 60.617, potassiumMg: 223.124, magnesiumMg: 13.732, calciumMg: 7.212, ironMg: 0.302, vitaminCMg: 0 },
  719: { kcal: 220, proteinG: 29.624, carbsG: 0, fatG: 10.364, fibreG: 0, sodiumMg: 77.278, potassiumMg: 256.994, magnesiumMg: 13.407, calciumMg: 10.531, ironMg: 0.496, vitaminCMg: 0 },
  4446: { kcal: 368, proteinG: 9.461, carbsG: 74.79, fatG: 2.549, fibreG: 2.964, sodiumMg: 0.494, potassiumMg: 130.39, magnesiumMg: 26.364, calciumMg: 20.75, ironMg: 5.155, vitaminCMg: 0 },
  5299: { kcal: 85, proteinG: 4.69, carbsG: 8.88, fatG: 3.44, fibreG: 0, sodiumMg: 106, potassiumMg: 242, magnesiumMg: 15, calciumMg: 158, ironMg: 0.11, vitaminCMg: 0.9 },
  5563: { kcal: 196, proteinG: 8.61, carbsG: 7.64, fatG: 14.714, fibreG: 0, sodiumMg: 472, potassiumMg: 272, magnesiumMg: 19, calciumMg: 163, ironMg: 0.52, vitaminCMg: 0 },
  6866: { kcal: 126, proteinG: 19.347, carbsG: 0, fatG: 4.783, fibreG: 0, sodiumMg: 66.445, potassiumMg: 301.917, magnesiumMg: 14.398, calciumMg: 4.922, ironMg: 0.669, vitaminCMg: 0 },
  6873: { kcal: 189, proteinG: 29.267, carbsG: 0, fatG: 7.145, fibreG: 0, sodiumMg: 76.379, potassiumMg: 293.398, magnesiumMg: 16.968, calciumMg: 8.665, ironMg: 1.057, vitaminCMg: 0 },
  6961: { kcal: 50, proteinG: 4.6, carbsG: 3.4, fatG: 1.98, fibreG: 0, sodiumMg: 40, potassiumMg: 174, magnesiumMg: 11, calciumMg: 147, ironMg: 0.12, vitaminCMg: 0.5 },
  6975: { kcal: 114, proteinG: 4.25, carbsG: 6.53, fatG: 8.08, fibreG: 0, sodiumMg: 39, potassiumMg: 174, magnesiumMg: 11, calciumMg: 132, ironMg: 0.29, vitaminCMg: 0.5 },
  6987: { kcal: 68, proteinG: 3.72, carbsG: 9.78, fatG: 1.65, fibreG: 1.33, sodiumMg: 8, potassiumMg: 176, magnesiumMg: 25, calciumMg: 67, ironMg: 0.8, vitaminCMg: 45 },
  7024: { kcal: 55, proteinG: 3.15, carbsG: 3, fatG: 3.388, fibreG: 0, sodiumMg: 86, potassiumMg: 162, magnesiumMg: 12, calciumMg: 125, ironMg: 0.08, vitaminCMg: 0 },
  7121: { kcal: 74, proteinG: 6.38, carbsG: 6.52, fatG: 2.41, fibreG: 0, sodiumMg: 31, potassiumMg: 178, magnesiumMg: 18, calciumMg: 194, ironMg: 0.11, vitaminCMg: 0 },
  7463: { kcal: 716, proteinG: 0.22, carbsG: 0.64, fatG: 80.65, fibreG: 0, sodiumMg: 631, potassiumMg: 44, magnesiumMg: 0.9, calciumMg: 10, ironMg: 0, vitaminCMg: 0.1 },
  7475: { kcal: 351, proteinG: 0.02, carbsG: 0.53, fatG: 39.44, fibreG: 0, sodiumMg: 588, potassiumMg: 50, magnesiumMg: 1.4, calciumMg: 12, ironMg: 0, vitaminCMg: 0 },
  7479: { kcal: 22, proteinG: 0.09, carbsG: 2.79, fatG: 1.16, fibreG: 0, sodiumMg: 10, potassiumMg: 11, magnesiumMg: 4, calciumMg: 151, ironMg: 0.26, vitaminCMg: 0 },
  7719: { kcal: 42, proteinG: 3.42, carbsG: 3.61, fatG: 1.523, fibreG: 0, sodiumMg: 41, potassiumMg: 193, magnesiumMg: 13, calciumMg: 106, ironMg: 0.09, vitaminCMg: 1.3 },
  7732: { kcal: 405, proteinG: 25.48, carbsG: 3.47, fatG: 32.153, fibreG: 0, sodiumMg: 904, potassiumMg: 76, magnesiumMg: 31, calciumMg: 809, ironMg: 1.35, vitaminCMg: 0 },
  7743: { kcal: 325, proteinG: 18.82, carbsG: 2.96, fatG: 26.515, fibreG: 0, sodiumMg: 6, potassiumMg: 24, magnesiumMg: 11, calciumMg: 426, ironMg: 0.63, vitaminCMg: 0 },
  7744: { kcal: 248, proteinG: 23.48, carbsG: 3.04, fatG: 15.446, fibreG: 0, sodiumMg: 5, potassiumMg: 33, magnesiumMg: 14, calciumMg: 612, ironMg: 0.92, vitaminCMg: 0 },
  7745: { kcal: 375, proteinG: 22.59, carbsG: 2.51, fatG: 30.562, fibreG: 0, sodiumMg: 701, potassiumMg: 88, magnesiumMg: 26, calciumMg: 730, ironMg: 1.2, vitaminCMg: 0 },
  7753: { kcal: 253, proteinG: 26.94, carbsG: 2.857, fatG: 14.413, fibreG: 0, sodiumMg: 743, potassiumMg: 95, magnesiumMg: 32, calciumMg: 801, ironMg: 0.91, vitaminCMg: 0 },
  7754: { kcal: 213, proteinG: 20.76, carbsG: 1.56, fatG: 13.419, fibreG: 0, sodiumMg: 1439, potassiumMg: 38, magnesiumMg: 8, calciumMg: 352, ironMg: 0.51, vitaminCMg: 0 },
  7755: { kcal: 399, proteinG: 24.92, carbsG: 4.75, fatG: 31.168, fibreG: 0, sodiumMg: 796, potassiumMg: 80, magnesiumMg: 31, calciumMg: 792, ironMg: 0.8, vitaminCMg: 0 },
  7757: { kcal: 396, proteinG: 22.05, carbsG: 2.58, fatG: 33.246, fibreG: 0, sodiumMg: 713, potassiumMg: 61, magnesiumMg: 27, calciumMg: 687, ironMg: 1.22, vitaminCMg: 0 },
  7758: { kcal: 338, proteinG: 25.09, carbsG: 9.24, fatG: 22.239, fibreG: 0, sodiumMg: 779, potassiumMg: 64, magnesiumMg: 27, calciumMg: 840, ironMg: 1.44, vitaminCMg: 0 },
  7762: { kcal: 392, proteinG: 23.18, carbsG: 5.85, fatG: 30.788, fibreG: 0, sodiumMg: 674, potassiumMg: 59, magnesiumMg: 30, calciumMg: 742, ironMg: 0.75, vitaminCMg: 0 },
  7766: { kcal: 311, proteinG: 32.12, carbsG: 7.21, fatG: 16.639, fibreG: 0, sodiumMg: 413, potassiumMg: 59, magnesiumMg: 29, calciumMg: 923, ironMg: 0.9, vitaminCMg: 0 },
  7785: { kcal: 863, proteinG: 0, carbsG: 3.27, fatG: 96.16409, fibreG: 0, sodiumMg: 0, potassiumMg: 0, magnesiumMg: 0, calciumMg: 0, ironMg: 0, vitaminCMg: 0 },
  7807: { kcal: 48, proteinG: 0.22, carbsG: 7.88, fatG: 1.7, fibreG: 0, sodiumMg: 23, potassiumMg: 19, magnesiumMg: 11, calciumMg: 134, ironMg: 0.3, vitaminCMg: 0 },
};

export const CNF_WAVE_CLASSIFICATION = {
  28: { group: "dairy", containsEgg: false, containsDairy: true, isFlesh: false, isFish: false },
  72: { group: "dairy", containsEgg: false, containsDairy: true, isFlesh: false, isFish: false },
  464: { group: "fats_oils", containsEgg: false, containsDairy: false, isFlesh: false, isFish: false },
  688: { group: "other", containsEgg: false, containsDairy: false, isFlesh: true, isFish: false },
  689: { group: "other", containsEgg: false, containsDairy: false, isFlesh: true, isFish: false },
  690: { group: "other", containsEgg: false, containsDairy: false, isFlesh: true, isFish: false },
  691: { group: "other", containsEgg: false, containsDairy: false, isFlesh: true, isFish: false },
  710: { group: "other", containsEgg: false, containsDairy: false, isFlesh: true, isFish: false },
  711: { group: "other", containsEgg: false, containsDairy: false, isFlesh: true, isFish: false },
  714: { group: "other", containsEgg: false, containsDairy: false, isFlesh: true, isFish: false },
  715: { group: "other", containsEgg: false, containsDairy: false, isFlesh: true, isFish: false },
  718: { group: "other", containsEgg: false, containsDairy: false, isFlesh: true, isFish: false },
  719: { group: "other", containsEgg: false, containsDairy: false, isFlesh: true, isFish: false },
  4446: { group: "cereals_grains", containsEgg: false, containsDairy: false, isFlesh: false, isFish: false },
  5299: { group: "dairy", containsEgg: false, containsDairy: true, isFlesh: false, isFish: false },
  5563: { group: "dairy", containsEgg: false, containsDairy: true, isFlesh: false, isFish: false },
  6866: { group: "other", containsEgg: false, containsDairy: false, isFlesh: true, isFish: false },
  6873: { group: "other", containsEgg: false, containsDairy: false, isFlesh: true, isFish: false },
  6961: { group: "dairy", containsEgg: false, containsDairy: true, isFlesh: false, isFish: false },
  6975: { group: "dairy", containsEgg: false, containsDairy: true, isFlesh: false, isFish: false },
  6987: { group: "pulses_legumes", containsEgg: false, containsDairy: false, isFlesh: false, isFish: false },
  7024: { group: "dairy", containsEgg: false, containsDairy: true, isFlesh: false, isFish: false },
  7121: { group: "dairy", containsEgg: false, containsDairy: true, isFlesh: false, isFish: false },
  7463: { group: "fats_oils", containsEgg: false, containsDairy: false, isFlesh: false, isFish: false },
  7475: { group: "fats_oils", containsEgg: false, containsDairy: false, isFlesh: false, isFish: false },
  7479: { group: "nuts_seeds", containsEgg: false, containsDairy: false, isFlesh: false, isFish: false },
  7719: { group: "dairy", containsEgg: false, containsDairy: true, isFlesh: false, isFish: false },
  7732: { group: "dairy", containsEgg: false, containsDairy: true, isFlesh: false, isFish: false },
  7743: { group: "dairy", containsEgg: false, containsDairy: true, isFlesh: false, isFish: false },
  7744: { group: "dairy", containsEgg: false, containsDairy: true, isFlesh: false, isFish: false },
  7745: { group: "dairy", containsEgg: false, containsDairy: true, isFlesh: false, isFish: false },
  7753: { group: "dairy", containsEgg: false, containsDairy: true, isFlesh: false, isFish: false },
  7754: { group: "dairy", containsEgg: false, containsDairy: true, isFlesh: false, isFish: false },
  7755: { group: "dairy", containsEgg: false, containsDairy: true, isFlesh: false, isFish: false },
  7757: { group: "dairy", containsEgg: false, containsDairy: true, isFlesh: false, isFish: false },
  7758: { group: "dairy", containsEgg: false, containsDairy: true, isFlesh: false, isFish: false },
  7762: { group: "dairy", containsEgg: false, containsDairy: true, isFlesh: false, isFish: false },
  7766: { group: "dairy", containsEgg: false, containsDairy: true, isFlesh: false, isFish: false },
  7785: { group: "fats_oils", containsEgg: false, containsDairy: false, isFlesh: false, isFish: false },
  7807: { group: "nuts_seeds", containsEgg: false, containsDairy: false, isFlesh: false, isFish: false },
};

export const CNF_WAVE_PREPARATION = {
  28: "as_purchased",
  72: "as_purchased",
  464: "as_purchased",
  688: "as_purchased",
  689: "roasted",
  690: "as_purchased",
  691: "roasted",
  710: "as_purchased",
  711: "roasted",
  714: "as_purchased",
  715: "roasted",
  718: "as_purchased",
  719: "roasted",
  4446: "raw",
  5299: "as_purchased",
  5563: "as_purchased",
  6866: "as_purchased",
  6873: "roasted",
  6961: "as_purchased",
  6975: "as_purchased",
  6987: "as_purchased",
  7024: "as_purchased",
  7121: "as_purchased",
  7463: "as_purchased",
  7475: "as_purchased",
  7479: "as_purchased",
  7719: "as_purchased",
  7732: "as_purchased",
  7743: "as_purchased",
  7744: "as_purchased",
  7745: "as_purchased",
  7753: "as_purchased",
  7754: "as_purchased",
  7755: "as_purchased",
  7757: "as_purchased",
  7758: "as_purchased",
  7762: "as_purchased",
  7766: "as_purchased",
  7785: "as_purchased",
  7807: "as_purchased",
};

export const CNF_WAVE_CURATION = {
  28: { kind: "food", moments: ["morning", "lunch", "evening", "pre_activity"], comboRoles: ["calcium_source", "slow_protein"] },
  72: { kind: "drink", moments: ["morning", "mid_morning", "post_lunch", "evening", "pre_activity"], comboRoles: ["protein_anchor", "calcium_source", "slow_protein"] },
  464: { kind: "food", moments: ["lunch", "evening"], comboRoles: ["fat_carrier"] },
  688: { kind: "food", moments: ["morning", "lunch", "evening"], comboRoles: ["protein_anchor"] },
  689: { kind: "food", moments: ["morning", "lunch", "evening"], comboRoles: ["protein_anchor"] },
  690: { kind: "food", moments: ["morning", "lunch", "evening"], comboRoles: ["protein_anchor"] },
  691: { kind: "food", moments: ["morning", "lunch", "evening"], comboRoles: ["protein_anchor"] },
  710: { kind: "food", moments: ["morning", "lunch", "evening"], comboRoles: ["protein_anchor"] },
  711: { kind: "food", moments: ["morning", "lunch", "evening"], comboRoles: ["protein_anchor"] },
  714: { kind: "food", moments: ["morning", "lunch", "evening"], comboRoles: ["protein_anchor"] },
  715: { kind: "food", moments: ["morning", "lunch", "evening"], comboRoles: ["protein_anchor"] },
  718: { kind: "food", moments: ["morning", "lunch", "evening"], comboRoles: ["protein_anchor"] },
  719: { kind: "food", moments: ["morning", "lunch", "evening"], comboRoles: ["protein_anchor"] },
  4446: { kind: "food", moments: ["morning", "lunch", "evening"], comboRoles: ["cereal", "protein_anchor", "iron_source"] },
  5299: { kind: "food", moments: ["morning", "lunch", "evening", "pre_activity"], comboRoles: ["protein_anchor", "calcium_source", "slow_protein"] },
  5563: { kind: "food", moments: ["morning", "lunch", "evening", "pre_activity"], comboRoles: ["protein_anchor", "calcium_source", "slow_protein"] },
  6866: { kind: "food", moments: ["morning", "lunch", "evening"], comboRoles: ["protein_anchor"] },
  6873: { kind: "food", moments: ["morning", "lunch", "evening"], comboRoles: ["protein_anchor"] },
  6961: { kind: "food", moments: ["morning", "lunch", "evening", "pre_activity"], comboRoles: ["protein_anchor", "calcium_source", "slow_protein"] },
  6975: { kind: "food", moments: ["morning", "lunch", "evening", "pre_activity"], comboRoles: ["protein_anchor", "calcium_source", "slow_protein"] },
  6987: { kind: "food", moments: ["morning", "lunch", "evening"], comboRoles: ["pulse", "protein_anchor", "vitamin_c_source", "calcium_source"] },
  7024: { kind: "drink", moments: ["morning", "mid_morning", "post_lunch", "evening", "pre_activity"], comboRoles: ["protein_anchor", "calcium_source", "slow_protein"] },
  7121: { kind: "food", moments: ["morning", "lunch", "evening", "pre_activity"], comboRoles: ["protein_anchor", "calcium_source", "slow_protein"] },
  7463: { kind: "food", moments: ["lunch", "evening"], comboRoles: ["fat_carrier"] },
  7475: { kind: "food", moments: ["lunch", "evening"], comboRoles: ["fat_carrier"] },
  7479: { kind: "drink", moments: ["morning", "mid_morning", "post_lunch", "evening"], comboRoles: ["calcium_source"] },
  7719: { kind: "drink", moments: ["morning", "mid_morning", "post_lunch", "evening", "pre_activity"], comboRoles: ["protein_anchor", "calcium_source", "slow_protein"] },
  7732: { kind: "food", moments: ["morning", "lunch", "evening", "pre_activity"], comboRoles: ["protein_anchor", "calcium_source", "slow_protein"] },
  7743: { kind: "food", moments: ["morning", "lunch", "evening", "pre_activity"], comboRoles: ["protein_anchor", "calcium_source", "slow_protein"] },
  7744: { kind: "food", moments: ["morning", "lunch", "evening", "pre_activity"], comboRoles: ["protein_anchor", "calcium_source", "slow_protein"] },
  7745: { kind: "food", moments: ["morning", "lunch", "evening", "pre_activity"], comboRoles: ["protein_anchor", "calcium_source", "slow_protein"] },
  7753: { kind: "food", moments: ["morning", "lunch", "evening", "pre_activity"], comboRoles: ["protein_anchor", "calcium_source", "slow_protein"] },
  7754: { kind: "food", moments: ["morning", "lunch", "evening", "pre_activity"], comboRoles: ["protein_anchor", "calcium_source", "slow_protein"] },
  7755: { kind: "food", moments: ["morning", "lunch", "evening", "pre_activity"], comboRoles: ["protein_anchor", "calcium_source", "slow_protein"] },
  7757: { kind: "food", moments: ["morning", "lunch", "evening", "pre_activity"], comboRoles: ["protein_anchor", "calcium_source", "slow_protein"] },
  7758: { kind: "food", moments: ["morning", "lunch", "evening", "pre_activity"], comboRoles: ["protein_anchor", "calcium_source", "slow_protein"] },
  7762: { kind: "food", moments: ["morning", "lunch", "evening", "pre_activity"], comboRoles: ["protein_anchor", "calcium_source", "slow_protein"] },
  7766: { kind: "food", moments: ["morning", "lunch", "evening", "pre_activity"], comboRoles: ["protein_anchor", "calcium_source", "slow_protein"] },
  7785: { kind: "food", moments: ["lunch", "evening"], comboRoles: ["fat_carrier"] },
  7807: { kind: "drink", moments: ["morning", "mid_morning", "post_lunch", "evening"], comboRoles: ["calcium_source"] },
};
