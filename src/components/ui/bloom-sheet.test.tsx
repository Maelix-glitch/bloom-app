// @vitest-environment jsdom
/**
 * Where a centred BloomSheet actually lands.
 *
 * This suite exists because the centring offset was being applied in the
 * stylesheet while Motion wrote the `transform` property at runtime — and
 * Motion's inline style wins the cascade. The sheet is positioned with
 * `left/top: 50%`, so with no `-50%` offset left in `transform` its *top-left*
 * corner sits on the centre of the screen and the whole card runs down-right,
 * off the bottom edge.
 *
 * The fix pins the offset inside Motion's own transform (the `style` prop), so
 * no animation can overwrite it. These tests pin that contract:
 *   · the desktop card carries the offset,
 *   · a phone "pop" carries it too (its CSS may be folded at build time),
 *   · a real bottom sheet does NOT — it must stay anchored to the bottom.
 */
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";

import { BloomSheet, shouldDismissSheetDrag } from "./bloom-sheet";

afterEach(cleanup);

/** jsdom ships no matchMedia, and BloomSheet asks it whether this is a phone. */
function mockMatchMedia(matches: boolean) {
  window.matchMedia = ((query: string) =>
    ({
      matches,
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      onchange: null,
      dispatchEvent: () => false,
    }) as unknown as MediaQueryList) as typeof window.matchMedia;
}

beforeEach(() => mockMatchMedia(false));

/**
 * The negative offset that pulls the element back by half its own size. A
 * centred sheet needs it on both axes; anything less and it hangs off-centre.
 */
function halfOffsets(el: HTMLElement): number {
  return (el.style.transform.match(/-50%/g) ?? []).length;
}

function renderSheet(placement?: "sheet" | "pop") {
  render(
    <BloomSheet open onClose={() => {}} title="Test sheet" {...(placement ? { placement } : {})}>
      <p>content</p>
    </BloomSheet>,
  );
  return screen.getByRole("dialog");
}

describe("BloomSheet centring", () => {
  it("centres the desktop card with both half-offsets in the transform", () => {
    const dialog = renderSheet();

    expect(dialog.className).toContain("bsheet--card");
    expect(halfOffsets(dialog)).toBeGreaterThanOrEqual(2);
  });

  it("centres a phone pop, which the build folds into transform as well", () => {
    mockMatchMedia(true);
    const dialog = renderSheet("pop");

    expect(dialog.className).toContain("bsheet--pop");
    expect(halfOffsets(dialog)).toBeGreaterThanOrEqual(2);
  });

  it("leaves a real bottom sheet anchored to the bottom", () => {
    mockMatchMedia(true);
    const dialog = renderSheet();

    expect(dialog.className).toContain("bsheet--phone");
    /* Bottom sheets dock via `bottom: 0`; a half-offset here would be wrong. */
    expect(halfOffsets(dialog)).toBe(0);
  });
});

describe("shouldDismissSheetDrag", () => {
  it("dismisses only past the 110px offset boundary", () => {
    expect(shouldDismissSheetDrag(110, 0)).toBe(false);
    expect(shouldDismissSheetDrag(111, 0)).toBe(true);
  });

  it("dismisses only past the 450px/s velocity boundary", () => {
    expect(shouldDismissSheetDrag(0, 450)).toBe(false);
    expect(shouldDismissSheetDrag(0, 451)).toBe(true);
  });

  it("never dismisses on an upward drag", () => {
    expect(shouldDismissSheetDrag(-160, -600)).toBe(false);
  });

  it("does not dismiss on a small offset with a small velocity", () => {
    expect(shouldDismissSheetDrag(40, 120)).toBe(false);
    expect(shouldDismissSheetDrag(0, 0)).toBe(false);
  });
});

/*
 * Motion in jsdom cannot simulate a real pointer drag (no pointer capture,
 * no layout), so the drag itself is pinned at the helper above. What IS
 * pinnable at render level: a phone bottom sheet renders its grab handle,
 * the handle carries the pointer-down wiring that starts the drag (firing
 * it must not throw), and a centred sheet renders no handle at all.
 */
describe("BloomSheet swipe-to-dismiss handle", () => {
  it("renders a grab handle on a phone bottom sheet, wired for pointer-down", () => {
    mockMatchMedia(true);
    const dialog = renderSheet();

    const grab = dialog.querySelector(".bsheet-grab");
    expect(grab).not.toBeNull();
    expect(() => fireEvent.pointerDown(grab as Element)).not.toThrow();
  });

  it("renders no grab handle on a desktop card or a phone pop", () => {
    const dialog = renderSheet();
    expect(dialog.querySelector(".bsheet-grab")).toBeNull();
    cleanup();

    mockMatchMedia(true);
    const pop = renderSheet("pop");
    expect(pop.querySelector(".bsheet-grab")).toBeNull();
  });
});
