/**
 * M-265 — the Nutrition tab is switchable views on the phone.
 *
 * The owner ruled the tab "TOO CONGESTED" on his phone: the today
 * view is one stack of ~11 sections (~30 phone screens). The fix:
 * at phone width the sub-nav switches views — the page tags every
 * top-level block with data-nut-view and marks the root with the
 * active view (today view only), and ONE phone block at the end of
 * nutrition.css renders only the active view's groups. Desktop is
 * untouched: no hiding rule may exist outside that phone block.
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const PAGE = readFileSync(new URL("./NutritionPage.tsx", import.meta.url), "utf8");
const CSS = readFileSync(new URL("../../styles/nutrition.css", import.meta.url), "utf8");

const VIEWS = ["today", "plan", "grocery", "modes", "programmes", "dishes"] as const;
const count = (haystack: string, needle: string) => haystack.split(needle).length - 1;

describe("M-265 page grouping", () => {
  it("declares the six phone views", () => {
    expect(PAGE).toContain(
      'export type NutView = "today" | "plan" | "grocery" | "modes" | "programmes" | "dishes";',
    );
  });

  it("tags every top-level block with its view group", () => {
    /* today: the fresh-account section, the day-group wrapper and
       the copy-yesterday row. */
    expect(count(PAGE, 'data-nut-view="today"')).toBe(3);
    /* plan: the plan section, the metabolic twin, the pattern lab. */
    expect(count(PAGE, 'data-nut-view="plan"')).toBe(3);
    expect(count(PAGE, 'data-nut-view="grocery"')).toBe(1);
    expect(count(PAGE, 'data-nut-view="modes"')).toBe(1);
    expect(count(PAGE, 'data-nut-view="programmes"')).toBe(1);
    /* dishes: the library wrapper and the photo-credits footer. */
    expect(count(PAGE, 'data-nut-view="dishes"')).toBe(2);
  });

  it("marks the root with the active view on the today view only", () => {
    expect(PAGE).toContain("data-nut-view-active={isToday ? view : undefined}");
    expect(PAGE).toContain('const view: NutView = chosenView ?? "today";');
  });

  it("keeps every section anchor id the scrollspy and jumps depend on", () => {
    for (const id of ["nut-today", "nut-plan", "nut-grocery", "nut-modes", "nut-programmes", "nut-dishes"]) {
      expect(PAGE).toContain(`id="${id}"`);
    }
  });
});

describe("M-265 sub-nav switching", () => {
  it("leads with the Today item", () => {
    expect(PAGE.indexOf('href="#nut-today"')).toBeGreaterThan(-1);
    expect(PAGE.indexOf('href="#nut-today"')).toBeLessThan(PAGE.indexOf('href="#nut-plan"'));
  });

  it("a click chooses the view instead of jumping", () => {
    expect(PAGE).toContain("event.preventDefault();");
    expect(PAGE).toContain("onSelect(view);");
    expect(PAGE).toContain("onSelect={setChosenView}");
  });

  it("desktop clicks keep the smooth anchor scroll; phone scrolls the bar to the top", () => {
    expect(PAGE).toContain('window.matchMedia("(min-width: 30.0625rem)")');
    expect(PAGE).toContain('scrollIntoView({ behavior: "smooth" })');
    expect(PAGE).toContain('navRef.current?.scrollIntoView({ block: "start" })');
  });

  it("the chosen view wins the bar's selection over the scrollspy", () => {
    expect(PAGE).toContain("chosenView ? ANCHOR_OF_VIEW[chosenView] : activeAnchor");
  });
});

describe("M-265 phone CSS", () => {
  const block = CSS.slice(CSS.indexOf("M-265 — the Nutrition tab becomes switchable views"));

  it("the block exists at the cascade end, after M-258", () => {
    expect(CSS.indexOf("M-265 — the Nutrition tab becomes switchable views")).toBeGreaterThan(
      CSS.indexOf("M-258 — the date strip fits"),
    );
    expect(block).toContain("@media (max-width: 30rem)");
  });

  it("hides every non-active view group, one rule per view", () => {
    for (const v of VIEWS) {
      expect(block).toContain(
        `.nut-page[data-nut-view-active="${v}"] [data-nut-view]:not([data-nut-view="${v}"])`,
      );
    }
    expect(block).toContain("display: none;");
  });

  it("the sub-nav holds one scrollable line, scrollbar hidden", () => {
    expect(block).toMatch(/\.nut-subnav \{[^}]*flex-wrap: nowrap;/);
    expect(block).toMatch(/\.nut-subnav \{[^}]*overflow-x: auto;/);
    expect(block).toMatch(/\.nut-subnav::-webkit-scrollbar \{[^}]*display: none;/);
  });

  it("the empty day row stacks so its text is never squeezed", () => {
    expect(block).toMatch(/\.nut-page \.empty-row \{[^}]*flex-direction: column;/);
    expect(block).toMatch(/\.nut-page \.empty-row \{[^}]*align-items: flex-start;/);
  });

  it("the page bottom clears the floating stack by at least 7rem", () => {
    const m = /\.nut-page \{[^}]*padding-bottom: ([\d.]+)rem;/.exec(block);
    expect(m).not.toBeNull();
    expect(Number(m![1])).toBeGreaterThanOrEqual(7);
  });

  it("the day arc's captions narrow and wrap at phone width", () => {
    expect(block).toMatch(/\.nut-care-node-cap \{[^}]*width: 44px;/);
    expect(block).toMatch(/\.nut-care-node-time \{[^}]*white-space: normal;/);
    expect(block).toMatch(
      /\.nut-care-node\.is-stagger \.nut-care-node-cap \{[^}]*transform: translate\(-14px, 38px\);/,
    );
  });

  it("desktop safety: no view-hiding rule exists outside the phone block", () => {
    const outside = CSS.slice(0, CSS.indexOf("M-265 — the Nutrition tab becomes switchable views"));
    expect(outside).not.toContain("data-nut-view-active");
    expect(outside).not.toMatch(/\[data-nut-view\][^{]*\{[^}]*display:\s*none/);
  });
});
