// @vitest-environment jsdom
/**
 * The twenty-ways animation guard (M-325, owner's order 2026-12-05 —
 * "do this", from a second charles.unemployed reel: "20 Ways to Make
 * Beautiful AI Animations"). Most of the twenty were already Bloom law
 * (M-323 pins its share); this guard pins the FOUR genuine gaps the
 * slice closed, plus the already-law surfaces it verified on the way:
 *
 *   · way 3 (stagger list rows by 30ms): the .bm-stagger parent assigns
 *     --bm-delay in 30ms steps to .bm-arrive rows, capped at 240ms;
 *     the Add Food lists and the people-search results wear it.
 *   · way 15 (exits ~20% shorter than entrances): the kit dropdown
 *     menu — the one shared primitive whose enter and exit both sat at
 *     tw-animate's stock 150ms — now enters at --motion-standard and
 *     exits at 160ms (0.8×). BloomSheet and the dialog/sheet wrappers
 *     already exited well under 0.8× of their entrances; pinned here
 *     so they stay that way.
 *   · way 8 (pulse to confirm success): one shared bm-pulse-once —
 *     transform only, a single pass, still under reduced motion —
 *     worn by the mood save button's saved state.
 *   · ways 11–12 (enter/exit from the trigger): the kit menu's origin
 *     is Radix's trigger-anchored variable (already law, pinned); the
 *     two hand-rolled coach menus now name their trigger corners.
 */

import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

const SRC = join(process.cwd(), "src");
const read = (rel: string) => readFileSync(join(SRC, rel), "utf8");

const MOTION = read("styles/motion.css");
const COACH_CSS = read("styles/coach.css");
const SHEET = read("components/ui/bloom-sheet.tsx");
const DIALOG = read("components/ui/dialog.tsx");
const UI_SHEET = read("components/ui/sheet.tsx");
const MENU = read("components/ui/dropdown-menu.tsx");
const ADD_FOOD = read("components/nutrition/AddFoodSheet.tsx");
const USER_SEARCH = read("components/profile/UserSearchSheet.tsx");
const MOOD_COMPOSER = read("components/mood/Composer.tsx");

const block = (css: string, selector: string, span = 500) => {
  const at = css.indexOf(selector);
  expect(at, `${selector} exists`).toBeGreaterThan(-1);
  return css.slice(at, at + span);
};

describe("M-325 twenty ways — the four gaps, pinned", () => {
  it("way 3: list rows stagger at 30ms steps, capped inside ~250ms", () => {
    expect(MOTION).toContain(".bm-stagger > .bm-arrive:nth-child(2)");
    expect(MOTION).toContain("--bm-delay: 30ms");
    expect(MOTION).toContain(".bm-stagger > .bm-arrive:nth-child(3)");
    expect(MOTION).toContain("--bm-delay: 60ms");
    /* the cap: past the eighth row the delay stops growing */
    expect(MOTION).toContain(".bm-stagger > .bm-arrive:nth-child(n + 9)");
    expect(MOTION).toContain("--bm-delay: 240ms");
  });

  it("way 3: the loaded lists wear the stagger — Add Food and people search", () => {
    /* four food lists: recents, own, your foods, reference */
    expect(ADD_FOOD.split("bm-stagger").length - 1).toBeGreaterThanOrEqual(4);
    expect(ADD_FOOD).toContain("nut-food-row bm-arrive");
    expect(USER_SEARCH).toContain("bm-stagger");
    expect(USER_SEARCH).toContain("bm-arrive");
  });

  it("way 15: the dropdown menu exits at 0.8× its entrance", () => {
    expect(MENU).toContain("data-[state=open]:duration-[var(--motion-standard)]");
    expect(MENU).toContain("data-[state=closed]:duration-[160ms]");
    /* both the content and the sub-content wear the pair */
    expect(MENU.split("duration-[160ms]").length - 1).toBe(2);
  });

  it("way 15 (already law): sheets and dialogs already exit under 0.8×", () => {
    /* BloomSheet: 0.62s in, 0.26s / 0.22s out */
    expect(SHEET).toContain("duration: 0.26");
    expect(SHEET).toContain("duration: 0.22");
    /* the wrappers: --motion-page (320ms) in, --motion-standard (200ms) out */
    expect(DIALOG).toContain("data-[state=open]:duration-[var(--motion-page)]");
    expect(DIALOG).toContain("data-[state=closed]:duration-[var(--motion-standard)]");
    expect(UI_SHEET).toContain("data-[state=open]:duration-[var(--motion-page)]");
    expect(UI_SHEET).toContain("data-[state=closed]:duration-[var(--motion-standard)]");
  });

  it("way 8: a single transform-only pulse, still under reduced motion", () => {
    expect(MOTION).toContain("@keyframes bm-pulse-once");
    const pulse = MOTION.slice(
      MOTION.indexOf("@keyframes bm-pulse-once"),
      MOTION.indexOf(".bm-pulse-once {"),
    );
    expect(pulse).toContain("scale(1.045)");
    expect(pulse).not.toContain("opacity");
    /* one pass — the utility names no iteration count, so it runs once */
    expect(MOTION).toContain(
      "animation: bm-pulse-once var(--motion-signature) var(--ease-out-expo) both",
    );
    const optOut = MOTION.slice(MOTION.indexOf("opt out"));
    expect(optOut).toContain(".bm-pulse-once");
    /* the mood save button's saved state wears it */
    expect(MOOD_COMPOSER).toContain("bmood-saved bm-pulse-once");
  });

  it("ways 11–12: menus grow from their trigger, entering and exiting", () => {
    /* the kit menu: Radix anchors the origin at the trigger (already law) */
    expect(MENU).toContain("origin-(--radix-dropdown-menu-content-transform-origin)");
    /* the hand-rolled coach menus name their trigger corners */
    expect(block(COACH_CSS, ".coach-row-menu {")).toContain("transform-origin: top right");
    expect(block(COACH_CSS, ".coach-attach-menu {")).toContain("transform-origin: bottom left");
  });
});
