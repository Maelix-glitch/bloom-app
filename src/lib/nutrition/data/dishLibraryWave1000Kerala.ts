/**
 * Dish wave 3 — Kerala (2026-12-02, owner order: 1,000 REAL dishes,
 * dedicated to the four goals). 110 new Kerala dishes beyond the
 * 130 of wave I-1: thorans, mezhukkupuratti, pachadi and kichadi,
 * ishtews, Malabar biryanis and thattukada plates — composed from
 * the verified 1,418-food set, nutrients computed by
 * dishNutrients, never hand-written.
 *
 * DEDICATION: each dish was chosen because it does a goal's job per
 * the dedicated-foods research — 250 primary dedications per goal
 * across the whole wave, each verified against the dish's computed
 * profile. Per-dish rationales: docs/dish-wave-1000-notes.md.
 * Stand-ins are stated in the dish's own method where one is used.
 */

import type { Dish } from "../dishes";

export const WAVE1000_KERALA_DISHES: readonly Dish[] = [
  {
    id: "dish-cabbage-thoran-kl-w3",
    name: { en: "Cabbage Thoran", hindi: "कैबेज थोरन" },
    category: "side",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2346407", grams: 550 }, // cabbage
      { foodId: "usda-170169", grams: 35 }, // coconut meat
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-330458", grams: 8 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Shred the cabbage very fine, thoran vegetables are always fine-cut.",
      "Crackle mustard and cumin in coconut oil; add onion and green chilli.",
      "Add cabbage and turmeric; toss on high heat 5 minutes, it should stay crisp-tender, never wet.",
      "Scatter coconut and toss once more.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-beans-thoran-kl-w3",
    name: { en: "Beans Thoran", hindi: "बीन्स थोरन" },
    category: "side",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2346400", grams: 550 }, // beans
      { foodId: "usda-170169", grams: 35 }, // coconut meat
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-330458", grams: 8 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Chop the beans into small rounds.",
      "Crackle mustard and cumin in coconut oil; add onion and chilli.",
      "Add beans and turmeric; cover and steam-fry 7 minutes.",
      "Scatter coconut; serve still green.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-idichakka-thoran-kl-w3",
    name: { en: "Idichakka Thoran", hindi: "इडिचक्का थोरन" },
    category: "side",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-174687", grams: 550 }, // jackfruit
      { foodId: "usda-170169", grams: 40 }, // coconut meat
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-330458", grams: 8 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Boil the jackfruit in 200 ml salted water until tender; drain and pound coarse (idichakka means pounded jackfruit).",
      "Crackle mustard and cumin in coconut oil; add onion, garlic and chilli.",
      "Add the jackfruit and turmeric; toss dry for 5 minutes.",
      "Scatter coconut and serve.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-koon-thoran-kl-w3",
    name: { en: "Koon Thoran (Mushroom)", hindi: "कून थोरन" },
    category: "side",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-1750347", grams: 550 }, // mushrooms
      { foodId: "usda-170169", grams: 35 }, // coconut meat
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-330458", grams: 8 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Slice the mushrooms thick.",
      "Crackle mustard in coconut oil; add onion, garlic and chilli; fry until golden.",
      "Add mushrooms and turmeric; cook dry until they give up their water and take colour.",
      "Scatter coconut and pepper; serve.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-cauliflower-thoran-kl-w3",
    name: { en: "Cauliflower Thoran", hindi: "फूलगोभी थोरन" },
    category: "side",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2685573", grams: 550 }, // cauliflower
      { foodId: "usda-170169", grams: 35 }, // coconut meat
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-330458", grams: 8 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Chop the cauliflower into small florets.",
      "Crackle mustard and cumin in coconut oil; add onion and chilli.",
      "Add cauliflower and turmeric; cover and steam-fry 8 minutes.",
      "Scatter coconut and serve.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-achinja-thoran-kl-w3",
    name: { en: "Achinga Payar Thoran", hindi: "अचिंगा पयर थोरन" },
    category: "side",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2346400", grams: 500 }, // beans
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-170169", grams: 35 }, // coconut meat
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-330458", grams: 8 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cut the beans (achinga payar, as green beans in the set) into short pieces; chop the carrot fine.",
      "Crackle mustard and cumin in coconut oil; add onion and chilli.",
      "Add vegetables and turmeric; steam-fry 8 minutes.",
      "Scatter coconut and serve.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-pavakka-mezhukku-kl-w3",
    name: { en: "Pavakka Mezhukkupuratti", hindi: "पावक्का मेझुक्कुपुरट्टी" },
    category: "side",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-168393", grams: 500 }, // balsam-pear (bitter gourd)
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-330458", grams: 12 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Slice the bitter gourd thin; salt and rest 15 minutes; squeeze.",
      "Heat coconut oil; crackle mustard; add onion and chilli.",
      "Add the gourd; fry low and slow, stirring, until crisp at the edges and tender, 15 minutes of patience.",
      "Serve hot.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-vendakka-mezhukku-kl-w3",
    name: { en: "Vendakka Mezhukkupuratti", hindi: "वेंडक्का मेझुक्कुपुरट्टी" },
    category: "side",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-169260", grams: 550 }, // okra
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-330458", grams: 12 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Slice the okra into rounds and dry them well.",
      "Crackle mustard in coconut oil; add onion and chilli.",
      "Add okra; fry uncovered, stirring now and then, until crisp and dry.",
      "Serve at once.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-beans-mezhukku-kl-w3",
    name: { en: "Beans Mezhukkupuratti", hindi: "बीन्स मेझुक्कुपुरट्टी" },
    category: "side",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2346400", grams: 550 }, // beans
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cut the beans into short lengths.",
      "Crackle mustard and red chilli in coconut oil; add onion and garlic; fry golden.",
      "Add beans; stir-fry 8 minutes until tender-crisp.",
      "Serve hot.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kaya-mezhukku-kl-w3",
    name: { en: "Kaya Mezhukkupuratti", hindi: "काया मेझुक्कुपुरट्टी" },
    category: "side",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2710818", grams: 500 }, // plantains
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Peel the underripe plantain (kaya) and cut into cubes; rest in 100 ml water so it does not darken.",
      "Crackle mustard in coconut oil; add onion and chilli.",
      "Drain the plantain; add with turmeric; cover and cook 10 minutes.",
      "Finish with pepper; serve.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-carrot-pachadi-kl-w3",
    name: { en: "Carrot Pachadi", hindi: "कैरट पचड़ी" },
    category: "raita",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2258586", grams: 350 }, // carrots
      { foodId: "usda-2259793", grams: 250 }, // yogurt
      { foodId: "usda-170169", grams: 40 }, // coconut meat
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170497", grams: 3 }, // peppers
      { foodId: "usda-330458", grams: 6 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cook the grated carrot in a little water until just tender; cool.",
      "Grind coconut, mustard and green chilli to a paste.",
      "Fold the paste and carrot into the yogurt; salt.",
      "Crackle a few mustard seeds in coconut oil over the top.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-mathanga-kichadi-kl-w3",
    name: { en: "Mathanga Kichadi", hindi: "मथंगा किचड़ी" },
    category: "raita",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-168475", grams: 400 }, // squash
      { foodId: "usda-2259793", grams: 200 }, // yogurt
      { foodId: "usda-170169", grams: 50 }, // coconut meat
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170497", grams: 3 }, // peppers
      { foodId: "usda-330458", grams: 6 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer the squash in 100 ml water until soft; mash coarse.",
      "Grind coconut, mustard, cumin and green chilli; stir into the squash.",
      "Fold in the yogurt off the boil; warm through.",
      "Crackle mustard in coconut oil over.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-kovakka-kichadi-kl-w3",
    name: { en: "Kovakka-Style Kichadi (Zucchini)", hindi: "कोवक्का किचड़ी" },
    category: "raita",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2685568", grams: 400 }, // squash
      { foodId: "usda-2259793", grams: 250 }, // yogurt
      { foodId: "usda-170169", grams: 40 }, // coconut meat
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170497", grams: 3 }, // peppers
      { foodId: "usda-330458", grams: 6 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cook the zucchini (kovakka) in 50 ml water for 4 minutes; cool.",
      "Grind coconut, mustard and green chilli; fold into the yogurt with the zucchini.",
      "Salt.",
      "Crackle mustard in coconut oil over the top.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-thakkali-pulissery-kl-w3",
    name: { en: "Thakkali Pulissery", hindi: "थक्काली पुलिश्शेरी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-170457", grams: 450 }, // tomatoes
      { foodId: "usda-2259793", grams: 200 }, // yogurt
      { foodId: "usda-170169", grams: 50 }, // coconut meat
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170497", grams: 3 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-171324", grams: 1 }, // fenugreek seed
      { foodId: "usda-330458", grams: 8 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer the tomatoes in 150 ml water until soft.",
      "Grind coconut, cumin and green chilli; stir in and warm through.",
      "Whisk in the yogurt off the boil; never let a pulissery boil after the curd goes in.",
      "Temper mustard and fenugreek in coconut oil over the top.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-vellarikka-pulissery-kl-w3",
    name: { en: "Vellarikka Pulissery", hindi: "वेल्लरिक्का पुलिश्शेरी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2346406", grams: 450 }, // cucumber
      { foodId: "usda-2259793", grams: 200 }, // yogurt
      { foodId: "usda-170169", grams: 50 }, // coconut meat
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170497", grams: 3 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-171324", grams: 1 }, // fenugreek seed
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-330458", grams: 8 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer the cucumber in 150 ml water until just tender.",
      "Grind coconut, cumin and green chilli; stir in.",
      "Whisk in the yogurt off the boil; warm gently.",
      "Temper mustard in coconut oil over.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-capsicum-thoran-kl-w3",
    name: { en: "Capsicum Thoran", hindi: "शिमला मिर्च थोरन" },
    category: "side",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-170483", grams: 550 }, // drumstick pods
      { foodId: "usda-170169", grams: 35 }, // coconut meat
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-330458", grams: 8 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Chop the capsicum fine.",
      "Crackle mustard and cumin in coconut oil; add onion and chilli.",
      "Add capsicum and turmeric; toss on high heat 5 minutes, it should keep its crunch.",
      "Scatter coconut and serve.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-naranga-curry-kl-w3",
    name: { en: "Naranga Curry", hindi: "नारंगा करी" },
    category: "side",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-167746", grams: 250 }, // lemons
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171324", grams: 1 }, // fenugreek seed
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-334247", grams: 8 }, // sugars
    ],
    method: [
      "Cut the lemons into small pieces with their peel (naranga curry uses the whole fruit).",
      "Simmer in 100 ml water with turmeric and salt until the peel softens.",
      "Temper mustard, fenugreek, ginger and green chilli in coconut oil over the top.",
      "Rest, it mellows as it stands.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-pavakka-achar-kl-w3",
    name: { en: "Pavakka Achar (Bitter Gourd Pickle)", hindi: "पावक्का अचार" },
    category: "chutney",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-168393", grams: 350 }, // balsam-pear (bitter gourd)
      { foodId: "usda-170929", grams: 4 }, // mustard seed
      { foodId: "usda-170932", grams: 3 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-330458", grams: 20 }, // coconut oil
      { foodId: "usda-173468", grams: 5 }, // salt
      { foodId: "usda-167746", grams: 30 }, // lemons
    ],
    method: [
      "Slice the bitter gourd; salt and rest 20 minutes; squeeze.",
      "Fry in coconut oil until golden and crisp at the edges.",
      "Add ginger, garlic, mustard powder (ground seed), cayenne and turmeric; fry 1 minute.",
      "Finish with lemon; cool and jar, it keeps a week.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chemmeen-achar-kl-w3",
    name: { en: "Chemmeen Achar (Prawn Pickle)", hindi: "चेम्मीन अचार" },
    category: "chutney",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-175179", grams: 300 }, // crustaceans
      { foodId: "usda-170932", grams: 3 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169231", grams: 12 }, // ginger root
      { foodId: "usda-1104647", grams: 12 }, // garlic
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-330458", grams: 25 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 40 }, // lemons
    ],
    method: [
      "Marinate the prawns in turmeric, cayenne and salt; fry in coconut oil until crisp; set aside.",
      "Fry ginger and garlic in the same oil until golden; add mustard and more cayenne.",
      "Return the prawns with the lemon juice; toss 1 minute.",
      "Cool and jar, keeps a week refrigerated.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-mathanga-erissery-kl-w3",
    name: { en: "Mathanga Erissery", hindi: "मथंगा एरिश्शेरी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-168475", grams: 450 }, // squash
      { foodId: "usda-173758", grams: 120 }, // cowpeas
      { foodId: "usda-170169", grams: 60 }, // coconut meat
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170497", grams: 3 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer squash and cowpeas in 300 ml water until both are soft; mash a third of the squash for body.",
      "Grind half the coconut with cumin and green chilli; stir in.",
      "Temper mustard, red chilli and the remaining coconut (fried golden) in coconut oil over the top.",
      "Serve with rice.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-chena-erissery-kl-w3",
    name: { en: "Chena Erissery (Taro)", hindi: "चेना एरिश्शेरी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-169308", grams: 450 }, // taro
      { foodId: "usda-173758", grams: 120 }, // cowpeas
      { foodId: "usda-170169", grams: 60 }, // coconut meat
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-170497", grams: 3 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer taro and cowpeas in 300 ml water with turmeric until soft.",
      "Grind half the coconut with cumin, pepper and green chilli; stir in.",
      "Temper mustard, red chilli and the rest of the coconut, fried golden, over the top.",
      "Serve with rice.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-cheera-curry-kl-w3",
    name: { en: "Cheera Curry", hindi: "चीरा करी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-168462", grams: 400 }, // spinach
      { foodId: "usda-172436", grams: 90 }, // pigeon peas (red gram)
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-167763", grams: 15 }, // tamarinds
      { foodId: "usda-170169", grams: 50 }, // coconut meat
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170497", grams: 3 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-330458", grams: 8 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer the spinach in 250 ml water until wilted; blend half of it coarse.",
      "Grind coconut, cumin and green chilli; stir in.",
      "Temper mustard, garlic and onion in coconut oil over the top.",
      "Serve with rice.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-parippu-thoran-kl-w3",
    name: { en: "Parippu Thoran", hindi: "परिप्पु थोरन" },
    category: "side",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-172436", grams: 200 }, // pigeon peas (red gram)
      { foodId: "usda-170169", grams: 40 }, // coconut meat
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-330458", grams: 8 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer the toor in 150 ml water until just tender and dry, it must hold its shape.",
      "Crackle mustard and cumin in coconut oil; add onion and chilli.",
      "Add the dal and turmeric; toss dry for 3 minutes.",
      "Scatter coconut and serve.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kadala-thoran-spiced-kl-w3",
    name: { en: "Kadala Thoran, Masala", hindi: "कडाला थोरन मसाला" },
    category: "side",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2644282", grams: 220 }, // chickpeas
      { foodId: "usda-170169", grams: 40 }, // coconut meat
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Soak the chickpeas overnight; simmer in 250 ml water until tender; drain dry.",
      "Crackle mustard and cumin in coconut oil; fry onion and ginger golden.",
      "Add chickpeas and spices; toss dry for 4 minutes.",
      "Scatter coconut; serve warm.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-meen-pollichathu-kl-w3",
    name: { en: "Meen Pollichathu", hindi: "मीन पोल्लिचत्तु" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2684442", grams: 600 }, // tilapia
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-167746", grams: 30 }, // lemons
      { foodId: "usda-330458", grams: 12 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Make the masala: fry onion, ginger and garlic in coconut oil; add tomato and spices; cook to a thick, dark paste.",
      "Coat the tilapia (pollichathu's karimeen/seer, stood in) in the masala with lemon; rest 20 minutes.",
      "Wrap in foil or banana leaf if you have it (stated: a covered pan does the work) and roast on a tawa, 8 minutes a side.",
      "Serve in the parcel.",
    ],
    timeMinutes: 35,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-njandu-curry-kl-w3",
    name: { en: "Njandu Curry (Crab)", hindi: "ञंडु करी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-171968", grams: 600 }, // crustaceans
      { foodId: "usda-170172", grams: 150 }, // coconut milk
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170931", grams: 3 }, // pepper
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Crack the crab (njandu) and simmer in 250 ml water for 8 minutes; keep the liquor.",
      "Fry onion, ginger and garlic in coconut oil; add tomato and spices to a masala.",
      "Add the crab liquor and coconut milk; simmer 5 minutes.",
      "Add the crab; cook 4 minutes; serve with coriander.",
    ],
    timeMinutes: 35,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-mathi-mulakittathu-kl-w3",
    name: { en: "Mathi Mulakittathu, Light", hindi: "मथी मुलकिट्टत्तु" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-175139", grams: 550 }, // sardine
      { foodId: "usda-167763", grams: 20 }, // tamarinds
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 3 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-171324", grams: 1 }, // fenugreek seed
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Crackle mustard and fenugreek in coconut oil; fry onion, ginger and garlic.",
      "Add tamarind juice, cayenne and 200 ml water; simmer 8 minutes to a fiery liquor.",
      "Add the sardines (mathi); poach 5 minutes.",
      "Serve over rice, mulakittathu means 'chilli added', and it shows.",
    ],
    timeMinutes: 25,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-ayala-curry-kl-w3",
    name: { en: "Ayala Curry, Tomato", hindi: "अयाला करी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-175119", grams: 600 }, // mackerel
      { foodId: "usda-170457", grams: 250 }, // tomatoes
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion, ginger and garlic in coconut oil; add tomato and spices to a masala.",
      "Add 200 ml water; simmer to a gravy.",
      "Add the mackerel; poach 7 minutes.",
      "Serve with coriander over rice.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chemmeen-manga-kl-w3",
    name: { en: "Chemmeen Manga Curry", hindi: "चेम्मीन मांगा करी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-175179", grams: 500 }, // crustaceans
      { foodId: "usda-169910", grams: 200 }, // mangos
      { foodId: "usda-170172", grams: 200 }, // coconut milk
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Crackle mustard in coconut oil; fry onion, ginger and garlic.",
      "Add coconut milk and 200 ml water; simmer 5 minutes.",
      "Add mango pieces (ripe, in the set, the curry's raw mango is sourer, stated) and the prawns; cook 4 minutes.",
      "Serve over rice.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-meen-thengapal-kl-w3",
    name: { en: "Meen Thengapal Curry", hindi: "मीन थेंगापाल करी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2684442", grams: 600 }, // tilapia
      { foodId: "usda-170172", grams: 300 }, // coconut milk
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Crackle mustard in coconut oil; fry onion, ginger and garlic; add tomato and spices to a masala.",
      "Pour in coconut milk and 100 ml water; simmer 5 minutes.",
      "Add the tilapia; poach 6 minutes.",
      "Serve with coriander over rice.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kozhi-mulakittathu-kl-w3",
    name: { en: "Kozhi Mulakittathu", hindi: "कोझी मुलकिट्टत्तु" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2646170", grams: 650 }, // breast
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170932", grams: 3 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 12 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion, ginger and garlic in coconut oil until golden.",
      "Add tomato, cayenne and turmeric; cook to a masala.",
      "Add the chicken and 200 ml water; simmer 20 minutes to a fiery, thin curry.",
      "Serve with coriander.",
    ],
    timeMinutes: 40,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-erachi-curry-kl-w3",
    name: { en: "Erachi Curry, Kerala", hindi: "एराची करी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-168608", grams: 650 }, // grass-fed
      { foodId: "usda-170169", grams: 40 }, // coconut meat
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-169231", grams: 12 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 15 }, // coconut oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Fry onion, ginger and garlic in coconut oil until golden; add tomato and spices to a masala.",
      "Add the beef (erachi) and sear well.",
      "Add the coconut and 250 ml water; simmer 45 minutes until tender.",
      "Serve with coriander, with pathiri or rice.",
    ],
    timeMinutes: 60,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-pork-ularthiyathu-kl-w3",
    name: { en: "Pork Ularthiyathu", hindi: "पोर्क उलर्तियत्तु" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2646168", grams: 650 }, // loin
      { foodId: "usda-170169", grams: 50 }, // coconut meat
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170931", grams: 3 }, // pepper
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 15 }, // coconut oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Simmer the pork loin pieces in 150 ml water with turmeric until tender; keep the liquor.",
      "Fry onion, ginger and garlic in coconut oil until dark golden.",
      "Add the pork, spices and coconut; fry, splashing the liquor, until completely dry and dark.",
      "Serve with coriander.",
    ],
    timeMinutes: 50,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-potato-ishtu-kl-w3",
    name: { en: "Potato Ishtu", hindi: "उरुलकिझंगु इष्टु" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2346401", grams: 550 }, // potatoes
      { foodId: "usda-170172", grams: 300 }, // coconut milk
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the potato in 150 ml water with ginger, green chilli and whole spices until tender.",
      "Add the coconut milk; warm through without boiling.",
      "Temper a little coconut oil over the top.",
      "Serve with appam or idiyappam.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chicken-thengapal-kl-w3",
    name: { en: "Chicken Thengapal Curry", hindi: "चिकन थेंगापाल करी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2646170", grams: 600 }, // breast
      { foodId: "usda-170172", grams: 300 }, // coconut milk
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion, ginger and garlic in coconut oil; add spices and the chicken; sear.",
      "Add potato and 100 ml water; simmer 12 minutes.",
      "Pour in the coconut milk; simmer 6 minutes without boiling hard.",
      "Serve with coriander.",
    ],
    timeMinutes: 40,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-mutta-thengapal-kl-w3",
    name: { en: "Mutta Thengapal Curry", hindi: "मुट्टा थेंगापाल करी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-171287", grams: 480 }, // egg
      { foodId: "usda-170172", grams: 300 }, // coconut milk
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Boil the eggs hard; peel and halve.",
      "Fry onion, ginger and garlic in coconut oil; add tomato and spices.",
      "Pour in coconut milk and 100 ml water; simmer 4 minutes.",
      "Add the eggs for 2 minutes; serve.",
    ],
    timeMinutes: 25,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-parippu-payasam-kl-w3",
    name: { en: "Parippu Payasam", hindi: "परिप्पु पायसम" },
    category: "dessert",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-174256", grams: 180 }, // mung beans
      { foodId: "usda-170172", grams: 400 }, // coconut milk
      { foodId: "usda-169640", grams: 110 }, // honey
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-2515374", grams: 25 }, // cashew nuts
      { foodId: "usda-171314", grams: 15 }, // butter
    ],
    method: [
      "Cook the moong in 400 ml water until completely soft; mash lightly.",
      "Add the coconut milk and honey; simmer 8 minutes (jaggery is the original sweetener, stated).",
      "Fry the cashews in ghee; pour over with the cardamom.",
      "Serve warm.",
    ],
    timeMinutes: 40,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kadala-payasam-kl-w3",
    name: { en: "Kadala Payasam", hindi: "कडाला पायसम" },
    category: "dessert",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2644282", grams: 200 }, // chickpeas
      { foodId: "usda-170172", grams: 400 }, // coconut milk
      { foodId: "usda-169640", grams: 110 }, // honey
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-2515374", grams: 25 }, // cashew nuts
      { foodId: "usda-171314", grams: 15 }, // butter
    ],
    method: [
      "Soak the chickpeas overnight; cook in 400 ml water until completely soft; blend half of them smooth.",
      "Add coconut milk and honey (jaggery in the original, stated); simmer 8 minutes.",
      "Fry cashews in ghee over the top with cardamom.",
      "Serve warm.",
    ],
    timeMinutes: 45,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-chakka-payasam-kl-w3",
    name: { en: "Chakka Payasam", hindi: "चक्का पायसम" },
    category: "dessert",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-174687", grams: 450 }, // jackfruit
      { foodId: "usda-170172", grams: 400 }, // coconut milk
      { foodId: "usda-169640", grams: 90 }, // honey
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-2515374", grams: 25 }, // cashew nuts
      { foodId: "usda-171314", grams: 15 }, // butter
    ],
    method: [
      "Cook the jackfruit in 200 ml water until soft; blend smooth.",
      "Add coconut milk and honey (jaggery in the original, stated); simmer 8 minutes.",
      "Fry cashews in ghee over the top.",
      "Serve warm.",
    ],
    timeMinutes: 35,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-pazham-payasam-kl-w3",
    name: { en: "Pazham Payasam", hindi: "पझम पायसम" },
    category: "dessert",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-173944", grams: 450 }, // bananas
      { foodId: "usda-170172", grams: 400 }, // coconut milk
      { foodId: "usda-169640", grams: 60 }, // honey
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-2515374", grams: 25 }, // cashew nuts
      { foodId: "usda-171314", grams: 15 }, // butter
    ],
    method: [
      "Mash half the bananas; slice the rest.",
      "Simmer the mash in the coconut milk with 150 ml water for 8 minutes.",
      "Add banana slices and honey; warm through.",
      "Fry cashews in ghee over the top with cardamom.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-gothambu-payasam-kl-w3",
    name: { en: "Gothambu Payasam", hindi: "गोथंबु पायसम" },
    category: "dessert",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-170688", grams: 150 }, // bulgur
      { foodId: "usda-170172", grams: 400 }, // coconut milk
      { foodId: "usda-322892", grams: 200 }, // milk
      { foodId: "usda-169640", grams: 100 }, // honey
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-2515374", grams: 25 }, // cashew nuts
      { foodId: "usda-171314", grams: 15 }, // butter
    ],
    method: [
      "Soak the bulgur (gothambu nurukku) for 1 hour; cook in 450 ml water until tender.",
      "Add milk and coconut milk; simmer 10 minutes.",
      "Sweeten with honey (jaggery in the original, stated); add cardamom.",
      "Fry cashews in ghee over the top.",
    ],
    timeMinutes: 45,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-ari-payasam-kl-w3",
    name: { en: "Ari Payasam", hindi: "अरि पायसम" },
    category: "dessert",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2512380", grams: 120 }, // rice
      { foodId: "usda-322892", grams: 600 }, // milk
      { foodId: "usda-170172", grams: 250 }, // coconut milk
      { foodId: "usda-169640", grams: 100 }, // honey
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-2515374", grams: 25 }, // cashew nuts
      { foodId: "usda-171314", grams: 15 }, // butter
    ],
    method: [
      "Cook the brown rice in 400 ml water until soft.",
      "Add the milk; simmer, stirring, until it reduces and turns ivory-pink, 25 minutes.",
      "Add coconut milk and honey; simmer 5 minutes.",
      "Fry cashews in ghee over the top.",
    ],
    timeMinutes: 45,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-elaneer-payasam-kl-w3",
    name: { en: "Elaneer-Style Payasam", hindi: "इलनीर पायसम" },
    category: "dessert",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-170172", grams: 500 }, // coconut milk
      { foodId: "usda-170169", grams: 120 }, // coconut meat
      { foodId: "usda-322892", grams: 200 }, // milk
      { foodId: "usda-169640", grams: 70 }, // honey
      { foodId: "usda-170919", grams: 1 }, // cardamom
    ],
    method: [
      "Chop the coconut meat (elaneer/tender coconut's stand-in in the set, stated) into small pieces.",
      "Warm the coconut milk and milk with the honey, never boil.",
      "Add cardamom and the coconut pieces.",
      "Chill well and serve cold.",
    ],
    timeMinutes: 20,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "fridge"],
  },
  {
    id: "dish-semiya-payasam-kl-w3",
    name: { en: "Semiya-Style Payasam", hindi: "सेमिया पायसम" },
    category: "dessert",
    servings: 3,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2003588", grams: 130 }, // flour
      { foodId: "usda-322892", grams: 550 }, // milk
      { foodId: "usda-169640", grams: 110 }, // honey
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-2515374", grams: 25 }, // cashew nuts
      { foodId: "usda-171314", grams: 15 }, // butter
    ],
    method: [
      "Roast the semolina (semiya's stand-in in the set, stated) in the ghee until golden.",
      "Add the milk and 200 ml water; simmer, stirring, until it thickens to a pourable payasam.",
      "Sweeten with honey; add cardamom.",
      "Fry cashews in the remaining ghee over the top.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kaya-upperi-kl-w3",
    name: { en: "Kaya Upperi (Banana Chips)", hindi: "काया उप्पेरी" },
    category: "snack",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2710818", grams: 500 }, // plantains
      { foodId: "usda-330458", grams: 60 }, // coconut oil
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Peel the underripe plantain (kaya) and slice into thin rounds in 30 ml turmeric water.",
      "Drain and dry the slices.",
      "Fry in coconut oil in batches until crisp and golden.",
      "Salt while hot; cool, they crisp as they cool.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chakka-upperi-kl-w3",
    name: { en: "Chakka Upperi (Jackfruit Chips)", hindi: "चक्का उप्पेरी" },
    category: "snack",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-174687", grams: 500 }, // jackfruit
      { foodId: "usda-330458", grams: 60 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cut the jackfruit bulbs into thin strips; remove the seeds.",
      "Fry in coconut oil in batches until crisp and golden.",
      "Salt while hot.",
      "Cool and store, if they last the day.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-parippu-vada-kl-w3",
    name: { en: "Parippu Vada", hindi: "परिप्पु वडा" },
    category: "snack",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2644282", grams: 250 }, // chickpeas
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 50 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the chickpeas for 3 hours; drain and grind coarse with almost no water (30 ml at most), parippu vada batter is crumbly.",
      "Mix in onion, chilli, ginger and coriander; salt.",
      "Shape flat vadas and fry in coconut oil until deep golden and crisp.",
      "Serve hot with tea.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-pazham-pori-kl-w3",
    name: { en: "Pazham Pori", hindi: "पझम पोरी" },
    category: "snack",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-173944", grams: 450 }, // bananas
      { foodId: "usda-168936", grams: 150 }, // wheat flour
      { foodId: "usda-2512381", grams: 50 }, // rice
      { foodId: "usda-334247", grams: 30 }, // sugars
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-330458", grams: 50 }, // coconut oil
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Whisk flour, rice flour (as ground rice in the set), sugar, turmeric and cardamom with 80 ml water to a thick batter.",
      "Slice the bananas lengthwise; dip in the batter.",
      "Fry in coconut oil until puffed and golden.",
      "Serve hot, pazham pori waits for no one.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-sughiyan-kl-w3",
    name: { en: "Sughiyan", hindi: "सुघियान" },
    category: "snack",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-174256", grams: 200 }, // mung beans
      { foodId: "usda-170169", grams: 80 }, // coconut meat
      { foodId: "usda-169640", grams: 70 }, // honey
      { foodId: "usda-168936", grams: 120 }, // wheat flour
      { foodId: "usda-2512381", grams: 40 }, // rice
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-330458", grams: 50 }, // coconut oil
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Cook the moong dry and soft; mash with coconut, honey and cardamom; roll into balls and chill.",
      "Make a thick batter of the flours and 60 ml water with turmeric.",
      "Dip the balls and fry in coconut oil until golden.",
      "Serve warm.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "fridge"],
  },
  {
    id: "dish-unniyappam-kl-w3",
    name: { en: "Unniyappam", hindi: "उन्नियप्पम" },
    category: "snack",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2512381", grams: 200 }, // rice
      { foodId: "usda-173944", grams: 200 }, // bananas
      { foodId: "usda-169640", grams: 90 }, // honey
      { foodId: "usda-170169", grams: 40 }, // coconut meat
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-171314", grams: 30 }, // butter
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Grind the soaked rice with banana, honey and 100 ml water to a thick batter; rest 2 hours.",
      "Stir in coconut pieces and cardamom.",
      "Fry spoonfuls in a ghee'd unniyappam pan (or small cups in a pan) until deep brown and crisp at the edges.",
      "Serve warm.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-ela-ada-kl-w3",
    name: { en: "Ela Ada", hindi: "एला अडा" },
    category: "snack",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2512381", grams: 200 }, // rice
      { foodId: "usda-170169", grams: 120 }, // coconut meat
      { foodId: "usda-169640", grams: 80 }, // honey
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Make a soft dough of ground rice (rice flour from the set's rice, ground and kneaded with 100 ml hot water, stated) and salt.",
      "Mix coconut, honey and cardamom for the filling.",
      "Spread the dough thin on parchment (the ela/banana leaf, stated), fill, fold and seal.",
      "Steam 15 minutes; serve warm.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-achappam-kl-w3",
    name: { en: "Achappam (Rose Cookies)", hindi: "अच्चप्पम" },
    category: "snack",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2512381", grams: 200 }, // rice
      { foodId: "usda-170172", grams: 150 }, // coconut milk
      { foodId: "usda-171287", grams: 60 }, // egg
      { foodId: "usda-334247", grams: 60 }, // sugars
      { foodId: "usda-170150", grams: 8 }, // sesame seeds
      { foodId: "usda-330458", grams: 60 }, // coconut oil
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Whisk ground rice (flour), coconut milk, egg, sugar and sesame with 80 ml water to a thin batter.",
      "Heat a rosette mould (or a small ladle) in the coconut oil; dip in batter, then in the oil, and fry until the rosette releases and crisps.",
      "Drain and cool, they shatter-crisp.",
      "Store airtight.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-elaneer-shake-kl-w3",
    name: { en: "Elaneer-Style Shake", hindi: "इलनीर शेक" },
    category: "drink",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-170172", grams: 400 }, // coconut milk
      { foodId: "usda-173944", grams: 200 }, // bananas
      { foodId: "usda-170169", grams: 60 }, // coconut meat
      { foodId: "usda-169640", grams: 40 }, // honey
      { foodId: "usda-170919", grams: 1 }, // cardamom
    ],
    method: [
      "Put everything in a blender with 100 ml cold water.",
      "Blend until completely smooth and frothy.",
      "Serve at once, very cold.",
    ],
    timeMinutes: 8,
    budgetTier: 3,
    enriched: false,
    equipment: ["mixer_grinder"],
    noCook: true,
  },
  {
    id: "dish-mathanga-thoran-kl-w3",
    name: { en: "Mathanga Thoran", hindi: "मथंगा थोरन" },
    category: "side",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-168475", grams: 550 }, // squash
      { foodId: "usda-170169", grams: 35 }, // coconut meat
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-330458", grams: 8 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Chop the squash (mathanga) into small cubes.",
      "Crackle mustard and cumin in coconut oil; add onion and chilli.",
      "Add squash, turmeric and 50 ml water; cover and cook 10 minutes until tender.",
      "Scatter coconut and toss.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kadala-ishtu-kl-w3",
    name: { en: "Kadala Ishtu", hindi: "कडाला इष्टु" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2644282", grams: 240 }, // chickpeas
      { foodId: "usda-170172", grams: 300 }, // coconut milk
      { foodId: "usda-2346401", grams: 150 }, // potatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the chickpeas overnight; simmer in 250 ml water until tender.",
      "Add potato, onion, ginger and whole spices; cook 10 minutes.",
      "Pour in the coconut milk; warm through without boiling.",
      "Serve with appam.",
    ],
    timeMinutes: 35,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-meen-ishtu-kl-w3",
    name: { en: "Meen Ishtu", hindi: "मीन इष्टु" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2684442", grams: 600 }, // tilapia
      { foodId: "usda-170172", grams: 300 }, // coconut milk
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer potato and onion in 100 ml water with ginger, chilli and whole spices until tender.",
      "Add the coconut milk; warm through.",
      "Add the tilapia (meen); poach 6 minutes.",
      "Serve with coriander and appam.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-mutta-kuruma-kl-w3",
    name: { en: "Mutta Kuruma", hindi: "मुट्टा कुरुमा" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-171287", grams: 480 }, // egg
      { foodId: "usda-170172", grams: 250 }, // coconut milk
      { foodId: "usda-2515374", grams: 30 }, // cashew nuts
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170457", grams: 80 }, // tomatoes
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Boil the eggs hard; peel and halve. Blend the cashews with a little of the coconut milk.",
      "Fry onion, ginger and garlic in coconut oil; add tomato and spices.",
      "Add coconut milk, the cashew blend and 150 ml water; simmer 5 minutes.",
      "Add the eggs for 2 minutes; serve.",
    ],
    timeMinutes: 35,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-thattukada-kozhi-kl-w3",
    name: { en: "Thattukada Kozhi Curry", hindi: "थट्टुकड़ा कोझी करी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2646170", grams: 650 }, // breast
      { foodId: "usda-790646", grams: 220 }, // onions
      { foodId: "usda-170483", grams: 100 }, // drumstick pods
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169231", grams: 12 }, // ginger root
      { foodId: "usda-1104647", grams: 12 }, // garlic
      { foodId: "usda-170931", grams: 3 }, // pepper
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 15 }, // coconut oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Fry the onion in coconut oil until dark and sweet, the thattukada secret is the onion.",
      "Add ginger, garlic and capsicum; fry 2 minutes.",
      "Add tomato and spices to a masala; add the chicken and sear.",
      "Add 200 ml water; simmer 20 minutes; finish with pepper and coriander.",
    ],
    timeMinutes: 40,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-malabar-mutton-biryani-kl-w3",
    name: { en: "Malabar Mutton Biryani", hindi: "मालाबार मटन बिरयानी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2512381", grams: 320 }, // rice
      { foodId: "usda-174370", grams: 550 }, // ground
      { foodId: "usda-790646", grams: 250 }, // onions
      { foodId: "usda-2259793", grams: 100 }, // yogurt
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169231", grams: 12 }, // ginger root
      { foodId: "usda-1104647", grams: 12 }, // garlic
      { foodId: "usda-170497", grams: 8 }, // peppers
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-2515374", grams: 30 }, // cashew nuts
      { foodId: "usda-169997", grams: 10 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 35 }, // butter
      { foodId: "usda-173468", grams: 6 }, // salt
    ],
    method: [
      "Fry the onions in ghee until crisp and deep gold; set half aside.",
      "Cook the lamb (mutton pieces, stood in by ground lamb) with yogurt, tomato, ginger, garlic and spices in 200 ml water until tender.",
      "Parboil the rice in 300 ml water; layer over the masala with fried onion and cashews.",
      "Cover tight (dum) on the lowest heat for 25 minutes; rest 10; serve.",
    ],
    timeMinutes: 75,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kerala-egg-biryani-kl-w3",
    name: { en: "Kerala Egg Biryani", hindi: "केरल एग बिरयानी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2512381", grams: 300 }, // rice
      { foodId: "usda-171287", grams: 480 }, // egg
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-169997", grams: 10 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 30 }, // butter
      { foodId: "usda-173468", grams: 6 }, // salt
    ],
    method: [
      "Boil the eggs; fry them in the masala of onion, tomato, ginger, garlic and spices cooked in ghee.",
      "Parboil the rice in 450 ml water with the whole spices.",
      "Layer rice and eggs with fried onion; cover tight for 20 minutes on low.",
      "Serve with raita.",
    ],
    timeMinutes: 60,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-malabar-veg-biryani-kl-w3",
    name: { en: "Malabar Vegetable Biryani", hindi: "मालाबार वेज बिरयानी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2512381", grams: 300 }, // rice
      { foodId: "usda-2258586", grams: 150 }, // carrots
      { foodId: "usda-2346400", grams: 120 }, // beans
      { foodId: "usda-170419", grams: 100 }, // peas
      { foodId: "usda-2346401", grams: 150 }, // potatoes
      { foodId: "usda-170172", grams: 150 }, // coconut milk
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-169997", grams: 10 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 30 }, // butter
      { foodId: "usda-173468", grams: 6 }, // salt
    ],
    method: [
      "Fry the onion in ghee until golden; add ginger, garlic, tomato and spices.",
      "Add the vegetables and coconut milk; cook 8 minutes.",
      "Parboil the rice in 450 ml water; layer over the masala with fried onion.",
      "Cover tight for 20 minutes on low; serve.",
    ],
    timeMinutes: 60,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-erachi-biryani-kl-w3",
    name: { en: "Erachi Biryani (Beef)", hindi: "एराची बिरयानी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-168608", grams: 550 }, // grass-fed
      { foodId: "usda-2512381", grams: 320 }, // rice
      { foodId: "usda-790646", grams: 250 }, // onions
      { foodId: "usda-2259793", grams: 100 }, // yogurt
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169231", grams: 12 }, // ginger root
      { foodId: "usda-1104647", grams: 12 }, // garlic
      { foodId: "usda-170497", grams: 8 }, // peppers
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-169997", grams: 10 }, // coriander (cilantro) leaves
      { foodId: "usda-171314", grams: 35 }, // butter
      { foodId: "usda-173468", grams: 6 }, // salt
    ],
    method: [
      "Cook the beef with yogurt, tomato, ginger, garlic and spices in 200 ml water until tender.",
      "Fry the onions in ghee until crisp-gold.",
      "Parboil the rice in 300 ml water; layer over the beef with the onions.",
      "Dum on low for 25 minutes; rest and serve.",
    ],
    timeMinutes: 75,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-erachi-choru-kl-w3",
    name: { en: "Erachi Choru", hindi: "एराची चोरू" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-168608", grams: 500 }, // grass-fed
      { foodId: "usda-2512381", grams: 300 }, // rice
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 20 }, // coconut oil
      { foodId: "usda-173468", grams: 6 }, // salt
    ],
    method: [
      "Fry onion, ginger and garlic in coconut oil; add tomato and spices.",
      "Add the beef; sear and cook in 200 ml water for 25 minutes.",
      "Add the rice and 300 ml water; cover and cook 18 minutes until both are done.",
      "Rest 10 minutes; serve with coriander.",
    ],
    timeMinutes: 55,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-cholam-puttu-kl-w3",
    name: { en: "Cholam Puttu", hindi: "चोलम पुट्टु" },
    category: "breakfast",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2710841", grams: 220 }, // sorghum grain
      { foodId: "usda-170169", grams: 60 }, // coconut meat
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Grind the sorghum (cholam) coarse like puttu flour; moisten with 60 ml salted water until it holds in a fist and crumbles.",
      "Layer flour and coconut in the puttu maker (or a steamer mould).",
      "Steam 8 minutes until fragrant.",
      "Serve with kadala curry or banana.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-gothambu-dosa-kl-w3",
    name: { en: "Gothambu Dosa", hindi: "गोथंबु दोसा" },
    category: "breakfast",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-168936", grams: 220 }, // wheat flour
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 15 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Whisk the flour with 200 ml water, onion, chilli, ginger, cumin and coriander to a thin batter.",
      "Rest 10 minutes.",
      "Ladle lacy dosas on a hot tawa; drizzle coconut oil; cook crisp.",
      "Serve with chutney.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kozhukatta-sweet-kl-w3",
    name: { en: "Kozhukatta (Sweet Coconut)", hindi: "कोझुकट्टा" },
    category: "snack",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2512381", grams: 220 }, // rice
      { foodId: "usda-170169", grams: 130 }, // coconut meat
      { foodId: "usda-169640", grams: 85 }, // honey
      { foodId: "usda-170150", grams: 8 }, // sesame seeds
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-171314", grams: 10 }, // butter
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Make a soft dough from ground rice (flour) and 120 ml hot salted water.",
      "Mix coconut, honey and cardamom for the filling.",
      "Wrap spoonfuls of filling in discs of dough; seal into balls.",
      "Steam 12 minutes; serve warm.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kalathappam-kl-w3",
    name: { en: "Kalathappam", hindi: "कलथप्पम" },
    category: "snack",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2512381", grams: 220 }, // rice
      { foodId: "usda-170169", grams: 80 }, // coconut meat
      { foodId: "usda-170172", grams: 100 }, // coconut milk
      { foodId: "usda-169640", grams: 70 }, // honey
      { foodId: "usda-790646", grams: 40 }, // onions
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-330458", grams: 20 }, // coconut oil
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Grind the soaked rice with coconut milk and 100 ml water; ferment 6 hours (or rest overnight).",
      "Stir in honey (jaggery in the original, stated), coconut pieces and cardamom.",
      "Cook the batter in a heavy pot on the lowest heat, covered, for 30 minutes; top with onion fried in coconut oil.",
      "Cool, slice and serve.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-chatti-pathiri-kl-w3",
    name: { en: "Chatti Pathiri", hindi: "चट्टी पथिरी" },
    category: "dessert",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-168936", grams: 180 }, // wheat flour
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-322892", grams: 250 }, // milk
      { foodId: "usda-170169", grams: 60 }, // coconut meat
      { foodId: "usda-2515374", grams: 30 }, // cashew nuts
      { foodId: "usda-334247", grams: 70 }, // sugars
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-171314", grams: 25 }, // butter
    ],
    method: [
      "Make thin crepes from the flour, half the milk and 100 ml water.",
      "Beat the eggs with sugar and cardamom; cook softly in ghee with coconut and cashews for the filling.",
      "Layer crepes and filling in a greased pot, brushing ghee between layers.",
      "Cook covered on the lowest heat 20 minutes; rest, slice and serve.",
    ],
    timeMinutes: 50,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-neypathal-kl-w3",
    name: { en: "Neypathal", hindi: "नेयपथाल" },
    category: "bread",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2512381", grams: 220 }, // rice
      { foodId: "usda-170169", grams: 50 }, // coconut meat
      { foodId: "usda-790646", grams: 40 }, // onions
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170150", grams: 6 }, // sesame seeds
      { foodId: "usda-330458", grams: 50 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Knead ground rice (flour) with coconut, onion, cumin, sesame and 80 ml hot salted water to a stiff dough.",
      "Roll small discs.",
      "Fry in coconut oil until puffed and golden.",
      "Serve with curry or tea.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-meen-ada-kl-w3",
    name: { en: "Meen Ada", hindi: "मीन अडा" },
    category: "snack",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2512381", grams: 200 }, // rice
      { foodId: "usda-2684442", grams: 300 }, // tilapia
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cook the tilapia (meen) and flake it; fry with onion, ginger, garlic and spices in coconut oil to a dry masala.",
      "Make a soft dough of ground rice (flour) and 100 ml hot salted water.",
      "Spread dough on parchment (leaf in the original, stated), fill with fish, fold and seal.",
      "Steam 15 minutes; serve.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-veg-cutlet-kl-w3",
    name: { en: "Vegetable Cutlet, Kerala", hindi: "वेजिटेबल कटलेट" },
    category: "snack",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2346401", grams: 300 }, // potatoes
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-2346400", grams: 80 }, // beans
      { foodId: "usda-170419", grams: 60 }, // peas
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-168936", grams: 40 }, // wheat flour
      { foodId: "usda-330458", grams: 40 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Boil and mash the potato; cook the other vegetables fine and dry.",
      "Mix everything with spices; shape oval cutlets.",
      "Coat in a thin flour slurry (40 g flour, 60 ml water) and crumbs (more flour, toasted, stated as the crumb).",
      "Fry in coconut oil until crisp and golden.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-meen-cutlet-kl-w3",
    name: { en: "Meen Cutlet", hindi: "मीन कटलेट" },
    category: "snack",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2684442", grams: 350 }, // tilapia
      { foodId: "usda-2346401", grams: 250 }, // potatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-168936", grams: 40 }, // wheat flour
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 40 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Cook the fish; flake it, removing any bones.",
      "Boil and mash the potato; mix with fish, onion, ginger, chilli and pepper.",
      "Shape cutlets; coat in flour slurry (60 ml water) and toasted flour crumbs (stated).",
      "Fry in coconut oil until crisp.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-urulakizhangu-thoran-kl-w3",
    name: { en: "Urulakizhangu Thoran", hindi: "उरुलकिझंगु थोरन" },
    category: "side",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2346401", grams: 500 }, // potatoes
      { foodId: "usda-170169", grams: 35 }, // coconut meat
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cut the potato into small cubes; rest in 60 ml water.",
      "Crackle mustard and cumin in coconut oil; add onion and chilli.",
      "Drain the potato; add with turmeric; cover and cook 12 minutes.",
      "Scatter coconut and serve.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chembu-mezhukku-kl-w3",
    name: { en: "Chembu Mezhukkupuratti", hindi: "चेंबु मेझुक्कुपुरट्टी" },
    category: "side",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-169308", grams: 500 }, // taro
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-170929", grams: 1 }, // mustard seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-330458", grams: 12 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Peel and cube the taro; parboil in 60 ml water for 5 minutes; drain.",
      "Crackle mustard and red chilli in coconut oil; add onion.",
      "Add taro and turmeric; fry 10 minutes until crisp at the edges.",
      "Finish with pepper.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chakka-curry-kl-w3",
    name: { en: "Chakka Curry", hindi: "चक्का करी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-174687", grams: 550 }, // jackfruit
      { foodId: "usda-170169", grams: 60 }, // coconut meat
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer the jackfruit in 250 ml water with turmeric until tender.",
      "Grind coconut, cumin, garlic and cayenne; stir in and simmer 5 minutes.",
      "Temper mustard and onion in coconut oil over the top.",
      "Serve with coriander and rice.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-kaya-curry-kl-w3",
    name: { en: "Kaya Curry", hindi: "काया करी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2710818", grams: 500 }, // plantains
      { foodId: "usda-170172", grams: 200 }, // coconut milk
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-330458", grams: 8 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Peel and cube the underripe plantain; simmer in 200 ml water with turmeric for 10 minutes.",
      "Add coconut milk and green chilli; warm through.",
      "Temper mustard, cumin and onion in coconut oil over the top.",
      "Serve with rice.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-vendakka-curry-kl-w3",
    name: { en: "Vendakka Curry", hindi: "वेंडक्का करी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-169260", grams: 500 }, // okra
      { foodId: "usda-170172", grams: 200 }, // coconut milk
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-330458", grams: 8 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Fry the okra in coconut oil for 5 minutes so it stays whole in the curry.",
      "Add onion, ginger and tomato; cook to a masala.",
      "Add coconut milk and 150 ml water; simmer 6 minutes.",
      "Serve with rice.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-pavakka-curry-kl-w3",
    name: { en: "Pavakka Curry", hindi: "पावक्का करी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-168393", grams: 450 }, // balsam-pear (bitter gourd)
      { foodId: "usda-167763", grams: 25 }, // tamarinds
      { foodId: "usda-170169", grams: 50 }, // coconut meat
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Slice the bitter gourd; salt, rest 20 minutes and squeeze.",
      "Simmer in 200 ml water with tamarind juice and turmeric until tender.",
      "Grind the coconut and stir in; simmer 4 minutes.",
      "Temper mustard and onion in coconut oil over the top.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-mathanga-curry-kl-w3",
    name: { en: "Mathanga Curry", hindi: "मथंगा करी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-168475", grams: 500 }, // squash
      { foodId: "usda-170169", grams: 50 }, // coconut meat
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170497", grams: 3 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-330458", grams: 8 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer the squash in 250 ml water with turmeric until soft.",
      "Grind coconut, cumin, garlic and green chilli; stir in.",
      "Temper mustard and onion in coconut oil over the top.",
      "Serve with rice.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-pineapple-pulissery-kl-w3",
    name: { en: "Pineapple Pulissery", hindi: "पाइनएप्पल पुलिश्शेरी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-169124", grams: 450 }, // pineapple
      { foodId: "usda-2259793", grams: 200 }, // yogurt
      { foodId: "usda-170169", grams: 50 }, // coconut meat
      { foodId: "usda-790646", grams: 50 }, // onions
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170497", grams: 3 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-171324", grams: 1 }, // fenugreek seed
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-330458", grams: 8 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer the pineapple in 150 ml water with turmeric until soft.",
      "Grind coconut, cumin and green chilli; stir in.",
      "Whisk in the yogurt off the boil; warm through.",
      "Temper mustard, fenugreek, onion, ginger and red chilli in coconut oil over the top.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-thakkali-kichadi-kl-w3",
    name: { en: "Thakkali Kichadi", hindi: "थक्काली किचड़ी" },
    category: "raita",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-170457", grams: 400 }, // tomatoes
      { foodId: "usda-2259793", grams: 250 }, // yogurt
      { foodId: "usda-170169", grams: 40 }, // coconut meat
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170497", grams: 3 }, // peppers
      { foodId: "usda-330458", grams: 6 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cook the chopped tomato in 30 ml water until it slumps; cool.",
      "Grind coconut, mustard, cumin and green chilli; fold into the yogurt with the tomato.",
      "Salt.",
      "Crackle mustard in coconut oil over.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-thengachoru-kl-w3",
    name: { en: "Thengachoru (Coconut Rice)", hindi: "थेंगाचोरू" },
    category: "rice",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2512381", grams: 300 }, // rice
      { foodId: "usda-170172", grams: 250 }, // coconut milk
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 12 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry the onion in coconut oil until golden; add ginger and whole spices.",
      "Add the rice; toast 1 minute.",
      "Add coconut milk and 400 ml water; cover and cook 15 minutes.",
      "Rest 10 minutes; serve with coriander.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-millet-kanji-kl-w3",
    name: { en: "Millet Kanji, Kerala Style", hindi: "मिलेट कांजी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2512379", grams: 120 }, // millet
      { foodId: "usda-170172", grams: 100 }, // coconut milk
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-170419", grams: 80 }, // peas
      { foodId: "usda-168462", grams: 100 }, // spinach
      { foodId: "usda-790646", grams: 50 }, // onions
      { foodId: "usda-170497", grams: 3 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-330458", grams: 6 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Grind the millet (thinai-style kanji flour, from the set's whole millet, stated) fine; whisk into 600 ml water so no lumps form.",
      "Cook, stirring, for 15 minutes to a thin porridge; add carrot, peas and spinach for the last 5 minutes.",
      "Stir in the coconut milk; temper mustard, cumin, onion and green chilli in coconut oil over the top.",
      "Serve hot and loose.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-nombu-kanji-kl-w3",
    name: { en: "Nombu Kanji", hindi: "नोम्बु कांजी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2512381", grams: 120 }, // rice
      { foodId: "usda-174256", grams: 80 }, // mung beans
      { foodId: "usda-2646170", grams: 250 }, // breast
      { foodId: "usda-170172", grams: 150 }, // coconut milk
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 8 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion, ginger and garlic in coconut oil; add the chicken and spices; sear.",
      "Add rice, moong and 600 ml water; cook 25 minutes to a porridge.",
      "Stir in the coconut milk; simmer 3 minutes.",
      "Serve with coriander, kanji is eaten with a spoon, not a fork.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-avil-milk-kl-w3",
    name: { en: "Avil Milk-Style Shake", hindi: "अविल मिल्क शेक" },
    category: "drink",
    servings: 3,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-173944", grams: 350 }, // bananas
      { foodId: "usda-322892", grams: 500 }, // milk
      { foodId: "usda-170169", grams: 60 }, // coconut meat
      { foodId: "usda-169640", grams: 50 }, // honey
      { foodId: "usda-2515374", grams: 40 }, // cashew nuts
      { foodId: "usda-170919", grams: 1 }, // cardamom
    ],
    method: [
      "Blend the banana, milk, honey and cashews with 100 ml cold water until thick and frothy.",
      "Add cardamom.",
      "Serve at once in tall glasses.",
    ],
    timeMinutes: 8,
    budgetTier: 3,
    enriched: false,
    equipment: ["mixer_grinder"],
    noCook: true,
  },
  {
    id: "dish-veg-kurma-kl-w3",
    name: { en: "Vegetable Kurma, Kerala", hindi: "वेजिटेबल कुरुमा" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-2258586", grams: 120 }, // carrots
      { foodId: "usda-2346400", grams: 120 }, // beans
      { foodId: "usda-170419", grams: 80 }, // peas
      { foodId: "usda-170172", grams: 250 }, // coconut milk
      { foodId: "usda-2515374", grams: 30 }, // cashew nuts
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Blend the cashews with a little coconut milk.",
      "Simmer the vegetables in 200 ml water with ginger, chilli and whole spices until tender.",
      "Add coconut milk and the cashew blend; warm through.",
      "Serve with coriander, with pathiri or appam.",
    ],
    timeMinutes: 35,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-mochakottai-curry-kl-w3",
    name: { en: "Mochakottai Curry", hindi: "मोचाकोट्टै करी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-168574", grams: 240 }, // beans
      { foodId: "usda-170169", grams: 50 }, // coconut meat
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170457", grams: 80 }, // tomatoes
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 8 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer the fava beans (mochakottai) in 300 ml water until tender.",
      "Grind coconut, cumin, garlic and cayenne; stir in with the tomato; simmer 5 minutes.",
      "Temper mustard and onion in coconut oil over the top.",
      "Serve with coriander and rice.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-kadala-roast-kl-w3",
    name: { en: "Kadala Roast", hindi: "कडाला रोस्ट" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2644282", grams: 240 }, // chickpeas
      { foodId: "usda-790646", grams: 180 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 12 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the chickpeas overnight; simmer in 250 ml water until tender; drain.",
      "Fry the onion in coconut oil until dark golden; add ginger, garlic and tomato to a masala.",
      "Add the chickpeas and spices; roast, stirring, until dry and dark at the edges.",
      "Serve with coriander.",
    ],
    timeMinutes: 40,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-soya-ishtu-kl-w3",
    name: { en: "Soya Ishtu", hindi: "सोया इष्टु" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-174272", grams: 220 }, // tempeh
      { foodId: "usda-170172", grams: 300 }, // coconut milk
      { foodId: "usda-2346401", grams: 150 }, // potatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the tempeh (the set's soy chunk stand-in, stated) in 200 ml warm water; squeeze and cube.",
      "Simmer potato and onion with ginger, chilli and whole spices until tender.",
      "Add tempeh and coconut milk; warm through.",
      "Serve with appam.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-paneer-pepper-kl-w3",
    name: { en: "Paneer Pepper Fry, Kerala Style", hindi: "पनीर पेपर फ्राई" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "cofid-12-495", grams: 450 }, // paneer
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170483", grams: 100 }, // drumstick pods
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170931", grams: 3 }, // pepper
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 12 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion, ginger and garlic in coconut oil until golden; add capsicum.",
      "Add the paneer cubes and spices; toss on high heat until the edges colour.",
      "Finish with pepper and coriander.",
      "Serve hot.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-koon-pepper-kl-w3",
    name: { en: "Koon Pepper Fry", hindi: "कून पेपर फ्राई" },
    category: "side",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-1750347", grams: 500 }, // mushrooms
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170931", grams: 3 }, // pepper
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Slice the mushrooms thick.",
      "Fry onion and garlic in coconut oil until golden.",
      "Add mushrooms; cook dry until they colour; add spices.",
      "Serve with coriander.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chemmeen-varuthathu-kl-w3",
    name: { en: "Chemmeen Varuthathu", hindi: "चेम्मीन वरुथत्तु" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-175179", grams: 550 }, // crustaceans
      { foodId: "usda-170169", grams: 40 }, // coconut meat
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 12 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Marinate the prawns in cayenne, turmeric, pepper and salt for 15 minutes.",
      "Fry onion, ginger and garlic in coconut oil until dark golden.",
      "Add the prawns and coconut; fry until dry, crisp and dark at the edges.",
      "Serve with coriander and lemon if liked.",
    ],
    timeMinutes: 25,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-ayala-varuthathu-kl-w3",
    name: { en: "Ayala Varuthathu", hindi: "अयाला वरुथत्तु" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-175119", grams: 600 }, // mackerel
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-167746", grams: 25 }, // lemons
      { foodId: "usda-330458", grams: 15 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Make a paste of cayenne, turmeric, pepper, garlic, lemon and salt; coat the mackerel; rest 20 minutes.",
      "Fry in coconut oil, 5 minutes a side, until the crust is dark and crisp.",
      "Serve with onion and lemon.",
    ],
    timeMinutes: 25,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-beef-cutlet-kl-w3",
    name: { en: "Beef Cutlet, Kerala", hindi: "बीफ़ कटलेट" },
    category: "snack",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-168608", grams: 400 }, // grass-fed
      { foodId: "usda-2346401", grams: 250 }, // potatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-168936", grams: 40 }, // wheat flour
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 45 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Cook the beef (ground, in the set) with spices until dry; cool.",
      "Boil and mash the potato; mix with beef, onion, ginger and chilli.",
      "Shape cutlets; coat in flour slurry (60 ml water) and toasted flour crumbs (stated).",
      "Fry in coconut oil until deep golden.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-egg-cutlet-kl-w3",
    name: { en: "Egg Cutlet, Kerala", hindi: "एग कटलेट" },
    category: "snack",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-171287", grams: 420 }, // egg
      { foodId: "usda-2346401", grams: 250 }, // potatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-168936", grams: 40 }, // wheat flour
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 40 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Boil the eggs hard; chop them coarse.",
      "Boil and mash the potato; mix with egg, onion, ginger, chilli and pepper.",
      "Shape cutlets; coat in flour slurry (60 ml water) and toasted flour crumbs (stated).",
      "Fry in coconut oil until golden.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-pazham-curry-kl-w3",
    name: { en: "Pazham Curry (Banana Curry)", hindi: "पझम करी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-173944", grams: 500 }, // bananas
      { foodId: "usda-170172", grams: 200 }, // coconut milk
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170497", grams: 2 }, // peppers
      { foodId: "usda-330458", grams: 8 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer the coconut milk with 150 ml water, turmeric and cayenne for 3 minutes.",
      "Add the banana pieces; cook 3 minutes, just until warm through.",
      "Temper mustard, cumin and green chilli in coconut oil over the top.",
      "Serve with rice.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kumbalanga-moru-kl-w3",
    name: { en: "Kumbalanga Moru Kachiyathu", hindi: "कुंबलंगा मोरु काचियत्तु" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-170069", grams: 450 }, // waxgourd
      { foodId: "usda-2259792", grams: 300 }, // buttermilk
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170497", grams: 3 }, // peppers
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-171324", grams: 1 }, // fenugreek seed
      { foodId: "usda-170106", grams: 2 }, // peppers
      { foodId: "usda-330458", grams: 6 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer the ash gourd in 200 ml water with turmeric until tender.",
      "Whisk the buttermilk smooth; stir in off the boil and warm gently, never boil.",
      "Temper mustard, fenugreek, ginger, green and red chilli in coconut oil over the top.",
      "Serve over rice.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-cheera-parippu-curry-kl-w3",
    name: { en: "Cheera Parippu Curry, Coconut-Free", hindi: "चीरा परिप्पु करी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-168462", grams: 400 }, // spinach
      { foodId: "usda-174256", grams: 150 }, // mung beans
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170106", grams: 2 }, // peppers
      { foodId: "usda-330458", grams: 6 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer moong and spinach in 300 ml water with tomato and turmeric until both are soft.",
      "Mash a ladleful for body.",
      "Temper mustard, cumin, garlic and red chilli in coconut oil over the top.",
      "Serve over rice.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-vendakka-pulissery-kl-w3",
    name: { en: "Vendakka Pulissery", hindi: "वेंडक्का पुलिश्शेरी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-169260", grams: 450 }, // okra
      { foodId: "usda-2259793", grams: 200 }, // yogurt
      { foodId: "usda-170169", grams: 50 }, // coconut meat
      { foodId: "usda-790646", grams: 50 }, // onions
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170497", grams: 3 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-171324", grams: 1 }, // fenugreek seed
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Fry the okra in half the coconut oil until it loses its slime.",
      "Simmer in 150 ml water with turmeric for 3 minutes.",
      "Grind coconut, cumin and green chilli; stir in; whisk in the yogurt off the boil.",
      "Temper mustard, fenugreek, onion, ginger and red chilli in the rest of the oil over the top.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-manga-pachadi-kl-w3",
    name: { en: "Manga Pachadi, Cooked", hindi: "मांगा पचड़ी" },
    category: "raita",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-169910", grams: 400 }, // mangos
      { foodId: "usda-2259793", grams: 250 }, // yogurt
      { foodId: "usda-170169", grams: 40 }, // coconut meat
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170497", grams: 3 }, // peppers
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-330458", grams: 6 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-334247", grams: 10 }, // sugars
    ],
    method: [
      "Cook the mango in 50 ml water with turmeric, cayenne and sugar until soft; cool.",
      "Grind coconut, mustard and green chilli; fold into the yogurt with the mango.",
      "Salt.",
      "Crackle mustard in coconut oil over.",
    ],
    timeMinutes: 15,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-kovakka-thoran-kl-w3",
    name: { en: "Kovakka-Style Thoran (Zucchini)", hindi: "कोवक्का थोरन" },
    category: "side",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2685568", grams: 550 }, // squash
      { foodId: "usda-170169", grams: 35 }, // coconut meat
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-330458", grams: 8 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Slice the zucchini (kovakka) into thin rounds.",
      "Crackle mustard and cumin in coconut oil; add onion and chilli.",
      "Add zucchini and turmeric; toss on high heat 5 minutes.",
      "Scatter coconut and serve.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-payar-curry-kl-w3",
    name: { en: "Achinga Payar Curry", hindi: "अचिंगा पयर करी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2346400", grams: 450 }, // beans
      { foodId: "usda-2346401", grams: 150 }, // potatoes
      { foodId: "usda-170169", grams: 50 }, // coconut meat
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-330458", grams: 8 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer beans and potato in 200 ml water with turmeric until tender.",
      "Grind coconut, cumin, garlic and cayenne; stir in and simmer 4 minutes.",
      "Temper mustard and onion in coconut oil over the top.",
      "Serve with rice.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-muringa-ila-soup-kl-w3",
    name: { en: "Muringa Ila Soup", hindi: "मुरिंगा इला सूप" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-168416", grams: 250 }, // drumstick leaves
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-167746", grams: 25 }, // lemons
      { foodId: "usda-330458", grams: 6 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer the drumstick leaves (muringa ila) in 500 ml water for 8 minutes.",
      "Add garlic, cumin and pepper; simmer 2 minutes.",
      "Temper onion in coconut oil over the top.",
      "Finish with lemon; serve as a soup.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-thenga-soup-kl-w3",
    name: { en: "Thenga Pal Soup", hindi: "थेंगा पाल सूप" },
    category: "main",
    servings: 3,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-170172", grams: 400 }, // coconut milk
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-330458", grams: 8 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer potato and onion in 300 ml water with ginger and cinnamon until soft.",
      "Add the coconut milk and pepper; warm through.",
      "Blend half of it smooth for body if liked.",
      "Serve hot.",
    ],
    timeMinutes: 20,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-kappa-biryani-kl-w3",
    name: { en: "Kappa Biryani-Style", hindi: "कप्पा बिरयानी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-169308", grams: 600 }, // taro
      { foodId: "usda-168608", grams: 450 }, // grass-fed
      { foodId: "usda-790646", grams: 180 }, // onions
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 15 }, // coconut oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Boil the taro (kappa) in 300 ml water until soft; drain and mash coarse.",
      "Cook the beef with onion, ginger, garlic and spices in coconut oil until tender and dry.",
      "Fold the beef masala through the taro.",
      "Rest 10 minutes; serve with coriander.",
    ],
    timeMinutes: 50,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-puttu-kadala-set-kl-w3",
    name: { en: "Puttu with Kadala, Steamed Set", hindi: "पुट्टु कडाला सेट" },
    category: "breakfast",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2512381", grams: 220 }, // rice
      { foodId: "usda-2644282", grams: 200 }, // chickpeas
      { foodId: "usda-170169", grams: 70 }, // coconut meat
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170929", grams: 2 }, // mustard seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the chickpeas overnight; simmer in 250 ml water until tender; temper with mustard, onion, ginger and spices in coconut oil.",
      "Moisten ground rice (puttu flour) with salted water until it holds and crumbles; layer with coconut in the puttu maker.",
      "Steam 8 minutes.",
      "Serve the puttu with the kadala curry poured alongside.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kadala-thengapal-kl-w3",
    name: { en: "Kadala Thengapal Curry", hindi: "कडाला थेंगापाल करी" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2644282", grams: 240 }, // chickpeas
      { foodId: "usda-170172", grams: 300 }, // coconut milk
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the chickpeas overnight; simmer in 250 ml water until tender.",
      "Fry onion, ginger and green chilli in coconut oil with the whole spices.",
      "Add the chickpeas and coconut milk; simmer 6 minutes without boiling hard.",
      "Serve with coriander, with appam or pathiri.",
    ],
    timeMinutes: 35,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-veg-molee-kl-w3",
    name: { en: "Vegetable Molee", hindi: "वेजिटेबल मोली" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-2258586", grams: 150 }, // carrots
      { foodId: "usda-2346400", grams: 120 }, // beans
      { foodId: "usda-170419", grams: 80 }, // peas
      { foodId: "usda-170172", grams: 300 }, // coconut milk
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion, ginger and green chilli in coconut oil; add tomato and spices to a light masala.",
      "Add the vegetables and 150 ml water; cook 10 minutes.",
      "Pour in the coconut milk; warm through without boiling.",
      "Serve with coriander and appam.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chicken-molee-kl-w3",
    name: { en: "Chicken Molee", hindi: "चिकन मोली" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-2646170", grams: 600 }, // breast
      { foodId: "usda-170172", grams: 300 }, // coconut milk
      { foodId: "usda-2346401", grams: 150 }, // potatoes
      { foodId: "usda-2515374", grams: 20 }, // cashew nuts
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion, ginger and green chilli in coconut oil; add tomato and turmeric.",
      "Add the chicken and potato; sear, then add 100 ml water and cook 12 minutes.",
      "Pour in the coconut milk with the cashew blended in a little of it; simmer 5 minutes.",
      "Serve with coriander.",
    ],
    timeMinutes: 40,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-egg-molee-kl-w3",
    name: { en: "Egg Molee", hindi: "एग मोली" },
    category: "main",
    servings: 4,
    cuisine: "kerala",
    lines: [
      { foodId: "usda-171287", grams: 480 }, // egg
      { foodId: "usda-170172", grams: 300 }, // coconut milk
      { foodId: "usda-2346401", grams: 150 }, // potatoes
      { foodId: "usda-170419", grams: 80 }, // peas
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Boil the eggs hard; peel and halve.",
      "Fry onion, ginger and green chilli in coconut oil; add tomato and turmeric.",
      "Add potato and 100 ml water; cook 8 minutes; add peas.",
      "Pour in the coconut milk; add the eggs for 2 minutes; serve.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
];
