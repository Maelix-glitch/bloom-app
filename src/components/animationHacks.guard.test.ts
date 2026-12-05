// @vitest-environment jsdom
/**
 * The ten-animation-hacks guard (M-323, owner's order 2026-12-05 —
 * "implement all of em", from a reel by charles.unemployed). The
 * per-hack verdict table lives in docs/MISTAKES.md at M-323. This
 * guard pins what the slice changed, and the two hacks that were
 * already Bloom law, so none of them silently regress:
 *
 *   · hack 3 (shake on error): the bm-shake keyframes exist and ride
 *     the aria-invalid hook the form primitives already style from;
 *     the shake is off under reduced motion.
 *   · hack 4 (directional slides): the Assessment flow wraps each
 *     step in a motion layer whose entrance x is the direction of
 *     travel times 28px.
 *   · hack 5 (smooth height): Fine Measures stays mounted and folds
 *     on the grid-template-rows track (0fr → 1fr) with a clip.
 *   · hack 7 (theme switches): applySkin raises and releases the
 *     bloom-skin-switching class, and styles.css suppresses
 *     transitions under it.
 *   · hack 1 (entrances from 0.97, never 0): the BloomSheet centred
 *     pop still enters at scale 0.975 + opacity 0.
 *   · hack 2 (press feedback): the --press token still reads
 *     scale(0.97) and .bm-press still applies it on :active.
 */

import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

const SRC = join(process.cwd(), "src");
const read = (rel: string) => readFileSync(join(SRC, rel), "utf8");

const MOTION = read("styles/motion.css");
const CSS = read("styles.css");
const NUTRITION_CSS = read("styles/nutrition.css");
const SHEET = read("components/ui/bloom-sheet.tsx");
const FLOW = read("components/assessment/AssessmentFlow.tsx");
const NUTRITION_PAGE = read("components/nutrition/NutritionPage.tsx");
const SKIN = read("lib/rewards/customization.ts");

describe("M-323 animation hacks — pins", () => {
  it("hack 3: fields in their error state shake, via aria-invalid", () => {
    expect(MOTION).toContain("@keyframes bm-shake");
    expect(MOTION).toContain('input[aria-invalid="true"]');
    expect(MOTION).toContain("animation: bm-shake var(--motion-page) var(--ease-out-expo) both");
    /* transform only — the shake never moves layout */
    const shake = MOTION.slice(MOTION.indexOf("@keyframes bm-shake"), MOTION.indexOf("/* ------------------------------------------------- 4. pending */"));
    expect(shake).toContain("translateX");
    expect(shake).not.toContain("margin");
  });

  it("hack 4: Assessment steps slide in the direction of travel", () => {
    expect(FLOW).toContain("stepDir * 28");
    expect(FLOW).toContain("Math.sign(stepIndex - prevStepIndex.current)");
    expect(FLOW).toContain("useReducedMotion");
  });

  it("hack 5: Fine Measures folds on the grid-rows track", () => {
    expect(NUTRITION_PAGE).toContain("rc-measures__clip");
    expect(NUTRITION_PAGE).toContain('rc-measures__body${measuresOpen ? " is-open" : ""}');
    expect(NUTRITION_CSS).toContain("grid-template-rows: 0fr");
    expect(NUTRITION_CSS).toContain("grid-template-rows: 1fr");
  });

  it("hack 7: skin switches suppress transitions while they apply", () => {
    expect(SKIN).toContain('classList.add("bloom-skin-switching")');
    expect(SKIN).toContain('classList.remove("bloom-skin-switching")');
    expect(CSS).toContain("html.bloom-skin-switching *");
    expect(CSS).toContain("transition: none !important");
  });

  it("hack 1 (already law): sheet pops enter at 0.975, never scale 0", () => {
    expect(SHEET).toContain("scale: 0.975");
    expect(SHEET).not.toContain("scale: 0 }");
    expect(SHEET).not.toContain("scale: 0,");
  });

  it("hack 2 (already law): the press token is scale(0.97) on :active", () => {
    expect(CSS).toContain("--press: scale(0.97)");
    expect(MOTION).toContain(".bm-press:active");
    expect(MOTION).toContain("transform: var(--press)");
  });
});
