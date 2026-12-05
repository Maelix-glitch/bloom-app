// @vitest-environment jsdom
/**
 * The gradient-grain guard (M-321, owner's order 2026-12-05 —
 * "we need this", from a design reel): digital gradients band on
 * dark surfaces; the fix is ONE shared noise layer over the
 * gradient, never per-surface copies.
 *
 * Pinned here:
 *   · the recipe lives once, as `.grain-layer` in styles.css — the
 *     ambient grain's own SVG feTurbulence tile, at the reel's 15%
 *     with mix-blend-mode: overlay, pointer-transparent and static
 *     (no animation — grain costs no frames);
 *   · the tile is byte-identical to `.bloom-ambient-grain`'s, so the
 *     app has ONE grain character, not two;
 *   · the three audited large gradient surfaces that lacked an
 *     over-the-top grain layer carry it: the Coach page ground, the
 *     Rewards claim cinematic backdrop, and the Nutrition Day hero
 *     (.rc-hero);
 *   · hosts own positioning only: coach.css pins its layer fixed
 *     and neither coach.css nor rewards.css re-states the recipe
 *     (no second feTurbulence tile).
 *
 * Audit record (2026-12-05): already grained — Cycle (.ci-grain),
 * Mood (Atmosphere), the app ambience (.bloom-ambient-grain, behind
 * opaque surfaces). Deliberately untreated — the Today hero (theme
 * artwork image under glass, not a CSS gradient), the paywall
 * (flat ink panel since M-266; its gold CTAs are bright buttons,
 * not dark ramps), the Profile cover (grain retired there by the
 * de-box pass; its ramp is short and shallow), thin gold bars and
 * chips, the Welcome flower, and the Stories camera scrims (they
 * ride over a live camera feed).
 */

import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

const SRC = join(process.cwd(), "src");
const read = (rel: string) => readFileSync(join(SRC, rel), "utf8");

const CSS = read("styles.css");
const COACH_CSS = read("styles/coach.css");
const REWARDS_CSS = read("styles/rewards.css");
const COACH_PAGE = read("components/coach/CoachPage.tsx");
const CLAIM = read("components/rewards/RewardClaimCinematic.tsx");
const PLAN = read("components/nutrition/NutritionPlanSection.tsx");

/** The first flat rule block for a selector: `selector { … }`. */
function ruleBlock(css: string, selector: string): string {
  const escaped = selector.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\$&");
  const m = css.match(new RegExp(`${escaped}\\s*\\{([^}]*)\\}`));
  if (!m) throw new Error(`rule block not found: ${selector}`);
  return m[1];
}

/** The url("…") tile inside a rule block. */
function tileOf(block: string): string {
  const m = block.match(/url\("([^"]+)"\)/);
  if (!m) throw new Error("no tile url in rule block");
  return m[1];
}

describe("M-321 gradient grain — one shared recipe", () => {
  it("the recipe lives once in styles.css, at the reel's values", () => {
    const block = ruleBlock(CSS, ".grain-layer");
    expect(block).toContain("feTurbulence");
    expect(block).toContain("opacity: 0.15");
    expect(block).toContain("mix-blend-mode: overlay");
    expect(block).toContain("pointer-events: none");
    expect(block).toContain("position: absolute");
    expect(block).not.toContain("animation");
  });

  it("the grain character is the ambient grain's own tile", () => {
    expect(tileOf(ruleBlock(CSS, ".grain-layer"))).toBe(
      tileOf(ruleBlock(CSS, ".bloom-ambient-grain")),
    );
  });

  it("the audited untreated surfaces carry the layer", () => {
    expect(COACH_PAGE).toContain('className="grain-layer"');
    expect(CLAIM).toContain('className="grain-layer"');
    expect(PLAN).toContain('className="grain-layer"');
  });

  it("hosts own positioning only — no recipe copies", () => {
    const host = ruleBlock(COACH_CSS, ".coach-page > .grain-layer");
    expect(host).toContain("position: fixed");
    expect(COACH_CSS).not.toContain("feTurbulence");
    expect(REWARDS_CSS).not.toContain("feTurbulence");
  });
});
