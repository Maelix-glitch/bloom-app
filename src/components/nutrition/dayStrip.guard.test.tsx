// @vitest-environment jsdom
/**
 * The M-296 guard — the Recipe Cards' sticky day strip, and the
 * seeded-plan proof the 2026-12-03 post-deploy sweep could not get
 * live (the owner's account had no plan for the day, so the plan
 * section's headline surfaces never rendered for the sweep):
 *
 *   (a) THE STRIP PINS AT THE CHROME'S OFFSET — `.rc-strip` is
 *       position:sticky with top: var(--app-top-bar), the offset the
 *       sub-nav pins at. The M-293 build pinned it at
 *       var(--space-2) (8px): below lg the fixed mobile cluster
 *       occupies the top 60px (--app-top-bar), so the strip slid in
 *       underneath that cluster and was never seen pinned. Its
 *       surface stays the solid ink token — no backdrop-filter, no
 *       blur (the owner's sheet law). jsdom has no layout, so the
 *       geometry itself is pinned as this CSS contract and verified
 *       live after deploy, per the house pattern.
 *   (b) WITH A PLAN FOR TODAY, THE STRIP RENDERS THE PLAN'S OWN
 *       FIGURES — energy and protein against the guide, read from
 *       buildPlanView's totals (never hard-coded).
 *   (c) THE COURSE CARDS RENDER RANKED WITH EXACTLY ONE NEXT —
 *       at a fixed midday clock the primary meal's card leads the
 *       stack carrying .rc-course--next and the NEXT mark, and the
 *       rest follow in planView's canonical order.
 *   (d) THE BALANCE CARD RENDERS — "Today's balance" (the redesign's
 *       light card) stands with a plan, the sweep's second unseen
 *       surface.
 *
 * Fixture: the planBalance guard's proven seed — a real composed
 * plan re-stamped to today.
 */

import { readFileSync } from "node:fs";
import { join } from "node:path";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render } from "@testing-library/react";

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
import { todayLocal } from "@/lib/localDay";
import { fmtInt } from "@/lib/format";
import {
  ASSESSMENT_KEY,
  EMPTY_ANSWERS,
  toHealthProfile,
  type AssessmentState,
} from "@/lib/assessment/state";
import {
  generatePlan,
  readPlan,
  REFERENCE_FOODS,
  USDA_REFERENCE_FOODS,
  writePlan,
} from "@/lib/nutrition";
import { DISH_LIBRARY } from "@/lib/nutrition/data/dishLibrary";
import { buildPlanView } from "@/lib/nutrition/planView";
import { toSafetyInput } from "@/lib/vitalis/domain/profile";
import { classifySafety } from "@/lib/vitalis/safety/classify";
import { targetsFor } from "@/lib/vitalis/calc/body";
import { NutritionPlanSection } from "./NutritionPlanSection";

const SRC = join(process.cwd(), "src");
const read = (rel: string) => readFileSync(join(SRC, rel), "utf8");

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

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

function seedPlanForToday(): void {
  const state: AssessmentState = {
    version: 1,
    status: "complete",
    step: "summary",
    answers: {
      ...EMPTY_ANSWERS,
      ageYears: 30,
      heightCm: 175,
      weightKg: 82,
      sex: "female" as const,
      goal: "lose" as const,
      activity: "light" as const,
      pregnantOrBreastfeeding: false,
      eatingDisorderHistory: false,
      unexplainedWeightChange: false,
    },
    consents: [],
    startedAt: null,
    completedAt: "2026-11-10T03:05:00.000Z",
    updatedAt: "2026-11-10T03:05:00.000Z",
  };
  setPref(ASSESSMENT_KEY, state);
  const profile = toHealthProfile(state, "user-1");
  const safety = classifySafety(toSafetyInput(profile));
  const outcome = generatePlan({
    profile,
    safety,
    gatedOutcome: targetsFor(profile, safety, "2026-11-18"),
    fallbackTargets: null,
    foods: USDA_REFERENCE_FOODS,
    dishes: DISH_LIBRARY,
    day: "2026-11-18",
    now: "2026-11-18T03:00:00.000Z",
    id: "plan-daystrip-guard",
  });
  if (!outcome.ok) throw new Error("expected a plan");
  writePlan({ ...outcome.plan, day: todayLocal() });
}

describe("day strip guard: the pin contract (M-296)", () => {
  it("(a) .rc-strip is sticky at the chrome offset, solid ink, no blur", () => {
    const css = read("styles/nutrition.css");
    const block = css.match(/\.rc-strip\s*\{([^}]*)\}/)?.[1] ?? "";
    expect(block, ".rc-strip rule exists").not.toBe("");
    expect(block).toContain("position: sticky");
    expect(block).toContain("top: var(--app-top-bar)");
    expect(block).toContain("background: var(--rc-ink-strip)");
    expect(block).not.toContain("backdrop-filter");
    expect(block).not.toContain("blur(");
    /* The token itself is a flat opaque hex — no alpha channel. */
    expect(css).toMatch(/--rc-ink-strip:\s*#[0-9a-fA-F]{6};/);
  });
});

describe("day strip guard: the seeded plan render (M-296)", () => {
  it("(b) the strip renders the plan view's own figures", () => {
    seedPlanForToday();
    const { container } = render(<NutritionPlanSection />);
    const strip = container.querySelector(".rc-strip");
    expect(strip, "the day strip renders with a plan").not.toBeNull();
    const plan = readPlan();
    if (!plan) throw new Error("expected a stored plan");
    const view = buildPlanView({
      plan,
      log: { loggedMealIds: new Set(), entries: [] },
      byFoodId: new Map(REFERENCE_FOODS.map((f) => [f.id, f] as const)),
      byDishId: new Map(DISH_LIBRARY.map((d) => [d.id, d] as const)),
    });
    expect(strip!.textContent).toContain(fmtInt(view.totals.plan.kcal));
    expect(strip!.textContent).toContain(fmtInt(view.totals.guide.kcal));
    expect(strip!.textContent).toContain("protein");
  });

  it("(c) course cards render in the view's order with exactly one NEXT", () => {
    /* A fixed midday clock: a primary meal exists by the view's own
       clock rule (pickPrimaryMeal), so the NEXT state must show. */
    vi.useFakeTimers();
    vi.setSystemTime(new Date(`${todayLocal()}T13:00:00`));
    seedPlanForToday();
    const { container } = render(<NutritionPlanSection />);
    const cards = [...container.querySelectorAll<HTMLElement>(".rc-course")];
    expect(cards.length, "course cards render").toBeGreaterThan(0);
    const plan = readPlan();
    if (!plan) throw new Error("expected a stored plan");
    const view = buildPlanView({
      plan,
      log: { loggedMealIds: new Set(), entries: [] },
      byFoodId: new Map(REFERENCE_FOODS.map((f) => [f.id, f] as const)),
      byDishId: new Map(DISH_LIBRARY.map((d) => [d.id, d] as const)),
    });
    /* The stack's order is the redesign's ranking: the NEXT course
       leads, the rest follow in the view's canonical order (each
       card keeps its canonical number). */
    const primary = view.meals.find((m) => m.primary);
    expect(primary, "the view names a primary meal at midday").toBeTruthy();
    const expectedOrder = [
      primary!,
      ...view.meals.filter((m) => m !== primary),
    ].map((m) => m.meal);
    const cardOrder = cards.map((c) => c.dataset.meal);
    expect(cardOrder).toEqual(expectedOrder);
    const next = cards.filter((c) => c.classList.contains("rc-course--next"));
    expect(next.length, "exactly one NEXT course").toBe(1);
    expect(next[0]!.querySelector(".rc-nextmark")?.textContent).toContain("NEXT");
    expect(next[0]!.dataset.meal).toBe(primary!.meal);
    expect(cards[0]).toBe(next[0]);
  });

  it("(d) the Balance card renders with a plan", () => {
    seedPlanForToday();
    const { container } = render(<NutritionPlanSection />);
    const balance = container.querySelector('section[aria-label="Today\'s balance"]');
    expect(balance, "Today's balance renders").not.toBeNull();
    expect(balance!.classList.contains("rc-card--light")).toBe(true);
  });
});
