# BLOOM: NUTRITION › PLAN, BRIEF v7 — "Plan, as a day"

Read this before touching Nutrition › Plan, the sub-nav, the sidebar points card,
or any `<details>`. Precedence: **v7 > v6 > v4 > rulebook**. Registry: M-138…M-159
in `docs/MISTAKES.md`. Reviewer score at brief time: ~13/50; target ≥ 40/50.

The Plan tab reads like a settings document: a heading, a paragraph, a table, more
paragraphs. A plan is a **day**, so the page should look like one: a horizontal path
from waking to bed, the meals as clean rows, the balance as a flower, the adjustments
as a short list.

**Owner override (2026-11-19, supersedes §3.5 of the originating brief):** the sidebar
points card goes back to the NORMAL (pre-v4-Slice-2) version. Do not redesign it.

## Hard rules (do not break)

1. **Never change targets, the target formula, the plan composer's dish selection, or
   any calorie/protein number.** Display only. Anything that looks wrong in the numbers
   goes in the REPORT (below), never a silent change.
2. **Say it once.** A name, kcal or protein value appears once per meal row. A fact
   appears in one component only.
3. **Planner returns data; `src/lib/reasons.ts` owns the words** (≤ 140 chars per
   detail). No prose in the plan-view lib.
4. **Solid = measured, dashed/hatched = estimated or planned.** Applies to chips,
   meters, flower petals, rail connectors, estimated times.
5. **One gold-filled button per viewport; flat; no gradient, no glow.** The primary
   "Log meal" follows the clock (`pickPrimaryMeal`). Everything else is neutral.
6. **No empty column shown as data ("—").** If a value is unknown, show a word
   ("Morning") or nothing.
7. **No card-in-card.** Meals are rows inside one panel.
8. **Respect `hideCalories`** everywhere on this page (no kcal in the stat strip,
   the rail or the rows when it is on).
9. **Wellbeing:** never "left", "to go", "burn", "earn", "cheat", "failed", "junk",
   "clean". Calories are never the hero when hidden. Gaps are "Open groups",
   not "No X yet".
10. **Motion:** transform/opacity only (one-shot stroke-dashoffset allowed), house
    durations/easings, everything inside `prefers-reduced-motion`.
11. The rail "now" ring is the **only** looping animation on the page.

House adaptations: TypeScript/React + vitest/jsdom guards instead of Playwright; the
lib layer is the contract authority; format helpers in `src/lib/format.ts`; copy in
`src/lib/reasons.ts`; BloomSheet, not native `<dialog>`; seeded accounts → fixture
states in tests (new / mid / power, incl. hideCalories).

## Slices (one PR each)

### N1 — Single source of truth (no visual change)
- `src/lib/nutrition/planView.ts`: `buildPlanView({plan, log, prefs, now, byFoodId,
  byDishId})` with `sortMeals` (breakfast, lunch, snack, dinner — ONE order for rail
  AND meals), `mealTotals` (dish + INCLUDED add-ons only, the only place a meal's
  totals are computed), `pickPrimaryMeal` (in-window unlogged → next upcoming
  unlogged → none; windows are UI windows, not advice), rail stops, balance (ONE
  groups array feeds flower + headline + chips; meters carry eaten / planned /
  target separately), totals (plan vs guide), adjustments.
- `adjustments[]` is planner-owned data (`{kind, ...data}`, max 3) derived by ONE
  function (`adjustmentsOf`) from the plan's reasons; both the balance prose
  partition and the adjusted list read from that derivation (M-138 data half).
- `adjustmentCopy()` in `src/lib/reasons.ts` (protein-lean / kitchen-relaxed /
  meal-added; unknown kinds dropped, never rendered raw; protein-lean under 7 days
  carries "Early read · N days" badge data; banned words "to go" / "left" / "failed").
- Level progress: `rankFor` in `src/lib/progression/ranks.ts` is already the single
  level source for sidebar, Today and Rewards — do NOT fork it into a new helper.
- `fmtInt` (en-IN grouping) in `src/lib/format.ts`; no raw "1350" on this page.
- VERIFY: add-on semantics (M-147 — header 313 = 276 + 37 proves top-ups are
  included in totals); the 5-vs-6 food-group sources (M-151); the white rainbow
  circle's DOM presence (M-158, amending M-48/M-90).

### N2 — Primitives
- Segmented goal control (sliding neutral thumb, radio inputs, arrow keys native,
  no gold). Changing the goal goes through ONE `setGoal()` and must not make the
  page disagree with Assessment/Programmes without saying so (M-115).
- Underline sub-nav (aria-current="page", sliding indicator, sticky, 48px),
  replacing the pills (M-155).
- One `.more` disclosure style used by EVERY `<details>` (M-157).
- Stat strip (Energy, Protein, Water, Meals); guide values are dashed badges;
  water via `fmtLitres`.
- Day rail (7 stops; meal stops link to `#meal-{slot}`; done = sage check drawn in;
  now = accent ring with a soft pulse; later = outline; estimated times
  dashed-underlined; no dashes ever).

### N3 — Meals as rows (M-141, M-146–M-150, M-159)
- One panel, rows separated by 1px borders, uniform height on desktop; macros in
  four FIXED-width columns so values align down the page; name/kcal/protein ONCE
  per row.
- Cooking badge from dish data; amber + dashed when it violates the user's kitchen
  answers (M-139 display half).
- Primary gold button only on the clock-picked meal (M-149); logged rows show
  sage "Logged", button disabled, photo at 60%.
- Add-ons say what they are: a chip for an included top-up, Remove/Add inside the
  row's details (M-147 display half).
- Local-language name only when the curated-real flag says so (M-148). Never
  auto-transliterate.
- Photos render only when reviewed; a load error falls back to the petal tile.
  Non-food photos are REPORTED, not silently shown (M-150).

### N4 — Balance + adjustments (M-138, M-140, M-151, M-152, M-154)
- Balance: flower (8 petals, states eaten/planned/open from the ONE groups array)
  + one serif hero numeral + two-layer meters (solid = eaten, hatched = plan
  reach) + one legend + one source chip + "Open groups" dashed chips.
  ZERO paragraphs. "To go" is gone.
- Adjustments: rows (icon, title, optional dashed badge, ≤ 140-char detail,
  optional action) rendered from the ONE adjustments array via `adjustmentCopy`.
  Empty → one `.empty-row`, never a card.

### N5 — Header + shell (M-142, M-143, M-156, M-158)
- Plan header: H2 "Today's plan" (not the goal name), one sub-line, dashed
  estimate chip, ghost "Suggest different meals" (renamed from "Compose again").
  The "Composed to land near…" sentence and the duplicate goal H2 are deleted.
- Sidebar points card: OWNER OVERRIDE — the pre-v4-Slice-2 normal version (see
  header note), NOT a redesign.
- M-158 verdict recorded in N1: the white rainbow circle is not in the app DOM.

### N6 — Rubric review
Score the page on the 10-dimension rubric (hierarchy, scannability, rhythm,
alignment, colour, type, data viz, consistency, interaction, brand), 1–5 each.
Target ≥ 4 on all. Attach scores and the three-account screenshots to the PR.
Do not grade leniently: the reviewer will compare.

## Method 14 addendum (2026-11-20 — M-160, M-161; PLAN_METHOD_VERSION 14)

Two composer rules the owner asked for on the live page; they bind every
future slice that touches composition:

- **A curry gets its base.** A lunch/dinner anchor the gravy derivation
  (`dishIsGravyStyle`, recipe structure only — ingredient lines + method
  text, never the dish's name) calls gravy-style is served ONE base at a
  fixed half serving: phulka for a North Indian anchor, steamed rice
  otherwise, each the fallback for the other when gated out of the pool.
  The base is counted in the meal and the day; the repair re-strikes the
  day around it (re-picks judge whole plates; a based meal is never
  re-picked). Never a base at breakfast, at the snack, beside a dry
  anchor, or beside a one-pot/rice/bread anchor. The plain Steamed Rice
  is a library dish like any other (recipe provenance, honestly
  photo-less); the library is 1,203 dishes.
- **The snack's seat is the person's choice.** Preference
  `health.snackPlacement.v1`: "In the longest gap" (default — the P12
  widest-gap rule, unchanged) or "In the morning" (the breakfast→lunch
  gap's midpoint when it holds the snack by the 90-minute rule; the
  widest gap otherwise). It is a composition input recorded on the
  plan's snapshot: changing it names the plan stale ("where your snack
  sits") and rebuilds only on the person's own regenerate tap. The one
  control is a quiet two-choice row inside "How this plan is built" —
  no new section, §7.1 order untouched. Labels follow the clock
  ("Mid-morning snack" at 10:55 on a 07:00–23:00 frame).

## Method 16 addendum (2026-11-25 — M-244; PLAN_METHOD_VERSION 16)

One composer rule from the daily research programme (R-2511-04, ISSN
2017 per-meal protein distribution), approved by the owner as part of
the M-244 package:

- **Each main meal carries a protein aim.** A main-meal pick under
  0.25 g per kg of the engine's own protein-basis weight (the
  reference weight body.ts doses the day's protein on, recovered
  from the resolved targets — the basis itself is unchanged and
  remains the M-82 human-review item) pays a bounded shortfall cost
  in the pick (0.1 at a total shortfall, ranking-term class), so the
  day's protein is distributed across its meals instead of landing
  wherever the fit leaves it. Snacks carry no aim. The day bands the
  day guard judges are untouched, and the aim is stated on the plan
  page itself, in the working-diagnosis block (M-244's PES card:
  "What this plan is working on" at the head of the day card).

## Method 18 addendum (2026-11-29 — M-270, Grand Phase W3; PLAN_METHOD_VERSION 18)

The composition and meal-timing wave, from the phase's evidence
passes (phase-composition-evidence.md, phase-meal-timing-
comparison.md). Every rule is a soft solver cost with an honest
reason in reasons.ts when the day cannot meet it — a plan is
never blocked by them.

- **The day is judged while it is composed.** A new
  `composition.ts` derives the day's facts (fat share of energy,
  fat sources, cooking styles, salty dishes, cereal share, fibre
  and sodium as reported) and prices them inside the pick, the
  repair and the band passes: total fat over 30% of energy (ICMR;
  the saturated-fat ceiling itself waits on sourced saturated-fat
  data — no food in the library carries it, and none is invented),
  one fat source anchoring more than one main meal (coconut is
  budgeted, never banned), more than two dishes sharing one
  dominant cooking style (three for weight-loss days), the
  saltiest dish category more than once, cereals over ~45% of
  energy on Indian plans, and the day floors — vegetables 400 g,
  fruit 100 g, fibre 25 g, sodium under 2,000 mg — priced as
  shortfalls against reported values only.
- **Top-ups fill the binding gap.** The protein loop serves only
  protein-qualifying foods — dairy and eggs, protein powders, and
  pulses when a meal already carries a cereal (the ICMR cereal +
  pulse pairing counts as a protein-quality top-up); the energy
  loop never serves a coconut food and leans on milk, curd and
  nuts and seeds. Coconut meat as a calorie filler is over.
- **The snack is two occasions, three for muscle goals.** The
  snack's 10% of the day is served as a mid-morning and an evening
  occasion (~5% + ~5%); gain and recomp days add a pre-sleep
  occasion that, when the day runs protein-short, serves ONE
  slow-protein dairy food sized to the gap (up to ~40 g) in place
  of its composed snack. The mains re-tilt to breakfast 25 /
  lunch 40 / dinner 25. A meal's identity is now slot + occasion
  everywhere (parser, timeline, view, rows): occasions are unique
  per day, mains carry none, and the splits still sum exactly to
  the day's targets.
- **The Day Arc accounts for the exception.** The pre-sleep item
  seats at bed − 30 minutes, flagged on its timeline item; the
  caretaker's last-meal judgement stays on the last REGULAR meal
  (the two-hour line is untouched for it) and the serving is
  carried on the caretaker's own preSleep field.
- **"Before training" joins snack placement.** The evening
  occasion seats 90 minutes before dinner — the product holds no
  training-session clock (movement is a daily minutes target), so
  the option seats the feed in the early-evening pre-movement
  window; the interpretation is stated in plan.ts and M-270.

## Method 19 addendum (2026-11-29 — M-273, Grand Phase W7; PLAN_METHOD_VERSION 19)

The food-system wave, from the phase's W7 design spec
(phase-w7-food-system-spec.md). The pool and its tags changed;
no target formula moved.

- **The library is 1,168 foods.** 1,000 new USDA FoodData
  Central foods join the 168, chosen by the generator's measured
  `--scan` over the FDC bulk files (Foundation + SR Legacy):
  family dedup with a materiality rule (≥15% and ≥1 g/100 g in
  protein or fat), wholesale exclusions (candy, baby/fast/
  restaurant foods, alcohol, formulated products, margarine and
  spreads, presweetened cereals, shake mixes), and the founding
  provenance rule unchanged — every value is the value FDC
  published for that food. Stream yields against the plan:
  flesh & fish 170, plant & dairy protein 150, vegetables 241
  (quota 170 + redistribution), fruits 85, grains and cooked
  staples 115, nuts/seeds/fats 75, drinks 55, spices & pantry 58,
  bridge/snack 14, cooked-form companions 37 — the total is the
  promised 1,000, reached by redistributing quota from the
  streams that under-yielded, never by padding. Indian
  vegetables absent from FDC (ridge gourd, ash gourd, ivy gourd,
  banana stem) stay absent; IFCT/INDB values remain
  licence-locked and untouched.
- **Every reference food carries a curation block** — goal
  shelves, kind (food/drink/shake), day moments, combo roles.
  The shelves are DERIVED from the food's own published values
  by the one derivation (`curation.ts`: the EU high-protein bar
  and serving leg for muscle; energy density + a satiety leg +
  the WHO free-sugars screen for lose; energy density + a
  protein-carrier leg for gain; the fibre bar or a
  ~10%-of-reference micronutrient leg for general health), and
  re-derived by every generator's `--check` and by
  `curation.test.ts`, so a tag can never drift from the values.
  Census on the shipped library: lose 625, gain 491, muscle
  784, general health 1,065; 63 drinks, 12 shake bases, 286
  hunger-bridge foods, 1,071 foods with a combo role. The wave
  ships photo-less (1,017 of 1,168): a real Commons photograph
  per food or none.
- **Basis honesty widened with the pool.** Uncooked flesh and
  fish records carry the raw preparation basis — the composer
  never serves raw meat — and cooked-basis cereals make the
  grain base layer servable again under the standing rule (a
  base is only ever a cooked-basis food, never a dry staple).
- **Combinations are rules over roles** (`pairings.ts`, P1–P8,
  each with its source). The finished day is judged for the
  pairings it landed — cereal+pulse (ICMR-NIN G8), vitamin C +
  plant iron and the tea/coffee keep-apart nudge (Hurrell &
  Egli 2010), calcium + vitamin D (IOM 2011), fat with
  vegetables (Brown 2004) — named once each in reasons.ts.
  The top-up sort gains a last-key tie-break: a candidate that
  completes a pairing the meal is missing wins a true tie;
  density bands, used and egg-part order still decide first.
  P6 (calcium/iron spacing) stays data-only until a surface
  holds an iron-low signal; P7 rides the before-training
  placement; P8 rides the method-18 pre-sleep pass.
- **The hunger bridge ships as a pure helper**
  (`hungerBridge.ts`): options are foods the derivation itself
  proves bridge-eligible (a ≤150 kcal serving with a satiety
  leg — protein ≥5 g, fibre ≥3 g, or the volume route), sized
  inside the day's remaining budget, protein leg preferred for
  gain/recomp. The bridge spends from the day; the Day Arc
  surface that offers it (and trims optional items, never the
  protein anchor, to fit it) is W6 scope.
- **Known cost, stated plainly:** on tight lose guides the
  newly-served grain bases expose the layered composer's
  approximate layer dosing — the fixture lose days land over
  their guide and NAME it ("the day's guideline floors add up
  past it"); dosing the base inside the meal's share is solver
  work, recorded in M-273 as a W6 follow-up. The dish-led path
  (the owner's real plans) is unaffected.

## Method 20 addendum (2026-11-29 — M-274, Grand Phase W8; PLAN_METHOD_VERSION 20)

The drinks wave, from the phase's drinks research note
(drinks-research-2026-11-29.md). A drinks layer joins the plan
beside the meals; no target formula, split or meal pass moved.

- **Drinks are recipes, not records.** 252 drinks ship in
  `data/drinkLibrary.ts` as ingredient lines with grams over the
  1,168-food library; every panel is computed by the dish
  layer's own summation (`drinks.ts`), never hand-typed or
  stored. Combinations come from the research note; a drink
  whose defining ingredient the library does not carry is not
  built (dates, coconut water, papaya, guava, amla, beetroot,
  hibiscus, tulsi, kokum, wood apple, raw mango, celery, aloe —
  named in M-274). Bitter bottle-gourd juice is excluded on
  safety grounds whatever the data says.
- **Shelves are derived, never asserted** (`deriveDrinkShelves`,
  re-derived for all 252 by `drinks.test.ts`): LOSE = a serving
  ≤150 kcal with a satiety leg (protein ≥5 g, fibre ≥3 g, or the
  volume route — energy density ≤0.6 kcal/g on a ≥150 g serving
  — carrying the WHO free-sugars screen in its drink form, so a
  sugar drink cannot ride its water onto the shelf); GAIN = a
  serving ≥300 kcal, its leg labelled in the derivation
  (protein ≥10 g, else energy); GENERAL HEALTH = fibre ≥2 g, a
  whole-form fruit or vegetable line ≥100 g, or protein ≥5 g,
  with added sugars ≤25% of calories. Census: lose 106, gain 95
  (90 protein leg, 5 energy leg), general health 28, and 23 on
  no shelf — the plain juices, panakam, sweet gondhoraj ghol
  and nimbu pani, the honest answer for sugar drinks. Juice-form
  lines earn no fibre or fruit leg from their source fruit: the
  fibre stayed in the pulp, and the panel says so.
- **Two category axes:** base (tea-coffee 18, herbal-infused 27,
  dairy 62, protein-shake 101, fruit 11, vegetable 11, juice 22)
  and moments (morning 106, mid_morning 76, post_activity 47,
  evening 42, hunger_bridge 15, pre_activity 7), the W7 moment
  vocabulary.
- **Planned differently: drink slots in the composed day.**
  After every meal pass, `composeDrinkSlots` seats up to four
  slots in day order — morning, post-activity, evening,
  hunger-bridge — each spending from the day's remaining budget
  (target minus the composed day) under the hunger-bridge
  budget law: a drink never displaces the protein anchor, never
  pushes the day over its guide, and a slot the remainder
  cannot afford stays empty. The post-activity slot fires only
  on the plan's own training signal (snack placement
  before_training; widening to the Trackers movement goal is a
  W6 follow-up). The evening slot is caffeine-free, caffeine
  read from the records themselves (decaf records carry none).
  Juice is in the library and loggable, never composer-seated —
  the raw-basis precedent. Shelf preference is the day's own
  shelf first; gain and recomp end on the lose shelf as a last
  resort so a small remainder can still seat a two-kcal tea,
  while a lose day never leaves its own shelf. Each seated
  drink is named by its own reason (drink-morning,
  drink-post-activity, drink-evening, drink-bridge) saying what
  the drink is for, in plain words, with its measured panel. No
  detox, fat-burning or cleanse claim exists anywhere in the
  layer; the retracted apple-cider-vinegar trial is never cited.
- **Deliberate omissions, named:** the Day Arc does not seat
  drink moments in this wave (plan layer only; the Arc seat is
  a W6 follow-up, on the caretaker-guard precedent); the
  sweet-potato smoothie is held because the library carries
  sweet potato only on the raw basis; piyush is built on Greek
  whole yogurt, sugar and buttermilk as a stated recipe
  approximation, shrikhand being absent; sattu drinks ARE built
  — besan (usda-174288) is in the library, correcting the first
  builder's absence list.

## Method 21 addendum (2026-11-30 — M-275, Grand Phase W9; PLAN_METHOD_VERSION 21)

The plan-quality pass, from the phase's W9 spec
(phase-w9-plan-quality-spec.md). One judge measures the day;
both guards iterate against it; the learning loop deepens inside
the Adaptation V2 rails. No target formula changes anywhere;
the protein basis (M-82) is untouched, and the saturated-fat
ceiling remains unbuilt — the library holds no sourced
saturated-fat values and none were invented.

- **One judge.** `planQualityOf` (composition.ts) scores the
  finished day on 11 dimensions (energy, protein day, protein
  per meal, protein spread, variety, coverage, fat/cereal,
  sodium/fibre, timing, drinks, window) with published lines
  where they exist and [Bloom choice] lines labelled. The
  verdict (score, dimensions, unmet lines) is stored on the
  plan. `dayCost` is band cost + the judge's cost form — the
  dish guard, the layered guard and the corpus read ONE
  measurement. The old protein-spread term is retired into the
  judge's spread dimension. The meal-sanity term is NOT: it
  prices a single plate's share of its own meal, which no
  dimension sees, and an early stage of this build that retired
  it broke the 500-cell matrix's zero-sanity contract — it is
  restored beside the judge, two-tier since this method (the
  method-20 slope inside the 1.3–1.6 trade zone, steepening
  beyond the matrix's own 1.6 line). The correction is recorded
  in M-275.
- **Dosing (the §2 fix).** The layered composer places fixed
  layers first (protein to its gram aim, vegetables to their
  gram target) and doses every flexible layer from the meal's
  REMAINING energy: the grain's 35% share is a ceiling, the
  dairy floor-chase spends only what the meal affords (the
  unmet remainder passes to the next meal), and the closing
  trim gains a second gear (grain bases to their 40 g floor,
  protein items down toward — never below — the per-meal aim
  and the day's 95% protein floor). The three pinned lose
  fixtures land at 1,660 / 1,669 / 1,690 kcal against the
  1,654 guide (was 1,927 / 1,848 / 1,830 at method 20), inside
  ±5% unnamed, protein 147 / 148 / 148 g against the 154 g
  guide (inside the 95–110% band), scores 93.7–95.0.
- **Iteration.** The dish guard iterates against the judge:
  it spends its four attempts while a swap improves the judged
  day (an earlier acceptance form that exited at bands-clean
  and score ≥ 85 left repairable W3-rule breaks standing at
  ~90 and was removed; monotonicity and the attempt bound are
  unchanged). The layered guard is new
  (`improveLayeredDay`, after energy reconciliation): ≤ 3
  attempts, each aimed at the weakest dimension with the
  cheapest applicable move (re-dose a flexible layer, resize a
  protein item toward its aim, re-pick a protein layer from the
  next rotation candidates, swap a repeated anchor), kept only
  when the score improves and every hard line holds.
- **Window + memory.** `recentPlans` (the prior two days)
  threads the window in: the judge scores repetition, the dish
  pick's served-yesterday penalty reads the whole window, the
  layered protein pick prices a prior day's anchor, and the
  layered guard swaps a three-day repeat first. Skips count
  across three plan days (`timesShown`); two or more earn the
  strong bias group. Swaps write events onto the plan
  (`swapEvents`, storage-round-tripped); a swapped-away dish
  joins the strong group at once, a swapped-in dish joins the
  favoured pull — never the favoured-dishes reason, which
  counts logs only.
- **Portion realism, wired.** A mature portion signal (≥ 3
  logs, ≥ 25% divergence) scales the composer's aim for that
  food by the logged ÷ planned ratio, clamped to [0.6, 1.4],
  caps and floors untouched; a dish whose logged portion runs
  small starts one quarter-step down in the pick. An application
  is named by `portion-learned` only when the portion actually
  moved (a cap-bound portion is never claimed). A stated
  dislike matching no food name is named by `dislike-unmatched`;
  matching itself is unchanged.
- **The measured outcome, stated plainly.** The §5 corpus
  (500 cells × 3 days × both paths, 4,506 days): cell verdicts
  pass at 62.0% on the dish path (620 of 1,000; was 42.1% at
  method 20) and 44.0% on the layered path (221 of 502; was
  26.9%) — real movement, and BELOW the spec's ≥95% aggregate
  bar, which is therefore NOT met and not claimed. Clean days
  (in both bands with no quality reason named): 4 of 4,506
  (0.09%), against the baseline's 15 (0.33%) — the rate fell
  while cell verdicts rose, because method 21 names two misses
  method 20 could not see (three-day anchor repeats, a main
  meal under its protein aim while the day total lands) and
  the window dimension now scores; the baseline's clean days
  were partly days whose imperfections were invisible. The
  residual failure classes, in order: protein-band misses
  (concentrated in vegetarian cells and protein-dense guides,
  protein share 0.35–0.38 — the engine's own implausibility
  warning), window-anchor repeats in thin pools (fit-dominated
  picks the finite penalties cannot dethrone), energy-band
  misses in the same thin pools, and mean-score cells held
  down by fat share and sodium — dish-library properties
  neither guard can fully repair inside its bounded moves.
  Two matrix cells the judge cannot land inside the meal-share
  window are carried as bounded named exceptions in the
  matrices (a ×2-scaled dinner at 1.71× on the thinnest vegan
  cell; Ney Choru at ×2, 1.61×, on a no-cook cell), recorded
  there for the next solver wave. Closing the rest is a
  further build's work, on spec-level decisions (guard bounds,
  penalty weights, library fat/sodium data), not a silent tune
  inside this one.
- **Deliberate omissions, named:** E5 (meal-level skip
  adaptation) is not built — a skipped meal is as often a
  logging gap as an eating fact; it belongs to the Caretaker
  surface. Condition modes still do not reach the layered path
  (System 14 follow-up). Budget, country and cuisine remain
  decorative on the layered path — absent by data; no prices or
  regions were fabricated to complete the table.

## Acceptance (every slice)
- No horizontal scroll at 360/768/1280/1920 (guard proxies in vitest/jsdom;
  geometry verified live by the parent after deploy).
- Dish name appears exactly once in each meal row.
- 0 occurrences of card-in-card (`.card .card`, `.panel .panel`).
- 0 "—" placeholder leaves inside the rail or the meals.
- No paragraph over 200 chars inside the plan; the balance card has 0 paragraphs.
- If "No adjustments today" is present, no adjustment prose exists anywhere on
  the page (M-138).
- ≤ 1 primary button inside the meals.
- Meal row height spread ≤ 24px at ≥ 1280.
- Flower number equals the count of non-open petals.
- Axe: 0 serious/critical. Contrast: text 4.5:1, UI 3:1.
- Keyboard: sub-nav, segmented (arrows), rail links, Log meal, details.
- Reduced motion: no looping animation, no thumb slide.

## REPORT (do not fix; list in the PR description)
a. Plan includes cooked dishes while the Assessment says no cooking / ~10 min:
   how many no-cook dishes exist in the catalogue? (content gap — M-139)
b. Water 3,350 ml/day and 775 ml per meal: where does the formula come from?
   Needs qualified review. (M-145)
c. Guide 1,350 kcal with 171 g protein (~51% of kcal from protein): needs
   qualified nutrition review. Do NOT change. (M-82)
d. Plan adapted from 2 logged days averaging 23 g protein vs the 171 g target:
   confirm the minimum-days rule for adaptation; consider whether a 7× gap
   should be surfaced to review. (M-153)
e. Goal conflict: Plan says "Lose weight", Programmes said "build-strength".
   (M-115 — resolved as static copy in v6 Slice 1; the code reads one setting.)
f. Dishes with non-food or low-quality photos. (M-150)
g. Hindi/local names: which are curated vs auto-generated? (M-148)
h. Container width: measured ~1,160px content vs the 1,120 token.

## Protect (keep)
Serif H1/H2 style; the Bloom flower; macro dots; the USDA source chip; "How this
plan is built" transparency; the metabolic twin signal header
(`●●○○○ 2 of 5 signals ready`) — do not touch; the voice of "…the plan follows
your Assessment as set."

## Do not
- Add gradients, glows, or a second gold fill.
- Add paragraphs to explain a component; fix the component.
- Reorder meals in any one place (use `sortMeals`).
- Delete the old copy without moving its information into an adjustments row or
  a badge. Nothing the user was told may silently disappear.
- Touch the metabolic twin header.
