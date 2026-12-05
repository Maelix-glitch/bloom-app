import { describe, expect, it } from "vitest";

import { CATALOG } from "@/lib/rewards/catalog";
import { CYCLE_ONLY_THEMES, CYCLE_THEMES } from "./themes";
import {
  APP_TO_CYCLE_THEME,
  cycleThemeForAppTheme,
  shouldAskCycleThemeMatch,
} from "./themeMatch";

/**
 * M-318 — the theme-match gate, tested the three ways the owner
 * specified (2026-12-05 ~12:04 IST): female + cycle open → ask;
 * male → never ask; female + cycle off → never ask. Plus the
 * mapping's own honesty: every app theme pairs, and every pair
 * names a cycle theme that exists.
 */

describe("theme-match gate (M-318)", () => {
  it("asks a female user whose cycle is open", () => {
    expect(
      shouldAskCycleThemeMatch({ sex: "female", cycleCapable: true, mode: "tracking" }),
    ).toBe(true);
    /* A pause is still an open cycle — page, nav and settings stay. */
    expect(
      shouldAskCycleThemeMatch({ sex: "female", cycleCapable: true, mode: "paused" }),
    ).toBe(true);
  });

  it("never asks a male user, whatever the cycle state", () => {
    expect(
      shouldAskCycleThemeMatch({ sex: "male", cycleCapable: true, mode: "tracking" }),
    ).toBe(false);
    expect(
      shouldAskCycleThemeMatch({ sex: "male", cycleCapable: false, mode: "off" }),
    ).toBe(false);
  });

  it("never asks a female user whose cycle is off or not hers", () => {
    expect(
      shouldAskCycleThemeMatch({ sex: "female", cycleCapable: true, mode: "off" }),
    ).toBe(false);
    expect(
      shouldAskCycleThemeMatch({ sex: "female", cycleCapable: false, mode: "tracking" }),
    ).toBe(false);
  });

  it("never asks on an unrecorded or unspecified sex answer", () => {
    expect(
      shouldAskCycleThemeMatch({ sex: null, cycleCapable: true, mode: "tracking" }),
    ).toBe(false);
    expect(
      shouldAskCycleThemeMatch({ sex: "unspecified", cycleCapable: true, mode: "tracking" }),
    ).toBe(false);
  });
});

describe("theme-match mapping (M-318)", () => {
  it("every app theme in the catalogue has a pair", () => {
    const appThemes = CATALOG.components.filter((c) => c.kind === "theme");
    expect(appThemes.length).toBeGreaterThan(0);
    for (const t of appThemes) {
      expect(APP_TO_CYCLE_THEME[t.id], `pair for ${t.id}`).toBeTruthy();
    }
  });

  it("every pair names a cycle theme that exists", () => {
    const known = new Set([
      ...CYCLE_THEMES.map((t) => t.id),
      ...CYCLE_ONLY_THEMES.map((t) => t.id),
    ]);
    for (const [appId, cycleId] of Object.entries(APP_TO_CYCLE_THEME)) {
      expect(known.has(cycleId), `${appId} -> ${cycleId}`).toBe(true);
    }
  });

  it("Bloom Default and unknown ids pair with nothing", () => {
    expect(cycleThemeForAppTheme(null)).toBeNull();
    expect(cycleThemeForAppTheme(undefined)).toBeNull();
    expect(cycleThemeForAppTheme("th-no-such-theme")).toBeNull();
  });
});
