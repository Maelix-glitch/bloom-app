// @vitest-environment jsdom
/**
 * The M-310 guard — the D v2 restore, pinning the three code fixes
 * the 2026-12-04 dedicated live test forced (the other three
 * findings — the sticky strip, the Balance card, the Larder's light
 * card — were re-proven present and correct in the ready state by
 * the dayStrip guard and the slice's render captures; their live
 * absence was the account's outdated-plan state, recorded in
 * M-310):
 *
 *   (a) THE GROCERY COMPLETION BLOCK HAS ITS LAYOUT BACK — the
 *       M-201 `.shop-complete*` rules were dropped by the M-293
 *       merge resolution (b4ce1877) while GrocerySection kept
 *       rendering the markup, so the completion badge, title, line
 *       and "Back to meal plan" button flowed as bare inline boxes
 *       and the button overlapped the line. The restored rules are
 *       pinned as a CSS contract (jsdom has no layout; the geometry
 *       is verified in the slice's headless captures).
 *   (b) THE EMPTY DAY'S HERO CARRIES THE GOLD DOUBLE RULE — the
 *       redesign's signature (.rc-hero__rule's twin), rendered by
 *       NutritionHero only in the empty state.
 *   (c) ONE PRIMARY ACTION IN THE FRESH STATE — the fresh-account
 *       EmptyState's "Log your first food" is a secondary button;
 *       the page header's gold "Add food" is the state's one
 *       primary (both open the same sheet).
 *   (d) THE DESKTOP TOP COMPOSES TWO-COLUMN — the Day totals hero
 *       rides inside the today view's two-column grid (first
 *       column, the week's column spanning beside it), the same
 *       composition the plan and dishes grids carry.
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

const SRC = join(process.cwd(), "src");
const read = (rel: string) => readFileSync(join(SRC, rel), "utf8");
const CSS = read("styles/nutrition.css");
const PAGE = read("components/nutrition/NutritionPage.tsx");

import { resetPrefCache } from "@/lib/prefsStore";
import {
  compareTotalsToTargets,
  type NutritionTargets,
  type TotalsComparison,
} from "@/lib/nutrition/targets";
import type { DayLog, LogEntry } from "@/lib/nutrition/types";
import type { NutritionTargetState } from "@/hooks/useNutrition";
import { NutritionHero } from "./NutritionHero";

beforeEach(() => {
  window.matchMedia = ((query: string) =>
    ({
      matches: false,
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      onchange: null,
      dispatchEvent: () => false,
    }) as unknown as MediaQueryList) as typeof window.matchMedia;
  window.localStorage.clear();
  resetPrefCache();
});

afterEach(() => cleanup());

/* ------------------------------ (a) the CSS ------------------------------ */

/** The declaration body of the first rule for `selector` in the sheet. */
function ruleBody(selector: string): string {
  const at = CSS.indexOf(`\n${selector} {`);
  expect(at, `${selector} rule exists`).toBeGreaterThan(-1);
  const open = CSS.indexOf("{", at);
  const close = CSS.indexOf("}", open);
  return CSS.slice(open + 1, close);
}

describe("M-310 — the grocery completion block's layout is restored", () => {
  it("the completion state is a centred column stack, not inline flow", () => {
    const body = ruleBody(".shop-complete");
    expect(body).toContain("display: flex");
    expect(body).toContain("flex-direction: column");
    expect(body).toContain("align-items: center");
  });

  it("the line and the back button carry their separating margins", () => {
    expect(ruleBody(".shop-complete-line")).toContain("margin-top:");
    expect(ruleBody(".shop-back")).toContain("margin-top: var(--space-6)");
    expect(ruleBody(".shop-complete-title")).toContain("font-family: var(--font-display)");
  });

  it("the badge is a ring and the check is drawn in sage", () => {
    const badge = ruleBody(".shop-complete-badge");
    expect(badge).toContain("width: 84px");
    expect(badge).toContain("border-radius: 50%");
    const check = ruleBody(".shop-complete-check");
    expect(check).toContain("stroke: var(--sage)");
    expect(check).toContain("stroke-dasharray: 34");
  });
});

/* --------------------------- (b) the hero rule ---------------------------- */

const DAY = "2026-11-19";
const TARGETS: NutritionTargets = { kcal: 1350, proteinG: 171 };
const READY: NutritionTargetState = { kind: "ready", targets: TARGETS };

function entry(id: string, kcal: number, createdAt: string): LogEntry {
  return {
    id,
    day: DAY,
    meal: "breakfast",
    foodId: null,
    snapshot: null,
    name: id,
    amount: { grams: 100 },
    nutrients: { kcal, proteinG: 10, carbsG: 20, fatG: 5 },
    provenance: { kind: "usda", sourceId: id, label: "USDA" },
    source: "search",
    createdAt,
  };
}

const EMPTY_LOG: DayLog = {
  day: DAY,
  entries: [],
  totals: { kcal: 0, proteinG: 0, carbsG: 0, fatG: 0 },
};
const LOGGED_LOG: DayLog = {
  day: DAY,
  entries: [entry("e1", 500, "2026-11-19T08:05:00.000Z")],
  totals: { kcal: 500, proteinG: 10, carbsG: 20, fatG: 5 },
};

function renderHero(log: DayLog, comparison: TotalsComparison) {
  return render(
    <NutritionHero
      day={DAY}
      today={DAY}
      log={log}
      targetState={READY}
      comparison={comparison}
      bmr={1808}
      tdee={2170}
    />,
  );
}

describe("M-310 — the empty day's hero carries the gold double rule", () => {
  it("renders in the empty state", () => {
    const { container } = renderHero(
      EMPTY_LOG,
      compareTotalsToTargets(EMPTY_LOG.totals, TARGETS),
    );
    expect(container.querySelector(".nut-hero-rule")).not.toBeNull();
  });

  it("does not render once the day has entries", () => {
    const { container } = renderHero(
      LOGGED_LOG,
      compareTotalsToTargets(LOGGED_LOG.totals, TARGETS),
    );
    expect(container.querySelector(".nut-hero-rule")).toBeNull();
  });

  it("the rule's CSS is the plan hero's recipe (55% gold over 28%)", () => {
    const body = ruleBody(".nut-hero-rule");
    expect(body).toContain("rgba(220, 192, 143, 0.55)");
    expect(body).toContain("rgba(220, 192, 143, 0.28)");
  });
});

/* --------------------- (c) + (d) the page contracts ---------------------- */

describe("M-310 — the fresh state keeps one primary action", () => {
  it("the fresh EmptyState's action is the secondary variant", () => {
    const at = PAGE.indexOf('aria-label="Nothing logged yet"');
    expect(at).toBeGreaterThan(-1);
    const region = PAGE.slice(at, at + 1600);
    expect(region).toContain('variant="secondary"');
    expect(region).toContain("Log your first food");
  });
});

describe("M-310 — the desktop top composes two-column", () => {
  it("the hero rides inside the today grid, ahead of the log and the week", () => {
    const grid = PAGE.indexOf('className="grid items-start gap-4 lg:grid-cols-[1.25fr_1fr]"');
    const hero = PAGE.indexOf("<NutritionHero");
    const week = PAGE.indexOf("<WeekPanel");
    expect(grid).toBeGreaterThan(-1);
    expect(hero).toBeGreaterThan(grid);
    expect(week).toBeGreaterThan(hero);
    expect(PAGE.match(/<NutritionHero/g)).toHaveLength(1);
  });

  it("the week's column spans the hero's rows in the second column", () => {
    const at = PAGE.indexOf("lg:row-span-3");
    expect(at).toBeGreaterThan(-1);
    const region = PAGE.slice(at - 200, at + 200);
    expect(region).toContain("lg:col-start-2");
    expect(region).toContain("lg:row-start-1");
  });
});
