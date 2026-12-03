/**
 * Dish wave 3 — International (2026-12-02, owner order: 1,000 REAL
 * dishes, dedicated to the four goals). 470 new international
 * dishes widening the map the X and PW waves drew: Mediterranean,
 * Turkish, Japanese, Korean, Chinese, Thai, Vietnamese, Indonesian,
 * Filipino, Middle Eastern, Persian, African, Latin American,
 * Caribbean, European and Central Asian tables — composed from the
 * verified 1,418-food set, nutrients computed by dishNutrients,
 * never hand-written.
 *
 * DEDICATION: each dish was chosen because it does a goal's job per
 * the dedicated-foods research — 250 primary dedications per goal
 * across the whole wave, each verified against the dish's computed
 * profile. Per-dish rationales: docs/dish-wave-1000-notes.md.
 * Stand-ins are stated in the dish's own method and, where a
 * stand-in changes the dish's identity, in its -Style name.
 */

import type { Dish } from "../dishes";

export const WAVE1000_INTL_DISHES: readonly Dish[] = [
  {
    id: "dish-soupe-pistou-w3",
    name: { en: "Soupe au Pistou", hindi: "सूप ओ पिस्तू" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-175204", grams: 200 }, // beans
      { foodId: "usda-2346400", grams: 120 }, // beans
      { foodId: "usda-2685568", grams: 120 }, // squash
      { foodId: "usda-2346401", grams: 120 }, // potatoes
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170416", grams: 12 }, // parsley
      { foodId: "usda-171413", grams: 16 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer beans, potato, onion and tomato in 700 ml water for 25 minutes.",
      "Add green beans and zucchini; simmer 12 minutes.",
      "Pound garlic and parsley with the olive oil to a pistou; stir in off the heat.",
    ],
    timeMinutes: 45,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-yayla-corbasi-w3",
    name: { en: "Yayla Çorbası (Yogurt Soup)", hindi: "यायला चोरबासी" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2259793", grams: 350 }, // yogurt
      { foodId: "usda-2512381", grams: 80 }, // rice
      { foodId: "usda-171287", grams: 60 }, // egg
      { foodId: "usda-173475", grams: 5 }, // spearmint
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171413", grams: 10 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cook the rice in 600 ml water until it bursts.",
      "Whisk yogurt and egg; temper with the hot broth; stir back in off the boil.",
      "Serve with mint and cayenne warmed in the olive oil.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-revithia-w3",
    name: { en: "Revithia (Greek Chickpea Soup)", hindi: "रेविथिया" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2644282", grams: 230 }, // chickpeas
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 12 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the chickpeas overnight; simmer in 650 ml water with the onion for 45 minutes.",
      "Mash a ladleful for body.",
      "Serve with lemon, parsley and olive oil.",
    ],
    timeMinutes: 50,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-ezogelin-w3",
    name: { en: "Ezogelin Soup", hindi: "एज़ोगेलिन सूप" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-174284", grams: 150 }, // lentils
      { foodId: "usda-170688", grams: 60 }, // bulgur
      { foodId: "usda-2512381", grams: 40 }, // rice
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-173475", grams: 4 }, // spearmint
      { foodId: "usda-171413", grams: 12 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer everything in 700 ml water for 30 minutes, stirring now and then.",
      "Blend half of it for body.",
      "Serve with mint and a lemon wedge if liked.",
    ],
    timeMinutes: 40,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-minestrone-w3",
    name: { en: "Minestrone", hindi: "मिनेस्त्रोने" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2644281", grams: 180 }, // beans
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-2685568", grams: 120 }, // squash
      { foodId: "usda-2346400", grams: 100 }, // beans
      { foodId: "usda-2258586", grams: 80 }, // carrots
      { foodId: "usda-2346407", grams: 100 }, // cabbage
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 12 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-325036", grams: 15 }, // parmesan
    ],
    method: [
      "Simmer beans, tomato, onion, carrot and cabbage in 700 ml water for 25 minutes.",
      "Add zucchini and green beans; simmer 12 minutes.",
      "Serve with parsley, olive oil and a grating of parmesan.",
    ],
    timeMinutes: 45,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-gazpacho-w3",
    name: { en: "Gazpacho", hindi: "गाज़पाचो" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170457", grams: 700 }, // tomatoes
      { foodId: "usda-2346406", grams: 200 }, // cucumber
      { foodId: "usda-170483", grams: 150 }, // drumstick pods
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-168013", grams: 50 }, // bread
      { foodId: "usda-171413", grams: 20 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-167746", grams: 30 }, // lemons
    ],
    method: [
      "Blend everything with 100 ml cold water until smooth.",
      "Rest in the fridge for at least 1 hour, gazpacho is a cold soup.",
      "Serve with a thread of olive oil.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["mixer_grinder", "fridge"],
    noCook: true,
  },
  {
    id: "dish-salmorejo-w3",
    name: { en: "Salmorejo", hindi: "सालमोरेखो" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170457", grams: 700 }, // tomatoes
      { foodId: "usda-168013", grams: 150 }, // bread
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-171413", grams: 25 }, // olive oil
      { foodId: "usda-171287", grams: 120 }, // egg
      { foodId: "usda-168296", grams: 60 }, // cured
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Blend tomato, bread, garlic and 80 ml water until completely smooth and thick.",
      "Whisk in the olive oil to a cream.",
      "Serve cold with chopped egg and ham over the top.",
    ],
    timeMinutes: 15,
    budgetTier: 2,
    enriched: false,
    equipment: ["mixer_grinder"],
    noCook: true,
  },
  {
    id: "dish-ajo-blanco-w3",
    name: { en: "Ajo Blanco", hindi: "आहो ब्लांको" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346393", grams: 150 }, // almonds
      { foodId: "usda-168013", grams: 100 }, // bread
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-171413", grams: 25 }, // olive oil
      { foodId: "usda-173468", grams: 2 }, // salt
      { foodId: "usda-167746", grams: 20 }, // lemons
      { foodId: "usda-174683", grams: 150 }, // grapes
    ],
    method: [
      "Blend almonds, bread, garlic and 150 ml cold water until silky.",
      "Whisk in the olive oil and lemon; salt.",
      "Serve very cold with grapes halved over the top.",
    ],
    timeMinutes: 15,
    budgetTier: 2,
    enriched: false,
    equipment: ["mixer_grinder"],
    noCook: true,
  },
  {
    id: "dish-caldo-verde-w3",
    name: { en: "Caldo Verde", hindi: "काल्डो वेर्डे" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-323505", grams: 250 }, // kale
      { foodId: "usda-2346401", grams: 250 }, // potatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-171413", grams: 12 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer potato, onion and garlic in 650 ml water until the potato bursts; blend smooth.",
      "Add the kale shredded as fine as threads; simmer 5 minutes.",
      "Serve with olive oil.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-canja-w3",
    name: { en: "Canja de Galinha", hindi: "कांजा दे गलिन्या" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 400 }, // breast
      { foodId: "usda-2512381", grams: 90 }, // rice
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-2258586", grams: 60 }, // carrots
      { foodId: "usda-173475", grams: 4 }, // spearmint
      { foodId: "usda-167746", grams: 25 }, // lemons
      { foodId: "usda-171413", grams: 10 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the chicken in 650 ml water for 25 minutes; shred it.",
      "Cook the rice, onion and carrot in the broth.",
      "Serve with mint, lemon and olive oil.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-espinacas-garbanzos-w3",
    name: { en: "Espinacas con Garbanzos", hindi: "एस्पिनाकास कॉन गारबान्ज़ोस" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168462", grams: 500 }, // spinach
      { foodId: "usda-2644282", grams: 220 }, // chickpeas
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-168013", grams: 40 }, // bread
      { foodId: "usda-171413", grams: 16 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 20 }, // lemons
    ],
    method: [
      "Fry garlic and the bread in olive oil; pound with cumin and cayenne to a paste.",
      "Wilt the spinach in 100 ml water; add chickpeas and the paste.",
      "Simmer 10 minutes until thick; serve with lemon.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-pisto-w3",
    name: { en: "Pisto Manchego", hindi: "पिस्तो मांचेगो" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2685568", grams: 350 }, // squash
      { foodId: "usda-170483", grams: 300 }, // drumstick pods
      { foodId: "usda-170457", grams: 400 }, // tomatoes
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-171413", grams: 18 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-171287", grams: 240 }, // egg
    ],
    method: [
      "Cook onion, peppers and zucchini slowly in olive oil for 20 minutes.",
      "Add tomato; cook 15 minutes to a thick, sweet stew.",
      "Serve with a fried egg on top, pisto con huevo.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-escalivada-w3",
    name: { en: "Escalivada", hindi: "एस्कालिवाडा" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170483", grams: 450 }, // drumstick pods
      { foodId: "usda-2685577", grams: 400 }, // eggplant
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-171413", grams: 20 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Roast the peppers, eggplant and onion whole at 220°C until blackened and soft (or over flame).",
      "Peel and tear into strips.",
      "Dress with garlic, olive oil and salt; serve at room temperature.",
    ],
    timeMinutes: 45,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-caponata-w3",
    name: { en: "Caponata", hindi: "कापोनाटा" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2685577", grams: 550 }, // eggplant
      { foodId: "usda-170457", grams: 250 }, // tomatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-332791", grams: 50 }, // olives
      { foodId: "usda-172238", grams: 20 }, // capers
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 20 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-334247", grams: 10 }, // sugars
      { foodId: "usda-167746", grams: 25 }, // lemons
    ],
    method: [
      "Fry the eggplant in olive oil until golden; set aside.",
      "Cook onion and tomato to a sauce; add olives, capers, sugar and lemon (the agrodolce).",
      "Fold in the eggplant; simmer 5 minutes; serve warm or at room temperature with parsley.",
    ],
    timeMinutes: 40,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-peperonata-w3",
    name: { en: "Peperonata", hindi: "पेपेरोनाटा" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170483", grams: 600 }, // drumstick pods
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170457", grams: 250 }, // tomatoes
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 16 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Slice the peppers and onion thick.",
      "Cook slowly in olive oil with 50 ml water, covered, for 25 minutes.",
      "Add tomato and garlic; cook 10 minutes more; serve with parsley.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-panelle-w3",
    name: { en: "Panelle (Sicilian Chickpea Fritters)", hindi: "पानेले" },
    category: "snack",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-174288", grams: 220 }, // chickpea flour (besan)
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 25 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-167746", grams: 25 }, // lemons
    ],
    method: [
      "Whisk besan into 300 ml water; cook, stirring, to a thick polenta; spread in a tray and chill until set.",
      "Cut into triangles.",
      "Fry in olive oil until golden; serve with lemon and parsley.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "fridge"],
  },
  {
    id: "dish-gigantes-plaki-w3",
    name: { en: "Gigantes Plaki", hindi: "गिगांतेस प्लाकी" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-175204", grams: 260 }, // beans
      { foodId: "usda-170457", grams: 300 }, // tomatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-2258586", grams: 60 }, // carrots
      { foodId: "usda-170416", grams: 8 }, // parsley
      { foodId: "usda-171413", grams: 16 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the beans overnight; simmer in 300 ml water until tender.",
      "Cook onion, carrot, garlic and tomato to a sauce; combine with the beans.",
      "Bake at 180°C for 30 minutes until the top darkens; serve with parsley.",
    ],
    timeMinutes: 55,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "oven"],
  },
  {
    id: "dish-fasolakia-w3",
    name: { en: "Fasolakia (Green Beans in Tomato)", hindi: "फासोलाकिया" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346400", grams: 550 }, // beans
      { foodId: "usda-170457", grams: 300 }, // tomatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 16 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cook onion and garlic in olive oil; add tomato to a sauce.",
      "Add beans and 150 ml water; braise 25 minutes until very tender.",
      "Serve with parsley, lathera are eaten warm, not hot.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-briam-w3",
    name: { en: "Briam (Greek Roast Vegetables)", hindi: "ब्रिआम" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2685568", grams: 300 }, // squash
      { foodId: "usda-2346401", grams: 300 }, // potatoes
      { foodId: "usda-170483", grams: 200 }, // drumstick pods
      { foodId: "usda-170457", grams: 300 }, // tomatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 20 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Slice everything thick; toss with olive oil, garlic and 80 ml water in a roasting pan.",
      "Roast at 190°C for 45 minutes, turning once, until caramelised at the edges.",
      "Serve with parsley.",
    ],
    timeMinutes: 55,
    budgetTier: 1,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-spanakorizo-w3",
    name: { en: "Spanakorizo", hindi: "स्पानाकोरिज़ो" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168462", grams: 600 }, // spinach
      { foodId: "usda-2512381", grams: 150 }, // rice
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Wilt the spinach in 400 ml water; add onion and rice.",
      "Simmer 15 minutes until the rice is tender and the pot is loose.",
      "Serve with lemon and olive oil.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-arakas-w3",
    name: { en: "Arakas (Greek Peas)", hindi: "अराकास" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170419", grams: 550 }, // peas
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cook onion in olive oil; add tomato to a sauce.",
      "Add peas, carrot and 200 ml water; braise 20 minutes.",
      "Serve with parsley.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-saksuka-w3",
    name: { en: "Şakşuka (Turkish Fried Vegetables)", hindi: "शाकशुका" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2685577", grams: 300 }, // eggplant
      { foodId: "usda-2685568", grams: 200 }, // squash
      { foodId: "usda-170483", grams: 200 }, // drumstick pods
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-170457", grams: 250 }, // tomatoes
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-330137", grams: 120 }, // yogurt
      { foodId: "usda-171413", grams: 22 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry the potato, eggplant, zucchini and peppers in olive oil in turns until golden.",
      "Cook tomato and garlic to a sauce; pour over the vegetables.",
      "Serve warm with the yogurt alongside.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-mercimek-koftesi-w3",
    name: { en: "Mercimek Köftesi", hindi: "मेर्चिमेक कोफ्तेसी" },
    category: "snack",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-174284", grams: 200 }, // lentils
      { foodId: "usda-170688", grams: 120 }, // bulgur
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170457", grams: 60 }, // tomatoes
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170416", grams: 8 }, // parsley
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 25 }, // lemons
    ],
    method: [
      "Cook the lentils in 300 ml water until they burst; stir in the bulgur off the heat and rest 15 minutes.",
      "Fry onion and tomato to a paste; knead through with spices and parsley.",
      "Shape into small köfte; serve cold with lemon.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kisir-w3",
    name: { en: "Kısır", hindi: "किसिर" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170688", grams: 200 }, // bulgur
      { foodId: "usda-170457", grams: 250 }, // tomatoes
      { foodId: "usda-2346406", grams: 150 }, // cucumber
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170416", grams: 10 }, // parsley
      { foodId: "usda-173475", grams: 6 }, // spearmint
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171413", grams: 18 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-167746", grams: 40 }, // lemons
    ],
    method: [
      "Pour 200 ml boiling water over the bulgur; cover 15 minutes; fluff.",
      "Fold in tomato, cucumber, onion, herbs and cayenne.",
      "Dress with olive oil and lemon; rest 10 minutes.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-zeytinyagli-fasulye-w3",
    name: { en: "Zeytinyağlı Fasulye", hindi: "ज़ेयतिनयागली फासुल्ये" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346400", grams: 550 }, // beans
      { foodId: "usda-170457", grams: 250 }, // tomatoes
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-171413", grams: 20 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-334247", grams: 5 }, // sugars
    ],
    method: [
      "Cook onion in olive oil; add tomato and a pinch of sugar to a sauce.",
      "Add beans and 150 ml water; braise 30 minutes.",
      "Serve at room temperature, never hot from the pot.",
    ],
    timeMinutes: 40,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-melitzanosalata-w3",
    name: { en: "Melitzanosalata", hindi: "मेलित्ज़ानोसालाटा" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2685577", grams: 550 }, // eggplant
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 18 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-167746", grams: 30 }, // lemons
    ],
    method: [
      "Roast the eggplants whole until collapsed and smoky; scoop out the flesh.",
      "Chop with garlic, parsley, olive oil and lemon.",
      "Rest 30 minutes; serve at room temperature.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-fava-dip-w3",
    name: { en: "Fava (Split Pea Dip)", hindi: "फावा डिप" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-172436", grams: 220 }, // pigeon peas (red gram)
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-172238", grams: 15 }, // capers
      { foodId: "usda-171413", grams: 18 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-167746", grams: 30 }, // lemons
    ],
    method: [
      "Simmer the toor (fava's stand-in) in 400 ml water until it bursts into a purée.",
      "Blend smooth with half the onion.",
      "Serve with the rest of the onion, capers, olive oil and lemon.",
    ],
    timeMinutes: 40,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-bacalao-braz-w3",
    name: { en: "Bacalhau à Brás", hindi: "बाकाल्याउ आ ब्रास" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-174190", grams: 350 }, // cod
      { foodId: "usda-2346401", grams: 350 }, // potatoes
      { foodId: "usda-171287", grams: 300 }, // egg
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-332791", grams: 40 }, // olives
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-171413", grams: 18 }, // olive oil
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Soak the salt cod in 100 ml changes of water (desalting, stated) and flake it.",
      "Fry the potato matchsticks in olive oil; soften the onion and garlic.",
      "Add the cod; then the eggs, stirring to a soft scramble; serve with olives and parsley.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-arroz-tomate-w3",
    name: { en: "Arroz de Tomate", hindi: "अरोज़ दे तोमाते" },
    category: "rice",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2512381", grams: 280 }, // rice
      { foodId: "usda-170457", grams: 350 }, // tomatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170483", grams: 100 }, // drumstick pods
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Cook onion, pepper and garlic in olive oil; add tomato to a sauce.",
      "Add rice and 450 ml water; simmer 15 minutes, keeping it loose and soupy.",
      "Serve with parsley at once.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-feijoada-portuguesa-w3",
    name: { en: "Feijoada Portuguesa", hindi: "फेइजोआदा पोर्तुगेसा" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-175193", grams: 240 }, // beans
      { foodId: "usda-2514745", grams: 350 }, // ground
      { foodId: "usda-2346407", grams: 250 }, // cabbage
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171413", grams: 12 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the beans overnight; simmer in 500 ml water for 30 minutes.",
      "Brown the pork; add onion, garlic, carrot and tomato; cook to a masala.",
      "Combine with beans and cabbage; simmer 25 minutes.",
    ],
    timeMinutes: 60,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-frango-piri-piri-w3",
    name: { en: "Frango Piri Piri", hindi: "फ्रांगो पिरी पिरी" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 650 }, // breast
      { foodId: "usda-170932", grams: 3 }, // pepper
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 16 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Pound cayenne (piri piri chillies' stand-in, stated), garlic, lemon and olive oil to a marinade; coat the chicken for 1 hour.",
      "Grill or roast at 200°C for 30 minutes until charred at the edges.",
      "Serve with parsley and lemon.",
    ],
    timeMinutes: 45,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "oven"],
  },
  {
    id: "dish-sardinhas-assadas-w3",
    name: { en: "Sardinhas Assadas", hindi: "सार्डिन्यास असाडास" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-175139", grams: 600 }, // sardine
      { foodId: "usda-170483", grams: 250 }, // drumstick pods
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-2346401", grams: 300 }, // potatoes
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 30 }, // lemons
    ],
    method: [
      "Boil the potatoes; grill the sardines 4 minutes a side.",
      "Char the peppers and onion on the same grill.",
      "Serve together with olive oil, lemon and salt.",
    ],
    timeMinutes: 20,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-cataplana-w3",
    name: { en: "Cataplana de Marisco", hindi: "काताप्लाना" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-175179", grams: 350 }, // crustaceans
      { foodId: "usda-2684444", grams: 350 }, // cod
      { foodId: "usda-170457", grams: 300 }, // tomatoes
      { foodId: "usda-170483", grams: 150 }, // drumstick pods
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 16 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 25 }, // lemons
    ],
    method: [
      "Cook onion, pepper and garlic in olive oil; add tomato and cayenne to a sauce with 200 ml water.",
      "Add the cod; simmer 6 minutes.",
      "Add the prawns; cook 3 minutes; serve with parsley and lemon.",
    ],
    timeMinutes: 35,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-patatas-bravas-w3",
    name: { en: "Patatas Bravas", hindi: "पातातास ब्रावास" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346401", grams: 600 }, // potatoes
      { foodId: "usda-170457", grams: 250 }, // tomatoes
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-171413", grams: 30 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Cube the potato; fry in olive oil until crisp and golden.",
      "Cook tomato, garlic and cayenne to a thick, fiery sauce.",
      "Spoon the sauce over the potatoes; serve hot.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-fabada-w3",
    name: { en: "Fabada Asturiana", hindi: "फाबाडा अस्तुरियाना" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-175204", grams: 260 }, // beans
      { foodId: "usda-168296", grams: 250 }, // cured
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171413", grams: 12 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Soak the beans overnight; simmer in 550 ml water for 40 minutes.",
      "Add the ham, onion, garlic and cayenne; simmer 25 minutes to a thick stew.",
      "Rest 10 minutes; serve, fabada is never rushed.",
    ],
    timeMinutes: 70,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-cocido-w3",
    name: { en: "Cocido Madrileño", hindi: "कोसीदो माद्रिलेन्यो" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2644282", grams: 240 }, // chickpeas
      { foodId: "usda-168608", grams: 300 }, // grass-fed
      { foodId: "usda-2646170", grams: 300 }, // breast
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-2258586", grams: 120 }, // carrots
      { foodId: "usda-2346407", grams: 200 }, // cabbage
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-171413", grams: 12 }, // olive oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Soak the chickpeas overnight; simmer in 600 ml water with the beef for 40 minutes.",
      "Add chicken, potato, carrot, cabbage and onion; simmer 30 minutes.",
      "Serve the broth first, then the pot, the cocido's two courses.",
    ],
    timeMinutes: 75,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-paella-valenciana-w3",
    name: { en: "Paella Valenciana", hindi: "पाएया वालेंसियाना" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2512381", grams: 320 }, // rice
      { foodId: "usda-2646170", grams: 550 }, // breast
      { foodId: "usda-2346400", grams: 200 }, // beans
      { foodId: "usda-175204", grams: 150 }, // beans
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 20 }, // olive oil
      { foodId: "usda-173468", grams: 5 }, // salt
      { foodId: "usda-167746", grams: 30 }, // lemons
    ],
    method: [
      "Brown the chicken in olive oil; add tomato and garlic to a sofrito.",
      "Add beans and 600 ml water; simmer 20 minutes.",
      "Add rice and turmeric (saffron's stand-in, stated); cook 18 minutes without stirring; rest 10; serve with lemon.",
    ],
    timeMinutes: 50,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-paella-marisco-w3",
    name: { en: "Paella de Marisco", hindi: "पाएया दे मारिस्को" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2512381", grams: 320 }, // rice
      { foodId: "usda-175179", grams: 300 }, // crustaceans
      { foodId: "usda-2684444", grams: 300 }, // cod
      { foodId: "usda-170419", grams: 120 }, // peas
      { foodId: "usda-170483", grams: 150 }, // drumstick pods
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 20 }, // olive oil
      { foodId: "usda-173468", grams: 5 }, // salt
      { foodId: "usda-167746", grams: 30 }, // lemons
    ],
    method: [
      "Cook pepper, tomato and garlic in olive oil to a sofrito.",
      "Add rice, turmeric and 600 ml water; cook 12 minutes.",
      "Lay in the fish and prawns; cook 6 minutes; rest 10; serve with lemon and parsley.",
    ],
    timeMinutes: 50,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-bacalao-pilpil-w3",
    name: { en: "Bacalao al Pil Pil", hindi: "बाकालाओ अल पिल पिल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-174190", grams: 550 }, // cod
      { foodId: "usda-1104647", grams: 15 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171413", grams: 45 }, // olive oil
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Desalt the cod (soakings, stated); pat dry.",
      "Warm the olive oil with garlic and cayenne; poach the cod gently for 12 minutes, swirling the pan so the juices emulsify the oil into a sauce.",
      "Serve the cod under its pil-pil.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-merluza-salsa-verde-w3",
    name: { en: "Merluza en Salsa Verde", hindi: "मेर्लूज़ा एन साल्सा वेर्डे" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-333374", grams: 600 }, // haddock
      { foodId: "usda-170419", grams: 150 }, // peas
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170416", grams: 12 }, // parsley
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 20 }, // lemons
    ],
    method: [
      "Warm garlic in olive oil; add 200 ml water and most of the parsley; simmer 5 minutes.",
      "Add the haddock and peas; poach 7 minutes, shaking the pan to thicken the sauce.",
      "Serve with lemon and the rest of the parsley.",
    ],
    timeMinutes: 25,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-cacciatora-w3",
    name: { en: "Pollo alla Cacciatora", hindi: "पोलो अला काचियातोरा" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 650 }, // breast
      { foodId: "usda-170457", grams: 300 }, // tomatoes
      { foodId: "usda-170483", grams: 200 }, // drumstick pods
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-332791", grams: 40 }, // olives
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 16 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Brown the chicken in olive oil; set aside.",
      "Cook onion, peppers and garlic; add tomato and 200 ml water to a sauce.",
      "Return the chicken with the olives; braise 30 minutes; serve with parsley.",
    ],
    timeMinutes: 50,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-saltimbocca-chicken-w3",
    name: { en: "Saltimbocca di Pollo", hindi: "साल्तिम्बोका दी पोलो" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 600 }, // breast
      { foodId: "usda-168296", grams: 100 }, // cured
      { foodId: "usda-168936", grams: 30 }, // wheat flour
      { foodId: "usda-167746", grams: 30 }, // lemons
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 16 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Flatten the chicken; lay ham on each piece; dust with flour.",
      "Fry in olive oil, ham-side down first, 4 minutes a side.",
      "Add lemon and 60 ml water to the pan; reduce to a sauce; serve with parsley.",
    ],
    timeMinutes: 25,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-acquacotta-w3",
    name: { en: "Acquacotta", hindi: "अक्वाकोत्ता" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170457", grams: 300 }, // tomatoes
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170483", grams: 150 }, // drumstick pods
      { foodId: "usda-168462", grams: 150 }, // spinach
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-168013", grams: 120 }, // bread
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 12 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Cook onion, peppers, tomato and garlic in olive oil; add 600 ml water and spinach; simmer 20 minutes.",
      "Poach the eggs in the broth.",
      "Serve over the bread with parsley.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-panzanella-w3",
    name: { en: "Panzanella", hindi: "पान्ज़ानेला" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170457", grams: 600 }, // tomatoes
      { foodId: "usda-168013", grams: 200 }, // bread
      { foodId: "usda-2346406", grams: 150 }, // cucumber
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 20 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-167746", grams: 25 }, // lemons
    ],
    method: [
      "Tear the bread; soak briefly and squeeze (20 ml water).",
      "Toss with tomato, cucumber, onion and parsley.",
      "Dress with olive oil and lemon; rest 20 minutes.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-puttanesca-w3",
    name: { en: "Pasta alla Puttanesca", hindi: "पास्ता अला पुट्टानेस्का" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 280 }, // wheat flour
      { foodId: "usda-170457", grams: 400 }, // tomatoes
      { foodId: "usda-174183", grams: 40 }, // anchovy
      { foodId: "usda-332791", grams: 50 }, // olives
      { foodId: "usda-172238", grams: 20 }, // capers
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 16 }, // olive oil
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Roll the flour into noodles (the set's pasta form, stated); cook in 250 ml water per portion's share, boil in plenty of water and drain.",
      "Cook garlic, anchovy and cayenne in olive oil; add tomato, olives and capers to a sauce.",
      "Toss the pasta through; serve with parsley.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-aglio-olio-w3",
    name: { en: "Spaghetti Aglio e Olio", hindi: "स्पाघेटी आलियो ए ओलियो" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 300 }, // wheat flour
      { foodId: "usda-1104647", grams: 15 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-170416", grams: 8 }, // parsley
      { foodId: "usda-171413", grams: 35 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-325036", grams: 20 }, // parmesan
    ],
    method: [
      "Roll the flour into strands (the set's pasta form, stated); boil and drain, keeping a cup of the water.",
      "Fry garlic and cayenne gently in olive oil until gold.",
      "Toss pasta through with a splash of its water and the parsley; serve with parmesan.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-stifado-w3",
    name: { en: "Stifado", hindi: "स्तिफाडो" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 600 }, // grass-fed
      { foodId: "usda-790646", grams: 450 }, // onions
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-171413", grams: 16 }, // olive oil
      { foodId: "usda-173468", grams: 5 }, // salt
      { foodId: "usda-167746", grams: 20 }, // lemons
    ],
    method: [
      "Brown the beef in olive oil; add tomato, garlic, cinnamon, bay and 250 ml water.",
      "Add the onions whole (small onions, in the set's form).",
      "Simmer 60 minutes until the onions slump and the sauce thickens; finish with lemon.",
    ],
    timeMinutes: 75,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kleftiko-w3",
    name: { en: "Kleftiko", hindi: "क्लेफ्तिको" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-174370", grams: 600 }, // ground
      { foodId: "usda-2346401", grams: 400 }, // potatoes
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-2259796", grams: 80 }, // feta
      { foodId: "usda-167746", grams: 30 }, // lemons
      { foodId: "usda-171413", grams: 16 }, // olive oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Toss lamb, potato, tomato, onion and garlic with olive oil and lemon (ground lamb in the set's form, stated).",
      "Seal in a foil parcel with 100 ml water.",
      "Roast at 170°C for 80 minutes; open, scatter feta, and serve.",
    ],
    timeMinutes: 90,
    budgetTier: 3,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-moussaka-w3",
    name: { en: "Moussaka", hindi: "मूसाका" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2685577", grams: 600 }, // eggplant
      { foodId: "usda-174370", grams: 500 }, // ground
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170457", grams: 250 }, // tomatoes
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-330137", grams: 300 }, // yogurt
      { foodId: "usda-171287", grams: 120 }, // egg
      { foodId: "usda-325036", grams: 30 }, // parmesan
      { foodId: "usda-171413", grams: 20 }, // olive oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Salt and grill/fry the eggplant slices in olive oil.",
      "Cook lamb with onion, tomato and cinnamon to a dry masala.",
      "Layer eggplant and lamb; whisk yogurt, egg and parmesan; pour over.",
      "Bake at 180°C for 35 minutes until set and golden.",
    ],
    timeMinutes: 70,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "oven"],
  },
  {
    id: "dish-pastitsio-w3",
    name: { en: "Pastitsio", hindi: "पास्तित्सियो" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 280 }, // wheat flour
      { foodId: "usda-168608", grams: 450 }, // grass-fed
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-330137", grams: 350 }, // yogurt
      { foodId: "usda-171287", grams: 120 }, // egg
      { foodId: "usda-325036", grams: 30 }, // parmesan
      { foodId: "usda-322892", grams: 150 }, // milk
      { foodId: "usda-171413", grams: 16 }, // olive oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Shape and cook the pasta (tubes from the set's flour, stated); cook beef with onion, tomato and cinnamon.",
      "Whisk yogurt, milk, egg and parmesan to a béchamel.",
      "Layer pasta and beef; pour the béchamel over; bake at 180°C for 35 minutes.",
    ],
    timeMinutes: 65,
    budgetTier: 3,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-dolmades-cabbage-w3",
    name: { en: "Lahanodolmades", hindi: "लाहानोडोल्माडेस" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346407", grams: 500 }, // cabbage
      { foodId: "usda-168608", grams: 400 }, // grass-fed
      { foodId: "usda-2512381", grams: 120 }, // rice
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170416", grams: 8 }, // parsley
      { foodId: "usda-171287", grams: 120 }, // egg
      { foodId: "usda-167746", grams: 50 }, // lemons
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Blanch the cabbage leaves; mix beef, rice, onion and parsley; roll into parcels.",
      "Pack into a pot with 300 ml water; simmer 40 minutes.",
      "Whisk egg and lemon; temper with the pot liquor; pour over off the boil.",
    ],
    timeMinutes: 55,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-miso-soup-tofu-w3",
    name: { en: "Miso Soup with Tofu & Spinach", hindi: "मिसो सूप" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-172442", grams: 60 }, // miso
      { foodId: "usda-172448", grams: 250 }, // tofu
      { foodId: "usda-168462", grams: 150 }, // spinach
      { foodId: "usda-790646", grams: 40 }, // onions
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Simmer the spinach and onion in 800 ml water for 3 minutes.",
      "Add the tofu; warm through.",
      "Stir in the miso off the boil, miso never boils.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-nikujaga-w3",
    name: { en: "Nikujaga", hindi: "निकुजागा" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 300 }, // grass-fed
      { foodId: "usda-2346401", grams: 500 }, // potatoes
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-2258586", grams: 120 }, // carrots
      { foodId: "usda-2346400", grams: 100 }, // beans
      { foodId: "usda-334247", grams: 15 }, // sugars
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Sear the beef; add onion, potato and carrot.",
      "Add 300 ml water, sugar and salt; simmer 20 minutes.",
      "Add the beans; simmer 5 minutes; rest, nikujaga is better after it sits.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-gyudon-w3",
    name: { en: "Gyudon", hindi: "ग्यूडोन" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 450 }, // grass-fed
      { foodId: "usda-790646", grams: 300 }, // onions
      { foodId: "usda-2512381", grams: 280 }, // rice
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-334247", grams: 15 }, // sugars
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Cook the rice in 350 ml water.",
      "Simmer onion and beef with ginger, sugar and salt in a little water until glossy.",
      "Serve over rice with a soft egg on top.",
    ],
    timeMinutes: 25,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-shogayaki-w3",
    name: { en: "Shogayaki (Ginger Pork)", hindi: "शोगायाकी" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646168", grams: 550 }, // loin
      { foodId: "usda-169231", grams: 25 }, // ginger root
      { foodId: "usda-2346407", grams: 300 }, // cabbage
      { foodId: "usda-334247", grams: 12 }, // sugars
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
    ],
    method: [
      "Grate the ginger; mix with sugar, salt and 40 ml water for the glaze.",
      "Sear the pork in oil; pour in the glaze; cook until it shines.",
      "Serve over shredded cabbage.",
    ],
    timeMinutes: 20,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chawanmushi-w3",
    name: { en: "Chawanmushi", hindi: "चावानमुशी" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-171287", grams: 300 }, // egg
      { foodId: "usda-175179", grams: 150 }, // crustaceans
      { foodId: "usda-1750347", grams: 80 }, // mushrooms
      { foodId: "usda-168462", grams: 40 }, // spinach
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Whisk the eggs with 400 ml warm water and salt; strain.",
      "Divide the prawns, mushroom and spinach between cups; pour the custard over.",
      "Steam gently for 15 minutes until just set; serve warm.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-zosui-w3",
    name: { en: "Zosui (Japanese Rice Soup)", hindi: "ज़ोसुई" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2512381", grams: 120 }, // rice
      { foodId: "usda-171287", grams: 180 }, // egg
      { foodId: "usda-2258586", grams: 60 }, // carrots
      { foodId: "usda-168462", grams: 80 }, // spinach
      { foodId: "usda-1750347", grams: 60 }, // mushrooms
      { foodId: "usda-790646", grams: 40 }, // onions
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer rice, carrot, mushroom and onion in 650 ml water for 12 minutes.",
      "Add spinach; swirl in the eggs.",
      "Serve at once, steaming.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-onigiri-tuna-w3",
    name: { en: "Onigiri with Tuna", hindi: "ओनिगिरी" },
    category: "snack",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2512381", grams: 320 }, // rice
      { foodId: "usda-334194", grams: 180 }, // tuna
      { foodId: "usda-2259793", grams: 40 }, // yogurt
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-167746", grams: 10 }, // lemons
    ],
    method: [
      "Cook the rice in 250 ml water; season warm.",
      "Mix tuna with yogurt (the mayo stand-in) and lemon.",
      "Shape the rice into triangles around spoonfuls of tuna, with wet, salted hands.",
    ],
    timeMinutes: 20,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-saba-miso-w3",
    name: { en: "Saba Miso (Mackerel in Miso)", hindi: "साबा मिसो" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-175119", grams: 550 }, // mackerel
      { foodId: "usda-172442", grams: 50 }, // miso
      { foodId: "usda-169231", grams: 15 }, // ginger root
      { foodId: "usda-334247", grams: 10 }, // sugars
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Simmer ginger and onion in 200 ml water.",
      "Add the mackerel; simmer 8 minutes.",
      "Stir in miso and sugar off a hard boil; simmer 3 minutes; serve.",
    ],
    timeMinutes: 25,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kabocha-nimono-w3",
    name: { en: "Kabocha Nimono (Simmered Squash)", hindi: "काबोचा निमोनो" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168475", grams: 600 }, // squash
      { foodId: "usda-334247", grams: 12 }, // sugars
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Cut the squash into chunks, skin on.",
      "Simmer in 250 ml water with sugar and salt, covered, for 18 minutes.",
      "Rest in the liquor, nimono is served warm, not hot.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-agedashi-tofu-w3",
    name: { en: "Agedashi Tofu", hindi: "आगेदाशी टोफू" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-172448", grams: 500 }, // tofu
      { foodId: "usda-168936", grams: 30 }, // wheat flour
      { foodId: "usda-172442", grams: 30 }, // miso
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-790646", grams: 40 }, // onions
      { foodId: "usda-171025", grams: 18 }, // sunflower oil
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Dust the tofu in flour; fry in oil until golden.",
      "Simmer 250 ml water with miso and ginger for the broth.",
      "Pour the broth over the tofu; serve with onion (negi's stand-in, stated).",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-nasu-dengaku-w3",
    name: { en: "Nasu Dengaku (Miso Eggplant)", hindi: "नासु देंगाकु" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2685577", grams: 600 }, // eggplant
      { foodId: "usda-172442", grams: 50 }, // miso
      { foodId: "usda-334247", grams: 12 }, // sugars
      { foodId: "usda-2262073", grams: 10 }, // sesame butter
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
    ],
    method: [
      "Halve the eggplants; score and roast at 200°C with the oil for 20 minutes.",
      "Mix miso, sugar and sesame butter to a glaze; spread over the cut sides.",
      "Grill 3 minutes until bubbling.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "oven"],
  },
  {
    id: "dish-kimchi-jjigae-w3",
    name: { en: "Kimchi Jjigae", hindi: "किमची जिगे" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170392", grams: 400 }, // cabbage
      { foodId: "usda-172448", grams: 350 }, // tofu
      { foodId: "usda-2514745", grams: 200 }, // ground
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Simmer kimchi, pork and onion in 600 ml water for 20 minutes.",
      "Add tofu and garlic; simmer 8 minutes.",
      "Serve bubbling, with rice alongside.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-doenjang-jjigae-w3",
    name: { en: "Doenjang Jjigae", hindi: "दोएनजांग जिगे" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-172442", grams: 60 }, // miso
      { foodId: "usda-172448", grams: 300 }, // tofu
      { foodId: "usda-2685568", grams: 200 }, // squash
      { foodId: "usda-2346401", grams: 150 }, // potatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-168462", grams: 80 }, // spinach
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Simmer potato and onion in 600 ml water for 10 minutes.",
      "Add zucchini, tofu, garlic and chilli; stir in the miso off a hard boil.",
      "Add spinach for the last 2 minutes; serve.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-galbitang-style-w3",
    name: { en: "Galbitang-Style Beef Soup", hindi: "गाल्बितांग सूप" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 500 }, // grass-fed
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-1104647", grams: 12 }, // garlic
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-171287", grams: 60 }, // egg
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the beef in 750 ml water for 45 minutes, skimming; the broth must stay clear.",
      "Add onion, garlic and ginger; simmer 10 minutes.",
      "Serve with egg ribbons stirred in and pepper.",
    ],
    timeMinutes: 60,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-dakjuk-w3",
    name: { en: "Dakjuk (Korean Chicken Porridge)", hindi: "दाकजुक" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 450 }, // breast
      { foodId: "usda-2512381", grams: 180 }, // rice
      { foodId: "usda-1104647", grams: 15 }, // garlic
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-2258586", grams: 60 }, // carrots
      { foodId: "usda-790646", grams: 50 }, // onions
      { foodId: "usda-170150", grams: 8 }, // sesame seeds
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the chicken in 700 ml water for 25 minutes; shred it.",
      "Cook the rice in the broth, stirring, until it bursts into a porridge.",
      "Return the chicken with garlic, ginger and carrot; serve with sesame and a thread of oil.",
    ],
    timeMinutes: 45,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-bibimbap-w3",
    name: { en: "Bibimbap", hindi: "बीबिम्बाप" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2512381", grams: 280 }, // rice
      { foodId: "usda-168608", grams: 300 }, // grass-fed
      { foodId: "usda-2258586", grams: 120 }, // carrots
      { foodId: "usda-168462", grams: 150 }, // spinach
      { foodId: "usda-2685568", grams: 150 }, // squash
      { foodId: "usda-1750347", grams: 100 }, // mushrooms
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-2262073", grams: 15 }, // sesame butter
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-171025", grams: 14 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-334247", grams: 8 }, // sugars
    ],
    method: [
      "Cook the rice in 350 ml water.",
      "Cook each vegetable separately with garlic; sear the beef with sugar and salt.",
      "Arrange over the rice; top with fried eggs; mix at the table with sesame butter and cayenne (gochujang's stand-in, stated).",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-bulgogi-w3",
    name: { en: "Bulgogi", hindi: "बुलगोगी" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 550 }, // grass-fed
      { foodId: "usda-746773", grams: 150 }, // pears
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-334247", grams: 12 }, // sugars
      { foodId: "usda-2262073", grams: 12 }, // sesame butter
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Blend pear, garlic, ginger, sugar and salt to a marinade; coat the beef for 30 minutes.",
      "Sear in a fiercely hot pan with the onion, in batches.",
      "Serve with the sesame butter stirred through.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-dakgalbi-w3",
    name: { en: "Dakgalbi", hindi: "दाकगाल्बी" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 550 }, // breast
      { foodId: "usda-2346407", grams: 350 }, // cabbage
      { foodId: "usda-2346404", grams: 250 }, // sweet potatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170932", grams: 3 }, // pepper
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-334247", grams: 10 }, // sugars
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Mix cayenne, garlic, ginger, sugar and salt to a paste; coat the chicken.",
      "Stir-fry chicken, cabbage, sweet potato and onion in oil with 80 ml water, covered then dry, for 18 minutes.",
      "Serve sizzling from the pan.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kimchi-bokkeumbap-w3",
    name: { en: "Kimchi Bokkeumbap (Kimchi Fried Rice)", hindi: "किमची फ्राइड राइस" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2512381", grams: 280 }, // rice
      { foodId: "usda-170392", grams: 300 }, // cabbage
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-2514745", grams: 150 }, // ground
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 2 }, // salt
      { foodId: "usda-334247", grams: 5 }, // sugars
    ],
    method: [
      "Cook the rice in 60 ml less water than usual (stated: fried rice wants dry rice) and cool it.",
      "Fry pork, onion and kimchi in oil; add rice; fry until the edges crisp.",
      "Top with fried eggs; serve.",
    ],
    timeMinutes: 20,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-hobakjuk-w3",
    name: { en: "Hobakjuk (Squash Porridge)", hindi: "होबाकजुक" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168475", grams: 600 }, // squash
      { foodId: "usda-2512381", grams: 100 }, // rice
      { foodId: "usda-334247", grams: 15 }, // sugars
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Simmer the squash in 600 ml water until soft; blend smooth.",
      "Add the ground rice (juk flour, stated); cook, stirring, 12 minutes.",
      "Sweeten lightly; serve warm.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-cabbage-egg-cn-w3",
    name: { en: "Cabbage & Egg Stir-Fry", hindi: "पत्तागोभी अंडा स्टर-फ्राई" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346407", grams: 500 }, // cabbage
      { foodId: "usda-171287", grams: 360 }, // egg
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170106", grams: 3 }, // peppers
      { foodId: "usda-171025", grams: 14 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Scramble the eggs large and soft; set aside.",
      "Flash-fry cabbage, garlic and chillies in oil until the edges char slightly.",
      "Fold the eggs back; serve.",
    ],
    timeMinutes: 15,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-mapo-tofu-w3",
    name: { en: "Mapo Tofu", hindi: "मापो टोफू" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-172448", grams: 500 }, // tofu
      { foodId: "usda-2514745", grams: 200 }, // ground
      { foodId: "usda-170932", grams: 3 }, // pepper
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-171025", grams: 16 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Fry pork, garlic, ginger and cayenne in oil.",
      "Add 200 ml water; slide in the tofu; simmer 8 minutes.",
      "Finish with pepper; serve over rice.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-ganbian-beans-w3",
    name: { en: "Gan Bian Green Beans", hindi: "गान बियान बीन्स" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346400", grams: 550 }, // beans
      { foodId: "usda-2514745", grams: 80 }, // ground
      { foodId: "usda-170106", grams: 5 }, // peppers
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-171025", grams: 14 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Fry the beans in oil until blistered and wrinkled; set aside.",
      "Fry pork, chilli, garlic and ginger until crisp.",
      "Toss the beans back through; serve.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-yuxiang-eggplant-w3",
    name: { en: "Yu Xiang Eggplant", hindi: "यू शियांग बैंगन" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2685577", grams: 600 }, // eggplant
      { foodId: "usda-1104647", grams: 12 }, // garlic
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-334247", grams: 10 }, // sugars
      { foodId: "usda-167746", grams: 15 }, // lemons
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-171025", grams: 18 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Fry the eggplant in oil until soft and golden.",
      "Fry garlic, ginger and cayenne; add 80 ml water, sugar and lemon (vinegar's stand-in, stated) to a sauce.",
      "Fold in the eggplant; simmer 3 minutes.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-hot-sour-soup-w3",
    name: { en: "Hot and Sour Soup", hindi: "हॉट एंड सॉर सूप" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-172448", grams: 300 }, // tofu
      { foodId: "usda-1750347", grams: 150 }, // mushrooms
      { foodId: "usda-171287", grams: 120 }, // egg
      { foodId: "usda-170931", grams: 3 }, // pepper
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-2258586", grams: 60 }, // carrots
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer mushroom, carrot and tofu in 700 ml water for 10 minutes.",
      "Season with pepper, lemon (vinegar's stand-in, stated) and salt.",
      "Swirl in the eggs to ribbons; serve.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-yangzhou-fried-rice-w3",
    name: { en: "Yangzhou Fried Rice", hindi: "यांगझोउ फ्राइड राइस" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2512381", grams: 280 }, // rice
      { foodId: "usda-175179", grams: 200 }, // crustaceans
      { foodId: "usda-168296", grams: 100 }, // cured
      { foodId: "usda-171287", grams: 180 }, // egg
      { foodId: "usda-170419", grams: 100 }, // peas
      { foodId: "usda-2258586", grams: 60 }, // carrots
      { foodId: "usda-2346407", grams: 80 }, // cabbage
      { foodId: "usda-790646", grams: 50 }, // onions
      { foodId: "usda-171025", grams: 14 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Cook the rice in 300 ml water; cool it, fried rice is made with cold rice.",
      "Fry prawns, ham and egg in turns; set aside.",
      "Fry the rice with the vegetables; fold everything back; serve.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-steamed-fish-ginger-w3",
    name: { en: "Steamed Fish with Ginger", hindi: "स्टीम्ड फिश जिंजर" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2684444", grams: 600 }, // cod
      { foodId: "usda-169231", grams: 25 }, // ginger root
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 14 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Lay the cod on ginger and onion; steam 10 minutes.",
      "Heat the oil until smoking.",
      "Pour the oil over the fish and coriander (spring onion's stand-in, stated); serve.",
    ],
    timeMinutes: 20,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-bokchoy-garlic-w3",
    name: { en: "Bok Choy with Garlic", hindi: "बोक चॉय लहसुन" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2685572", grams: 550 }, // cabbage
      { foodId: "usda-1104647", grams: 12 }, // garlic
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Heat the oil; add garlic until gold.",
      "Add bok choy and 60 ml water; toss 3 minutes until wilted and bright.",
      "Serve at once.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-pai-huang-gua-w3",
    name: { en: "Pai Huang Gua (Smashed Cucumber)", hindi: "पाई हुआंग गुआ" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346406", grams: 550 }, // cucumber
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-2262073", grams: 10 }, // sesame butter
      { foodId: "usda-167746", grams: 20 }, // lemons
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-334247", grams: 5 }, // sugars
    ],
    method: [
      "Smash the cucumbers with the flat of a knife; tear into chunks; salt and rest 10 minutes.",
      "Drain; toss with garlic, lemon (vinegar's stand-in, stated), sugar and sesame butter.",
      "Chill; serve cold.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: ["fridge"],
    noCook: true,
  },
  {
    id: "dish-tudou-si-w3",
    name: { en: "Suanla Tudou Si (Sour Potato Shreds)", hindi: "सुआनला तुडोउ सी" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346401", grams: 550 }, // potatoes
      { foodId: "usda-170483", grams: 100 }, // drumstick pods
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-167746", grams: 25 }, // lemons
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cut the potato into matchsticks; rinse until the water runs clear.",
      "Flash-fry with pepper, garlic and chillies for 2 minutes, it must stay crisp.",
      "Finish with lemon (vinegar's stand-in, stated); serve.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-hong-shao-rou-w3",
    name: { en: "Hong Shao Rou-Style Pork", hindi: "होंग शाओ रोउ" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2514745", grams: 600 }, // ground
      { foodId: "usda-334247", grams: 35 }, // sugars
      { foodId: "usda-169231", grams: 15 }, // ginger root
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Melt the sugar in the oil to a deep caramel; sear the pork in it.",
      "Add ginger, onion, cinnamon and 250 ml water.",
      "Braise 45 minutes until the sauce is a dark glaze.",
    ],
    timeMinutes: 60,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-lions-head-w3",
    name: { en: "Lion's Head Meatballs", hindi: "लायन्स हेड मीटबॉल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2514745", grams: 550 }, // ground
      { foodId: "cnf-6304", grams: 450 }, // cabbage
      { foodId: "usda-169231", grams: 12 }, // ginger root
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-171287", grams: 60 }, // egg
      { foodId: "usda-168936", grams: 20 }, // wheat flour
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Mix pork, ginger, onion, egg and flour; form four large meatballs; sear in oil.",
      "Lay the cabbage in a pot with 400 ml water; set the meatballs on top.",
      "Braise 30 minutes; serve in the broth.",
    ],
    timeMinutes: 45,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-jiaozi-w3",
    name: { en: "Jiaozi (Pork & Cabbage Dumplings)", hindi: "जियाओज़ी" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 280 }, // wheat flour
      { foodId: "usda-2514745", grams: 400 }, // ground
      { foodId: "usda-2346407", grams: 300 }, // cabbage
      { foodId: "usda-169231", grams: 12 }, // ginger root
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 25 }, // lemons
      { foodId: "usda-170932", grams: 1 }, // pepper
    ],
    method: [
      "Knead the flour with 200 ml water to a soft dough; rest 30 minutes.",
      "Mix pork, cabbage (salted and squeezed), ginger, onion and garlic for the filling.",
      "Roll, fill and pleat 24 dumplings; boil until they float and swell; serve with lemon-cayenne.",
    ],
    timeMinutes: 50,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-congee-chicken-w3",
    name: { en: "Chicken Congee (Jook)", hindi: "चिकन कॉन्जी" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2512381", grams: 110 }, // rice
      { foodId: "usda-2646170", grams: 350 }, // breast
      { foodId: "usda-169231", grams: 15 }, // ginger root
      { foodId: "usda-790646", grams: 50 }, // onions
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-170931", grams: 1 }, // pepper
    ],
    method: [
      "Simmer rice and chicken in 800 ml water for 40 minutes, stirring, until the rice bursts into a porridge.",
      "Shred the chicken back in with ginger.",
      "Serve with onion, coriander, pepper and a thread of oil.",
    ],
    timeMinutes: 45,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-tom-yum-w3",
    name: { en: "Tom Yum Goong-Style Soup", hindi: "टॉम यम सूप" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-175179", grams: 400 }, // crustaceans
      { foodId: "usda-1750347", grams: 150 }, // mushrooms
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-169231", grams: 20 }, // ginger root
      { foodId: "usda-170106", grams: 6 }, // peppers
      { foodId: "usda-168156", grams: 40 }, // lime juice
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer ginger, chillies and tomato in 600 ml water for 8 minutes.",
      "Add mushrooms and prawns; cook 3 minutes.",
      "Finish with lime and coriander off the boil.",
    ],
    timeMinutes: 20,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-massaman-w3",
    name: { en: "Massaman Curry", hindi: "मासमान करी" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 550 }, // grass-fed
      { foodId: "usda-2346401", grams: 300 }, // potatoes
      { foodId: "usda-170172", grams: 350 }, // coconut milk
      { foodId: "usda-172430", grams: 60 }, // peanuts
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-167763", grams: 15 }, // tamarinds
      { foodId: "usda-334247", grams: 10 }, // sugars
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion and spices in coconut oil; add beef and sear.",
      "Add coconut milk, tamarind and 250 ml water; simmer 35 minutes.",
      "Add potato and peanuts; simmer 15 minutes.",
    ],
    timeMinutes: 55,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-green-curry-thai-w3",
    name: { en: "Thai Green Curry, Chicken", hindi: "थाई ग्रीन करी" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 500 }, // breast
      { foodId: "usda-170172", grams: 350 }, // coconut milk
      { foodId: "usda-2685577", grams: 200 }, // eggplant
      { foodId: "usda-170483", grams: 100 }, // drumstick pods
      { foodId: "usda-170497", grams: 15 }, // peppers
      { foodId: "usda-169997", grams: 12 }, // coriander (cilantro) leaves
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-168156", grams: 20 }, // lime juice
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-334247", grams: 6 }, // sugars
    ],
    method: [
      "Pound green chillies, coriander (roots and stems), garlic and ginger to a paste; fry in coconut oil.",
      "Add coconut milk and 150 ml water; simmer 5 minutes.",
      "Add chicken, eggplant and pepper; cook 12 minutes; finish with lime.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-som-tam-mamuang-w3",
    name: { en: "Som Tam Mamuang (Green Mango Salad)", hindi: "सोम ताम मामुआंग" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-169910", grams: 450 }, // mangos
      { foodId: "usda-2346400", grams: 150 }, // beans
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-172430", grams: 50 }, // peanuts
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-168156", grams: 40 }, // lime juice
      { foodId: "usda-334247", grams: 10 }, // sugars
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Cut the firm mango into matchsticks.",
      "Pound garlic and chillies; add beans and tomato; bruise lightly.",
      "Toss with mango, lime, sugar and peanuts; serve.",
    ],
    timeMinutes: 15,
    budgetTier: 2,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-khao-pad-w3",
    name: { en: "Khao Pad (Thai Fried Rice)", hindi: "खाओ पाड" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2512381", grams: 280 }, // rice
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-2646170", grams: 250 }, // breast
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-2685572", grams: 150 }, // cabbage
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-168156", grams: 25 }, // lime juice
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-334247", grams: 5 }, // sugars
    ],
    method: [
      "Cook the rice in 300 ml water; cool.",
      "Fry chicken, egg and vegetables in turns.",
      "Fry the rice through; serve with lime.",
    ],
    timeMinutes: 20,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-moo-ping-w3",
    name: { en: "Moo Ping (Thai Pork Skewers)", hindi: "मू पिंग" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646168", grams: 550 }, // loin
      { foodId: "usda-170172", grams: 100 }, // coconut milk
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-334247", grams: 12 }, // sugars
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Marinate pork strips in coconut milk, garlic, pepper, sugar and salt for 1 hour.",
      "Thread on skewers.",
      "Grill, turning and basting with the marinade, until charred at the edges; serve with coriander.",
    ],
    timeMinutes: 35,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-pla-rad-prik-w3",
    name: { en: "Pla Rad Prik (Fish in Chilli Sauce)", hindi: "प्ला राड प्रिक" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2684444", grams: 600 }, // cod
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-334247", grams: 15 }, // sugars
      { foodId: "usda-167763", grams: 15 }, // tamarinds
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 16 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Fry the cod in oil until crisp; set aside.",
      "Fry garlic and cayenne; add tamarind, sugar and 60 ml water to a glossy sauce.",
      "Pour over the fish; serve with coriander.",
    ],
    timeMinutes: 25,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-mango-sticky-rice-w3",
    name: { en: "Mango Sticky Rice", hindi: "मैंगो स्टिकी राइस" },
    category: "dessert",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2512381", grams: 250 }, // rice
      { foodId: "usda-170172", grams: 300 }, // coconut milk
      { foodId: "usda-169910", grams: 450 }, // mangos
      { foodId: "usda-334247", grams: 40 }, // sugars
      { foodId: "usda-173468", grams: 1 }, // salt
      { foodId: "usda-170150", grams: 6 }, // sesame seeds
    ],
    method: [
      "Cook the rice in 250 ml water; stir in the coconut milk, sugar and salt warm; rest 20 minutes.",
      "Slice the mango.",
      "Serve the rice with mango and sesame.",
    ],
    timeMinutes: 35,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-tub-tim-grob-w3",
    name: { en: "Tub Tim Grob-Style (Cassava Rubies)", hindi: "टब टिम ग्रॉब" },
    category: "dessert",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-169985", grams: 350 }, // cassava
      { foodId: "usda-170172", grams: 400 }, // coconut milk
      { foodId: "usda-334247", grams: 60 }, // sugars
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Cube the cassava; simmer in 200 ml water until just tender and translucent.",
      "Sweeten the coconut milk with sugar and salt; chill hard.",
      "Serve the cassava rubies in the cold coconut milk.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "fridge"],
  },
  {
    id: "dish-pho-ga-w3",
    name: { en: "Pho Ga-Style Chicken Noodle Soup", hindi: "फो गा सूप" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 450 }, // breast
      { foodId: "usda-168936", grams: 200 }, // wheat flour
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169231", grams: 20 }, // ginger root
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-169997", grams: 10 }, // coriander (cilantro) leaves
      { foodId: "usda-173475", grams: 6 }, // spearmint
      { foodId: "usda-168156", grams: 30 }, // lime juice
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Char the onion and ginger; simmer with chicken, cinnamon and cardamom in 800 ml water for 30 minutes; shred the chicken.",
      "Cook the noodles in the broth.",
      "Serve with herbs, lime and chilli.",
    ],
    timeMinutes: 45,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-bun-cha-w3",
    name: { en: "Bun Cha-Style Pork & Noodles", hindi: "बुन चा" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2514745", grams: 500 }, // ground
      { foodId: "usda-168936", grams: 200 }, // wheat flour
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-334247", grams: 15 }, // sugars
      { foodId: "usda-168156", grams: 40 }, // lime juice
      { foodId: "usda-169997", grams: 10 }, // coriander (cilantro) leaves
      { foodId: "usda-173475", grams: 6 }, // spearmint
      { foodId: "usda-2258586", grams: 80 }, // carrots
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Mix pork, garlic, sugar and salt; form small patties; grill until charred at the edges.",
      "Make a light broth of 300 ml water, lime and sugar.",
      "Serve patties and noodles in the broth with herbs and carrot.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-thit-kho-w3",
    name: { en: "Thit Kho (Caramel Pork & Egg)", hindi: "थित खो" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2514745", grams: 550 }, // ground
      { foodId: "usda-171287", grams: 360 }, // egg
      { foodId: "usda-170172", grams: 200 }, // coconut milk
      { foodId: "usda-334247", grams: 25 }, // sugars
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Boil the eggs; peel.",
      "Caramelise the sugar; sear the pork in it with garlic.",
      "Add coconut milk and 250 ml water; braise 35 minutes; add eggs for the last 10.",
    ],
    timeMinutes: 55,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-rau-muong-w3",
    name: { en: "Rau Muong Xao (Spinach Garlic Stir-Fry)", hindi: "राउ मुओंग" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168462", grams: 550 }, // spinach
      { foodId: "usda-1104647", grams: 12 }, // garlic
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Heat the oil until it smokes; add garlic.",
      "Add spinach and 50 ml water; toss 2 minutes.",
      "Serve at once.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-nasi-goreng-w3",
    name: { en: "Nasi Goreng", hindi: "नासी गोरेंग" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2512381", grams: 280 }, // rice
      { foodId: "usda-2646170", grams: 250 }, // breast
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-2346407", grams: 150 }, // cabbage
      { foodId: "usda-2258586", grams: 80 }, // carrots
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-334247", grams: 10 }, // sugars
      { foodId: "usda-171025", grams: 14 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-2346406", grams: 100 }, // cucumber
    ],
    method: [
      "Cook the rice in 300 ml water; cool.",
      "Fry chicken, vegetables and egg in turns.",
      "Fry the rice with garlic, cayenne and sugar; serve with cucumber and a fried egg.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-gado-gado-w3",
    name: { en: "Gado-Gado", hindi: "गाडो-गाडो" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346401", grams: 250 }, // potatoes
      { foodId: "usda-2346400", grams: 200 }, // beans
      { foodId: "usda-2346407", grams: 200 }, // cabbage
      { foodId: "usda-2258586", grams: 120 }, // carrots
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-172448", grams: 200 }, // tofu
      { foodId: "usda-324860", grams: 90 }, // peanut butter
      { foodId: "usda-168156", grams: 25 }, // lime juice
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-334247", grams: 8 }, // sugars
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Blanch the vegetables in 150 ml water in turns; boil the eggs; fry the tofu.",
      "Whisk peanut butter with warm water, lime, cayenne and sugar to a sauce.",
      "Arrange everything; pour the sauce over.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-sayur-lodeh-w3",
    name: { en: "Sayur Lodeh", hindi: "सायुर लोदेह" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-174272", grams: 250 }, // tempeh
      { foodId: "usda-2346407", grams: 200 }, // cabbage
      { foodId: "usda-2346400", grams: 150 }, // beans
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-170172", grams: 300 }, // coconut milk
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-330458", grams: 10 }, // coconut oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Fry ginger, garlic and cayenne in coconut oil; add turmeric.",
      "Add coconut milk and 250 ml water; simmer 5 minutes.",
      "Add tempeh and vegetables; cook 10 minutes.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-bakso-style-w3",
    name: { en: "Bakso-Style Meatball Soup", hindi: "बाकसो सूप" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 450 }, // grass-fed
      { foodId: "usda-2685572", grams: 200 }, // cabbage
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-790646", grams: 50 }, // onions
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Mix beef, garlic, ginger and salt; form small balls.",
      "Simmer in 650 ml water for 12 minutes.",
      "Add bok choy and onion; serve with pepper and a thread of oil.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-giniling-w3",
    name: { en: "Giniling na Baboy (Filipino Pork Picadillo)", hindi: "गिनिलिंग" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2514745", grams: 500 }, // ground
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-170419", grams: 120 }, // peas
      { foodId: "usda-2258586", grams: 80 }, // carrots
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry garlic and onion in oil; add the pork; cook until it fries in its own fat.",
      "Add tomato; cook to a sauce.",
      "Add potato, carrot, peas and 150 ml water; simmer 12 minutes.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-sinigang-w3",
    name: { en: "Sinigang na Baboy-Style (Pork Tamarind Soup)", hindi: "सिनिगांग" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2514745", grams: 400 }, // ground
      { foodId: "usda-167763", grams: 30 }, // tamarinds
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-2685568", grams: 200 }, // squash
      { foodId: "usda-2346400", grams: 150 }, // beans
      { foodId: "usda-168462", grams: 100 }, // spinach
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer pork, tomato and onion in 650 ml water for 25 minutes.",
      "Add tamarind, zucchini and beans; simmer 8 minutes.",
      "Add spinach; serve sour and hot.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-tinola-w3",
    name: { en: "Tinola (Chicken Ginger Soup)", hindi: "टिनोला" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 500 }, // breast
      { foodId: "usda-169231", grams: 25 }, // ginger root
      { foodId: "usda-2685568", grams: 250 }, // squash
      { foodId: "usda-168462", grams: 100 }, // spinach
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry ginger, garlic and onion in oil; add chicken; sear.",
      "Add 650 ml water; simmer 20 minutes.",
      "Add zucchini and spinach; serve.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-ensaladang-talong-w3",
    name: { en: "Ensaladang Talong (Eggplant Salad)", hindi: "एंसालाडांग तालोंग" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2685577", grams: 500 }, // eggplant
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-171287", grams: 180 }, // egg
      { foodId: "usda-167746", grams: 25 }, // lemons
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Roast the eggplants whole until collapsed; peel and chop coarse.",
      "Boil the eggs; chop.",
      "Toss eggplant, tomato, onion and egg with lemon and salt; serve at room temperature.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kare-kare-style-w3",
    name: { en: "Kare-Kare-Style Beef & Peanut Stew", hindi: "करे-करे स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 550 }, // grass-fed
      { foodId: "usda-324860", grams: 100 }, // peanut butter
      { foodId: "usda-2685577", grams: 200 }, // eggplant
      { foodId: "usda-2346400", grams: 150 }, // beans
      { foodId: "usda-2685572", grams: 150 }, // cabbage
      { foodId: "usda-2512381", grams: 40 }, // rice
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the beef in 350 ml water for 40 minutes.",
      "Stir in peanut butter and ground rice (thickener, stated) to a sauce.",
      "Add vegetables; simmer 10 minutes.",
    ],
    timeMinutes: 60,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-arroz-caldo-w3",
    name: { en: "Arroz Caldo", hindi: "अरोज़ काल्डो" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2512381", grams: 110 }, // rice
      { foodId: "usda-2646170", grams: 400 }, // breast
      { foodId: "usda-169231", grams: 20 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-171287", grams: 180 }, // egg
      { foodId: "usda-790646", grams: 50 }, // onions
      { foodId: "usda-167746", grams: 25 }, // lemons
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry ginger, garlic and onion in oil; add chicken; sear.",
      "Add rice and 750 ml water; cook 35 minutes to a porridge.",
      "Serve with egg and lemon.",
    ],
    timeMinutes: 45,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-bibingka-style-w3",
    name: { en: "Bibingka-Style Rice Cake", hindi: "बिबिंगका राइस केक" },
    category: "dessert",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2512381", grams: 250 }, // rice
      { foodId: "usda-170172", grams: 300 }, // coconut milk
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-334247", grams: 70 }, // sugars
      { foodId: "usda-328637", grams: 40 }, // cheddar
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Grind the soaked rice with coconut milk and 100 ml water to a batter; stir in egg, sugar and salt.",
      "Pour into a lined pan; scatter the cheddar over.",
      "Bake at 180°C for 30 minutes until set and golden; serve warm.",
    ],
    timeMinutes: 45,
    budgetTier: 3,
    enriched: false,
    equipment: ["oven", "mixer_grinder"],
  },
  {
    id: "dish-mujaddara-w3",
    name: { en: "Mujaddara", hindi: "मुजद्दरा" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2644283", grams: 220 }, // lentils
      { foodId: "usda-2512381", grams: 200 }, // rice
      { foodId: "usda-790646", grams: 350 }, // onions
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-171413", grams: 20 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the lentils in 450 ml water for 20 minutes.",
      "Add the rice and cumin; cook 15 minutes.",
      "Fry the onions in olive oil, slowly, until deep brown and crisp; pour over with their oil.",
    ],
    timeMinutes: 45,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-shorbat-adas-w3",
    name: { en: "Shorbat Adas with Noodles", hindi: "शोरबत अदस" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-174284", grams: 220 }, // lentils
      { foodId: "usda-168936", grams: 40 }, // wheat flour
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-2258586", grams: 60 }, // carrots
      { foodId: "usda-2346401", grams: 80 }, // potatoes
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171413", grams: 12 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 35 }, // lemons
    ],
    method: [
      "Simmer everything but the lemon and noodles in 700 ml water for 28 minutes; add the noodles (vermicelli from the set's flour, stated) for the last 5.",
      "Blend smooth.",
      "Serve with lemon and a thread of olive oil.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-ful-medames-w3",
    name: { en: "Ful Medames", hindi: "फूल मेडामेस" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168574", grams: 260 }, // beans
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171287", grams: 180 }, // egg
      { foodId: "usda-171413", grams: 16 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the fava beans in 300 ml water until they burst; mash half.",
      "Stir in tomato, onion, garlic and cumin; simmer 8 minutes.",
      "Serve with lemon, parsley, olive oil and chopped eggs.",
    ],
    timeMinutes: 40,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-koshari-w3",
    name: { en: "Koshari", hindi: "कोशारी" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2512381", grams: 200 }, // rice
      { foodId: "usda-2644283", grams: 180 }, // lentils
      { foodId: "usda-168936", grams: 120 }, // wheat flour
      { foodId: "usda-2644282", grams: 150 }, // chickpeas
      { foodId: "usda-170457", grams: 300 }, // tomatoes
      { foodId: "usda-790646", grams: 250 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171413", grams: 20 }, // olive oil
      { foodId: "usda-173468", grams: 5 }, // salt
      { foodId: "usda-167746", grams: 20 }, // lemons
    ],
    method: [
      "Cook rice and lentils together in 500 ml water; cook the pasta (short shapes from the set's flour, stated) separately.",
      "Cook tomato, garlic and cumin to a sauce; fry the onions crisp in olive oil.",
      "Layer rice-lentils, pasta and chickpeas; sauce over; onions over everything; lemon at the table.",
    ],
    timeMinutes: 50,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-musakhan-style-w3",
    name: { en: "Musakhan-Style Chicken & Onions", hindi: "मुसाखान स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 600 }, // breast
      { foodId: "usda-790646", grams: 500 }, // onions
      { foodId: "usda-168013", grams: 200 }, // bread
      { foodId: "usda-171413", grams: 35 }, // olive oil
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-167746", grams: 30 }, // lemons
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Cook the onions in olive oil, slowly, for 30 minutes until they collapse into a jam.",
      "Roast the chicken with the spices.",
      "Lay the bread down; onions over; chicken over; lemon at the table.",
    ],
    timeMinutes: 50,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-tabbouleh-w3",
    name: { en: "Tabbouleh", hindi: "तब्बूलेह" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170416", grams: 60 }, // parsley
      { foodId: "usda-170688", grams: 80 }, // bulgur
      { foodId: "usda-170457", grams: 300 }, // tomatoes
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-173475", grams: 10 }, // spearmint
      { foodId: "usda-167746", grams: 50 }, // lemons
      { foodId: "usda-171413", grams: 18 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Pour 80 ml boiling water over the bulgur; rest 15 minutes; drain well.",
      "Chop the parsley and mint fine, tabbouleh is chopped by hand.",
      "Toss with tomato, onion, lemon and olive oil; rest 10 minutes.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-fattoush-w3",
    name: { en: "Fattoush", hindi: "फत्तूश" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170457", grams: 300 }, // tomatoes
      { foodId: "usda-2346406", grams: 250 }, // cucumber
      { foodId: "usda-170095", grams: 60 }, // radish seeds
      { foodId: "usda-168013", grams: 120 }, // bread
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170416", grams: 8 }, // parsley
      { foodId: "usda-173475", grams: 6 }, // spearmint
      { foodId: "usda-167746", grams: 45 }, // lemons
      { foodId: "usda-171413", grams: 18 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Toast the bread until crisp; break into pieces.",
      "Chop the vegetables coarse.",
      "Toss everything with lemon and olive oil; serve before the bread softens.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kibbeh-style-w3",
    name: { en: "Kibbeh-Style Beef & Bulgur", hindi: "किब्बेह स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170688", grams: 220 }, // bulgur
      { foodId: "usda-168608", grams: 500 }, // grass-fed
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-2346394", grams: 30 }, // walnuts
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Grind half the beef with soaked bulgur, onion and spices to a paste (the shell).",
      "Fry the rest of the beef with onion, walnut and parsley (the filling).",
      "Form shells around the filling; bake at 190°C for 25 minutes.",
    ],
    timeMinutes: 45,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "oven", "mixer_grinder"],
  },
  {
    id: "dish-shish-tawook-w3",
    name: { en: "Shish Tawook", hindi: "शीश तावूक" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 600 }, // breast
      { foodId: "usda-2259793", grams: 120 }, // yogurt
      { foodId: "usda-1104647", grams: 12 }, // garlic
      { foodId: "usda-167746", grams: 30 }, // lemons
      { foodId: "usda-170457", grams: 60 }, // tomatoes
      { foodId: "usda-171413", grams: 12 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Marinate the chicken in yogurt, garlic, lemon, tomato and oil for 2 hours.",
      "Thread on skewers.",
      "Grill, turning, until charred at the edges.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-baba-ghanoush-w3",
    name: { en: "Baba Ghanoush", hindi: "बाबा गनूश" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2685577", grams: 550 }, // eggplant
      { foodId: "usda-2262073", grams: 60 }, // sesame butter
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Roast the eggplants whole over flame or at 230°C until blackened and collapsed.",
      "Scoop the flesh; chop with tahini, lemon and garlic.",
      "Serve with parsley and olive oil.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-muhammara-w3",
    name: { en: "Muhammara", hindi: "मुहम्मारा" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170483", grams: 450 }, // drumstick pods
      { foodId: "usda-2346394", grams: 120 }, // walnuts
      { foodId: "usda-168013", grams: 50 }, // bread
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-167746", grams: 30 }, // lemons
      { foodId: "usda-169640", grams: 8 }, // honey
      { foodId: "usda-171413", grams: 16 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Roast the peppers until blackened; peel.",
      "Blend with walnuts, bread, garlic, cayenne, lemon and honey to a coarse dip.",
      "Serve with olive oil over.",
    ],
    timeMinutes: 15,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-labneh-w3",
    name: { en: "Labneh", hindi: "लबनेह" },
    category: "raita",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-330137", grams: 500 }, // yogurt
      { foodId: "usda-173475", grams: 6 }, // spearmint
      { foodId: "usda-171413", grams: 12 }, // olive oil
      { foodId: "usda-173468", grams: 2 }, // salt
      { foodId: "usda-167746", grams: 10 }, // lemons
    ],
    method: [
      "Strain the yogurt in cloth overnight (stated: the dish is the straining) until it holds a spoon's mark.",
      "Spread on a plate; salt.",
      "Serve with mint, olive oil and lemon.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-manoushe-zaatar-style-w3",
    name: { en: "Manoushe, Herb & Sesame", hindi: "मानूशे" },
    category: "bread",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 280 }, // wheat flour
      { foodId: "usda-170150", grams: 25 }, // sesame seeds
      { foodId: "usda-170938", grams: 4 }, // thyme
      { foodId: "usda-171413", grams: 25 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-2346406", grams: 150 }, // cucumber
    ],
    method: [
      "Make a soft dough of flour, 80 ml water and salt; rest 30 minutes; roll thin.",
      "Mix thyme, sesame and olive oil to a paste; spread over.",
      "Bake at 230°C for 8 minutes; serve with tomato and cucumber.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-molokhia-style-w3",
    name: { en: "Molokhia-Style Greens Soup", hindi: "मोलोखिया स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168462", grams: 500 }, // spinach
      { foodId: "usda-2646170", grams: 300 }, // breast
      { foodId: "usda-1104647", grams: 15 }, // garlic
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171413", grams: 10 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 25 }, // lemons
    ],
    method: [
      "Simmer the chicken in 600 ml water for 20 minutes; shred it.",
      "Blend the spinach into the broth; simmer 5 minutes.",
      "Fry garlic and coriander in olive oil until gold; pour over (the ta'leya); serve with lemon.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-bamia-w3",
    name: { en: "Bamia (Okra Stew)", hindi: "बामिया" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-169260", grams: 500 }, // okra
      { foodId: "usda-168608", grams: 300 }, // grass-fed
      { foodId: "usda-170457", grams: 300 }, // tomatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171413", grams: 12 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 20 }, // lemons
    ],
    method: [
      "Brown the beef; add onion, garlic and tomato to a sauce with 250 ml water.",
      "Add the okra whole; braise 25 minutes without stirring much.",
      "Serve with lemon.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-harees-style-w3",
    name: { en: "Harees-Style Wheat & Chicken Porridge", hindi: "हरीस स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170284", grams: 200 }, // barley
      { foodId: "usda-2646170", grams: 450 }, // breast
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-171413", grams: 12 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer barley and chicken in 700 ml water for 60 minutes.",
      "Beat with a wooden spoon until it turns to a smooth porridge.",
      "Serve with cinnamon and olive oil.",
    ],
    timeMinutes: 70,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-machboos-w3",
    name: { en: "Chicken Machboos", hindi: "चिकन मचबूस" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 600 }, // breast
      { foodId: "usda-2512381", grams: 300 }, // rice
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171413", grams: 16 }, // olive oil
      { foodId: "usda-173468", grams: 5 }, // salt
      { foodId: "usda-167746", grams: 25 }, // lemons
    ],
    method: [
      "Brown the chicken in oil with the spices; add onion, tomato, garlic and ginger.",
      "Add rice and 500 ml water; cover and cook 20 minutes.",
      "Rest 10 minutes; serve with lemon.",
    ],
    timeMinutes: 55,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-umm-ali-style-w3",
    name: { en: "Umm Ali-Style Bread Pudding", hindi: "उम्म अली" },
    category: "dessert",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168013", grams: 250 }, // bread
      { foodId: "usda-322892", grams: 600 }, // milk
      { foodId: "usda-2346393", grams: 40 }, // almonds
      { foodId: "usda-2346394", grams: 30 }, // walnuts
      { foodId: "usda-170169", grams: 40 }, // coconut meat
      { foodId: "usda-334247", grams: 70 }, // sugars
      { foodId: "usda-170919", grams: 1 }, // cardamom
    ],
    method: [
      "Tear the bread into a baking dish; scatter nuts and coconut.",
      "Heat the milk with sugar and cardamom; pour over.",
      "Bake at 190°C for 20 minutes until golden and bubbling; serve warm.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-kunafa-style-w3",
    name: { en: "Kunafa-Style Cheese Bake", hindi: "कुनाफा स्टाइल" },
    category: "dessert",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 220 }, // wheat flour
      { foodId: "usda-329370", grams: 300 }, // mozzarella
      { foodId: "usda-322892", grams: 100 }, // milk
      { foodId: "usda-334247", grams: 90 }, // sugars
      { foodId: "usda-167746", grams: 10 }, // lemons
      { foodId: "usda-171314", grams: 35 }, // butter
      { foodId: "usda-2346394", grams: 20 }, // walnuts
    ],
    method: [
      "Work the flour and 80 ml water into fine strands (kataifi's stand-in, stated); toss in melted ghee.",
      "Press half into a pan; lay the mozzarella; cover with the rest.",
      "Bake at 190°C for 25 minutes; pour the lemon syrup (sugar, 100 ml water... the milk in the set's place, stated) over; scatter walnuts.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-basbousa-style-w3",
    name: { en: "Basbousa-Style Semolina Cake", hindi: "बसबूसा स्टाइल" },
    category: "dessert",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2003588", grams: 250 }, // flour
      { foodId: "usda-2259793", grams: 200 }, // yogurt
      { foodId: "usda-170169", grams: 50 }, // coconut meat
      { foodId: "usda-334247", grams: 130 }, // sugars
      { foodId: "usda-167746", grams: 15 }, // lemons
      { foodId: "usda-171314", grams: 30 }, // butter
      { foodId: "usda-2346393", grams: 20 }, // almonds
    ],
    method: [
      "Mix semolina, yogurt, coconut, ghee and half the sugar; rest 20 minutes; bake at 180°C for 30 minutes.",
      "Boil the rest of the sugar with 80 ml water and lemon to a syrup.",
      "Pour the syrup over the hot cake; scatter almonds; cool before cutting.",
    ],
    timeMinutes: 45,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "oven"],
  },
  {
    id: "dish-tamar-hindi-drink-w3",
    name: { en: "Tamar Hindi (Tamarind Drink)", hindi: "तमर हिंदी" },
    category: "drink",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-167763", grams: 60 }, // tamarinds
      { foodId: "usda-334247", grams: 45 }, // sugars
      { foodId: "usda-173475", grams: 4 }, // spearmint
    ],
    method: [
      "Soak the tamarind in 600 ml water for 1 hour; squeeze and strain.",
      "Sweeten to taste, it should stay properly sour.",
      "Serve very cold with mint.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-ghormeh-sabzi-style-w3",
    name: { en: "Ghormeh Sabzi-Style Herb Stew", hindi: "घोरमेह सब्ज़ी स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168462", grams: 400 }, // spinach
      { foodId: "usda-170416", grams: 40 }, // parsley
      { foodId: "usda-168608", grams: 400 }, // grass-fed
      { foodId: "usda-175193", grams: 180 }, // beans
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-167746", grams: 30 }, // lemons
      { foodId: "usda-171413", grams: 16 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry the spinach and parsley in olive oil until dark green and fragrant, the stew is the herbs.",
      "Brown the beef with onion and turmeric; add beans and 400 ml water.",
      "Add the herbs; simmer 40 minutes; finish with lemon.",
    ],
    timeMinutes: 60,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-gheimeh-style-w3",
    name: { en: "Gheimeh-Style Split Pea Stew", hindi: "घेयमेह स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-172436", grams: 200 }, // pigeon peas (red gram)
      { foodId: "usda-168608", grams: 400 }, // grass-fed
      { foodId: "usda-170457", grams: 250 }, // tomatoes
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-167746", grams: 25 }, // lemons
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Brown the beef with onion and turmeric; add tomato and 400 ml water; simmer 25 minutes.",
      "Add the toor; simmer 20 minutes.",
      "Fry the potato as thin sticks; crown the stew; finish with lemon.",
    ],
    timeMinutes: 55,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-fesenjan-style-w3",
    name: { en: "Fesenjan-Style Walnut Chicken", hindi: "फेसेंजन स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 550 }, // breast
      { foodId: "usda-2346394", grams: 180 }, // walnuts
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-167763", grams: 25 }, // tamarinds
      { foodId: "usda-334247", grams: 15 }, // sugars
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-171413", grams: 12 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Grind the walnuts fine; toast in a dry pan until fragrant.",
      "Brown the chicken with onion; add walnuts, tamarind, sugar, cinnamon and 300 ml water.",
      "Simmer 40 minutes to a dark, thick sauce.",
    ],
    timeMinutes: 55,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-tahdig-w3",
    name: { en: "Tahdig (Persian Crispy Rice)", hindi: "ताहदीग" },
    category: "rice",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2512381", grams: 320 }, // rice
      { foodId: "usda-330137", grams: 100 }, // yogurt
      { foodId: "usda-171287", grams: 60 }, // egg
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171413", grams: 20 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Parboil the rice in 400 ml water; drain.",
      "Mix a cup of the rice with yogurt, egg and turmeric; spread in the oiled pot; pile the rest over.",
      "Cover with a cloth-wrapped lid; cook on low for 35 minutes; invert onto a plate, the tahdig comes out as a golden disc.",
    ],
    timeMinutes: 45,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-ash-reshteh-style-w3",
    name: { en: "Ash Reshteh-Style Noodle Soup", hindi: "आश रेशतेह स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 120 }, // wheat flour
      { foodId: "usda-2644282", grams: 120 }, // chickpeas
      { foodId: "usda-175193", grams: 120 }, // beans
      { foodId: "usda-2644283", grams: 100 }, // lentils
      { foodId: "usda-168462", grams: 250 }, // spinach
      { foodId: "usda-170416", grams: 20 }, // parsley
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-2259793", grams: 100 }, // yogurt
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer beans and lentils in 650 ml water for 30 minutes.",
      "Add spinach, parsley and the noodles; cook 12 minutes.",
      "Serve with fried onion, turmeric oil and a spoon of yogurt.",
    ],
    timeMinutes: 50,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-abgoosht-style-w3",
    name: { en: "Abgoosht-Style Lamb & Chickpea Stew", hindi: "आबगूश्त स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-174370", grams: 500 }, // ground
      { foodId: "usda-2644282", grams: 200 }, // chickpeas
      { foodId: "usda-2346401", grams: 250 }, // potatoes
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-167746", grams: 25 }, // lemons
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Simmer lamb, chickpeas, potato, tomato and onion in 550 ml water with the spices for 60 minutes.",
      "Serve the broth first with bread.",
      "Mash the solids with lemon for the second course.",
    ],
    timeMinutes: 75,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-baghali-polo-style-w3",
    name: { en: "Baghali Polo-Style Fava Rice", hindi: "बाघाली पोलो" },
    category: "rice",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2512381", grams: 300 }, // rice
      { foodId: "usda-168574", grams: 250 }, // beans
      { foodId: "usda-170416", grams: 15 }, // parsley
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171413", grams: 16 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Parboil the rice in 450 ml water; drain.",
      "Layer rice and fava beans with parsley and onion.",
      "Cover and steam on low for 25 minutes; serve with the oil.",
    ],
    timeMinutes: 40,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-lubia-polo-w3",
    name: { en: "Lubia Polo (Green Bean Rice)", hindi: "लुबिया पोलो" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2512381", grams: 280 }, // rice
      { foodId: "usda-2346400", grams: 300 }, // beans
      { foodId: "usda-168608", grams: 350 }, // grass-fed
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171413", grams: 16 }, // olive oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Cook beef with onion, tomato and spices to a dry masala.",
      "Parboil the rice in 400 ml water; layer with the beans and beef.",
      "Steam covered on low for 25 minutes.",
    ],
    timeMinutes: 45,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-adas-polo-w3",
    name: { en: "Adas Polo (Lentil Rice)", hindi: "अदास पोलो" },
    category: "rice",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2512381", grams: 280 }, // rice
      { foodId: "usda-2644283", grams: 200 }, // lentils
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171413", grams: 16 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Cook lentils until just tender; parboil the rice in 450 ml water.",
      "Layer rice and lentils with spices; steam 20 minutes.",
      "Serve with fried onions and fried eggs.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-shirazi-salad-w3",
    name: { en: "Shirazi Salad", hindi: "शिराज़ी सलाद" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346406", grams: 350 }, // cucumber
      { foodId: "usda-170457", grams: 300 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-173475", grams: 6 }, // spearmint
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-171413", grams: 10 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Chop the cucumber, tomato and onion small and even.",
      "Dress with lemon, mint, olive oil and salt.",
      "Rest 10 minutes; serve cold.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-kuku-sabzi-style-w3",
    name: { en: "Kuku Sabzi-Style Herb Omelette", hindi: "कुकू सब्ज़ी स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-171287", grams: 420 }, // egg
      { foodId: "usda-168462", grams: 250 }, // spinach
      { foodId: "usda-170416", grams: 25 }, // parsley
      { foodId: "usda-2346394", grams: 40 }, // walnuts
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Whisk the eggs with the chopped herbs, walnut, onion and turmeric.",
      "Cook in olive oil in a covered pan on low for 12 minutes.",
      "Flip once (a plate helps); serve warm or cold.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kuku-sibzamini-w3",
    name: { en: "Kuku Sibzamini (Potato Kuku)", hindi: "कुकू सिब्ज़ामिनी" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346401", grams: 500 }, // potatoes
      { foodId: "usda-171287", grams: 360 }, // egg
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-171413", grams: 16 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Boil the potato in 80 ml water; mash coarse.",
      "Whisk with eggs, onion, turmeric and pepper.",
      "Cook in olive oil in a covered pan on low for 15 minutes; flip once; serve warm or cold.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-olivier-salad-w3",
    name: { en: "Salad Olivier, Persian Style", hindi: "सलाद ओलिविए" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346401", grams: 350 }, // potatoes
      { foodId: "usda-2646170", grams: 300 }, // breast
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-170419", grams: 120 }, // peas
      { foodId: "usda-2346406", grams: 120 }, // cucumber
      { foodId: "usda-330137", grams: 150 }, // yogurt
      { foodId: "usda-167746", grams: 20 }, // lemons
      { foodId: "usda-171413", grams: 10 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Boil the potato in 100 ml water; cook the chicken; boil the eggs.",
      "Chop everything to a small dice.",
      "Fold in yogurt, lemon and olive oil; chill; serve cold.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "fridge"],
  },
  {
    id: "dish-doogh-w3",
    name: { en: "Doogh (Mint Yogurt Drink)", hindi: "दूघ" },
    category: "drink",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2259793", grams: 350 }, // yogurt
      { foodId: "usda-173475", grams: 5 }, // spearmint
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Whisk the yogurt with 500 ml cold water and salt until frothy.",
      "Add the mint.",
      "Serve over ice if you have it.",
    ],
    timeMinutes: 5,
    budgetTier: 1,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-kefta-tagine-w3",
    name: { en: "Kefta Tagine with Egg", hindi: "केफ्ता ताजिन" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 500 }, // grass-fed
      { foodId: "usda-170457", grams: 400 }, // tomatoes
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Mix beef with onion, cumin and salt; form small balls.",
      "Cook tomato, garlic and cayenne in olive oil with 150 ml water to a sauce; add the balls; simmer 15 minutes.",
      "Crack the eggs over; cover until set; serve with parsley.",
    ],
    timeMinutes: 35,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chicken-tagine-w3",
    name: { en: "Chicken Tagine with Olives & Lemon", hindi: "चिकन ताजिन" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 600 }, // breast
      { foodId: "usda-332791", grams: 80 }, // olives
      { foodId: "usda-167746", grams: 50 }, // lemons
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 16 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Brown the chicken in olive oil; add onion, ginger and garlic.",
      "Add 200 ml water and turmeric; braise 30 minutes.",
      "Add olives and lemon; cook 8 minutes; serve with parsley.",
    ],
    timeMinutes: 50,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chermoula-fish-w3",
    name: { en: "Chermoula Fish", hindi: "चेर्मूला फिश" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2684442", grams: 600 }, // tilapia
      { foodId: "usda-170416", grams: 12 }, // parsley
      { foodId: "usda-169997", grams: 10 }, // coriander (cilantro) leaves
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Pound herbs, garlic, spices, lemon and oil to chermoula; coat the fish for 30 minutes.",
      "Bake at 190°C for 18 minutes.",
      "Serve with lemon.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-couscous-tfaya-w3",
    name: { en: "Couscous with Tfaya", hindi: "कूसकूस त्फाया" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-169699", grams: 280 }, // couscous
      { foodId: "usda-2644282", grams: 200 }, // chickpeas
      { foodId: "usda-790646", grams: 300 }, // onions
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-169640", grams: 15 }, // honey
      { foodId: "usda-2258586", grams: 120 }, // carrots
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Steam the couscous (or pour over 400 ml boiling water and rest, stated).",
      "Simmer chickpeas and carrot until tender.",
      "Fry the onions with cinnamon and honey until dark and sweet (the tfaya); serve over.",
    ],
    timeMinutes: 45,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-ojja-w3",
    name: { en: "Ojja (Tunisian Egg Stew)", hindi: "ओज्जा" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-171287", grams: 360 }, // egg
      { foodId: "usda-170457", grams: 400 }, // tomatoes
      { foodId: "usda-170483", grams: 200 }, // drumstick pods
      { foodId: "usda-168608", grams: 150 }, // grass-fed
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Cook peppers, tomato, garlic and spices in olive oil with 100 ml water to a thick sauce.",
      "Add the beef; cook 10 minutes.",
      "Poach the eggs in the sauce; serve with bread.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-brik-style-w3",
    name: { en: "Brik-Style Egg Parcels", hindi: "ब्रिक स्टाइल" },
    category: "snack",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 180 }, // wheat flour
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-334194", grams: 150 }, // tuna
      { foodId: "usda-172238", grams: 15 }, // capers
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171025", grams: 30 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-167746", grams: 20 }, // lemons
    ],
    method: [
      "Roll the dough paper-thin (80 ml water to the flour).",
      "Lay tuna, capers and parsley on each sheet; crack an egg in the centre; fold.",
      "Fry in oil until crisp, the yolk still soft; serve with lemon.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kamounia-w3",
    name: { en: "Kamounia (Cumin Beef Stew)", hindi: "कामूनिया" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 600 }, // grass-fed
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 3 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Brown the beef hard in olive oil.",
      "Add onion, garlic, tomato, cumin and 300 ml water.",
      "Simmer 50 minutes to a dark, thick stew.",
    ],
    timeMinutes: 60,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-jollof-w3",
    name: { en: "Jollof Rice with Chicken", hindi: "जोलोफ़ राइस" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2512381", grams: 300 }, // rice
      { foodId: "usda-2646170", grams: 500 }, // breast
      { foodId: "usda-170457", grams: 350 }, // tomatoes
      { foodId: "usda-170483", grams: 150 }, // drumstick pods
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-170938", grams: 1 }, // thyme
      { foodId: "usda-171025", grams: 16 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Blend tomato, pepper and onion to a base; fry in oil until it darkens and the oil rises.",
      "Brown the chicken; add the base and 450 ml water; simmer 15 minutes.",
      "Add the rice; cover and cook on low for 25 minutes; rest, jollof wants its smoky bottom.",
    ],
    timeMinutes: 50,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-waakye-w3",
    name: { en: "Waakye (Rice & Beans)", hindi: "वाक्ये" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2512381", grams: 250 }, // rice
      { foodId: "usda-173758", grams: 200 }, // cowpeas
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-171287", grams: 240 }, // egg
    ],
    method: [
      "Simmer the cowpeas in 500 ml water for 20 minutes.",
      "Add the rice and onion; cook 18 minutes.",
      "Serve with boiled eggs and a stew alongside.",
    ],
    timeMinutes: 45,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-groundnut-stew-w3",
    name: { en: "Groundnut Stew (Chicken & Peanut)", hindi: "ग्राउंडनट स्टू" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 550 }, // breast
      { foodId: "usda-324860", grams: 120 }, // peanut butter
      { foodId: "usda-170457", grams: 250 }, // tomatoes
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Brown the chicken; add onion, ginger and tomato; cook to a sauce.",
      "Whisk the peanut butter with 300 ml water; stir in.",
      "Simmer 25 minutes until the oil glistens.",
    ],
    timeMinutes: 45,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-egusi-style-w3",
    name: { en: "Egusi-Style Seed Stew", hindi: "एगुसी स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2515380", grams: 150 }, // pumpkin seeds (pepitas)
      { foodId: "usda-168608", grams: 400 }, // grass-fed
      { foodId: "usda-168462", grams: 250 }, // spinach
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-171025", grams: 14 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Grind the seeds fine; simmer the beef in 250 ml water for 25 minutes.",
      "Stir in the seed paste and tomato; simmer 10 minutes, it thickens like a sauce.",
      "Add spinach and onion; cook 5 minutes.",
    ],
    timeMinutes: 40,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-efo-riro-w3",
    name: { en: "Efo Riro (Spinach Stew)", hindi: "एफो रिरो" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168462", grams: 600 }, // spinach
      { foodId: "usda-168608", grams: 350 }, // grass-fed
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-170483", grams: 150 }, // drumstick pods
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-171025", grams: 16 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Blend tomato, pepper and onion; fry in oil until thick.",
      "Add the beef; cook 15 minutes.",
      "Add the spinach in handfuls with 150 ml water; cook 8 minutes.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-suya-w3",
    name: { en: "Suya (Spiced Beef Skewers)", hindi: "सूया" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 550 }, // grass-fed
      { foodId: "usda-172430", grams: 80 }, // peanuts
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-2346406", grams: 150 }, // cucumber
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Grind peanuts with cayenne, ginger and garlic to the suya spice; rub the beef strips.",
      "Thread and grill, turning, until charred at the edges.",
      "Serve with onion, tomato and cucumber.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-doro-wat-w3",
    name: { en: "Doro Wat", hindi: "डोरो वाट" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 600 }, // breast
      { foodId: "usda-790646", grams: 400 }, // onions
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-170932", grams: 3 }, // pepper
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-171025", grams: 16 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
      { foodId: "usda-167746", grams: 20 }, // lemons
    ],
    method: [
      "Cook the onions dry, low and slow, for 30 minutes to a sweet paste.",
      "Add oil, spices, garlic and ginger; fry dark.",
      "Add chicken and 200 ml water; simmer 25 minutes; add the boiled eggs; finish with lemon.",
    ],
    timeMinutes: 60,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-misir-wot-w3",
    name: { en: "Misir Wot (Ethiopian Lentils)", hindi: "मिसिर वॉट" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-174284", grams: 230 }, // lentils
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171025", grams: 14 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Cook the onion dry until sweet; add oil, garlic, ginger and cayenne.",
      "Add lentils and 450 ml water; simmer 25 minutes.",
      "Serve with injera-style flatbread or rice.",
    ],
    timeMinutes: 40,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-shiro-w3",
    name: { en: "Shiro Wat", hindi: "शिरो वाट" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-174288", grams: 200 }, // chickpea flour (besan)
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171025", grams: 14 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Whisk the besan into 450 ml water so no lumps form.",
      "Fry onion, garlic and cayenne in oil; add tomato.",
      "Pour in the besan; cook, stirring, 15 minutes to a thick stew.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-gomen-w3",
    name: { en: "Gomen (Ethiopian Greens)", hindi: "गोमेन" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2685574", grams: 600 }, // collards
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Shred the collards fine.",
      "Fry onion, garlic and ginger in oil; add the greens and 100 ml water.",
      "Braise 18 minutes until silky; serve with chilli.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-yassa-w3",
    name: { en: "Poulet Yassa", hindi: "पूलेट यासा" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 600 }, // breast
      { foodId: "usda-790646", grams: 400 }, // onions
      { foodId: "usda-167746", grams: 60 }, // lemons
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-171025", grams: 14 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Marinate the chicken in lemon, onion, garlic and cayenne for 2 hours.",
      "Brown the chicken; set aside; cook the onions in the same pan until soft and sweet.",
      "Return the chicken with 150 ml water and the bay leaf; braise 25 minutes.",
    ],
    timeMinutes: 50,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-mafe-w3",
    name: { en: "Mafé (Beef & Peanut Stew)", hindi: "माफे" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 500 }, // grass-fed
      { foodId: "usda-324860", grams: 110 }, // peanut butter
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-2258586", grams: 150 }, // carrots
      { foodId: "usda-2346404", grams: 150 }, // sweet potatoes
      { foodId: "usda-2346407", grams: 150 }, // cabbage
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Brown the beef; add onion and tomato; cook to a sauce.",
      "Whisk peanut butter with 300 ml water; stir in with the vegetables.",
      "Simmer 35 minutes.",
    ],
    timeMinutes: 55,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-thieboudienne-w3",
    name: { en: "Thieboudienne (Fish & Rice)", hindi: "थिएबूडियेन" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2684442", grams: 550 }, // tilapia
      { foodId: "usda-2512381", grams: 300 }, // rice
      { foodId: "usda-170457", grams: 300 }, // tomatoes
      { foodId: "usda-2346407", grams: 200 }, // cabbage
      { foodId: "usda-2258586", grams: 120 }, // carrots
      { foodId: "usda-2685577", grams: 150 }, // eggplant
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-167763", grams: 15 }, // tamarinds
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 16 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Fry the fish; set aside. Cook onion, tomato and garlic in the oil to a base.",
      "Add vegetables and 450 ml water; simmer 20 minutes; lift the vegetables out.",
      "Cook the rice in the liquor; serve rice, vegetables and fish together with tamarind.",
    ],
    timeMinutes: 55,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-red-red-w3",
    name: { en: "Red Red (Beans & Plantain)", hindi: "रेड रेड" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-173758", grams: 240 }, // cowpeas
      { foodId: "usda-170457", grams: 250 }, // tomatoes
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-2710818", grams: 400 }, // plantains
      { foodId: "usda-171025", grams: 22 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the cowpeas in 350 ml water until tender.",
      "Fry onion, ginger and tomato in oil to a red sauce; combine and simmer 10 minutes.",
      "Fry the underripe plantain (red red's ripe plantain is the overripe form, the set's underripe stands in, stated) until golden; serve together.",
    ],
    timeMinutes: 45,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-light-soup-w3",
    name: { en: "Ghana Light Soup with Fish", hindi: "घाना लाइट सूप" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2684442", grams: 550 }, // tilapia
      { foodId: "usda-170457", grams: 300 }, // tomatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169231", grams: 12 }, // ginger root
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Blend tomato, onion and ginger; simmer in 600 ml water for 15 minutes; strain if you want it truly light.",
      "Add the fish and chillies; poach 8 minutes.",
      "Serve with fufu-style dough or rice.",
    ],
    timeMinutes: 35,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-fufu-style-w3",
    name: { en: "Fufu-Style Cassava Dough", hindi: "फूफू स्टाइल" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-169985", grams: 600 }, // cassava
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Boil the cassava in 300 ml water until completely soft.",
      "Pound or mash hard, adding the cooking water, until smooth, elastic and lump-free.",
      "Shape into balls with wet hands; serve with a soup.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-pilau-w3",
    name: { en: "East African Pilau", hindi: "पिलाउ" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 500 }, // grass-fed
      { foodId: "usda-2512381", grams: 300 }, // rice
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-2346401", grams: 150 }, // potatoes
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 16 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Fry the onions dark in oil; add beef and spices; brown well.",
      "Add 450 ml water; simmer 20 minutes.",
      "Add rice and potato; cover and cook 18 minutes; rest 10.",
    ],
    timeMinutes: 45,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-ugali-sukuma-w3",
    name: { en: "Ugali with Sukuma Wiki", hindi: "उगाली सुकुमा विकी" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168867", grams: 280 }, // cornmeal
      { foodId: "usda-2685574", grams: 450 }, // collards
      { foodId: "usda-168608", grams: 300 }, // grass-fed
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Stir the cornmeal into 400 ml boiling water; cook, stirring hard, to a stiff dough (ugali).",
      "Fry beef, onion, garlic and tomato; add the collards; braise 12 minutes.",
      "Serve the greens over the ugali.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-matoke-style-w3",
    name: { en: "Matoke-Style Plantain Stew", hindi: "माटोके स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2710818", grams: 600 }, // plantains
      { foodId: "usda-168608", grams: 350 }, // grass-fed
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Brown the beef; add onion, garlic and tomato to a sauce.",
      "Add the plantain pieces and 300 ml water.",
      "Simmer 25 minutes until the plantain is soft and the sauce thick.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-bobotie-w3",
    name: { en: "Bobotie", hindi: "बोबोटी" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 550 }, // grass-fed
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-2710815", grams: 80 }, // apricot
      { foodId: "usda-168013", grams: 60 }, // bread
      { foodId: "usda-322892", grams: 200 }, // milk
      { foodId: "usda-171287", grams: 180 }, // egg
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-167746", grams: 15 }, // lemons
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry onion and beef with the spices; add chopped apricot, lemon and the bread soaked in half the milk.",
      "Press into a dish.",
      "Whisk egg and the rest of the milk; pour over; bake at 180°C for 30 minutes.",
    ],
    timeMinutes: 55,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "oven"],
  },
  {
    id: "dish-chakalaka-w3",
    name: { en: "Chakalaka", hindi: "चकालाका" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-175204", grams: 220 }, // beans
      { foodId: "usda-170483", grams: 200 }, // drumstick pods
      { foodId: "usda-2258586", grams: 150 }, // carrots
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-169231", grams: 6 }, // ginger root
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Fry onion, peppers, carrot and ginger in oil.",
      "Add tomato and cayenne; cook to a relish.",
      "Fold in the beans (canned in the set's form, stated); simmer 8 minutes; serve warm or cold.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-sosaties-w3",
    name: { en: "Sosaties (Lamb & Apricot Skewers)", hindi: "सोसाटीज़" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-174370", grams: 550 }, // ground
      { foodId: "usda-2710815", grams: 120 }, // apricot
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-167746", grams: 25 }, // lemons
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Marinate the lamb (ground in the set's form, shape around the skewers, stated) with spices, lemon and onion for 2 hours.",
      "Thread with apricot pieces.",
      "Grill, turning, until charred at the edges.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-pozole-style-w3",
    name: { en: "Pozole-Style Chicken Soup", hindi: "पोज़ोले स्टाइल सूप" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 550 }, // breast
      { foodId: "usda-2710826", grams: 300 }, // corn
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-2346407", grams: 150 }, // cabbage
      { foodId: "usda-170095", grams: 60 }, // radish seeds
      { foodId: "usda-167746", grams: 30 }, // lemons
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the chicken in 700 ml water for 30 minutes; shred it.",
      "Add corn, onion, garlic and cayenne; simmer 15 minutes.",
      "Serve with cabbage, radish sprouts (the set's radish form) and lemon.",
    ],
    timeMinutes: 50,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-pollo-salsa-verde-w3",
    name: { en: "Pollo en Salsa Verde", hindi: "पोलो एन साल्सा वेर्डे" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 600 }, // breast
      { foodId: "usda-170483", grams: 300 }, // drumstick pods
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-169997", grams: 15 }, // coriander (cilantro) leaves
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Blend peppers, tomato, onion, coriander and garlic to a green sauce; fry in oil.",
      "Add 200 ml water; simmer 10 minutes.",
      "Add the chicken; braise 20 minutes.",
    ],
    timeMinutes: 40,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-caldo-tlalpeno-w3",
    name: { en: "Caldo Tlalpeño", hindi: "काल्डो तलालपेन्यो" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 450 }, // breast
      { foodId: "usda-2644282", grams: 180 }, // chickpeas
      { foodId: "usda-2258586", grams: 120 }, // carrots
      { foodId: "usda-2346400", grams: 100 }, // beans
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171705", grams: 120 }, // avocados
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-168156", grams: 25 }, // lime juice
    ],
    method: [
      "Simmer chicken, chickpeas, carrot, beans and onion in 700 ml water for 30 minutes.",
      "Shred the chicken back in.",
      "Serve with avocado and lime.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-sopa-tarasca-w3",
    name: { en: "Sopa Tarasca", hindi: "सोपा तारास्का" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-173734", grams: 230 }, // beans
      { foodId: "usda-170457", grams: 250 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "cnf-3997", grams: 60 }, // tortilla
      { foodId: "usda-171705", grams: 100 }, // avocados
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer beans and tomato in 600 ml water for 30 minutes; blend smooth.",
      "Fry the tortilla strips crisp.",
      "Serve with avocado and the strips.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-ceviche-w3",
    name: { en: "Ceviche Clásico", hindi: "सेविचे" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2684442", grams: 550 }, // tilapia
      { foodId: "usda-168156", grams: 120 }, // lime juice
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-169997", grams: 10 }, // coriander (cilantro) leaves
      { foodId: "usda-2346404", grams: 250 }, // sweet potatoes
      { foodId: "usda-2710826", grams: 150 }, // corn
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cut the fish small; cover with lime juice and salt; cure 15 minutes until opaque.",
      "Add onion, chilli and coriander.",
      "Serve with boiled sweet potato and corn, the ceviche's proper plate.",
    ],
    timeMinutes: 20,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-aguachile-w3",
    name: { en: "Aguachile de Camarón", hindi: "आगुआचिले" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-175179", grams: 500 }, // crustaceans
      { foodId: "usda-168156", grams: 100 }, // lime juice
      { foodId: "usda-170497", grams: 10 }, // peppers
      { foodId: "usda-169997", grams: 10 }, // coriander (cilantro) leaves
      { foodId: "usda-2346406", grams: 250 }, // cucumber
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-171705", grams: 120 }, // avocados
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Blend lime, chillies, coriander and salt to the aguachile.",
      "Pour over the prawns and cucumber; rest 10 minutes.",
      "Serve cold at once.",
    ],
    timeMinutes: 15,
    budgetTier: 3,
    enriched: false,
    equipment: ["mixer_grinder"],
    noCook: true,
  },
  {
    id: "dish-pastor-style-w3",
    name: { en: "Tacos al Pastor-Style Pork", hindi: "टाकोस अल पास्टर स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646168", grams: 600 }, // loin
      { foodId: "usda-169124", grams: 250 }, // pineapple
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "cnf-3997", grams: 200 }, // tortilla
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-168156", grams: 30 }, // lime juice
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Marinate the pork in pineapple, cayenne, turmeric and garlic for 2 hours.",
      "Sear in a hot pan until charred at the edges; chop.",
      "Serve in corn tortillas with onion, coriander, pineapple and lime.",
    ],
    timeMinutes: 40,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-carnitas-style-w3",
    name: { en: "Carnitas-Style Pork", hindi: "कार्निटास स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2514745", grams: 650 }, // ground
      { foodId: "usda-746771", grams: 150 }, // oranges
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-322892", grams: 60 }, // milk
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Simmer the pork in 200 ml water with orange, onion, garlic, bay, cinnamon and milk for 60 minutes.",
      "Let the water evaporate; fry the pork in its own fat until crisp at the edges.",
      "Serve with tortillas and lime if liked.",
    ],
    timeMinutes: 75,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-birria-style-w3",
    name: { en: "Birria-Style Beef Stew", hindi: "बिरिया स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 650 }, // grass-fed
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170932", grams: 3 }, // pepper
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-167746", grams: 25 }, // lemons
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Blend tomato, onion, garlic and spices to a sauce; fry in oil.",
      "Add beef and 400 ml water; simmer 65 minutes until it shreds.",
      "Serve the beef with its broth, coriander and lemon.",
    ],
    timeMinutes: 80,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-chilaquiles-w3",
    name: { en: "Chilaquiles Rojos", hindi: "चिलाकिलेस" },
    category: "breakfast",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "cnf-3997", grams: 250 }, // tortilla
      { foodId: "usda-170457", grams: 350 }, // tomatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-329370", grams: 80 }, // mozzarella
      { foodId: "usda-330137", grams: 80 }, // yogurt
      { foodId: "usda-171025", grams: 14 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry the tortilla pieces crisp; cook tomato, onion and cayenne to a sauce with 150 ml water.",
      "Simmer the tortillas in the sauce for 3 minutes, they should soften, not dissolve.",
      "Top with fried eggs, mozzarella and yogurt (crema's stand-in, stated).",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-huevos-motulenos-w3",
    name: { en: "Huevos Motuleños", hindi: "हुएवोस मोतुलेन्योस" },
    category: "breakfast",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-171287", grams: 480 }, // egg
      { foodId: "cnf-3997", grams: 160 }, // tortilla
      { foodId: "usda-173734", grams: 180 }, // beans
      { foodId: "usda-170457", grams: 250 }, // tomatoes
      { foodId: "usda-170419", grams: 80 }, // peas
      { foodId: "usda-168296", grams: 80 }, // cured
      { foodId: "usda-2710843", grams: 200 }, // plantains
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-171025", grams: 14 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Cook tomato and onion to a sauce with 100 ml water.",
      "Fry the tortillas, the eggs and the overripe plantain.",
      "Serve eggs on tortillas over the beans, sauce over, with peas, ham and plantain.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-molletes-w3",
    name: { en: "Molletes", hindi: "मोयेतेस" },
    category: "breakfast",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168013", grams: 250 }, // bread
      { foodId: "usda-173734", grams: 220 }, // beans
      { foodId: "usda-329370", grams: 120 }, // mozzarella
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Mash the beans warm with salt; spread thick on the bread.",
      "Cover with mozzarella; grill until bubbling.",
      "Serve with a fresh tomato-onion salsa.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-esquites-w3",
    name: { en: "Esquites", hindi: "एस्कितेस" },
    category: "snack",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2710826", grams: 500 }, // corn
      { foodId: "usda-329370", grams: 60 }, // mozzarella
      { foodId: "usda-168156", grams: 40 }, // lime juice
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-330137", grams: 60 }, // yogurt
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer the corn in 150 ml water until tender; keep it in its liquor.",
      "Serve in cups with yogurt (mayo's stand-in, stated), mozzarella, lime and cayenne.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-tamales-style-w3",
    name: { en: "Tamales-Style Chicken Parcels", hindi: "तमालेस स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168867", grams: 300 }, // cornmeal
      { foodId: "usda-2646170", grams: 400 }, // breast
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-171025", grams: 35 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Beat cornmeal, oil, salt and 200 ml warm water to a soft dough.",
      "Cook chicken with tomato, onion and cayenne; shred into the sauce.",
      "Spread dough on parchment, fill, fold and steam 40 minutes.",
    ],
    timeMinutes: 60,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-rajas-con-crema-w3",
    name: { en: "Rajas con Crema", hindi: "राहास कॉन क्रेमा" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170483", grams: 500 }, // drumstick pods
      { foodId: "usda-169079", grams: 150 }, // cream
      { foodId: "usda-2710826", grams: 150 }, // corn
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Roast the peppers until blackened; peel and cut into rajas (strips).",
      "Soften onion and garlic in oil; add corn.",
      "Stir in the cream cheese and 60 ml water to a sauce; fold in the rajas; simmer 3 minutes.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-calabacitas-w3",
    name: { en: "Calabacitas", hindi: "कालाबासिटास" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2685568", grams: 450 }, // squash
      { foodId: "usda-2710826", grams: 180 }, // corn
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-329370", grams: 60 }, // mozzarella
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cook onion, zucchini, corn and tomato in oil with 80 ml water for 10 minutes.",
      "Scatter mozzarella; cover until it melts.",
      "Serve warm.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-frijoles-olla-w3",
    name: { en: "Frijoles de la Olla", hindi: "फ्रिहोलेस दे ला ओया" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-173734", grams: 250 }, // beans
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the beans overnight; simmer in 550 ml water with onion, garlic and bay for 45 minutes.",
      "Salt at the end.",
      "Serve brothy, with their liquor.",
    ],
    timeMinutes: 50,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-arroz-rojo-w3",
    name: { en: "Arroz Rojo", hindi: "अरोज़ रोहो" },
    category: "rice",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2512381", grams: 300 }, // rice
      { foodId: "usda-170457", grams: 250 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-2258586", grams: 80 }, // carrots
      { foodId: "usda-170419", grams: 80 }, // peas
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Blend tomato, onion and garlic; fry the rice in oil until golden.",
      "Add the blend and 400 ml water with carrot and peas.",
      "Cover and cook 18 minutes; rest 10.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-picadillo-mx-w3",
    name: { en: "Picadillo Mexicano", hindi: "पिकाडियो मेक्सिकानो" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 500 }, // grass-fed
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-2258586", grams: 120 }, // carrots
      { foodId: "usda-170419", grams: 100 }, // peas
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Brown the beef with onion and garlic.",
      "Add tomato; cook to a sauce.",
      "Add potato, carrot, peas and 150 ml water; simmer 15 minutes.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-albondigas-soup-w3",
    name: { en: "Caldo de Albóndigas", hindi: "काल्डो दे अल्बोंडिगास" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 450 }, // grass-fed
      { foodId: "usda-2512381", grams: 60 }, // rice
      { foodId: "usda-171287", grams: 60 }, // egg
      { foodId: "usda-2685568", grams: 200 }, // squash
      { foodId: "usda-2258586", grams: 120 }, // carrots
      { foodId: "usda-2346401", grams: 150 }, // potatoes
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Mix beef, rice, egg and salt; form small balls.",
      "Simmer tomato, onion, carrot and potato in 650 ml water for 15 minutes.",
      "Add meatballs and zucchini; simmer 12 minutes; serve with coriander.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-cochinita-style-w3",
    name: { en: "Cochinita Pibil-Style Pork", hindi: "कोचिनिटा स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2514745", grams: 600 }, // ground
      { foodId: "usda-746771", grams: 200 }, // oranges
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-167746", grams: 20 }, // lemons
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Marinate the pork in orange juice, garlic, spices and salt for 2 hours.",
      "Wrap in foil (banana leaf in the original, stated) with 150 ml water and the onion.",
      "Cook at 170°C for 60 minutes until it shreds; serve with lemon.",
    ],
    timeMinutes: 70,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-horchata-style-w3",
    name: { en: "Horchata-Style Rice & Almond Drink", hindi: "होर्चाटा स्टाइल" },
    category: "drink",
    servings: 2,
    cuisine: "international",
    lines: [
      { foodId: "usda-2512381", grams: 120 }, // rice
      { foodId: "usda-322892", grams: 250 }, // milk
      { foodId: "usda-2346393", grams: 35 }, // almonds
      { foodId: "usda-334247", grams: 50 }, // sugars
      { foodId: "usda-171320", grams: 1 }, // cinnamon
    ],
    method: [
      "Soak the rice and almonds in 500 ml water overnight; blend completely smooth with the cinnamon.",
      "Strain; stir in the milk and sugar.",
      "Serve over ice, very cold.",
    ],
    timeMinutes: 15,
    budgetTier: 2,
    enriched: false,
    equipment: ["mixer_grinder"],
    noCook: true,
  },
  {
    id: "dish-arepas-w3",
    name: { en: "Arepas with Cheese", hindi: "आरेपास" },
    category: "bread",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168867", grams: 300 }, // cornmeal
      { foodId: "usda-329370", grams: 150 }, // mozzarella
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
    ],
    method: [
      "Mix cornmeal, salt and 200 ml warm water to a soft dough; rest 10 minutes.",
      "Shape thick cakes; griddle in a little oil 6 minutes a side.",
      "Split and fill with mozzarella while hot.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-pabellon-w3",
    name: { en: "Pabellón Criollo", hindi: "पाबेयोन क्रियोलो" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 450 }, // grass-fed
      { foodId: "usda-173734", grams: 200 }, // beans
      { foodId: "usda-2512381", grams: 250 }, // rice
      { foodId: "usda-2710843", grams: 350 }, // plantains
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170483", grams: 100 }, // drumstick pods
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-171025", grams: 16 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Simmer the beef in 400 ml water until it shreds; cook it back with onion, pepper, tomato and cumin to a sauce.",
      "Cook the beans and the rice.",
      "Fry the overripe plantain until caramelised; serve all four together.",
    ],
    timeMinutes: 55,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-sancocho-style-w3",
    name: { en: "Sancocho-Style Root Stew", hindi: "सानकोचो स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 550 }, // breast
      { foodId: "usda-169985", grams: 300 }, // cassava
      { foodId: "usda-2710818", grams: 250 }, // plantains
      { foodId: "usda-2710826", grams: 200 }, // corn
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Simmer the chicken in 550 ml water for 25 minutes.",
      "Add cassava, plantain, corn and potato; simmer 25 minutes.",
      "Serve with coriander, sancocho is a soup and a stew at once.",
    ],
    timeMinutes: 55,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-ajiaco-w3",
    name: { en: "Ajiaco Santafereño", hindi: "अजियाको" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 550 }, // breast
      { foodId: "usda-2346401", grams: 400 }, // potatoes
      { foodId: "usda-2710826", grams: 250 }, // corn
      { foodId: "usda-172238", grams: 20 }, // capers
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-330137", grams: 80 }, // yogurt
      { foodId: "usda-171705", grams: 120 }, // avocados
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer chicken, potato and corn in 650 ml water for 35 minutes until the potato thickens the broth.",
      "Shred the chicken back in with capers.",
      "Serve with yogurt (crema's stand-in) and avocado.",
    ],
    timeMinutes: 50,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-bandeja-paisa-w3",
    name: { en: "Bandeja Paisa", hindi: "बांदेहा पाइसा" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-175193", grams: 220 }, // beans
      { foodId: "usda-168608", grams: 400 }, // grass-fed
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-2710843", grams: 300 }, // plantains
      { foodId: "usda-2512381", grams: 220 }, // rice
      { foodId: "usda-171705", grams: 150 }, // avocados
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-171025", grams: 16 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Cook the beans in 450 ml water until soft; season.",
      "Cook the rice; fry the beef, the eggs and the overripe plantain.",
      "Serve everything on one large plate with a tomato-onion hogao and avocado.",
    ],
    timeMinutes: 60,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-locro-style-w3",
    name: { en: "Locro-Style Squash & Bean Stew", hindi: "लोक्रो स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168475", grams: 450 }, // squash
      { foodId: "usda-175204", grams: 200 }, // beans
      { foodId: "usda-2710826", grams: 150 }, // corn
      { foodId: "usda-2346401", grams: 150 }, // potatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer squash, beans, corn and potato in 500 ml water for 40 minutes; mash a third for body.",
      "Fry onion and cayenne in oil; pour over (the locro's sofrito).",
      "Serve thick.",
    ],
    timeMinutes: 50,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-carbonada-w3",
    name: { en: "Carbonada Criolla", hindi: "कार्बोनाडा क्रियोला" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 500 }, // grass-fed
      { foodId: "usda-168475", grams: 300 }, // squash
      { foodId: "usda-2710826", grams: 150 }, // corn
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-2710815", grams: 60 }, // apricot
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Brown the beef; add onion and tomato to a sauce.",
      "Add squash, potato, corn, apricot and 400 ml water.",
      "Simmer 40 minutes, sweet and savoury together.",
    ],
    timeMinutes: 55,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-empanadas-beef-w3",
    name: { en: "Empanadas de Carne", hindi: "एम्पानाडास दे कार्ने" },
    category: "snack",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 280 }, // wheat flour
      { foodId: "usda-168608", grams: 400 }, // grass-fed
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-171287", grams: 120 }, // egg
      { foodId: "usda-332791", grams: 40 }, // olives
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-171025", grams: 35 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Cook beef with onion and spices to a dry filling; add chopped egg and olives.",
      "Make a dough of flour, 80 ml water, salt and a spoon of the oil; roll and cut rounds.",
      "Fill, seal, and fry (or bake) until golden.",
    ],
    timeMinutes: 45,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "oven"],
  },
  {
    id: "dish-feijoada-br-w3",
    name: { en: "Feijoada Brasileira", hindi: "फेइजोआदा ब्रासिलेइरा" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-173734", grams: 260 }, // beans
      { foodId: "usda-2514745", grams: 400 }, // ground
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-746771", grams: 150 }, // oranges
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the beans overnight; simmer in 550 ml water for 40 minutes.",
      "Brown the pork with onion and garlic; add to the beans with the bay.",
      "Simmer 25 minutes; serve with orange slices and rice.",
    ],
    timeMinutes: 70,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-moqueca-w3",
    name: { en: "Moqueca Baiana", hindi: "मोकेका बायाना" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2684442", grams: 600 }, // tilapia
      { foodId: "usda-170172", grams: 300 }, // coconut milk
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-170483", grams: 200 }, // drumstick pods
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-168156", grams: 30 }, // lime juice
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Layer fish, tomato, peppers and onion in a pot; season.",
      "Pour in coconut milk and 150 ml water; simmer 15 minutes without stirring.",
      "Serve with coriander and lime over rice.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-vatapa-style-w3",
    name: { en: "Vatapá-Style Shrimp & Peanut", hindi: "वातापा स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-175179", grams: 450 }, // crustaceans
      { foodId: "usda-324860", grams: 90 }, // peanut butter
      { foodId: "usda-170172", grams: 250 }, // coconut milk
      { foodId: "usda-168013", grams: 80 }, // bread
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169231", grams: 8 }, // ginger root
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the bread in the coconut milk; blend smooth.",
      "Fry onion and ginger; add the blend and peanut butter; simmer to a sauce.",
      "Add the prawns; cook 4 minutes; serve with coriander.",
    ],
    timeMinutes: 35,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-acaraje-style-w3",
    name: { en: "Acarajé-Style Cowpea Fritters", hindi: "अकाराजे स्टाइल" },
    category: "snack",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-173758", grams: 280 }, // cowpeas
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-175179", grams: 150 }, // crustaceans
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 40 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Soak the cowpeas; rub off the skins; blend with onion to a thick batter; whip in air.",
      "Fry spoonfuls in oil until deep golden.",
      "Split and fill with the prawns fried in cayenne oil.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-pao-de-queijo-style-w3",
    name: { en: "Pão de Queijo-Style Cheese Buns", hindi: "पाओ दे केइजो स्टाइल" },
    category: "snack",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-169985", grams: 300 }, // cassava
      { foodId: "usda-329370", grams: 180 }, // mozzarella
      { foodId: "usda-171287", grams: 120 }, // egg
      { foodId: "usda-322892", grams: 100 }, // milk
      { foodId: "usda-171025", grams: 20 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Grate the cassava fine (tapioca starch's stand-in, stated); squeeze dry.",
      "Mix with mozzarella, egg, milk, oil and salt to a soft dough.",
      "Roll balls; bake at 190°C for 20 minutes until puffed and golden.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-farofa-style-w3",
    name: { en: "Farofa-Style Toasted Cassava", hindi: "फारोफ़ा स्टाइल" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-169985", grams: 350 }, // cassava
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-171025", grams: 20 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Grate the cassava (farinha's stand-in, stated); squeeze very dry.",
      "Toast in oil with onion and garlic, stirring, until golden and crisp like sand.",
      "Serve as a sprinkle over beans and stews.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-galinhada-w3",
    name: { en: "Galinhada", hindi: "गालिन्याडा" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 550 }, // breast
      { foodId: "usda-2512381", grams: 280 }, // rice
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-170483", grams: 120 }, // drumstick pods
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170419", grams: 80 }, // peas
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 14 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Brown the chicken in oil; add onion, garlic, tomato and pepper.",
      "Add rice, turmeric and 450 ml water; cover and cook 18 minutes.",
      "Add peas; rest 10 minutes; serve with coriander.",
    ],
    timeMinutes: 45,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-ceviche-peruano-w3",
    name: { en: "Ceviche Peruano", hindi: "सेविचे पेरुआनो" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2684444", grams: 550 }, // cod
      { foodId: "usda-168156", grams: 130 }, // lime juice
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-2346404", grams: 250 }, // sweet potatoes
      { foodId: "usda-2710826", grams: 150 }, // corn
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Blend a little fish, lime, cayenne and coriander to the leche de tigre.",
      "Cure the cubed cod in it for 12 minutes with the onion.",
      "Serve with sweet potato and corn.",
    ],
    timeMinutes: 20,
    budgetTier: 3,
    enriched: false,
    equipment: ["mixer_grinder"],
    noCook: true,
  },
  {
    id: "dish-lomo-saltado-w3",
    name: { en: "Lomo Saltado", hindi: "लोमो साल्टाडो" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 550 }, // grass-fed
      { foodId: "usda-2346401", grams: 350 }, // potatoes
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-170457", grams: 250 }, // tomatoes
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 18 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 15 }, // lemons
    ],
    method: [
      "Fry the potato pieces until crisp; set aside.",
      "Sear the beef hard in a wok; add onion and tomato; toss 2 minutes.",
      "Add the potatoes, lemon (vinegar's stand-in) and coriander; serve over rice.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-papa-huancaina-w3",
    name: { en: "Papa a la Huancaína", hindi: "पापा आ ला हुआनकाइना" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346401", grams: 550 }, // potatoes
      { foodId: "usda-329370", grams: 150 }, // mozzarella
      { foodId: "usda-322892", grams: 150 }, // milk
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171287", grams: 180 }, // egg
      { foodId: "usda-332791", grams: 30 }, // olives
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Boil the potatoes in 100 ml water; slice thick.",
      "Blend mozzarella, milk, cayenne, turmeric and oil to a sauce; warm gently.",
      "Pour over the potatoes; serve with egg and olives.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-causa-style-w3",
    name: { en: "Causa-Style Potato & Tuna Terrine", hindi: "काउसा स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346401", grams: 550 }, // potatoes
      { foodId: "usda-334194", grams: 300 }, // tuna
      { foodId: "usda-168156", grams: 40 }, // lime juice
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-171705", grams: 200 }, // avocados
      { foodId: "usda-330137", grams: 80 }, // yogurt
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Boil the potato in 80 ml water; mash with lime, turmeric, oil and salt.",
      "Mix tuna with yogurt and onion.",
      "Layer potato, tuna, avocado, potato in a mould; chill; unmould and slice.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "fridge"],
  },
  {
    id: "dish-seco-de-cordero-w3",
    name: { en: "Seco de Cordero-Style Lamb", hindi: "सेको दे कोर्डेरो स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-174370", grams: 550 }, // ground
      { foodId: "usda-169997", grams: 25 }, // coriander (cilantro) leaves
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-2644281", grams: 180 }, // beans
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Blend coriander with a little water to a green paste.",
      "Brown the lamb; add onion, garlic and the paste with 300 ml water.",
      "Simmer 45 minutes; add the beans for the last 10.",
    ],
    timeMinutes: 60,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-parihuela-w3",
    name: { en: "Parihuela (Seafood Soup)", hindi: "पारिहुएला" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2684444", grams: 350 }, // cod
      { foodId: "usda-175179", grams: 300 }, // crustaceans
      { foodId: "usda-170457", grams: 250 }, // tomatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-168156", grams: 25 }, // lime juice
    ],
    method: [
      "Cook onion, tomato, garlic and cayenne in oil to a base.",
      "Add 600 ml water; simmer 10 minutes.",
      "Add fish and prawns; poach 6 minutes; serve with coriander and lime.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-quinoa-soup-w3",
    name: { en: "Sopa de Quinoa", hindi: "सोपा दे किनोआ" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168874", grams: 150 }, // quinoa
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-170419", grams: 80 }, // peas
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer quinoa, potato, carrot and onion in 650 ml water for 25 minutes.",
      "Add peas; cook 5 minutes.",
      "Serve with coriander.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-ropa-vieja-w3",
    name: { en: "Ropa Vieja", hindi: "रोपा विएहा" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 600 }, // grass-fed
      { foodId: "usda-170457", grams: 250 }, // tomatoes
      { foodId: "usda-170483", grams: 200 }, // drumstick pods
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-332791", grams: 40 }, // olives
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Simmer the beef in 350 ml water for 45 minutes; shred it.",
      "Cook onion, peppers, tomato and garlic to a sauce.",
      "Add the beef and olives; simmer 15 minutes.",
    ],
    timeMinutes: 70,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-moros-cristianos-w3",
    name: { en: "Moros y Cristianos", hindi: "मोरोस ई क्रिस्टियानोस" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-173734", grams: 220 }, // beans
      { foodId: "usda-2512381", grams: 280 }, // rice
      { foodId: "usda-170483", grams: 120 }, // drumstick pods
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the beans; simmer in 450 ml water for 25 minutes.",
      "Fry onion, pepper and garlic; add with the rice to the beans.",
      "Cover and cook 18 minutes; rest 10.",
    ],
    timeMinutes: 45,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-bacalaitos-w3",
    name: { en: "Bacalaítos (Salt Cod Fritters)", hindi: "बाकालाइतोस" },
    category: "snack",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-174190", grams: 300 }, // cod
      { foodId: "usda-168936", grams: 180 }, // wheat flour
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 35 }, // sunflower oil
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Desalt the cod (soakings, stated); flake it.",
      "Make a batter of flour, 120 ml water, garlic, coriander and cayenne; fold in the cod.",
      "Fry spoonfuls in oil until crisp and golden.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-mofongo-style-w3",
    name: { en: "Mofongo-Style Plantain Mash", hindi: "मोफोंगो स्टाइल" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2710818", grams: 600 }, // plantains
      { foodId: "usda-2514745", grams: 150 }, // ground
      { foodId: "usda-1104647", grams: 12 }, // garlic
      { foodId: "usda-171025", grams: 25 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Fry the underripe plantain pieces in oil until tender and golden.",
      "Cook the pork crisp; chop small.",
      "Mash plantain, pork and garlic together with salt (a pilón if you have one); serve mounded.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-tostones-w3",
    name: { en: "Tostones", hindi: "टोस्टोनेस" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2710818", grams: 600 }, // plantains
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-171025", grams: 35 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry thick plantain slices 3 minutes; take out and smash flat.",
      "Soak briefly in garlic salt water (20 ml).",
      "Fry again until crisp and golden; salt and serve.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-arroz-gandules-style-w3",
    name: { en: "Arroz con Gandules-Style (Rice & Cowpeas)", hindi: "अरोज़ कॉन गांडुलेस स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2512381", grams: 300 }, // rice
      { foodId: "usda-173758", grams: 200 }, // cowpeas
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-170483", grams: 120 }, // drumstick pods
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-332791", grams: 30 }, // olives
      { foodId: "usda-172238", grams: 10 }, // capers
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the cowpeas in 450 ml water for 20 minutes.",
      "Fry onion, pepper, garlic and tomato to a sofrito; add to the pot with the rice, olives and capers.",
      "Cover and cook 18 minutes; rest 10.",
    ],
    timeMinutes: 45,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-curry-goat-style-w3",
    name: { en: "Curry Goat-Style Lamb", hindi: "करी गोट स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-174370", grams: 600 }, // ground
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-171025", grams: 14 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Marinate the lamb in garlic, ginger and spices for 1 hour.",
      "Brown hard; add onion and 300 ml water.",
      "Simmer 50 minutes; add potato for the last 20.",
    ],
    timeMinutes: 65,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-callaloo-style-w3",
    name: { en: "Callaloo-Style Greens Soup", hindi: "कालालू स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168462", grams: 450 }, // spinach
      { foodId: "usda-169260", grams: 150 }, // okra
      { foodId: "usda-170172", grams: 150 }, // coconut milk
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer spinach, okra, onion and garlic in 550 ml water for 15 minutes.",
      "Blend half of it.",
      "Stir in coconut milk; serve with chilli.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-pepperpot-style-w3",
    name: { en: "Pepperpot-Style Beef & Cassava", hindi: "पेपरपॉट स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 600 }, // grass-fed
      { foodId: "usda-169985", grams: 300 }, // cassava
      { foodId: "usda-334247", grams: 20 }, // sugars
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Caramelise the sugar dark; brown the beef in it.",
      "Add onion, garlic, spices and 350 ml water.",
      "Simmer 45 minutes; add cassava for the last 20.",
    ],
    timeMinutes: 65,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-pelau-w3",
    name: { en: "Pelau (Trinidad Chicken & Rice)", hindi: "पेलाउ" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 550 }, // breast
      { foodId: "usda-2512381", grams: 280 }, // rice
      { foodId: "usda-173758", grams: 180 }, // cowpeas
      { foodId: "usda-170172", grams: 150 }, // coconut milk
      { foodId: "usda-334247", grams: 15 }, // sugars
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-170483", grams: 100 }, // drumstick pods
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Caramelise the sugar in the oil; brown the chicken in it.",
      "Add vegetables, cowpeas, coconut milk and 450 ml water; simmer 15 minutes.",
      "Add the rice; cover and cook 18 minutes.",
    ],
    timeMinutes: 50,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-doubles-style-w3",
    name: { en: "Doubles-Style Chickpea Flatbreads", hindi: "डबल्स स्टाइल" },
    category: "snack",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 250 }, // wheat flour
      { foodId: "usda-2644282", grams: 250 }, // chickpeas
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-2346406", grams: 100 }, // cucumber
      { foodId: "usda-171025", grams: 25 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the chickpeas in 250 ml water with onion, garlic and spices to a loose curry.",
      "Make a soft dough (150 ml water); roll small flatbreads; fry puffed in oil.",
      "Serve two breads per portion with chickpeas and cucumber between.",
    ],
    timeMinutes: 40,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-buljol-w3",
    name: { en: "Saltfish Buljol", hindi: "साल्टफिश बुलजोल" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-174190", grams: 350 }, // cod
      { foodId: "usda-170457", grams: 250 }, // tomatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170483", grams: 150 }, // drumstick pods
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 1 }, // salt
      { foodId: "usda-168156", grams: 25 }, // lime juice
    ],
    method: [
      "Desalt the cod (soakings, stated); boil 10 minutes; flake.",
      "Toss with tomato, onion, pepper and chilli.",
      "Dress with olive oil and lime; serve cold.",
    ],
    timeMinutes: 20,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-stew-peas-w3",
    name: { en: "Jamaican Stew Peas", hindi: "जमैकन स्टू पीज़" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-175193", grams: 230 }, // beans
      { foodId: "usda-170172", grams: 200 }, // coconut milk
      { foodId: "usda-168608", grams: 300 }, // grass-fed
      { foodId: "usda-168936", grams: 80 }, // wheat flour
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170938", grams: 1 }, // thyme
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer beans and beef in 450 ml water for 35 minutes.",
      "Add coconut milk, onion, garlic, thyme and chilli.",
      "Drop in small flour dumplings (spinners); simmer 12 minutes.",
    ],
    timeMinutes: 55,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-escovitch-w3",
    name: { en: "Escovitch Fish", hindi: "एस्कोविच फिश" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2684442", grams: 600 }, // tilapia
      { foodId: "usda-170483", grams: 200 }, // drumstick pods
      { foodId: "usda-2258586", grams: 120 }, // carrots
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-167746", grams: 50 }, // lemons
      { foodId: "usda-171025", grams: 16 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-334247", grams: 6 }, // sugars
    ],
    method: [
      "Fry the fish crisp in oil; set aside.",
      "Simmer the vegetables in 60 ml water with lemon and sugar for 3 minutes, they should stay crisp.",
      "Pour the pickling vegetables and liquor over the fish; rest 10 minutes.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-bammy-style-w3",
    name: { en: "Bammy-Style Cassava Bread", hindi: "बैमी स्टाइल" },
    category: "bread",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-169985", grams: 550 }, // cassava
      { foodId: "usda-170172", grams: 80 }, // coconut milk
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
    ],
    method: [
      "Grate the cassava; squeeze very dry; mix with salt.",
      "Press into flat cakes; cook dry in a pan 8 minutes a side.",
      "Soak briefly in coconut milk; fry in oil until golden.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-green-borscht-w3",
    name: { en: "Green Borscht (Zeleny Borscht)", hindi: "ग्रीन बोर्श्ट" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168462", grams: 400 }, // spinach
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-171287", grams: 180 }, // egg
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-2258586", grams: 60 }, // carrots
      { foodId: "usda-170416", grams: 10 }, // parsley
      { foodId: "usda-330137", grams: 80 }, // yogurt
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 20 }, // lemons
    ],
    method: [
      "Simmer potato, carrot and onion in 650 ml water for 15 minutes.",
      "Add spinach and parsley; simmer 5 minutes.",
      "Serve with chopped egg, yogurt and lemon.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-shchi-w3",
    name: { en: "Shchi (Russian Cabbage Soup)", hindi: "श्ची" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346407", grams: 450 }, // cabbage
      { foodId: "usda-168608", grams: 300 }, // grass-fed
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-330137", grams: 60 }, // yogurt
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the beef in 650 ml water for 30 minutes.",
      "Add cabbage, potato, carrot, onion and tomato; simmer 20 minutes.",
      "Serve with parsley and a spoon of yogurt.",
    ],
    timeMinutes: 45,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-solyanka-w3",
    name: { en: "Solyanka", hindi: "सोल्यांका" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 300 }, // grass-fed
      { foodId: "usda-168296", grams: 200 }, // cured
      { foodId: "usda-332791", grams: 50 }, // olives
      { foodId: "usda-172238", grams: 20 }, // capers
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-167746", grams: 35 }, // lemons
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-330137", grams: 60 }, // yogurt
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer beef and ham in 600 ml water for 25 minutes.",
      "Add tomato and onion; simmer 10 minutes.",
      "Serve with olives, capers, lemon and yogurt.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-ukha-w3",
    name: { en: "Ukha (Russian Fish Soup)", hindi: "उखा" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2684444", grams: 550 }, // cod
      { foodId: "usda-2346401", grams: 250 }, // potatoes
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170416", grams: 8 }, // parsley
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 25 }, // lemons
    ],
    method: [
      "Simmer potato, carrot and onion in 650 ml water with bay and pepper for 15 minutes.",
      "Add the fish; poach 8 minutes.",
      "Serve with parsley and lemon.",
    ],
    timeMinutes: 35,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-okroshka-kefir-w3",
    name: { en: "Okroshka with Kefir", hindi: "ओक्रोश्का" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "cnf-6999", grams: 600 }, // kefir
      { foodId: "usda-2346406", grams: 250 }, // cucumber
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-170095", grams: 80 }, // radish seeds
      { foodId: "usda-790646", grams: 50 }, // onions
      { foodId: "usda-170416", grams: 8 }, // parsley
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Boil the potato in 100 ml water and the eggs; chop everything small.",
      "Pour the kefir over; salt.",
      "Chill hard; serve very cold.",
    ],
    timeMinutes: 15,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "fridge"],
  },
  {
    id: "dish-kharcho-w3",
    name: { en: "Kharcho (Georgian Beef Soup)", hindi: "खार्चो" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 500 }, // grass-fed
      { foodId: "usda-2512381", grams: 100 }, // rice
      { foodId: "usda-2346394", grams: 50 }, // walnuts
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-167763", grams: 15 }, // tamarinds
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the beef in 600 ml water for 35 minutes.",
      "Add rice, tomato and onion; cook 15 minutes.",
      "Stir in walnuts, garlic, cayenne and tamarind; serve with coriander.",
    ],
    timeMinutes: 55,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-shkmeruli-w3",
    name: { en: "Shkmeruli (Chicken in Garlic Milk)", hindi: "श्कमेरुली" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 600 }, // breast
      { foodId: "usda-322892", grams: 300 }, // milk
      { foodId: "usda-1104647", grams: 20 }, // garlic
      { foodId: "usda-171025", grams: 14 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Roast or fry the chicken until deeply golden.",
      "Crush the garlic with salt; warm in the milk with 150 ml water, never boil.",
      "Pour the garlic milk over the chicken; rest 10 minutes; serve with bread.",
    ],
    timeMinutes: 40,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-satsivi-w3",
    name: { en: "Satsivi (Chicken in Walnut Sauce)", hindi: "सात्सिवी" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 600 }, // breast
      { foodId: "usda-2346394", grams: 180 }, // walnuts
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Poach the chicken in 300 ml water; keep the broth.",
      "Blend walnuts, onion, garlic and spices with the broth to a sauce; simmer 10 minutes.",
      "Pour over the chicken; chill; serve cold with coriander.",
    ],
    timeMinutes: 50,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder", "fridge"],
  },
  {
    id: "dish-lobio-w3",
    name: { en: "Lobio (Georgian Beans)", hindi: "लोबियो" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-175193", grams: 250 }, // beans
      { foodId: "usda-2346394", grams: 60 }, // walnuts
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-169997", grams: 10 }, // coriander (cilantro) leaves
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-167746", grams: 20 }, // lemons
    ],
    method: [
      "Soak the beans; simmer in 450 ml water until tender; mash a third in the pot.",
      "Fry onion, garlic and walnuts; stir in with the coriander.",
      "Serve with lemon, lobio is eaten warm with bread.",
    ],
    timeMinutes: 50,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-ajapsandali-w3",
    name: { en: "Ajapsandali", hindi: "अजापसंदाली" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2685577", grams: 500 }, // eggplant
      { foodId: "usda-170483", grams: 300 }, // drumstick pods
      { foodId: "usda-170457", grams: 300 }, // tomatoes
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-169997", grams: 10 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 14 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Fry eggplant and peppers in oil in turns.",
      "Cook onion, tomato and garlic to a sauce with 80 ml water.",
      "Combine with the potato; simmer 20 minutes; serve with coriander.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-pkhali-w3",
    name: { en: "Spinach Pkhali", hindi: "स्पिनाच प्खाली" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168462", grams: 500 }, // spinach
      { foodId: "usda-2346394", grams: 100 }, // walnuts
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-167746", grams: 20 }, // lemons
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Wilt the spinach in 60 ml water; squeeze completely dry; chop fine.",
      "Pound walnuts, garlic, coriander and onion; mix through.",
      "Form small balls; chill; serve with lemon.",
    ],
    timeMinutes: 20,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "fridge"],
  },
  {
    id: "dish-khachapuri-style-w3",
    name: { en: "Khachapuri-Style Cheese Bread", hindi: "खाचापुरी स्टाइल" },
    category: "bread",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 300 }, // wheat flour
      { foodId: "usda-329370", grams: 200 }, // mozzarella
      { foodId: "usda-2259796", grams: 100 }, // feta
      { foodId: "usda-171287", grams: 120 }, // egg
      { foodId: "usda-322892", grams: 80 }, // milk
      { foodId: "usda-171314", grams: 15 }, // butter
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Make a soft dough of flour, 100 ml water, milk and salt; rest 30 minutes; shape boats.",
      "Fill with mozzarella and feta.",
      "Bake at 220°C for 12 minutes; drop in the egg yolks and butter; serve, mixing the heart at the table.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-khinkali-style-w3",
    name: { en: "Khinkali-Style Beef Dumplings", hindi: "खिन्काली स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 300 }, // wheat flour
      { foodId: "usda-168608", grams: 450 }, // grass-fed
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Knead flour and 200 ml water to a stiff dough; rest 30 minutes.",
      "Mix beef, onion (with its juice), spices and coriander, the filling should be wet.",
      "Roll, fill and pleat with a stem; boil until they float and swell; serve with black pepper.",
    ],
    timeMinutes: 50,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-manti-w3",
    name: { en: "Manti (Lamb Dumplings)", hindi: "मांटी" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 300 }, // wheat flour
      { foodId: "usda-174370", grams: 450 }, // ground
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-330137", grams: 150 }, // yogurt
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Knead flour and 200 ml water; rest 30 minutes.",
      "Mix lamb, onion, cumin and pepper.",
      "Roll thin, fill, and pinch into purses; steam 25 minutes; serve with yogurt and cayenne oil.",
    ],
    timeMinutes: 50,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-plov-w3",
    name: { en: "Uzbek Plov", hindi: "उज़्बेक प्लोव" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-174370", grams: 550 }, // ground
      { foodId: "usda-2512381", grams: 320 }, // rice
      { foodId: "usda-2258586", grams: 350 }, // carrots
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-1104647", grams: 15 }, // garlic
      { foodId: "usda-170923", grams: 2 }, // cumin seed
      { foodId: "usda-2644282", grams: 100 }, // chickpeas
      { foodId: "usda-171025", grams: 25 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Fry lamb and onion in oil until dark; add carrot; cook to a zirvak.",
      "Add chickpeas, garlic heads' cloves and 500 ml water; simmer 20 minutes.",
      "Add rice; cook on low 25 minutes without stirring; rest; serve mounded.",
    ],
    timeMinutes: 60,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-lagman-w3",
    name: { en: "Lagman (Noodle Soup)", hindi: "लागमान" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 250 }, // wheat flour
      { foodId: "usda-168608", grams: 400 }, // grass-fed
      { foodId: "usda-170483", grams: 150 }, // drumstick pods
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-2346407", grams: 150 }, // cabbage
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Roll and cut the noodles; cook them separately.",
      "Fry beef and vegetables with spices; add 600 ml water; simmer 15 minutes.",
      "Serve the broth over the noodles.",
    ],
    timeMinutes: 45,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-beshbarmak-style-w3",
    name: { en: "Beshbarmak-Style Beef & Noodles", hindi: "बेशबारमाक स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 280 }, // wheat flour
      { foodId: "usda-168608", grams: 550 }, // grass-fed
      { foodId: "usda-790646", grams: 300 }, // onions
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Simmer the beef in 500 ml water with bay for 45 minutes.",
      "Roll the dough into broad sheets; cut wide noodles; cook in the broth.",
      "Serve noodles, beef and onions together with the broth poured over and pepper.",
    ],
    timeMinutes: 55,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-shashlik-w3",
    name: { en: "Shashlik (Lamb Skewers)", hindi: "शाशलिक" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-174370", grams: 600 }, // ground
      { foodId: "usda-790646", grams: 250 }, // onions
      { foodId: "usda-167746", grams: 30 }, // lemons
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Marinate the lamb (ground in the set's form, shape firmly around skewers, stated) in onion, lemon and pepper overnight if you can.",
      "Grill, turning, until charred at the edges.",
      "Serve with the marinated onions.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-lyulya-w3",
    name: { en: "Lyulya Kebab", hindi: "ल्यूल्या कबाब" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-174370", grams: 600 }, // ground
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-169997", grams: 10 }, // coriander (cilantro) leaves
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Knead lamb, onion, coriander and spices until sticky; chill.",
      "Shape long kebabs around skewers (or as patties).",
      "Grill until charred outside and juicy in; serve with tomato.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "fridge"],
  },
  {
    id: "dish-qutab-w3",
    name: { en: "Qutab (Herb Flatbreads)", hindi: "कुताब" },
    category: "bread",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 280 }, // wheat flour
      { foodId: "usda-168462", grams: 300 }, // spinach
      { foodId: "usda-170416", grams: 15 }, // parsley
      { foodId: "usda-169997", grams: 10 }, // coriander (cilantro) leaves
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-2259796", grams: 80 }, // feta
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Make a stiff dough (80 ml water); roll paper-thin rounds.",
      "Fill with chopped herbs, onion and feta; fold to half-moons.",
      "Toast on a dry pan 2 minutes a side; brush with a thread of oil.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-dovga-w3",
    name: { en: "Dovga (Yogurt & Herb Soup)", hindi: "दोव्गा" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2259793", grams: 450 }, // yogurt
      { foodId: "usda-2512381", grams: 60 }, // rice
      { foodId: "usda-2644282", grams: 120 }, // chickpeas
      { foodId: "usda-168462", grams: 150 }, // spinach
      { foodId: "usda-170416", grams: 10 }, // parsley
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-171287", grams: 60 }, // egg
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Whisk yogurt, egg and rice; add 450 ml water.",
      "Cook, stirring constantly in one direction, until it simmers, dovga must not split.",
      "Add chickpeas and herbs; cook 8 minutes; serve warm or cold.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-samsa-w3",
    name: { en: "Samsa (Baked Lamb Parcels)", hindi: "सामसा" },
    category: "snack",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 300 }, // wheat flour
      { foodId: "usda-174370", grams: 450 }, // ground
      { foodId: "usda-790646", grams: 250 }, // onions
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-171314", grams: 30 }, // butter
      { foodId: "usda-171287", grams: 60 }, // egg
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Make a dough of flour, 60 ml water, ghee and salt; rest; roll and layer with more ghee.",
      "Mix lamb, onion and spices raw, samsa filling cooks in the parcel.",
      "Form triangles; brush with egg; bake at 200°C for 25 minutes.",
    ],
    timeMinutes: 45,
    budgetTier: 2,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-shorpa-w3",
    name: { en: "Shorpa (Lamb Soup)", hindi: "शोरपा" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-174370", grams: 450 }, // ground
      { foodId: "usda-2346401", grams: 250 }, // potatoes
      { foodId: "usda-2258586", grams: 150 }, // carrots
      { foodId: "usda-170483", grams: 120 }, // drumstick pods
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the lamb in 650 ml water for 40 minutes, skimming.",
      "Add the vegetables; simmer 20 minutes.",
      "Serve with coriander.",
    ],
    timeMinutes: 55,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-achichuk-w3",
    name: { en: "Achichuk Salad", hindi: "अचिचुक सलाद" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170457", grams: 450 }, // tomatoes
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-169997", grams: 8 }, // coriander (cilantro) leaves
      { foodId: "usda-170497", grams: 3 }, // peppers
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Slice the tomatoes and onion as thin as you can.",
      "Toss with coriander, chilli and salt.",
      "Rest 5 minutes; serve.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-zurek-style-w3",
    name: { en: "Żurek-Style Sour Soup", hindi: "जुरेक स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 60 }, // wheat flour
      { foodId: "usda-168296", grams: 250 }, // cured
      { foodId: "usda-2346401", grams: 250 }, // potatoes
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-167746", grams: 35 }, // lemons
      { foodId: "usda-330137", grams: 60 }, // yogurt
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer ham, potato and onion in 550 ml water for 25 minutes.",
      "Whisk the flour in a little water; stir in with the lemon to a sour broth.",
      "Serve with boiled eggs and yogurt.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-bigos-w3",
    name: { en: "Bigos", hindi: "बिगोस" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346407", grams: 600 }, // cabbage
      { foodId: "usda-168608", grams: 350 }, // grass-fed
      { foodId: "usda-168296", grams: 200 }, // cured
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Brown the meats; add onion and cabbage.",
      "Add tomato, bay and 300 ml water.",
      "Simmer 60 minutes on low, bigos is a slow dish.",
    ],
    timeMinutes: 70,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-golabki-w3",
    name: { en: "Gołąbki (Polish Cabbage Rolls)", hindi: "गोलाबकी" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346407", grams: 500 }, // cabbage
      { foodId: "usda-168608", grams: 450 }, // grass-fed
      { foodId: "usda-2512381", grams: 150 }, // rice
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170457", grams: 300 }, // tomatoes
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Blanch the leaves; mix beef, rice and onion; roll parcels.",
      "Pack into a pot; pour tomato, garlic and 300 ml water over.",
      "Simmer 45 minutes; serve with parsley.",
    ],
    timeMinutes: 60,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-pierogi-ruskie-w3",
    name: { en: "Pierogi Ruskie", hindi: "पिएरोगी रुस्किए" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 300 }, // wheat flour
      { foodId: "usda-2346401", grams: 350 }, // potatoes
      { foodId: "usda-2346384", grams: 200 }, // cottage cheese
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-171025", grams: 16 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-170931", grams: 1 }, // pepper
    ],
    method: [
      "Boil and mash the potato; mix with cottage cheese, salt and pepper.",
      "Knead flour and 200 ml water; roll, cut and fill; pinch tight.",
      "Boil until they float; serve under onions fried in oil.",
    ],
    timeMinutes: 50,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-placki-w3",
    name: { en: "Placki Ziemniaczane (Potato Pancakes)", hindi: "प्लात्स्की" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346401", grams: 600 }, // potatoes
      { foodId: "usda-171287", grams: 120 }, // egg
      { foodId: "usda-168936", grams: 40 }, // wheat flour
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-171688", grams: 120 }, // apples
      { foodId: "usda-171025", grams: 30 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-334247", grams: 8 }, // sugars
    ],
    method: [
      "Grate potato and onion; squeeze dry.",
      "Mix with egg, flour and salt.",
      "Fry flat pancakes in oil until crisp and lacy; serve with apple and a dusting of sugar, the Polish sweet way.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-schabowy-w3",
    name: { en: "Kotlet Schabowy", hindi: "कोतलेत शाबोवी" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646168", grams: 600 }, // loin
      { foodId: "usda-168936", grams: 60 }, // wheat flour
      { foodId: "usda-171287", grams: 120 }, // egg
      { foodId: "usda-168013", grams: 80 }, // bread
      { foodId: "usda-171025", grams: 25 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-167746", grams: 25 }, // lemons
      { foodId: "usda-2346406", grams: 200 }, // cucumber
    ],
    method: [
      "Pound the pork thin; season.",
      "Flour, egg, then crumbs (the bread, crumbed); fry in oil until deep golden.",
      "Serve with lemon and cucumber.",
    ],
    timeMinutes: 25,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-zupa-pomidorowa-w3",
    name: { en: "Zupa Pomidorowa (Tomato Soup with Rice)", hindi: "ज़ुपा पोमिडोरोवा" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170457", grams: 600 }, // tomatoes
      { foodId: "usda-2512381", grams: 80 }, // rice
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-2258586", grams: 60 }, // carrots
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-330137", grams: 80 }, // yogurt
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-334247", grams: 5 }, // sugars
    ],
    method: [
      "Simmer tomato, onion and carrot in 600 ml water for 20 minutes; blend.",
      "Add the rice; cook 12 minutes.",
      "Serve with yogurt and parsley.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-grochowka-style-w3",
    name: { en: "Grochówka-Style Pea Soup", hindi: "ग्रोचूवका स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-172436", grams: 230 }, // pigeon peas (red gram)
      { foodId: "usda-168296", grams: 150 }, // cured
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer toor, ham, potato, carrot and onion in 600 ml water for 40 minutes.",
      "Mash a ladleful for body.",
      "Serve thick with garlic.",
    ],
    timeMinutes: 50,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-mizeria-w3",
    name: { en: "Mizeria (Cucumber Salad)", hindi: "मिज़ेरिया" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346406", grams: 500 }, // cucumber
      { foodId: "usda-330137", grams: 150 }, // yogurt
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-167746", grams: 15 }, // lemons
      { foodId: "usda-173468", grams: 2 }, // salt
      { foodId: "usda-334247", grams: 4 }, // sugars
    ],
    method: [
      "Slice the cucumber thin; salt and rest 10 minutes; squeeze.",
      "Fold in yogurt, parsley, lemon and a pinch of sugar.",
      "Serve cold.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-gulyas-w3",
    name: { en: "Gulyás (Hungarian Goulash)", hindi: "गुल्याश" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 550 }, // grass-fed
      { foodId: "usda-2346401", grams: 300 }, // potatoes
      { foodId: "usda-790646", grams: 250 }, // onions
      { foodId: "usda-170483", grams: 150 }, // drumstick pods
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-171025", grams: 14 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Cook the onion in oil until sweet; add cayenne off the heat.",
      "Add beef, tomato, pepper and 400 ml water; simmer 45 minutes.",
      "Add potato; simmer 20 minutes.",
    ],
    timeMinutes: 70,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-halaszle-w3",
    name: { en: "Halászlé (Fisherman's Soup)", hindi: "हालासले" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2684444", grams: 600 }, // cod
      { foodId: "usda-790646", grams: 250 }, // onions
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer onion and tomato in 600 ml water for 20 minutes; blend.",
      "Add cayenne and the fish; poach 10 minutes.",
      "Serve burning hot.",
    ],
    timeMinutes: 40,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-lecso-w3",
    name: { en: "Lecsó", hindi: "लेचो" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170483", grams: 550 }, // drumstick pods
      { foodId: "usda-170457", grams: 350 }, // tomatoes
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 14 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cook onion and peppers in oil for 15 minutes.",
      "Add tomato; cook to a thick stew.",
      "Stir in the eggs until just set; serve with bread.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-rakott-krumpli-w3",
    name: { en: "Rakott Krumpli", hindi: "राकोत्त क्रुम्पली" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346401", grams: 600 }, // potatoes
      { foodId: "usda-171287", grams: 300 }, // egg
      { foodId: "usda-168296", grams: 200 }, // cured
      { foodId: "usda-330137", grams: 250 }, // yogurt
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Boil the potatoes in 100 ml water and the eggs; slice both.",
      "Layer potato, egg, ham and onion with yogurt between.",
      "Bake at 180°C for 30 minutes until golden.",
    ],
    timeMinutes: 55,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "oven"],
  },
  {
    id: "dish-svickova-style-w3",
    name: { en: "Svíčková-Style Beef in Vegetable Sauce", hindi: "स्वीचकोवा स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 550 }, // grass-fed
      { foodId: "usda-2258586", grams: 250 }, // carrots
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-169079", grams: 120 }, // cream
      { foodId: "usda-167746", grams: 20 }, // lemons
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-334247", grams: 6 }, // sugars
    ],
    method: [
      "Brown the beef; add carrot, onion, bay and 300 ml water; braise 50 minutes.",
      "Blend the vegetables and liquor smooth; stir in the cream cheese, lemon and sugar.",
      "Slice the beef; serve under the sauce with bread dumplings if liked.",
    ],
    timeMinutes: 70,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-cesnecka-w3",
    name: { en: "Česnečka (Garlic Soup)", hindi: "चेसनेचका" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-1104647", grams: 25 }, // garlic
      { foodId: "usda-2346401", grams: 250 }, // potatoes
      { foodId: "usda-168013", grams: 100 }, // bread
      { foodId: "usda-328637", grams: 60 }, // cheddar
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer garlic, potato and bay in 600 ml water for 20 minutes.",
      "Toast the bread with cheddar.",
      "Serve the soup poured over the toasts.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-halusky-style-w3",
    name: { en: "Bryndzové Halušky-Style Dumplings", hindi: "हालुश्की स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346401", grams: 550 }, // potatoes
      { foodId: "usda-168936", grams: 200 }, // wheat flour
      { foodId: "usda-2259796", grams: 200 }, // feta
      { foodId: "usda-168296", grams: 120 }, // cured
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Grate the potato; mix with flour and salt to a soft dough.",
      "Push small dumplings off a board into boiling water (200 ml at a time in a wide pot, stated); cook until they float.",
      "Toss with feta and fried ham.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-cevapi-w3",
    name: { en: "Ćevapi", hindi: "चेवापी" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 600 }, // grass-fed
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-168936", grams: 200 }, // wheat flour
      { foodId: "usda-330137", grams: 100 }, // yogurt
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Knead beef, garlic, pepper and salt; rest; form small fingers.",
      "Grill until charred outside.",
      "Make flatbreads from the flour (80 ml water); serve ćevapi on them with onion and yogurt.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-burek-beef-w3",
    name: { en: "Burek with Beef", hindi: "बुरेक बीफ़" },
    category: "snack",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 300 }, // wheat flour
      { foodId: "usda-168608", grams: 400 }, // grass-fed
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-171314", grams: 35 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Make a dough of flour, 60 ml water and salt; rest; roll paper-thin, brushing ghee between layers.",
      "Cook beef and onion to a dry filling.",
      "Roll or coil the pastry around the filling; bake at 200°C for 25 minutes.",
    ],
    timeMinutes: 45,
    budgetTier: 2,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-tavce-gravce-w3",
    name: { en: "Tavče Gravče", hindi: "तावचे ग्रावचे" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-175204", grams: 260 }, // beans
      { foodId: "usda-170483", grams: 200 }, // drumstick pods
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171025", grams: 16 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the beans; simmer in 400 ml water until tender.",
      "Fry onion and peppers; combine with beans and tomato in a clay dish.",
      "Bake at 180°C for 30 minutes until a crust forms.",
    ],
    timeMinutes: 60,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "oven"],
  },
  {
    id: "dish-ajvar-w3",
    name: { en: "Ajvar", hindi: "आयवार" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170483", grams: 600 }, // drumstick pods
      { foodId: "usda-2685577", grams: 300 }, // eggplant
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 14 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-167746", grams: 15 }, // lemons
    ],
    method: [
      "Roast peppers and eggplant until blackened; peel.",
      "Blend coarse with garlic, cayenne, oil and lemon.",
      "Rest; serve at room temperature.",
    ],
    timeMinutes: 40,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-shopska-w3",
    name: { en: "Shopska Salad", hindi: "शॉप्सका सलाद" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170457", grams: 400 }, // tomatoes
      { foodId: "usda-2346406", grams: 300 }, // cucumber
      { foodId: "usda-170483", grams: 150 }, // drumstick pods
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-2259796", grams: 100 }, // feta
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Chop the vegetables coarse.",
      "Dress with oil and salt.",
      "Grate the feta over the top like snow.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-tarator-w3",
    name: { en: "Tarator (Cold Yogurt Soup)", hindi: "तारातोर" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2259793", grams: 450 }, // yogurt
      { foodId: "usda-2346406", grams: 350 }, // cucumber
      { foodId: "usda-2346394", grams: 40 }, // walnuts
      { foodId: "usda-1104647", grams: 5 }, // garlic
      { foodId: "usda-173475", grams: 6 }, // spearmint
      { foodId: "usda-167746", grams: 15 }, // lemons
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Whisk the yogurt with 200 ml ice water.",
      "Add cucumber, garlic and walnuts.",
      "Chill; serve with mint, lemon and oil.",
    ],
    timeMinutes: 10,
    budgetTier: 2,
    enriched: false,
    equipment: ["fridge"],
    noCook: true,
  },
  {
    id: "dish-pasulj-w3",
    name: { en: "Pasulj (Serbian Bean Stew)", hindi: "पासुल्य" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-175204", grams: 260 }, // beans
      { foodId: "usda-168296", grams: 180 }, // cured
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-168936", grams: 15 }, // wheat flour
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 14 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the beans; simmer in 500 ml water with ham, carrot and bay for 40 minutes.",
      "Fry onion, flour and cayenne in oil to a zaprška; stir in.",
      "Simmer 10 minutes more.",
    ],
    timeMinutes: 60,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-gibanica-style-w3",
    name: { en: "Gibanica-Style Cheese Pie", hindi: "गिबानिका स्टाइल" },
    category: "snack",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 280 }, // wheat flour
      { foodId: "usda-2346384", grams: 350 }, // cottage cheese
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-322892", grams: 150 }, // milk
      { foodId: "usda-171314", grams: 30 }, // butter
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Make thin pastry sheets from the flour (60 ml water); crumple them into a dish.",
      "Whisk cottage cheese, eggs and milk; pour between the layers.",
      "Brush with ghee; bake at 190°C for 30 minutes.",
    ],
    timeMinutes: 45,
    budgetTier: 2,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-frikadeller-w3",
    name: { en: "Frikadeller (Danish Meatballs)", hindi: "फ्रिकाडेलर" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2514745", grams: 550 }, // ground
      { foodId: "usda-2346396", grams: 40 }, // oats
      { foodId: "usda-322892", grams: 100 }, // milk
      { foodId: "usda-171287", grams: 60 }, // egg
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-171025", grams: 16 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-170931", grams: 1 }, // pepper
    ],
    method: [
      "Mix pork, oats, milk, egg and onion; rest 20 minutes, frikadeller batter is soft.",
      "Shape with a spoon; fry in oil until deep golden and cooked through.",
      "Serve with potatoes and cabbage if liked.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-smorrebrod-salmon-w3",
    name: { en: "Smørrebrød with Salmon & Egg", hindi: "स्मोर्रेब्रोड" },
    category: "snack",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168013", grams: 250 }, // bread
      { foodId: "usda-2684441", grams: 300 }, // salmon
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-2346406", grams: 100 }, // cucumber
      { foodId: "usda-167746", grams: 25 }, // lemons
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171314", grams: 15 }, // butter
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Butter the bread thinly.",
      "Lay salmon and sliced egg over.",
      "Serve with cucumber, lemon and parsley.",
    ],
    timeMinutes: 15,
    budgetTier: 2,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-gravlax-style-w3",
    name: { en: "Gravlax-Style Cured Salmon", hindi: "ग्रावलाक्स स्टाइल" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2684441", grams: 550 }, // salmon
      { foodId: "usda-173468", grams: 25 }, // salt
      { foodId: "usda-334247", grams: 25 }, // sugars
      { foodId: "usda-170416", grams: 10 }, // parsley
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-167746", grams: 25 }, // lemons
      { foodId: "usda-168013", grams: 150 }, // bread
    ],
    method: [
      "Mix salt, sugar, pepper and parsley; pack over the salmon; wrap and weight it.",
      "Cure in the fridge for 24 hours (stated: the dish is the cure).",
      "Slice thin; serve on bread with lemon.",
    ],
    timeMinutes: 15,
    budgetTier: 3,
    enriched: false,
    equipment: ["fridge"],
    noCook: true,
  },
  {
    id: "dish-kottbullar-w3",
    name: { en: "Köttbullar (Swedish Meatballs)", hindi: "कोट्टबुलर" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 300 }, // grass-fed
      { foodId: "usda-2514745", grams: 300 }, // ground
      { foodId: "usda-168013", grams: 60 }, // bread
      { foodId: "usda-322892", grams: 120 }, // milk
      { foodId: "usda-171287", grams: 60 }, // egg
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169079", grams: 120 }, // cream
      { foodId: "usda-171025", grams: 14 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-170931", grams: 1 }, // pepper
    ],
    method: [
      "Soak the bread in milk; mix with the meats, egg and onion; form small balls.",
      "Fry in oil until browned.",
      "Add cream cheese and 100 ml water to the pan; simmer to a sauce; serve with potatoes.",
    ],
    timeMinutes: 35,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-pyttipanna-w3",
    name: { en: "Pyttipanna (Swedish Hash)", hindi: "पिट्टीपाना" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346401", grams: 500 }, // potatoes
      { foodId: "usda-168608", grams: 350 }, // grass-fed
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-171025", grams: 16 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-170931", grams: 1 }, // pepper
    ],
    method: [
      "Cube everything small.",
      "Fry potato until crisp; add beef and onion; fry together.",
      "Serve with a fried egg on top and pepper.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-lohikeitto-w3",
    name: { en: "Lohikeitto (Finnish Salmon Soup)", hindi: "लोहिकेइत्तो" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2684441", grams: 500 }, // salmon
      { foodId: "usda-2346401", grams: 400 }, // potatoes
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-322892", grams: 250 }, // milk
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer potato, carrot and onion in 550 ml water for 15 minutes.",
      "Add the salmon and milk; poach 8 minutes, never boil hard.",
      "Serve with parsley.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-karjalanpaisti-w3",
    name: { en: "Karjalanpaisti (Karelian Stew)", hindi: "कार्जालानपाइस्ती" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 350 }, // grass-fed
      { foodId: "usda-2514745", grams: 350 }, // ground
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-2258586", grams: 150 }, // carrots
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Layer the meats, onion and carrot in a pot with bay and pepper.",
      "Add 400 ml water; cover.",
      "Bake at 170°C for 70 minutes until everything surrenders.",
    ],
    timeMinutes: 75,
    budgetTier: 3,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-irish-stew-w3",
    name: { en: "Irish Stew", hindi: "आयरिश स्टू" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-174370", grams: 600 }, // ground
      { foodId: "usda-2346401", grams: 500 }, // potatoes
      { foodId: "usda-2258586", grams: 200 }, // carrots
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Layer lamb, potato, carrot and onion in a pot.",
      "Add 500 ml water; cover.",
      "Simmer 60 minutes on the lowest heat; serve with parsley.",
    ],
    timeMinutes: 65,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-colcannon-w3",
    name: { en: "Colcannon", hindi: "कोलकैनन" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346401", grams: 600 }, // potatoes
      { foodId: "usda-2346407", grams: 350 }, // cabbage
      { foodId: "usda-322892", grams: 150 }, // milk
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-171314", grams: 20 }, // butter
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Boil the potato in 200 ml water; cook the cabbage and onion until soft.",
      "Mash the potato with milk and butter (ghee in the set).",
      "Fold in the cabbage; serve with a well of butter in the middle.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-fish-pie-w3",
    name: { en: "Fish Pie", hindi: "फिश पाई" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2684444", grams: 550 }, // cod
      { foodId: "usda-171287", grams: 180 }, // egg
      { foodId: "usda-2346401", grams: 500 }, // potatoes
      { foodId: "usda-322892", grams: 300 }, // milk
      { foodId: "usda-168936", grams: 20 }, // wheat flour
      { foodId: "usda-170419", grams: 100 }, // peas
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171314", grams: 15 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Poach the cod in the milk; flake it, keeping the milk.",
      "Make a sauce of ghee, flour and the milk; add fish, peas and chopped egg.",
      "Top with mashed potato (boiled in 200 ml water); bake at 190°C for 20 minutes.",
    ],
    timeMinutes: 50,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "oven"],
  },
  {
    id: "dish-cullen-skink-w3",
    name: { en: "Cullen Skink", hindi: "कलेन स्किंक" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-333374", grams: 500 }, // haddock
      { foodId: "usda-2346401", grams: 350 }, // potatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-322892", grams: 250 }, // milk
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer haddock, potato and onion in 500 ml water for 18 minutes.",
      "Mash some potato in the pot for body.",
      "Add the milk; serve with parsley.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-welsh-rarebit-w3",
    name: { en: "Welsh Rarebit", hindi: "वेल्श रेयरबिट" },
    category: "snack",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168013", grams: 250 }, // bread
      { foodId: "usda-328637", grams: 200 }, // cheddar
      { foodId: "usda-322892", grams: 80 }, // milk
      { foodId: "usda-171287", grams: 60 }, // egg
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Melt cheddar with milk, egg yolk (the egg, stated) and cayenne to a thick sauce.",
      "Toast the bread.",
      "Pour the sauce over; grill until bubbling and spotted.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-lancashire-hotpot-w3",
    name: { en: "Lancashire Hotpot", hindi: "लंकाशायर हॉटपॉट" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-174370", grams: 550 }, // ground
      { foodId: "usda-2346401", grams: 550 }, // potatoes
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-2258586", grams: 120 }, // carrots
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-171314", grams: 15 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Layer lamb, onion and carrot in a pot; season.",
      "Cover with overlapping potato slices; dot with ghee; add 300 ml water.",
      "Bake covered at 170°C for 60 minutes; uncover for the last 15 to crisp the top.",
    ],
    timeMinutes: 75,
    budgetTier: 3,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-cranachan-style-w3",
    name: { en: "Cranachan-Style Oat & Berry Dessert", hindi: "क्रानाचन स्टाइल" },
    category: "dessert",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346396", grams: 200 }, // oats
      { foodId: "usda-330137", grams: 350 }, // yogurt
      { foodId: "usda-327699", grams: 250 }, // strawberries
      { foodId: "usda-169640", grams: 80 }, // honey
      { foodId: "usda-2346394", grams: 30 }, // walnuts
      { foodId: "usda-171314", grams: 10 }, // butter
    ],
    method: [
      "Toast the oats in ghee until nutty; cool.",
      "Sweeten the yogurt with honey.",
      "Layer oats, yogurt and strawberries in glasses; serve.",
    ],
    timeMinutes: 15,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-sauerbraten-style-w3",
    name: { en: "Sauerbraten-Style Beef", hindi: "सावरब्राटन स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 600 }, // grass-fed
      { foodId: "usda-167746", grams: 50 }, // lemons
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-2258586", grams: 150 }, // carrots
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-334247", grams: 10 }, // sugars
      { foodId: "usda-168936", grams: 15 }, // wheat flour
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Marinate the beef in lemon, onion, carrot, bay and sugar for a day (stated: the dish is the marinade).",
      "Brown the beef; add the marinade and 250 ml water.",
      "Braise 70 minutes; thicken the sauce with flour.",
    ],
    timeMinutes: 80,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-rouladen-w3",
    name: { en: "Rinderrouladen (Beef Rolls)", hindi: "रिंडेररोलाडेन" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 600 }, // grass-fed
      { foodId: "usda-168296", grams: 120 }, // cured
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-2346406", grams: 100 }, // cucumber
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-168936", grams: 15 }, // wheat flour
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Flatten the beef; lay ham, onion and cucumber on each; roll and tie.",
      "Brown the rolls; add carrot and 250 ml water.",
      "Braise 50 minutes; thicken the sauce with flour.",
    ],
    timeMinutes: 65,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-jager-pork-w3",
    name: { en: "Jägerschnitzel-Style Pork & Mushrooms", hindi: "येगेरश्निट्ज़ेल स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646168", grams: 600 }, // loin
      { foodId: "usda-1750347", grams: 300 }, // mushrooms
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169079", grams: 100 }, // cream
      { foodId: "usda-168936", grams: 50 }, // wheat flour
      { foodId: "usda-171287", grams: 60 }, // egg
      { foodId: "usda-171025", grams: 20 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Flour and fry the pork cutlets (egg-washed, stated).",
      "Fry mushroom and onion in the same pan.",
      "Add cream cheese and 100 ml water to a sauce; pour over.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kartoffelsuppe-w3",
    name: { en: "Kartoffelsuppe (Potato Soup)", hindi: "कार्टोफ़ेलज़ुप्पे" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346401", grams: 500 }, // potatoes
      { foodId: "usda-2258586", grams: 150 }, // carrots
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-168296", grams: 120 }, // cured
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer potato, carrot, onion and ham in 600 ml water for 25 minutes.",
      "Mash a third in the pot.",
      "Serve with parsley.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-linseneintopf-w3",
    name: { en: "Linseneintopf (Lentil Stew)", hindi: "लिन्सेनआइनटॉफ" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2644283", grams: 230 }, // lentils
      { foodId: "usda-2346401", grams: 250 }, // potatoes
      { foodId: "usda-2258586", grams: 150 }, // carrots
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-168296", grams: 120 }, // cured
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-167746", grams: 20 }, // lemons
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer everything in 550 ml water for 35 minutes.",
      "Finish with lemon (vinegar's stand-in, stated).",
      "Serve thick.",
    ],
    timeMinutes: 45,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-himmel-adaad-w3",
    name: { en: "Himmel un Ääd", hindi: "हिम्मेल उन ऐड" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346401", grams: 550 }, // potatoes
      { foodId: "usda-171688", grams: 350 }, // apples
      { foodId: "usda-168296", grams: 200 }, // cured
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Boil potato and apple in 200 ml water until both burst; mash together.",
      "Fry the ham and onions until crisp.",
      "Serve the mash under the ham and onions.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-spatzle-w3",
    name: { en: "Spätzle", hindi: "श्पेट्ज़ले" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 280 }, // wheat flour
      { foodId: "usda-171287", grams: 180 }, // egg
      { foodId: "usda-322892", grams: 60 }, // milk
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-171314", grams: 15 }, // butter
    ],
    method: [
      "Beat flour, eggs, milk and salt to a thick batter.",
      "Press through a colander into boiling water (250 ml at a time, stated); cook until they float.",
      "Toss in ghee; serve.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kasespatzle-w3",
    name: { en: "Käsespätzle", hindi: "केज़ेश्पेट्ज़ले" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 280 }, // wheat flour
      { foodId: "usda-171287", grams: 180 }, // egg
      { foodId: "usda-328637", grams: 180 }, // cheddar
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-322892", grams: 60 }, // milk
      { foodId: "usda-171314", grams: 20 }, // butter
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Make spätzle as for the plain dish (batter into 250 ml boiling water).",
      "Layer with cheddar and onions fried in ghee.",
      "Rest covered 5 minutes so the cheese pulls; serve.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-maultaschen-w3",
    name: { en: "Maultaschen", hindi: "मौलताशेन" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 280 }, // wheat flour
      { foodId: "usda-168608", grams: 350 }, // grass-fed
      { foodId: "usda-168462", grams: 200 }, // spinach
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-171287", grams: 60 }, // egg
      { foodId: "usda-168013", grams: 40 }, // bread
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Knead flour and 250 ml water... (dough water 150 ml, stated); rest.",
      "Mix beef, spinach, onion, egg and soaked bread.",
      "Roll, fill and seal rectangles; simmer in broth 12 minutes; serve in the broth.",
    ],
    timeMinutes: 45,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-flammkuchen-w3",
    name: { en: "Flammkuchen", hindi: "फ्लामकुखेन" },
    category: "snack",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 250 }, // wheat flour
      { foodId: "usda-169079", grams: 180 }, // cream
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-168296", grams: 120 }, // cured
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-170931", grams: 1 }, // pepper
    ],
    method: [
      "Roll the dough (80 ml water) as thin as paper.",
      "Spread cream cheese; scatter onion and ham.",
      "Bake at 240°C for 10 minutes until blistered at the edges.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-tafelspitz-w3",
    name: { en: "Tafelspitz (Boiled Beef)", hindi: "ताफेलश्पिट्ज़" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 650 }, // grass-fed
      { foodId: "usda-2258586", grams: 200 }, // carrots
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-173472", grams: 25 }, // horseradish
      { foodId: "usda-330137", grams: 80 }, // yogurt
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the beef in 650 ml water with carrot, onion and bay for 65 minutes, skimming.",
      "Slice the beef; serve in its broth.",
      "Mix horseradish and yogurt for the sauce at the table.",
    ],
    timeMinutes: 70,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-grostl-w3",
    name: { en: "Tiroler Gröstl", hindi: "टिरोलर ग्रोस्टल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346401", grams: 500 }, // potatoes
      { foodId: "usda-168608", grams: 300 }, // grass-fed
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171025", grams: 16 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry the potato slices until golden.",
      "Add beef and onion; fry together with cumin.",
      "Serve with fried eggs and parsley.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-apfelstrudel-style-w3",
    name: { en: "Apfelstrudel-Style Apple Pastry", hindi: "आफेलस्ट्रूडल स्टाइल" },
    category: "dessert",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 250 }, // wheat flour
      { foodId: "usda-171688", grams: 500 }, // apples
      { foodId: "usda-168013", grams: 40 }, // bread
      { foodId: "usda-334247", grams: 60 }, // sugars
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-2346394", grams: 40 }, // walnuts
      { foodId: "usda-171314", grams: 30 }, // butter
      { foodId: "usda-167746", grams: 15 }, // lemons
    ],
    method: [
      "Stretch the dough (40 ml water) until you can read through it.",
      "Scatter crumbs (the bread, toasted in ghee), apples, sugar, cinnamon and walnuts.",
      "Roll up; bake at 190°C for 30 minutes; serve warm.",
    ],
    timeMinutes: 45,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "oven"],
  },
  {
    id: "dish-rosti-w3",
    name: { en: "Rösti", hindi: "रोश्टी" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346401", grams: 650 }, // potatoes
      { foodId: "usda-171314", grams: 30 }, // butter
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Grate the potato coarse; squeeze dry; salt.",
      "Press into a ghee'd pan; fry 12 minutes until a golden crust forms.",
      "Flip (a plate helps); fry 8 minutes; serve in wedges.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-zurcher-style-w3",
    name: { en: "Zürcher Geschnetzeltes-Style Chicken", hindi: "ज़ुर्खर स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 600 }, // breast
      { foodId: "usda-1750347", grams: 250 }, // mushrooms
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169079", grams: 130 }, // cream
      { foodId: "usda-168936", grams: 15 }, // wheat flour
      { foodId: "usda-167746", grams: 10 }, // lemons
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171025", grams: 14 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Sear the chicken strips; set aside.",
      "Fry mushroom and onion; dust with flour.",
      "Add cream cheese, 100 ml water and lemon to a sauce; return the chicken; serve with parsley, over rösti if you made it.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-birchermuesli-w3",
    name: { en: "Birchermüesli", hindi: "बिर्चरम्यूसली" },
    category: "breakfast",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346396", grams: 180 }, // oats
      { foodId: "usda-330137", grams: 300 }, // yogurt
      { foodId: "usda-171688", grams: 250 }, // apples
      { foodId: "usda-322892", grams: 100 }, // milk
      { foodId: "usda-2346394", grams: 40 }, // walnuts
      { foodId: "usda-169640", grams: 30 }, // honey
      { foodId: "usda-167746", grams: 10 }, // lemons
    ],
    method: [
      "Soak the oats in the milk overnight (stated: the dish is the soak).",
      "Grate the apple; fold in with yogurt, walnuts, honey and lemon.",
      "Serve cold.",
    ],
    timeMinutes: 15,
    budgetTier: 2,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-stamppot-w3",
    name: { en: "Stamppot Boerenkool", hindi: "स्टाम्पॉट" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346401", grams: 600 }, // potatoes
      { foodId: "usda-323505", grams: 350 }, // kale
      { foodId: "usda-168608", grams: 350 }, // grass-fed
      { foodId: "usda-322892", grams: 100 }, // milk
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-171314", grams: 15 }, // butter
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Boil potato and kale in 250 ml water until both are soft.",
      "Mash together with milk and ghee.",
      "Serve with the beef (fried as a rookworst's stand-in, stated) and onion.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-hutspot-w3",
    name: { en: "Hutspot", hindi: "हुटस्पॉट" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346401", grams: 500 }, // potatoes
      { foodId: "usda-2258586", grams: 350 }, // carrots
      { foodId: "usda-790646", grams: 250 }, // onions
      { foodId: "usda-168608", grams: 450 }, // grass-fed
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Braise the beef in 300 ml water with bay for 35 minutes.",
      "Boil potato, carrot and onion in the beef liquor until soft.",
      "Mash coarse; serve the beef over.",
    ],
    timeMinutes: 50,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-snert-style-w3",
    name: { en: "Snert-Style Pea Soup", hindi: "स्नेर्ट स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-172436", grams: 240 }, // pigeon peas (red gram)
      { foodId: "usda-2514745", grams: 250 }, // ground
      { foodId: "usda-2346401", grams: 250 }, // potatoes
      { foodId: "usda-2258586", grams: 120 }, // carrots
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer everything in 600 ml water for 50 minutes.",
      "Mash a third in the pot.",
      "Serve steaming, snert is winter in a bowl.",
    ],
    timeMinutes: 55,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-waterzooi-w3",
    name: { en: "Waterzooi (Ghent Chicken Stew)", hindi: "वाटरज़ूई" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 600 }, // breast
      { foodId: "usda-2258586", grams: 200 }, // carrots
      { foodId: "usda-2346401", grams: 250 }, // potatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-171287", grams: 120 }, // egg
      { foodId: "usda-169079", grams: 80 }, // cream
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer chicken and vegetables in 400 ml water for 30 minutes.",
      "Whisk egg yolks (the eggs) and cream cheese with hot broth; stir back in off the boil.",
      "Serve with parsley.",
    ],
    timeMinutes: 45,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-carbonnade-w3",
    name: { en: "Carbonnade Flamande", hindi: "कार्बोनाड फ्लामांड" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 600 }, // grass-fed
      { foodId: "usda-790646", grams: 400 }, // onions
      { foodId: "usda-334247", grams: 12 }, // sugars
      { foodId: "usda-167746", grams: 20 }, // lemons
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-170938", grams: 1 }, // thyme
      { foodId: "usda-168936", grams: 15 }, // wheat flour
      { foodId: "usda-171025", grams: 14 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Brown the beef hard; cook the onions in the same pot until deep gold.",
      "Add sugar, lemon, herbs and 300 ml water.",
      "Braise 60 minutes; thicken with flour.",
    ],
    timeMinutes: 75,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-witloof-bake-w3",
    name: { en: "Witloof in the Oven (Endive & Ham Bake)", hindi: "विटलूफ़ बेक" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168412", grams: 600 }, // endive
      { foodId: "usda-168296", grams: 250 }, // cured
      { foodId: "usda-328637", grams: 120 }, // cheddar
      { foodId: "usda-322892", grams: 200 }, // milk
      { foodId: "usda-168936", grams: 20 }, // wheat flour
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-170931", grams: 1 }, // pepper
    ],
    method: [
      "Simmer the endives in 100 ml water for 10 minutes; drain well.",
      "Wrap each in ham; lay in a dish.",
      "Make a cheese sauce of oil, flour, milk and cheddar; pour over; bake at 190°C for 20 minutes.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "oven"],
  },
  {
    id: "dish-pot-au-feu-w3",
    name: { en: "Pot-au-Feu", hindi: "पोट-ओ-फ़ू" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 600 }, // grass-fed
      { foodId: "usda-2258586", grams: 250 }, // carrots
      { foodId: "usda-2346401", grams: 300 }, // potatoes
      { foodId: "usda-2346407", grams: 250 }, // cabbage
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the beef in 700 ml water for 50 minutes, skimming.",
      "Add the vegetables; simmer 25 minutes.",
      "Serve the broth first, then the beef and vegetables.",
    ],
    timeMinutes: 80,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-blanquette-chicken-w3",
    name: { en: "Blanquette de Poulet", hindi: "ब्लांकेट दे पूले" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 600 }, // breast
      { foodId: "usda-1750347", grams: 250 }, // mushrooms
      { foodId: "usda-2258586", grams: 150 }, // carrots
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169079", grams: 120 }, // cream
      { foodId: "usda-171287", grams: 60 }, // egg
      { foodId: "usda-167746", grams: 15 }, // lemons
      { foodId: "usda-168936", grams: 20 }, // wheat flour
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Poach the chicken with carrot and onion in 350 ml water for 30 minutes.",
      "Make a sauce of oil, flour and the poaching liquor; add mushrooms and cream cheese.",
      "Whisk in the egg yolk (the egg) and lemon off the boil; pour over the chicken.",
    ],
    timeMinutes: 50,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-navarin-w3",
    name: { en: "Navarin d'Agneau", hindi: "नवारिन" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-174370", grams: 600 }, // ground
      { foodId: "usda-2346401", grams: 300 }, // potatoes
      { foodId: "usda-2258586", grams: 200 }, // carrots
      { foodId: "usda-170419", grams: 120 }, // peas
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Brown the lamb; add onion, garlic and tomato.",
      "Add 350 ml water; simmer 45 minutes.",
      "Add potato, carrot and peas; simmer 20 minutes; serve with parsley.",
    ],
    timeMinutes: 70,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-onion-soup-fr-w3",
    name: { en: "Soupe à l'Oignon", hindi: "सूप आ ल'ओनियोन" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-790646", grams: 600 }, // onions
      { foodId: "usda-168013", grams: 150 }, // bread
      { foodId: "usda-328637", grams: 120 }, // cheddar
      { foodId: "usda-168936", grams: 15 }, // wheat flour
      { foodId: "usda-171314", grams: 20 }, // butter
      { foodId: "usda-170938", grams: 1 }, // thyme
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-334247", grams: 5 }, // sugars
    ],
    method: [
      "Cook the onions in ghee, slowly, for 35 minutes until deep brown and sweet.",
      "Add flour, thyme and 550 ml water; simmer 10 minutes.",
      "Serve with cheddar toasts floated on top, grilled until bubbling.",
    ],
    timeMinutes: 50,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-quiche-style-w3",
    name: { en: "Quiche Lorraine-Style Tart", hindi: "कीश लोरेन स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 220 }, // wheat flour
      { foodId: "usda-171287", grams: 300 }, // egg
      { foodId: "usda-168296", grams: 200 }, // cured
      { foodId: "usda-322892", grams: 200 }, // milk
      { foodId: "usda-328637", grams: 80 }, // cheddar
      { foodId: "usda-171314", grams: 25 }, // butter
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Make a crust of flour, ghee, salt and 80 ml water; line a tin; blind-bake 10 minutes.",
      "Whisk eggs and milk; add ham and cheddar.",
      "Fill and bake at 180°C for 30 minutes; serve warm.",
    ],
    timeMinutes: 50,
    budgetTier: 2,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-lyonnaise-salad-w3",
    name: { en: "Salade Lyonnaise", hindi: "सलाद लियोनेस" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168412", grams: 350 }, // endive
      { foodId: "usda-168296", grams: 150 }, // cured
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-168013", grams: 80 }, // bread
      { foodId: "usda-167746", grams: 25 }, // lemons
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Fry the ham and the bread cubes until crisp.",
      "Poach the eggs in 40 ml simmering water per egg (a pan, stated).",
      "Toss leaves, ham and croutons with lemon and oil; lay the eggs over.",
    ],
    timeMinutes: 15,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-cassoulet-style-w3",
    name: { en: "Cassoulet-Style Bean Bake", hindi: "कासूले स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-175204", grams: 280 }, // beans
      { foodId: "usda-172409", grams: 400 }, // duck
      { foodId: "usda-168296", grams: 200 }, // cured
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-168013", grams: 60 }, // bread
      { foodId: "usda-170938", grams: 1 }, // thyme
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the beans; simmer in 450 ml water for 35 minutes.",
      "Add duck (the set's cooked bird, stated), ham, tomato, onion and garlic; simmer 20 minutes.",
      "Top with crumbs; bake at 180°C for 25 minutes until crusted.",
    ],
    timeMinutes: 75,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "oven"],
  },
  {
    id: "dish-bouillabaisse-style-w3",
    name: { en: "Bouillabaisse-Style Fish Soup", hindi: "बुयाबेस स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2684444", grams: 350 }, // cod
      { foodId: "usda-333374", grams: 300 }, // haddock
      { foodId: "usda-170457", grams: 300 }, // tomatoes
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
      { foodId: "usda-168013", grams: 100 }, // bread
    ],
    method: [
      "Cook onion, tomato and garlic in olive oil; add 600 ml water, bay and turmeric; simmer 15 minutes.",
      "Add the fish; poach 10 minutes.",
      "Serve over the bread with parsley.",
    ],
    timeMinutes: 40,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-brandade-w3",
    name: { en: "Brandade de Morue", hindi: "ब्रांडाड" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-174190", grams: 400 }, // cod
      { foodId: "usda-2346401", grams: 350 }, // potatoes
      { foodId: "usda-322892", grams: 200 }, // milk
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-171413", grams: 25 }, // olive oil
      { foodId: "usda-173468", grams: 1 }, // salt
      { foodId: "usda-168013", grams: 100 }, // bread
    ],
    method: [
      "Desalt the cod (soakings, stated); poach and flake it.",
      "Boil the potato in 150 ml water; mash with the milk.",
      "Whip cod, potato, garlic and olive oil together to a creamy purée; serve with bread.",
    ],
    timeMinutes: 35,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-piperade-w3",
    name: { en: "Piperade", hindi: "पिपेराड" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170483", grams: 500 }, // drumstick pods
      { foodId: "usda-170457", grams: 300 }, // tomatoes
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-171287", grams: 360 }, // egg
      { foodId: "usda-168296", grams: 80 }, // cured
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cook peppers, onion, tomato and garlic in olive oil to a thick stew.",
      "Add the ham.",
      "Stir in the eggs until softly set; serve.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-garbure-w3",
    name: { en: "Garbure", hindi: "गार्ब्यूर" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346407", grams: 400 }, // cabbage
      { foodId: "usda-175204", grams: 200 }, // beans
      { foodId: "usda-2346401", grams: 250 }, // potatoes
      { foodId: "usda-2258586", grams: 120 }, // carrots
      { foodId: "usda-168296", grams: 200 }, // cured
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer everything in 600 ml water for 50 minutes.",
      "Mash a ladleful of beans in the pot.",
      "Serve steaming, with bread.",
    ],
    timeMinutes: 60,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-daube-w3",
    name: { en: "Daube Provençale", hindi: "दौब प्रोवेंसाल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 600 }, // grass-fed
      { foodId: "usda-2258586", grams: 250 }, // carrots
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-332791", grams: 50 }, // olives
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170938", grams: 1 }, // thyme
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Brown the beef in olive oil; add onion, carrot, tomato and garlic.",
      "Add herbs, olives and 300 ml water.",
      "Braise on the lowest heat for 70 minutes.",
    ],
    timeMinutes: 80,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-pan-bagnat-w3",
    name: { en: "Pan Bagnat", hindi: "पान बान्या" },
    category: "snack",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168013", grams: 300 }, // bread
      { foodId: "usda-334194", grams: 300 }, // tuna
      { foodId: "usda-171287", grams: 180 }, // egg
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-332791", grams: 40 }, // olives
      { foodId: "usda-170483", grams: 100 }, // drumstick pods
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-171413", grams: 16 }, // olive oil
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Hollow the bread slightly; rub with tomato.",
      "Layer tuna, egg, tomato, pepper, onion and olives; drizzle olive oil.",
      "Press under a weight for 30 minutes (stated: the pressing is the dish); slice.",
    ],
    timeMinutes: 15,
    budgetTier: 3,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-pb-banana-shake-w3",
    name: { en: "Peanut Butter Banana Shake", hindi: "पीनट बटर बनाना शेक" },
    category: "drink",
    servings: 2,
    cuisine: "international",
    lines: [
      { foodId: "usda-324860", grams: 110 }, // peanut butter
      { foodId: "usda-173944", grams: 220 }, // bananas
      { foodId: "usda-2262073", grams: 25 }, // sesame butter
      { foodId: "usda-170169", grams: 30 }, // coconut meat
      { foodId: "usda-322892", grams: 420 }, // milk
      { foodId: "usda-169640", grams: 20 }, // honey
      { foodId: "usda-171320", grams: 1 }, // cinnamon
    ],
    method: [
      "Blend everything with 50 ml cold water until completely smooth.",
      "Serve at once in tall glasses.",
    ],
    timeMinutes: 5,
    budgetTier: 3,
    enriched: false,
    equipment: ["mixer_grinder"],
    noCook: true,
  },
  {
    id: "dish-tahini-banana-shake-w3",
    name: { en: "Tahini Banana Shake", hindi: "ताहिनी बनाना शेक" },
    category: "drink",
    servings: 2,
    cuisine: "international",
    lines: [
      { foodId: "usda-2262073", grams: 90 }, // sesame butter
      { foodId: "usda-173944", grams: 220 }, // bananas
      { foodId: "usda-322892", grams: 400 }, // milk
      { foodId: "usda-169640", grams: 25 }, // honey
      { foodId: "usda-171320", grams: 1 }, // cinnamon
    ],
    method: [
      "Blend everything with 50 ml cold water until smooth.",
      "Serve cold.",
    ],
    timeMinutes: 5,
    budgetTier: 3,
    enriched: false,
    equipment: ["mixer_grinder"],
    noCook: true,
  },
  {
    id: "dish-avocado-shake-w3",
    name: { en: "Avocado Shake (Es Alpukat-Style)", hindi: "एवोकाडो शेक" },
    category: "drink",
    servings: 2,
    cuisine: "international",
    lines: [
      { foodId: "usda-171705", grams: 300 }, // avocados
      { foodId: "usda-322892", grams: 450 }, // milk
      { foodId: "usda-330137", grams: 150 }, // yogurt
      { foodId: "usda-169640", grams: 45 }, // honey
    ],
    method: [
      "Blend avocado, milk and honey with 50 ml cold water until it pours like cream.",
      "Serve at once.",
    ],
    timeMinutes: 5,
    budgetTier: 3,
    enriched: false,
    equipment: ["mixer_grinder"],
    noCook: true,
  },
  {
    id: "dish-mango-shake-intl-w3",
    name: { en: "Mango Milk Shake", hindi: "मैंगो मिल्क शेक" },
    category: "drink",
    servings: 2,
    cuisine: "international",
    lines: [
      { foodId: "usda-169910", grams: 450 }, // mangos
      { foodId: "usda-322892", grams: 450 }, // milk
      { foodId: "usda-330137", grams: 200 }, // yogurt
      { foodId: "usda-2346396", grams: 50 }, // oats
      { foodId: "usda-169640", grams: 35 }, // honey
      { foodId: "usda-170919", grams: 1 }, // cardamom
    ],
    method: [
      "Blend everything with 50 ml cold water until smooth.",
      "Serve cold with cardamom over.",
    ],
    timeMinutes: 5,
    budgetTier: 3,
    enriched: false,
    equipment: ["mixer_grinder"],
    noCook: true,
  },
  {
    id: "dish-cashew-honey-shake-w3",
    name: { en: "Cashew Honey Shake", hindi: "काजू हनी शेक" },
    category: "drink",
    servings: 2,
    cuisine: "international",
    lines: [
      { foodId: "usda-2515374", grams: 110 }, // cashew nuts
      { foodId: "usda-322892", grams: 420 }, // milk
      { foodId: "usda-173944", grams: 180 }, // bananas
      { foodId: "usda-2346396", grams: 30 }, // oats
      { foodId: "usda-169640", grams: 25 }, // honey
      { foodId: "usda-170919", grams: 1 }, // cardamom
    ],
    method: [
      "Soak the cashews in 80 ml warm water for 1 hour.",
      "Blend everything until completely smooth; serve cold.",
    ],
    timeMinutes: 8,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-berry-oat-smoothie-w3",
    name: { en: "Berry Oat Smoothie", hindi: "बेरी ओट स्मूदी" },
    category: "drink",
    servings: 2,
    cuisine: "international",
    lines: [
      { foodId: "usda-327699", grams: 250 }, // strawberries
      { foodId: "usda-173946", grams: 150 }, // blackberries
      { foodId: "usda-2346396", grams: 70 }, // oats
      { foodId: "usda-330137", grams: 300 }, // yogurt
      { foodId: "usda-322892", grams: 250 }, // milk
      { foodId: "usda-2346394", grams: 20 }, // walnuts
      { foodId: "usda-169640", grams: 35 }, // honey
    ],
    method: [
      "Blend everything with 50 ml cold water until smooth.",
      "Serve at once.",
    ],
    timeMinutes: 5,
    budgetTier: 3,
    enriched: false,
    equipment: ["mixer_grinder"],
    noCook: true,
  },
  {
    id: "dish-banana-walnut-shake-w3",
    name: { en: "Banana Walnut Shake", hindi: "बनाना वॉलनट शेक" },
    category: "drink",
    servings: 2,
    cuisine: "international",
    lines: [
      { foodId: "usda-173944", grams: 220 }, // bananas
      { foodId: "usda-2346394", grams: 60 }, // walnuts
      { foodId: "usda-322892", grams: 400 }, // milk
      { foodId: "usda-2346396", grams: 40 }, // oats
      { foodId: "usda-169640", grams: 20 }, // honey
    ],
    method: [
      "Blend everything with 50 ml cold water until completely smooth.",
      "Serve at once.",
    ],
    timeMinutes: 5,
    budgetTier: 3,
    enriched: false,
    equipment: ["mixer_grinder"],
    noCook: true,
  },
  {
    id: "dish-peach-yogurt-smoothie-w3",
    name: { en: "Peach Yogurt Smoothie", hindi: "पीच योगर्ट स्मूदी" },
    category: "drink",
    servings: 2,
    cuisine: "international",
    lines: [
      { foodId: "usda-325430", grams: 400 }, // peaches
      { foodId: "usda-330137", grams: 400 }, // yogurt
      { foodId: "usda-2346396", grams: 60 }, // oats
      { foodId: "usda-322892", grams: 200 }, // milk
      { foodId: "usda-2346393", grams: 25 }, // almonds
      { foodId: "usda-169640", grams: 35 }, // honey
    ],
    method: [
      "Blend everything with 50 ml cold water until smooth.",
      "Serve cold.",
    ],
    timeMinutes: 5,
    budgetTier: 3,
    enriched: false,
    equipment: ["mixer_grinder"],
    noCook: true,
  },
  {
    id: "dish-apple-pb-smoothie-w3",
    name: { en: "Apple Peanut Butter Smoothie", hindi: "एप्पल पीनट स्मूदी" },
    category: "drink",
    servings: 2,
    cuisine: "international",
    lines: [
      { foodId: "usda-171688", grams: 300 }, // apples
      { foodId: "usda-324860", grams: 80 }, // peanut butter
      { foodId: "usda-322892", grams: 350 }, // milk
      { foodId: "usda-2346396", grams: 30 }, // oats
      { foodId: "usda-169640", grams: 15 }, // honey
      { foodId: "usda-171320", grams: 1 }, // cinnamon
    ],
    method: [
      "Blend everything with 50 ml cold water until smooth.",
      "Serve with cinnamon over.",
    ],
    timeMinutes: 5,
    budgetTier: 2,
    enriched: false,
    equipment: ["mixer_grinder"],
    noCook: true,
  },
  {
    id: "dish-coconut-mango-shake-w3",
    name: { en: "Coconut Mango Shake", hindi: "कोकोनट मैंगो शेक" },
    category: "drink",
    servings: 2,
    cuisine: "international",
    lines: [
      { foodId: "usda-170172", grams: 350 }, // coconut milk
      { foodId: "usda-169910", grams: 300 }, // mangos
      { foodId: "usda-173944", grams: 120 }, // bananas
      { foodId: "usda-169640", grams: 20 }, // honey
    ],
    method: [
      "Blend everything with 50 ml cold water until smooth.",
      "Serve cold.",
    ],
    timeMinutes: 5,
    budgetTier: 3,
    enriched: false,
    equipment: ["mixer_grinder"],
    noCook: true,
  },
  {
    id: "dish-kefir-berry-shake-w3",
    name: { en: "Kefir Berry Shake", hindi: "केफिर बेरी शेक" },
    category: "drink",
    servings: 2,
    cuisine: "international",
    lines: [
      { foodId: "cnf-6999", grams: 500 }, // kefir
      { foodId: "usda-327699", grams: 250 }, // strawberries
      { foodId: "usda-2346396", grams: 60 }, // oats
      { foodId: "usda-169640", grams: 35 }, // honey
      { foodId: "usda-2346394", grams: 40 }, // walnuts
    ],
    method: [
      "Blend everything with 30 ml cold water until smooth.",
      "Serve at once.",
    ],
    timeMinutes: 5,
    budgetTier: 3,
    enriched: false,
    equipment: ["mixer_grinder"],
    noCook: true,
  },
  {
    id: "dish-full-breakfast-w3",
    name: { en: "Full Cooked Breakfast Plate", hindi: "फुल कुक्ड ब्रेकफास्ट" },
    category: "breakfast",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-171287", grams: 480 }, // egg
      { foodId: "usda-168296", grams: 200 }, // cured
      { foodId: "usda-175193", grams: 220 }, // beans
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-1750347", grams: 150 }, // mushrooms
      { foodId: "usda-168013", grams: 200 }, // bread
      { foodId: "usda-171025", grams: 16 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Warm the beans (cooked in 100 ml water, stated) with salt.",
      "Fry the ham, mushrooms, tomato and eggs in turns.",
      "Serve everything on toast, all at once, hot.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-pancakes-honey-w3",
    name: { en: "Pancakes with Honey & Banana", hindi: "पैनकेक्स हनी बनाना" },
    category: "breakfast",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 280 }, // wheat flour
      { foodId: "usda-171287", grams: 180 }, // egg
      { foodId: "usda-322892", grams: 250 }, // milk
      { foodId: "usda-173944", grams: 250 }, // bananas
      { foodId: "usda-169640", grams: 60 }, // honey
      { foodId: "usda-171314", grams: 20 }, // butter
      { foodId: "usda-173468", grams: 1 }, // salt
      { foodId: "usda-334247", grams: 10 }, // sugars
    ],
    method: [
      "Whisk flour, eggs, milk, sugar and salt with 150 ml water to a thick batter; rest 10 minutes.",
      "Fry small pancakes in ghee until golden both sides.",
      "Serve stacked with banana and honey.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-french-toast-w3",
    name: { en: "French Toast", hindi: "फ्रेंच टोस्ट" },
    category: "breakfast",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168013", grams: 300 }, // bread
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-322892", grams: 150 }, // milk
      { foodId: "usda-334247", grams: 25 }, // sugars
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-171314", grams: 25 }, // butter
    ],
    method: [
      "Whisk eggs, milk, sugar and cinnamon.",
      "Soak the bread slices until saturated.",
      "Fry in ghee until golden and puffed; serve at once.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chorizo-egg-plate-w3",
    name: { en: "Spiced Pork & Egg Plate", hindi: "स्पाइस्ड पोर्क एग प्लेट" },
    category: "breakfast",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2514745", grams: 400 }, // ground
      { foodId: "usda-171287", grams: 360 }, // egg
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "cnf-4049", grams: 200 }, // tortilla
      { foodId: "usda-328637", grams: 80 }, // cheddar
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Fry the pork with garlic, cayenne and cumin until crisp at the edges, the chorizo treatment.",
      "Fry the potato; scramble the eggs.",
      "Serve with warm tortillas and cheddar.",
    ],
    timeMinutes: 25,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-pb-porridge-w3",
    name: { en: "Peanut Butter Porridge", hindi: "पीनट बटर पॉरिज" },
    category: "breakfast",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346396", grams: 240 }, // oats
      { foodId: "usda-322892", grams: 480 }, // milk
      { foodId: "usda-324860", grams: 110 }, // peanut butter
      { foodId: "usda-173944", grams: 220 }, // bananas
      { foodId: "usda-169640", grams: 25 }, // honey
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Cook the oats in the milk and 400 ml water for 8 minutes, stirring.",
      "Stir in the peanut butter.",
      "Serve with banana and honey.",
    ],
    timeMinutes: 15,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-granola-bowl-w3",
    name: { en: "Granola-Style Bowl", hindi: "ग्रानोला बाउल" },
    category: "breakfast",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346396", grams: 220 }, // oats
      { foodId: "usda-2346394", grams: 50 }, // walnuts
      { foodId: "usda-2346393", grams: 40 }, // almonds
      { foodId: "usda-172430", grams: 40 }, // peanuts
      { foodId: "usda-169640", grams: 50 }, // honey
      { foodId: "usda-171314", grams: 15 }, // butter
      { foodId: "usda-330137", grams: 200 }, // yogurt
      { foodId: "usda-322892", grams: 200 }, // milk
      { foodId: "usda-173944", grams: 150 }, // bananas
    ],
    method: [
      "Toast oats, nuts and peanuts in ghee with the honey until golden and clustered; cool.",
      "Serve with yogurt, milk and banana.",
    ],
    timeMinutes: 20,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-strata-w3",
    name: { en: "Savoury Bread Strata", hindi: "सेवरी ब्रेड स्ट्राटा" },
    category: "breakfast",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168013", grams: 300 }, // bread
      { foodId: "usda-171287", grams: 360 }, // egg
      { foodId: "usda-322892", grams: 300 }, // milk
      { foodId: "usda-168296", grams: 180 }, // cured
      { foodId: "usda-328637", grams: 120 }, // cheddar
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-170931", grams: 1 }, // pepper
    ],
    method: [
      "Layer bread, ham, onion and cheddar in a dish.",
      "Whisk eggs and milk; pour over; rest 20 minutes.",
      "Bake at 180°C for 35 minutes until puffed and set.",
    ],
    timeMinutes: 50,
    budgetTier: 2,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-denver-omelette-w3",
    name: { en: "Denver Omelette", hindi: "डेनवर ऑमलेट" },
    category: "breakfast",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-171287", grams: 480 }, // egg
      { foodId: "usda-168296", grams: 150 }, // cured
      { foodId: "usda-170483", grams: 150 }, // drumstick pods
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-328637", grams: 60 }, // cheddar
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Fry ham, peppers and onion in oil until soft.",
      "Pour in the eggs; draw them to the centre as they set.",
      "Fold over the cheddar; serve.",
    ],
    timeMinutes: 15,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-eggs-benedict-style-w3",
    name: { en: "Eggs Benedict-Style", hindi: "एग्स बेनेडिक्ट स्टाइल" },
    category: "breakfast",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-171287", grams: 480 }, // egg
      { foodId: "usda-168296", grams: 180 }, // cured
      { foodId: "usda-168013", grams: 250 }, // bread
      { foodId: "usda-330137", grams: 150 }, // yogurt
      { foodId: "usda-171314", grams: 20 }, // butter
      { foodId: "usda-167746", grams: 20 }, // lemons
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Poach the eggs in 60 ml simmering water per egg (a pan, stated).",
      "Toast the bread; warm the ham.",
      "Whisk yogurt, melted ghee and lemon to a sauce; assemble and serve with cayenne.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-croque-madame-w3",
    name: { en: "Croque Madame", hindi: "क्रोक मैडम" },
    category: "snack",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168013", grams: 300 }, // bread
      { foodId: "usda-168296", grams: 200 }, // cured
      { foodId: "usda-328637", grams: 150 }, // cheddar
      { foodId: "usda-322892", grams: 200 }, // milk
      { foodId: "usda-168936", grams: 20 }, // wheat flour
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-171314", grams: 20 }, // butter
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Make a sauce of ghee, flour and milk; season.",
      "Build ham and cheddar sandwiches; cover with the sauce and more cheddar.",
      "Grill until bubbling; top each with a fried egg.",
    ],
    timeMinutes: 20,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-grilled-cheese-w3",
    name: { en: "Grilled Cheese, Three-Cheese", hindi: "ग्रिल्ड चीज़" },
    category: "snack",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168013", grams: 300 }, // bread
      { foodId: "usda-328637", grams: 120 }, // cheddar
      { foodId: "usda-329370", grams: 100 }, // mozzarella
      { foodId: "usda-169079", grams: 60 }, // cream
      { foodId: "usda-171314", grams: 25 }, // butter
    ],
    method: [
      "Spread the bread with cream cheese; fill with cheddar and mozzarella.",
      "Butter (ghee) the outsides.",
      "Griddle until the crust is deep gold and the middle pulls.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-mac-cheese-style-w3",
    name: { en: "Mac & Cheese-Style Pasta Bake", hindi: "मैक एंड चीज़ स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 280 }, // wheat flour
      { foodId: "usda-328637", grams: 220 }, // cheddar
      { foodId: "usda-322892", grams: 400 }, // milk
      { foodId: "usda-171314", grams: 25 }, // butter
      { foodId: "usda-168013", grams: 40 }, // bread
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-170931", grams: 1 }, // pepper
    ],
    method: [
      "Shape and cook the pasta in 300 ml water per portion's share, boil in plenty and drain.",
      "Make a sauce of ghee, a spoon of the flour, milk and cheddar.",
      "Combine; top with crumbs; bake at 190°C for 15 minutes.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "oven"],
  },
  {
    id: "dish-lasagna-style-w3",
    name: { en: "Lasagna-Style Beef Bake", hindi: "लज़ान्या स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 280 }, // wheat flour
      { foodId: "usda-168608", grams: 500 }, // grass-fed
      { foodId: "usda-170457", grams: 300 }, // tomatoes
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-330137", grams: 300 }, // yogurt
      { foodId: "usda-322892", grams: 150 }, // milk
      { foodId: "usda-329370", grams: 120 }, // mozzarella
      { foodId: "usda-325036", grams: 30 }, // parmesan
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 5 }, // salt
    ],
    method: [
      "Cook beef with onion, garlic and tomato to a ragù.",
      "Roll the flour into sheets (250 ml water to the dough, stated); whisk yogurt, milk and mozzarella to a béchamel.",
      "Layer sheets, ragù and béchamel; top with parmesan; bake at 180°C for 35 minutes.",
    ],
    timeMinutes: 60,
    budgetTier: 3,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-meatloaf-w3",
    name: { en: "Meatloaf", hindi: "मीटलोफ़" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 400 }, // grass-fed
      { foodId: "usda-2514745", grams: 300 }, // ground
      { foodId: "usda-168013", grams: 80 }, // bread
      { foodId: "usda-322892", grams: 80 }, // milk
      { foodId: "usda-171287", grams: 120 }, // egg
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-334247", grams: 10 }, // sugars
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the bread in milk; mix with the meats, egg, onion and garlic; pack into a loaf tin.",
      "Spread tomato and sugar over the top.",
      "Bake at 180°C for 50 minutes; rest 10 before slicing.",
    ],
    timeMinutes: 60,
    budgetTier: 3,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-tourtiere-style-w3",
    name: { en: "Tourtière-Style Meat Pie", hindi: "टूर्तिएर स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2514745", grams: 400 }, // ground
      { foodId: "usda-168608", grams: 300 }, // grass-fed
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-168936", grams: 280 }, // wheat flour
      { foodId: "usda-171314", grams: 35 }, // butter
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Cook the meats and potato (in 100 ml water) with onion and spices until dry; cool.",
      "Make a crust of flour, ghee and salt; line a pie dish; fill; cover.",
      "Bake at 190°C for 35 minutes; rest 10 before cutting.",
    ],
    timeMinutes: 60,
    budgetTier: 3,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-nasi-lemak-w3",
    name: { en: "Nasi Lemak", hindi: "नासी लेमाक" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2512381", grams: 280 }, // rice
      { foodId: "usda-170172", grams: 250 }, // coconut milk
      { foodId: "usda-174183", grams: 80 }, // anchovy
      { foodId: "usda-172430", grams: 80 }, // peanuts
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-2346406", grams: 150 }, // cucumber
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Cook the rice in coconut milk and 350 ml water.",
      "Fry the anchovies and peanuts crisp in oil with cayenne.",
      "Serve the rice with fried anchovies, peanuts, boiled eggs and cucumber.",
    ],
    timeMinutes: 40,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-pad-thai-style-w3",
    name: { en: "Pad Thai-Style Noodles", hindi: "पैड थाई स्टाइल नूडल्स" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 250 }, // wheat flour
      { foodId: "usda-172448", grams: 200 }, // tofu
      { foodId: "usda-171287", grams: 180 }, // egg
      { foodId: "usda-172430", grams: 60 }, // peanuts
      { foodId: "usda-167763", grams: 20 }, // tamarinds
      { foodId: "usda-334247", grams: 15 }, // sugars
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-2258586", grams: 60 }, // carrots
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 14 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-167746", grams: 20 }, // lemons
    ],
    method: [
      "Roll and cut the noodles; cook in 250 ml water per portion's share, boil and drain.",
      "Fry tofu and egg; add noodles, tamarind, sugar and vegetables.",
      "Toss to a glaze; serve with peanuts, coriander and lemon.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-mee-goreng-w3",
    name: { en: "Mee Goreng Mamak-Style", hindi: "मी गोरेंग" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 250 }, // wheat flour
      { foodId: "usda-171287", grams: 180 }, // egg
      { foodId: "usda-172448", grams: 180 }, // tofu
      { foodId: "usda-2346401", grams: 120 }, // potatoes
      { foodId: "usda-170457", grams: 120 }, // tomatoes
      { foodId: "usda-2346407", grams: 120 }, // cabbage
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-171025", grams: 14 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-167746", grams: 20 }, // lemons
    ],
    method: [
      "Roll and cut the noodles; boil and drain (250 ml water per portion's share).",
      "Fry potato, tofu, tomato and cabbage with garlic and spices.",
      "Add noodles and egg; fry until the edges catch; serve with lemon.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-banh-mi-style-w3",
    name: { en: "Banh Mi-Style Pork Sandwich", hindi: "बान मी स्टाइल" },
    category: "snack",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168013", grams: 300 }, // bread
      { foodId: "usda-2514745", grams: 350 }, // ground
      { foodId: "usda-2258586", grams: 150 }, // carrots
      { foodId: "usda-2346406", grams: 120 }, // cucumber
      { foodId: "usda-169997", grams: 10 }, // coriander (cilantro) leaves
      { foodId: "usda-330137", grams: 60 }, // yogurt
      { foodId: "usda-167746", grams: 25 }, // lemons
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-334247", grams: 5 }, // sugars
    ],
    method: [
      "Toss carrot with lemon, sugar and salt; rest 20 minutes (the quick pickle).",
      "Sear the pork in slices; season.",
      "Fill the bread with pork, carrot, cucumber, coriander and yogurt (mayo's stand-in) with cayenne.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-cobb-salad-w3",
    name: { en: "Cobb Salad", hindi: "कॉब सलाद" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 350 }, // breast
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-168296", grams: 120 }, // cured
      { foodId: "usda-171705", grams: 200 }, // avocados
      { foodId: "usda-328637", grams: 80 }, // cheddar
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-168462", grams: 150 }, // spinach
      { foodId: "usda-167746", grams: 25 }, // lemons
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Poach the chicken in 60 ml water per portion's share, simmer and shred.",
      "Boil the eggs.",
      "Arrange everything in rows over the spinach; dress with lemon and olive oil.",
    ],
    timeMinutes: 25,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-tiramisu-style-w3",
    name: { en: "Tiramisu-Style Coffee Dessert", hindi: "टिरामिसु स्टाइल" },
    category: "dessert",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168013", grams: 200 }, // bread
      { foodId: "usda-169079", grams: 300 }, // cream
      { foodId: "usda-330137", grams: 150 }, // yogurt
      { foodId: "usda-171881", grams: 150 }, // beverages
      { foodId: "usda-334247", grams: 70 }, // sugars
      { foodId: "usda-171287", grams: 120 }, // egg
    ],
    method: [
      "Whisk cream cheese, yogurt, egg yolks (the eggs, stated) and sugar to a cream.",
      "Dip the bread in the coffee; layer with the cream.",
      "Chill at least 2 hours; serve cold.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["fridge"],
    noCook: true,
  },
  {
    id: "dish-pavlova-style-w3",
    name: { en: "Pavlova-Style Meringue & Berries", hindi: "पावलोवा स्टाइल" },
    category: "dessert",
    servings: 2,
    cuisine: "international",
    lines: [
      { foodId: "usda-172183", grams: 240 }, // egg
      { foodId: "usda-334247", grams: 180 }, // sugars
      { foodId: "usda-330137", grams: 300 }, // yogurt
      { foodId: "usda-327699", grams: 250 }, // strawberries
      { foodId: "usda-173946", grams: 120 }, // blackberries
      { foodId: "usda-167746", grams: 10 }, // lemons
    ],
    method: [
      "Whisk the egg whites to peaks; add sugar gradually to a glossy meringue with the lemon.",
      "Shape a nest; bake at 120°C for 60 minutes; cool in the oven.",
      "Fill with yogurt and berries; serve.",
    ],
    timeMinutes: 70,
    budgetTier: 3,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-baklava-style-w3",
    name: { en: "Baklava-Style Walnut Pastry", hindi: "बकलावा स्टाइल" },
    category: "dessert",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 250 }, // wheat flour
      { foodId: "usda-2346394", grams: 220 }, // walnuts
      { foodId: "usda-171314", grams: 40 }, // butter
      { foodId: "usda-169640", grams: 120 }, // honey
      { foodId: "usda-167746", grams: 10 }, // lemons
      { foodId: "usda-171320", grams: 1 }, // cinnamon
    ],
    method: [
      "Roll the dough (80 ml water) into many thin sheets, brushing ghee between.",
      "Layer sheets and walnuts; cut diamonds before baking.",
      "Bake at 180°C for 30 minutes; pour the warm honey-lemon syrup over; cool.",
    ],
    timeMinutes: 50,
    budgetTier: 2,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-halva-style-w3",
    name: { en: "Tahini Halva-Style Sweet", hindi: "हलवा स्टाइल ताहिनी" },
    category: "dessert",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2262073", grams: 300 }, // sesame butter
      { foodId: "usda-169640", grams: 120 }, // honey
      { foodId: "usda-2346394", grams: 30 }, // walnuts
      { foodId: "usda-170919", grams: 1 }, // cardamom
    ],
    method: [
      "Warm the honey until it runs; stir in the sesame butter and cardamom off the heat.",
      "Press into a lined tin with the walnuts.",
      "Chill until set; slice small, halva is rich.",
    ],
    timeMinutes: 15,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "fridge"],
  },
  {
    id: "dish-loukoumades-w3",
    name: { en: "Loukoumades (Honey Dumplings)", hindi: "लूकूमाडेस" },
    category: "dessert",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 280 }, // wheat flour
      { foodId: "usda-322892", grams: 100 }, // milk
      { foodId: "usda-171287", grams: 60 }, // egg
      { foodId: "usda-169640", grams: 130 }, // honey
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-171025", grams: 40 }, // sunflower oil
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Make a thick batter of flour, milk, egg and 120 ml water; rest 30 minutes.",
      "Fry spoonfuls in oil until golden puffs.",
      "Soak in warm honey; serve with cinnamon.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-churros-style-w3",
    name: { en: "Churros-Style Sticks", hindi: "चुरोस स्टाइल" },
    category: "dessert",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 250 }, // wheat flour
      { foodId: "usda-334247", grams: 90 }, // sugars
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-171314", grams: 20 }, // butter
      { foodId: "usda-171025", grams: 40 }, // sunflower oil
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Boil 150 ml water with the ghee; stir in the flour to a dough; cool slightly.",
      "Pipe or roll sticks.",
      "Fry in oil until crisp; roll in cinnamon sugar.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-arroz-con-leche-w3",
    name: { en: "Arroz con Leche", hindi: "अरोज़ कॉन लेचे" },
    category: "dessert",
    servings: 3,
    cuisine: "international",
    lines: [
      { foodId: "usda-2512381", grams: 150 }, // rice
      { foodId: "usda-322892", grams: 700 }, // milk
      { foodId: "usda-171287", grams: 60 }, // egg
      { foodId: "usda-334247", grams: 80 }, // sugars
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-167746", grams: 10 }, // lemons
      { foodId: "usda-171314", grams: 10 }, // butter
    ],
    method: [
      "Cook the rice in 300 ml water until it bursts.",
      "Add the milk; simmer, stirring, 25 minutes to a creamy pudding.",
      "Sweeten; add cinnamon and lemon; serve warm or cold.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-natillas-w3",
    name: { en: "Natillas (Spanish Custard)", hindi: "नातियास" },
    category: "dessert",
    servings: 3,
    cuisine: "international",
    lines: [
      { foodId: "usda-322892", grams: 700 }, // milk
      { foodId: "usda-171287", grams: 300 }, // egg
      { foodId: "usda-334247", grams: 90 }, // sugars
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-167746", grams: 8 }, // lemons
      { foodId: "usda-168936", grams: 10 }, // wheat flour
    ],
    method: [
      "Whisk eggs, sugar and flour; pour the warm milk over.",
      "Cook, stirring, until it coats the spoon, never boil.",
      "Chill with cinnamon over; serve cold.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "fridge"],
  },
  {
    id: "dish-apple-crumble-w3",
    name: { en: "Apple Crumble", hindi: "एप्पल क्रम्बल" },
    category: "dessert",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-171688", grams: 600 }, // apples
      { foodId: "usda-2346396", grams: 120 }, // oats
      { foodId: "usda-168936", grams: 100 }, // wheat flour
      { foodId: "usda-334247", grams: 80 }, // sugars
      { foodId: "usda-171314", grams: 40 }, // butter
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Slice the apples into a dish with half the sugar and the cinnamon.",
      "Rub ghee into oats, flour, salt and the rest of the sugar to crumbs; cover the apples.",
      "Bake at 180°C for 35 minutes; serve warm.",
    ],
    timeMinutes: 45,
    budgetTier: 2,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-peach-cobbler-style-w3",
    name: { en: "Peach Cobbler-Style Bake", hindi: "पीच कॉबलर स्टाइल" },
    category: "dessert",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-325430", grams: 600 }, // peaches
      { foodId: "usda-168936", grams: 200 }, // wheat flour
      { foodId: "usda-322892", grams: 120 }, // milk
      { foodId: "usda-171287", grams: 60 }, // egg
      { foodId: "usda-334247", grams: 80 }, // sugars
      { foodId: "usda-171314", grams: 35 }, // butter
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Slice the peaches into a dish with half the sugar.",
      "Make a batter of flour, milk, egg, ghee and the rest of the sugar; pour over.",
      "Bake at 180°C for 35 minutes until golden and bubbling.",
    ],
    timeMinutes: 45,
    budgetTier: 2,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-banana-bread-style-w3",
    name: { en: "Banana Bread-Style Loaf", hindi: "बनाना ब्रेड स्टाइल" },
    category: "dessert",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-173944", grams: 350 }, // bananas
      { foodId: "usda-168936", grams: 250 }, // wheat flour
      { foodId: "usda-171287", grams: 120 }, // egg
      { foodId: "usda-334247", grams: 70 }, // sugars
      { foodId: "usda-2346394", grams: 50 }, // walnuts
      { foodId: "usda-171314", grams: 30 }, // butter
      { foodId: "usda-322892", grams: 60 }, // milk
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Mash the bananas; whisk with egg, milk, ghee and sugar.",
      "Fold in flour, walnuts, cinnamon and salt.",
      "Bake in a loaf tin at 175°C for 45 minutes; cool before slicing.",
    ],
    timeMinutes: 55,
    budgetTier: 2,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-carrot-cake-style-w3",
    name: { en: "Carrot Cake-Style Loaf", hindi: "कैरट केक स्टाइल" },
    category: "dessert",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2258586", grams: 300 }, // carrots
      { foodId: "usda-168936", grams: 230 }, // wheat flour
      { foodId: "usda-171287", grams: 180 }, // egg
      { foodId: "usda-334247", grams: 80 }, // sugars
      { foodId: "usda-2346394", grams: 60 }, // walnuts
      { foodId: "usda-171025", grams: 35 }, // sunflower oil
      { foodId: "usda-169079", grams: 100 }, // cream
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-173468", grams: 1 }, // salt
      { foodId: "usda-169640", grams: 20 }, // honey
    ],
    method: [
      "Whisk eggs, sugar and oil; fold in flour, grated carrot, walnuts and cinnamon.",
      "Bake in a loaf tin at 175°C for 45 minutes.",
      "Spread cream cheese beaten with honey over the cooled loaf.",
    ],
    timeMinutes: 55,
    budgetTier: 2,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-oat-cookies-w3",
    name: { en: "Oat & Peanut Butter Cookies", hindi: "ओट पीनट कुकीज़" },
    category: "dessert",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346396", grams: 220 }, // oats
      { foodId: "usda-324860", grams: 120 }, // peanut butter
      { foodId: "usda-171287", grams: 120 }, // egg
      { foodId: "usda-334247", grams: 60 }, // sugars
      { foodId: "usda-173944", grams: 100 }, // bananas
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Mash the banana; mix everything to a dough.",
      "Scoop cookies onto a tray.",
      "Bake at 175°C for 15 minutes; cool, they set as they cool.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-rice-pudding-intl-w3",
    name: { en: "Baked Rice Pudding", hindi: "बेक्ड राइस पुडिंग" },
    category: "dessert",
    servings: 3,
    cuisine: "international",
    lines: [
      { foodId: "usda-2512381", grams: 130 }, // rice
      { foodId: "usda-322892", grams: 750 }, // milk
      { foodId: "usda-334247", grams: 70 }, // sugars
      { foodId: "usda-171287", grams: 60 }, // egg
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-171314", grams: 10 }, // butter
    ],
    method: [
      "Stir rice, milk, sugar and egg in a buttered (ghee) dish.",
      "Bake at 160°C for 55 minutes until set with a golden skin.",
      "Serve warm with cinnamon.",
    ],
    timeMinutes: 60,
    budgetTier: 2,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-bread-butter-pudding-w3",
    name: { en: "Apple Bread Pudding", hindi: "ब्रेड बटर पुडिंग" },
    category: "dessert",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168013", grams: 300 }, // bread
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-322892", grams: 450 }, // milk
      { foodId: "usda-171688", grams: 150 }, // apples
      { foodId: "usda-2346394", grams: 30 }, // walnuts
      { foodId: "usda-334247", grams: 60 }, // sugars
      { foodId: "usda-171314", grams: 30 }, // butter
      { foodId: "usda-171320", grams: 1 }, // cinnamon
    ],
    method: [
      "Butter (ghee) the bread; layer in a dish.",
      "Whisk eggs, milk and sugar; pour over; rest 15 minutes.",
      "Bake at 180°C for 35 minutes until puffed and golden.",
    ],
    timeMinutes: 45,
    budgetTier: 2,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-fruit-fool-w3",
    name: { en: "Berry Fool", hindi: "बेरी फूल" },
    category: "dessert",
    servings: 2,
    cuisine: "international",
    lines: [
      { foodId: "usda-327699", grams: 350 }, // strawberries
      { foodId: "usda-173946", grams: 200 }, // blackberries
      { foodId: "usda-330137", grams: 450 }, // yogurt
      { foodId: "usda-2346396", grams: 40 }, // oats
      { foodId: "usda-2346394", grams: 30 }, // walnuts
      { foodId: "usda-169640", grams: 80 }, // honey
    ],
    method: [
      "Crush half the berries with the honey.",
      "Fold through the yogurt with the rest of the berries and the toasted oats.",
      "Chill; serve in glasses.",
    ],
    timeMinutes: 15,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove", "fridge"],
  },
  {
    id: "dish-zabaglione-style-w3",
    name: { en: "Zabaglione-Style Egg Custard", hindi: "ज़ाबाग्लियोन स्टाइल" },
    category: "dessert",
    servings: 2,
    cuisine: "international",
    lines: [
      { foodId: "usda-171287", grams: 300 }, // egg
      { foodId: "usda-169640", grams: 80 }, // honey
      { foodId: "usda-322892", grams: 60 }, // milk
      { foodId: "usda-327699", grams: 200 }, // strawberries
    ],
    method: [
      "Whisk the eggs (yolks' spirit, stated) and honey in a bowl over simmering water.",
      "Add the milk gradually; whisk 8 minutes to a thick, warm foam.",
      "Serve over strawberries at once.",
    ],
    timeMinutes: 20,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-pb-fudge-squares-w3",
    name: { en: "Peanut Butter Fudge-Style Squares", hindi: "पीनट बटर फज" },
    category: "dessert",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-324860", grams: 250 }, // peanut butter
      { foodId: "usda-169640", grams: 100 }, // honey
      { foodId: "usda-2346396", grams: 100 }, // oats
      { foodId: "usda-322892", grams: 60 }, // milk
      { foodId: "usda-171314", grams: 20 }, // butter
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Warm peanut butter, honey, milk and ghee until they pour together.",
      "Stir in the oats and salt; press into a lined tin.",
      "Chill until set; cut small squares.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "fridge"],
  },
  {
    id: "dish-semolina-cake-revani-w3",
    name: { en: "Revani-Style Semolina Cake", hindi: "रेवानी स्टाइल" },
    category: "dessert",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2003588", grams: 250 }, // flour
      { foodId: "usda-330137", grams: 200 }, // yogurt
      { foodId: "usda-171287", grams: 180 }, // egg
      { foodId: "usda-334247", grams: 130 }, // sugars
      { foodId: "usda-167746", grams: 15 }, // lemons
      { foodId: "usda-171314", grams: 25 }, // butter
      { foodId: "usda-2346393", grams: 20 }, // almonds
    ],
    method: [
      "Whisk eggs and half the sugar; fold in semolina, yogurt and ghee; bake at 180°C for 30 minutes.",
      "Boil the rest of the sugar with 80 ml water and lemon to a syrup.",
      "Pour over the hot cake; scatter almonds; cool.",
    ],
    timeMinutes: 45,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "oven"],
  },
  {
    id: "dish-stracciatella-w3",
    name: { en: "Stracciatella Soup", hindi: "स्ट्राचियातेला सूप" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-168462", grams: 200 }, // spinach
      { foodId: "usda-325036", grams: 25 }, // parmesan
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer the spinach in 700 ml salted water for 3 minutes.",
      "Whisk eggs and parmesan; swirl into the broth in ribbons.",
      "Serve with parsley.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-potage-pea-w3",
    name: { en: "Potage Saint-Germain (Pea Soup)", hindi: "पोताज सेंट-जर्मेन" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170419", grams: 600 }, // peas
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-173475", grams: 5 }, // spearmint
      { foodId: "usda-322892", grams: 100 }, // milk
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer peas and onion in 650 ml water for 18 minutes.",
      "Blend smooth with the mint.",
      "Stir in the milk; serve.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-carrot-ginger-soup-w3",
    name: { en: "Carrot Ginger Soup", hindi: "कैरट जिंजर सूप" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2258586", grams: 650 }, // carrots
      { foodId: "usda-169231", grams: 20 }, // ginger root
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-167746", grams: 20 }, // lemons
    ],
    method: [
      "Simmer carrot, ginger and onion in 650 ml water for 22 minutes.",
      "Blend smooth with cumin.",
      "Serve with lemon.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-pepper-soup-roast-w3",
    name: { en: "Roasted Pepper Soup", hindi: "रोस्टेड पेपर सूप" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170483", grams: 600 }, // drumstick pods
      { foodId: "usda-170457", grams: 250 }, // tomatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-171413", grams: 12 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Roast the peppers until blackened; peel.",
      "Simmer with tomato, onion, garlic and bay in 550 ml water for 15 minutes; blend smooth.",
      "Serve with olive oil.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-cauliflower-soup-w3",
    name: { en: "Cauliflower Soup", hindi: "फूलगोभी सूप" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2685573", grams: 650 }, // cauliflower
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-322892", grams: 150 }, // milk
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer cauliflower, onion and garlic in 650 ml water for 20 minutes.",
      "Blend smooth with the milk and pepper.",
      "Serve hot.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-broccoli-soup-w3",
    name: { en: "Broccoli Soup", hindi: "ब्रोकली सूप" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-321900", grams: 600 }, // broccoli
      { foodId: "usda-2346401", grams: 150 }, // potatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-167746", grams: 20 }, // lemons
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer broccoli, potato, onion and garlic in 650 ml water for 15 minutes.",
      "Blend half of it, the soup should keep some texture.",
      "Serve with lemon.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-cioppino-w3",
    name: { en: "Cioppino-Style Fish Stew", hindi: "चियोपिनो स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2684444", grams: 350 }, // cod
      { foodId: "usda-175179", grams: 300 }, // crustaceans
      { foodId: "usda-170457", grams: 350 }, // tomatoes
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170483", grams: 120 }, // drumstick pods
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 12 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Cook onion, pepper, garlic and tomato in olive oil to a base.",
      "Add 450 ml water; simmer 12 minutes.",
      "Add fish and prawns; poach 6 minutes; serve with parsley.",
    ],
    timeMinutes: 35,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-bourride-w3",
    name: { en: "Bourride-Style Fish Soup", hindi: "बूरीद स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-333374", grams: 600 }, // haddock
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-1104647", grams: 12 }, // garlic
      { foodId: "usda-171287", grams: 120 }, // egg
      { foodId: "usda-167746", grams: 20 }, // lemons
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 12 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer haddock, potato and onion in 550 ml water for 18 minutes.",
      "Whisk egg, garlic and lemon; temper with the broth; stir back in off the boil.",
      "Serve with parsley and olive oil.",
    ],
    timeMinutes: 35,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-zarzuela-w3",
    name: { en: "Zarzuela de Mariscos", hindi: "ज़ार्ज़ुएला" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2684444", grams: 300 }, // cod
      { foodId: "usda-175179", grams: 300 }, // crustaceans
      { foodId: "usda-170457", grams: 250 }, // tomatoes
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-2346394", grams: 30 }, // walnuts
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Cook onion, tomato and garlic in olive oil to a sofrito with 400 ml water.",
      "Add fish and prawns; poach 7 minutes.",
      "Pound walnuts, parsley and garlic to a picada; stir in to thicken.",
    ],
    timeMinutes: 40,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-suquet-w3",
    name: { en: "Suquet de Peix", hindi: "सुकेत दे पेइश" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2684442", grams: 550 }, // tilapia
      { foodId: "usda-2346401", grams: 300 }, // potatoes
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-2346394", grams: 25 }, // walnuts
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Cook onion, tomato and garlic in olive oil; add 400 ml water and the potato; simmer 15 minutes.",
      "Add the fish; poach 8 minutes.",
      "Stir in a garlic-walnut picada; serve.",
    ],
    timeMinutes: 40,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-marmitako-w3",
    name: { en: "Marmitako (Tuna & Potato Stew)", hindi: "मार्मिटाको" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-334194", grams: 450 }, // tuna
      { foodId: "usda-2346401", grams: 450 }, // potatoes
      { foodId: "usda-170483", grams: 200 }, // drumstick pods
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Cook onion, pepper, tomato and garlic in olive oil.",
      "Add potato and 350 ml water; simmer 20 minutes.",
      "Add the tuna for the last 3 minutes; serve with parsley.",
    ],
    timeMinutes: 40,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-cucumber-kefir-soup-w3",
    name: { en: "Cold Cucumber Soup with Kefir", hindi: "ठंडा खीरा सूप" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "cnf-6999", grams: 600 }, // kefir
      { foodId: "usda-2346406", grams: 400 }, // cucumber
      { foodId: "usda-171287", grams: 180 }, // egg
      { foodId: "usda-170416", grams: 8 }, // parsley
      { foodId: "usda-1104647", grams: 4 }, // garlic
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Grate the cucumber; stir into the kefir with 150 ml cold water, garlic and salt.",
      "Chill hard.",
      "Serve with chopped egg and parsley.",
    ],
    timeMinutes: 10,
    budgetTier: 2,
    enriched: false,
    equipment: ["fridge"],
    noCook: true,
  },
  {
    id: "dish-spinach-soup-se-w3",
    name: { en: "Nässelsoppa-Style Spinach Soup", hindi: "नैसलसोप्पा स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168462", grams: 500 }, // spinach
      { foodId: "usda-171287", grams: 240 }, // egg
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-322892", grams: 100 }, // milk
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer spinach and onion in 600 ml water for 10 minutes; blend coarse.",
      "Stir in the milk and pepper.",
      "Serve with halved eggs.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-mushroom-soup-clear-w3",
    name: { en: "Clear Mushroom Soup", hindi: "क्लियर मशरूम सूप" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-1750347", grams: 500 }, // mushrooms
      { foodId: "usda-170284", grams: 80 }, // barley
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-2258586", grams: 60 }, // carrots
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer mushrooms, barley, onion and carrot in 650 ml water for 25 minutes.",
      "Rest 10 minutes, mushroom broth deepens as it sits.",
      "Serve with parsley.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-barley-veg-soup-w3",
    name: { en: "Barley Vegetable Soup", hindi: "बार्ली वेज सूप" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170284", grams: 120 }, // barley
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-2258586", grams: 120 }, // carrots
      { foodId: "usda-2346407", grams: 150 }, // cabbage
      { foodId: "usda-2346400", grams: 100 }, // beans
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer everything in 650 ml water for 38 minutes.",
      "Rest 5 minutes.",
      "Serve with parsley.",
    ],
    timeMinutes: 45,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chicken-noodle-soup-w3",
    name: { en: "Chicken Noodle Soup", hindi: "चिकन नूडल सूप" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 450 }, // breast
      { foodId: "usda-168936", grams: 150 }, // wheat flour
      { foodId: "usda-2258586", grams: 150 }, // carrots
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170416", grams: 8 }, // parsley
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the chicken in 650 ml water for 25 minutes; shred it.",
      "Roll and cut the noodles; cook in the broth with carrot and onion.",
      "Serve with parsley.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-matzo-ball-style-w3",
    name: { en: "Matzo Ball-Style Soup", hindi: "मात्ज़ो बॉल स्टाइल सूप" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 450 }, // breast
      { foodId: "usda-168867", grams: 80 }, // cornmeal
      { foodId: "usda-171287", grams: 120 }, // egg
      { foodId: "usda-2258586", grams: 150 }, // carrots
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-170416", grams: 8 }, // parsley
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the chicken in 650 ml water for 30 minutes; shred it.",
      "Whisk cornmeal, eggs, oil and salt to a batter; rest 20 minutes; drop spoonfuls into the simmering broth.",
      "Cook 15 minutes; serve with carrot and parsley.",
    ],
    timeMinutes: 45,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-wonton-soup-w3",
    name: { en: "Wonton-Style Soup", hindi: "वॉन्टन स्टाइल सूप" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 150 }, // wheat flour
      { foodId: "usda-2514745", grams: 300 }, // ground
      { foodId: "usda-2685572", grams: 200 }, // cabbage
      { foodId: "usda-169231", grams: 12 }, // ginger root
      { foodId: "usda-790646", grams: 50 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Make small wontons of flour dough (60 ml water) and pork-ginger filling.",
      "Simmer in 650 ml water with bok choy for 8 minutes.",
      "Serve in the broth with onion.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-pho-bo-style-w3",
    name: { en: "Pho Bo-Style Beef Noodle Soup", hindi: "फो बो स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 400 }, // grass-fed
      { foodId: "usda-168936", grams: 180 }, // wheat flour
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-169231", grams: 20 }, // ginger root
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170919", grams: 1 }, // cardamom
      { foodId: "usda-169997", grams: 10 }, // coriander (cilantro) leaves
      { foodId: "usda-173475", grams: 6 }, // spearmint
      { foodId: "usda-168156", grams: 30 }, // lime juice
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Char onion and ginger; simmer with beef, cinnamon and cardamom in 800 ml water for 30 minutes; slice the beef.",
      "Cook the noodles in the broth.",
      "Serve with herbs, lime and chilli.",
    ],
    timeMinutes: 45,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kimchi-guk-w3",
    name: { en: "Kimchi Guk (Kimchi Soup)", hindi: "किमची गुक" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170392", grams: 350 }, // cabbage
      { foodId: "usda-172448", grams: 250 }, // tofu
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170497", grams: 3 }, // peppers
      { foodId: "usda-171025", grams: 6 }, // sunflower oil
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Simmer kimchi and onion in 650 ml water for 18 minutes.",
      "Add tofu and garlic; simmer 5 minutes.",
      "Serve clear and hot.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-sayur-bening-w3",
    name: { en: "Sayur Bening (Clear Vegetable Soup)", hindi: "सायुर बेनिंग" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168462", grams: 350 }, // spinach
      { foodId: "usda-2710826", grams: 200 }, // corn
      { foodId: "usda-2258586", grams: 80 }, // carrots
      { foodId: "usda-790646", grams: 50 }, // onions
      { foodId: "usda-1104647", grams: 5 }, // garlic
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer corn, carrot and onion in 650 ml water for 10 minutes.",
      "Add spinach and garlic; cook 3 minutes.",
      "Serve clear.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-sayur-asem-w3",
    name: { en: "Sayur Asem (Tamarind Vegetable Soup)", hindi: "सायुर आसेम" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-167763", grams: 25 }, // tamarinds
      { foodId: "usda-2346400", grams: 150 }, // beans
      { foodId: "usda-2346407", grams: 150 }, // cabbage
      { foodId: "usda-2710826", grams: 120 }, // corn
      { foodId: "usda-2258586", grams: 80 }, // carrots
      { foodId: "usda-172430", grams: 40 }, // peanuts
      { foodId: "usda-790646", grams: 50 }, // onions
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-334247", grams: 6 }, // sugars
    ],
    method: [
      "Simmer tamarind, onion and cayenne in 650 ml water for 10 minutes.",
      "Add the vegetables and peanuts; cook 12 minutes.",
      "Serve sour-sweet and hot.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-caprese-w3",
    name: { en: "Caprese Salad", hindi: "काप्रेसे सलाद" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170457", grams: 500 }, // tomatoes
      { foodId: "usda-329370", grams: 250 }, // mozzarella
      { foodId: "usda-170416", grams: 8 }, // parsley
      { foodId: "usda-171413", grams: 16 }, // olive oil
      { foodId: "usda-173468", grams: 2 }, // salt
      { foodId: "usda-167746", grams: 10 }, // lemons
    ],
    method: [
      "Slice the tomato and mozzarella thick.",
      "Layer with parsley (basil's stand-in in the set, stated).",
      "Dress with olive oil, lemon and salt.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-greek-salad-w3",
    name: { en: "Greek Salad (Horiatiki)", hindi: "ग्रीक सलाद" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170457", grams: 450 }, // tomatoes
      { foodId: "usda-2346406", grams: 300 }, // cucumber
      { foodId: "usda-170483", grams: 150 }, // drumstick pods
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-332791", grams: 60 }, // olives
      { foodId: "usda-2259796", grams: 150 }, // feta
      { foodId: "usda-171413", grams: 16 }, // olive oil
      { foodId: "usda-173468", grams: 2 }, // salt
      { foodId: "usda-167746", grams: 15 }, // lemons
    ],
    method: [
      "Chop the vegetables large.",
      "Lay the feta over in one piece, horiatiki is not crumbled.",
      "Dress with olive oil and lemon.",
    ],
    timeMinutes: 10,
    budgetTier: 2,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-german-potato-salad-w3",
    name: { en: "German Potato Salad (Warm)", hindi: "जर्मन पोटैटो सलाद" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346401", grams: 600 }, // potatoes
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-168296", grams: 100 }, // cured
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-167746", grams: 25 }, // lemons
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-334247", grams: 4 }, // sugars
    ],
    method: [
      "Boil the potatoes in 100 ml water; slice warm.",
      "Soften the onion in oil; add lemon, sugar and a splash of the potato water.",
      "Toss with the potatoes and ham; serve warm with parsley.",
    ],
    timeMinutes: 30,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-coleslaw-yogurt-w3",
    name: { en: "Coleslaw with Yogurt Dressing", hindi: "कोलस्लॉ योगर्ट" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346407", grams: 450 }, // cabbage
      { foodId: "usda-2258586", grams: 200 }, // carrots
      { foodId: "usda-330137", grams: 180 }, // yogurt
      { foodId: "usda-167746", grams: 20 }, // lemons
      { foodId: "usda-334247", grams: 6 }, // sugars
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Shred the cabbage and carrot fine.",
      "Whisk yogurt, lemon, sugar and salt.",
      "Toss and rest 15 minutes; serve cold.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-lentil-salad-fr-w3",
    name: { en: "French Lentil Salad", hindi: "फ्रेंच दाल सलाद" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2644283", grams: 230 }, // lentils
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-2258586", grams: 80 }, // carrots
      { foodId: "usda-170416", grams: 8 }, // parsley
      { foodId: "usda-1104647", grams: 5 }, // garlic
      { foodId: "usda-167746", grams: 35 }, // lemons
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer the lentils in 400 ml water until just tender; drain.",
      "Toss warm with onion, carrot, garlic and parsley.",
      "Dress with lemon and olive oil.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-three-bean-salad-w3",
    name: { en: "Three Bean Salad", hindi: "थ्री बीन सलाद" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-175193", grams: 180 }, // beans
      { foodId: "usda-175204", grams: 180 }, // beans
      { foodId: "usda-2346400", grams: 200 }, // beans
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-167746", grams: 35 }, // lemons
      { foodId: "usda-334247", grams: 10 }, // sugars
      { foodId: "usda-171413", grams: 12 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Blanch the green beans; cook the dried beans (canned white beans in the set's form, stated).",
      "Toss everything with lemon, sugar, oil and salt.",
      "Rest 30 minutes; serve cold.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chickpea-salad-med-w3",
    name: { en: "Mediterranean Chickpea Salad", hindi: "मेडिटेरेनियन चना सलाद" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2644282", grams: 250 }, // chickpeas
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-2346406", grams: 200 }, // cucumber
      { foodId: "usda-2259796", grams: 80 }, // feta
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170416", grams: 8 }, // parsley
      { foodId: "usda-167746", grams: 35 }, // lemons
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cook the chickpeas (or canned in the set's form, stated); cool.",
      "Toss with the vegetables, feta and parsley.",
      "Dress with lemon and olive oil.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-sunomono-w3",
    name: { en: "Sunomono (Cucumber Salad)", hindi: "सुनोमोनो" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346406", grams: 500 }, // cucumber
      { foodId: "usda-167746", grams: 35 }, // lemons
      { foodId: "usda-334247", grams: 12 }, // sugars
      { foodId: "usda-170150", grams: 8 }, // sesame seeds
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Slice the cucumber paper-thin; salt and rest 10 minutes; squeeze.",
      "Dress with lemon, sugar and sesame.",
      "Serve cold.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-gomaae-spinach-w3",
    name: { en: "Spinach Gomaae", hindi: "स्पिनाच गोमाए" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168462", grams: 550 }, // spinach
      { foodId: "usda-2262073", grams: 35 }, // sesame butter
      { foodId: "usda-334247", grams: 8 }, // sugars
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Blanch the spinach in 100 ml water; squeeze dry; cut.",
      "Pound the sesame butter with sugar and salt to a dressing.",
      "Toss the spinach through; serve.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-watermelon-feta-w3",
    name: { en: "Watermelon & Feta Salad", hindi: "वॉटरमेलन फेटा सलाद" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-167765", grams: 600 }, // watermelon
      { foodId: "usda-2259796", grams: 120 }, // feta
      { foodId: "usda-332791", grams: 40 }, // olives
      { foodId: "usda-173475", grams: 6 }, // spearmint
      { foodId: "usda-167746", grams: 15 }, // lemons
      { foodId: "usda-171413", grams: 8 }, // olive oil
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Cube the watermelon large.",
      "Scatter feta, olives and mint.",
      "Dress with lemon and a thread of olive oil; serve cold.",
    ],
    timeMinutes: 10,
    budgetTier: 2,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-orange-carrot-ma-w3",
    name: { en: "Moroccan Orange & Carrot Salad", hindi: "मोरक्कन ऑरेंज कैरट सलाद" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2258586", grams: 400 }, // carrots
      { foodId: "usda-746771", grams: 300 }, // oranges
      { foodId: "usda-167746", grams: 20 }, // lemons
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-169640", grams: 10 }, // honey
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Grate the carrot coarse; segment the oranges.",
      "Toss with lemon, honey, cinnamon and parsley.",
      "Rest 15 minutes; serve cold.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-carrot-apple-salad-w3",
    name: { en: "Carrot & Apple Salad", hindi: "कैरट एप्पल सलाद" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2258586", grams: 400 }, // carrots
      { foodId: "usda-171688", grams: 300 }, // apples
      { foodId: "usda-2346394", grams: 40 }, // walnuts
      { foodId: "usda-167746", grams: 30 }, // lemons
      { foodId: "usda-169640", grams: 10 }, // honey
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Grate the carrot and apple.",
      "Toss with lemon at once so the apple stays pale.",
      "Add walnuts and honey; serve.",
    ],
    timeMinutes: 10,
    budgetTier: 2,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-roast-cauli-salad-w3",
    name: { en: "Roasted Cauliflower & Tahini Salad", hindi: "रोस्टेड फूलगोभी सलाद" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2685573", grams: 600 }, // cauliflower
      { foodId: "usda-2262073", grams: 40 }, // sesame butter
      { foodId: "usda-167746", grams: 35 }, // lemons
      { foodId: "usda-1104647", grams: 5 }, // garlic
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Roast the cauliflower in oil at 210°C for 25 minutes until charred at the edges.",
      "Whisk sesame butter, lemon, garlic and a splash of water to a sauce.",
      "Dress the cauliflower; serve with parsley and cayenne.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-broccoli-salad-w3",
    name: { en: "Broccoli & Almond Salad", hindi: "ब्रोकली बादाम सलाद" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-321900", grams: 550 }, // broccoli
      { foodId: "usda-330137", grams: 120 }, // yogurt
      { foodId: "usda-2346393", grams: 40 }, // almonds
      { foodId: "usda-790646", grams: 50 }, // onions
      { foodId: "usda-167746", grams: 25 }, // lemons
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Blanch the broccoli in 80 ml water for 2 minutes; cool fast.",
      "Toast the almonds.",
      "Toss with yogurt, onion and lemon; serve.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-quinoa-salad-w3",
    name: { en: "Quinoa Herb Salad", hindi: "किनोआ हर्ब सलाद" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168874", grams: 180 }, // quinoa
      { foodId: "usda-2346406", grams: 200 }, // cucumber
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-170416", grams: 10 }, // parsley
      { foodId: "usda-173475", grams: 6 }, // spearmint
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cook the quinoa in 300 ml water; cool.",
      "Toss with the vegetables and herbs.",
      "Dress with lemon and olive oil.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-couscous-salad-w3",
    name: { en: "Couscous Salad with Chickpeas", hindi: "कूसकूस सलाद" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-169699", grams: 220 }, // couscous
      { foodId: "usda-2644282", grams: 180 }, // chickpeas
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-2346406", grams: 150 }, // cucumber
      { foodId: "usda-170416", grams: 8 }, // parsley
      { foodId: "usda-167746", grams: 35 }, // lemons
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Pour 250 ml boiling water over the couscous; rest 10 minutes; fluff.",
      "Fold in chickpeas and vegetables.",
      "Dress with lemon and olive oil.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-riso-salad-w3",
    name: { en: "Insalata di Riso", hindi: "इंसालाटा दी रिसो" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2512381", grams: 220 }, // rice
      { foodId: "usda-334194", grams: 200 }, // tuna
      { foodId: "usda-171287", grams: 180 }, // egg
      { foodId: "usda-170419", grams: 120 }, // peas
      { foodId: "usda-170483", grams: 120 }, // drumstick pods
      { foodId: "usda-332791", grams: 30 }, // olives
      { foodId: "usda-167746", grams: 25 }, // lemons
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cook the rice in 350 ml water; cool.",
      "Fold in tuna, chopped egg, peas, pepper and olives.",
      "Dress with lemon and olive oil; chill.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "fridge"],
  },
  {
    id: "dish-endive-orange-w3",
    name: { en: "Endive & Orange Salad", hindi: "एंडाइव ऑरेंज सलाद" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168412", grams: 350 }, // endive
      { foodId: "usda-746771", grams: 300 }, // oranges
      { foodId: "usda-2346394", grams: 40 }, // walnuts
      { foodId: "usda-167746", grams: 15 }, // lemons
      { foodId: "usda-171413", grams: 10 }, // olive oil
      { foodId: "usda-173468", grams: 1 }, // salt
    ],
    method: [
      "Tear the endives; segment the oranges.",
      "Toss with walnuts.",
      "Dress with lemon and olive oil.",
    ],
    timeMinutes: 10,
    budgetTier: 2,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-fish-papillote-w3",
    name: { en: "Fish en Papillote", hindi: "फिश एन पापियोत" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2684444", grams: 600 }, // cod
      { foodId: "usda-2685568", grams: 250 }, // squash
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-167746", grams: 30 }, // lemons
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-1104647", grams: 5 }, // garlic
      { foodId: "usda-171413", grams: 10 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Lay fish, zucchini, tomato, garlic and lemon on parchment parcels; drizzle oil.",
      "Seal and bake at 190°C for 15 minutes.",
      "Serve in the parcel.",
    ],
    timeMinutes: 25,
    budgetTier: 3,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-poached-salmon-herbs-w3",
    name: { en: "Poached Salmon with Herbs", hindi: "पोच्ड सैल्मन" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2684441", grams: 600 }, // salmon
      { foodId: "usda-167746", grams: 30 }, // lemons
      { foodId: "usda-170416", grams: 8 }, // parsley
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-330137", grams: 120 }, // yogurt
      { foodId: "usda-2346406", grams: 100 }, // cucumber
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Poach the salmon in 400 ml water with lemon, parsley and bay for 10 minutes, barely simmering.",
      "Stir cucumber into the yogurt with salt.",
      "Serve the salmon with the sauce.",
    ],
    timeMinutes: 20,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-white-cut-chicken-w3",
    name: { en: "White Cut Chicken with Ginger", hindi: "व्हाइट कट चिकन" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 650 }, // breast
      { foodId: "usda-169231", grams: 30 }, // ginger root
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Poach the chicken in 700 ml water for 25 minutes; rest in the liquor.",
      "Chop the chicken.",
      "Pour hot oil over ginger and onion; serve as the dip with coriander.",
    ],
    timeMinutes: 35,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-hiyayakko-w3",
    name: { en: "Hiyayakko (Chilled Tofu)", hindi: "हियायाक्को" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-172448", grams: 500 }, // tofu
      { foodId: "usda-169231", grams: 15 }, // ginger root
      { foodId: "usda-790646", grams: 50 }, // onions
      { foodId: "usda-169997", grams: 6 }, // coriander (cilantro) leaves
      { foodId: "usda-2262073", grams: 10 }, // sesame butter
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Chill the tofu well; cut into blocks.",
      "Top with grated ginger, onion and coriander.",
      "Serve with a sesame-salt sprinkle.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: ["fridge"],
    noCook: true,
  },
  {
    id: "dish-tofu-scramble-w3",
    name: { en: "Tofu Scramble", hindi: "टोफू स्क्रैम्बल" },
    category: "breakfast",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-172448", grams: 500 }, // tofu
      { foodId: "usda-170483", grams: 150 }, // drumstick pods
      { foodId: "usda-168462", grams: 150 }, // spinach
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Crumble the tofu.",
      "Fry onion and peppers in oil; add tofu and spices; fry until dry at the edges.",
      "Wilt the spinach through; serve.",
    ],
    timeMinutes: 15,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-veg-frittata-w3",
    name: { en: "Vegetable Frittata", hindi: "वेजिटेबल फ्रिट्टाटा" },
    category: "breakfast",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-171287", grams: 480 }, // egg
      { foodId: "usda-2685568", grams: 200 }, // squash
      { foodId: "usda-170483", grams: 150 }, // drumstick pods
      { foodId: "usda-168462", grams: 100 }, // spinach
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Soften the vegetables in oil.",
      "Pour in the eggs; cook on low, covered, for 12 minutes.",
      "Rest; serve warm or cold in wedges.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-eggwhite-omelette-w3",
    name: { en: "Egg White & Spinach Omelette", hindi: "एग व्हाइट ऑमलेट" },
    category: "breakfast",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-172183", grams: 350 }, // egg
      { foodId: "usda-171287", grams: 120 }, // egg
      { foodId: "usda-168462", grams: 200 }, // spinach
      { foodId: "usda-1750347", grams: 100 }, // mushrooms
      { foodId: "usda-170457", grams: 100 }, // tomatoes
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 2 }, // salt
      { foodId: "usda-170931", grams: 1 }, // pepper
    ],
    method: [
      "Wilt the spinach and mushrooms in oil.",
      "Whisk whites and the egg; pour in.",
      "Fold softly; serve with tomato.",
    ],
    timeMinutes: 12,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-stuffed-peppers-quinoa-w3",
    name: { en: "Stuffed Peppers with Quinoa", hindi: "स्टफ्ड पेपर्स किनोआ" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170483", grams: 600 }, // drumstick pods
      { foodId: "usda-168874", grams: 150 }, // quinoa
      { foodId: "usda-170457", grams: 200 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-2259796", grams: 80 }, // feta
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 12 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cook the quinoa in 300 ml water; mix with tomato, onion, feta and parsley.",
      "Fill the peppers.",
      "Bake at 180°C for 30 minutes.",
    ],
    timeMinutes: 45,
    budgetTier: 1,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-gemista-w3",
    name: { en: "Gemista (Stuffed Tomatoes & Peppers)", hindi: "गेमिस्ता" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170457", grams: 400 }, // tomatoes
      { foodId: "usda-170483", grams: 350 }, // drumstick pods
      { foodId: "usda-2512381", grams: 200 }, // rice
      { foodId: "usda-790646", grams: 120 }, // onions
      { foodId: "usda-170416", grams: 10 }, // parsley
      { foodId: "usda-173475", grams: 5 }, // spearmint
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-171413", grams: 16 }, // olive oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Hollow the tomatoes and peppers; chop the tomato flesh.",
      "Mix rice, onion, herbs and tomato flesh; fill the vegetables; wedge potato between them.",
      "Add 250 ml water; bake at 180°C for 45 minutes.",
    ],
    timeMinutes: 55,
    budgetTier: 2,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-zucchini-boats-w3",
    name: { en: "Zucchini Boats with Lentils", hindi: "ज़ुकीनी बोट्स" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2685568", grams: 600 }, // squash
      { foodId: "usda-2644283", grams: 180 }, // lentils
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 5 }, // garlic
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-2259796", grams: 50 }, // feta
      { foodId: "usda-171413", grams: 10 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer the lentils in 250 ml water until tender; mix with tomato, onion, garlic and cumin.",
      "Halve and hollow the zucchini; fill.",
      "Bake at 180°C for 25 minutes; scatter feta.",
    ],
    timeMinutes: 40,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "oven"],
  },
  {
    id: "dish-tian-w3",
    name: { en: "Tian Provençal", hindi: "तियान प्रोवेंसाल" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2685568", grams: 300 }, // squash
      { foodId: "usda-2685577", grams: 300 }, // eggplant
      { foodId: "usda-170457", grams: 350 }, // tomatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171413", grams: 14 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Slice everything thin; layer in overlapping rows over the onion.",
      "Drizzle olive oil; add 60 ml water.",
      "Bake at 180°C for 40 minutes; serve with parsley.",
    ],
    timeMinutes: 50,
    budgetTier: 1,
    enriched: false,
    equipment: ["oven"],
  },
  {
    id: "dish-mushroom-steaks-w3",
    name: { en: "Grilled Mushroom Steaks", hindi: "ग्रिल्ड मशरूम स्टेक्स" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-1750347", grams: 650 }, // mushrooms
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-170931", grams: 1 }, // pepper
      { foodId: "usda-171413", grams: 12 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-167746", grams: 20 }, // lemons
    ],
    method: [
      "Toss the mushrooms with garlic, oil, salt and pepper.",
      "Grill hard, 5 minutes a side, until they give up their water and char.",
      "Serve with parsley and lemon.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-cauli-steak-tahini-w3",
    name: { en: "Cauliflower Steaks with Tahini", hindi: "फूलगोभी स्टेक ताहिनी" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2685573", grams: 700 }, // cauliflower
      { foodId: "usda-2262073", grams: 50 }, // sesame butter
      { foodId: "usda-167746", grams: 35 }, // lemons
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-170416", grams: 6 }, // parsley
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cut the cauliflower into thick slabs; roast in oil at 210°C for 25 minutes.",
      "Whisk sesame butter, lemon and garlic to a sauce.",
      "Serve the steaks under the sauce with parsley.",
    ],
    timeMinutes: 35,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-lettuce-wraps-tofu-w3",
    name: { en: "Tofu Lettuce Wraps", hindi: "टोफू लेट्यूस रैप्स" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-172448", grams: 450 }, // tofu
      { foodId: "usda-1750347", grams: 200 }, // mushrooms
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-1104647", grams: 6 }, // garlic
      { foodId: "usda-2346407", grams: 250 }, // cabbage
      { foodId: "usda-2262073", grams: 15 }, // sesame butter
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Crumble and fry the tofu with mushroom, carrot, ginger and garlic until dry and golden.",
      "Season with sesame butter and cayenne.",
      "Spoon into cabbage leaves; eat with your hands.",
    ],
    timeMinutes: 20,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-nam-tok-w3",
    name: { en: "Nam Tok (Grilled Beef Salad)", hindi: "नाम टोक" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168608", grams: 500 }, // grass-fed
      { foodId: "usda-168156", grams: 50 }, // lime juice
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169997", grams: 10 }, // coriander (cilantro) leaves
      { foodId: "usda-173475", grams: 8 }, // spearmint
      { foodId: "usda-170106", grams: 4 }, // peppers
      { foodId: "usda-2346407", grams: 150 }, // cabbage
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Grill the beef to medium; rest; slice thin.",
      "Toss warm with lime, onion, herbs and chillies.",
      "Serve over cabbage.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-urap-w3",
    name: { en: "Urap (Vegetables with Coconut)", hindi: "उराप" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346400", grams: 250 }, // beans
      { foodId: "usda-2346407", grams: 200 }, // cabbage
      { foodId: "usda-2258586", grams: 120 }, // carrots
      { foodId: "usda-170169", grams: 45 }, // coconut meat
      { foodId: "usda-1104647", grams: 5 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-168156", grams: 20 }, // lime juice
      { foodId: "usda-173468", grams: 3 }, // salt
      { foodId: "usda-334247", grams: 4 }, // sugars
    ],
    method: [
      "Blanch the vegetables in 100 ml water in turns; drain well.",
      "Pound coconut, garlic, cayenne, turmeric, lime and sugar to a dressing.",
      "Toss the vegetables through; serve at room temperature.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-acar-w3",
    name: { en: "Acar (Pickled Vegetables)", hindi: "अचार इंडोनेशियाई" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346406", grams: 300 }, // cucumber
      { foodId: "usda-2258586", grams: 200 }, // carrots
      { foodId: "usda-2346407", grams: 150 }, // cabbage
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-167746", grams: 45 }, // lemons
      { foodId: "usda-334247", grams: 12 }, // sugars
      { foodId: "usda-170497", grams: 3 }, // peppers
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Cut the vegetables into matchsticks.",
      "Warm 60 ml water with lemon, sugar, turmeric and salt; pour over.",
      "Rest 1 hour; serve cold.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-oi-muchim-w3",
    name: { en: "Oi Muchim (Korean Cucumber Salad)", hindi: "ओई मुचिम" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346406", grams: 500 }, // cucumber
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-1104647", grams: 5 }, // garlic
      { foodId: "usda-170150", grams: 8 }, // sesame seeds
      { foodId: "usda-167746", grams: 20 }, // lemons
      { foodId: "usda-334247", grams: 5 }, // sugars
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Slice the cucumber; salt and rest 10 minutes; squeeze.",
      "Toss with cayenne, garlic, sesame, lemon and sugar.",
      "Serve cold.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-shiraae-w3",
    name: { en: "Shiraae (Tofu-Dressed Vegetables)", hindi: "शिराए" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-172448", grams: 300 }, // tofu
      { foodId: "usda-2346400", grams: 200 }, // beans
      { foodId: "usda-2258586", grams: 120 }, // carrots
      { foodId: "usda-2262073", grams: 25 }, // sesame butter
      { foodId: "usda-334247", grams: 6 }, // sugars
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Blanch the beans and carrot in 60 ml water; cool.",
      "Mash the tofu smooth with sesame butter, sugar and salt.",
      "Fold the vegetables through; chill.",
    ],
    timeMinutes: 15,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove", "fridge"],
  },
  {
    id: "dish-kinpira-w3",
    name: { en: "Kinpira (Carrot & Bean Braise)", hindi: "किनपिरा" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2258586", grams: 350 }, // carrots
      { foodId: "usda-2346400", grams: 250 }, // beans
      { foodId: "usda-170150", grams: 8 }, // sesame seeds
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-334247", grams: 6 }, // sugars
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Cut the carrot and beans into matchsticks.",
      "Fry in oil for 3 minutes; add 60 ml water, sugar and salt; braise until dry and glossy.",
      "Scatter sesame and cayenne.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-agebitashi-w3",
    name: { en: "Nasu Agebitashi (Eggplant in Broth)", hindi: "नासु आगेबिताशी" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2685577", grams: 600 }, // eggplant
      { foodId: "usda-169231", grams: 12 }, // ginger root
      { foodId: "usda-790646", grams: 40 }, // onions
      { foodId: "usda-172442", grams: 15 }, // miso
      { foodId: "usda-171025", grams: 16 }, // sunflower oil
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Fry the eggplant in oil until soft and golden; drain.",
      "Simmer 300 ml water with ginger, onion and miso for the broth.",
      "Soak the eggplant in the broth for 20 minutes; serve at room temperature.",
    ],
    timeMinutes: 25,
    budgetTier: 1,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chikuzenni-w3",
    name: { en: "Chikuzenni-Style Simmered Vegetables", hindi: "चिकुज़ेन्नी स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 350 }, // breast
      { foodId: "usda-2346401", grams: 250 }, // potatoes
      { foodId: "usda-2258586", grams: 200 }, // carrots
      { foodId: "usda-2346400", grams: 120 }, // beans
      { foodId: "usda-1750347", grams: 120 }, // mushrooms
      { foodId: "usda-334247", grams: 8 }, // sugars
      { foodId: "usda-171025", grams: 10 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Fry the chicken and vegetables in oil.",
      "Add 350 ml water and sugar; simmer 20 minutes.",
      "Rest, nimono flavours settle as it cools; serve warm.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-caldo-de-pollo-w3r",
    name: { en: "Caldo de Pollo", hindi: "काल्डो दे पोलो" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646171", grams: 500 }, // thigh
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-2258586", grams: 150 }, // carrots
      { foodId: "usda-2710826", grams: 150 }, // corn
      { foodId: "usda-2685568", grams: 150 }, // squash
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the chicken thighs in 900 ml water for 25 minutes; skim.",
      "Add potato, carrot and corn; simmer 10 minutes.",
      "Add zucchini and garlic; simmer 5 minutes more.",
      "Shred the chicken into the broth and serve with lemon at the table.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-soupe-joumou-w3r",
    name: { en: "Soupe Joumou", hindi: "सूप जौमू" },
    category: "main",
    servings: 5,
    cuisine: "international",
    lines: [
      { foodId: "usda-168475", grams: 600 }, // squash
      { foodId: "cnf-6286", grams: 250 }, // composite cuts
      { foodId: "usda-2346407", grams: 200 }, // cabbage
      { foodId: "usda-2258586", grams: 150 }, // carrots
      { foodId: "usda-2346401", grams: 150 }, // potatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170938", grams: 1 }, // thyme
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the squash in 800 ml water until soft; blend half of it back in.",
      "Add the cooked stewing beef, cabbage, carrot and potato.",
      "Simmer 20 minutes with thyme and garlic.",
      "Serve steaming, the New Year soup of Haiti.",
    ],
    timeMinutes: 50,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-zuppa-di-ceci-w3r",
    name: { en: "Zuppa di Ceci", hindi: "ज़ुप्पा दी चेची" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-173800", grams: 500 }, // chickpeas (garbanzo beans
      { foodId: "usda-168462", grams: 150 }, // spinach
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-171413", grams: 15 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Soften onion, carrot and garlic in the olive oil.",
      "Add chickpeas and 600 ml water; simmer 20 minutes.",
      "Mash a ladleful back in to thicken; wilt the spinach through.",
      "Serve with black pepper.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-bulalo-w3r",
    name: { en: "Bulalo", hindi: "बुलालो" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "cnf-6286", grams: 400 }, // composite cuts
      { foodId: "usda-2710826", grams: 200 }, // corn
      { foodId: "usda-2346407", grams: 250 }, // cabbage
      { foodId: "usda-2346400", grams: 150 }, // beans
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170931", grams: 2 }, // pepper
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the cooked stewing beef in 900 ml water for 20 minutes; skim well.",
      "Add corn and onion; simmer 10 minutes.",
      "Add cabbage and snap beans for the last 5 minutes.",
      "Serve the clear broth with the beef and vegetables.",
    ],
    timeMinutes: 60,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-suam-na-mais-w3r",
    name: { en: "Suam na Mais", hindi: "सुआम ना माइस" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2710826", grams: 400 }, // corn
      { foodId: "usda-175179", grams: 250 }, // crustaceans
      { foodId: "usda-168462", grams: 150 }, // spinach
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-171025", grams: 8 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Scrape the corn kernels and simmer them in 700 ml water for 12 minutes.",
      "Add garlic, onion and the shrimp.",
      "Cook 3 minutes until the shrimp turn pink; wilt the spinach in.",
      "Serve at once.",
    ],
    timeMinutes: 25,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-nigerian-pepper-soup-w3r",
    name: { en: "Nigerian Pepper Soup", hindi: "नाइजीरियाई पेपर सूप" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646171", grams: 400 }, // thigh
      { foodId: "usda-2684442", grams: 300 }, // tilapia
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-170497", grams: 10 }, // peppers
      { foodId: "usda-169231", grams: 15 }, // ginger root
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the chicken in 900 ml water with ginger and chilli for 20 minutes.",
      "Add the tilapia (the set's white fish) and onion.",
      "Cook 6 minutes until the fish flakes.",
      "Serve the broth very hot, sipped slowly.",
    ],
    timeMinutes: 35,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-sopa-de-tortilla-w3r",
    name: { en: "Sopa de Tortilla", hindi: "सोपा दे तोर्तिया" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-170457", grams: 400 }, // tomatoes
      { foodId: "usda-2646170", grams: 200 }, // breast
      { foodId: "cnf-3997", grams: 120 }, // tortilla
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-171413", grams: 12 }, // olive oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Blend tomato, onion and garlic; simmer the sauce in the oil for 8 minutes.",
      "Add 700 ml water and the chicken; simmer 12 minutes and shred the chicken in.",
      "Crisp the tortilla strips in a dry pan.",
      "Serve the broth over the strips.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-kakavia-w3r",
    name: { en: "Kakavia", hindi: "काकाविया" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2684442", grams: 500 }, // tilapia
      { foodId: "usda-2346401", grams: 250 }, // potatoes
      { foodId: "usda-2685568", grams: 150 }, // squash
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-171413", grams: 20 }, // olive oil
      { foodId: "usda-167746", grams: 40 }, // lemons
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Layer potato, zucchini, tomato and onion in a pot with 800 ml water; simmer 15 minutes.",
      "Lay the tilapia (the set's white fish) on top; cook 8 minutes.",
      "Dress with olive oil and lemon.",
      "Serve the fish in its broth.",
    ],
    timeMinutes: 35,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chorba-frik-w3r",
    name: { en: "Chorba Frik", hindi: "चोरबा फ़्रीक" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-174370", grams: 250 }, // ground
      { foodId: "usda-170688", grams: 80 }, // bulgur
      { foodId: "usda-173800", grams: 150 }, // chickpeas (garbanzo beans
      { foodId: "usda-170457", grams: 250 }, // tomatoes
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-169997", grams: 15 }, // coriander (cilantro) leaves
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Brown the ground lamb with onion; add tomato and 800 ml water.",
      "Stir in the bulgur (frik, cracked green wheat, is stood in for by bulgur, stated) and chickpeas.",
      "Simmer 25 minutes until the grains swell.",
      "Scatter coriander leaf and serve.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-ratatouille-w3r",
    name: { en: "Ratatouille", hindi: "रातातुई" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2685577", grams: 400 }, // eggplant
      { foodId: "usda-2685568", grams: 300 }, // squash
      { foodId: "usda-170483", grams: 200 }, // drumstick pods
      { foodId: "usda-170457", grams: 300 }, // tomatoes
      { foodId: "usda-790646", grams: 150 }, // onions
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-171413", grams: 30 }, // olive oil
      { foodId: "usda-170938", grams: 1 }, // thyme
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Soften the onion and peppers in olive oil.",
      "Add eggplant and zucchini; cook 10 minutes.",
      "Add tomato, garlic and thyme; simmer 20 minutes until silky.",
      "Rest 10 minutes; serve warm, not hot.",
    ],
    timeMinutes: 45,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-tzatziki-w3r",
    name: { en: "Tzatziki", hindi: "त्ज़ात्ज़िकी" },
    category: "side",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2259794", grams: 400 }, // yogurt
      { foodId: "usda-2346406", grams: 300 }, // cucumber
      { foodId: "usda-1104647", grams: 8 }, // garlic
      { foodId: "usda-172233", grams: 10 }, // dill weed
      { foodId: "usda-171413", grams: 10 }, // olive oil
      { foodId: "usda-167746", grams: 20 }, // lemons
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Grate the cucumber, salt it and squeeze it very dry.",
      "Fold into the Greek yogurt with garlic, dill and lemon.",
      "Dress with the olive oil; chill 30 minutes before serving.",
    ],
    timeMinutes: 10,
    budgetTier: 1,
    enriched: false,
    equipment: ["fridge"],
    noCook: true,
  },
  {
    id: "dish-boeuf-bourguignon-style-w3r",
    name: { en: "Boeuf Bourguignon-Style", hindi: "बफ़ बुर्गिन्यॉं स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "cnf-6286", grams: 600 }, // composite cuts
      { foodId: "usda-2258586", grams: 200 }, // carrots
      { foodId: "usda-790646", grams: 250 }, // onions
      { foodId: "usda-1750347", grams: 200 }, // mushrooms
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-171413", grams: 15 }, // olive oil
      { foodId: "usda-170938", grams: 1 }, // thyme
      { foodId: "usda-170917", grams: 1 }, // bay leaf
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Brown the cooked stewing beef in the oil; set aside.",
      "Soften onion, carrot and mushroom in the same pot.",
      "Return the beef with tomato, thyme, bay and 300 ml water (the wine of the original is replaced, stated).",
      "Braise on the lowest flame for 60 minutes; serve with its vegetables.",
    ],
    timeMinutes: 90,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-coq-au-vin-style-w3r",
    name: { en: "Coq au Vin-Style", hindi: "कोक ओ वां स्टाइल" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646171", grams: 600 }, // thigh
      { foodId: "usda-1750347", grams: 200 }, // mushrooms
      { foodId: "usda-790646", grams: 200 }, // onions
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-168296", grams: 60 }, // cured
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-171413", grams: 12 }, // olive oil
      { foodId: "usda-170938", grams: 1 }, // thyme
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Brown the chicken thighs and the ham in the oil.",
      "Add onion, carrot and mushroom; soften 8 minutes.",
      "Add tomato, thyme and 250 ml water (the wine of the original is replaced, stated).",
      "Braise 35 minutes until the chicken is tender.",
    ],
    timeMinutes: 60,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-chanko-nabe-w3r",
    name: { en: "Chanko Nabe", hindi: "चांको नाबे" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646171", grams: 500 }, // thigh
      { foodId: "usda-172448", grams: 250 }, // tofu
      { foodId: "usda-2685572", grams: 200 }, // cabbage
      { foodId: "usda-1750347", grams: 150 }, // mushrooms
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-172442", grams: 45 }, // miso
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Bring 450 ml water to a simmer with ginger; whisk in the miso.",
      "Add chicken and carrot; simmer 8 minutes.",
      "Add tofu, bok choy and mushrooms for 4 minutes.",
      "Serve the pot at the table, broth and all.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-samgyetang-w3r",
    name: { en: "Samgyetang", hindi: "सामग्येतांग" },
    category: "main",
    servings: 3,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646171", grams: 600 }, // thigh
      { foodId: "usda-2646170", grams: 300 }, // breast
      { foodId: "usda-2512381", grams: 120 }, // rice
      { foodId: "usda-1104647", grams: 30 }, // garlic
      { foodId: "usda-169231", grams: 15 }, // ginger root
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Pack the chicken pieces with the washed rice, garlic and ginger.",
      "Cover with 900 ml water; simmer gently for 45 minutes.",
      "The rice thickens the broth as it bursts.",
      "Serve each bowl with chicken, rice and broth together.",
    ],
    timeMinutes: 60,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-japchae-style-w3r",
    name: { en: "Japchae-Style Noodles", hindi: "जापचे स्टाइल नूडल्स" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-169738", grams: 200 }, // pasta
      { foodId: "usda-2646174", grams: 200 }, // chuck
      { foodId: "usda-168462", grams: 150 }, // spinach
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-1750347", grams: 150 }, // mushrooms
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-2262073", grams: 20 }, // sesame butter
      { foodId: "usda-170150", grams: 15 }, // sesame seeds
      { foodId: "usda-334247", grams: 20 }, // sugars
      { foodId: "usda-171025", grams: 15 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cook the whole-wheat pasta (glass noodles' stand-in in the set, stated) and drain.",
      "Sear the beef strips; stir-fry carrot, mushroom and onion.",
      "Toss everything with sesame butter, sesame seed, sugar and salt.",
      "Wilt the spinach through and serve.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-hui-guo-rou-w3r",
    name: { en: "Hui Guo Rou", hindi: "हुई गुओ रोउ" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646168", grams: 450 }, // loin
      { foodId: "usda-170483", grams: 200 }, // drumstick pods
      { foodId: "usda-2346407", grams: 200 }, // cabbage
      { foodId: "usda-172442", grams: 25 }, // miso
      { foodId: "usda-170497", grams: 6 }, // peppers
      { foodId: "usda-1104647", grams: 10 }, // garlic
      { foodId: "usda-169231", grams: 10 }, // ginger root
      { foodId: "usda-171025", grams: 20 }, // sunflower oil
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Simmer the pork loin whole for 15 minutes; cool and slice thin.",
      "Fry the slices until their edges crisp.",
      "Add peppers, cabbage, chilli, garlic and ginger.",
      "Fold in the miso (the fermented bean paste's stand-in, stated) and serve.",
    ],
    timeMinutes: 30,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-panang-w3r",
    name: { en: "Panang Curry", hindi: "पनांग करी" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646171", grams: 500 }, // thigh
      { foodId: "usda-170172", grams: 250 }, // coconut milk
      { foodId: "usda-172430", grams: 40 }, // peanuts
      { foodId: "usda-170483", grams: 150 }, // drumstick pods
      { foodId: "usda-170932", grams: 2 }, // pepper
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-334247", grams: 15 }, // sugars
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Fry the spices in a spoon of the coconut milk until fragrant.",
      "Add chicken and the rest of the coconut milk; simmer 15 minutes.",
      "Stir in ground peanut and sugar.",
      "Serve thick, with rice.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-khao-soi-w3r",
    name: { en: "Khao Soi", hindi: "खाओ सोई" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646171", grams: 500 }, // thigh
      { foodId: "usda-170172", grams: 300 }, // coconut milk
      { foodId: "usda-169738", grams: 200 }, // pasta
      { foodId: "usda-172231", grams: 2 }, // turmeric
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-790646", grams: 80 }, // onions
      { foodId: "usda-167746", grams: 30 }, // lemons
      { foodId: "usda-171025", grams: 12 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Cook the whole-wheat pasta (the noodle of the set, stated) and drain.",
      "Fry turmeric and cumin in the oil; add coconut milk and onion.",
      "Simmer the chicken in the curry for 15 minutes.",
      "Serve the curry over the noodles with lemon.",
    ],
    timeMinutes: 35,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-curry-laksa-w3r",
    name: { en: "Curry Laksa", hindi: "करी लक्सा" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646170", grams: 300 }, // breast
      { foodId: "usda-175179", grams: 200 }, // crustaceans
      { foodId: "usda-172448", grams: 150 }, // tofu
      { foodId: "usda-170172", grams: 250 }, // coconut milk
      { foodId: "usda-169738", grams: 150 }, // pasta
      { foodId: "usda-172231", grams: 2 }, // turmeric
      { foodId: "usda-170932", grams: 1 }, // pepper
      { foodId: "usda-790646", grams: 60 }, // onions
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Fry onion and spices; add coconut milk and 500 ml water.",
      "Simmer the chicken for 10 minutes; add prawns and tofu for 3.",
      "Cook the pasta (the noodle of the set, stated) and divide into bowls.",
      "Ladle the curry and its proteins over.",
    ],
    timeMinutes: 30,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-ayam-masak-merah-w3r",
    name: { en: "Ayam Masak Merah", hindi: "आयम मासाक मेराह" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646171", grams: 550 }, // thigh
      { foodId: "usda-170457", grams: 300 }, // tomatoes
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170497", grams: 8 }, // peppers
      { foodId: "usda-169231", grams: 12 }, // ginger root
      { foodId: "usda-334247", grams: 15 }, // sugars
      { foodId: "usda-171025", grams: 25 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Brown the chicken in the oil; set aside.",
      "Blend tomato, onion, chilli and ginger; fry the paste until its oil rises.",
      "Return the chicken with sugar and salt; simmer 20 minutes.",
      "Serve the sauce glossy and red.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "mixer_grinder"],
  },
  {
    id: "dish-kare-kare-w3r",
    name: { en: "Kare-Kare", hindi: "कारे-कारे" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "cnf-6286", grams: 400 }, // composite cuts
      { foodId: "usda-324860", grams: 80 }, // peanut butter
      { foodId: "usda-2685577", grams: 200 }, // eggplant
      { foodId: "usda-2346400", grams: 150 }, // beans
      { foodId: "usda-2685572", grams: 150 }, // cabbage
      { foodId: "usda-2512381", grams: 30 }, // rice
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Simmer the cooked stewing beef in 400 ml water for 15 minutes.",
      "Whisk in the peanut butter and ground rice to a thick sauce.",
      "Add eggplant and snap beans for 8 minutes; bok choy for 2.",
      "Serve with the sauce coating everything.",
    ],
    timeMinutes: 60,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-pinakbet-w3r",
    name: { en: "Pinakbet", hindi: "पिनाकबेट" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646168", grams: 300 }, // loin
      { foodId: "usda-2685577", grams: 250 }, // eggplant
      { foodId: "usda-169260", grams: 200 }, // okra
      { foodId: "usda-168475", grams: 200 }, // squash
      { foodId: "usda-2346400", grams: 150 }, // beans
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-172442", grams: 20 }, // miso
      { foodId: "usda-173468", grams: 2 }, // salt
    ],
    method: [
      "Layer tomato, squash, eggplant, okra and beans over the pork in a pot.",
      "Dot with miso (shrimp paste's fermented stand-in, stated) and 150 ml water.",
      "Cover and steam-stew 20 minutes without stirring.",
      "Shake the pot once; serve.",
    ],
    timeMinutes: 35,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-jian-bing-w3r",
    name: { en: "Jian Bing", hindi: "जियान बिंग" },
    category: "breakfast",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-168936", grams: 170 }, // wheat flour
      { foodId: "usda-174288", grams: 30 }, // chickpea flour (besan)
      { foodId: "usda-171287", grams: 200 }, // egg
      { foodId: "usda-2346407", grams: 150 }, // cabbage
      { foodId: "usda-2258586", grams: 100 }, // carrots
      { foodId: "usda-169997", grams: 20 }, // coriander (cilantro) leaves
      { foodId: "usda-790646", grams: 40 }, // onions
      { foodId: "usda-170497", grams: 4 }, // peppers
      { foodId: "usda-170150", grams: 10 }, // sesame seeds
      { foodId: "usda-171025", grams: 15 }, // sunflower oil
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Whisk flour and besan (the mung flour's stand-in, stated) into a thin batter.",
      "Ladle onto a hot oiled pan and spread paper-thin.",
      "Crack an egg over, spread it, and scatter coriander, onion, sesame and the shredded cabbage and carrot.",
      "Fold and serve hot, cut in two.",
    ],
    timeMinutes: 20,
    budgetTier: 1,
    enriched: false,
    equipment: [],
    noCook: true,
  },
  {
    id: "dish-kaalilaatikko-w3r",
    name: { en: "Kaalilaatikko", hindi: "कालिलातिक्को" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2346407", grams: 700 }, // cabbage
      { foodId: "usda-168608", grams: 350 }, // grass-fed
      { foodId: "usda-2512381", grams: 150 }, // rice
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-173410", grams: 15 }, // butter
      { foodId: "usda-173468", grams: 3 }, // salt
    ],
    method: [
      "Soften the shredded cabbage and onion in the butter.",
      "Brown the ground beef; stir in the washed rice.",
      "Layer cabbage and beef in a dish with 250 ml water.",
      "Bake covered at 180°C for 45 minutes until the rice is tender.",
    ],
    timeMinutes: 60,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove", "oven"],
  },
  {
    id: "dish-mansaf-w3r",
    name: { en: "Mansaf", hindi: "मनसफ़" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-174370", grams: 500 }, // ground
      { foodId: "usda-2512381", grams: 350 }, // rice
      { foodId: "usda-2259794", grams: 300 }, // yogurt
      { foodId: "usda-2346393", grams: 40 }, // almonds
      { foodId: "usda-173410", grams: 30 }, // butter
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Simmer the ground lamb (pieces' stand-in in the set, stated) in 500 ml water for 30 minutes.",
      "Cook the rice separately with cinnamon.",
      "Warm the Greek yogurt (jameed's stand-in, stated) into a sauce with the lamb's broth.",
      "Serve rice, lamb and sauce in layers, crowned with almonds fried in butter.",
    ],
    timeMinutes: 60,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kabsa-w3r",
    name: { en: "Kabsa", hindi: "कबसा" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646171", grams: 600 }, // thigh
      { foodId: "usda-2512381", grams: 400 }, // rice
      { foodId: "usda-2258586", grams: 150 }, // carrots
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-170457", grams: 150 }, // tomatoes
      { foodId: "usda-2346393", grams: 30 }, // almonds
      { foodId: "usda-171025", grams: 35 }, // sunflower oil
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-170923", grams: 1 }, // cumin seed
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Brown the chicken in the oil with the spices.",
      "Add onion, carrot and tomato; cook 8 minutes.",
      "Add rice and 700 ml water; cover and steam 25 minutes.",
      "Rest 10 minutes; serve crowned with almonds.",
    ],
    timeMinutes: 55,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-maqluba-w3r",
    name: { en: "Maqluba", hindi: "मक़लूबा" },
    category: "main",
    servings: 4,
    cuisine: "international",
    lines: [
      { foodId: "usda-2646171", grams: 500 }, // thigh
      { foodId: "usda-2512381", grams: 350 }, // rice
      { foodId: "usda-2685577", grams: 300 }, // eggplant
      { foodId: "usda-2685573", grams: 250 }, // cauliflower
      { foodId: "usda-2346401", grams: 200 }, // potatoes
      { foodId: "usda-171025", grams: 40 }, // sunflower oil
      { foodId: "usda-172231", grams: 1 }, // turmeric
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Fry the eggplant, cauliflower and potato in the oil until golden.",
      "Layer them with the chicken and washed rice in a pot.",
      "Add 600 ml salted water; cover and cook 30 minutes.",
      "Rest, then turn the pot upside down onto a platter.",
    ],
    timeMinutes: 60,
    budgetTier: 3,
    enriched: false,
    equipment: ["stove"],
  },
  {
    id: "dish-kibbeh-w3r",
    name: { en: "Kibbeh", hindi: "किब्बेह" },
    category: "snack",
    servings: 5,
    cuisine: "international",
    lines: [
      { foodId: "usda-170688", grams: 250 }, // bulgur
      { foodId: "usda-168608", grams: 400 }, // grass-fed
      { foodId: "usda-790646", grams: 100 }, // onions
      { foodId: "usda-2346392", grams: 30 }, // pine nuts
      { foodId: "usda-171320", grams: 1 }, // cinnamon
      { foodId: "usda-171025", grams: 30 }, // sunflower oil
      { foodId: "usda-173468", grams: 4 }, // salt
    ],
    method: [
      "Soak the bulgur 20 minutes; squeeze dry and knead with half the beef and the onion.",
      "Season the rest of the beef with pine nuts and cinnamon.",
      "Shape shells of the bulgur mix, fill, and seal into torpedoes.",
      "Fry in oil until deep brown, about 6 minutes.",
    ],
    timeMinutes: 40,
    budgetTier: 2,
    enriched: false,
    equipment: ["stove"],
  },
];
