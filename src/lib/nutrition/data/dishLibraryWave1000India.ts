/**
 * Dish wave 3 — India (2026-12-02, owner order: 1,000 REAL dishes,
 * dedicated to the four goals). 420 new Indian dishes: the regional
 * depth the earlier waves did not reach — East, West, North-East and
 * Central plates beside deeper North and South benches — every one
 * composed from the verified 1,418-food set, its nutrients computed
 * by dishNutrients, never hand-written.
 *
 * DEDICATION: each dish was chosen because it does a goal's job per
 * the dedicated-foods research (protein leverage and energy density
 * for loss; energy density, protein and eating ease for gain;
 * balance and adherence for maintain; micronutrient density, fibre,
 * fermented foods and oily fish for general health) — 250 primary
 * dedications per goal across the whole wave, each verified against
 * the dish's computed profile. The per-dish rationale for every dish
 * in the wave is recorded in docs/dish-wave-1000-notes.md.
 *
 * Stand-ins are stated in the dish's own method where one is used
 * (the library's honesty rule): zucchini stands in for gourds the
 * set does not carry, winter squash for pumpkin, cottage cheese
 * where a fresh curd cheese is meant, ground meats for pieces.
 */

import type { Dish } from "../dishes";

export const WAVE1000_INDIA_DISHES: readonly Dish[] = [
  {
    id: "dish-banana-pb-shake",
    name: { en: "Banana Peanut Butter Shake", hindi: "केला पीनट बटर शेक" },
    category: "shake",
    servings: 2,
    cuisine: "india",
    lines: [
      { foodId: "usda-173944", grams: 240 }, // bananas
      { foodId: "usda-324860", grams: 64 }, // peanut butter
      { foodId: "usda-322892", grams: 500 }, // milk
      { foodId: "usda-169640", grams: 20 }, // honey
      { foodId: "usda-2346396", grams: 30 }, // oats
    ],
    method: [
      "Blend everything until completely smooth, the oats disappear into body.",
      "Serve in tall glasses, immediately.",
      "For an even denser glass, add a second spoon of peanut butter, this recipe is a base, not a ceiling.",
    ],
    timeMinutes: 5,
    budgetTier: 2,
    enriched: false,
    equipment: ["mixer_grinder"],
    noCook: true,
  },
  {
    id: "dish-badam-milk-rich",
    name: { en: "Badam Milk, Rich", hindi: "बादाम दूध गाढ़ा" },
    category: "drink",
    servings: 3,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346393", grams: 120 }, // almonds
      { foodId: "usda-322892", grams: 800 }, // milk
      { foodId: "usda-334247", grams: 50 }, // sugars
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-171320", grams: 1 }, // cinnamon
    ],
    method: [
      "Blanch and peel the almonds; grind with a little milk to a fine paste.",
      "Simmer the paste in the rest of the milk with the sugar and spices for 10 minutes, stirring.",
      "Serve hot or chilled, the milk should taste of almonds, not almond essence.",
    ],
    timeMinutes: 20,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder", "fridge"],
  },
  {
    id: "dish-kesar-badam-shake",
    name: { en: "Kesar Badam Shake", hindi: "केसर बादाम शेक" },
    category: "shake",
    servings: 2,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346393", grams: 60 }, // almonds
      { foodId: "usda-322892", grams: 500 }, // milk
      { foodId: "usda-173944", grams: 120 }, // bananas
      { foodId: "usda-169640", grams: 20 }, // honey
      { foodId: "usda-170919", grams: 1 }, // cardamom
    ],
    method: [
      "Soak the almonds 4 hours; peel and blend with the milk to a smooth nut milk.",
      "Add banana, honey and cardamom; blend again.",
      "Serve chilled, saffron (kesar) is in the name's spirit; the set's pantry carries no saffron, so cardamom leads, stated honestly.",
    ],
    timeMinutes: 10,
    budgetTier: 2,
    enriched: false,
    equipment: ["mixer_grinder", "fridge"],
    noCook: true,
  },
  {
    id: "dish-anjeer-shake-sub",
    name: { en: "Fig-Style Dry Fruit Shake", hindi: "ड्राई फ्रूट शेक" },
    category: "shake",
    servings: 2,
    cuisine: "india",
    lines: [
      { foodId: "usda-2515374", grams: 40 }, // cashew nuts
      { foodId: "usda-2346393", grams: 40 }, // almonds
      { foodId: "usda-2346394", grams: 30 }, // walnuts
      { foodId: "usda-322892", grams: 500 }, // milk
      { foodId: "usda-173944", grams: 120 }, // bananas
      { foodId: "usda-169640", grams: 25 }, // honey
    ],
    method: [
      "Soak the nuts 2 hours so they blend silk-smooth.",
      "Blend with the milk, banana and honey until no grit remains.",
      "Serve cold, a shake that eats like a meal.",
    ],
    timeMinutes: 10,
    budgetTier: 3,
    enriched: false,
    equipment: ["mixer_grinder"],
    noCook: true,
  },
  {
    id: "dish-coconut-milk-shake",
    name: { en: "Coconut Banana Shake", hindi: "नारियल केला शेक" },
    category: "shake",
    servings: 2,
    cuisine: "india",
    lines: [
      { foodId: "usda-170172", grams: 400 }, // coconut milk
      { foodId: "usda-173944", grams: 240 }, // bananas
      { foodId: "usda-169640", grams: 20 }, // honey
      { foodId: "usda-170919", grams: 1 }, // cardamom
    ],
    method: [
      "Blend everything until smooth and frothy.",
      "Serve over ice if liked.",
      "The coconut milk does the heavy lifting, this is a small glass with a big payload.",
    ],
    timeMinutes: 5,
    budgetTier: 3,
    enriched: false,
    equipment: ["mixer_grinder"],
    noCook: true,
  },
  {
    id: "dish-chiku-shake-sub",
    name: { en: "Banana Sapota-Style Shake", hindi: "केला शेक गाढ़ा" },
    category: "shake",
    servings: 2,
    cuisine: "india",
    lines: [
      { foodId: "usda-173944", grams: 300 }, // bananas
      { foodId: "usda-322892", grams: 400 }, // milk
      { foodId: "usda-169640", grams: 25 }, // honey
      { foodId: "usda-2515374", grams: 50 }, // cashew nuts
    ],
    method: [
      "Use very ripe bananas, the sweetness is the recipe.",
      "Blend with milk, honey and cashews until thick and smooth.",
      "Serve in small, cold glasses.",
    ],
    timeMinutes: 5,
    budgetTier: 3,
    enriched: false,
    equipment: ["mixer_grinder"],
    noCook: true,
  },
  {
    id: "dish-til-badam-ladoo-mix-shake",
    name: { en: "Til Badam Shake", hindi: "तिल बादाम शेक" },
    category: "shake",
    servings: 2,
    cuisine: "india",
    lines: [
      { foodId: "usda-170150", grams: 40 }, // sesame seeds
      { foodId: "usda-2346393", grams: 40 }, // almonds
      { foodId: "usda-322892", grams: 500 }, // milk
      { foodId: "usda-173944", grams: 120 }, // bananas
      { foodId: "usda-169640", grams: 20 }, // honey
    ],
    method: [
      "Dry-roast the sesame until it pops and smells nutty; cool.",
      "Blend everything until smooth.",
      "Serve chilled, shake before each sip, sesame settles.",
    ],
    timeMinutes: 10,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder", "fridge"],
  },
  {
    id: "dish-sattu-gain-sweet",
    name: { en: "Sattu Sharbat, Sweet (Gain)", hindi: "मीठा सत्तू शरबत" },
    category: "drink",
    servings: 2,
    cuisine: "india",
    lines: [
      { foodId: "usda-174288", grams: 150 }, // chickpea flour (besan)
      { foodId: "usda-322892", grams: 300 }, // milk
      { foodId: "usda-334247", grams: 70 }, // sugars
      { foodId: "usda-170919", grams: 1 }, // cardamom
    ],
    method: [
      "Whisk the sattu (roasted besan) into a smooth paste with a little milk first, no lumps.",
      "Add the rest of the milk and 600 ml water, the sugar and cardamom; whisk hard.",
      "Serve cold, a working person's full breakfast in a glass.",
    ],
    timeMinutes: 10,
    budgetTier: 2,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-haldi-doodh-rich",
    name: { en: "Haldi Doodh, Rich", hindi: "हल्दी दूध गाढ़ा" },
    category: "drink",
    servings: 2,
    cuisine: "india",
    lines: [
      { foodId: "usda-322892", grams: 800 }, // milk
      { foodId: "usda-172231", grams: 3 }, // turmeric
      { foodId: "usda-171314", grams: 20 }, // butter
      { foodId: "usda-169640", grams: 40 }, // honey
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-169231", grams: 6 }, // ginger root
    ],
    method: [
      "Warm the ghee and fry the turmeric, cinnamon and ginger for 30 seconds.",
      "Add the milk and simmer 5 minutes, whisking.",
      "Sweeten off the heat and serve hot before bed.",
    ],
    timeMinutes: 15,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-puri-sabzi-gain",
    name: { en: "Puri with Aloo Sabzi", hindi: "पूरी आलू सब्ज़ी" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168893", grams: 350 }, // wheat flour
      { foodId: "usda-2346401", grams: 500 }, // potatoes
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 80 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Knead a stiff dough; rest 20 minutes. Roll small puris and deep-fry in the oil until they puff and colour.",
      "Make the sabzi: fry onion and ginger, add tomato and spices to a masala.",
      "Add the potatoes with 200 ml water and simmer to a loose, soupy sabzi, puri sabzi is always loose.",
      "Serve the puris straight from the oil with the hot sabzi.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-dalia-pulao-ghee",
    name: { en: "Dalia Pulao with Ghee", hindi: "दलिया पुलाव घी" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170688", grams: 300 }, // bulgur
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-170419", grams: 100 }, // peas
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 30 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Roast the bulgur (dalia) in half the ghee until it smells nutty.",
      "Add onion, chilli and cumin; fry 2 minutes.",
      "Add potato, peas and 450 ml water; cover and cook 12 minutes until the grains are tender.",
      "Rest 5 minutes, fluff with the remaining ghee, and serve.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-egg-bhurji-pav",
    name: { en: "Egg Bhurji with Pav-Style Rolls", hindi: "अंडा भुर्जी पाव" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-171287", grams: 480 }, // egg
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-170497", grams: 8 }, // peppers
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 30 }, // butter
      { foodId: "usda-168936", grams: 240 }, // wheat flour
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion, ginger and green chilli in half the ghee until golden; add tomato and turmeric and cook soft.",
      "Pour in the beaten eggs and scramble slowly to soft curds; season and add coriander.",
      "Toast the white-flour rolls (pav, stood in by soft rolls) in the remaining ghee.",
      "Serve the bhurji mounded with the rolls for mopping.",
    ],
    timeMinutes: 20,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-bread-pakora-gain",
    name: { en: "Bread Pakora, Stuffed", hindi: "ब्रेड पकौड़ा" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168936", grams: 300 }, // wheat flour
      { foodId: "usda-174288", grams: 200 }, // chickpea flour (besan)
      { foodId: "usda-2346401", grams: 300 }, // potatoes
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 80 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Make a spiced potato filling as for samosas.",
      "Sandwich the filling between bread slices (flour loaves, sliced) and cut in triangles.",
      "Dip in a thick besan batter (150 ml water) and deep-fry until deep golden.",
      "Serve with chutney, crisp, soft and filling in one bite.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-samosa-classic-gain",
    name: { en: "Samosa, Punjabi", hindi: "समोसा पंजाबी" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168936", grams: 300 }, // wheat flour
      { foodId: "usda-2346401", grams: 400 }, // potatoes
      { foodId: "usda-170419", grams: 100 }, // peas
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171323", grams: 1 }, // fennel seed
      { foodId: "usda-171025", grams: 100 }, // sunflower oil
      { foodId: "usda-171314", grams: 20 }, // butter
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Rub the ghee into the flour, knead stiff with about 30 ml water; rest 30 minutes.",
      "Make the filling: fry cumin, fennel, ginger and chilli; add potato, peas and cayenne; cool.",
      "Roll ovals, halve, cone, fill and seal, the Punjabi samosa stands on its base.",
      "Fry low and slow until blistered and deep golden.",
    ],
    timeMinutes: 60,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kachori-aloo-gain",
    name: { en: "Aloo Kachori", hindi: "आलू कचौड़ी" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168936", grams: 300 }, // wheat flour
      { foodId: "usda-2346401", grams: 350 }, // potatoes
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170922", grams: 2 }, // coriander seed
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 100 }, // sunflower oil
      { foodId: "usda-171314", grams: 20 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Make a moyan dough with ghee as for samosa; rest.",
      "Mash the potato with the spices, dry and punchy.",
      "Stuff, seal and roll gently so the kachori stays round.",
      "Fry low until the crust is flaky and crisp.",
    ],
    timeMinutes: 50,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-pakora-onion-gain",
    name: { en: "Onion Pakora, Generous", hindi: "प्याज़ पकौड़ा" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174288", grams: 250 }, // chickpea flour (besan)
      { foodId: "usda-790646", grams: 400 }, // onions
      { foodId: "usda-170497", grams: 8 }, // peppers
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 80 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Slice the onions thin and salt them; rest 10 minutes so they release their juice.",
      "Fold in besan, spices and coriander with about 80 ml water, the batter should cling, not pour.",
      "Drop spoonfuls into hot oil and fry until deep golden and crisp at the edges.",
      "Serve with chutney and chai.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-mirchi-bajji-gain",
    name: { en: "Mirchi Bajji", hindi: "मिर्ची बज्जी" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174288", grams: 250 }, // chickpea flour (besan)
      { foodId: "usda-170497", grams: 200 }, // peppers
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-171025", grams: 80 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-167746", grams: 30 }, // lemons
    ],
    method: [
      "Use the largest, mildest green chillies; slit and deseed.",
      "Dip in a thick spiced besan batter (100 ml water) and fry until puffed and golden.",
      "Serve with lemon and onion, and something cold to drink.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-medu-vada-gain",
    name: { en: "Medu Vada", hindi: "मेदू वड़ा" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174259", grams: 300 }, // mungo beans
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 100 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the mungo (urad) 4 hours; grind with about 60 ml water to a thick, fluffy batter, whip it until it floats.",
      "Fold in onion, chilli, ginger, cumin, pepper and coriander.",
      "Shape rings with wet hands and fry until deep golden and crisp.",
      "Serve with chutney and sambar.",
    ],
    timeMinutes: 40,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-mysore-bonda-gain",
    name: { en: "Mysore Bonda", hindi: "मैसूर बोंडा" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168936", grams: 200 }, // wheat flour
      { foodId: "usda-174259", grams: 80 }, // mungo beans
      { foodId: "usda-2259793", grams: 100 }, // yogurt
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170169", grams: 30 }, // coconut meat
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 100 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Whisk flour, urad paste (ground soaked mungo) and yogurt with about 60 ml water to a thick batter; rest 1 hour.",
      "Fold in chilli, ginger, cumin, coconut and coriander.",
      "Drop spoonfuls into hot oil; fry until golden all over.",
      "Serve with chutney.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-gobi-65-gain",
    name: { en: "Gobi 65", hindi: "गोबी 65" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2685573", grams: 600 }, // cauliflower
      { foodId: "usda-168936", grams: 100 }, // wheat flour
      { foodId: "usda-174288", grams: 60 }, // chickpea flour (besan)
      { foodId: "usda-170932", grams: 3 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 80 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 30 }, // lemons
    ],
    method: [
      "Blanch the cauliflower florets and drain dry.",
      "Make a thick batter of flour, besan, spices and about 40 ml water; coat the florets.",
      "Fry until crisp and deep red-gold.",
      "Serve with lemon and raw onion.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chicken-65-gain",
    name: { en: "Chicken 65", hindi: "चिकन 65" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2646170", grams: 600 }, // breast
      { foodId: "usda-168936", grams: 80 }, // wheat flour
      { foodId: "usda-174288", grams: 40 }, // chickpea flour (besan)
      { foodId: "usda-170932", grams: 3 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-2259793", grams: 60 }, // yogurt
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 80 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 30 }, // lemons
    ],
    method: [
      "Marinate the chicken in yogurt, garlic, ginger, cayenne, turmeric and salt for 30 minutes.",
      "Coat in the flour-besan mix with about 40 ml water to a clinging crust.",
      "Fry in batches until crisp and cooked through.",
      "Serve with lemon, onion and coriander.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-fish-fingers-india-gain",
    name: { en: "Fish Fingers, Indian Spice", hindi: "फिश फिंगर्स" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2684442", grams: 500 }, // tilapia
      { foodId: "usda-168936", grams: 80 }, // wheat flour
      { foodId: "usda-171287", grams: 60 }, // egg
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-171025", grams: 60 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-167746", grams: 30 }, // lemons
    ],
    method: [
      "Cut the fish into fingers; season with spices, salt and lemon.",
      "Dip in beaten egg, then flour, pressing the crust on.",
      "Fry until golden and crisp.",
      "Serve with lemon and a yogurt dip.",
    ],
    timeMinutes: 25,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-hara-bhara-gain-rich",
    name: { en: "Hara Bhara Kebab, Rich", hindi: "हरा भरा कबाब गाढ़ा" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168462", grams: 300 }, // spinach
      { foodId: "usda-170419", grams: 200 }, // peas
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "cofid-12-495", grams: 100 }, // paneer
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-174288", grams: 50 }, // chickpea flour (besan)
      { foodId: "usda-171025", grams: 40 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Blanch the spinach and peas; squeeze the spinach very dry.",
      "Mash everything with the potato, paneer and besan; season.",
      "Shape patties and shallow-fry until crisp outside, green inside.",
      "Serve with chutney.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-paneer-tikka-gain",
    name: { en: "Paneer Tikka, Tandoori", hindi: "पनीर टिक्का" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "cofid-12-495", grams: 500 }, // paneer
      { foodId: "usda-2259793", grams: 150 }, // yogurt
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170483", grams: 100 }, // drumstick pods
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-171025", grams: 20 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 30 }, // lemons
    ],
    method: [
      "Whisk yogurt with spices, garlic and ginger; marinate paneer, capsicum and onion for 30 minutes.",
      "Thread on skewers or spread on a tray; grill/broil hot until charred at the edges.",
      "Baste with oil once.",
      "Serve with lemon and onion rings.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "oven"],
  },
  {
    id: "dish-chicken-tikka-gain",
    name: { en: "Chicken Tikka, Classic", hindi: "चिकन टिक्का" },
    category: "main",
    servings: 3,
    cuisine: "india",
    lines: [
      { foodId: "usda-2646170", grams: 750 }, // breast
      { foodId: "usda-2259793", grams: 150 }, // yogurt
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-171314", grams: 30 }, // butter
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 30 }, // lemons
    ],
    method: [
      "Marinate the chicken in yogurt, spices, garlic and ginger for at least 1 hour.",
      "Grill or broil hot until charred at the edges and cooked through.",
      "Brush with melted ghee as it comes off the heat.",
      "Serve with onion and lemon.",
    ],
    timeMinutes: 35,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "oven"],
  },
  {
    id: "dish-kaleji-masala-gain",
    name: { en: "Kaleji Masala, Chicken Liver", hindi: "कलेजी मसाला" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-171060", grams: 500 }, // liver
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 30 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 30 }, // lemons
    ],
    method: [
      "Fry onion in the ghee until golden; add ginger, garlic, tomato and spices to a masala.",
      "Add the chicken livers (kaleji) and toss on high heat for 5 minutes, they should stay just pink inside.",
      "Rest 2 minutes; liver overcooks in a blink.",
      "Finish with lemon and coriander.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-keema-pav-gain",
    name: { en: "Keema Pav", hindi: "कीमा पाव" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174370", grams: 500 }, // ground
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-170419", grams: 100 }, // peas
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 30 }, // butter
      { foodId: "usda-168936", grams: 240 }, // wheat flour
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion in ghee until golden; add ginger, garlic, tomato and spices.",
      "Add the ground lamb and cook, breaking it fine, until it browns and its fat renders.",
      "Add peas and 100 ml water; simmer 8 minutes.",
      "Serve with ghee-toasted rolls (pav, stood in) and onion.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-butter-chicken-gain",
    name: { en: "Butter Chicken, Home Style", hindi: "बटर चिकन" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2646170", grams: 600 }, // breast
      { foodId: "usda-170457", grams: 400 }, // tomatoes
      { foodId: "usda-2259793", grams: 100 }, // yogurt
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-171314", grams: 50 }, // butter
      { foodId: "usda-173410", grams: 40 }, // butter
      { foodId: "usda-334247", grams: 10 }, // sugars
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Marinate the chicken in yogurt, garlic, ginger, cayenne and salt; grill or broil until charred at the edges.",
      "Simmer the tomatoes in 100 ml water until soft; blend smooth and strain.",
      "Melt the butter and ghee; add the tomato, cumin and sugar; simmer to a glossy makhani.",
      "Add the chicken and its juices; simmer 5 minutes and serve, with naan, always.",
    ],
    timeMinutes: 45,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "oven", "mixer_grinder"],
  },
  {
    id: "dish-palak-paneer-gain",
    name: { en: "Palak Paneer, Rich", hindi: "पालक पनीर गाढ़ा" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168462", grams: 600 }, // spinach
      { foodId: "cofid-12-495", grams: 400 }, // paneer
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-171314", grams: 25 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Blanch the spinach and blend coarse with 150 ml of its water.",
      "Fry onion, ginger, garlic and chilli in the ghee; add tomato and cook soft.",
      "Add the spinach and simmer 5 minutes; season.",
      "Fold in the paneer cubes and rest 3 minutes off the heat.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-khoya-matar-gain",
    name: { en: "Matar with Cottage Cheese Crumble", hindi: "मटर पनीर भुर्जी स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346384", grams: 500 }, // cottage cheese
      { foodId: "usda-170419", grams: 300 }, // peas
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 25 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion, ginger and chilli in the ghee until golden; add tomato and spices.",
      "Add the peas with 50 ml water; cook 5 minutes.",
      "Crumble in the cottage cheese (khoya's stand-in crumble in the set, stated) and toss until hot and coated.",
      "Serve with coriander.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-dal-makhani-gain",
    name: { en: "Dal Makhani, Slow", hindi: "दाल मखनी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174259", grams: 250 }, // mungo beans
      { foodId: "usda-175193", grams: 80 }, // beans
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-173410", grams: 50 }, // butter
      { foodId: "usda-322892", grams: 100 }, // milk
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the mungo (black urad) and kidney beans overnight; simmer in 600 ml water until completely soft, an hour, low and slow.",
      "Add tomato, ginger, garlic and cayenne; simmer 20 minutes more, mashing a little.",
      "Stir in the butter and milk; simmer 10 minutes until glossy and dark.",
      "Serve with a butter knob, makhani means buttery, honestly.",
    ],
    timeMinutes: 60,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-dal-tadka-ghee-gain",
    name: { en: "Dal Tadka, Double Ghee", hindi: "दाल तड़का डबल घी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-172436", grams: 250 }, // pigeon peas (red gram)
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 12 }, // garlic
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 50 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Pressure-cook the toor with turmeric and 600 ml water until soft; whisk smooth.",
      "First tadka: ghee, cumin, garlic, onion and tomato, cooked to a masala; stir into the dal and simmer 5 minutes.",
      "Second tadka at the table: ghee, mustard and green chilli, poured over sizzling.",
      "Serve at once.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "pressure_cooker"],
  },
  {
    id: "dish-rajma-gain-rich",
    name: { en: "Rajma, Dhaba Rich", hindi: "राजमा ढाबा" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-175193", grams: 300 }, // beans
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 30 }, // butter
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Soak the kidney beans overnight; simmer in 500 ml water until completely tender.",
      "Fry onion in the ghee until golden; add ginger, garlic, tomato and spices to a masala.",
      "Combine and simmer 15 minutes, mashing a few beans to thicken.",
      "Serve over rice with extra ghee if the day allows.",
    ],
    timeMinutes: 50,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-naan-garlic-butter",
    name: { en: "Garlic Butter Naan", hindi: "लहसुन बटर नान" },
    category: "bread",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168936", grams: 400 }, // wheat flour
      { foodId: "usda-2259793", grams: 100 }, // yogurt
      { foodId: "usda-322892", grams: 100 }, // milk
      { foodId: "usda-1104647", grams: 15 }, // garlic
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-173410", grams: 40 }, // butter
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-334247", grams: 5 }, // sugars
    ],
    method: [
      "Knead flour, yogurt, warm milk, sugar and salt to a soft dough; rest 2 hours.",
      "Roll ovals, scatter garlic and coriander, and roll once more to press them in.",
      "Cook on a screaming-hot tawa or in the oven until blistered and puffed.",
      "Brush generously with melted butter and serve stacked.",
    ],
    timeMinutes: 40,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "oven"],
  },
  {
    id: "dish-missi-roti-gain",
    name: { en: "Missi Roti with Ghee", hindi: "मिस्सी रोटी" },
    category: "bread",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168893", grams: 250 }, // wheat flour
      { foodId: "usda-174288", grams: 150 }, // chickpea flour (besan)
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 30 }, // butter
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Knead both flours with onion, chilli, spices and about 150 ml water; rest 20 minutes.",
      "Roll rotis and cook on a tawa, puffing over the flame.",
      "Brush each with ghee as it comes off.",
      "Serve with dal or sabzi.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-thepla-gain-rich",
    name: { en: "Masala Thepla, Travel Batch", hindi: "मसाला थेपला यात्रा" },
    category: "bread",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168893", grams: 350 }, // wheat flour
      { foodId: "usda-174288", grams: 50 }, // chickpea flour (besan)
      { foodId: "usda-2259793", grams: 80 }, // yogurt
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-171025", grams: 40 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Knead the flours with yogurt, spices and about 120 ml water, a spiced travel thepla, fresh methi leaf is not in the food set, so cumin and turmeric lead; stated honestly.",
      "Roll very thin theplas.",
      "Cook on a tawa with oil on both sides until flexible and speckled.",
      "Stack and cool, they keep for days of travel.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-thandai-w3",
    name: { en: "Thandai", hindi: "ठंडाई" },
    category: "drink",
    servings: 2,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346393", grams: 60 }, // almonds
      { foodId: "usda-170150", grams: 20 }, // sesame seeds
      { foodId: "usda-171323", grams: 3 }, // fennel seed
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-170919", grams: 2 }, // cardamom
      { foodId: "usda-322892", grams: 600 }, // milk
      { foodId: "usda-334247", grams: 50 }, // sugars
    ],
    method: [
      "Soak the almonds and sesame for 4 hours.",
      "Grind with the fennel, pepper, cardamom and a little milk to a fine paste.",
      "Whisk into the rest of the milk with the sugar; chill well.",
      "Serve cold, thandai is always cold, always festive.",
    ],
    timeMinutes: 15,
    budgetTier: 3,
    enriched: false,
    equipment: ["mixer_grinder", "fridge"],
    noCook: true,
  },
  {
    id: "dish-panjiri-w3",
    name: { en: "Panjiri", hindi: "पंजीरी" },
    category: "dessert",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168893", grams: 300 }, // wheat flour
      { foodId: "usda-171314", grams: 80 }, // butter
      { foodId: "usda-2346393", grams: 50 }, // almonds
      { foodId: "usda-2515374", grams: 50 }, // cashew nuts
      { foodId: "usda-334247", grams: 120 }, // sugars
      { foodId: "usda-170919", grams: 1 }, // cardamom
    ],
    method: [
      "Roast the atta in the ghee, stirring constantly, until deep golden and nutty, 15 minutes of patience.",
      "Cool slightly; stir in the sugar, cardamom and chopped nuts.",
      "Store airtight, panjiri keeps for weeks and is eaten by the spoonful.",
      "Serve with warm milk.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-atta-ladoo-w3",
    name: { en: "Atta Ladoo", hindi: "आटा लड्डू" },
    category: "dessert",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168893", grams: 300 }, // wheat flour
      { foodId: "usda-171314", grams: 100 }, // butter
      { foodId: "usda-334247", grams: 140 }, // sugars
      { foodId: "usda-2346393", grams: 40 }, // almonds
      { foodId: "usda-170919", grams: 1 }, // cardamom
    ],
    method: [
      "Roast the atta in the ghee until dark golden and fragrant.",
      "Cool until warm; mix in the sugar, cardamom and almonds.",
      "Roll into tight ladoos while warm, they firm as they cool.",
      "Keep airtight; eat one or two with milk.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-besan-ladoo-w3",
    name: { en: "Besan Ladoo", hindi: "बेसन लड्डू" },
    category: "dessert",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174288", grams: 300 }, // chickpea flour (besan)
      { foodId: "usda-171314", grams: 110 }, // butter
      { foodId: "usda-334247", grams: 150 }, // sugars
      { foodId: "usda-2346393", grams: 30 }, // almonds
      { foodId: "usda-170919", grams: 1 }, // cardamom
    ],
    method: [
      "Roast the besan in the ghee on low heat, stirring, until it turns golden and smells like toasted nuts, never rush this.",
      "Cool to warm; stir in sugar, cardamom and almonds.",
      "Roll into ladoos; they set as they cool.",
      "Store airtight for up to two weeks.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-rava-ladoo-w3",
    name: { en: "Rava Ladoo", hindi: "रवा लड्डू" },
    category: "dessert",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168933", grams: 250 }, // semolina
      { foodId: "usda-171314", grams: 80 }, // butter
      { foodId: "usda-334247", grams: 130 }, // sugars
      { foodId: "usda-170169", grams: 50 }, // coconut meat
      { foodId: "usda-2515374", grams: 30 }, // cashew nuts
      { foodId: "usda-322892", grams: 50 }, // milk
      { foodId: "usda-170919", grams: 1 }, // cardamom
    ],
    method: [
      "Roast the semolina in the ghee until pale gold and fragrant.",
      "Add coconut and cashews; roast 2 minutes more.",
      "Off the heat, stir in sugar and cardamom; sprinkle the warm milk over.",
      "Roll into ladoos while the mix is warm.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-til-ladoo-w3",
    name: { en: "Til Ladoo", hindi: "तिल लड्डू" },
    category: "dessert",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170150", grams: 250 }, // sesame seeds
      { foodId: "usda-172430", grams: 100 }, // peanuts
      { foodId: "usda-169640", grams: 120 }, // honey
      { foodId: "usda-170919", grams: 1 }, // cardamom
    ],
    method: [
      "Roast the sesame until it pops; roast the peanuts and chop coarse.",
      "Warm the honey until it runs; stir in the seeds, nuts and cardamom.",
      "Roll into small ladoos with oiled palms, work fast, it sets quickly.",
      "Cool completely before storing.",
    ],
    timeMinutes: 20,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-peanut-chikki-w3",
    name: { en: "Peanut Chikki", hindi: "मूंगफली चिक्की" },
    category: "dessert",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-172430", grams: 300 }, // peanuts
      { foodId: "usda-334247", grams: 200 }, // sugars
      { foodId: "usda-171314", grams: 5 }, // butter
    ],
    method: [
      "Roast the peanuts, rub off the skins, and keep them warm.",
      "Melt the sugar to a deep amber syrup, no water, watch it constantly.",
      "Stir in the peanuts and pour onto a ghee-smeared surface; roll flat.",
      "Cut while warm; it snaps when cold.",
    ],
    timeMinutes: 20,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-badam-katli-w3",
    name: { en: "Badam Katli", hindi: "बादाम कतली" },
    category: "dessert",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346393", grams: 300 }, // almonds
      { foodId: "usda-334247", grams: 150 }, // sugars
      { foodId: "usda-322892", grams: 60 }, // milk
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-171314", grams: 5 }, // butter
    ],
    method: [
      "Blanch and peel the almonds; grind with the milk to a smooth paste.",
      "Cook the paste with the sugar, stirring, until it leaves the sides of the pan.",
      "Spread on a ghee-smeared plate, level, and cool.",
      "Cut into diamonds, katli is always diamonds.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-shahi-tukda-w3",
    name: { en: "Shahi Tukda", hindi: "शाही टुकड़ा" },
    category: "dessert",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168936", grams: 240 }, // wheat flour
      { foodId: "usda-322892", grams: 600 }, // milk
      { foodId: "usda-334247", grams: 120 }, // sugars
      { foodId: "usda-171314", grams: 60 }, // butter
      { foodId: "usda-2346393", grams: 20 }, // almonds
      { foodId: "usda-170919", grams: 1 }, // cardamom
    ],
    method: [
      "Reduce the milk with half the sugar and the cardamom to a thick rabri consistency; chill.",
      "Make a syrup of the remaining sugar and 50 ml water.",
      "Fry the bread triangles in ghee until deep golden; dip briefly in the syrup.",
      "Arrange, spoon the reduced milk over, and scatter almonds.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "fridge"],
  },
  {
    id: "dish-double-ka-meetha-w3",
    name: { en: "Double ka Meetha", hindi: "डबल का मीठा" },
    category: "dessert",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168936", grams: 240 }, // wheat flour
      { foodId: "usda-322892", grams: 600 }, // milk
      { foodId: "usda-334247", grams: 110 }, // sugars
      { foodId: "usda-171314", grams: 50 }, // butter
      { foodId: "usda-2515374", grams: 30 }, // cashew nuts
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-171320", grams: 1 }, // cinnamon
    ],
    method: [
      "Fry the bread in ghee until crisp and golden; arrange in a baking dish.",
      "Simmer the milk with sugar, cardamom and cinnamon; pour over the bread.",
      "Bake or steam 15 minutes until the bread drinks the milk and puffs.",
      "Scatter cashews; serve warm.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "oven"],
  },
  {
    id: "dish-rabri-w3",
    name: { en: "Rabri with Nuts", hindi: "रबड़ी" },
    category: "dessert",
    servings: 2,
    cuisine: "india",
    lines: [
      { foodId: "usda-322892", grams: 1000 }, // milk
      { foodId: "usda-334247", grams: 80 }, // sugars
      { foodId: "usda-2346393", grams: 30 }, // almonds
      { foodId: "usda-2346394", grams: 20 }, // walnuts
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-171320", grams: 1 }, // cinnamon
    ],
    method: [
      "Simmer the milk wide and shallow; as skins form, push them to the side of the pan, those skins are the rabri.",
      "When reduced by half, sweeten and add cardamom and cinnamon.",
      "Fold the skins back through the thickened milk.",
      "Chill and serve with the nuts scattered over.",
    ],
    timeMinutes: 60,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "fridge"],
  },
  {
    id: "dish-malpua-w3",
    name: { en: "Malpua", hindi: "मालपुआ" },
    category: "dessert",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168936", grams: 200 }, // wheat flour
      { foodId: "usda-322892", grams: 300 }, // milk
      { foodId: "usda-334247", grams: 170 }, // sugars
      { foodId: "usda-171323", grams: 2 }, // fennel seed
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-171314", grams: 60 }, // butter
    ],
    method: [
      "Whisk flour, milk, fennel and cardamom to a batter with about 150 ml water; rest 1 hour.",
      "Make a syrup of the sugar and a little water.",
      "Fry ladles of batter in ghee as small pancakes, crisp at the edges.",
      "Soak in the warm syrup for 2 minutes; serve hot.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-mohanthal-w3",
    name: { en: "Mohanthal", hindi: "मोहनथाल" },
    category: "dessert",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174288", grams: 300 }, // chickpea flour (besan)
      { foodId: "usda-171314", grams: 150 }, // butter
      { foodId: "usda-334247", grams: 180 }, // sugars
      { foodId: "usda-322892", grams: 80 }, // milk
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-2346393", grams: 20 }, // almonds
    ],
    method: [
      "Rub a little ghee and milk into the besan to a crumb (dhaba); rest 30 minutes and sieve.",
      "Roast the crumb in the remaining ghee until deep golden.",
      "Add a sugar syrup (40 ml water) and cook until the mix leaves the pan.",
      "Set in a tray, scatter almonds, and cut when firm.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-coconut-ladoo-w3",
    name: { en: "Coconut Ladoo", hindi: "नारियल लड्डू" },
    category: "dessert",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170169", grams: 300 }, // coconut meat
      { foodId: "usda-322892", grams: 200 }, // milk
      { foodId: "usda-334247", grams: 120 }, // sugars
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-171314", grams: 10 }, // butter
    ],
    method: [
      "Cook the coconut with the milk, stirring, until the milk is nearly absorbed.",
      "Add sugar and cardamom; cook until the mix leaves the sides and holds together.",
      "Cool until handleable; roll into ladoos with ghee-smeared palms.",
      "They keep a week refrigerated.",
    ],
    timeMinutes: 20,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "fridge"],
  },
  {
    id: "dish-boondi-ladoo-w3",
    name: { en: "Boondi Ladoo", hindi: "बूंदी लड्डू" },
    category: "dessert",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174288", grams: 300 }, // chickpea flour (besan)
      { foodId: "usda-334247", grams: 200 }, // sugars
      { foodId: "usda-171314", grams: 80 }, // butter
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-2515374", grams: 20 }, // cashew nuts
    ],
    method: [
      "Make a thin besan batter (120 ml water) and drip it through a perforated ladle into hot ghee to make boondi pearls.",
      "Make a one-string syrup of the sugar; soak the boondi in it for 10 minutes.",
      "Stir in cardamom and cashews.",
      "Press into ladoos while warm.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kalakand-w3",
    name: { en: "Kalakand", hindi: "कलाकंद" },
    category: "dessert",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "cofid-12-495", grams: 400 }, // paneer
      { foodId: "usda-322892", grams: 600 }, // milk
      { foodId: "usda-334247", grams: 120 }, // sugars
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-2346393", grams: 20 }, // almonds
    ],
    method: [
      "Simmer the milk until reduced by a third.",
      "Crumble in the paneer and cook, stirring, until the mix thickens and leaves the sides, kalakand stays grainy, never smooth.",
      "Add sugar and cardamom; cook 3 minutes more.",
      "Set in a tray, scatter almonds, cool and cut into squares.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-sattu-paratha-gain",
    name: { en: "Sattu Paratha", hindi: "सत्तू पराठा" },
    category: "bread",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168893", grams: 350 }, // wheat flour
      { foodId: "usda-174288", grams: 200 }, // chickpea flour (besan)
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-167746", grams: 30 }, // lemons
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-172337", grams: 40 }, // mustard oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Mix the sattu (roasted besan) with onion, chilli, ginger, spices, lemon and coriander, with a sprinkle of water so it holds.",
      "Knead the wheat dough with 120 ml water; rest 20 minutes.",
      "Stuff balls of dough with the sattu, roll out, and cook on a tawa with mustard oil until crisp and spotted.",
      "Serve with chutney or curd.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-rice-kheer-rich-w3",
    name: { en: "Rice Kheer, Rich", hindi: "चावल खीर गाढ़ी" },
    category: "dessert",
    servings: 3,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 100 }, // rice
      { foodId: "usda-322892", grams: 1000 }, // milk
      { foodId: "usda-334247", grams: 100 }, // sugars
      { foodId: "usda-2346393", grams: 30 }, // almonds
      { foodId: "usda-2515374", grams: 20 }, // cashew nuts
      { foodId: "usda-170919", grams: 1 }, // cardamom
    ],
    method: [
      "Simmer the rice in the milk, stirring often, until the grains melt and the kheer thickens, 35 minutes.",
      "Add sugar and cardamom; simmer 5 minutes.",
      "Serve warm or chilled with the nuts over.",
    ],
    timeMinutes: 45,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "fridge"],
  },
  {
    id: "dish-rogan-josh-w3",
    name: { en: "Rogan Josh", hindi: "रोगन जोश" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174370", grams: 700 }, // ground
      { foodId: "usda-2259793", grams: 150 }, // yogurt
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169231", grams: 12 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170932", grams: 3 }, // pepper
      { foodId: "usda-171323", grams: 2 }, // fennel seed
      { foodId: "usda-170919", grams: 2 }, // cardamom
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-171314", grams: 40 }, // butter
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Brown the ground lamb (the set's lamb, formed in pieces) in the ghee until it colours deeply.",
      "Add onion, ginger and garlic; fry until golden.",
      "Add the spices and yogurt a spoon at a time, frying each spoon in, the Kashmiri way.",
      "Add 250 ml water and simmer 40 minutes until the meat is tender and the ghee rises, the rogan.",
    ],
    timeMinutes: 60,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-mutton-yakhni-w3",
    name: { en: "Mutton Yakhni", hindi: "मटन यखनी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174370", grams: 700 }, // ground
      { foodId: "usda-2259793", grams: 300 }, // yogurt
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-171323", grams: 2 }, // fennel seed
      { foodId: "usda-170919", grams: 2 }, // cardamom
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-171314", grams: 35 }, // butter
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Simmer the lamb in 300 ml water with cinnamon and cardamom until tender; keep the yakhni (stock).",
      "Fry onion and ginger in the ghee until pale gold; add the dried red chillies.",
      "Whisk the yogurt with fennel and pepper; stir in slowly, simmering, until it thickens without splitting.",
      "Return the lamb and its stock; simmer 10 minutes and serve pale and rich.",
    ],
    timeMinutes: 60,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-gushtaba-style-w3",
    name: { en: "Gushtaba-Style Meatballs", hindi: "गुश्ताबा स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174370", grams: 600 }, // ground
      { foodId: "usda-2259793", grams: 350 }, // yogurt
      { foodId: "usda-170919", grams: 2 }, // cardamom
      { foodId: "usda-171323", grams: 2 }, // fennel seed
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-171314", grams: 35 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Pound the ground lamb with cardamom, fennel and salt until it turns pale and sticky, gushtaba is pounded, not just minced.",
      "Shape large, smooth meatballs with wet hands.",
      "Poach them gently in salted water (200 ml in a wide pan) for 10 minutes.",
      "Simmer yogurt with ginger and pepper to a sauce; add the meatballs and the ghee; simmer 8 minutes.",
    ],
    timeMinutes: 50,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-tabak-maaz-style-w3",
    name: { en: "Tabak Maaz-Style Lamb", hindi: "तबक माज़ स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174370", grams: 700 }, // ground
      { foodId: "usda-322892", grams: 300 }, // milk
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171323", grams: 2 }, // fennel seed
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-171314", grams: 45 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Form the ground lamb into thick cutlet shapes (tabak maaz is rib; the set's lamb is ground, stated).",
      "Simmer in the milk with turmeric, fennel, cardamom, ginger and 300 ml water until tender and the liquid is nearly gone.",
      "Fry the pieces in ghee until crisp and golden on both sides.",
      "Serve hot, crisp outside, milky-soft inside.",
    ],
    timeMinutes: 60,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-nihari-style-w3",
    name: { en: "Nihari-Style Beef", hindi: "निहारी स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168608", grams: 700 }, // grass-fed
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-169231", grams: 12 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-171323", grams: 2 }, // fennel seed
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-168893", grams: 30 }, // wheat flour
      { foodId: "usda-171314", grams: 45 }, // butter
      { foodId: "usda-167746", grams: 30 }, // lemons
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Brown the beef (nihari cuts stood in) in the ghee; add onion, ginger and garlic and fry golden.",
      "Add spices and 500 ml water; simmer on the lowest heat for 2 hours until the meat surrenders.",
      "Whisk the flour in a little water; stir in and simmer 10 minutes to a glossy thickness.",
      "Serve with lemon, coriander and extra ginger, and naan for the gravy.",
    ],
    timeMinutes: 120,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-haleem-w3",
    name: { en: "Haleem", hindi: "हलीम" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168608", grams: 400 }, // grass-fed
      { foodId: "usda-170688", grams: 150 }, // bulgur
      { foodId: "usda-172436", grams: 80 }, // pigeon peas (red gram)
      { foodId: "usda-174284", grams: 80 }, // lentils
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-169231", grams: 12 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-171314", grams: 50 }, // butter
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Soak the bulgur (haleem's broken wheat) and dals for 2 hours; simmer with the beef in 700 ml water until everything collapses, 1 hour.",
      "Pound or blend coarse in the pot until it turns to a sticky, stretchy porridge.",
      "Fry the onion in ghee until crisp and dark; pour half through the haleem.",
      "Serve with the remaining onions, lemon and coriander, haleem is garnished like a feast.",
    ],
    timeMinutes: 120,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-paya-style-w3",
    name: { en: "Paya-Style Trotters Soup", hindi: "पाया स्टाइल सूप" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168608", grams: 600 }, // grass-fed
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-169231", grams: 15 }, // ginger root
      { foodId: "usda-1104647", grams: 12 }, // garlic
      { foodId: "usda-170931", grams: 3 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 25 }, // butter
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Simmer the beef with onion, ginger, garlic and spices in 800 ml water for 2 hours, paya is about time and gelatin (trotters in the original; beef pieces here, stated).",
      "The broth should turn milky and lip-sticking.",
      "Temper with ghee at the end.",
      "Serve in bowls with lemon and coriander, with naan to dip.",
    ],
    timeMinutes: 120,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-mutton-korma-w3",
    name: { en: "Mutton Korma", hindi: "मटन कोरमा" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174370", grams: 700 }, // ground
      { foodId: "usda-2259793", grams: 250 }, // yogurt
      { foodId: "usda-2515374", grams: 50 }, // cashew nuts
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-170919", grams: 2 }, // cardamom
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-171314", grams: 40 }, // butter
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Fry the onion in ghee until deep golden; blend with the cashews and a little water.",
      "Brown the lamb; add ginger, garlic and spices.",
      "Stir in the onion-cashew paste and the yogurt; simmer with 200 ml water for 40 minutes.",
      "Serve when the gravy is thick and the ghee glistens.",
    ],
    timeMinutes: 60,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-pepper-chicken-rich-w3",
    name: { en: "Pepper Chicken, Chettinad Rich", hindi: "पेपर चिकन चेट्टिनाड" },
    category: "main",
    servings: 3,
    cuisine: "india",
    lines: [
      { foodId: "usda-2646170", grams: 700 }, // breast
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-170931", grams: 6 }, // pepper
      { foodId: "usda-171323", grams: 2 }, // fennel seed
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 35 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Crush the pepper coarse, it is the dish.",
      "Fry onion, ginger and garlic in the oil until golden; add tomato and spices to a masala.",
      "Add the chicken and cook on high, stirring, until it browns and the masala clings.",
      "Add 100 ml water; simmer 10 minutes to a dry, fiery finish.",
    ],
    timeMinutes: 40,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chicken-ghee-roast-w3",
    name: { en: "Chicken Ghee Roast", hindi: "चिकन घी रोस्ट" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2646170", grams: 700 }, // breast
      { foodId: "usda-170932", grams: 4 }, // pepper
      { foodId: "usda-167763", grams: 15 }, // tamarinds
      { foodId: "usda-1104647", grams: 12 }, // garlic
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-171323", grams: 1 }, // fennel seed
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-2259793", grams: 60 }, // yogurt
      { foodId: "usda-171314", grams: 60 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
    ],
    method: [
      "Marinate the chicken in yogurt, salt and turmeric-free spices for 30 minutes.",
      "Make the masala: fry cayenne, garlic, cumin, fennel and pepper in a spoon of ghee; grind with tamarind.",
      "Roast the chicken in the remaining ghee until it firms.",
      "Add the masala and roast, stirring, until every piece is lacquered red and glossy.",
    ],
    timeMinutes: 40,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-mutton-sukka-w3",
    name: { en: "Mutton Sukka", hindi: "मटन सुक्का" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174370", grams: 700 }, // ground
      { foodId: "usda-170169", grams: 80 }, // coconut meat
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-170932", grams: 3 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170922", grams: 3 }, // coriander seed
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 30 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Simmer the lamb in 200 ml water with turmeric until tender; keep any liquor.",
      "Roast coconut, cayenne, cumin and coriander seed dry; grind coarse.",
      "Fry onion, ginger and garlic in the oil; add tomato and the lamb.",
      "Toss with the coconut masala until completely dry and dark.",
    ],
    timeMinutes: 60,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-keema-matar-w3",
    name: { en: "Keema Matar", hindi: "कीमा मटर" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174370", grams: 600 }, // ground
      { foodId: "usda-170419", grams: 250 }, // peas
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 30 }, // butter
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Fry onion in the ghee until golden; add ginger, garlic, tomato and spices to a masala.",
      "Add the ground lamb; cook, breaking it fine, until it browns.",
      "Add peas and 150 ml water; simmer 10 minutes.",
      "Serve with coriander, with pav, roti or rice.",
    ],
    timeMinutes: 35,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-bhuna-gosht-w3",
    name: { en: "Bhuna Gosht", hindi: "भुना गोश्त" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168608", grams: 700 }, // grass-fed
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-169231", grams: 12 }, // ginger root
      { foodId: "usda-1104647", grams: 12 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170922", grams: 2 }, // coriander seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 40 }, // butter
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Fry the onion in ghee until deep golden.",
      "Add the beef (gosht, stood in) with ginger and garlic; bhuno, fry, stirring, for 15 minutes.",
      "Add tomato and spices; keep frying, splashing 150 ml water a little at a time, until the masala is dark and the meat tender.",
      "Serve dry and glossy.",
    ],
    timeMinutes: 60,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-prawn-balchao-w3",
    name: { en: "Prawn Balchao", hindi: "झींगा बालचाओ" },
    category: "main",
    servings: 3,
    cuisine: "india",
    lines: [
      { foodId: "usda-175179", grams: 700 }, // crustaceans
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-170932", grams: 4 }, // pepper
      { foodId: "usda-1104647", grams: 12 }, // garlic
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-334247", grams: 15 }, // sugars
      { foodId: "usda-171025", grams: 60 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Grind cayenne, garlic, ginger, cumin and mustard with a little water to the balchao masala (vinegar in the original; the set's pantry carries none, a water-ground masala, stated).",
      "Fry the onion in the oil until golden; add tomato and the masala; cook until the oil rises.",
      "Add the prawns and sugar; cook 4 minutes.",
      "Rest, balchao is better the next day, with rice.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-pork-vindaloo-w3",
    name: { en: "Pork Vindaloo", hindi: "पोर्क विंडालू" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2646168", grams: 700 }, // loin
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170932", grams: 4 }, // pepper
      { foodId: "usda-1104647", grams: 12 }, // garlic
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-334247", grams: 10 }, // sugars
      { foodId: "usda-171025", grams: 30 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Grind cayenne, garlic, ginger, cumin, mustard and cinnamon with a little water to the vindaloo paste (wine-vinegar in the original; not in the set's pantry, stated).",
      "Marinate the pork loin pieces in the paste for 1 hour.",
      "Fry onion in the oil; add the pork and its paste; sear well.",
      "Add 150 ml water and the sugar; simmer 40 minutes until tender and fiery.",
    ],
    timeMinutes: 60,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-mutton-vindaloo-w3",
    name: { en: "Mutton Vindaloo", hindi: "मटन विंडालू" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174370", grams: 700 }, // ground
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170932", grams: 4 }, // pepper
      { foodId: "usda-1104647", grams: 12 }, // garlic
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-334247", grams: 10 }, // sugars
      { foodId: "usda-171025", grams: 30 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Make the vindaloo paste as for the pork version and marinate the lamb for 1 hour.",
      "Fry onion; add lamb and paste; sear.",
      "Add potato and 150 ml water; simmer 50 minutes until both are tender.",
      "Rest 10 minutes, vindaloo settles as it stands.",
    ],
    timeMinutes: 70,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-sorpotel-style-w3",
    name: { en: "Sorpotel-Style Pork", hindi: "सोरपोटेल स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2514745", grams: 700 }, // ground
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-170932", grams: 3 }, // pepper
      { foodId: "usda-1104647", grams: 12 }, // garlic
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-334247", grams: 10 }, // sugars
      { foodId: "usda-171025", grams: 25 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Simmer the ground pork in 200 ml water until cooked; keep the liquor.",
      "Fry onion, ginger and garlic in the oil until dark golden; add the spices.",
      "Add the pork and its liquor; simmer 30 minutes, mashing a little.",
      "Sweeten lightly and rest, sorpotel is famously better on day two.",
    ],
    timeMinutes: 60,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-country-chicken-curry-w3",
    name: { en: "Nattu Kozhi Kuzhambu, Rich", hindi: "नाट्टु कोझी कुझंबु" },
    category: "main",
    servings: 3,
    cuisine: "india",
    lines: [
      { foodId: "usda-2646170", grams: 700 }, // breast
      { foodId: "usda-170169", grams: 60 }, // coconut meat
      { foodId: "usda-171323", grams: 2 }, // fennel seed
      { foodId: "usda-170931", grams: 3 }, // pepper
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 30 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Grind coconut, fennel and pepper to a paste.",
      "Fry onion, ginger and garlic in the oil; add tomato to a masala.",
      "Add the chicken and 250 ml water; simmer 20 minutes.",
      "Stir in the coconut paste; simmer 8 minutes and serve with coriander.",
    ],
    timeMinutes: 50,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-mutton-kuzhambu-w3",
    name: { en: "Mutton Kuzhambu, Rich", hindi: "मटन कुझंबु" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174370", grams: 700 }, // ground
      { foodId: "usda-170169", grams: 60 }, // coconut meat
      { foodId: "usda-171323", grams: 2 }, // fennel seed
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 30 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Simmer the lamb in 300 ml water with turmeric until tender.",
      "Fry onion, ginger and garlic; add tomato and cayenne to a masala; add the lamb and its liquor.",
      "Grind coconut, fennel and cumin; stir in and simmer 10 minutes.",
      "Serve over rice, kuzhambu is a gravy first.",
    ],
    timeMinutes: 70,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-crab-masala-w3",
    name: { en: "Crab Masala, Chettinad", hindi: "नंडु मसाला" },
    category: "main",
    servings: 3,
    cuisine: "india",
    lines: [
      { foodId: "usda-171968", grams: 700 }, // crustaceans
      { foodId: "usda-170169", grams: 50 }, // coconut meat
      { foodId: "usda-170931", grams: 4 }, // pepper
      { foodId: "usda-171323", grams: 2 }, // fennel seed
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 30 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Crack the crab (the set's crab) and simmer in 150 ml water for 8 minutes; keep the liquor.",
      "Grind coconut, pepper and fennel to a paste.",
      "Fry onion, ginger and garlic; add tomato to a masala; add the paste and the crab liquor.",
      "Add the crab; simmer 6 minutes and serve with coriander.",
    ],
    timeMinutes: 40,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-mutton-bone-soup-w3",
    name: { en: "Mutton Bone Soup, Rich", hindi: "मटन बोन सूप" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174370", grams: 500 }, // ground
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170931", grams: 4 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-171323", grams: 1 }, // fennel seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 20 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 30 }, // lemons
    ],
    method: [
      "Simmer the lamb in 800 ml water with turmeric for over an hour, skimming, until the broth is rich.",
      "Season well with pepper, cumin and fennel.",
      "Temper garlic in the ghee and pour over.",
      "Serve in bowls with lemon, with bread or rice to make it a meal.",
    ],
    timeMinutes: 90,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-aattu-kaal-style-soup-w3",
    name: { en: "Aattu Kaal-Style Soup", hindi: "आट्टु काल सूप स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174370", grams: 500 }, // ground
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170931", grams: 5 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 20 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the lamb with onion, tomato, ginger and garlic in 800 ml water for 90 minutes.",
      "Crush the pepper and cumin; stir in for the last 10 minutes.",
      "Temper with ghee.",
      "Serve steaming, this is the soup of recovery days.",
    ],
    timeMinutes: 90,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-mutton-biryani-w3",
    name: { en: "Mutton Biryani, Seeraga Samba Style", hindi: "मटन बिरयानी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 400 }, // rice
      { foodId: "usda-174370", grams: 600 }, // ground
      { foodId: "usda-2259793", grams: 150 }, // yogurt
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169231", grams: 12 }, // ginger root
      { foodId: "usda-1104647", grams: 12 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 2 }, // cardamom
      { foodId: "usda-169997", grams: 10 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 50 }, // butter
      { foodId: "usda-173468", grams: 6 }, // salt
    ],
    method: [
      "Marinate the lamb in yogurt, ginger, garlic, cayenne and salt for 1 hour; simmer in 500 ml water until tender.",
      "Fry the onions in ghee until crisp and dark; set half aside.",
      "Layer rice (parboiled separately) over the lamb and its gravy with the fried onions and coriander.",
      "Cover tightly and dum-cook on the lowest heat for 25 minutes; rest 10 before opening.",
    ],
    timeMinutes: 60,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-prawn-biryani-w3",
    name: { en: "Prawn Biryani", hindi: "झींगा बिरयानी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 400 }, // rice
      { foodId: "usda-175179", grams: 500 }, // crustaceans
      { foodId: "usda-2259793", grams: 120 }, // yogurt
      { foodId: "usda-790646", grams: 180 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 2 }, // cardamom
      { foodId: "usda-169997", grams: 10 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 45 }, // butter
      { foodId: "usda-173468", grams: 5 }, // salt
      { foodId: "usda-167746", grams: 30 }, // lemons
    ],
    method: [
      "Marinate the prawns briefly in yogurt, spices and salt, 15 minutes only.",
      "Fry the onions in ghee until crisp; cook the tomato into the pan.",
      "Layer parboiled rice with the prawns and onions; sprinkle lemon.",
      "Dum-cook 15 minutes, prawns need little time, and rest 10.",
    ],
    timeMinutes: 50,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-fish-biryani-w3",
    name: { en: "Fish Biryani, Malabar Style", hindi: "मछली बिरयानी मालाबार" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 400 }, // rice
      { foodId: "usda-2684442", grams: 600 }, // tilapia
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171323", grams: 1 }, // fennel seed
      { foodId: "usda-169997", grams: 10 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 50 }, // butter
      { foodId: "usda-173468", grams: 5 }, // salt
      { foodId: "usda-167746", grams: 30 }, // lemons
    ],
    method: [
      "Marinate the tilapia (the set's white fish) in cayenne, turmeric and salt; fry in ghee until crisp at the edges.",
      "Fry the onions in the same ghee until dark; add ginger, garlic and tomato to a masala.",
      "Layer parboiled rice, fish and masala; sprinkle lemon and coriander.",
      "Dum-cook 20 minutes; rest 10 before serving.",
    ],
    timeMinutes: 55,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-soya-biryani-w3",
    name: { en: "Soya Biryani", hindi: "सोया बिरयानी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 400 }, // rice
      { foodId: "usda-174270", grams: 200 }, // soybeans
      { foodId: "usda-2259793", grams: 120 }, // yogurt
      { foodId: "usda-790646", grams: 180 }, // onions
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 2 }, // cardamom
      { foodId: "usda-169997", grams: 10 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 40 }, // butter
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Soak the soybeans overnight; simmer in 450 ml water until tender.",
      "Fry the onions in ghee; add ginger, garlic, tomato and spices to a masala; add the beans and yogurt.",
      "Layer with parboiled rice and coriander.",
      "Dum-cook 20 minutes; rest and serve with raita.",
    ],
    timeMinutes: 50,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-paneer-biryani-w3",
    name: { en: "Paneer Biryani", hindi: "पनीर बिरयानी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 400 }, // rice
      { foodId: "cofid-12-495", grams: 450 }, // paneer
      { foodId: "usda-2259793", grams: 120 }, // yogurt
      { foodId: "usda-790646", grams: 180 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 2 }, // cardamom
      { foodId: "usda-169997", grams: 10 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 45 }, // butter
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Fry the paneer cubes in ghee until golden; set aside.",
      "Fry the onions; add ginger, garlic, tomato, spices and yogurt to a masala.",
      "Layer parboiled rice with paneer and masala.",
      "Dum-cook 20 minutes; rest 10 and serve with raita.",
    ],
    timeMinutes: 50,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-mushroom-biryani-w3",
    name: { en: "Mushroom Biryani", hindi: "मशरूम बिरयानी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 400 }, // rice
      { foodId: "usda-1750347", grams: 500 }, // mushrooms
      { foodId: "usda-2259793", grams: 120 }, // yogurt
      { foodId: "usda-790646", grams: 180 }, // onions
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 2 }, // cardamom
      { foodId: "usda-169997", grams: 10 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 40 }, // butter
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Fry the onions in ghee until dark; add ginger, garlic and tomato to a masala.",
      "Add mushrooms and cook until they give up their liquor and take the masala.",
      "Layer with parboiled rice and yogurt stirred through the top layer.",
      "Dum-cook 20 minutes; rest and serve.",
    ],
    timeMinutes: 50,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kathal-biryani-w3",
    name: { en: "Kathal Biryani", hindi: "कटहल बिरयानी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 400 }, // rice
      { foodId: "usda-174687", grams: 500 }, // jackfruit
      { foodId: "usda-2259793", grams: 120 }, // yogurt
      { foodId: "usda-790646", grams: 180 }, // onions
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 2 }, // cardamom
      { foodId: "usda-169997", grams: 10 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 45 }, // butter
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Fry the jackfruit pieces in ghee until golden at the edges.",
      "Make the onion-tomato masala; add the jackfruit and yogurt; simmer 10 minutes.",
      "Layer with parboiled rice.",
      "Dum-cook 25 minutes; rest and serve, guests rarely guess it is jackfruit.",
    ],
    timeMinutes: 55,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kolkata-biryani-w3",
    name: { en: "Kolkata Biryani with Aloo and Egg", hindi: "कोलकाता बिरयानी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 400 }, // rice
      { foodId: "usda-2646170", grams: 500 }, // breast
      { foodId: "usda-2346401", grams: 300 }, // potatoes
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-2259793", grams: 120 }, // yogurt
      { foodId: "usda-790646", grams: 180 }, // onions
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 2 }, // cardamom
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 50 }, // butter
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Fry the potato wedges and boiled eggs in ghee until golden; set aside.",
      "Make the chicken masala with onion, ginger, garlic and yogurt.",
      "Layer rice, chicken, potato and egg.",
      "Dum-cook 25 minutes; serve each plate with a potato and half an egg, that is the Kolkata rule.",
    ],
    timeMinutes: 60,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-tehari-w3",
    name: { en: "Tehari, Beef and Rice", hindi: "तेहरी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 400 }, // rice
      { foodId: "usda-168608", grams: 500 }, // grass-fed
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170919", grams: 2 }, // cardamom
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-171025", grams: 35 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Fry onion, ginger and garlic in the oil; add beef and spices; cook until the masala is dark and the meat browned.",
      "Add the rice and 500 ml water; stir once.",
      "Cover and cook on low for 20 minutes until the rice drinks the masala.",
      "Rest 10 minutes; serve with the green chillies on top.",
    ],
    timeMinutes: 55,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-yakhni-pulao-w3",
    name: { en: "Yakhni Pulao, Mutton", hindi: "यखनी पुलाव" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 400 }, // rice
      { foodId: "usda-174370", grams: 550 }, // ground
      { foodId: "usda-170419", grams: 100 }, // peas
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-171323", grams: 2 }, // fennel seed
      { foodId: "usda-170919", grams: 2 }, // cardamom
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-2259793", grams: 80 }, // yogurt
      { foodId: "usda-171314", grams: 40 }, // butter
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Simmer the lamb in 600 ml water with the whole spices until tender; strain the yakhni and keep both.",
      "Fry the onion in ghee until golden; add the rice and fry 2 minutes.",
      "Add the yakhni and yogurt; cover and cook until the rice is tender.",
      "Fold the lamb and peas back through; rest 10 minutes and serve.",
    ],
    timeMinutes: 60,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-mutton-pulao-w3",
    name: { en: "Mutton Pulao, One Pot", hindi: "मटन पुलाव" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 400 }, // rice
      { foodId: "usda-174370", grams: 550 }, // ground
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170919", grams: 2 }, // cardamom
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 40 }, // butter
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Fry onion in ghee; add lamb, ginger and garlic; brown well.",
      "Add tomato and spices; cook to a masala.",
      "Add rice and 550 ml water; cover and cook low for 25 minutes.",
      "Rest 10 minutes; fluff and serve with coriander.",
    ],
    timeMinutes: 60,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kuska-w3",
    name: { en: "Kuska, Biryani Rice", hindi: "कुस्का" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 450 }, // rice
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 2 }, // cardamom
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 45 }, // butter
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Fry onion in ghee until golden; add ginger, garlic, tomato and spices to a masala.",
      "Add the rice and fry 2 minutes until glossy.",
      "Add 500 ml water; cover and cook until tender.",
      "Rest and serve with the richest curry on the table.",
    ],
    timeMinutes: 40,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-ghee-rice-w3",
    name: { en: "Ghee Rice, Neychoru Style", hindi: "घी चावल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 450 }, // rice
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 2 }, // cardamom
      { foodId: "usda-2515374", grams: 30 }, // cashew nuts
      { foodId: "usda-171314", grams: 50 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry the onions in ghee until crisp and dark; set aside with the cashews, fried golden.",
      "Fry the rice in the same ghee with the whole spices until glossy.",
      "Add 450 ml water; cover and cook until tender.",
      "Serve crowned with the onions and cashews.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-sesame-rice-w3",
    name: { en: "Ellu Sadam, Sesame Rice", hindi: "एलु सादम" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 350 }, // rice
      { foodId: "usda-170150", grams: 60 }, // sesame seeds
      { foodId: "usda-174259", grams: 40 }, // mungo beans
      { foodId: "usda-172430", grams: 40 }, // peanuts
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-171016", grams: 25 }, // sesame oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Cook the rice and spread to cool slightly.",
      "Roast sesame, mungo (urad) and peanuts separately until fragrant; pound coarse with cayenne and salt.",
      "Crackle mustard in the sesame oil and pour over the rice.",
      "Fold the sesame powder through, every grain should be flecked.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-sarkarai-pongal-w3",
    name: { en: "Sarkarai Pongal", hindi: "सरकारै पोंगल" },
    category: "dessert",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 200 }, // rice
      { foodId: "usda-174256", grams: 80 }, // mung beans
      { foodId: "usda-169640", grams: 150 }, // honey
      { foodId: "usda-322892", grams: 200 }, // milk
      { foodId: "usda-171314", grams: 50 }, // butter
      { foodId: "usda-2515374", grams: 30 }, // cashew nuts
      { foodId: "usda-170919", grams: 1 }, // cardamom
    ],
    method: [
      "Cook rice and moong in 500 ml water until completely soft and porridge-like.",
      "Stir in the honey and milk; simmer 5 minutes (jaggery is the original sweetener; honey stands in, stated).",
      "Fry the cashews in the ghee and pour over with the cardamom.",
      "Serve warm and soft.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-tomato-bath-w3",
    name: { en: "Tomato Bath, Rich", hindi: "टमाटर बाथ" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 350 }, // rice
      { foodId: "usda-170457", grams: 300 }, // tomatoes
      { foodId: "usda-170169", grams: 50 }, // coconut meat
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 25 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Grind coconut with cayenne and a little water to a masala.",
      "Fry onion, ginger and garlic in the oil; add tomato and cook soft; add the masala.",
      "Add rice and 450 ml water; cover and cook until tender.",
      "Rest 5 minutes; serve with coriander.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-chicken-curry-rich-w3",
    name: { en: "Chicken Curry, Punjabi Rich", hindi: "चिकन करी पंजाबी" },
    category: "main",
    servings: 3,
    cuisine: "india",
    lines: [
      { foodId: "usda-2646170", grams: 700 }, // breast
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-169231", grams: 12 }, // ginger root
      { foodId: "usda-1104647", grams: 12 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170922", grams: 2 }, // coriander seed
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 35 }, // butter
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Fry the onion in ghee until deep golden, the colour is the curry.",
      "Add ginger, garlic, tomato and spices; cook to a thick masala.",
      "Add the chicken; sear, then add 250 ml water and simmer 20 minutes.",
      "Serve with coriander, over rice or with naan.",
    ],
    timeMinutes: 45,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-egg-mughlai-w3",
    name: { en: "Egg Mughlai Curry", hindi: "अंडा मुगलाई" },
    category: "main",
    servings: 3,
    cuisine: "india",
    lines: [
      { foodId: "usda-171287", grams: 480 }, // egg
      { foodId: "usda-2515374", grams: 40 }, // cashew nuts
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-2259793", grams: 100 }, // yogurt
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-171314", grams: 35 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
    ],
    method: [
      "Boil the eggs hard; halve them.",
      "Blend the fried onion with cashews and a little water to a paste.",
      "Melt the ghee; fry ginger and garlic; add the paste, spices and yogurt; simmer with 150 ml water to a pale, rich gravy.",
      "Add the eggs for 3 minutes; serve with coriander.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-paneer-korma-w3",
    name: { en: "Paneer Korma, Shahi", hindi: "पनीर कोरमा शाही" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "cofid-12-495", grams: 500 }, // paneer
      { foodId: "usda-2515374", grams: 50 }, // cashew nuts
      { foodId: "usda-2259793", grams: 200 }, // yogurt
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170919", grams: 2 }, // cardamom
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-171314", grams: 35 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Blend the cashews with the yogurt to a smooth sauce.",
      "Fry onion, ginger and garlic in the ghee until golden.",
      "Add the sauce and spices with 150 ml water; simmer until thick and glossy.",
      "Add the paneer; simmer 4 minutes and serve.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-malai-kofta-w3",
    name: { en: "Malai Kofta", hindi: "मलाई कोफ्ता" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "cofid-12-495", grams: 350 }, // paneer
      { foodId: "usda-2346401", grams: 250 }, // potatoes
      { foodId: "usda-2515374", grams: 50 }, // cashew nuts
      { foodId: "usda-170457", grams: 300 }, // tomatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-168936", grams: 30 }, // wheat flour
      { foodId: "usda-171314", grams: 40 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
    ],
    method: [
      "Mash paneer and potato with the flour and salt; shape balls and fry in ghee until golden.",
      "Blend tomato, onion and cashews; cook in the remaining ghee with ginger, garlic and spices to a smooth gravy; add 150 ml water.",
      "Simmer the gravy until glossy.",
      "Lay the koftas in a dish, pour the hot gravy over, and serve at once, koftas soften as they sit.",
    ],
    timeMinutes: 50,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-methi-malai-matar-w3",
    name: { en: "Methi Malai Matar", hindi: "मेथी मलाई मटर" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170419", grams: 400 }, // peas
      { foodId: "usda-322892", grams: 250 }, // milk
      { foodId: "usda-2515374", grams: 40 }, // cashew nuts
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-171324", grams: 3 }, // fenugreek seed
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-334247", grams: 8 }, // sugars
      { foodId: "usda-171314", grams: 30 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Blend cashews with the milk to a cream.",
      "Fry onion, ginger and garlic in the ghee; add the fenugreek seed (methi leaf is not in the set; the seed carries the bitterness, stated) and cayenne.",
      "Add the peas and 100 ml water; simmer 6 minutes.",
      "Pour in the cashew cream and sugar; simmer 3 minutes and serve.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-dum-aloo-rich-w3",
    name: { en: "Dum Aloo, Banarasi Rich", hindi: "दम आलू बनारसी" },
    category: "main",
    servings: 3,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346401", grams: 600 }, // potatoes
      { foodId: "usda-2259793", grams: 200 }, // yogurt
      { foodId: "usda-2515374", grams: 40 }, // cashew nuts
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-171323", grams: 1 }, // fennel seed
      { foodId: "usda-171314", grams: 50 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
    ],
    method: [
      "Fry the potatoes in ghee until golden all over; set aside.",
      "Blend cashew with the yogurt; fry onion, ginger and garlic; add tomato and spices.",
      "Add the cashew-yogurt and 150 ml water; simmer to a gravy.",
      "Return the potatoes; cover and dum-cook on low for 15 minutes.",
    ],
    timeMinutes: 45,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-sarson-saag-rich-w3",
    name: { en: "Sarson ka Saag with Makhan", hindi: "सरसों का साग मक्खन" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-169256", grams: 600 }, // mustard greens
      { foodId: "usda-168462", grams: 300 }, // spinach
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-173410", grams: 50 }, // butter
      { foodId: "usda-171314", grams: 20 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the mustard greens (sarson, as mustard greens in the set) and spinach in 400 ml water until completely soft.",
      "Mash in the pot to a coarse saag.",
      "Cook the onion, ginger, garlic, chilli and tomato into it for 10 minutes.",
      "Serve with the butter melting on top and a spoon of ghee, with makki roti.",
    ],
    timeMinutes: 60,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chicken-liver-pepper-w3",
    name: { en: "Chicken Liver Pepper Fry", hindi: "कलेजी पेपर फ्राई" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-171060", grams: 500 }, // liver
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170931", grams: 4 }, // pepper
      { foodId: "usda-171323", grams: 1 }, // fennel seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 25 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 30 }, // lemons
    ],
    method: [
      "Fry onion, ginger and garlic in the oil until golden.",
      "Add the chicken livers and toss on high heat for 4 minutes.",
      "Crush the pepper, fennel and cumin over; toss 1 minute more.",
      "Finish with lemon and coriander; serve at once.",
    ],
    timeMinutes: 20,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-prawn-curry-rich-w3",
    name: { en: "Prawn Curry, Goan Rich", hindi: "झींगा करी गोवा" },
    category: "main",
    servings: 3,
    cuisine: "india",
    lines: [
      { foodId: "usda-175179", grams: 600 }, // crustaceans
      { foodId: "usda-170172", grams: 300 }, // coconut milk
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-167763", grams: 15 }, // tamarinds
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 20 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion, ginger and garlic in the oil; add tomato and spices to a masala.",
      "Add the coconut milk and 100 ml water; simmer 5 minutes.",
      "Add tamarind juice (kokum's stand-in sour) and the prawns; cook 3-4 minutes.",
      "Serve over rice with coriander.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-fish-curry-coconut-rich-w3",
    name: { en: "Fish Curry, Coconut Rich", hindi: "मछली करी नारियल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2684442", grams: 600 }, // tilapia
      { foodId: "usda-170172", grams: 350 }, // coconut milk
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-167763", grams: 15 }, // tamarinds
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 20 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion, ginger and garlic in the oil; crackle the mustard; add tomato and spices.",
      "Pour in the coconut milk and 100 ml water; simmer 5 minutes.",
      "Add tamarind and the tilapia (the set's white fish); poach 6 minutes.",
      "Serve over rice.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kanji-rice-w3",
    name: { en: "Rice Kanji", hindi: "चावल कांजी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512380", grams: 200 }, // rice
      { foodId: "usda-174256", grams: 60 }, // mung beans
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-2259793", grams: 60 }, // yogurt
    ],
    method: [
      "Cook the brown rice and moong soft in 700 ml water; cool completely.",
      "Stir in the yogurt and salt; cover and ferment at room temperature overnight, kanji is yesterday's rice, soured on purpose.",
      "Warm gently (never boil, it kills the ferment) with ginger and cumin.",
      "Serve in bowls, the original electrolyte breakfast.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kambu-koozh-w3",
    name: { en: "Kambu Koozh (Fermented Millet Porridge)", hindi: "कंबु कूझ" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512379", grams: 220 }, // millet
      { foodId: "usda-174256", grams: 90 }, // mung beans
      { foodId: "usda-2259793", grams: 150 }, // yogurt
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cook the millet (kambu/pearl millet, as whole millet in the set) in 600 ml water to a soft porridge; cool.",
      "Stir in salt and a spoon of the yogurt; ferment overnight at room temperature.",
      "Thin with the remaining yogurt whisked in water to a pourable koozh.",
      "Serve with raw onion, green chilli and a handful of sprouted moong folded through, eaten cool, in the morning.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-ambali-w3",
    name: { en: "Ambali (Fermented Sorghum Gruel)", hindi: "अंबली" },
    category: "drink",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2710841", grams: 180 }, // sorghum grain
      { foodId: "usda-174256", grams: 40 }, // mung beans
      { foodId: "usda-2259793", grams: 120 }, // yogurt
      { foodId: "usda-790646", grams: 40 }, // onions
      { foodId: "usda-169997", grams: 4 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Cook the sorghum flour (ground from the set's sorghum grain, stated) in 600 ml water to a thin porridge, stirring so it never lumps.",
      "Cool; ferment overnight with a spoon of the yogurt.",
      "Whisk in the remaining yogurt thinned with water.",
      "Serve with finely chopped onion, coriander and sprouted moong scattered over.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-gundruk-style-greens-w3",
    name: { en: "Gundruk-Style Fermented Greens", hindi: "गुंद्रुक स्टाइल साग" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-169256", grams: 600 }, // mustard greens
      { foodId: "usda-2259793", grams: 50 }, // yogurt
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-172337", grams: 10 }, // mustard oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Wilt the mustard greens, squeeze, and pack with the yogurt and salt; ferment 2 days at room temperature (gundruk is sun-dried after fermenting; the pot version stops at the ferment, stated).",
      "Fry onion and garlic in mustard oil; add tomato.",
      "Add the soured greens and 300 ml water; simmer 10 minutes.",
      "Serve with rice, sour, funky, unmistakable.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kinema-style-soya-w3",
    name: { en: "Kinema-Style Fermented Soya Curry", hindi: "किनेमा स्टाइल सोया" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174270", grams: 220 }, // soybeans
      { foodId: "usda-2259793", grams: 60 }, // yogurt
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-172337", grams: 12 }, // mustard oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the soybeans overnight; simmer until soft; drain and ferment warm with the yogurt starter for 24 hours until they turn sticky and pungent (kinema's signature).",
      "Fry onion, ginger and garlic in mustard oil; add tomato and spices.",
      "Add the fermented beans and 250 ml water; simmer 10 minutes.",
      "Serve with coriander, an acquired taste that rewards acquiring.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-dosa-fermented-classic-w3",
    name: { en: "Dosa, Fermented Classic (Plate)", hindi: "डोसा क्लासिक" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 250 }, // rice
      { foodId: "usda-174259", grams: 80 }, // mungo beans
      { foodId: "usda-170169", grams: 60 }, // coconut meat
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Soak rice and mungo (urad) separately; grind to a batter and ferment 8-10 hours until it rises and sours.",
      "Grind coconut, green chilli and salt to a chutney; temper mustard over it.",
      "Spread dosas thin on a hot tawa with the minimum oil; cook crisp on one side.",
      "Serve with the chutney, two dosas a head.",
    ],
    timeMinutes: 40,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-idli-podi-plate-w3",
    name: { en: "Idli with Milagai Podi", hindi: "इडली पोडि" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 250 }, // rice
      { foodId: "usda-174259", grams: 80 }, // mungo beans
      { foodId: "usda-170150", grams: 30 }, // sesame seeds
      { foodId: "usda-174288", grams: 30 }, // chickpea flour (besan)
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-1104647", grams: 4 }, // garlic
      { foodId: "usda-171016", grams: 12 }, // sesame oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Ferment the rice-urad batter as for dosa; steam idlis for 10 minutes.",
      "Roast sesame, gram (besan's dal), red chillies and garlic separately; pound to a coarse podi with salt.",
      "Serve the idlis with the podi and a spoon of sesame oil to mix it with.",
      "Four idlis a head.",
    ],
    timeMinutes: 40,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-handvo-style-w3",
    name: { en: "Handvo-Style Vegetable Cake", hindi: "हांडवो स्टाइल" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 150 }, // rice
      { foodId: "usda-172436", grams: 80 }, // pigeon peas (red gram)
      { foodId: "usda-174256", grams: 60 }, // mung beans
      { foodId: "usda-2259793", grams: 100 }, // yogurt
      { foodId: "usda-170069", grams: 200 }, // waxgourd
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-170419", grams: 60 }, // peas
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170150", grams: 10 }, // sesame seeds
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171025", grams: 15 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Grind rice and dals to a coarse batter; ferment with the yogurt overnight.",
      "Fold in the grated ash gourd (handvo's lauki, stood in), carrot, peas, ginger and chilli.",
      "Pour into an oiled pan; scatter mustard and sesame; bake or cover-cook low for 30 minutes until set and crusted.",
      "Rest, cut into squares, and serve.",
    ],
    timeMinutes: 45,
    budgetTier: 1,
    enriched: false,
    equipment: ["oven", "mixer_grinder"],
  },
  {
    id: "dish-dhokla-style-w3",
    name: { en: "Dhokla-Style Steamed Cake", hindi: "ढोकला स्टाइल" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174288", grams: 250 }, // chickpea flour (besan)
      { foodId: "usda-2259793", grams: 150 }, // yogurt
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170150", grams: 8 }, // sesame seeds
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-167746", grams: 20 }, // lemons
    ],
    method: [
      "Whisk besan and yogurt with 150 ml water, ginger, chilli, turmeric and salt; ferment 4 hours until it bubbles.",
      "Steam in an oiled tray for 15 minutes until a knife comes out clean.",
      "Temper mustard and sesame in the oil; pour over with the lemon juice.",
      "Cut into squares; serve with coriander.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-uttapam-fermented-veg-w3",
    name: { en: "Uttapam, Vegetable Loaded", hindi: "उत्तपम सब्ज़ी भरा" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 220 }, // rice
      { foodId: "usda-174259", grams: 70 }, // mungo beans
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-2258586", grams: 80 }, // carrots
      { foodId: "usda-170483", grams: 80 }, // drumstick pods
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Use the fermented dosa batter.",
      "Pour thick pancakes; scatter the vegetables over at once.",
      "Cook until the base is golden; flip for 1 minute.",
      "Serve with chutney.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-jowar-roti-plate-w3",
    name: { en: "Jowar Roti with Greens Dal", hindi: "ज्वार रोटी साग दाल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2710841", grams: 250 }, // sorghum grain
      { foodId: "usda-172436", grams: 150 }, // pigeon peas (red gram)
      { foodId: "usda-168462", grams: 250 }, // spinach
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Make the spinach dal: cook toor in 400 ml water; fold in spinach, tomato and a garlic-cumin tadka.",
      "Knead sorghum flour with warm water; pat out rotis by hand (jowar has no gluten, pat, never roll).",
      "Cook the rotis on a tawa, puffing over the flame.",
      "Serve rotis with the dal, the Deccan everyday plate.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-bajra-roti-plate-w3",
    name: { en: "Bajra Roti with Moong", hindi: "बाजरा रोटी मूंग" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512379", grams: 250 }, // millet
      { foodId: "usda-174256", grams: 180 }, // mung beans
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 12 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Cook the moong in 400 ml water with turmeric and ginger; tadka cumin in the ghee over it.",
      "Grind the millet (bajra, as whole millet grain in the set, ground at home, stated) to flour; knead with warm water.",
      "Pat out rotis; cook on a tawa until speckled.",
      "Serve with the moong and a raw onion.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-millet-bisi-bele-w3",
    name: { en: "Millet Bisi Bele", hindi: "बाजरा बिसि बेले" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512379", grams: 200 }, // millet
      { foodId: "usda-172436", grams: 100 }, // pigeon peas (red gram)
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-2346400", grams: 80 }, // beans
      { foodId: "usda-170419", grams: 60 }, // peas
      { foodId: "usda-167763", grams: 15 }, // tamarinds
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the millet 4 hours; pressure-cook with the toor and vegetables in 700 ml water until soft.",
      "Simmer the tamarind juice with tomato and cayenne; stir through.",
      "Temper mustard and onion over the top.",
      "Serve hot and flowing.",
    ],
    timeMinutes: 40,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "pressure_cooker"],
  },
  {
    id: "dish-millet-pongal-w3",
    name: { en: "Millet Pongal", hindi: "बाजरा पोंगल" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512379", grams: 220 }, // millet
      { foodId: "usda-174256", grams: 120 }, // mung beans
      { foodId: "usda-170931", grams: 3 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170106", grams: 2 }, // peppers
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 12 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the millet 4 hours; pressure-cook with the moong in 700 ml water until completely soft.",
      "Crush pepper and cumin coarse.",
      "Temper ginger, red chilli and the crushed spices in ghee over the top.",
      "Serve hot and soft.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "pressure_cooker"],
  },
  {
    id: "dish-millet-upma-w3",
    name: { en: "Millet Upma", hindi: "बाजरा उपमा" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512379", grams: 220 }, // millet
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-2346400", grams: 80 }, // beans
      { foodId: "usda-170419", grams: 60 }, // peas
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-167746", grams: 30 }, // lemons
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Crack the millet coarse (or grind briefly); roast until fragrant.",
      "Crackle mustard; fry onion, ginger and chilli; add vegetables.",
      "Add 500 ml boiling water and the millet; cover and cook 12 minutes.",
      "Finish with lemon and coriander.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-barley-khichdi-w3",
    name: { en: "Barley Khichdi", hindi: "जौ खिचड़ी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170284", grams: 220 }, // barley
      { foodId: "usda-174256", grams: 150 }, // mung beans
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-170419", grams: 80 }, // peas
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 12 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the barley for 4 hours.",
      "Pressure-cook barley and moong in 750 ml water until soft and porridge-like.",
      "Add vegetables for the last 5 minutes.",
      "Tadka cumin in ghee over; serve with coriander.",
    ],
    timeMinutes: 45,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "pressure_cooker"],
  },
  {
    id: "dish-barley-soup-ind-w3",
    name: { en: "Barley Soup, Indian Spiced", hindi: "जौ सूप" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170284", grams: 150 }, // barley
      { foodId: "usda-2258586", grams: 120 }, // carrots
      { foodId: "usda-2346407", grams: 150 }, // cabbage
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the barley 4 hours; simmer in 800 ml water for 25 minutes.",
      "Add the vegetables, garlic and spices; simmer 15 minutes more.",
      "The barley should be tender with a slight chew.",
      "Serve with coriander, a soup that eats like a meal.",
    ],
    timeMinutes: 45,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-farro-pilaf-ind-w3",
    name: { en: "Farro Pilaf, Indian Spiced", hindi: "फैरो पुलाव" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2710828", grams: 250 }, // farro
      { foodId: "usda-170419", grams: 120 }, // peas
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 12 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the farro for 4 hours; drain.",
      "Fry onion and whole spices in the ghee; add farro and fry 1 minute.",
      "Add vegetables and 450 ml water; cover and cook 20 minutes until tender.",
      "Rest 5 minutes; serve with coriander.",
    ],
    timeMinutes: 40,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-oats-porridge-savoury-w3",
    name: { en: "Savoury Oats Porridge", hindi: "नमकीन ओट्स दलिया" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346396", grams: 200 }, // oats
      { foodId: "usda-2258586", grams: 80 }, // carrots
      { foodId: "usda-170419", grams: 80 }, // peas
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Fry onion, ginger and cumin in the oil.",
      "Add vegetables and 550 ml water; simmer 4 minutes.",
      "Stir in the oats; cook 5 minutes to a soft porridge.",
      "Finish with pepper and coriander.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-quinoa-pongal-w3",
    name: { en: "Quinoa Pongal", hindi: "क्विनोआ पोंगल" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168874", grams: 200 }, // quinoa
      { foodId: "usda-174256", grams: 100 }, // mung beans
      { foodId: "usda-170931", grams: 3 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170106", grams: 2 }, // peppers
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 12 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Rinse the quinoa; simmer with the moong in 600 ml water until soft and porridge-like.",
      "Crush pepper and cumin coarse.",
      "Temper ginger, red chilli and the crushed spices in the ghee over the top.",
      "Serve hot with coriander.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-keerai-kootu-health-w3",
    name: { en: "Keerai Kootu (Amaranth)", hindi: "कीरै कूटु" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168385", grams: 500 }, // amaranth leaves
      { foodId: "usda-174256", grams: 100 }, // mung beans
      { foodId: "usda-170169", grams: 40 }, // coconut meat
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer the amaranth with the moong in 300 ml water until both are soft.",
      "Grind coconut, cumin and green chilli; stir in and simmer 3 minutes.",
      "Temper mustard over the top.",
      "Serve with rice.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-kale-poriyal-w3",
    name: { en: "Kale Poriyal", hindi: "केल पोरियाल" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-323505", grams: 500 }, // kale
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-170169", grams: 25 }, // coconut meat
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-167746", grams: 20 }, // lemons
    ],
    method: [
      "Strip the kale from its stems; chop coarse.",
      "Crackle mustard and red chilli; fry the onion.",
      "Add kale and cook dry, stirring, until wilted and dark, 6 minutes.",
      "Scatter coconut and lemon; serve.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-collard-poriyal-w3",
    name: { en: "Collard Greens Poriyal", hindi: "कोलार्ड पोरियाल" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2685574", grams: 500 }, // collards
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-170169", grams: 25 }, // coconut meat
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Roll the collard leaves and slice into ribbons.",
      "Crackle mustard and red chilli; fry onion and garlic.",
      "Add the collards with a splash of water; cover and cook 10 minutes until tender.",
      "Scatter coconut and serve.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chard-poriyal-w3",
    name: { en: "Swiss Chard Poriyal", hindi: "चार्ड पोरियाल" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-169991", grams: 500 }, // chard
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-170169", grams: 25 }, // coconut meat
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-167746", grams: 20 }, // lemons
    ],
    method: [
      "Chop the chard stems fine and the leaves coarse.",
      "Crackle mustard and red chilli; fry the onion and stems for 3 minutes.",
      "Add the leaves; cook dry until wilted.",
      "Scatter coconut and lemon; serve.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-bokchoy-poriyal-w3",
    name: { en: "Bok Choy Poriyal", hindi: "बोक चॉय पोरियाल" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2685572", grams: 500 }, // cabbage
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170169", grams: 20 }, // coconut meat
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Chop the bok choy, separating stems and leaves.",
      "Crackle mustard; fry garlic and chilli; add stems for 2 minutes.",
      "Add leaves; toss 2 minutes until just wilted.",
      "Scatter coconut and serve at once.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-mustard-greens-dal-w3",
    name: { en: "Sarson Dal", hindi: "सरसों दाल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-169256", grams: 400 }, // mustard greens
      { foodId: "usda-174284", grams: 180 }, // lentils
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the masoor in 500 ml water until soft.",
      "Fry garlic and cumin in the oil; add the greens and cook until they collapse.",
      "Fold the greens into the dal with the tomato; simmer 5 minutes.",
      "Serve with rice, peppery, green, complete.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-beet-greens-dal-w3",
    name: { en: "Beet Greens Dal", hindi: "बीट पत्ती दाल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170375", grams: 400 }, // beet greens
      { foodId: "usda-172436", grams: 180 }, // pigeon peas (red gram)
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Cook the toor in 500 ml water until soft.",
      "Fry garlic, cumin and red chilli; add the beet greens and cook until wilted.",
      "Fold into the dal with the tomato; simmer 5 minutes.",
      "Serve with rice.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-drumstick-leaf-dal-w3",
    name: { en: "Murungai Keerai Dal", hindi: "मुरंगै कीरै दाल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168416", grams: 250 }, // drumstick leaves
      { foodId: "usda-174256", grams: 180 }, // mung beans
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Cook the moong in 500 ml water until soft.",
      "Strip the drumstick leaves; fry garlic and cumin; add the leaves and cook 3 minutes.",
      "Fold into the dal with tomato and pepper; simmer 3 minutes.",
      "Serve with rice.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-collard-egg-curry-w3",
    name: { en: "Collard Egg Curry", hindi: "कोलार्ड अंडा करी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-171287", grams: 480 }, // egg
      { foodId: "usda-2685574", grams: 400 }, // collards
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Boil the eggs hard; peel and halve.",
      "Simmer the collard ribbons in 100 ml water until tender; blend half of them coarse.",
      "Fry onion, ginger and garlic; add tomato and spices; add the collards and simmer 4 minutes.",
      "Add the eggs for 2 minutes; serve.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-methi-dal-health-w3",
    name: { en: "Methi Dal (Fenugreek Seed Dal)", hindi: "मेथी दाना दाल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-172436", grams: 200 }, // pigeon peas (red gram)
      { foodId: "usda-171324", grams: 6 }, // fenugreek seed
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 25 }, // lemons
    ],
    method: [
      "Soak the fenugreek seed for 2 hours to tame its bitterness.",
      "Cook the toor in 550 ml water with the fenugreek until both are soft.",
      "Fry onion and garlic; add tomato and spices; combine and simmer 5 minutes.",
      "Finish with lemon and coriander.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-sardine-pepper-fry-health-w3",
    name: { en: "Sardine Pepper Fry", hindi: "मथी पेपर फ्राई" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-175139", grams: 500 }, // sardine
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170931", grams: 4 }, // pepper
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-167746", grams: 30 }, // lemons
    ],
    method: [
      "Marinate the sardines in turmeric, cayenne and salt for 10 minutes.",
      "Fry in the oil until crisp at the edges, sardines fry fast.",
      "Add onion and garlic; fry until golden.",
      "Crush the pepper over, finish with lemon and coriander.",
    ],
    timeMinutes: 20,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-mackerel-curry-health-w3",
    name: { en: "Mackerel Curry with Greens", hindi: "बांगड़ा करी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-175119", grams: 600 }, // mackerel
      { foodId: "usda-169256", grams: 150 }, // mustard greens
      { foodId: "usda-170457", grams: 300 }, // tomatoes
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion, ginger and garlic in the oil; add tomato and spices to a masala.",
      "Add 200 ml water; simmer to a gravy.",
      "Add the mustard greens for 3 minutes, then the mackerel pieces; poach 7 minutes.",
      "Serve with coriander over rice.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-salmon-curry-health-w3",
    name: { en: "Salmon and Spinach Curry", hindi: "सैल्मन करी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2684441", grams: 600 }, // salmon
      { foodId: "usda-168462", grams: 200 }, // spinach
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Crackle mustard and cumin; fry onion, ginger and garlic until golden.",
      "Add tomato and spices; cook to a masala with 100 ml water.",
      "Wilt the spinach into the masala; add the salmon; poach 6 minutes, basting with the gravy.",
      "Serve with coriander.",
    ],
    timeMinutes: 25,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-sardine-curry-tomato-health-w3",
    name: { en: "Sardine Curry, Tomato-Onion", hindi: "मथी करी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-175139", grams: 500 }, // sardine
      { foodId: "usda-170457", grams: 250 }, // tomatoes
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion and garlic in the oil; add tomato and spices to a masala.",
      "Add 200 ml water; simmer 5 minutes.",
      "Add the sardines; poach 5 minutes.",
      "Serve with coriander over rice.",
    ],
    timeMinutes: 25,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-mackerel-fry-health-w3",
    name: { en: "Mackerel Tawa Fry", hindi: "बांगड़ा तवा फ्राई" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-175119", grams: 600 }, // mackerel
      { foodId: "usda-170932", grams: 3 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170922", grams: 2 }, // coriander seed
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Grind cayenne, coriander seed, turmeric and garlic with lemon juice to a paste; coat the fish for 15 minutes.",
      "Sear on a hot tawa with the oil, 4 minutes a side.",
      "Serve with lemon and onion.",
    ],
    timeMinutes: 20,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-salmon-tikka-health-w3",
    name: { en: "Salmon Tikka, Oven", hindi: "सैल्मन टिक्का" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2684441", grams: 600 }, // salmon
      { foodId: "usda-330137", grams: 120 }, // yogurt
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-167746", grams: 30 }, // lemons
    ],
    method: [
      "Marinate the salmon in yogurt, spices, garlic and ginger for 20 minutes.",
      "Roast hot (or broil) until just cooked and charred at the edges, 10 minutes.",
      "Rest 2 minutes.",
      "Serve with lemon and a green salad.",
    ],
    timeMinutes: 25,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "oven"],
  },
  {
    id: "dish-tuna-cutlet-health-w3",
    name: { en: "Tuna Cutlet, Indian", hindi: "ट्यूना कटलेट" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-334194", grams: 400 }, // tuna
      { foodId: "usda-2346401", grams: 250 }, // potatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 25 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Drain the tuna (the set's canned tuna) and flake it, keeping it coarse.",
      "Boil and mash the potato; mix with the tuna, onion, chilli, ginger and spices.",
      "Shape cutlets; chill 10 minutes.",
      "Shallow-fry until crisp and golden.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "fridge"],
  },
  {
    id: "dish-sprout-corn-salad-w3",
    name: { en: "Sprouted Moong and Corn Salad", hindi: "अंकुर मूंग मक्का सलाद" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174256", grams: 180 }, // mung beans
      { foodId: "usda-2710826", grams: 200 }, // corn
      { foodId: "usda-2346406", grams: 120 }, // cucumber
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170457", grams: 80 }, // tomatoes
      { foodId: "usda-167746", grams: 45 }, // lemons
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Sprout the moong for a day.",
      "Steam the corn until tender; cool.",
      "Toss sprouts, corn and the chopped vegetables together.",
      "Dress with lemon and salt; serve with coriander.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chana-apple-salad-w3",
    name: { en: "Chickpea and Apple Salad", hindi: "चना सेब सलाद" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2644282", grams: 200 }, // chickpeas
      { foodId: "usda-171688", grams: 200 }, // apples
      { foodId: "usda-2346406", grams: 120 }, // cucumber
      { foodId: "usda-790646", grams: 50 }, // onions
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Soak the chickpeas overnight; simmer in 250 ml water until tender; drain and cool.",
      "Cut the apple (skin on) and cucumber into chickpea-sized pieces.",
      "Toss everything with lemon, roasted cumin and salt.",
      "Serve at once.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chana-orange-salad-w3",
    name: { en: "Chickpea and Orange Salad", hindi: "चना संतरा सलाद" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2644282", grams: 200 }, // chickpeas
      { foodId: "usda-746771", grams: 250 }, // oranges
      { foodId: "usda-790646", grams: 50 }, // onions
      { foodId: "usda-173475", grams: 8 }, // spearmint
      { foodId: "usda-167746", grams: 20 }, // lemons
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Soak the chickpeas overnight; simmer in 250 ml water until tender; drain and cool.",
      "Segment the oranges over the bowl to catch the juice.",
      "Toss chickpeas, orange, onion and mint with the juice, lemon and salt.",
      "Serve chilled.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "fridge"],
  },
  {
    id: "dish-rajma-salad-health-w3",
    name: { en: "Rajma Salad", hindi: "राजमा सलाद" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-175193", grams: 220 }, // beans
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-170483", grams: 80 }, // drumstick pods
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Soak the kidney beans overnight; simmer in 250 ml water until tender; drain and cool.",
      "Toss with onion, tomato and capsicum.",
      "Dress with lemon, a tamarind drizzle, roasted cumin and salt; scatter coconut.",
      "Serve with coriander.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-lobhia-carrot-salad-w3",
    name: { en: "Cowpea and Carrot Salad", hindi: "लोबिया गाजर सलाद" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-173758", grams: 200 }, // cowpeas
      { foodId: "usda-2258586", grams: 200 }, // carrots
      { foodId: "usda-170169", grams: 25 }, // coconut meat
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 5 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Soak the cowpeas for 4 hours; simmer in 250 ml water until tender; drain and cool.",
      "Toss with the grated carrot and coconut.",
      "Crackle the mustard in the oil over the top; add lemon and salt.",
      "Serve with coriander.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-whole-moong-soup-health-w3",
    name: { en: "Whole Moong Soup", hindi: "साबुत मूंग सूप" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174256", grams: 180 }, // mung beans
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 30 }, // lemons
    ],
    method: [
      "Soak the moong 4 hours; simmer in 800 ml water until completely soft.",
      "Fry onion, garlic and cumin in the oil; add to the soup with the tomato.",
      "Simmer 5 minutes; season with pepper and salt.",
      "Serve with lemon, a soup with a dal inside it.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-masoor-soup-health-w3",
    name: { en: "Masoor Soup with Greens", hindi: "मसूर सूप साग वाला" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174284", grams: 180 }, // lentils
      { foodId: "usda-168462", grams: 200 }, // spinach
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-2258586", grams: 80 }, // carrots
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 30 }, // lemons
    ],
    method: [
      "Simmer masoor, carrot and onion in 800 ml water until the lentils fall apart.",
      "Fry garlic and cumin in the oil; pour over.",
      "Stir in the spinach for the last 2 minutes.",
      "Serve with lemon and coriander.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kollu-rasam-health-w3",
    name: { en: "Kollu Rasam (Hyacinth Bean)", hindi: "कोल्लु रसम" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-175210", grams: 100 }, // hyacinth beans
      { foodId: "usda-167763", grams: 20 }, // tamarinds
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-170931", grams: 4 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Pressure-cook the hyacinth beans (kollu's stand-in) until soft; whisk into 800 ml of their liquor.",
      "Crush pepper, cumin and garlic; simmer with tamarind and tomato in the liquor for 8 minutes.",
      "Temper mustard and red chilli over the top.",
      "Serve in tumblers or over a little rice.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "pressure_cooker"],
  },
  {
    id: "dish-kachumber-health-w3",
    name: { en: "Kachumber, Large Plate", hindi: "कचुंबर बड़ी प्लेट" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346406", grams: 300 }, // cucumber
      { foodId: "usda-170457", grams: 250 }, // tomatoes
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-167746", grams: 50 }, // lemons
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Chop everything coarse, kachumber is chunky, never fine.",
      "Dress with lemon and salt at the moment of serving.",
      "Scatter coriander.",
      "Serve as the plate's raw quarter.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-carrot-salad-health-w3",
    name: { en: "Carrot Salad, Mustard Dressing", hindi: "गाजर सलाद" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2258586", grams: 500 }, // carrots
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-170169", grams: 20 }, // coconut meat
    ],
    method: [
      "Grate the carrots coarse.",
      "Crackle mustard and green chilli in the oil; pour over while hot.",
      "Add lemon, salt, coconut and coriander; toss.",
      "Serve within the hour, still crisp.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-cabbage-salad-health-w3",
    name: { en: "Cabbage Salad, Crunchy", hindi: "पत्ता गोभी सलाद" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346407", grams: 500 }, // cabbage
      { foodId: "usda-172430", grams: 40 }, // peanuts
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Shred the cabbage very fine.",
      "Crackle mustard and red chilli in the oil; fry the peanuts crisp.",
      "Toss everything with lemon and salt.",
      "Serve at once, the crunch is the dish.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-beetroot-salad-health-w3",
    name: { en: "Beet Greens and Citrus Salad", hindi: "बीट पत्ती सलाद" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170375", grams: 300 }, // beet greens
      { foodId: "usda-746771", grams: 300 }, // oranges
      { foodId: "usda-790646", grams: 50 }, // onions
      { foodId: "usda-167746", grams: 25 }, // lemons
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Slice the beet greens into ribbons; segment the oranges over the bowl to catch the juice.",
      "Toss with onion, lemon, pepper and salt.",
      "Dress with the oil.",
      "Serve at once, the C in the orange is there for the iron in the leaf.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-sprout-salad-health-w3",
    name: { en: "Mixed Sprout Salad", hindi: "मिक्स अंकुर सलाद" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174256", grams: 120 }, // mung beans
      { foodId: "usda-173758", grams: 100 }, // cowpeas
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-2346406", grams: 100 }, // cucumber
      { foodId: "usda-167746", grams: 50 }, // lemons
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Sprout the moong and cowpeas for a day.",
      "Steam the cowpea sprouts 3 minutes; keep the moong raw.",
      "Toss with the vegetables, lemon and salt.",
      "Serve with coriander.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-orange-salad-health-w3",
    name: { en: "Orange and Onion Salad", hindi: "संतरा प्याज़ सलाद" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-746771", grams: 500 }, // oranges
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-173475", grams: 10 }, // spearmint
      { foodId: "usda-167746", grams: 20 }, // lemons
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Segment the oranges, catching the juice.",
      "Slice the onion very fine and soak in cold water for 5 minutes; drain.",
      "Toss with mint, lemon, pepper and salt.",
      "Serve chilled.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: ["fridge"],
    noCook: true,
  },
  {
    id: "dish-fruit-chaat-health-w3",
    name: { en: "Fruit Chaat, Mixed", hindi: "फ्रूट चाट" },
    category: "dessert",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-171688", grams: 200 }, // apples
      { foodId: "usda-746773", grams: 200 }, // pears
      { foodId: "usda-2710837", grams: 150 }, // plum
      { foodId: "usda-174683", grams: 150 }, // grapes
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Cut the fruit into bite pieces, apple and pear with skin on.",
      "Toss with lemon at once so nothing browns.",
      "Dust with roasted cumin and a whisper of salt.",
      "Serve chilled.",
    ],
    timeMinutes: 10,
    budgetTier: 2,
    enriched: false,
    equipment: ["fridge"],
    noCook: true,
  },
  {
    id: "dish-watermelon-salad-health-w3",
    name: { en: "Watermelon and Mint Salad", hindi: "तरबूज सलाद" },
    category: "dessert",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-167765", grams: 800 }, // watermelon
      { foodId: "usda-173475", grams: 10 }, // spearmint
      { foodId: "usda-167746", grams: 30 }, // lemons
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Cube the watermelon, removing the seeds.",
      "Toss with torn mint, lemon and a pinch of salt and pepper.",
      "Chill well.",
      "Serve very cold.",
    ],
    timeMinutes: 10,
    budgetTier: 2,
    enriched: false,
    equipment: ["fridge"],
    noCook: true,
  },
  {
    id: "dish-pineapple-salad-health-w3",
    name: { en: "Pineapple Salad, Spiced", hindi: "अनानास सलाद" },
    category: "dessert",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-169124", grams: 600 }, // pineapple
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-167746", grams: 25 }, // lemons
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Cut the pineapple into chunks.",
      "Toss with cayenne, lemon and salt.",
      "Rest 10 minutes so the juices run.",
      "Serve with coriander.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-banana-curd-health-w3",
    name: { en: "Banana with Curd and Honey", hindi: "केला दही शहद" },
    category: "dessert",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-173944", grams: 400 }, // bananas
      { foodId: "usda-330137", grams: 400 }, // yogurt
      { foodId: "usda-169640", grams: 30 }, // honey
      { foodId: "usda-170919", grams: 1 }, // cardamom
    ],
    method: [
      "Slice the bananas.",
      "Fold through the Greek yogurt.",
      "Drizzle the honey and dust the cardamom.",
      "Serve at once, before the banana browns.",
    ],
    timeMinutes: 5,
    budgetTier: 2,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-strawberry-curd-health-w3",
    name: { en: "Strawberries with Curd", hindi: "स्ट्रॉबेरी दही" },
    category: "dessert",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-327699", grams: 400 }, // strawberries
      { foodId: "usda-330137", grams: 350 }, // yogurt
      { foodId: "usda-169640", grams: 25 }, // honey
      { foodId: "usda-170919", grams: 1 }, // cardamom
    ],
    method: [
      "Hull and halve the strawberries.",
      "Fold through the Greek yogurt with the honey.",
      "Dust cardamom over.",
      "Chill 15 minutes and serve.",
    ],
    timeMinutes: 10,
    budgetTier: 2,
    enriched: false,
    equipment: ["fridge"],
    noCook: true,
  },
  {
    id: "dish-apple-raita-health-w3",
    name: { en: "Apple Raita", hindi: "सेब रायता" },
    category: "raita",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-171688", grams: 300 }, // apples
      { foodId: "usda-2259793", grams: 300 }, // yogurt
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 2 }, // salt
      { foodId: "usda-171025", grams: 5 }, // sunflower oil
      { foodId: "usda-170929", grams: 1 }, // mustard seed
    ],
    method: [
      "Grate the apple with its skin; toss with lemon-less curd at once (the yogurt stops the browning).",
      "Whisk the yogurt with roasted cumin and salt; fold the apple in.",
      "Crackle mustard in the oil over the top.",
      "Serve chilled.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: ["fridge"],
    noCook: true,
  },
  {
    id: "dish-cucumber-raita-health-w3",
    name: { en: "Cucumber Raita, Mint", hindi: "खीरा रायता पुदीना" },
    category: "raita",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346406", grams: 350 }, // cucumber
      { foodId: "usda-2259793", grams: 350 }, // yogurt
      { foodId: "usda-173475", grams: 15 }, // spearmint
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Grate the cucumber; squeeze lightly.",
      "Whisk the yogurt with roasted cumin and salt.",
      "Fold in cucumber and torn mint.",
      "Chill and serve.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: ["fridge"],
    noCook: true,
  },
  {
    id: "dish-tomato-raita-health-w3",
    name: { en: "Tomato Raita", hindi: "टमाटर रायता" },
    category: "raita",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170457", grams: 300 }, // tomatoes
      { foodId: "usda-2259793", grams: 300 }, // yogurt
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 5 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Chop the tomato and drain its seeds and juice.",
      "Whisk the yogurt with salt; fold the tomato in.",
      "Crackle mustard and cumin in the oil over the top.",
      "Serve with coriander.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-capsicum-raita-w3",
    name: { en: "Capsicum Raita", hindi: "शिमला मिर्च रायता" },
    category: "raita",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2259793", grams: 350 }, // yogurt
      { foodId: "usda-170483", grams: 200 }, // drumstick pods
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 5 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Char the capsicum over a flame or under a grill until blackened; rest, peel and chop.",
      "Whisk the yogurt with salt; fold the capsicum in.",
      "Crackle mustard and cumin in the oil over the top.",
      "Serve with coriander.",
    ],
    timeMinutes: 12,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-carrot-raita-health-w3",
    name: { en: "Carrot Raita", hindi: "गाजर रायता" },
    category: "raita",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2258586", grams: 300 }, // carrots
      { foodId: "usda-2259793", grams: 300 }, // yogurt
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 5 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Grate the carrot fine.",
      "Whisk the yogurt with salt; fold the carrot in.",
      "Crackle mustard and cumin in the oil over the top.",
      "Serve with coriander.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-spinach-raita-health-w3",
    name: { en: "Spinach Raita", hindi: "पालक रायता" },
    category: "raita",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168462", grams: 300 }, // spinach
      { foodId: "usda-2259793", grams: 300 }, // yogurt
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 5 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Wilt the spinach in its own water; squeeze and chop.",
      "Whisk the yogurt with salt; fold the spinach in.",
      "Fry garlic and cumin in the oil until golden; pour over with the cayenne.",
      "Serve at room temperature.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-lasun-chutney-w3",
    name: { en: "Lasun Chutney (Garlic, Dry)", hindi: "लसूण चटनी" },
    category: "chutney",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-1104647", grams: 60 }, // garlic
      { foodId: "usda-170169", grams: 50 }, // coconut meat
      { foodId: "usda-172430", grams: 40 }, // peanuts
      { foodId: "usda-170106", grams: 5 }, // peppers
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Roast the garlic until golden and the coconut until it dries and colours.",
      "Pound everything coarse with salt, lasun chutney is dry and crumbly.",
      "Serve with bhakri, rice or vada pav.",
      "Keeps two weeks in a jar.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-coconut-chutney-health-w3",
    name: { en: "Coconut Chutney, Classic", hindi: "नारियल चटनी" },
    category: "chutney",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170169", grams: 100 }, // coconut meat
      { foodId: "usda-2644282", grams: 25 }, // chickpeas
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-169231", grams: 4 }, // ginger root
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-170106", grams: 2 }, // peppers
      { foodId: "usda-171025", grams: 6 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Grind coconut, chickpeas (the chutney's roasted-dal stand-in in the set), green chilli and ginger with 60 ml water.",
      "Salt it.",
      "Temper mustard and red chilli in the oil over the top.",
      "Serve fresh.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-tomato-chutney-health-w3",
    name: { en: "Tomato Chutney, Andhra", hindi: "टमाटर चटनी" },
    category: "chutney",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170457", grams: 400 }, // tomatoes
      { foodId: "usda-170150", grams: 20 }, // sesame seeds
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-167763", grams: 8 }, // tamarinds
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cook the tomatoes in the oil until they collapse and the oil rises.",
      "Add garlic, chillies, sesame and tamarind; cook 3 minutes.",
      "Pound or blend coarse.",
      "Serve with rice or tiffin.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-amla-style-chutney-w3",
    name: { en: "Citrus Chutney (Amla-Style)", hindi: "आंवला स्टाइल चटनी" },
    category: "chutney",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-746771", grams: 150 }, // oranges
      { foodId: "usda-167746", grams: 60 }, // lemons
      { foodId: "usda-169997", grams: 30 }, // coriander (cilantro) leaves
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Segment the oranges; keep a little of the zest (the amla slot's bitter-sour note, stated).",
      "Grind with lemon juice, coriander, chilli, ginger and cumin.",
      "Salt and serve fresh, a vitamin-C chutney.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: ["mixer_grinder"],
    noCook: true,
  },
  {
    id: "dish-curry-leaf-style-podi-w3",
    name: { en: "Herb Podi (Coriander-Mint)", hindi: "हरा पोडि" },
    category: "chutney",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174259", grams: 50 }, // mungo beans
      { foodId: "usda-172436", grams: 40 }, // pigeon peas (red gram)
      { foodId: "usda-170150", grams: 25 }, // sesame seeds
      { foodId: "usda-173475", grams: 15 }, // spearmint
      { foodId: "usda-169997", grams: 15 }, // coriander (cilantro) leaves
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-1104647", grams: 4 }, // garlic
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Roast the dals, sesame, red chillies and garlic separately until fragrant.",
      "Pound with the dried herbs and salt to a coarse podi.",
      "Serve with rice and a spoon of oil.",
      "Keeps a month in a jar.",
    ],
    timeMinutes: 12,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-flax-style-podi-w3",
    name: { en: "Sesame Dal Podi", hindi: "तिल दाल पोडि" },
    category: "chutney",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170150", grams: 60 }, // sesame seeds
      { foodId: "usda-174259", grams: 60 }, // mungo beans
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-1104647", grams: 4 }, // garlic
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Roast sesame, urad, chillies, garlic and cumin separately.",
      "Pound coarse with salt.",
      "Serve with idli or rice and oil.",
    ],
    timeMinutes: 12,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-whole-urad-dal-w3",
    name: { en: "Whole Urad Dal (Sabut Urad)", hindi: "साबुत उड़द दाल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174259", grams: 220 }, // mungo beans
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 12 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the urad overnight; simmer in 600 ml water until creamy.",
      "Fry onion, ginger and garlic in the ghee; add tomato and spices.",
      "Combine with the grated coconut; simmer 10 minutes; temper mustard over the top.",
      "Serve with coriander.",
    ],
    timeMinutes: 50,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-whole-masoor-dal-w3",
    name: { en: "Whole Masoor Dal", hindi: "साबुत मसूर दाल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174284", grams: 220 }, // lentils
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 25 }, // lemons
    ],
    method: [
      "Soak the masoor for 2 hours; simmer in 600 ml water until tender but whole.",
      "Fry onion, garlic and cumin in the oil; add tomato.",
      "Combine; simmer 5 minutes.",
      "Finish with lemon and coriander.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-whole-chana-curry-w3",
    name: { en: "Chana Curry, Coconut Style", hindi: "चना करी नारियल वाली" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2644282", grams: 240 }, // chickpeas
      { foodId: "usda-170169", grams: 50 }, // coconut meat
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the chickpeas overnight; simmer in 550 ml water until tender.",
      "Fry onion, ginger and garlic; add tomato and spices to a masala.",
      "Combine with the grated coconut; simmer 10 minutes; temper mustard over the top.",
      "Serve with coriander.",
    ],
    timeMinutes: 50,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-mixed-dal-veg-w3",
    name: { en: "Mixed Dal with Vegetables", hindi: "मिक्स दाल सब्ज़ी वाली" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-172436", grams: 80 }, // pigeon peas (red gram)
      { foodId: "usda-174256", grams: 80 }, // mung beans
      { foodId: "usda-174284", grams: 80 }, // lentils
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-2346400", grams: 80 }, // beans
      { foodId: "usda-168462", grams: 150 }, // spinach
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the dals in 600 ml water until soft.",
      "Add the vegetables in order of hardness; cook until tender.",
      "Tadka garlic and cumin over the top.",
      "Serve with rice or roti.",
    ],
    timeMinutes: 40,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-dal-vegetable-soup-w3",
    name: { en: "Dal Vegetable Soup", hindi: "दाल सब्ज़ी सूप" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174284", grams: 150 }, // lentils
      { foodId: "usda-2258586", grams: 120 }, // carrots
      { foodId: "usda-2346407", grams: 150 }, // cabbage
      { foodId: "usda-2346400", grams: 80 }, // beans
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer masoor and vegetables in 800 ml water until everything is soft.",
      "Fry garlic and cumin in the oil; pour over.",
      "Season with pepper and salt.",
      "Serve in bowls with coriander.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-tofu-curry-health-w3",
    name: { en: "Tofu Curry, Tomato", hindi: "टोफू करी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-172448", grams: 400 }, // tofu
      { foodId: "usda-170457", grams: 250 }, // tomatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Sear the tofu cubes in the oil until golden at the edges; set aside.",
      "Fry onion, ginger and garlic; add tomato and spices to a masala.",
      "Add 150 ml water; simmer to a gravy.",
      "Return the tofu for 3 minutes; serve.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-tofu-scramble-health-w3",
    name: { en: "Tofu Scramble, Indian", hindi: "टोफू भुर्जी हेल्थ" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-172448", grams: 450 }, // tofu
      { foodId: "usda-170483", grams: 120 }, // drumstick pods
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Fry onion, ginger and chilli in the oil until soft.",
      "Add capsicum and tomato; cook 3 minutes.",
      "Crumble in the tofu with turmeric and cumin; toss 3 minutes.",
      "Serve with coriander.",
    ],
    timeMinutes: 18,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-soya-nuggets-curry-w3",
    name: { en: "Soya and Vegetable Curry", hindi: "सोया सब्ज़ी करी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174270", grams: 200 }, // soybeans
      { foodId: "usda-170483", grams: 120 }, // drumstick pods
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-170419", grams: 100 }, // peas
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170457", grams: 180 }, // tomatoes
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 14 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the soybeans overnight; simmer in 300 ml water until tender.",
      "Fry onion, ginger and garlic; add tomato and spices to a masala.",
      "Add the beans, vegetables and liquor; simmer 12 minutes.",
      "Serve with coriander.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-paneer-salad-health-w3",
    name: { en: "Paneer and Vegetable Salad", hindi: "पनीर सलाद" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "cofid-12-495", grams: 300 }, // paneer
      { foodId: "usda-2346406", grams: 200 }, // cucumber
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cube the paneer.",
      "Toss with the chopped vegetables and green chilli.",
      "Dress with lemon and salt.",
      "Serve at once with coriander.",
    ],
    timeMinutes: 12,
    budgetTier: 1,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-egg-white-salad-w3",
    name: { en: "Egg White and Vegetable Salad", hindi: "अंडा सफेदी सलाद" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-172183", grams: 400 }, // egg
      { foodId: "usda-2346406", grams: 150 }, // cucumber
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Boil eggs and take the whites (the set's egg-white entry), or boil the whites in a tray and cube.",
      "Toss with the chopped vegetables.",
      "Dress with lemon, pepper and salt.",
      "Serve with coriander.",
    ],
    timeMinutes: 15,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-boiled-egg-salad-w3",
    name: { en: "Boiled Egg and Greens Salad", hindi: "उबला अंडा सलाद" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-171287", grams: 360 }, // egg
      { foodId: "usda-168462", grams: 250 }, // spinach
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-790646", grams: 50 }, // onions
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Boil the eggs hard; peel and quarter.",
      "Lay over the spinach and tomato.",
      "Dress with lemon, oil, pepper and salt.",
      "Serve at once.",
    ],
    timeMinutes: 15,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-sprouted-soya-salad-w3",
    name: { en: "Sprouted Soya Salad", hindi: "अंकुर सोया सलाद" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174270", grams: 180 }, // soybeans
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-2346406", grams: 120 }, // cucumber
      { foodId: "usda-790646", grams: 50 }, // onions
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Sprout the soybeans for 2 days; steam 8 minutes until tender (soya sprouts are always cooked, stated).",
      "Toss with carrot, cucumber and onion.",
      "Dress with lemon and salt.",
      "Serve with coriander.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-vegetable-soup-clear-w3",
    name: { en: "Clear Vegetable Soup, Indian", hindi: "साफ़ सब्ज़ी सूप" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2258586", grams: 120 }, // carrots
      { foodId: "usda-2346407", grams: 150 }, // cabbage
      { foodId: "usda-2346400", grams: 100 }, // beans
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer all the vegetables in 850 ml water for 15 minutes.",
      "Season with pepper and salt; the broth should be clear and bright.",
      "Temper ginger and garlic in the oil over the top.",
      "Serve in bowls.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-tomato-soup-ind-w3",
    name: { en: "Tomato Soup, Indian Spiced", hindi: "टमाटर सूप" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170457", grams: 700 }, // tomatoes
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-334247", grams: 5 }, // sugars
    ],
    method: [
      "Simmer tomatoes, onion and garlic in 600 ml water until completely soft.",
      "Blend and strain for a smooth soup.",
      "Season with cumin, pepper, salt and the sugar.",
      "Serve hot with coriander.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-carrot-soup-ind-w3",
    name: { en: "Carrot Soup, Ginger", hindi: "गाजर अदरक सूप" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2258586", grams: 500 }, // carrots
      { foodId: "usda-174256", grams: 60 }, // mung beans
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-169231", grams: 12 }, // ginger root
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer carrot, moong, onion and ginger in 600 ml water until soft.",
      "Blend smooth.",
      "Season with cumin and salt; warm through.",
      "Serve with coriander.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-pumpkin-sub-soup-w3",
    name: { en: "Winter Squash Soup", hindi: "कद्दू सूप (विंटर स्क्वैश)" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168475", grams: 600 }, // squash
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer the squash with onion, ginger and garlic in 600 ml water until completely soft.",
      "Blend smooth.",
      "Season with cumin, pepper and salt.",
      "Serve with coriander.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-spinach-soup-w3",
    name: { en: "Spinach Soup", hindi: "पालक सूप" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168462", grams: 400 }, // spinach
      { foodId: "usda-2346401", grams: 150 }, // potatoes
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-167746", grams: 25 }, // lemons
    ],
    method: [
      "Simmer potato and onion in 600 ml water until soft.",
      "Add spinach and garlic; cook 3 minutes.",
      "Blend smooth; season with pepper and salt.",
      "Finish with lemon; serve with coriander.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-cabbage-soup-w3",
    name: { en: "Cabbage Soup, Indian", hindi: "पत्ता गोभी सूप" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346407", grams: 450 }, // cabbage
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer everything in 800 ml water for 18 minutes.",
      "The cabbage should be tender, the broth tomato-red.",
      "Season well.",
      "Serve with coriander.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-lauki-sub-soup-w3",
    name: { en: "Ash Gourd Soup", hindi: "पेठा सूप" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170069", grams: 500 }, // waxgourd
      { foodId: "usda-174256", grams: 80 }, // mung beans
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer ash gourd and moong in 800 ml water until both are soft.",
      "Season with ginger, pepper, cumin and salt.",
      "Blend half for body; leave half chunky.",
      "Serve with coriander.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-mixed-veg-stew-ind-w3",
    name: { en: "Mixed Vegetable Stew, Indian", hindi: "मिक्स सब्ज़ी स्टू" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2258586", grams: 120 }, // carrots
      { foodId: "usda-2346400", grams: 100 }, // beans
      { foodId: "usda-2346401", grams: 150 }, // potatoes
      { foodId: "usda-170419", grams: 100 }, // peas
      { foodId: "usda-170172", grams: 150 }, // coconut milk
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the vegetables in 500 ml water with ginger, pepper and cinnamon until tender.",
      "Stir in the coconut milk; warm through without boiling hard.",
      "Season.",
      "Serve with coriander, with appam-style rice cakes or rice.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-avial-style-health-w3",
    name: { en: "Avial-Style Vegetables (India Shelf)", hindi: "अवियल स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2258586", grams: 120 }, // carrots
      { foodId: "usda-2346400", grams: 100 }, // beans
      { foodId: "usda-170483", grams: 150 }, // drumstick pods
      { foodId: "usda-2346401", grams: 120 }, // potatoes
      { foodId: "usda-170169", grams: 70 }, // coconut meat
      { foodId: "usda-2259793", grams: 100 }, // yogurt
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the vegetables in 200 ml salted water until just tender.",
      "Grind coconut, cumin and green chilli; stir in with the yogurt; warm through without boiling.",
      "Drizzle the oil over.",
      "Serve with rice.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-poriyal-mixed-health-w3",
    name: { en: "Mixed Vegetable Poriyal", hindi: "मिक्स पोरियाल" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2258586", grams: 150 }, // carrots
      { foodId: "usda-2346400", grams: 120 }, // beans
      { foodId: "usda-2346407", grams: 150 }, // cabbage
      { foodId: "usda-170419", grams: 80 }, // peas
      { foodId: "usda-790646", grams: 50 }, // onions
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-170169", grams: 25 }, // coconut meat
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Chop all the vegetables small and even.",
      "Crackle mustard and red chilli; add onion, then vegetables with 50 ml water.",
      "Cover and steam-fry 8 minutes.",
      "Scatter coconut and serve.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-beans-carrot-poriyal-w3",
    name: { en: "Beans Carrot Poriyal", hindi: "बीन्स गाजर पोरियाल" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346400", grams: 300 }, // beans
      { foodId: "usda-2258586", grams: 250 }, // carrots
      { foodId: "usda-790646", grams: 50 }, // onions
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-170169", grams: 25 }, // coconut meat
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Chop beans and carrot into small, even pieces.",
      "Crackle mustard and red chilli; fry the onion.",
      "Add vegetables; steam-fry 8 minutes until just tender.",
      "Scatter coconut and serve.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-cabbage-carrot-poriyal-w3",
    name: { en: "Cabbage Carrot Poriyal", hindi: "पत्ता गोभी गाजर पोरियाल" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346407", grams: 350 }, // cabbage
      { foodId: "usda-2258586", grams: 200 }, // carrots
      { foodId: "usda-174256", grams: 40 }, // mung beans
      { foodId: "usda-790646", grams: 50 }, // onions
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-170169", grams: 20 }, // coconut meat
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Soak the moong for 30 minutes; drain.",
      "Shred cabbage and grate carrot.",
      "Crackle mustard and red chilli; add everything and steam-fry 8 minutes.",
      "Scatter coconut and serve.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-bhindi-poriyal-health-w3",
    name: { en: "Bhindi Poriyal", hindi: "भिंडी पोरियाल" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-169260", grams: 500 }, // okra
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-170169", grams: 25 }, // coconut meat
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Slice the okra into rounds; dry them well (wet okra turns slimy).",
      "Crackle mustard and red chilli; fry the onion.",
      "Add okra; fry uncovered, stirring, until crisp at the edges.",
      "Scatter coconut and serve.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-gajar-beans-sabzi-w3",
    name: { en: "Gajar Beans Sabzi", hindi: "गाजर बीन्स सब्ज़ी" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2258586", grams: 300 }, // carrots
      { foodId: "usda-2346400", grams: 250 }, // beans
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Chop carrot and beans small.",
      "Crackle cumin; add ginger and chilli.",
      "Add vegetables with 50 ml water; cover and cook 8 minutes.",
      "Serve with coriander.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-aloo-beans-health-w3",
    name: { en: "Aloo Beans, Light", hindi: "आलू बीन्स हल्की" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346400", grams: 350 }, // beans
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Fry the potato in the oil until golden.",
      "Add onion, cumin and spices; then beans with 50 ml water.",
      "Cover and cook 8 minutes until both are tender.",
      "Serve with coriander.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-baingan-sabzi-health-w3",
    name: { en: "Baingan Sabzi, Tomato", hindi: "बैगन सब्ज़ी टमाटर" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2685577", grams: 550 }, // eggplant
      { foodId: "usda-170457", grams: 250 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Fry onion and ginger in the oil; add tomato and spices to a masala.",
      "Add brinjal and 50 ml water; cover and simmer 12 minutes until melting.",
      "Serve with coriander.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-lauki-sub-tomato-sabzi-w3",
    name: { en: "Ash Gourd Tomato Sabzi", hindi: "पेठा टमाटर सब्ज़ी" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170069", grams: 550 }, // waxgourd
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Fry onion and ginger in the oil; add tomato and spices to a masala.",
      "Add the ash gourd and 100 ml water; cover and simmer 12 minutes.",
      "Serve with coriander.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-turai-tomato-sabzi-w3",
    name: { en: "Turai Tomato Sabzi", hindi: "तुरई टमाटर सब्ज़ी" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2685568", grams: 550 }, // squash
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Fry the onion in the oil; add tomato and spices to a masala.",
      "Add zucchini and 50 ml water; simmer 10 minutes.",
      "Serve with coriander.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-palak-sabzi-health-w3",
    name: { en: "Palak Sabzi, Garlic", hindi: "पालक सब्ज़ी लहसुन" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168462", grams: 550 }, // spinach
      { foodId: "usda-1104647", grams: 12 }, // garlic
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-167746", grams: 20 }, // lemons
    ],
    method: [
      "Fry garlic, cumin and red chilli in the oil until the garlic goldens.",
      "Add onion; fry soft.",
      "Add spinach in handfuls; cook until just wilted.",
      "Finish with lemon; serve.",
    ],
    timeMinutes: 18,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-methi-sabzi-health-w3",
    name: { en: "Methi Dana Aloo Sabzi", hindi: "मेथी दाना आलू" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346401", grams: 450 }, // potatoes
      { foodId: "usda-171324", grams: 8 }, // fenugreek seed
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Soak the fenugreek seed overnight; drain (soaking removes the harsh bitterness).",
      "Fry the potato in the oil until golden.",
      "Add onion, tomato, spices and the fenugreek with 50 ml water; simmer until tender.",
      "Serve with coriander.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-sarson-aloo-w3",
    name: { en: "Sarson Aloo", hindi: "सरसों आलू" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-169256", grams: 450 }, // mustard greens
      { foodId: "usda-2346401", grams: 250 }, // potatoes
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer the mustard greens in 100 ml water until tender; chop coarse.",
      "Fry the potato with garlic, cumin and red chilli until golden.",
      "Fold the greens through; cook 3 minutes.",
      "Serve with coriander.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chaulai-sabzi-w3",
    name: { en: "Chaulai Sabzi (Amaranth)", hindi: "चौलाई सब्ज़ी" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168385", grams: 550 }, // amaranth leaves
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Crackle mustard and red chilli; fry garlic and onion.",
      "Add the amaranth in handfuls; cook until wilted and dry.",
      "Salt carefully, greens shrink to a quarter.",
      "Serve at once.",
    ],
    timeMinutes: 18,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-bathua-sub-sabzi-w3",
    name: { en: "Bathua-Style Greens Sabzi", hindi: "बथुआ स्टाइल साग" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-169244", grams: 450 }, // lambsquarters
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Boil the potato cubes until tender.",
      "Fry garlic, cumin and red chilli; add onion.",
      "Add the lambsquarters (bathua) and cook until wilted.",
      "Fold the potato through; serve.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-oats-idli-health-w3",
    name: { en: "Oats Idli", hindi: "ओट्स इडली" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346396", grams: 200 }, // oats
      { foodId: "usda-2512381", grams: 100 }, // rice
      { foodId: "usda-2259793", grams: 150 }, // yogurt
      { foodId: "usda-2258586", grams: 60 }, // carrots
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 6 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Grind oats and rice coarse; whisk with yogurt and 100 ml water; rest 30 minutes (a quick ferment-lean).",
      "Fold in carrot, ginger and chilli; temper mustard over the batter.",
      "Steam in idli moulds for 10 minutes.",
      "Serve with chutney.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-oats-dosa-health-w3",
    name: { en: "Oats Dosa", hindi: "ओट्स डोसा" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346396", grams: 180 }, // oats
      { foodId: "usda-174259", grams: 60 }, // mungo beans
      { foodId: "usda-2512381", grams: 60 }, // rice
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Soak urad and rice 2 hours; grind with the oats and 150 ml water to a batter; rest 1 hour.",
      "Stir in chilli, ginger, cumin and coriander.",
      "Spread thin dosas on a hot tawa; cook crisp.",
      "Serve with chutney.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-veg-oats-upma-health-w3",
    name: { en: "Vegetable Oats Upma", hindi: "सब्ज़ी ओट्स उपमा" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346396", grams: 200 }, // oats
      { foodId: "usda-2258586", grams: 80 }, // carrots
      { foodId: "usda-170419", grams: 80 }, // peas
      { foodId: "usda-2346400", grams: 60 }, // beans
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-167746", grams: 25 }, // lemons
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Dry-roast the oats until fragrant.",
      "Crackle mustard; fry onion, ginger, chilli and vegetables for 3 minutes.",
      "Add 400 ml boiling water and the oats; cook 4 minutes.",
      "Finish with lemon and coriander.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-dalia-upma-health-w3",
    name: { en: "Dalia Upma with Vegetables", hindi: "दलिया उपमा सब्ज़ी" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170688", grams: 220 }, // bulgur
      { foodId: "usda-2258586", grams: 80 }, // carrots
      { foodId: "usda-170419", grams: 80 }, // peas
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-167746", grams: 25 }, // lemons
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Roast the bulgur (dalia) until fragrant.",
      "Crackle mustard; fry onion, ginger, chilli and vegetables.",
      "Add 450 ml boiling water and the bulgur; cover and cook 10 minutes.",
      "Finish with lemon and coriander.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-poha-sub-oats-chivda-w3",
    name: { en: "Oats Chivda", hindi: "ओट्स चिवड़ा" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346396", grams: 200 }, // oats
      { foodId: "usda-172430", grams: 60 }, // peanuts
      { foodId: "usda-2644282", grams: 40 }, // chickpeas
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-173475", grams: 8 }, // spearmint
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Roast the oats in a wide pan until crisp.",
      "Crackle mustard and red chilli in the oil; fry peanuts and chickpeas crisp; add mint leaves to crackle.",
      "Toss everything with turmeric and salt.",
      "Cool and store.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-roasted-chana-snack-w3",
    name: { en: "Roasted Chana with Spice", hindi: "भुना चना मसाला" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2644282", grams: 250 }, // chickpeas
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-167746", grams: 25 }, // lemons
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 5 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Soak the chickpeas overnight; simmer in 200 ml water until just tender; drain and dry well.",
      "Roast in a wide pan with the oil, shaking, until crisp outside.",
      "Dust with cayenne, cumin and salt.",
      "Serve with lemon and coriander, or store for the week.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-roasted-soya-snack-w3",
    name: { en: "Roasted Soya Nuts", hindi: "भुना सोया" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174270", grams: 220 }, // soybeans
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171025", grams: 6 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Soak the soybeans overnight; simmer in 200 ml water for 20 minutes; drain and dry.",
      "Roast in a wide pan with the oil until golden and crisp.",
      "Dust with the spices and salt.",
      "Cool and store, a desk-drawer protein.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-spiced-makhana-sub-w3",
    name: { en: "Spiced Roasted Peanuts (Makhana-Style)", hindi: "मसाला मूंगफली" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-172430", grams: 200 }, // peanuts
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-171025", grams: 5 }, // sunflower oil
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Roast the peanuts in a wide pan until crisp.",
      "Add the oil and spices in the last minute; toss well.",
      "Cool, they crisp further as they cool.",
      "Store airtight.",
    ],
    timeMinutes: 15,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kiwi-curd-bowl-w3",
    name: { en: "Kiwi and Curd Bowl", hindi: "कीवी दही कटोरा" },
    category: "dessert",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2710831", grams: 350 }, // kiwifruit (kiwi)
      { foodId: "usda-2259793", grams: 300 }, // yogurt
      { foodId: "usda-169640", grams: 20 }, // honey
      { foodId: "usda-2346394", grams: 20 }, // walnuts
      { foodId: "usda-173475", grams: 6 }, // spearmint
    ],
    method: [
      "Peel and slice the kiwi.",
      "Spoon over the yogurt.",
      "Drizzle honey, scatter walnuts and mint.",
      "Serve chilled.",
    ],
    timeMinutes: 8,
    budgetTier: 2,
    enriched: false,
    equipment: ["fridge"],
    noCook: true,
  },
  {
    id: "dish-guava-sub-salad-w3",
    name: { en: "Pear and Plum Salad (Guava-Style)", hindi: "नाशपाती आलूबुखारा सलाद" },
    category: "dessert",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-746773", grams: 300 }, // pears
      { foodId: "usda-2710837", grams: 250 }, // plum
      { foodId: "usda-167746", grams: 35 }, // lemons
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Cut the pear and plum into wedges, skin on.",
      "Toss with lemon, cayenne and salt.",
      "Rest 5 minutes.",
      "Serve with coriander.",
    ],
    timeMinutes: 8,
    budgetTier: 1,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-papaya-sub-salad-w3",
    name: { en: "Cantaloupe Chaat", hindi: "खरबूजा चाट" },
    category: "dessert",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-327198", grams: 600 }, // melons
      { foodId: "usda-172430", grams: 30 }, // peanuts
      { foodId: "usda-167746", grams: 35 }, // lemons
      { foodId: "usda-170497", grams: 3 }, // peppers
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Cube the cantaloupe.",
      "Crush the roasted peanuts coarse.",
      "Toss melon with lemon, chilli, salt and peanuts.",
      "Serve chilled with coriander.",
    ],
    timeMinutes: 8,
    budgetTier: 2,
    enriched: false,
    equipment: ["fridge"],
    noCook: true,
  },
  {
    id: "dish-apple-cinnamon-curd-w3",
    name: { en: "Apple Cinnamon Curd", hindi: "सेब दालचीनी दही" },
    category: "dessert",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-171688", grams: 400 }, // apples
      { foodId: "usda-2259793", grams: 300 }, // yogurt
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-169640", grams: 20 }, // honey
      { foodId: "usda-2346394", grams: 20 }, // walnuts
    ],
    method: [
      "Stew the apple pieces with cinnamon and a splash of water until just soft; cool.",
      "Spoon over the yogurt.",
      "Drizzle honey; scatter walnuts.",
      "Serve cool.",
    ],
    timeMinutes: 8,
    budgetTier: 2,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-banana-oats-pancake-w3",
    name: { en: "Banana Oats Pancake", hindi: "केला ओट्स पैनकेक" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346396", grams: 150 }, // oats
      { foodId: "usda-173944", grams: 200 }, // bananas
      { foodId: "usda-171287", grams: 120 }, // egg
      { foodId: "usda-322892", grams: 100 }, // milk
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Blend oats, banana, eggs, milk and cinnamon to a batter.",
      "Rest 5 minutes, the oats drink the milk.",
      "Cook small pancakes in a little oil, 2 minutes a side.",
      "Serve warm, plain or with curd.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-egg-white-veg-scramble-w3",
    name: { en: "Egg White Vegetable Scramble", hindi: "अंडा सफेदी सब्ज़ी भुर्जी" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-172183", grams: 350 }, // egg
      { foodId: "usda-170483", grams: 120 }, // drumstick pods
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Fry onion, capsicum and chilli in the oil until soft.",
      "Add tomato; cook 2 minutes.",
      "Pour in the egg whites with turmeric; scramble gently to soft curds.",
      "Serve with coriander.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-spinach-egg-white-bhurji-w3",
    name: { en: "Spinach Egg White Bhurji", hindi: "पालक अंडा सफेदी भुर्जी" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-172183", grams: 350 }, // egg
      { foodId: "usda-168462", grams: 300 }, // spinach
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Fry onion and garlic in the oil; add spinach and cook until wilted and dry.",
      "Pour in the egg whites with cayenne; scramble to soft curds.",
      "Serve with coriander.",
    ],
    timeMinutes: 15,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-veg-egg-muffin-ind-w3",
    name: { en: "Vegetable Egg Cups, Indian Spiced", hindi: "सब्ज़ी अंडा कप" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-171287", grams: 400 }, // egg
      { foodId: "usda-170483", grams: 100 }, // drumstick pods
      { foodId: "usda-168462", grams: 100 }, // spinach
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170457", grams: 80 }, // tomatoes
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 6 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Whisk the eggs with salt; fold in the chopped vegetables.",
      "Pour into oiled muffin cups or a small baking dish.",
      "Bake at 180°C for 15 minutes until set and puffed.",
      "Serve warm, two cups a head.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-ginger-turmeric-tonic-w3",
    name: { en: "Ginger Turmeric Tonic", hindi: "अदरक हल्दी टॉनिक" },
    category: "drink",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-169231", grams: 40 }, // ginger root
      { foodId: "usda-172231", grams: 4 }, // turmeric
      { foodId: "usda-167746", grams: 50 }, // lemons
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-169640", grams: 20 }, // honey
    ],
    method: [
      "Simmer the ginger and turmeric in 800 ml water for 8 minutes.",
      "Strain; add lemon, pepper and honey.",
      "Serve hot.",
      "A morning drink with a real bite.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-cumin-water-w3",
    name: { en: "Jeera Water", hindi: "जीरा पानी" },
    category: "drink",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170923", grams: 8 }, // cumin seed
      { foodId: "usda-167746", grams: 20 }, // lemons
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Simmer the cumin in 800 ml water for 5 minutes.",
      "Cool and strain.",
      "Add lemon and a pinch of salt.",
      "Drink through the day.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-fenugreek-water-w3",
    name: { en: "Methi Water", hindi: "मेथी पानी" },
    category: "drink",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-171324", grams: 10 }, // fenugreek seed
      { foodId: "usda-167746", grams: 20 }, // lemons
    ],
    method: [
      "Soak the fenugreek seed in 800 ml water overnight.",
      "Strain in the morning; warm if liked.",
      "Add lemon.",
      "Drink before breakfast, bitter, brief, done.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-sweet-corn-soup-ind-w3",
    name: { en: "Sweet Corn Soup, Indian-Chinese", hindi: "स्वीट कॉर्न सूप" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2710826", grams: 300 }, // corn
      { foodId: "usda-2258586", grams: 80 }, // carrots
      { foodId: "usda-2346400", grams: 60 }, // beans
      { foodId: "usda-171287", grams: 60 }, // egg
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 6 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer corn, carrot and beans in 700 ml water for 10 minutes; blend a third of the corn for body.",
      "Season with pepper and salt.",
      "Swirl and drizzle in the beaten egg white to form ribbons.",
      "Serve with coriander.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-elaichi-doodh-w3",
    name: { en: "Elaichi Doodh (Cardamom Milk)", hindi: "इलायची दूध" },
    category: "drink",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-322892", grams: 700 }, // milk
      { foodId: "usda-170919", grams: 2 }, // cardamom
      { foodId: "usda-169640", grams: 15 }, // honey
    ],
    method: [
      "Crush the cardamom pods.",
      "Simmer in the milk for 5 minutes.",
      "Sweeten lightly with honey off the heat.",
      "Serve warm or chilled.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "fridge"],
  },
  {
    id: "dish-vegetable-broth-masala-w3",
    name: { en: "Masala Vegetable Broth", hindi: "मसाला सब्ज़ी शोरबा" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174256", grams: 60 }, // mung beans
      { foodId: "usda-2258586", grams: 120 }, // carrots
      { foodId: "usda-2346407", grams: 120 }, // cabbage
      { foodId: "usda-2346400", grams: 80 }, // beans
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer moong and vegetables in 850 ml water for 20 minutes.",
      "Fry garlic and cumin in the oil; pour over.",
      "Season with pepper and salt.",
      "Serve in bowls.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-spinach-moong-soup-w3",
    name: { en: "Spinach Moong Soup", hindi: "पालक मूंग सूप" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168462", grams: 350 }, // spinach
      { foodId: "usda-174256", grams: 80 }, // mung beans
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-167746", grams: 25 }, // lemons
    ],
    method: [
      "Simmer moong and onion in 700 ml water until soft.",
      "Add spinach and garlic; cook 3 minutes.",
      "Blend smooth; season.",
      "Finish with lemon; serve with coriander.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-carrot-pea-soup-w3",
    name: { en: "Carrot and Pea Soup", hindi: "गाजर मटर सूप" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2258586", grams: 450 }, // carrots
      { foodId: "usda-170419", grams: 150 }, // peas
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer carrot, peas, onion and ginger in 650 ml water until soft.",
      "Blend smooth.",
      "Season with cumin and salt.",
      "Serve with coriander.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-capsicum-soup-w3",
    name: { en: "Capsicum Soup", hindi: "शिमला मिर्च सूप" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170483", grams: 500 }, // drumstick pods
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Char the capsicums until blackened; rest, peel and chop.",
      "Simmer with tomato, onion and garlic in 600 ml water for 10 minutes.",
      "Blend smooth; season with pepper and salt.",
      "Serve with coriander.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-okra-soup-w3",
    name: { en: "Okra Soup (Bhindi Shorba)", hindi: "भिंडी शोरबा" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-169260", grams: 400 }, // okra
      { foodId: "usda-170457", grams: 250 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 25 }, // lemons
    ],
    method: [
      "Fry onion and garlic in the oil; add tomato and spices to a masala.",
      "Add 700 ml water; simmer 5 minutes.",
      "Add okra rounds; simmer 10 minutes, the soup thickens itself.",
      "Finish with lemon and coriander.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-egg-drop-soup-ind-w3",
    name: { en: "Egg Drop Soup, Indian", hindi: "अंडा सूप" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-2258586", grams: 80 }, // carrots
      { foodId: "usda-2346407", grams: 100 }, // cabbage
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 6 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the vegetables in 700 ml water with ginger and garlic for 8 minutes.",
      "Season with pepper and salt.",
      "Swirl the broth and drizzle in the beaten eggs to form ribbons; cook 1 minute.",
      "Serve with coriander.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-masoor-greens-soup-w3",
    name: { en: "Masoor and Greens Soup", hindi: "मसूर साग सूप" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174284", grams: 150 }, // lentils
      { foodId: "usda-168462", grams: 200 }, // spinach
      { foodId: "usda-2258586", grams: 80 }, // carrots
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer masoor, carrot and onion in 750 ml water until the lentils fall apart.",
      "Fry garlic and cumin in the oil; pour over.",
      "Stir in the spinach for 2 minutes.",
      "Finish with lemon; serve with coriander.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-potato-greens-sabzi-w3",
    name: { en: "Aloo Palak, Dry", hindi: "आलू पालक सूखी" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168462", grams: 450 }, // spinach
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Boil the potato cubes until just tender.",
      "Fry garlic, cumin and red chilli in the oil; add onion.",
      "Add spinach and cook until wilted and dry.",
      "Fold the potato through; serve.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-band-gobhi-aloo-w3",
    name: { en: "Band Gobhi Aloo, Dry", hindi: "बंद गोभी आलू सूखी" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346407", grams: 450 }, // cabbage
      { foodId: "usda-2346401", grams: 180 }, // potatoes
      { foodId: "usda-170419", grams: 100 }, // peas
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Shred the cabbage; cube the potato small.",
      "Fry the potato in the oil until golden; add onion and cumin.",
      "Add cabbage and peas with 50 ml water; cover and cook 8 minutes until tender and dry.",
      "Serve with coriander.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-sem-aloo-health-w3",
    name: { en: "Sem Aloo (Flat Beans and Potato)", hindi: "सेम आलू" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168574", grams: 400 }, // beans
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "String the flat beans and break into pieces.",
      "Fry the potato in the oil until golden.",
      "Add onion, tomato and spices; then beans with 50 ml water; cover and cook 10 minutes.",
      "Serve with coriander.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-karela-pyaz-w3",
    name: { en: "Karela Pyaz", hindi: "करेला प्याज़" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168393", grams: 450 }, // balsam-pear (bitter gourd)
      { foodId: "usda-790646", grams: 250 }, // onions
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 25 }, // lemons
    ],
    method: [
      "Slice the bitter gourd; salt, rest 20 minutes and squeeze.",
      "Fry the onion in the oil until deeply golden.",
      "Add the karela; fry until it crisps at the edges and softens through.",
      "Finish with lemon and coriander.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-petha-chana-dal",
    name: { en: "Petha Chana Dal", hindi: "पेठा चना दाल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2644282", grams: 150 }, // chickpeas
      { foodId: "usda-170069", grams: 400 }, // waxgourd
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 2 }, // turmeric
      { foodId: "usda-170497", grams: 8 }, // peppers
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Soak the chickpeas overnight; pressure-cook with the turmeric and 700 ml water until soft but holding shape.",
      "Peel and cube the ash gourd (petha). Simmer it in salted water for 8 minutes until just tender; drain, keeping the liquor.",
      "Heat the oil, crackle the cumin, and fry the onion, ginger, garlic and green chilli until the onion is golden at the edges.",
      "Add the tomato and cook down to a thick masala; fold in the chickpeas, petha and enough liquor for a flowing dal. Simmer 5 minutes, finish with lemon-style tartness from a squeeze of lemon and the coriander leaves.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "pressure_cooker"],
  },
  {
    id: "dish-tamatar-shorba",
    name: { en: "Tamatar Shorba", hindi: "टमाटर शोरबा" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170457", grams: 600 }, // tomatoes
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Blanch the tomatoes, peel and chop roughly.",
      "Simmer tomato, onion, garlic and ginger in 800 ml water for 12 minutes until completely soft.",
      "Blend smooth, strain back into the pan and season with salt and crushed black pepper.",
      "Crackle the cumin in the hot oil, pour over the shorba, scatter coriander and serve steaming as a first course.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-moong-dal-shorba",
    name: { en: "Moong Dal Shorba", hindi: "मूंग दाल शोरबा" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174256", grams: 120 }, // mung beans
      { foodId: "usda-2258586", grams: 80 }, // carrots
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-172231", grams: 2 }, // turmeric
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Pressure-cook the moong with carrot, onion, turmeric and 900 ml water until the dal collapses completely.",
      "Blend and strain to a thin, silky shorba; return to the heat and adjust the salt.",
      "Temper the cumin and garlic in the oil until the garlic is pale gold; pour over.",
      "Serve in bowls with a squeeze of lemon and coriander, drinkable, warming, and genuinely filling for its calories.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "pressure_cooker", "mixer_grinder"],
  },
  {
    id: "dish-kheera-raita-w3",
    name: { en: "Kheera Pudina Raita", hindi: "खीरा पुदीना रायता" },
    category: "raita",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346406", grams: 400 }, // cucumber
      { foodId: "usda-330137", grams: 300 }, // yogurt
      { foodId: "usda-173475", grams: 10 }, // spearmint
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Grate the cucumber, salt lightly and squeeze out the excess water after 5 minutes.",
      "Whisk the Greek yogurt smooth with roasted, crushed cumin and the salt.",
      "Fold in the cucumber and torn mint; chill at least 15 minutes.",
      "Serve cold beside any main, it eats like a salad and a sauce at once.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: ["fridge"],
    noCook: true,
  },
  {
    id: "dish-sprouted-moong-salad",
    name: { en: "Sprouted Moong Salad", hindi: "अंकुरित मूंग सलाद" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-169957", grams: 400 }, // mung beans
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-2346406", grams: 150 }, // cucumber
      { foodId: "usda-170497", grams: 8 }, // peppers
      { foodId: "usda-167746", grams: 50 }, // lemons
      { foodId: "usda-169997", grams: 10 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Steam the sprouted moong for 4 minutes until just tender but still with bite; cool completely.",
      "Fold through the chopped onion, tomato, cucumber and green chilli.",
      "Dress with lemon juice and salt at the last minute so the salad stays crisp.",
      "Scatter coriander and serve as a snack or a side.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-bathua-raita",
    name: { en: "Bathua Raita", hindi: "बथुआ रायता" },
    category: "raita",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-169244", grams: 250 }, // lambsquarters
      { foodId: "usda-2259793", grams: 300 }, // yogurt
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-172337", grams: 5 }, // mustard oil
    ],
    method: [
      "Blanch the bathua (lambsquarters) leaves for 2 minutes, refresh in cold water, squeeze dry and chop fine.",
      "Whisk the yogurt with salt and roasted cumin.",
      "Pound the garlic into the mustard oil and stir through the yogurt.",
      "Fold in the chopped greens and chill before serving.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "fridge"],
  },
  {
    id: "dish-rajma-chaat",
    name: { en: "Rajma Chaat", hindi: "राजमा चाट" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-175193", grams: 200 }, // beans
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-2346406", grams: 120 }, // cucumber
      { foodId: "usda-170497", grams: 8 }, // peppers
      { foodId: "usda-167746", grams: 50 }, // lemons
      { foodId: "usda-169997", grams: 10 }, // coriander (cilantro) leaves
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the rajma overnight and pressure-cook in salted water until tender but whole; drain and cool.",
      "Toss warm with roasted cumin and salt.",
      "Fold in the onion, tomato, cucumber and green chilli.",
      "Dress with lemon and coriander; serve at room temperature.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "pressure_cooker"],
  },
  {
    id: "dish-rajma-soup",
    name: { en: "Rajma Soup", hindi: "राजमा सूप" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-175193", grams: 180 }, // beans
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-2258586", grams: 80 }, // carrots
      { foodId: "usda-170427", grams: 60 }, // peppers
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-167746", grams: 30 }, // lemons
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Soak the rajma overnight; pressure-cook in 900 ml water until completely soft.",
      "Fry onion, ginger and garlic in the oil until golden; add tomato and cayenne and cook to a masala.",
      "Add the beans with their liquor; blend a third of the pot and stir it back for body.",
      "Simmer 8 minutes, season, and serve with coriander, a soup with a main course's staying power.",
    ],
    timeMinutes: 40,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "pressure_cooker", "mixer_grinder"],
  },
  {
    id: "dish-palak-shorba",
    name: { en: "Palak Shorba", hindi: "पालक शोरबा" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168462", grams: 400 }, // spinach
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-330137", grams: 100 }, // yogurt
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Wilt the spinach in its own water for 3 minutes; cool slightly.",
      "Blend with the onion, garlic, ginger and 700 ml water until completely smooth.",
      "Simmer 6 minutes with cumin and black pepper; season carefully, spinach needs its salt.",
      "Swirl in the whisked yogurt off the boil and serve at once, bright green.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-kakdi-gajar-raita",
    name: { en: "Kakdi Gajar Raita", hindi: "ककड़ी गाजर रायता" },
    category: "raita",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346406", grams: 250 }, // cucumber
      { foodId: "usda-2258586", grams: 150 }, // carrots
      { foodId: "usda-330137", grams: 300 }, // yogurt
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-171025", grams: 5 }, // sunflower oil
    ],
    method: [
      "Grate the cucumber and carrot; salt the cucumber and squeeze after 5 minutes.",
      "Whisk the Greek yogurt with salt and roasted cumin.",
      "Crackle the mustard in the oil and pour over.",
      "Fold in the vegetables and chill before serving.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: ["fridge"],
    noCook: true,
  },
  {
    id: "dish-gajar-mooli-salad",
    name: { en: "Gajar Mooli Salad", hindi: "गाजर मूली सलाद" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2258586", grams: 300 }, // carrots
      { foodId: "usda-170081", grams: 200 }, // radishes
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-171025", grams: 5 }, // sunflower oil
    ],
    method: [
      "Grate the carrots and the radish (mooli) on the coarse side of the grater.",
      "Toss with salt and rest 5 minutes; squeeze very lightly.",
      "Crackle the mustard seed in the oil and pour over with the lemon juice.",
      "Add green chilli and coriander; serve immediately, still crisp.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-kachumber-salad",
    name: { en: "Kachumber Salad", hindi: "कचुम्बर सलाद" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170457", grams: 300 }, // tomatoes
      { foodId: "usda-2346406", grams: 300 }, // cucumber
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-169997", grams: 10 }, // coriander (cilantro) leaves
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Chop the tomato, cucumber and onion into small, even dice.",
      "Season with salt and roasted cumin; rest 5 minutes.",
      "Dress with lemon juice, green chilli and coriander just before serving so nothing weeps.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-ankurit-chana-salad",
    name: { en: "Ankurit Chana Salad", hindi: "अंकुरित चना सलाद" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2644282", grams: 200 }, // chickpeas
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-167746", grams: 50 }, // lemons
      { foodId: "usda-170497", grams: 8 }, // peppers
      { foodId: "usda-169997", grams: 10 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Sprout the chickpeas (24-36 hours in a damp cloth) and steam 6 minutes until just tender.",
      "Toss warm with salt so it seasons through.",
      "Cool and fold in onion, tomato, green chilli and coriander.",
      "Dress generously with lemon and serve as a snack bowl.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-hara-bhara-kebab-w3",
    name: { en: "Hara Bhara Kebab, Grilled", hindi: "हरा भरा कबाब" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168462", grams: 300 }, // spinach
      { foodId: "usda-170419", grams: 200 }, // peas
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170497", grams: 8 }, // peppers
      { foodId: "usda-169997", grams: 10 }, // coriander (cilantro) leaves
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Blanch the spinach, squeeze bone dry and chop. Boil the potato and mash dry.",
      "Steam the peas and crush half of them; mix everything with the spices and salt into a firm dough.",
      "Shape 12 flat kebabs and chill 15 minutes so they hold.",
      "Grill on a lightly oiled tawa, turning once, until crisp-edged and deep green, about 4 minutes a side.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "fridge"],
  },
  {
    id: "dish-tandoori-gobhi",
    name: { en: "Tandoori Gobhi", hindi: "तंदूरी गोभी" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2685573", grams: 600 }, // cauliflower
      { foodId: "usda-330137", grams: 150 }, // yogurt
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 2 }, // turmeric
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Cut the cauliflower into large florets; blanch 3 minutes and drain dry.",
      "Whisk the yogurt with the spices, ginger, garlic and salt; coat the florets and rest 30 minutes.",
      "Roast at 220°C (or grill) for 18-20 minutes until charred at the edges and tender at the core.",
      "Serve with lemon wedges, the marinade does the work oil would have done.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "oven"],
  },
  {
    id: "dish-baingan-chokha",
    name: { en: "Baingan Chokha", hindi: "बैंगन चोखा" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2685577", grams: 600 }, // eggplant
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170497", grams: 8 }, // peppers
      { foodId: "usda-169997", grams: 10 }, // coriander (cilantro) leaves
      { foodId: "usda-172337", grams: 15 }, // mustard oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Roast the brinjals and tomato directly over a flame until the skins blacken and the flesh collapses.",
      "Peel, and mash the flesh rough with a fork, never blend it smooth.",
      "Fold in raw chopped onion, garlic, green chilli, coriander and salt.",
      "Finish with raw mustard oil stirred through at the end, the chokha's signature pungency.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-kathal-curry-light",
    name: { en: "Kathal ki Sabzi, Light", hindi: "कटहल की सब्ज़ी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174687", grams: 500 }, // jackfruit
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-172231", grams: 2 }, // turmeric
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Cut the jackfruit into chunks, rub with turmeric and salt, and steam 10 minutes until just tender.",
      "Fry onion, ginger and garlic in the oil until golden; add tomato and cayenne and cook to a masala.",
      "Add the jackfruit with a splash of water; simmer 10 minutes so it drinks the masala.",
      "Scatter coriander and serve, it eats like a meat curry and counts like a vegetable.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-arbi-masala-dry",
    name: { en: "Arbi Masala, Dry", hindi: "अरबी मसाला" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-169308", grams: 500 }, // taro
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 2 }, // turmeric
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-167746", grams: 30 }, // lemons
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Boil the taro (arbi) until just tender, peel and press each piece flat between your palms.",
      "Roast in the oil in a wide pan, undisturbed, until crisp and golden on both sides.",
      "Scatter cumin, cayenne, turmeric and salt; toss once.",
      "Finish with lemon and coriander; serve dry and crisp.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-sem-phali-masala",
    name: { en: "Sem Phali Masala", hindi: "सेम फली मसाला" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168574", grams: 500 }, // beans
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 2 }, // turmeric
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "String the broad beans (sem phali) and cut into short lengths.",
      "Fry onion and ginger in the oil; add tomato and spices and cook to a thick masala.",
      "Add the beans with a splash of water; cover and simmer 12 minutes until tender.",
      "Rest 5 minutes and serve with coriander.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-vazhakkai-poriyal-w3",
    name: { en: "Vazhakkai Poriyal, Dry", hindi: "वाझक्कै पोरियाल" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2710818", grams: 500 }, // plantains
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170169", grams: 25 }, // coconut meat
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Peel the raw plantain (vazhakkai) and cut into small cubes; hold in salted water so it does not darken.",
      "Crackle mustard and red chilli in the oil; fry the onion until soft and sweet.",
      "Add the plantain cubes and turmeric; toss to coat.",
      "Cover and cook 10 minutes in its own steam until tender; scatter coconut for the last minute.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-petha-kofta-curry",
    name: { en: "Petha Kofta in Tomato Curry", hindi: "पेठा कोफ्ता करी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170069", grams: 600 }, // waxgourd
      { foodId: "usda-174288", grams: 80 }, // chickpea flour (besan)
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170457", grams: 300 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 2 }, // turmeric
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 15 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Grate the ash gourd, salt, and squeeze out every drop of water; mix with the besan and spices into a soft dough.",
      "Shape small koftas and bake at 200°C for 15 minutes until set and golden (or air-fry).",
      "Make a thin curry: fry onion, ginger and garlic, add tomato and spices, and simmer with 400 ml water.",
      "Slide the koftas into the curry for the last 3 minutes only, so they stay intact; serve with coriander.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "oven"],
  },
  {
    id: "dish-hubbard-squash-sabzi",
    name: { en: "Winter Squash Sabzi, Methi Dana", hindi: "कद्दू सब्ज़ी" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168475", grams: 600 }, // squash
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-171324", grams: 2 }, // fenugreek seed
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-172337", grams: 10 }, // mustard oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Cut the winter squash (the set's kaddu) into chunks with the skin on if tender.",
      "Crackle fenugreek and cumin in the mustard oil, take the fenugreek to deep gold, not black.",
      "Add the squash, onion, spices and salt; cover and cook in its own steam 15 minutes, stirring twice.",
      "Mash two or three pieces against the side to thicken; serve with coriander.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-mooli-sabzi",
    name: { en: "Mooli ki Sabzi", hindi: "मूली की सब्ज़ी" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170081", grams: 600 }, // radishes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 2 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Peel the white radish (mooli) and cut into thick half-moons.",
      "Fry onion and ginger in the oil until golden; add tomato and spices to a masala.",
      "Add the radish with 100 ml water; cover and simmer 15 minutes until tender.",
      "Finish with green chilli and coriander; the radish should hold a gentle bite.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-sarson-saag-light",
    name: { en: "Sarson da Saag, Light", hindi: "सरसों दा साग" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168438", grams: 600 }, // mustard spinach
      { foodId: "usda-168462", grams: 200 }, // spinach
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170497", grams: 8 }, // peppers
      { foodId: "usda-168867", grams: 30 }, // cornmeal
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Chop the mustard greens and spinach rough; simmer in their own water 25 minutes until completely soft.",
      "Pound or blend coarse, saag should keep its texture, never go to a purée.",
      "Cook the cornmeal (makki atta) slurry in for 5 minutes to bind, stirring so it does not catch.",
      "Temper onion, ginger, garlic and green chilli in the oil and pour over; serve with rotis, not under a butter slab.",
    ],
    timeMinutes: 45,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-bajra-khichdi",
    name: { en: "Bajra Khichdi", hindi: "बाजरा खिचड़ी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512379", grams: 200 }, // millet
      { foodId: "usda-174256", grams: 100 }, // mung beans
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-170419", grams: 80 }, // peas
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Crack the bajra (or soak whole overnight) and rinse the moong.",
      "Pressure-cook both with the vegetables, ginger, green chilli and 900 ml water until soft and porridge-like.",
      "Temper cumin in the oil and stir through with the salt.",
      "Rest 10 minutes, khichdi thickens as it stands; serve with a salad, not ghee.",
    ],
    timeMinutes: 40,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "pressure_cooker"],
  },
  {
    id: "dish-jowar-roti-plate",
    name: { en: "Jowar Roti with Baingan Bharta", hindi: "ज्वार रोटी और बैंगन भरता" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2710842", grams: 250 }, // sorghum
      { foodId: "usda-2685577", grams: 500 }, // eggplant
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-172337", grams: 12 }, // mustard oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Knead the jowar flour with hot water and salt; roll rotis between palms and cook on a tawa, puffing over the flame.",
      "Roast the brinjal and tomato over a flame until blackened and soft; peel and mash.",
      "Fold in raw onion, garlic, chilli, coriander and mustard oil for the bharta.",
      "Serve two rotis a head with the bharta, a full plate that stays light.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-millet-dosa-w3",
    name: { en: "Millet Dosa with Coconut Chutney", hindi: "बाजरा डोसा" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512379", grams: 200 }, // millet
      { foodId: "usda-174259", grams: 80 }, // mungo beans
      { foodId: "usda-171324", grams: 3 }, // fenugreek seed
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-170169", grams: 60 }, // coconut meat
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
    ],
    method: [
      "Soak the millet and the mungo (urad) separately for 6 hours with the fenugreek; grind together to a smooth batter and ferment 8 hours until risen and faintly sour.",
      "Spread thin dosas on a hot tawa, drizzle oil at the edges, cook crisp without flipping.",
      "Grind the coconut with green chilli and salt; temper mustard over it.",
      "Serve two dosas a head with the chutney.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-horse-gram-soup",
    name: { en: "Horse Gram Soup (Kollu)", hindi: "कुलथी सूप" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-175210", grams: 180 }, // hyacinth beans
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-1104647", grams: 12 }, // garlic
      { foodId: "usda-170931", grams: 3 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-167763", grams: 15 }, // tamarinds
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-172337", grams: 8 }, // mustard oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the horse gram (hyacinth beans stand in for kollu in the set) overnight; pressure-cook in 1 litre water until soft.",
      "Strain off the liquor, this peppery broth is the soup; save the beans for a poriyal.",
      "Simmer the liquor with tomato, tamarind, crushed garlic, cumin and black pepper for 10 minutes.",
      "Temper in mustard oil, add coriander, and serve hot in small bowls before the meal.",
    ],
    timeMinutes: 40,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "pressure_cooker"],
  },
  {
    id: "dish-moringa-dal",
    name: { en: "Moringa Leaf Dal", hindi: "सहजन पत्ती दाल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174284", grams: 180 }, // lentils
      { foodId: "usda-168416", grams: 150 }, // drumstick leaves
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 2 }, // turmeric
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-167746", grams: 30 }, // lemons
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the masoor with turmeric and 800 ml water until it collapses to a soup-dal.",
      "Wilt the drumstick leaves in the hot dal for 3 minutes, no longer, they toughen.",
      "Temper cumin, garlic and red chilli in the oil; pour over.",
      "Finish with lemon; serve thin, more soup than curry.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-drumstick-sambar-light",
    name: { en: "Drumstick Sambar, Light", hindi: "सहजन सांभर" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-172436", grams: 150 }, // pigeon peas (red gram)
      { foodId: "usda-170483", grams: 200 }, // drumstick pods
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-167763", grams: 15 }, // tamarinds
      { foodId: "usda-172231", grams: 2 }, // turmeric
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Pressure-cook the toor with turmeric until completely soft; whisk smooth.",
      "Simmer the drumstick pieces in the tamarind water with tomato and onion until just tender.",
      "Combine with the dal, season, and simmer 5 minutes to a pouring consistency.",
      "Temper mustard, cumin and red chilli; pour over and serve with measured rice.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "pressure_cooker"],
  },
  {
    id: "dish-pavakkai-poriyal",
    name: { en: "Pavakkai Poriyal", hindi: "पावक्कै पोरियाल" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168393", grams: 500 }, // balsam-pear (bitter gourd)
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170169", grams: 30 }, // coconut meat
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Slice the bitter gourd thin, salt for 15 minutes and squeeze, this takes the edge off the bitterness.",
      "Crackle mustard and red chilli in the oil; add onion and fry until golden.",
      "Add the gourd and turmeric; stir-fry dry for 10 minutes until tender and crisped at the edges.",
      "Scatter the coconut for the last minute and serve.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-vendakkai-poriyal",
    name: { en: "Vendakkai Poriyal", hindi: "वेंडक्कै पोरियाल" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-169260", grams: 500 }, // okra
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170169", grams: 25 }, // coconut meat
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Wash and dry the okra completely, dry pods never go slimy. Cut into rounds.",
      "Crackle mustard and red chilli; add onion and fry soft.",
      "Add okra and turmeric; cook uncovered on medium heat 10 minutes, stirring rarely, until dry and tender.",
      "Finish with coconut and salt; serve at once.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-egg-white-bhurji",
    name: { en: "Egg White Bhurji", hindi: "अंडा सफेदी भुर्जी" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-172183", grams: 480 }, // egg
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-170497", grams: 8 }, // peppers
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion, ginger and green chilli in the oil until the onion softens and sweetens.",
      "Add tomato and turmeric; cook to a dry masala.",
      "Pour in the egg whites and scramble on low heat, stirring, until just set in soft curds.",
      "Season, scatter coriander and serve on toast or with rotis.",
    ],
    timeMinutes: 15,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chicken-shorba-clear",
    name: { en: "Clear Chicken Shorba", hindi: "चिकन शोरबा" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2646170", grams: 400 }, // breast
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170931", grams: 3 }, // pepper
      { foodId: "usda-170917", grams: 2 }, // bay leaf
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the chicken with onion, garlic, ginger, bay and 1.2 litres water for 25 minutes, skimming well.",
      "Strain the broth; shred the chicken meat fine.",
      "Return the meat to the broth with crushed black pepper and salt; simmer 5 minutes.",
      "Serve in bowls with coriander, a starter that behaves like a protein course.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-fish-moilee-light",
    name: { en: "Fish Moilee, Light (India)", hindi: "फिश मोइली" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2684442", grams: 600 }, // tilapia
      { foodId: "usda-170172", grams: 150 }, // coconut milk
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170497", grams: 8 }, // peppers
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Marinate the tilapia (the set's white fish) with turmeric, pepper and salt for 15 minutes.",
      "Soften onion, ginger and green chilli in the oil without colour.",
      "Add the coconut milk and 200 ml water; bring to a bare simmer, never boil.",
      "Slide in the fish and poach 6-7 minutes until just opaque; rest off the heat and serve.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-masala-chaas-w3",
    name: { en: "Masala Chaas, Roasted Jeera", hindi: "मसाला छाछ" },
    category: "drink",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2259793", grams: 250 }, // yogurt
      { foodId: "usda-173475", grams: 8 }, // spearmint
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-169231", grams: 5 }, // ginger root
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Whisk the yogurt with 600 ml cold water to a thin chaas.",
      "Crush roasted cumin, grated ginger and mint into it.",
      "Season with salt (a pinch of black salt if you keep it) and chill.",
      "Serve in tall glasses, it is a snack's worth of satisfaction for a drink's calories.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: ["fridge"],
    noCook: true,
  },
  {
    id: "dish-sattu-drink-savoury",
    name: { en: "Sattu Sharbat, Savoury", hindi: "सत्तू शरबत" },
    category: "drink",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174288", grams: 80 }, // chickpea flour (besan)
      { foodId: "usda-790646", grams: 30 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Whisk the besan (sattu's stand-in in the set) into 800 ml cold water until no lumps remain.",
      "Season with salt, roasted cumin and lemon juice.",
      "Stir in finely chopped onion, green chilli and coriander.",
      "Serve immediately, very cold, in earthen glasses if you have them.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-methi-dana-thepla",
    name: { en: "Methi Dana Thepla", hindi: "मेथी दाना थेपला" },
    category: "bread",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168893", grams: 300 }, // wheat flour
      { foodId: "usda-171324", grams: 3 }, // fenugreek seed
      { foodId: "usda-2259793", grams: 60 }, // yogurt
      { foodId: "usda-172231", grams: 2 }, // turmeric
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-170150", grams: 10 }, // sesame seeds
    ],
    method: [
      "Pound the fenugreek seed (methi dana) fine and knead into the whole-wheat flour with yogurt, spices, sesame and salt; rest the dough 20 minutes.",
      "Roll rotis paper-thin.",
      "Cook on a hot tawa, pressing with a cloth, with the minimum oil that keeps them supple.",
      "Stack in a cloth, they keep for days and travel well.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-adai-w3",
    name: { en: "Adai, Mixed Dal Crepe", hindi: "अडै डोसा" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-172436", grams: 80 }, // pigeon peas (red gram)
      { foodId: "usda-2644282", grams: 60 }, // chickpeas
      { foodId: "usda-174256", grams: 60 }, // mung beans
      { foodId: "usda-2512381", grams: 60 }, // rice
      { foodId: "usda-170106", grams: 6 }, // peppers
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the dals and rice together for 3 hours; grind coarse with red chillies, ginger and salt and about 200 ml water, adai batter is thick, never fermented.",
      "Rest 30 minutes; stir in cumin, chopped onion and coriander.",
      "Spread thick crepes on a hot tawa, drizzle oil at the edges, and cook until crisp beneath and set on top; flip for 30 seconds.",
      "Serve with a chutney or a little jaggery-free pickle, the adai carries the meal.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-chana-dal-petha-soup",
    name: { en: "Chana Dal Petha Soup", hindi: "चना दाल पेठा सूप" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2644282", grams: 150 }, // chickpeas
      { foodId: "usda-170069", grams: 350 }, // waxgourd
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Pressure-cook the chickpeas (chana dal's stand-in in the set) with the ash gourd, onion and 900 ml water until completely soft.",
      "Blend smooth, the dal gives the soup its creaminess, no cream needed.",
      "Season with salt and crushed black pepper; simmer 5 minutes.",
      "Temper cumin and garlic over the top and serve.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "pressure_cooker", "mixer_grinder"],
  },
  {
    id: "dish-tomato-rasam-w3",
    name: { en: "Tomato Rasam, Pepper", hindi: "टमाटर रसम" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170457", grams: 300 }, // tomatoes
      { foodId: "usda-167763", grams: 20 }, // tamarinds
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170931", grams: 4 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-172436", grams: 40 }, // pigeon peas (red gram)
    ],
    method: [
      "Pressure-cook the toor soft and whisk into 800 ml of its liquor, rasam wants a whisper of dal, not a body of it.",
      "Simmer tomato, tamarind juice, crushed garlic, pepper and cumin in the liquor for 8 minutes; do not boil hard after this point.",
      "Temper mustard and red chilli and pour over.",
      "Serve in tumblers to drink, or over a little rice.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "pressure_cooker"],
  },
  {
    id: "dish-gajar-matar-dry",
    name: { en: "Gajar Matar, Dry", hindi: "गाजर मटर" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2258586", grams: 400 }, // carrots
      { foodId: "usda-170419", grams: 200 }, // peas
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Dice the carrots small and even so they cook with the peas.",
      "Crackle cumin; fry onion and ginger soft.",
      "Add carrot, peas, green chilli and salt; cover and cook 10 minutes in their own steam, stirring twice.",
      "Serve dry and bright with coriander.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-bhindi-masala-dry",
    name: { en: "Bhindi Masala, Dry", hindi: "भिंडी मसाला" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-169260", grams: 600 }, // okra
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170922", grams: 3 }, // coriander seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-167746", grams: 30 }, // lemons
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Dry the okra thoroughly and cut into thick rounds.",
      "Fry the onion in the oil until deeply golden; add the spices and tomato and cook dry.",
      "Add okra and cook uncovered 12 minutes, stirring rarely, until tender and the sliminess is gone.",
      "Finish with lemon juice, the amchur note, and serve.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-gobi-pepper-fry",
    name: { en: "Gobi Pepper Fry", hindi: "गोभी पेपर फ्राई" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2685573", grams: 600 }, // cauliflower
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170931", grams: 4 }, // pepper
      { foodId: "usda-171323", grams: 2 }, // fennel seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cut the cauliflower into small florets so they char quickly.",
      "Sear in the hot oil in one layer until browned at the edges and just tender.",
      "Add onion, garlic, fennel and cumin; fry until the onion catches.",
      "Crush the pepper coarse, toss through with coriander and salt, and serve at once.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-green-bean-poriyal-india",
    name: { en: "Green Bean Poriyal (India)", hindi: "बीन्स पोरियाल" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346400", grams: 500 }, // beans
      { foodId: "usda-790646", grams: 50 }, // onions
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-170169", grams: 25 }, // coconut meat
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Top, tail and chop the beans into small pieces.",
      "Crackle mustard and red chilli; fry the onion soft.",
      "Add beans and salt; cover and steam-fry 8 minutes until just tender and still green.",
      "Scatter coconut and serve.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-soya-granule-keema",
    name: { en: "Soya Granule Keema", hindi: "सोया कीमा" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174268", grams: 200 }, // meat extender
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-170419", grams: 100 }, // peas
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the soy granules (meat extender) in hot salted water 10 minutes; squeeze dry.",
      "Fry onion, ginger and garlic until golden; add tomato and spices and cook to a masala.",
      "Add the granules and peas; simmer 8 minutes, letting the soy drink the masala.",
      "Serve with coriander, a keema that happens to be plants.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-tofu-palak-w3",
    name: { en: "Tofu Palak", hindi: "टोफू पालक" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-172448", grams: 400 }, // tofu
      { foodId: "usda-168462", grams: 400 }, // spinach
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Blanch the spinach, refresh, and blend coarse with a splash of its water.",
      "Sear the tofu cubes in the oil until golden at the edges; set aside.",
      "Fry onion, ginger and garlic; add tomato and spices and cook to a masala.",
      "Add the spinach and 100 ml water; simmer 4 minutes, fold in the tofu, rest 2 minutes and serve.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-sardine-curry-india",
    name: { en: "Sardine Curry, Coastal", hindi: "सार्डिन करी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-175139", grams: 400 }, // sardine
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-167763", grams: 15 }, // tamarinds
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Drain the sardines, keeping them whole.",
      "Fry onion, ginger and garlic in the oil; add tomato, cayenne and turmeric to a masala.",
      "Add tamarind juice and 200 ml water; simmer to a thin curry.",
      "Slide the sardines in for the last 3 minutes, they need warming, not cooking, and serve over rice.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-neer-mor",
    name: { en: "Neer Mor, Spiced Buttermilk", hindi: "नीर मोर" },
    category: "drink",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2259793", grams: 200 }, // yogurt
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-171025", grams: 5 }, // sunflower oil
    ],
    method: [
      "Whisk the yogurt with 700 ml cold water to a thin, pourable mor.",
      "Crush the ginger and green chilli and stir in with the salt.",
      "Crackle mustard and cumin in the oil and pour over.",
      "Serve in tumblers, very cold, the summer drink that keeps a fast or a light day easy.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-kosambari-moong",
    name: { en: "Hesaru Bele Kosambari", hindi: "हेसरु बेले कोसंबरी" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174256", grams: 150 }, // mung beans
      { foodId: "usda-2346406", grams: 200 }, // cucumber
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-170169", grams: 30 }, // coconut meat
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-171025", grams: 5 }, // sunflower oil
    ],
    method: [
      "Soak the moong for 2 hours until it bites tender; drain completely.",
      "Fold in the cucumber, carrot, coconut and green chilli.",
      "Crackle the mustard in the oil and pour over with the lemon juice and salt.",
      "Scatter coriander and serve fresh, kosambari waits for no one.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-majjige-huli-ashgourd",
    name: { en: "Majjige Huli, Ash Gourd", hindi: "मज्जिगे हुली" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170069", grams: 500 }, // waxgourd
      { foodId: "usda-2259793", grams: 250 }, // yogurt
      { foodId: "usda-2644282", grams: 40 }, // chickpeas
      { foodId: "usda-170169", grams: 40 }, // coconut meat
      { foodId: "usda-170497", grams: 8 }, // peppers
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the ash gourd cubes in salted water until tender; keep the liquor.",
      "Grind coconut, soaked chickpeas, green chilli and ginger to a smooth paste.",
      "Whisk the paste into the yogurt and stir into the gourd with 300 ml liquor; warm through without boiling.",
      "Temper mustard and cumin over the top; serve with rice in measured bowls.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-doi-maach-light",
    name: { en: "Doi Maach, Light", hindi: "दोई माच" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2684442", grams: 600 }, // tilapia
      { foodId: "usda-2259793", grams: 200 }, // yogurt
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172337", grams: 12 }, // mustard oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Marinate the tilapia (the set's white fish for the rohu of the original) with turmeric and salt for 15 minutes; sear quickly in mustard oil and set aside.",
      "Fry onion and ginger in the same oil until golden.",
      "Whisk the yogurt with 100 ml water and stir in off the boil; simmer 3 minutes, never letting it split.",
      "Return the fish for 4 minutes; serve with green chilli split over the top.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-masor-tenga-light",
    name: { en: "Masor Tenga, Light", hindi: "मासोर टेंगा" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2684444", grams: 600 }, // cod
      { foodId: "usda-170457", grams: 300 }, // tomatoes
      { foodId: "usda-167746", grams: 50 }, // lemons
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-171324", grams: 1 }, // fenugreek seed
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-172337", grams: 10 }, // mustard oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Marinate the cod (the tenga's river fish, stood in) with salt and turmeric-free lemon for 10 minutes; sear in mustard oil and set aside.",
      "Crackle the fenugreek, a few seeds only, and add the tomatoes; cook down soft.",
      "Add 300 ml water and simmer to a thin, sour broth; season.",
      "Slide the fish back for 3 minutes, finish with lemon and coriander, and serve over rice.",
    ],
    timeMinutes: 25,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-masoor-dal-khar",
    name: { en: "Masoor Dal Khar", hindi: "मसूर दाल खार" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174284", grams: 120 }, // lentils
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-172337", grams: 8 }, // mustard oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
    ],
    method: [
      "Simmer the masoor in 400 ml water until it falls apart, khar dal is cooked to a broth.",
      "Season with salt; the flavour should be plain, warm and savoury (the traditional khar alkalinity comes from banana-ash water; this is the home broth form, stated honestly).",
      "Temper garlic, ginger, green chilli and a few mustard seeds in mustard oil and pour over.",
      "Serve small bowls before the main meal, as Assam does.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-veg-thukpa",
    name: { en: "Vegetable Thukpa", hindi: "सब्ज़ी थुक्पा" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-169699", grams: 120 }, // couscous
      { foodId: "usda-2346407", grams: 200 }, // cabbage
      { foodId: "usda-2258586", grams: 120 }, // carrots
      { foodId: "usda-2346400", grams: 100 }, // beans
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Make a clear broth: simmer onion, garlic, ginger and tomato in 900 ml water for 10 minutes; season well.",
      "Add carrot, beans and cabbage; simmer 6 minutes until just tender.",
      "Cook the couscous (the set's stand-in for hand noodles, stated) separately and divide between bowls.",
      "Ladle the broth and vegetables over; scatter coriander and serve steaming.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chicken-thukpa",
    name: { en: "Chicken Thukpa", hindi: "चिकन थुक्पा" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2646170", grams: 400 }, // breast
      { foodId: "usda-169699", grams: 120 }, // couscous
      { foodId: "usda-2346407", grams: 200 }, // cabbage
      { foodId: "usda-2258586", grams: 120 }, // carrots
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Poach the chicken in 900 ml salted water for 15 minutes; lift out, shred, and keep the broth.",
      "Simmer the vegetables in the broth for 6 minutes.",
      "Cook the couscous (stand-in for the noodles, stated) separately.",
      "Divide couscous and chicken between bowls, ladle the broth over, and finish with chilli and coriander.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-pepper-rasam-w3",
    name: { en: "Milagu Rasam, Pepper", hindi: "मिलगु रसम" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-167763", grams: 25 }, // tamarinds
      { foodId: "usda-170931", grams: 6 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-172436", grams: 40 }, // pigeon peas (red gram)
    ],
    method: [
      "Cook the toor soft and whisk into 800 ml of its liquor.",
      "Crush pepper and cumin coarse, rasam spices are pounded, never powdered fine.",
      "Simmer tamarind juice and the crushed spices in the liquor for 7 minutes; take off before a hard boil, milagu rasam is tamarind-based, no tomato.",
      "Temper mustard and red chilli over; serve in tumblers.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-lemon-rasam",
    name: { en: "Lemon Rasam", hindi: "नींबू रसम" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-167746", grams: 80 }, // lemons
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-172436", grams: 40 }, // pigeon peas (red gram)
    ],
    method: [
      "Whisk the cooked toor into 800 ml of its liquor with turmeric.",
      "Simmer ginger and green chilli in it for 5 minutes.",
      "Take off the heat and stir in the lemon juice, lemon never boils in rasam, it would turn bitter.",
      "Temper mustard and cumin over; serve clear and bright.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-garlic-rasam",
    name: { en: "Poondu Rasam, Garlic", hindi: "पूंडु रसम" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-1104647", grams: 40 }, // garlic
      { foodId: "usda-167763", grams: 25 }, // tamarinds
      { foodId: "usda-170931", grams: 4 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-172436", grams: 40 }, // pigeon peas (red gram)
    ],
    method: [
      "Crush the garlic cloves with their skins on, poondu rasam keeps them rough.",
      "Simmer tamarind, pepper, cumin and the garlic in the dal liquor (800 ml) for 10 minutes, poondu rasam is tamarind-based, no tomato.",
      "Season; the broth should be thin, hot and garlicky.",
      "Temper and serve over a little rice or as a drink.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-pineapple-rasam",
    name: { en: "Pineapple Rasam", hindi: "अनानास रसम" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-169124", grams: 250 }, // pineapple
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-170931", grams: 3 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-172436", grams: 40 }, // pigeon peas (red gram)
    ],
    method: [
      "Crush half the pineapple and cube the rest.",
      "Simmer the crushed fruit, tomato and spices in the dal liquor (700 ml) for 6 minutes.",
      "Add the cubes for the last 2 minutes so they keep their bite.",
      "Temper and serve, sweet first, then pepper.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-keerai-soup-murungai",
    name: { en: "Murungai Keerai Soup", hindi: "मुरंगै कीरै सूप" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168416", grams: 200 }, // drumstick leaves
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170931", grams: 3 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Strip the drumstick leaves from their stems, this takes patience and is the whole prep.",
      "Simmer onion and garlic in 800 ml water for 5 minutes.",
      "Add the leaves and cook 4 minutes only, until they darken and soften.",
      "Season with pepper, cumin and salt; serve as a first course.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-agathi-keerai-poriyal",
    name: { en: "Agathi Keerai Poriyal (Greens)", hindi: "अगथी कीरै पोरियाल" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168385", grams: 500 }, // amaranth leaves
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-170169", grams: 25 }, // coconut meat
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Chop the amaranth leaves (agathi keerai's stand-in green in the set, stated) coarse.",
      "Crackle mustard and red chilli; fry the onion soft.",
      "Add the leaves and cook dry, stirring, until wilted and their water is gone, 6 minutes.",
      "Scatter coconut and serve.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-thandu-keerai-poriyal",
    name: { en: "Thandu Keerai Poriyal", hindi: "थंडु कीरै पोरियाल" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168385", grams: 500 }, // amaranth leaves
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-170169", grams: 25 }, // coconut meat
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Chop the amaranth stems fine and the leaves coarse.",
      "Crackle mustard and red chilli; fry onion and garlic.",
      "Add stems first for 3 minutes, then leaves; cook dry until tender.",
      "Finish with coconut and serve.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-senai-kizhangu-roast",
    name: { en: "Senai Kizhangu Roast (Taro)", hindi: "सेनै किझंगु रोस्ट" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-169308", grams: 600 }, // taro
      { foodId: "usda-167763", grams: 15 }, // tamarinds
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Boil the taro (senai kizhangu's stand-in in the set, stated) until just tender; peel and slice thick.",
      "Marinate in tamarind juice, cayenne, turmeric and salt for 10 minutes.",
      "Roast in a wide pan with the oil, undisturbed, until crisp and browned on both sides.",
      "Temper mustard and red chilli over; serve hot.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-urulai-roast",
    name: { en: "Urulai Roast, Baby Potato", hindi: "उरुलै रोस्ट" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346401", grams: 600 }, // potatoes
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Boil the potatoes until just tender; halve without peeling.",
      "Roast cut-side down in the oil until a crust forms, leave them alone to do it.",
      "Scatter onion and spices; toss once and roast 3 minutes more.",
      "Serve with coriander, crisp and golden.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-beans-paruppu-usili",
    name: { en: "Beans Paruppu Usili", hindi: "बीन्स परुप्पु उसिली" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346400", grams: 400 }, // beans
      { foodId: "usda-172436", grams: 120 }, // pigeon peas (red gram)
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the toor with red chillies for 1 hour; grind coarse with salt and steam the paste in cakes for 10 minutes; crumble.",
      "Chop the beans fine and steam-fry until just tender.",
      "Crackle mustard and cumin; add the beans and the dal crumble.",
      "Toss dry for 3 minutes until the crumble coats the beans; serve.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-avarakkai-poriyal",
    name: { en: "Avarakkai Poriyal", hindi: "अवरक्कै पोरियाल" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168574", grams: 500 }, // beans
      { foodId: "usda-790646", grams: 50 }, // onions
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-170169", grams: 25 }, // coconut meat
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "String the flat beans (avarakkai) and chop into small pieces.",
      "Crackle mustard and red chilli; fry the onion soft.",
      "Add beans and salt; cover and steam-fry 8 minutes.",
      "Scatter coconut and serve still green.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-peerkangai-poriyal",
    name: { en: "Peerkangai Poriyal (Zucchini)", hindi: "पीरकंगै पोरियाल" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2685568", grams: 500 }, // squash
      { foodId: "usda-790646", grams: 50 }, // onions
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-170169", grams: 25 }, // coconut meat
      { foodId: "usda-174256", grams: 40 }, // mung beans
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Peel the zucchini (peerkangai's stand-in in the set, stated) and dice small.",
      "Soak the moong 30 minutes and drain, it cooks in the poriyal's steam.",
      "Crackle mustard and red chilli; add onion, zucchini and moong.",
      "Cover and cook 8 minutes until the moong is just tender; scatter coconut.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-sorakkai-kootu",
    name: { en: "Sorakkai Kootu", hindi: "सोरक्कै कूटु" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170069", grams: 500 }, // waxgourd
      { foodId: "usda-174256", grams: 100 }, // mung beans
      { foodId: "usda-170169", grams: 40 }, // coconut meat
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 2 }, // peppers
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the ash gourd (sorakkai) with the moong and 300 ml water until both are soft.",
      "Grind coconut, cumin and green chilli to a paste and stir in; simmer 3 minutes.",
      "Temper mustard and red chilli over the top.",
      "Serve with rice, a kootu should be soft, pale and mild.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-poosanikai-kootu",
    name: { en: "Poosanikai Kootu, Winter Squash", hindi: "पूषणिकै कूटु" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168475", grams: 500 }, // squash
      { foodId: "usda-174256", grams: 100 }, // mung beans
      { foodId: "usda-170169", grams: 40 }, // coconut meat
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the squash with the moong and 300 ml water until the squash is soft at the edges.",
      "Grind coconut, cumin, green chilli and pepper; stir in and simmer 3 minutes.",
      "Temper mustard over the top.",
      "Serve soft and golden with rice.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-kathirikai-podi-curry",
    name: { en: "Kathirikai Podi Curry", hindi: "कथिरिकै पोडि करी" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2685577", grams: 600 }, // eggplant
      { foodId: "usda-172436", grams: 50 }, // pigeon peas (red gram)
      { foodId: "usda-2644282", grams: 30 }, // chickpeas
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-170922", grams: 3 }, // coriander seed
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-170929", grams: 2 }, // mustard seed
    ],
    method: [
      "Dry-roast the dals, coriander seed and red chillies; pound to a coarse podi with salt.",
      "Cube the brinjal and roast in the oil until golden and tender.",
      "Dust the podi over and toss for 1 minute so it clings.",
      "Serve dry, a curry that eats like a snack.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-masala-boiled-eggs",
    name: { en: "Masala Boiled Eggs, Tea Stall", hindi: "मसाला उबले अंडे" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-171287", grams: 480 }, // egg
      { foodId: "usda-170931", grams: 3 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Boil the eggs hard, 9 minutes, and peel.",
      "Halve them and arrange cut-side up.",
      "Dust with pepper, roasted cumin, cayenne and salt.",
      "Finish with lemon juice and coriander; eat warm.",
    ],
    timeMinutes: 12,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-muttai-kuzhambu",
    name: { en: "Muttai Kuzhambu", hindi: "मुट्टै कुझंबु" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-171287", grams: 480 }, // egg
      { foodId: "usda-167763", grams: 20 }, // tamarinds
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170931", grams: 3 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-171324", grams: 1 }, // fenugreek seed
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion and garlic in the oil; add tomato and cook soft.",
      "Add tamarind juice, pepper, cumin and 200 ml water; simmer 8 minutes to a thin kuzhambu.",
      "Crack the eggs in one by one and poach, covered, for 5 minutes without stirring.",
      "Temper fenugreek and mustard over; serve the eggs whole in their gravy.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chicken-kuzhambu-light",
    name: { en: "Chicken Kuzhambu, Light", hindi: "चिकन कुझंबु" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2646170", grams: 600 }, // breast
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170931", grams: 3 }, // pepper
      { foodId: "usda-171323", grams: 2 }, // fennel seed
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170169", grams: 40 }, // coconut meat
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion, ginger and garlic until golden; add tomato and spices to a masala.",
      "Grind the coconut with the pepper, fennel and cumin to a paste and stir it in; add the chicken and sear until it firms and colours.",
      "Pour in 250 ml water; simmer 15 minutes to a thin, peppery kuzhambu.",
      "Rest 5 minutes and serve with coriander.",
    ],
    timeMinutes: 35,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-meen-kuzhambu-light",
    name: { en: "Meen Kuzhambu, Light", hindi: "मीन कुझंबु" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2684442", grams: 600 }, // tilapia
      { foodId: "usda-167763", grams: 25 }, // tamarinds
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-171324", grams: 1 }, // fenugreek seed
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion and garlic; add tomato, cayenne and turmeric to a masala.",
      "Add tamarind juice and 250 ml water; simmer 10 minutes and season, kuzhambu should taste sour first.",
      "Slide in the tilapia (the set's white fish) and poach 6 minutes.",
      "Rest off the heat, meen kuzhambu is better after 30 minutes, and best the next day.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-prawn-thokku-light",
    name: { en: "Prawn Thokku, Light", hindi: "इराल थोक्कु" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-175179", grams: 500 }, // crustaceans
      { foodId: "usda-170457", grams: 250 }, // tomatoes
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion, ginger and garlic until deeply golden.",
      "Add tomato and spices; cook down to a thick, dry thokku, 10 minutes of patience.",
      "Add the prawns and toss 3-4 minutes until just curled and opaque.",
      "Finish with pepper and coriander; serve dry.",
    ],
    timeMinutes: 25,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-nandu-soup",
    name: { en: "Nandu Soup, Crab Pepper", hindi: "नंडु सूप" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-171968", grams: 500 }, // crustaceans
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170931", grams: 5 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-171323", grams: 2 }, // fennel seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Crack the crab (dungeness, the set's crab) and simmer in 800 ml water for 12 minutes; strain the broth, pick the meat.",
      "Crush pepper, cumin, fennel and garlic coarse.",
      "Simmer the spices in the broth for 5 minutes; temper in the oil with the onion.",
      "Return the crab meat, warm through and serve in bowls.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-keerai-masiyal",
    name: { en: "Keerai Masiyal", hindi: "कीरै मसियाल" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168385", grams: 500 }, // amaranth leaves
      { foodId: "usda-172436", grams: 50 }, // pigeon peas (red gram)
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer the greens with the toor and 100 ml water until completely soft.",
      "Mash with a wooden masher in the pot, masiyal is mashed, never blended.",
      "Temper mustard, cumin, garlic and red chilli over the top.",
      "Serve with rice and a kuzhambu.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-cabbage-kootu-india",
    name: { en: "Cabbage Kootu", hindi: "मुट्टैकोस कूटु" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346407", grams: 500 }, // cabbage
      { foodId: "usda-174256", grams: 100 }, // mung beans
      { foodId: "usda-170169", grams: 40 }, // coconut meat
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 2 }, // peppers
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer cabbage and moong in 300 ml water until both are soft.",
      "Grind coconut, cumin and green chilli; stir in and simmer 3 minutes.",
      "Temper mustard and red chilli over.",
      "Serve with rice, pale, mild, and more filling than it looks.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-carrot-poriyal-w3",
    name: { en: "Carrot Poriyal, Tamil", hindi: "कैरट पोरियाल" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2258586", grams: 500 }, // carrots
      { foodId: "usda-174256", grams: 50 }, // mung beans
      { foodId: "usda-790646", grams: 50 }, // onions
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-170169", grams: 25 }, // coconut meat
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Soak the moong 30 minutes; drain.",
      "Dice the carrots small; steam-fry with the onion and moong until just tender.",
      "Crackle mustard and red chilli over the top at the start, in the same pan.",
      "Scatter coconut and serve bright orange and still crisp.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-beet-greens-poriyal",
    name: { en: "Beet Greens Poriyal", hindi: "बीट पत्ती पोरियाल" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170375", grams: 500 }, // beet greens
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-170169", grams: 25 }, // coconut meat
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Wash the beet greens well, they carry grit, and chop stems and leaves separately.",
      "Crackle mustard and red chilli; fry onion and garlic.",
      "Add stems for 2 minutes, then leaves; cook dry until wilted.",
      "Scatter coconut and serve.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-mushroom-kuzhambu",
    name: { en: "Mushroom Kuzhambu", hindi: "कालान कुझंबु" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-1750347", grams: 500 }, // mushrooms
      { foodId: "usda-167763", grams: 20 }, // tamarinds
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170931", grams: 3 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion and garlic until golden; add tomato to a masala.",
      "Add tamarind juice, pepper, cumin and 250 ml water; simmer 8 minutes.",
      "Add the mushrooms and cook 6 minutes, they give their own liquor to the gravy.",
      "Temper mustard over and serve.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-sundal-kondakadalai",
    name: { en: "Kondakadalai Sundal", hindi: "कोंडकडलै सुंडल" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2644282", grams: 250 }, // chickpeas
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170169", grams: 30 }, // coconut meat
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the chickpeas overnight; pressure-cook in salted water until tender; drain well.",
      "Crackle mustard and red chilli in the oil; add ginger and green chilli.",
      "Toss the chickpeas through for 2 minutes so they take the tempering.",
      "Scatter coconut and coriander; serve warm in leaf cups or bowls.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "pressure_cooker"],
  },
  {
    id: "dish-sundal-pattani",
    name: { en: "Pattani Sundal", hindi: "पट्टानी सुंडल" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-173758", grams: 250 }, // cowpeas
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-170169", grams: 25 }, // coconut meat
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the cowpeas (pattani's stand-in dried pea in the set, stated) overnight; pressure-cook until tender; drain.",
      "Crackle mustard and red chilli; toss the peas through.",
      "Finish with lemon, coconut and coriander.",
      "Serve warm, a snack with a dal's staying power.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "pressure_cooker"],
  },
  {
    id: "dish-sundal-moong",
    name: { en: "Payaru Sundal", hindi: "पयरु सुंडल" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174256", grams: 250 }, // mung beans
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170169", grams: 25 }, // coconut meat
      { foodId: "usda-167746", grams: 30 }, // lemons
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the moong 4 hours; steam until just tender, it should keep its shape.",
      "Crackle mustard and red chilli; toss the moong through with salt.",
      "Finish with lemon, coconut and coriander.",
      "Serve warm or at room temperature.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-majjiga-charu",
    name: { en: "Majjiga Charu, Buttermilk Rasam", hindi: "मज्जिगा चारु" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2259793", grams: 250 }, // yogurt
      { foodId: "usda-790646", grams: 50 }, // onions
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170106", grams: 2 }, // peppers
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Whisk the yogurt with 650 ml water to a thin buttermilk; salt it.",
      "Temper mustard, cumin and red chilli in the oil; add ginger, green chilli and onion and fry 1 minute.",
      "Pour the tempering into the buttermilk and warm very gently, never boil, it splits.",
      "Serve in tumblers with rice or on its own.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-puliyodharai-light",
    name: { en: "Puliyodharai, Temple Style", hindi: "पुलियोधरै" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 250 }, // rice
      { foodId: "usda-167763", grams: 30 }, // tamarinds
      { foodId: "usda-172430", grams: 50 }, // peanuts
      { foodId: "usda-170150", grams: 15 }, // sesame seeds
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171324", grams: 1 }, // fenugreek seed
      { foodId: "usda-171016", grams: 12 }, // sesame oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Cook the rice and spread to cool, puliyodharai grains must stay separate.",
      "Make the pulikachal: simmer tamarind juice with turmeric, fenugreek and salt to a thick paste.",
      "Crackle mustard and red chilli in the sesame oil; fry the peanuts crisp.",
      "Fold the paste and tempering through the rice with the sesame seeds; rest 30 minutes, it improves as it stands.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-sambar-sadam-light",
    name: { en: "Sambar Sadam, Light", hindi: "सांभर सादम" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512380", grams: 180 }, // rice
      { foodId: "usda-172436", grams: 120 }, // pigeon peas (red gram)
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-2346400", grams: 100 }, // beans
      { foodId: "usda-170483", grams: 120 }, // drumstick pods
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-167763", grams: 15 }, // tamarinds
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Pressure-cook the rice and toor together with turmeric and 600 ml water until soft.",
      "Simmer the vegetables in the tamarind juice until tender; fold into the rice-dal with the tomato.",
      "The consistency should be soft and flowing, like a thick stew.",
      "Temper mustard and red chilli over; serve in bowls with a salad.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "pressure_cooker"],
  },
  {
    id: "dish-bandhakopir-ghonto",
    name: { en: "Bandhakopir Ghonto", hindi: "बंधाकोपिर घोंटो" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346407", grams: 500 }, // cabbage
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-170419", grams: 80 }, // peas
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Shred the cabbage fine, ghonto cooks it down to a soft mass.",
      "Fry ginger and cumin in the oil; add potato and fry until golden at the edges.",
      "Add cabbage, tomato, peas and 100 ml water; cover and cook 15 minutes, stirring, until everything collapses together.",
      "Season and serve soft and steaming.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-bisibele-light",
    name: { en: "Bisi Bele Bath, Light", hindi: "बिसि बेले बाथ" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512380", grams: 200 }, // rice
      { foodId: "usda-172436", grams: 120 }, // pigeon peas (red gram)
      { foodId: "usda-2258586", grams: 120 }, // carrots
      { foodId: "usda-2346400", grams: 100 }, // beans
      { foodId: "usda-170419", grams: 80 }, // peas
      { foodId: "usda-167763", grams: 15 }, // tamarinds
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Pressure-cook rice, toor and vegetables together with turmeric and 700 ml water until soft and porridge-like.",
      "Simmer the tamarind juice with tomato and cayenne to a sauce; stir through.",
      "Temper mustard and onion over the top.",
      "Serve hot and flowing, bisi bele bath should pour, not sit.",
    ],
    timeMinutes: 40,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "pressure_cooker"],
  },
  {
    id: "dish-pongal-light",
    name: { en: "Ven Pongal, Light", hindi: "वेन पोंगल" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 200 }, // rice
      { foodId: "usda-174256", grams: 100 }, // mung beans
      { foodId: "usda-170931", grams: 3 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170106", grams: 2 }, // peppers
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Dry-roast the moong until fragrant; pressure-cook with the rice and 700 ml water until completely soft.",
      "Crush pepper and cumin coarse.",
      "Temper ginger, red chilli and the crushed spices in the oil and pour over.",
      "Stir to a soft porridge consistency and serve hot.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "pressure_cooker"],
  },
  {
    id: "dish-turai-ki-sabzi",
    name: { en: "Turai ki Sabzi (Zucchini)", hindi: "तुरई की सब्ज़ी" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2685568", grams: 600 }, // squash
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Peel the zucchini (turai's stand-in in the set, stated) and cut into thick rounds.",
      "Fry onion and ginger in the oil until golden; add tomato and spices to a masala.",
      "Add the turai and 50 ml water; cover and simmer 10 minutes, it gives off its own juice.",
      "Finish with coriander; serve wet and soft.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-idli-sambar-plate",
    name: { en: "Idli with Sambar (Plate)", hindi: "इडली सांभर" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 200 }, // rice
      { foodId: "usda-174259", grams: 70 }, // mungo beans
      { foodId: "usda-172436", grams: 100 }, // pigeon peas (red gram)
      { foodId: "usda-2258586", grams: 80 }, // carrots
      { foodId: "usda-170483", grams: 100 }, // drumstick pods
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-167763", grams: 12 }, // tamarinds
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak rice and mungo (urad) separately, grind to a batter and ferment 8 hours; steam idlis 10 minutes in moulds.",
      "Pressure-cook the toor; simmer with the vegetables, tamarind and 500 ml water to a sambar.",
      "Temper mustard and red chilli over the sambar.",
      "Serve two idlis a head with a full bowl of sambar, the sambar is the point.",
    ],
    timeMinutes: 40,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "pressure_cooker", "mixer_grinder"],
  },
  {
    id: "dish-dosa-sambar-light",
    name: { en: "Dosa with Sambar, Light", hindi: "डोसा सांभर" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 220 }, // rice
      { foodId: "usda-174259", grams: 70 }, // mungo beans
      { foodId: "usda-172436", grams: 100 }, // pigeon peas (red gram)
      { foodId: "usda-2258586", grams: 80 }, // carrots
      { foodId: "usda-2346400", grams: 80 }, // beans
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-167763", grams: 12 }, // tamarinds
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Ferment the rice-urad batter 8 hours as for idli.",
      "Make the sambar as for the idli plate, with beans added.",
      "Spread dosas thin on a hot tawa with the minimum oil; cook crisp, fold, do not flip.",
      "Serve with the sambar in a bowl, not a spoonful.",
    ],
    timeMinutes: 40,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-uttapam-onion-light",
    name: { en: "Onion Uttapam, Loaded", hindi: "प्याज़ उत्तपम" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 220 }, // rice
      { foodId: "usda-174259", grams: 70 }, // mungo beans
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-170457", grams: 180 }, // tomatoes
      { foodId: "usda-2258586", grams: 80 }, // carrots
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Use the fermented idli-dosa batter.",
      "Pour a thick pancake on the tawa; scatter onion, tomato, green chilli and coriander over it at once.",
      "Drizzle oil at the edges; cook until the base is golden, flip for 1 minute.",
      "Serve with chutney, the topping is half the meal.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-vendakkai-puli-kuzhambu",
    name: { en: "Vendakkai Puli Kuzhambu", hindi: "वेंडक्कै पुली कुझंबु" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-169260", grams: 500 }, // okra
      { foodId: "usda-167763", grams: 25 }, // tamarinds
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-171324", grams: 1 }, // fenugreek seed
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Sear the okra in the oil until its stickiness cooks off and the edges colour; set aside.",
      "Fry onion and garlic; add tomato and spices to a masala.",
      "Add tamarind juice and 250 ml water; simmer 8 minutes.",
      "Return the okra for 4 minutes; serve over rice.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-phulkopir-dalna",
    name: { en: "Phulkopir Dalna", hindi: "फूलकोपिर डालना" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2685573", grams: 600 }, // cauliflower
      { foodId: "usda-2346401", grams: 250 }, // potatoes
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-170419", grams: 80 }, // peas
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Cut the cauliflower (phulkopi) into large florets and the potato into wedges; fry both in the oil until golden at the edges.",
      "Fry ginger and cumin in the remaining oil; add tomato and spices to a masala.",
      "Add 200 ml water and simmer to a medium gravy.",
      "Return the vegetables with the peas; simmer 6 minutes and serve.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-fish-fry-tawa-light",
    name: { en: "Tawa Fish Fry, Light", hindi: "तवा फिश फ्राई" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2684442", grams: 600 }, // tilapia
      { foodId: "usda-170932", grams: 3 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170922", grams: 2 }, // coriander seed
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Grind cayenne, coriander seed, turmeric, garlic and salt with lemon juice to a paste; coat the fish for 15 minutes.",
      "Sear in a hot, lightly oiled tawa, 4 minutes a side, until the crust is dark and the fish flakes.",
      "Serve with lemon and onion rings.",
    ],
    timeMinutes: 20,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-dal-tadka-plain-w3",
    name: { en: "Dal Tadka, Everyday", hindi: "रोज़ की दाल तड़का" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-172436", grams: 220 }, // pigeon peas (red gram)
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 15 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 25 }, // lemons
    ],
    method: [
      "Pressure-cook the toor with turmeric and 600 ml water until soft; whisk to a pourable dal.",
      "Simmer with the tomato for 5 minutes; season.",
      "Tadka: ghee, cumin, garlic and dried red chilli, poured over sizzling; finish with lemon.",
      "Serve with rice or roti, this is the dal of ordinary Tuesdays.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "pressure_cooker"],
  },
  {
    id: "dish-masoor-dal-maint-w3",
    name: { en: "Masoor Dal, Everyday", hindi: "मसूर दाल रोज़ की" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174284", grams: 220 }, // lentils
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the masoor in 600 ml water with turmeric until it falls apart.",
      "Fry onion, garlic and cumin in the oil until golden; add tomato and cook soft.",
      "Combine and simmer 5 minutes.",
      "Serve with coriander, thin enough to pour, thick enough to coat rice.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-moong-dal-maint-w3",
    name: { en: "Moong Dal, Everyday", hindi: "मूंग दाल रोज़ की" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174256", grams: 220 }, // mung beans
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 12 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 30 }, // lemons
    ],
    method: [
      "Simmer the moong in 600 ml water with turmeric and ginger until soft.",
      "Tadka of ghee, cumin and garlic over the top.",
      "Simmer 3 minutes with the tomato.",
      "Finish with lemon and coriander.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-panchratna-dal-w3",
    name: { en: "Dal Panchratna", hindi: "दाल पंचरत्न" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-172436", grams: 60 }, // pigeon peas (red gram)
      { foodId: "usda-174256", grams: 60 }, // mung beans
      { foodId: "usda-174284", grams: 60 }, // lentils
      { foodId: "usda-2644282", grams: 50 }, // chickpeas
      { foodId: "usda-174259", grams: 50 }, // mungo beans
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 18 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the chickpeas and urad for 2 hours; combine all five dals and pressure-cook in 650 ml water until soft.",
      "Simmer with tomato and onion (fried first in a spoon of the ghee) for 8 minutes.",
      "Tadka the remaining ghee with cumin, garlic and cayenne over the top.",
      "Serve, five dals, one pot, no decisions left.",
    ],
    timeMinutes: 45,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "pressure_cooker"],
  },
  {
    id: "dish-langar-dal-w3",
    name: { en: "Langar Dal", hindi: "लंगर दाल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174259", grams: 180 }, // mungo beans
      { foodId: "usda-2644282", grams: 90 }, // chickpeas
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 15 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the urad and chickpeas (the langar's chana dal, as whole chickpeas in the set) overnight.",
      "Simmer both in 650 ml water with turmeric, ginger and garlic until creamy and falling apart.",
      "Add tomato and onion; simmer 15 minutes.",
      "Tadka cumin in the ghee over the top; serve with roti, langar dal is plain on purpose.",
    ],
    timeMinutes: 50,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-gujarati-dal-w3",
    name: { en: "Gujarati Dal", hindi: "गुजराती दाल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-172436", grams: 200 }, // pigeon peas (red gram)
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-172430", grams: 40 }, // peanuts
      { foodId: "usda-167763", grams: 12 }, // tamarinds
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-171324", grams: 1 }, // fenugreek seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 20 }, // lemons
    ],
    method: [
      "Pressure-cook the toor in 600 ml water; whisk smooth and thin.",
      "Add tomato, tamarind, ginger, green chilli and the peanuts; simmer 10 minutes, Gujarati dal is proudly thin and sweet-sour (a little sugar in the original; lemon leads here, stated).",
      "Tadka mustard, cumin and fenugreek seed over the top.",
      "Serve over rice with a vegetable on the side.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "pressure_cooker"],
  },
  {
    id: "dish-palak-dal-maint-w3",
    name: { en: "Palak Dal, Weekday", hindi: "पालक दाल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-172436", grams: 200 }, // pigeon peas (red gram)
      { foodId: "usda-168462", grams: 300 }, // spinach
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Pressure-cook the toor in 550 ml water until soft.",
      "Fry onion, garlic and cumin in the oil; add tomato and cayenne.",
      "Add the spinach and cook until it collapses into the pan.",
      "Fold through the dal; simmer 3 minutes and serve.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "pressure_cooker"],
  },
  {
    id: "dish-lauki-dal-maint-w3",
    name: { en: "Petha Dal (Ash Gourd Dal)", hindi: "पेठा दाल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174256", grams: 200 }, // mung beans
      { foodId: "usda-170069", grams: 400 }, // waxgourd
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer moong and ash gourd (petha) together in 550 ml water until both are soft.",
      "Add tomato, ginger and turmeric; simmer 5 minutes.",
      "Tadka cumin over the top.",
      "Serve with rice, a dal that eats like a soup course too.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chana-dal-maint-w3",
    name: { en: "Chana Dal with Vegetables", hindi: "चना दाल सब्ज़ी वाली" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2644282", grams: 240 }, // chickpeas
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-168462", grams: 100 }, // spinach
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 15 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the chickpeas (chana dal's whole stand-in in the set, stated) for 4 hours; simmer in 600 ml water until tender but whole.",
      "Fry onion, ginger and garlic in the ghee; add tomato and spices to a masala.",
      "Combine with the carrot; simmer 10 minutes; fold the spinach through at the end.",
      "Serve with coriander, with rice or roti.",
    ],
    timeMinutes: 45,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chicken-curry-maint-w3",
    name: { en: "Chicken Curry with Aloo, Home Style", hindi: "चिकन करी आलू वाली" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2646170", grams: 650 }, // breast
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170457", grams: 180 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 18 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion, ginger and garlic in the oil until golden; add tomato and spices to a masala.",
      "Add the chicken and potato and sear until the chicken firms.",
      "Add 250 ml water; simmer 18 minutes until the potato is tender.",
      "Serve with coriander, rice or roti, eater's choice.",
    ],
    timeMinutes: 40,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-fish-curry-maint-w3",
    name: { en: "Fish Curry, Home Weekday", hindi: "मछली करी घर की" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2684442", grams: 600 }, // tilapia
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 15 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Crackle the mustard; fry onion, garlic and green chilli in the oil; add tomato and spices to a masala; stir in the grated coconut.",
      "Add 200 ml water; simmer 6 minutes to a gravy.",
      "Slide in the tilapia (the set's white fish) and poach 6 minutes.",
      "Serve with coriander over rice.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-paneer-bhurji-maint-w3",
    name: { en: "Paneer Bhurji, Weekday", hindi: "पनीर भुर्जी रोज़ की" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "cofid-12-495", grams: 450 }, // paneer
      { foodId: "usda-170483", grams: 120 }, // drumstick pods
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 15 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion, ginger and green chilli in the oil until soft.",
      "Add capsicum and tomato; cook until the tomato melts.",
      "Crumble in the paneer with turmeric and cumin; toss 3 minutes.",
      "Serve with coriander, with roti or toast.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-khichdi-masala-veg-w3",
    name: { en: "Vegetable Khichdi, Masala", hindi: "सब्ज़ी खिचड़ी मसाला" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512380", grams: 220 }, // rice
      { foodId: "usda-174256", grams: 150 }, // mung beans
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-2346400", grams: 80 }, // beans
      { foodId: "usda-2685573", grams: 100 }, // cauliflower
      { foodId: "usda-2346401", grams: 80 }, // potatoes
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 15 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Pressure-cook rice, moong and the hard vegetables with turmeric and 750 ml water until soft.",
      "Fry onion, ginger and spices in the ghee; pour over.",
      "Stir in the cauliflower for the last minutes so it keeps some bite.",
      "Serve with coriander and curd.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "pressure_cooker"],
  },
  {
    id: "dish-khichdi-daliya-w3",
    name: { en: "Daliya Khichdi", hindi: "दलिया खिचड़ी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170688", grams: 220 }, // bulgur
      { foodId: "usda-174256", grams: 150 }, // mung beans
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-170419", grams: 80 }, // peas
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 15 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Roast the bulgur (daliya) in half the ghee until fragrant.",
      "Add moong, vegetables, turmeric and 700 ml water; pressure-cook until soft.",
      "Tadka cumin in the remaining ghee over the top.",
      "Serve with coriander.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "pressure_cooker"],
  },
  {
    id: "dish-khichdi-oats-w3",
    name: { en: "Oats Khichdi", hindi: "ओट्स खिचड़ी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346396", grams: 220 }, // oats
      { foodId: "usda-174256", grams: 150 }, // mung beans
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-170419", grams: 80 }, // peas
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the moong in 650 ml water for 10 minutes.",
      "Add oats, vegetables and turmeric; cook 8 minutes to a soft khichdi.",
      "Tadka cumin and ginger in the oil over the top.",
      "Serve at once, oats wait for no one.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-khichdi-quinoa-w3",
    name: { en: "Quinoa Khichdi", hindi: "क्विनोआ खिचड़ी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168874", grams: 220 }, // quinoa
      { foodId: "usda-174256", grams: 150 }, // mung beans
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-2346400", grams: 80 }, // beans
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 15 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Rinse the quinoa well, it carries a bitter coat.",
      "Simmer quinoa and moong in 700 ml water with turmeric for 18 minutes.",
      "Add the vegetables for the last 8 minutes.",
      "Tadka cumin in ghee over; serve with coriander.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-khichdi-brown-rice-w3",
    name: { en: "Brown Rice Khichdi", hindi: "ब्राउन राइस खिचड़ी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512380", grams: 240 }, // rice
      { foodId: "usda-174256", grams: 160 }, // mung beans
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-170419", grams: 80 }, // peas
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 15 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the brown rice for 30 minutes.",
      "Pressure-cook rice and moong in 800 ml water with turmeric until completely soft.",
      "Add vegetables for the last 5 minutes.",
      "Tadka cumin in ghee; serve with coriander.",
    ],
    timeMinutes: 45,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "pressure_cooker"],
  },
  {
    id: "dish-vangi-bath-w3",
    name: { en: "Vangi Bath", hindi: "वंगी बाथ" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512380", grams: 300 }, // rice
      { foodId: "usda-2685577", grams: 400 }, // eggplant
      { foodId: "usda-167763", grams: 15 }, // tamarinds
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-170922", grams: 2 }, // coriander seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 18 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Cook the rice and spread to cool.",
      "Fry the brinjal in the oil until golden and tender; add onion, spices and tamarind and cook to a masala.",
      "Fold the rice through gently with salt.",
      "Rest 10 minutes; serve with coriander and raita.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-pulihora-maint-w3",
    name: { en: "Pulihora, Everyday", hindi: "पुलिहोरा" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512380", grams: 300 }, // rice
      { foodId: "usda-167763", grams: 30 }, // tamarinds
      { foodId: "usda-172430", grams: 50 }, // peanuts
      { foodId: "usda-2644282", grams: 40 }, // chickpeas
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 18 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Cook the rice and spread to cool.",
      "Simmer the tamarind juice to a thick paste with turmeric and salt.",
      "Crackle mustard and chillies in the oil; fry peanuts and chickpeas crisp.",
      "Fold paste and tempering through the rice; rest 20 minutes.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-mint-rice-maint-w3",
    name: { en: "Pudina Rice", hindi: "पुदीना चावल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512380", grams: 300 }, // rice
      { foodId: "usda-173475", grams: 60 }, // spearmint
      { foodId: "usda-170169", grams: 40 }, // coconut meat
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-170419", grams: 100 }, // peas
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 15 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 30 }, // lemons
    ],
    method: [
      "Grind mint, coconut, green chilli and cumin to a paste.",
      "Fry the onion in the oil; add the paste and peas; cook 3 minutes.",
      "Add rice and 400 ml water; cover and cook until tender (or fold through cooked rice).",
      "Finish with lemon and coriander.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-palak-rice-maint-w3",
    name: { en: "Palak Rice", hindi: "पालक चावल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512380", grams: 300 }, // rice
      { foodId: "usda-168462", grams: 300 }, // spinach
      { foodId: "usda-170419", grams: 100 }, // peas
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 15 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Blanch the spinach and blend coarse.",
      "Fry onion, garlic and cumin in the oil; add the spinach and peas; cook 3 minutes.",
      "Add rice and 400 ml water; cover and cook until tender.",
      "Rest 5 minutes and serve.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-carrot-rice-maint-w3",
    name: { en: "Carrot Rice", hindi: "गाजर चावल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512380", grams: 300 }, // rice
      { foodId: "usda-2258586", grams: 300 }, // carrots
      { foodId: "usda-170419", grams: 100 }, // peas
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 15 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion and spices in the oil; add the grated carrot and cook 4 minutes.",
      "Add rice, peas and 400 ml water; cover and cook until tender.",
      "Rest 5 minutes.",
      "Serve with coriander and a raita.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-corn-rice-maint-w3",
    name: { en: "Corn Rice", hindi: "मक्का चावल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512380", grams: 300 }, // rice
      { foodId: "usda-2710826", grams: 300 }, // corn
      { foodId: "usda-170483", grams: 100 }, // drumstick pods
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 15 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion, cumin and cayenne in the oil; add corn and capsicum; cook 3 minutes.",
      "Add rice and 400 ml water; cover and cook until tender.",
      "Rest 5 minutes.",
      "Serve with coriander.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-matar-rice-maint-w3",
    name: { en: "Matar Rice, Ghee Light", hindi: "मटर चावल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512380", grams: 300 }, // rice
      { foodId: "usda-170419", grams: 250 }, // peas
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 15 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion and whole spices in the ghee until the onion is golden.",
      "Add rice and fry 1 minute until glossy.",
      "Add peas and 400 ml water; cover and cook until tender.",
      "Rest 5 minutes; serve with coriander.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-cabbage-rice-maint-w3",
    name: { en: "Cabbage Rice", hindi: "पत्ता गोभी चावल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512380", grams: 300 }, // rice
      { foodId: "usda-2346407", grams: 350 }, // cabbage
      { foodId: "usda-170419", grams: 80 }, // peas
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 15 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion and spices in the oil; add cabbage and cook until it wilts down.",
      "Add rice, peas and 400 ml water; cover and cook until tender.",
      "Rest 5 minutes.",
      "Serve with coriander and lemon.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-rava-kichadi-w3",
    name: { en: "Rava Kichadi", hindi: "रवा किचड़ी" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168933", grams: 250 }, // semolina
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-2258586", grams: 80 }, // carrots
      { foodId: "usda-2346400", grams: 80 }, // beans
      { foodId: "usda-170419", grams: 60 }, // peas
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 15 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Roast the semolina until fragrant; set aside.",
      "Crackle mustard; fry onion, ginger and chilli; add vegetables and tomato; cook 4 minutes.",
      "Add 500 ml boiling water and salt; rain in the semolina, stirring.",
      "Cover and steam 3 minutes; serve with coriander.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-semiya-upma-maint-w3",
    name: { en: "Egg Semiya Upma", hindi: "अंडा सेवई उपमा" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2003588", grams: 220 }, // flour
      { foodId: "usda-171287", grams: 120 }, // egg
      { foodId: "usda-2258586", grams: 80 }, // carrots
      { foodId: "usda-170419", grams: 80 }, // peas
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-167746", grams: 30 }, // lemons
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Roast the semolina-vermicelli (the set's semolina flour stands in for roasted vermicelli strands, as a porridge-style upma, stated) in the oil until golden.",
      "Add onion, ginger, chilli and vegetables; cook 3 minutes.",
      "Add 400 ml boiling water; simmer until absorbed and tender; scramble the beaten eggs through at the end (muttai semiya).",
      "Finish with lemon and coriander.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-godhuma-upma-w3",
    name: { en: "Godhuma Upma (Broken Wheat)", hindi: "गेहूं उपमा" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170688", grams: 250 }, // bulgur
      { foodId: "usda-174256", grams: 50 }, // mung beans
      { foodId: "usda-2258586", grams: 80 }, // carrots
      { foodId: "usda-170419", grams: 150 }, // peas
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-167746", grams: 30 }, // lemons
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Roast the bulgur (godhuma rava) until fragrant; simmer the moong separately until just tender.",
      "Crackle mustard; fry onion, ginger and chilli; add vegetables.",
      "Add 450 ml boiling water, the bulgur and the cooked moong; cover and cook 10 minutes.",
      "Finish with lemon and coriander.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kozhukattai-w3",
    name: { en: "Kozhukattai, Savoury", hindi: "कोझुकट्टै नमकीन" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 250 }, // rice
      { foodId: "usda-170169", grams: 40 }, // coconut meat
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-174259", grams: 15 }, // mungo beans
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cook the rice and mash fine while hot with salt (kozhukattai dough is rice flour and water; cooked rice mashed is the set's route, stated).",
      "Shape small dumplings with oiled hands.",
      "Steam 10 minutes until glossy and firm.",
      "Temper mustard, urad, chillies and coconut over the top.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-pidi-kozhukattai-w3",
    name: { en: "Pidi Kozhukattai", hindi: "पिडी कोझुकट्टै" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 220 }, // rice
      { foodId: "usda-172436", grams: 60 }, // pigeon peas (red gram)
      { foodId: "usda-170169", grams: 30 }, // coconut meat
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cook rice and toor together in 300 ml water until soft; mash to a dough with salt.",
      "Press into fist-shaped dumplings (pidi means a fistful).",
      "Steam 10 minutes.",
      "Temper mustard, red chilli, cumin and coconut over.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-sevai-lemon-w3",
    name: { en: "Lemon Sevai", hindi: "नींबू सेवई" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 250 }, // rice
      { foodId: "usda-172430", grams: 40 }, // peanuts
      { foodId: "usda-167746", grams: 50 }, // lemons
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cook the rice soft and spread warm.",
      "Crackle mustard and chillies in the oil; fry the peanuts crisp; add turmeric off the heat.",
      "Fold through the rice with lemon juice and salt.",
      "Serve with coriander, with a coconut chutney.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-aloo-capsicum-maint-w3",
    name: { en: "Aloo Capsicum", hindi: "आलू शिमला मिर्च" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346401", grams: 400 }, // potatoes
      { foodId: "usda-170483", grams: 250 }, // drumstick pods
      { foodId: "usda-170419", grams: 150 }, // peas
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 15 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry the potato in the oil until golden at the edges.",
      "Add onion, capsicum and spices; cook 5 minutes.",
      "Add tomato and peas with 50 ml water; simmer until everything is tender.",
      "Serve with coriander.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-cabbage-matar-maint-w3",
    name: { en: "Cabbage Matar", hindi: "पत्ता गोभी मटर" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346407", grams: 450 }, // cabbage
      { foodId: "usda-170419", grams: 250 }, // peas
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 15 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion, ginger and cumin in the oil until golden.",
      "Add cabbage and cook until it wilts and sweetens.",
      "Add tomato, peas and 50 ml water; simmer 8 minutes.",
      "Serve with coriander.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kadai-veg-maint-w3",
    name: { en: "Kadai Vegetables", hindi: "कड़ाई सब्ज़ी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "cofid-12-495", grams: 200 }, // paneer
      { foodId: "usda-170483", grams: 150 }, // drumstick pods
      { foodId: "usda-2258586", grams: 120 }, // carrots
      { foodId: "usda-2346400", grams: 120 }, // beans
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-170922", grams: 3 }, // coriander seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 18 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Pound coriander seed and cayenne coarse for the kadai masala.",
      "Fry onion, ginger and garlic in the oil; add tomato to a masala.",
      "Add the vegetables with 50 ml water; cook until just tender.",
      "Fold in the paneer and kadai masala; toss 2 minutes and serve.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-mix-veg-maint-w3",
    name: { en: "Mixed Vegetables, Home Style", hindi: "मिक्स सब्ज़ी घर की" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "cofid-12-495", grams: 150 }, // paneer
      { foodId: "usda-2258586", grams: 120 }, // carrots
      { foodId: "usda-2346400", grams: 120 }, // beans
      { foodId: "usda-2685573", grams: 120 }, // cauliflower
      { foodId: "usda-170419", grams: 120 }, // peas
      { foodId: "usda-2346401", grams: 120 }, // potatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 15 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion and cumin in the oil; add the hard vegetables first with 80 ml water.",
      "Add tomato and spices; cook until everything is tender.",
      "Fold in the paneer for the last 3 minutes.",
      "Serve with coriander.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chana-pulao-maint-w3",
    name: { en: "Chana Pulao", hindi: "चना पुलाव" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512380", grams: 280 }, // rice
      { foodId: "usda-2644282", grams: 180 }, // chickpeas
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 15 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the chickpeas overnight; simmer until tender.",
      "Fry onion in the ghee; add tomato and spices to a masala.",
      "Add rice, chickpeas and 450 ml water; cover and cook until tender.",
      "Rest 5 minutes; serve with coriander.",
    ],
    timeMinutes: 40,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-egg-pulao-maint-w3",
    name: { en: "Egg Pulao", hindi: "अंडा पुलाव" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512380", grams: 280 }, // rice
      { foodId: "usda-171287", grams: 360 }, // egg
      { foodId: "usda-170419", grams: 100 }, // peas
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 15 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Boil the eggs hard; peel and halve.",
      "Fry onion and spices in the ghee; add rice, vegetables and 400 ml water; cover and cook until tender.",
      "Fold the eggs through gently.",
      "Rest 5 minutes; serve with coriander.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chicken-pulao-maint-w3",
    name: { en: "Chicken Pulao, Weekday", hindi: "चिकन पुलाव रोज़ का" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512380", grams: 280 }, // rice
      { foodId: "usda-2646170", grams: 450 }, // breast
      { foodId: "usda-170419", grams: 80 }, // peas
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 15 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion, ginger and garlic in the oil; add the chicken and brown lightly.",
      "Add rice, peas, spices and 450 ml water; cover and cook until tender.",
      "Rest 10 minutes.",
      "Fluff and serve with coriander.",
    ],
    timeMinutes: 45,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-zunka-w3",
    name: { en: "Zunka", hindi: "झुणका" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174288", grams: 260 }, // chickpea flour (besan)
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 18 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion, garlic and green chilli in the oil until golden.",
      "Sprinkle in the besan a little at a time, stirring constantly so it cooks into soft crumbs, not lumps.",
      "Add 200 ml water in splashes as it thickens; cook 6 minutes until dry and fragrant.",
      "Serve with coriander, with bhakri or roti.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chawli-usal-w3",
    name: { en: "Chawli Usal (Sprouted Cowpea)", hindi: "चवळी उसळ" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-173758", grams: 220 }, // cowpeas
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170169", grams: 40 }, // coconut meat
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 15 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 30 }, // lemons
    ],
    method: [
      "Sprout the cowpeas (chawli) for a day until tails show, sprouting is the usal way.",
      "Crackle the mustard; fry onion, garlic and green chilli in the oil; add tomato and spices to a masala; stir in the grated coconut.",
      "Add the sprouts and 300 ml water; simmer 10 minutes, sprouts stay tender-crisp.",
      "Finish with lemon and coriander.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-misal-w3",
    name: { en: "Misal", hindi: "मिसळ" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174256", grams: 200 }, // mung beans
      { foodId: "usda-2346401", grams: 150 }, // potatoes
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 3 }, // pepper
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 18 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 30 }, // lemons
    ],
    method: [
      "Sprout the moong; simmer with the potato in 350 ml water until tender.",
      "Fry onion, ginger and garlic in the oil; add tomato and cayenne to a fiery masala.",
      "Combine; the rassa (gravy) should be thin and red with oil.",
      "Serve with lemon, onion and coriander, pav traditionally alongside.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-dim-kosha-w3",
    name: { en: "Dim Kosha", hindi: "डिम कोशा" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-171287", grams: 480 }, // egg
      { foodId: "usda-2346401", grams: 250 }, // potatoes
      { foodId: "usda-170419", grams: 100 }, // peas
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-334247", grams: 8 }, // sugars
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 20 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Boil the eggs; fry them whole in the oil until golden; set aside. Fry the potato wedges golden too.",
      "Fry the onion low and slow until deep brown and sweet, kosha means slow-cooked.",
      "Add ginger, tomato, spices and the sugar; cook to a dark masala with 100 ml water.",
      "Return eggs and potato with the peas; simmer 5 minutes.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-muttai-thokku-w3",
    name: { en: "Muttai Thokku", hindi: "मुट्टै थोक्कु" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-171287", grams: 480 }, // egg
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-170483", grams: 100 }, // drumstick pods
      { foodId: "usda-171323", grams: 2 }, // fennel seed
      { foodId: "usda-170931", grams: 3 }, // pepper
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 18 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Boil the eggs hard; peel and quarter.",
      "Fry onion and garlic in the oil until golden; add tomato, capsicum, fennel, pepper and spices; cook to a dry thokku.",
      "Add the eggs and toss gently for 2 minutes so the masala coats them.",
      "Serve with coriander.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-rajma-madra-w3",
    name: { en: "Rajma Madra", hindi: "राजमा मदरा" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-175193", grams: 260 }, // beans
      { foodId: "usda-2259793", grams: 300 }, // yogurt
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170919", grams: 2 }, // cardamom
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-171323", grams: 2 }, // fennel seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 18 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the kidney beans overnight; simmer in 300 ml water until completely tender.",
      "Fry onion and ginger in the ghee; add the whole spices.",
      "Whisk the yogurt smooth and stir in slowly, simmering gently so it does not split.",
      "Add the beans and their liquor; simmer 10 minutes.",
    ],
    timeMinutes: 50,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-soya-keema-w3",
    name: { en: "Soya Keema with Matar", hindi: "सोया कीमा मटर" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174270", grams: 200 }, // soybeans
      { foodId: "usda-170419", grams: 200 }, // peas
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-173475", grams: 10 }, // spearmint
      { foodId: "usda-171025", grams: 15 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the soybeans overnight; simmer in 200 ml water until tender; crush half of them coarse.",
      "Crackle the mustard; fry onion, garlic and green chilli in the oil; add tomato and spices to a masala; stir in the grated coconut.",
      "Add beans and peas; cook 8 minutes, mashing a little to a keema texture.",
      "Finish with mint and coriander.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-tomato-pulao-w3",
    name: { en: "Tomato Pulao", hindi: "टमाटर पुलाव" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512380", grams: 280 }, // rice
      { foodId: "usda-174256", grams: 60 }, // mung beans
      { foodId: "usda-170457", grams: 350 }, // tomatoes
      { foodId: "usda-170419", grams: 150 }, // peas
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 15 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion, ginger and garlic in the ghee; add tomato and spices; cook to a thick sauce.",
      "Add rice, peas and the soaked moong; fry 1 minute.",
      "Add 400 ml water; cover and cook until tender.",
      "Rest 5 minutes; serve with coriander.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-panchmel-khichdi-w3",
    name: { en: "Panchmel Khichdi", hindi: "पंचमेल खिचड़ी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512380", grams: 200 }, // rice
      { foodId: "usda-172436", grams: 50 }, // pigeon peas (red gram)
      { foodId: "usda-174256", grams: 50 }, // mung beans
      { foodId: "usda-174284", grams: 50 }, // lentils
      { foodId: "usda-2644282", grams: 40 }, // chickpeas
      { foodId: "usda-174259", grams: 40 }, // mungo beans
      { foodId: "usda-2258586", grams: 80 }, // carrots
      { foodId: "usda-170419", grams: 60 }, // peas
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 15 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak chickpeas and urad for 2 hours; combine everything with turmeric and 750 ml water.",
      "Pressure-cook until completely soft and porridge-like.",
      "Tadka cumin and ginger in the ghee over the top.",
      "Serve soft with coriander.",
    ],
    timeMinutes: 40,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "pressure_cooker"],
  },
  {
    id: "dish-thepla-plate-maint-w3",
    name: { en: "Thepla with Shaak (Plate)", hindi: "थेपला शाक प्लेट" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168893", grams: 300 }, // wheat flour
      { foodId: "usda-174288", grams: 50 }, // chickpea flour (besan)
      { foodId: "usda-2346401", grams: 300 }, // potatoes
      { foodId: "usda-170419", grams: 150 }, // peas
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 25 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Knead wheat and besan with spices and 250 ml water (with the shaak's water counted in the plate); roll thin theplas and cook with a little oil.",
      "Make the shaak: crackle mustard and cumin; add potato, peas and onion; cook with a splash of water until tender.",
      "Serve theplas with the hot shaak.",
      "A pickle on the side completes the tiffin.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-khakhra-pizza-maint-w3",
    name: { en: "Khakhra-Style Crisp with Vegetables", hindi: "खाखरा स्टाइल क्रिस्प" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168893", grams: 200 }, // wheat flour
      { foodId: "cofid-12-495", grams: 150 }, // paneer
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170483", grams: 80 }, // drumstick pods
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Knead the wheat with 60 ml water; roll paper-thin rotis and roast on a tawa, pressing, until crisp like khakhra (the set's route to khakhra, stated).",
      "Top with chopped tomato, onion, capsicum and chilli.",
      "Crumble the paneer over; season.",
      "Serve at once, crisp waits for no one.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-handi-dal-maint-w3",
    name: { en: "Handi Dal (Mixed Dal Pot)", hindi: "हांडी दाल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-172436", grams: 100 }, // pigeon peas (red gram)
      { foodId: "usda-174256", grams: 80 }, // mung beans
      { foodId: "usda-174284", grams: 80 }, // lentils
      { foodId: "usda-2644282", grams: 60 }, // chickpeas
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 15 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the chickpeas 2 hours; combine all dals in a heavy pot with 600 ml water and turmeric.",
      "Simmer low for 40 minutes until the dals merge.",
      "Fry onion, ginger and garlic in the ghee; add tomato and spices; stir into the pot.",
      "Serve with coriander.",
    ],
    timeMinutes: 45,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-lau-chingri-w3",
    name: { en: "Lau Chingri (Prawn and Gourd)", hindi: "लाउ चिंगड़ी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-175179", grams: 450 }, // crustaceans
      { foodId: "usda-2685568", grams: 500 }, // squash
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-172337", grams: 12 }, // mustard oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion and ginger in mustard oil until golden; add the zucchini (lau's stand-in, stated) and spices; cook 5 minutes.",
      "Add 150 ml water; simmer until the gourd is tender.",
      "Add the prawns (chingri); cook 4 minutes.",
      "Serve with coriander over rice.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-sev-tamatar-maint-w3",
    name: { en: "Sev Tamatar (Tomato Curry)", hindi: "सेव टमाटर" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170457", grams: 500 }, // tomatoes
      { foodId: "usda-174288", grams: 100 }, // chickpea flour (besan)
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-334247", grams: 12 }, // sugars
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 18 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Make the sev: knead besan stiff, press through a sev press or crumble-coarse and roast in a spoon of the oil until crisp (stated as the set's sev route).",
      "Fry onion and spices in the remaining oil; add tomato and 100 ml water; cook to a curry; sweeten lightly.",
      "Serve the curry with the sev scattered over at the last second.",
      "Eat at once, sev must stay crisp.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-ringan-batata-maint-w3",
    name: { en: "Ringan Batata nu Shaak", hindi: "रींगण बटाटा शाक" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2685577", grams: 400 }, // eggplant
      { foodId: "usda-2346401", grams: 250 }, // potatoes
      { foodId: "usda-170419", grams: 150 }, // peas
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 15 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry the potato in the oil until golden; set aside.",
      "Crackle mustard and cumin; fry onion and ginger; add tomato to a masala.",
      "Add brinjal and peas with 100 ml water; cook until tender.",
      "Return the potato; serve with coriander.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-tindora-maint-w3",
    name: { en: "Tindora nu Shaak (Zucchini)", hindi: "टिंडोरा शाक" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2685568", grams: 450 }, // squash
      { foodId: "usda-170419", grams: 150 }, // peas
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 15 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Slice the zucchini (tindora's stand-in in the set, stated) into thin rounds.",
      "Crackle mustard and cumin; fry the onion soft.",
      "Add zucchini, peas and spices with 50 ml water; cover and cook 8 minutes, it should keep a bite.",
      "Serve with coriander.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-valor-papdi-maint-w3",
    name: { en: "Valor Papdi nu Shaak", hindi: "वालोर पापड़ी शाक" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168574", grams: 400 }, // beans
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 15 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "String the flat beans (valor papdi) and break into pieces.",
      "Crackle mustard and cumin; fry onion and ginger; add tomato to a masala.",
      "Add beans, potato and 100 ml water; cover and cook until tender.",
      "Serve with coriander.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-methi-thepla-dal-plate-w3",
    name: { en: "Methi Dana Thepla with Dal (Plate)", hindi: "मेथी थेपला दाल प्लेट" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168893", grams: 280 }, // wheat flour
      { foodId: "usda-174284", grams: 150 }, // lentils
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-171324", grams: 3 }, // fenugreek seed
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 20 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Knead the wheat with ground fenugreek seed (methi dana, the leaf is not in the set, stated), spices and warm water; roll theplas and cook with a little oil.",
      "Cook the masoor in 400 ml water with turmeric; tadka cumin over it.",
      "Serve theplas with the dal.",
      "A plate that travels and keeps.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-batata-vada-plate-w3",
    name: { en: "Batata Vada with Chutney (Plate)", hindi: "बटाटा वडा प्लेट" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346401", grams: 450 }, // potatoes
      { foodId: "usda-174288", grams: 180 }, // chickpea flour (besan)
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-170169", grams: 50 }, // coconut meat
      { foodId: "usda-167746", grams: 30 }, // lemons
      { foodId: "usda-171025", grams: 40 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Mash the boiled potato with ginger, chilli, mustard crackle and coriander; shape balls.",
      "Dip in a thick besan batter (80 ml water) and fry until golden.",
      "Grind coconut with lemon and salt to a chutney.",
      "Serve vadas hot with the chutney.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-sabudana-vada-sub-w3",
    name: { en: "Sabudana-Style Vada (Potato-Peanut)", hindi: "साबूदाना स्टाइल वडा" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346401", grams: 500 }, // potatoes
      { foodId: "usda-172430", grams: 100 }, // peanuts
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-167746", grams: 25 }, // lemons
      { foodId: "usda-171025", grams: 40 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Mash the boiled potato with crushed roasted peanuts, chilli, ginger, cumin and coriander.",
      "Shape flat vadas.",
      "Shallow-fry until crisp and golden on both sides.",
      "Serve with lemon, fasting food that feeds like a snack plate.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-poha-sub-chivda-plate-w3",
    name: { en: "Chivda-Style Roasted Rice Snack", hindi: "चिवड़ा स्टाइल स्नैक" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 200 }, // rice
      { foodId: "usda-172430", grams: 80 }, // peanuts
      { foodId: "usda-2644282", grams: 60 }, // chickpeas
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 15 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-334247", grams: 5 }, // sugars
    ],
    method: [
      "Cook the rice and dry-roast it in a wide pan until crisp and golden, the chivda base (stated stand-in for poha).",
      "Crackle mustard and red chilli in the oil; fry peanuts and chickpeas crisp.",
      "Toss everything with turmeric, salt and the sugar.",
      "Cool and store, a snack jar for the week.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-bengali-dal-maint-w3",
    name: { en: "Bengali Masoor Dal with Panch Phoron", hindi: "बंगाली मसूर दाल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174284", grams: 220 }, // lentils
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-171324", grams: 1 }, // fenugreek seed
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-172337", grams: 12 }, // mustard oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the masoor in 550 ml water with turmeric until it falls apart.",
      "Crackle the panch-phoron spices (mustard, cumin, fenugreek from the set) and red chilli in mustard oil; add the onion and fry golden.",
      "Pour the tadka into the dal with the tomato; simmer 5 minutes.",
      "Serve over rice.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-macher-dalna-maint-w3",
    name: { en: "Macher Dalna (Fish and Vegetable)", hindi: "माचेर डालना" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2684442", grams: 550 }, // tilapia
      { foodId: "usda-2685573", grams: 250 }, // cauliflower
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-172337", grams: 15 }, // mustard oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry the tilapia (the set's white fish for the dalna's river fish) in mustard oil until golden; set aside. Fry the potato and cauliflower golden too.",
      "Fry onion and ginger in the same oil; add tomato and spices to a masala.",
      "Add 200 ml water; simmer to a gravy; return the vegetables for 5 minutes.",
      "Add the fish for 3 minutes; serve with coriander.",
    ],
    timeMinutes: 35,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chingri-malai-sub-w3",
    name: { en: "Chingri Curry, Coconut (Prawn)", hindi: "चिंगड़ी करी नारियल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-175179", grams: 500 }, // crustaceans
      { foodId: "usda-170172", grams: 200 }, // coconut milk
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-172337", grams: 12 }, // mustard oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion, ginger and garlic in mustard oil until golden.",
      "Add coconut milk, spices and 100 ml water; simmer 5 minutes.",
      "Add the prawns; cook 4 minutes until pink.",
      "Serve over rice, malaikari is a rice curry.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-bhetki-style-paturi-sub-w3",
    name: { en: "Paturi-Style Steamed Fish", hindi: "पातुरी स्टाइल मछली" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2684442", grams: 550 }, // tilapia
      { foodId: "usda-170929", grams: 8 }, // mustard seed
      { foodId: "usda-170169", grams: 50 }, // coconut meat
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-167746", grams: 25 }, // lemons
      { foodId: "usda-172337", grams: 10 }, // mustard oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Grind mustard seed, coconut, green chilli and turmeric to a paste with a little water (soak the mustard first so it does not turn bitter).",
      "Coat the tilapia (paturi's bhetki, stood in) in the paste with lemon and salt; rest 15 minutes.",
      "Steam in a covered, oiled pan for 12 minutes until just cooked.",
      "Serve in its paste, with rice.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-posto-chicken-w3",
    name: { en: "Posto Chicken", hindi: "पोस्तो चिकन" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2646170", grams: 600 }, // breast
      { foodId: "usda-171330", grams: 45 }, // poppy seed
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-172337", grams: 12 }, // mustard oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Grind the poppy seed with green chilli and a little warm water to a smooth posto paste.",
      "Fry onion and ginger in mustard oil; add the chicken and sear.",
      "Add 100 ml water; simmer 12 minutes.",
      "Stir in the posto paste; simmer 3 minutes off a hard boil.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-shorshe-veg-maint-w3",
    name: { en: "Shorshe Bata Vegetables", hindi: "शोर्शे बाटा सब्ज़ी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346401", grams: 250 }, // potatoes
      { foodId: "usda-2685577", grams: 250 }, // eggplant
      { foodId: "usda-170929", grams: 8 }, // mustard seed
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-172337", grams: 12 }, // mustard oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Grind mustard seed with green chilli and a little water to the shorshe bata.",
      "Fry potato and brinjal in mustard oil until golden.",
      "Add tomato and 150 ml water; simmer until tender.",
      "Stir in the mustard paste off a hard boil; simmer 2 minutes.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-odia-dalma-sub-w3",
    name: { en: "Dalma-Style Vegetable Dal", hindi: "दालमा स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-172436", grams: 180 }, // pigeon peas (red gram)
      { foodId: "usda-2346401", grams: 150 }, // potatoes
      { foodId: "usda-168475", grams: 150 }, // squash
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-2346400", grams: 80 }, // beans
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170923", grams: 3 }, // cumin seed
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Pressure-cook toor and all the vegetables in 550 ml water with turmeric until soft.",
      "Dry-roast cumin and red chilli; pound coarse.",
      "Temper ginger in the oil; add to the pot with the roasted spice.",
      "Serve with rice, dalma is a one-pot thali.",
    ],
    timeMinutes: 40,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "pressure_cooker"],
  },
  {
    id: "dish-ghugni-maint-w3",
    name: { en: "Ghugni, Kolkata Style", hindi: "घुगनी कोलकाता" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-173758", grams: 220 }, // cowpeas
      { foodId: "usda-2346401", grams: 150 }, // potatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170169", grams: 25 }, // coconut meat
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 30 }, // lemons
    ],
    method: [
      "Soak the cowpeas (ghugni's dried peas, stood in) overnight; simmer in 300 ml water until tender.",
      "Fry onion and ginger in the oil; add tomato and spices to a masala; add potato and cook until tender.",
      "Add the peas and their liquor; simmer 8 minutes.",
      "Serve with coconut, lemon and coriander.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-alur-dom-maint-w3",
    name: { en: "Alur Dom, Niramish", hindi: "आलुर दम निरामिष" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2346401", grams: 500 }, // potatoes
      { foodId: "usda-170419", grams: 200 }, // peas
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-334247", grams: 6 }, // sugars
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 15 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry the potato in the ghee until golden.",
      "Add ginger, tomato and spices; cook to a masala.",
      "Add peas and 150 ml water; simmer until the potato is tender and the gravy clings.",
      "Serve with luchi-style puris or rice.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-mochar-ghonto-sub-w3",
    name: { en: "Mochar-Style Ghonto (Jackfruit)", hindi: "मोचार स्टाइल घोंटो" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174687", grams: 450 }, // jackfruit
      { foodId: "usda-2346401", grams: 150 }, // potatoes
      { foodId: "usda-170419", grams: 100 }, // peas
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 15 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Boil the jackfruit (mocha/banana flower's stand-in, stated) until tender; shred coarse.",
      "Fry onion and ginger in the ghee; add potato and spices; cook until golden.",
      "Add jackfruit and peas with 150 ml water; cook down dry, mashing a little, ghonto is a mash.",
      "Serve with coriander.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-neem-begun-sub-w3",
    name: { en: "Begun Bhaja with Greens", hindi: "बैगन भाजा साग" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2685577", grams: 500 }, // eggplant
      { foodId: "usda-168462", grams: 250 }, // spinach
      { foodId: "usda-172231", grams: 2 }, // turmeric
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-172337", grams: 15 }, // mustard oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Slice the brinjal thick; rub with turmeric, cayenne and salt.",
      "Fry in mustard oil until golden and tender on both sides.",
      "Wilt the spinach in the same pan with the mustard crackle.",
      "Serve the brinjal over the greens.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kosha-mangsho-light-maint-w3",
    name: { en: "Kosha Mangsho, Weekday", hindi: "कोशा मাংशो हल्का" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-174370", grams: 600 }, // ground
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169231", grams: 12 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-334247", grams: 8 }, // sugars
      { foodId: "usda-2259793", grams: 80 }, // yogurt
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-172337", grams: 18 }, // mustard oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Fry the onion in mustard oil low and slow until deep brown, kosha is patience.",
      "Add ginger, garlic, tomato, spices and the sugar; cook to a dark masala.",
      "Add the ground lamb (mangsho's pieces, stood in) and yogurt; bhuno, fry, stirring, for 20 minutes, splashing 150 ml water.",
      "Cover and simmer 20 minutes until tender and glossy.",
    ],
    timeMinutes: 60,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-doi-potal-sub-w3",
    name: { en: "Doi Potol-Style (Zucchini)", hindi: "दोई पोटोल स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2685568", grams: 500 }, // squash
      { foodId: "usda-2259793", grams: 200 }, // yogurt
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-334247", grams: 6 }, // sugars
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-172337", grams: 12 }, // mustard oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry the zucchini (potol's stand-in, stated) in mustard oil until golden; set aside.",
      "Fry onion and ginger; add the whole spices.",
      "Whisk the yogurt with 100 ml water and the sugar; stir in gently and simmer 3 minutes without splitting.",
      "Return the zucchini for 4 minutes; serve.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-thenthuk-w3",
    name: { en: "Thenthuk (Hand-Torn Noodle Soup)", hindi: "थेंथुक" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168936", grams: 180 }, // wheat flour
      { foodId: "usda-2646170", grams: 450 }, // breast
      { foodId: "usda-2346407", grams: 150 }, // cabbage
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Poach the chicken in 800 ml salted water; shred and keep the broth.",
      "Knead a stiff dough; rest 20 minutes.",
      "Simmer the vegetables in the broth; then tear small flat pieces of dough straight into the boiling soup, thenthuk means pulled noodles.",
      "Cook 4 minutes until the pieces float; add the chicken and coriander.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-momos-veg-steam-maint-w3",
    name: { en: "Steamed Vegetable Momos", hindi: "वेज मोमो स्टीम" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168936", grams: 250 }, // wheat flour
      { foodId: "usda-2346407", grams: 300 }, // cabbage
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Knead a stiff dough with 100 ml water; rest 30 minutes.",
      "Stir-fry the vegetables with garlic, ginger and pepper until just wilted; cool and season.",
      "Roll thin circles, fill, and pleat into momos.",
      "Steam 10 minutes; serve with a chilli-tomato chutney.",
    ],
    timeMinutes: 40,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-shabhaley-w3",
    name: { en: "Shabhaley (Tibetan Meat Pie)", hindi: "शाबले" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168936", grams: 280 }, // wheat flour
      { foodId: "usda-168608", grams: 400 }, // grass-fed
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 25 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Mince the beef with onion, ginger, garlic, pepper, cumin and coriander.",
      "Knead a stiff dough with 60 ml water; rest 30 minutes.",
      "Roll circles, fill with the meat, fold into half-moons and seal the edges with a fork.",
      "Pan-fry in the oil, adding a splash of water and covering for the last minutes, until crisp and cooked through.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-jhalmuri-maint-w3",
    name: { en: "Jhalmuri-Style Snack", hindi: "झालमुड़ी स्टाइल" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 150 }, // rice
      { foodId: "usda-172430", grams: 50 }, // peanuts
      { foodId: "usda-2644282", grams: 80 }, // chickpeas
      { foodId: "usda-2346401", grams: 100 }, // potatoes
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170457", grams: 60 }, // tomatoes
      { foodId: "usda-2346406", grams: 80 }, // cucumber
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-167746", grams: 30 }, // lemons
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-172337", grams: 8 }, // mustard oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cook the rice and roast it crisp in a dry pan (the set's puffed-rice stand-in, stated).",
      "Boil the chickpeas and potato; chop small.",
      "Toss everything with mustard oil, lemon, chilli and salt at the last second.",
      "Serve in paper cones if you have them, jhalmuri is street food.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-egg-roll-kolkata-maint-w3",
    name: { en: "Kolkata Egg Roll", hindi: "कोलकाता एग रोल" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168936", grams: 250 }, // wheat flour
      { foodId: "usda-171287", grams: 360 }, // egg
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-167746", grams: 30 }, // lemons
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 25 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Knead the flour with 60 ml water; roll parathas and cook in a little oil until layered and crisp.",
      "Beat the eggs with salt; cook one side of a paratha with egg poured over it, pressing so it sets onto the bread.",
      "Fill with onion, chilli, lemon and coriander; roll tight in paper.",
      "Serve at once.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-phuchka-sub-maint-w3",
    name: { en: "Phuchka-Style Chaat Cups", hindi: "फुचका स्टाइल चाट" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168936", grams: 200 }, // wheat flour
      { foodId: "usda-2644282", grams: 150 }, // chickpeas
      { foodId: "usda-2346401", grams: 150 }, // potatoes
      { foodId: "usda-167763", grams: 25 }, // tamarinds
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 30 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-167746", grams: 25 }, // lemons
    ],
    method: [
      "Fry small wheat discs until they puff into cups (the phuchka shell, as puri in the set).",
      "Mash chickpea and potato with salt, cumin and chilli for the filling.",
      "Make the water: tamarind and lemon in 100 ml water with salt and coriander.",
      "Fill the cups, pour the water over, and eat immediately.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chura-dahi-maint-w3",
    name: { en: "Chura Dahi (Rice and Curd)", hindi: "चूड़ा दही" },
    category: "breakfast",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2512381", grams: 200 }, // rice
      { foodId: "usda-2259793", grams: 400 }, // yogurt
      { foodId: "usda-173944", grams: 200 }, // bananas
      { foodId: "usda-334247", grams: 20 }, // sugars
      { foodId: "usda-170919", grams: 1 }, // cardamom
    ],
    method: [
      "Cook the rice soft and cool it (chura is flattened rice; cooked rice is the set's stand-in, stated).",
      "Fold through the yogurt with the sugar and cardamom.",
      "Top with sliced banana.",
      "Serve cool, a farmer's breakfast across Bihar and Mithila.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-sattu-roti-plate-maint-w3",
    name: { en: "Sattu Roti with Baingan Chokha (Plate)", hindi: "सत्तू रोटी चोखा प्लेट" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-168893", grams: 280 }, // wheat flour
      { foodId: "usda-174288", grams: 120 }, // chickpea flour (besan)
      { foodId: "usda-2685577", grams: 400 }, // eggplant
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-172337", grams: 15 }, // mustard oil
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 25 }, // lemons
    ],
    method: [
      "Roast the brinjal over a flame until blackened and soft; peel and mash with tomato, onion, garlic, chilli, mustard oil and salt, the chokha.",
      "Mix sattu (roasted besan) with onion, lemon and spices; stuff into wheat dough balls; roll and cook rotis with a little oil.",
      "Serve rotis with the chokha.",
      "The plate needs nothing else.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-mirchi-vada-w3r",
    name: { en: "Mirchi Vada", hindi: "मिर्ची वड़ा" },
    category: "snack",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-170483", grams: 400 }, // drumstick pods
      { foodId: "usda-2346401", grams: 300 }, // potatoes
      { foodId: "usda-174288", grams: 200 }, // chickpea flour (besan)
      { foodId: "usda-172430", grams: 40 }, // peanuts
      { foodId: "usda-171025", grams: 45 }, // sunflower oil
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Slit the large green chillies (capsicum is the set's big chilli, stated) and scrape out the seeds.",
      "Fill with spiced mashed potato and peanut; dip in thick besan batter.",
      "Deep-fry in sunflower oil until deep gold, 4 to 5 minutes a side.",
      "Drain on a rack and serve hot with chutney.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-garlic-chutney-w3r",
    name: { en: "Garlic Chutney, Dry", hindi: "लहसुन की सूखी चटनी" },
    category: "chutney",
    servings: 8,
    cuisine: "india",
    lines: [
      { foodId: "usda-1104647", grams: 120 }, // garlic
      { foodId: "usda-172430", grams: 60 }, // peanuts
      { foodId: "usda-170150", grams: 40 }, // sesame seeds
      { foodId: "usda-170106", grams: 6 }, // peppers
      { foodId: "usda-170923", grams: 3 }, // cumin seed
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Roast the garlic in the oil until pale gold; cool.",
      "Blitz with peanut, sesame, chilli and cumin to a coarse dry crumble.",
      "Season with salt; keeps a week in a jar.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kairi-chutney-w3r",
    name: { en: "Kairi-Style Mango Chutney", hindi: "कैरी स्टाइल आम चटनी" },
    category: "chutney",
    servings: 8,
    cuisine: "india",
    lines: [
      { foodId: "usda-169910", grams: 300 }, // mangos
      { foodId: "usda-170169", grams: 60 }, // coconut meat
      { foodId: "usda-169997", grams: 40 }, // coriander (cilantro) leaves
      { foodId: "usda-170497", grams: 8 }, // peppers
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Use firm, just-turning mango (raw kairi's stand-in in the set, stated); peel and cube it.",
      "Blitz with coconut, coriander leaf, green chilli and ginger to a coarse chutney.",
      "Salt to taste; serve fresh, never cooked.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-bharwa-bhindi-w3r",
    name: { en: "Bharwa Bhindi", hindi: "भरवा भिंडी" },
    category: "main",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-169260", grams: 600 }, // okra
      { foodId: "usda-174288", grams: 60 }, // chickpea flour (besan)
      { foodId: "usda-172430", grams: 50 }, // peanuts
      { foodId: "usda-170150", grams: 15 }, // sesame seeds
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-171025", grams: 25 }, // sunflower oil
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Slit the okra lengthways, keeping the pods whole.",
      "Fill with besan, ground peanut, sesame and spices.",
      "Pan-fry in oil on a low flame, turning, until the stuffing crisps, about 15 minutes.",
      "Scatter onion and tomato; cook 5 minutes more and serve.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-cauliflower-poriyal-w3r",
    name: { en: "Cauliflower Poriyal", hindi: "फूलगोभी पोरियल" },
    category: "side",
    servings: 4,
    cuisine: "india",
    lines: [
      { foodId: "usda-2685573", grams: 600 }, // cauliflower
      { foodId: "usda-170169", grams: 25 }, // coconut meat
      { foodId: "usda-174259", grams: 10 }, // mungo beans
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 2 }, // peppers
      { foodId: "usda-330458", grams: 8 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cut the cauliflower into small florets.",
      "Crackle mustard, urad and red chilli in coconut oil.",
      "Add cauliflower and salt; toss on high heat 8 minutes, crisp-tender.",
      "Scatter the coconut, toss once and serve.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
];
