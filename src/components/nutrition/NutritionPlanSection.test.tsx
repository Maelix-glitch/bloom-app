// @vitest-environment jsdom
/**
 * Nutrition P1 — the plan section, driven against the real prefs document
 * and the real engine: the insufficiency refusal naming what's missing,
 * the safety refusal in the classifier's own words, explicit generation,
 * and logging a suggestion into the food log as a `plan`-sourced entry
 * with the food's provenance intact.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children, ...rest }: { to: string; children: React.ReactNode }) => (
    <a href={to} {...rest}>
      {children}
    </a>
  ),
}));

vi.mock("@/hooks/useSession", () => ({
  useSession: () => ({ userId: "user-1", ready: true }),
}));

import { setPref } from "@/lib/prefs";
import { resetPrefCache } from "@/lib/prefsStore";
import { shiftDay, todayLocal } from "@/lib/localDay";
import { ASSESSMENT_KEY, EMPTY_ANSWERS, type AssessmentState } from "@/lib/assessment/state";
import {
  displayNameForFoodId,
  foodPhotoFor,
  generatePlan,
  readFoodLog,
  readPlan,
  USDA_REFERENCE_FOODS,
  writePlan,
  type Food,
} from "@/lib/nutrition";
import { fmtInt } from "@/lib/format";
import { toHealthProfile } from "@/lib/assessment/state";
import { toSafetyInput } from "@/lib/vitalis/domain/profile";
import { classifySafety } from "@/lib/vitalis/safety/classify";
import { targetsFor } from "@/lib/vitalis/calc/body";
import { NutritionPlanSection } from "./NutritionPlanSection";
import { MEAL_LABEL } from "./input";

afterEach(cleanup);

beforeEach(() => {
  window.matchMedia =
    window.matchMedia ??
    ((query: string) =>
      ({
        matches: false,
        media: query,
        addEventListener: () => {},
        removeEventListener: () => {},
        addListener: () => {},
        onchange: null,
        dispatchEvent: () => false,
      }) as unknown as MediaQueryList);
  window.localStorage.clear();
  resetPrefCache();
});

function seedAssessment(answers: Partial<AssessmentState["answers"]>): void {
  const state: AssessmentState = {
    version: 1,
    status: "complete",
    step: "summary",
    answers: { ...EMPTY_ANSWERS, ...answers },
    consents: [],
    startedAt: "2026-11-10T03:00:00.000Z",
    completedAt: "2026-11-10T03:05:00.000Z",
    updatedAt: "2026-11-10T03:05:00.000Z",
  };
  setPref(ASSESSMENT_KEY, state);
}

/** P8: composing runs behind the loading sequence (~1.4 s) — the tap
 *  shows the building steps first, then the plan. Tests that need the
 *  plan await its arrival the way a person sees it: the ready state's
 *  Suggest different meals button is the reveal signal. */
async function createPlanAndAwait(): Promise<void> {
  fireEvent.click(screen.getByRole("button", { name: "Create my plan" }));
  await screen.findByRole("button", { name: /Suggest different meals/ }, { timeout: 4000 });
}

const COMPLETE = {
  ageYears: 30,
  heightCm: 175,
  weightKg: 82,
  sex: "female" as const,
  goal: "lose" as const,
  activity: "light" as const,
  pregnantOrBreastfeeding: false,
  eatingDisorderHistory: false,
  unexplainedWeightChange: false,
};

describe("NutritionPlanSection", () => {
  it("refuses plainly when nothing is known, naming what is missing", () => {
    render(<NutritionPlanSection />);
    expect(screen.getByText(/Not enough to build a plan/)).toBeTruthy();
    /* The goal is not missing here: the body profile's stored goal (its
       default, maintain — the same default Trackers computes from) fills
       it, exactly as the Assessment's own seeding does. The engine's
       null-goal refusal is pinned in the lib tests. */
    expect(screen.getByText("your age")).toBeTruthy();
    expect(screen.getByText("your height")).toBeTruthy();
    expect(screen.getByText("your weight")).toBeTruthy();
    expect(screen.getByText("your activity level")).toBeTruthy();
    expect(screen.queryByRole("button", { name: /Create my plan/ })).toBeNull();
  });

  it("refuses on a substantive safety answer, in the classifier's words", () => {
    seedAssessment({ ...COMPLETE, eatingDisorderHistory: true });
    render(<NutritionPlanSection />);
    expect(screen.getByText(/won't build a plan/)).toBeTruthy();
    expect(screen.getByText(/history of disordered eating/)).toBeTruthy();
    expect(screen.getByText(/qualified professional/)).toBeTruthy();
    expect(screen.queryByRole("button", { name: /Create my plan/ })).toBeNull();
  });

  /* Method 18: explicit timeout — see the goal-chips note below. */
  it("creates a plan on the explicit tap and logs a suggestion as a plan entry", { timeout: 30_000 }, async () => {
    seedAssessment(COMPLETE);
    render(<NutritionPlanSection />);

    await createPlanAndAwait();

    /* The plan renders: the goal (title + the active goal radio), the
       day's targets, meal sections. Brief v7 N2: the targets live in
       the header's stat strip now — the plan's figures as serif
       numerals, the guide as dashed badges carrying the data-metric
       names the retired "Composed to land near…" sentence carried.
       (The day notes under "Today's balance" are pinned per-day in
       planComposition.test.ts, and their rendering in the "Today's
       balance" test below.) */
    expect(screen.getAllByText("Lose weight").length).toBeGreaterThan(0);
    const kcalGuide = document.querySelector('[data-metric="plan-kcal-guide"]');
    const proteinGuide = document.querySelector('[data-metric="plan-protein-guide"]');
    expect(kcalGuide, "the strip's kcal guide badge").not.toBeNull();
    expect(proteinGuide, "the strip's protein guide badge").not.toBeNull();
    expect(kcalGuide!.textContent).toContain("guide");
    expect(screen.queryByText(/Composed to land near/)).toBeNull();
    /* P12 (now the DayPath, brief v7 N3): the day's stops name each
       meal too, so "Breakfast" appears in the path as well as the
       meal row. */
    expect(screen.getAllByText("Breakfast").length).toBeGreaterThan(0);

    /* P5: main meals are built from dishes — each carries dish rows
       whose tap target unfolds the dish's ingredients. (P2's layer
       labels survive only on a meal the dish pool could not fill.)
       Method 13 (2026-11-19): this profile's day is now FULLY
       dish-composed — snack included — so no plain-food suggestion
       rows render at all; the provenance badge lives in the dish
       expansion, and logging goes through the dish. The test's
       shape follows the plan's. Brief v7 N3: the dishes live inside
       the meal rows' expansions — open every row first. */
    for (const toggle of document.querySelectorAll<HTMLButtonElement>(
      ".meal-row__toggle",
    )) {
      if (toggle.getAttribute("aria-expanded") === "false") fireEvent.click(toggle);
    }
    const dishRows = screen.getAllByRole("button", { name: /, show ingredients$/ });
    expect(dishRows.length).toBeGreaterThan(0);
    fireEvent.click(dishRows[0]!);
    expect(screen.getAllByTestId("provenance-badge").length).toBeGreaterThan(0);
    const stored = readPlan();
    if (!stored) throw new Error("expected a stored plan");
    expect(stored.meals.some((m) => m.dishes.length > 0)).toBe(true);

    /* Logging the plan's dish writes a real entry through the lib. */
    fireEvent.click(screen.getByRole("button", { name: "Log this dish" }));

    const entries = readFoodLog();
    expect(entries).toHaveLength(1);
    expect(entries[0]!.source).toBe("dish");
    expect(entries[0]!.day).toBe(todayLocal());
    expect(entries[0]!.provenance.kind).toBe("recipe");
    /* Slice 4: the meal badge also reads "Logged" once the meal is
       fully logged (brief 3.1) — a single-dish meal reaches that
       with this one tap, so the logged state can read twice. */
    expect(screen.getAllByText("Logged").length).toBeGreaterThan(0);
  });

  it("shows the building steps while a plan composes, then reveals the plan (P8)", () => {
    vi.useFakeTimers();
    try {
      seedAssessment(COMPLETE);
      render(<NutritionPlanSection />);
      fireEvent.click(screen.getByRole("button", { name: "Create my plan" }));

      /* The loading state is up: the three honest steps, in order —
         and no plan yet, because generation has not run. */
      const steps = screen.getByRole("status", { name: "Building your plan" });
      expect(within(steps).getByText("Reading your record")).toBeTruthy();
      expect(within(steps).getByText("Choosing your dishes")).toBeTruthy();
      expect(within(steps).getByText("Balancing your day")).toBeTruthy();
      expect(screen.queryByText("Breakfast")).toBeNull();
      expect(readPlan()).toBeNull();

      /* The steps advance in order, one settling as the next starts. */
      act(() => {
        vi.advanceTimersByTime(500);
      });
      const items = within(steps).getAllByRole("listitem");
      expect(items[0]!.getAttribute("data-state")).toBe("done");
      expect(items[1]!.getAttribute("data-state")).toBe("active");
      expect(items[2]!.getAttribute("data-state")).toBe("pending");
      expect(readPlan()).toBeNull();

      /* At the end of the sequence the loading state is gone and the
         plan is revealed — stored, and rendered. */
      act(() => {
        vi.advanceTimersByTime(1000);
      });
      expect(screen.queryByRole("status", { name: "Building your plan" })).toBeNull();
      /* P12 (now the DayPath, brief v7 N3): the day's stops name each
       meal too, so "Breakfast" appears in the path as well as the
       meal row. */
    expect(screen.getAllByText("Breakfast").length).toBeGreaterThan(0);
      expect(readPlan()).not.toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it("the building view carries the data cartridge seat, and the reveal does not wait for it here (M-319)", () => {
    vi.useFakeTimers();
    try {
      seedAssessment(COMPLETE);
      render(<NutritionPlanSection />);
      fireEvent.click(screen.getByRole("button", { name: "Create my plan" }));

      /* The cartridge seat stands under the steps while the plan
         composes. In this environment the element never upgrades
         (no ResizeObserver), so the reveal stays the sequence's
         own — the P8 timing above is untouched. */
      expect(document.querySelector("te-download")).toBeTruthy();

      act(() => {
        vi.advanceTimersByTime(1500);
      });
      expect(screen.queryByRole("status", { name: "Building your plan" })).toBeNull();
      expect(readPlan()).not.toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it("meal row meta lines show the composed sum of the listed dishes and foods, not the target split (P3, P5)", async () => {
    seedAssessment(COMPLETE);
    render(<NutritionPlanSection />);
    await createPlanAndAwait();

    const plan = readPlan();
    if (!plan) throw new Error("expected a stored plan");
    /* Method 18: a snack occasion's row is labelled by its
       occasion (the section's own words), not the bare slot. */
    const OCCASION_LABEL: Record<string, string> = {
      mid_morning: "Mid-morning snack",
      evening: "Evening snack",
      pre_sleep: "Before bed",
    };
    for (const meal of plan.meals) {
      const row = screen.getByLabelText(
        `${meal.occasion ? OCCASION_LABEL[meal.occasion] : MEAL_LABEL[meal.meal]} plan`,
      );
      const meta = row.querySelector("[data-meta]")?.textContent ?? "";
      const composed =
        meal.suggestions.reduce((sum, s) => sum + s.nutrients.kcal, 0) +
        meal.dishes.reduce((sum, d) => sum + d.nutrients.kcal, 0);
      /* The meta figure is the sum of what is actually listed in
         the row. Pre-P3 the card header showed meal.kcal — the
         meal's share of the day target — while the listed items
         summed to something else. (Brief v7 N3: the numeral lives
         in the row's meta line now, en-IN grouped by fmtInt.) */
      expect(meta).toContain(`${fmtInt(Math.round(composed))} kcal`);
    }
  });

  it("renders the plan's day notes under Today's balance, apart from the targets line", () => {
    seedAssessment(COMPLETE);
    const state = {
      version: 1 as const,
      status: "complete" as const,
      step: "summary" as const,
      answers: { ...EMPTY_ANSWERS, ...COMPLETE },
      consents: [],
      startedAt: null,
      completedAt: "2026-11-10T03:05:00.000Z",
      updatedAt: "2026-11-10T03:05:00.000Z",
    };
    const profile = toHealthProfile(state, "user-1");
    const safety = classifySafety(toSafetyInput(profile));
    /* The fixture's composition is fixed by an explicit day string —
       the 2026-11-16 rotation, whose fruit shortfall note is the one
       that collides with the targets line (both end a clause in
       "across the day"). Only the day label is re-stamped to today so
       the section shows it as today's plan; the inputs snapshot
       carries no day, so nothing reads stale. (The fixture day moved
       from 2026-11-16 at module 06: that rotation no longer misses
       the milk floor — the basis pass changed the servable pool, so
       its day notes are the group-span and energy ones now. The fruit
       note on the 18th carries the same colliding phrase.)
       Method 21 re-pin (M-275): the day moves back to 2026-11-16.
       The plan-quality guard's fuller iteration meets the fruit
       floor on the 18th (and the 17th); on the 16th the layered
       day still misses it honestly — 30 g served against the
       100 g guideline — and the same colliding note fires.
       Probed across 2026-11-16…22 at the re-pin. */
    const outcome = generatePlan({
      profile,
      safety,
      gatedOutcome: targetsFor(profile, safety, "2026-11-16"),
      fallbackTargets: null,
      foods: USDA_REFERENCE_FOODS,
      day: "2026-11-16",
      now: "2026-11-16T03:00:00.000Z",
      id: "plan-mix-fixture",
    });
    if (!outcome.ok) throw new Error("expected a plan");
    expect(outcome.plan.notes.some((n) => n.includes("of fruit"))).toBe(true);
    writePlan({ ...outcome.plan, day: todayLocal() });

    render(<NutritionPlanSection />);
    /* Pin updated for brief v4 Slice 3: the "Today's mix" label block
       is retired — the guideline notes render in their own top-level
       section under a real H2, "Today's balance" (brief Part 1).
       Pin updated again for Slice 4 (brief 3.2): the fruit guideline
       note is the fruit GOAL METER now — the sentence the collision
       below was about no longer renders as text at all, which ends
       the collision at its source; the targets line still matches on
       its own sentence alone, which is the separation this test has
       always pinned. */
    const balance = screen
      .getByRole("heading", { name: "Today's balance" })
      .closest("section")!;
    const fruitMeter = within(balance)
      .getAllByRole("progressbar")
      .find((m) => m.getAttribute("aria-label")?.startsWith("Fruit:"));
    expect(fruitMeter, "the fruit goal meter").toBeTruthy();
    expect(fruitMeter!.getAttribute("aria-valuemax")).toBe("100");
    /* Pin updated for brief v7 N4: the meter's "… g to go" hint line
       is deleted with the rest of the balance prose — the section
       holds no <p> at all now, and the banned phrase is gone. */
    expect(within(balance).queryByText(/to go/)).toBeNull();
    expect(balance.querySelectorAll("p").length).toBe(0);
    expect(
      screen.queryByText(
        /fruit, the ICMR-NIN guideline aims for at least 100 g across the day/,
      ),
    ).toBeNull();
    /* Pin updated for brief v7 N2: the header's targets sentence is
       retired — its figures live in the stat strip (guide badges
       under data-metric), so the collision class this test guards
       (a balance note duplicating a header sentence) has no second
       rendering left to collide with. */
    expect(document.querySelector('[data-metric="plan-kcal-guide"]')).not.toBeNull();
    expect(screen.queryByText(/across the day — your guide is/)).toBeNull();
  });

  it("shows a past plan as history, not as today's plan", () => {
    seedAssessment(COMPLETE);
    const state = {
      version: 1 as const,
      status: "complete" as const,
      step: "summary" as const,
      answers: { ...EMPTY_ANSWERS, ...COMPLETE },
      consents: [],
      startedAt: null,
      completedAt: "2026-11-10T03:05:00.000Z",
      updatedAt: "2026-11-10T03:05:00.000Z",
    };
    const profile = toHealthProfile(state, "user-1");
    const safety = classifySafety(toSafetyInput(profile));
    const outcome = generatePlan({
      profile,
      safety,
      gatedOutcome: targetsFor(profile, safety, todayLocal()),
      fallbackTargets: null,
      foods: [],
      day: shiftDay(todayLocal(), -1),
      now: "2026-11-14T03:00:00.000Z",
      id: "plan-yesterday",
    });
    if (!outcome.ok) throw new Error("expected a plan");
    writePlan(outcome.plan);

    render(<NutritionPlanSection />);
    expect(screen.getByText(/This plan was made for/)).toBeTruthy();
    expect(screen.getByRole("button", { name: "Create today's plan" })).toBeTruthy();
    expect(screen.queryByText("Breakfast")).toBeNull();
  });

  it("names staleness when the goal changed after the plan was made", () => {
    seedAssessment(COMPLETE);
    const state = {
      version: 1 as const,
      status: "complete" as const,
      step: "summary" as const,
      answers: { ...EMPTY_ANSWERS, ...COMPLETE },
      consents: [],
      startedAt: null,
      completedAt: "2026-11-10T03:05:00.000Z",
      updatedAt: "2026-11-10T03:05:00.000Z",
    };
    const profile = toHealthProfile(state, "user-1");
    const safety = classifySafety(toSafetyInput(profile));
    const outcome = generatePlan({
      profile,
      safety,
      gatedOutcome: targetsFor(profile, safety, todayLocal()),
      fallbackTargets: null,
      foods: [] as Food[],
      day: todayLocal(),
      now: "2026-11-15T01:00:00.000Z",
      id: "plan-today",
    });
    if (!outcome.ok) throw new Error("expected a plan");
    writePlan(outcome.plan);

    /* The person then changes their goal in the Assessment. */
    seedAssessment({ ...COMPLETE, goal: "maintain" });
    resetPrefCache();

    render(<NutritionPlanSection />);
    expect(screen.getByText(/Since this plan was made/)).toBeTruthy();
    expect(screen.getByText(/your goal/)).toBeTruthy();
  });
});

describe("NutritionPlanSection, food photographs (P3-R)", () => {
  it("shows the real photograph on exactly the photographed suggestions", async () => {
    seedAssessment(COMPLETE);
    /* Method 13 (2026-11-19): a plan composed WITH the dish
       library is dish-first now — its suggestion rows are only
       top-ups, and this profile's day carries no photographed one,
       so the photograph path would pass vacuously. The fixture
       therefore stores a plan composed WITHOUT the library (the
       layered fallback path, still a real plan shape) so the
       suggestion rows under test are the day's substance, exactly
       as this test was written against. */
    const state: AssessmentState = {
      version: 1,
      status: "complete",
      step: "summary",
      answers: { ...EMPTY_ANSWERS, ...COMPLETE },
      consents: [],
      startedAt: "2026-11-10T03:00:00.000Z",
      completedAt: "2026-11-10T03:05:00.000Z",
      updatedAt: "2026-11-10T03:05:00.000Z",
    };
    const profile = toHealthProfile(state, "user-1");
    const safety = classifySafety(toSafetyInput(profile));
    const outcome = generatePlan({
      profile,
      safety,
      gatedOutcome: targetsFor(profile, safety, todayLocal()),
      fallbackTargets: null,
      foods: USDA_REFERENCE_FOODS,
      day: todayLocal(),
      now: "2026-11-16T03:00:00.000Z",
      id: "plan-photo-fixture",
    });
    if (!outcome.ok) throw new Error("expected a plan");
    writePlan(outcome.plan);
    const { container } = render(<NutritionPlanSection />);

    const plan = readPlan();
    if (!plan) throw new Error("expected a stored plan");
    const suggestions = plan.meals.flatMap((m) => m.suggestions);
    const photographed = suggestions.filter((s) => foodPhotoFor(s.foodId) !== null);
    /* The day plan is built from the reference set, so it must exercise
       the photograph path — a vacuous pass here would prove nothing. */
    expect(photographed.length).toBeGreaterThan(0);

    /* Suggestion rows only (li.nut-entry): they are the plan's own
       photographed foods — the dish ideas (a quiet link since brief
       v7 N3, no photo of their own) are not plan suggestions and
       must not enter this count. (N3: the rows live inside the meal
       rows' expansions, one open at a time — count row by row.) */
    let imgCount = 0;
    const alts: (string | null)[] = [];
    for (const row of container.querySelectorAll<HTMLElement>(".meal-row")) {
      const toggle = row.querySelector<HTMLButtonElement>(".meal-row__toggle");
      if (toggle && toggle.getAttribute("aria-expanded") === "false") {
        fireEvent.click(toggle);
      }
      const rowImgs = [...row.querySelectorAll("li.nut-entry img.nut-food-thumb")];
      imgCount += rowImgs.length;
      alts.push(...rowImgs.map((img) => img.getAttribute("alt")));
    }
    expect(imgCount).toBe(photographed.length);
    for (const suggestion of photographed) {
      /* D4: the photograph's alt is the food's friendly display name —
         the name the row renders — not the raw USDA description. */
      expect(alts).toContain(displayNameForFoodId(suggestion.foodId, suggestion.name).en);
    }
  });
});

describe("NutritionPlanSection. N-UI plan panel", () => {
  /* Method 18: generation is heavier (more meals, the composition
     judge in every pick), so this multi-compose test carries an
     explicit timeout rather than the 5 s default. */
  it("goal chips write the goal the engine reads, the plan goes stale, never silently rebuilt", { timeout: 30_000 }, async () => {
    seedAssessment(COMPLETE);
    render(<NutritionPlanSection />);
    await createPlanAndAwait();
    expect(screen.queryByText(/Since this plan was made/)).toBeNull();

    /* Brief v7 N2: the goal control is a radiogroup now — the same
       write path (usePlan.setGoal), the same data-selected marker,
       reached by its radio role. */
    fireEvent.click(screen.getByRole("radio", { name: "Maintain my weight" }));

    /* The stored plan is untouched; the staleness banner names the change. */
    expect(readPlan()?.goal).toBe("lose");
    expect(screen.getByText(/Since this plan was made/)).toBeTruthy();
    expect(screen.getByText(/your goal/)).toBeTruthy();
    expect(
      screen.getByRole("radio", { name: "Maintain my weight" }).getAttribute("data-selected"),
    ).toBe("true");
  });

  /* Slice 4 (brief 3.1, M-88): the meal button is "Log meal"
     everywhere — the old "Log this meal" label is retired — and a
     logged meal reads as the "Logged" badge, not "Already logged".
     The bulk-log behaviour this test pins is unchanged. */
  it("'Log meal' bulk-logs the meal's dishes and foods once, then reads as logged", async () => {
    seedAssessment(COMPLETE);
    render(<NutritionPlanSection />);
    await createPlanAndAwait();

    const plan = readPlan();
    if (!plan) throw new Error("plan was not created");
    const firstMeal = plan.meals[0]!;
    /* P5: the meal's entries are its dishes (through the dish path)
       plus its food suggestions (through the plan path). */
    const expected = firstMeal.suggestions.length + firstMeal.dishes.length;
    expect(expected).toBeGreaterThan(0);
    /* Method 18: one Log meal button per meal row — the snack
       slot's occasions are rows of their own now. */
    expect(screen.getAllByRole("button", { name: "Log meal" })).toHaveLength(plan.meals.length);

    /* M-293 RE-CONTRACT (the Recipe Cards): the courses render
       priority-first, so the first "Log meal" in DOM order is the
       NEXT course's, not plan.meals[0]'s. The behaviour pinned is
       unchanged — the click now targets the first meal's own row. */
    const firstRow = document.querySelector(`[id^="meal-${firstMeal.meal}"]`);
    if (!firstRow) throw new Error("first meal's row did not render");
    fireEvent.click(
      within(firstRow as HTMLElement).getByRole("button", { name: "Log meal" }),
    );

    const entries = readFoodLog().filter((e) => e.day === todayLocal());
    expect(entries).toHaveLength(expected);
    expect(entries.filter((e) => e.source === "dish")).toHaveLength(firstMeal.dishes.length);
    expect(entries.filter((e) => e.source === "plan")).toHaveLength(firstMeal.suggestions.length);
    expect(entries.every((e) => e.meal === firstMeal.meal)).toBe(true);
    /* Pin updated for brief v7 N4: the balance legend carries the
       word "Logged" too (the solid layer's key), so the badge is
       asserted by count, as the sibling test above already does. */
    expect(screen.getAllByText("Logged").length).toBeGreaterThan(0);
    /* Method 18: the logged meal's button flips to "Logged"; the
       rest of the day's rows (occasions included) keep theirs. */
    expect(screen.getAllByRole("button", { name: "Log meal" })).toHaveLength(plan.meals.length - 1);
  });
});
