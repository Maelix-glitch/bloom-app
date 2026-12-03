// @vitest-environment jsdom
/**
 * BodySection (M-300) — the four body inputs re-homed to Profile.
 * Pinned here:
 *   · the card shows all four: the editor's entry ("Edit numbers"),
 *     the weigh-in logger with its history, the M-268 hot-day water
 *     switch, and the M-279 clear-body-data control;
 *   · a weigh-in writes through to the same store (and shows in the
 *     history) — the feed Adaptation V2 reads;
 *   · the switch flips the same health.waterHeat.v1 preference;
 *   · clear keeps the house two-tap: first tap arms only, the
 *     second clears profile and weigh-ins.
 * The write paths themselves are pinned in HealthTools.test and
 * clearBody.test; this file pins that the re-homed surface drives
 * them unchanged.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";

import { getPref, setPref } from "@/lib/prefs";
import { resetPrefCache } from "@/lib/prefsStore";
import {
  BODY_KEY,
  DEFAULT_BODY,
  WEIGHINS_KEY,
  parseBodyProfile,
  parseWeighIns,
  type BodyProfile,
  type WeighIn,
} from "@/lib/health/body";
import { readWaterHeatAllowance } from "@/lib/trackers/waterHeat";
import { BodySection } from "./BodySection";

const profile: BodyProfile = {
  ...DEFAULT_BODY,
  heightCm: 175,
  weightKg: 80,
  targetWeightKg: 75,
  age: 30,
  sex: "male",
  updatedAt: "2026-11-18T09:00:00.000Z",
};

const weighIns: WeighIn[] = [
  { date: "2026-11-10", kg: 81.2 },
  { date: "2026-11-17", kg: 80 },
];

function seed() {
  setPref(BODY_KEY, profile);
  setPref(WEIGHINS_KEY, weighIns);
  resetPrefCache();
}

beforeEach(() => {
  window.localStorage.clear();
  resetPrefCache();
  seed();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("BodySection — the re-homed body inputs (M-300)", () => {
  it("shows all four inputs on the Your body card", () => {
    render(<BodySection />);

    expect(screen.getByRole("heading", { name: "Your body" })).toBeTruthy();
    /* (1) the editor's entry point */
    expect(screen.getByRole("button", { name: /Edit numbers/ })).toBeTruthy();
    /* (2) the weigh-in logger and its history */
    expect(screen.getByText("Weight check-in")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Log today" })).toBeTruthy();
    expect(screen.getByText("81.2 kg")).toBeTruthy();
    expect(screen.getByText("80 kg")).toBeTruthy();
    /* (3) the hot-day water switch, off until flipped */
    const heatSwitch = screen.getByRole("switch");
    expect(heatSwitch.getAttribute("aria-checked")).toBe("false");
    expect(screen.getByText("Hot-day water")).toBeTruthy();
    /* (4) the clear-body-data control */
    expect(screen.getByRole("button", { name: /Clear body data/ })).toBeTruthy();
  });

  it("a weigh-in writes through to the weigh-in store and the history", () => {
    const { container } = render(<BodySection />);
    const input = container.querySelector('input[type="number"]');
    expect(input).not.toBeNull();
    fireEvent.change(input!, { target: { value: "79.5" } });
    fireEvent.click(screen.getByRole("button", { name: "Log today" }));

    const stored = getPref(WEIGHINS_KEY, parseWeighIns, []);
    expect(stored).toHaveLength(3);
    expect(stored.some((entry) => entry.kg === 79.5)).toBe(true);
    expect(screen.getByText("Today's weight saved, 79.5 kg.")).toBeTruthy();
    expect(screen.getByText("79.5 kg")).toBeTruthy();
  });

  it("the switch flips the hot-day water preference", () => {
    render(<BodySection />);
    expect(readWaterHeatAllowance()).toBe(false);
    fireEvent.click(screen.getByRole("switch"));
    expect(readWaterHeatAllowance()).toBe(true);
    expect(screen.getByRole("switch").getAttribute("aria-checked")).toBe("true");
  });

  it("clear keeps the two-tap: first tap arms only, second clears", () => {
    render(<BodySection />);
    fireEvent.click(screen.getByRole("button", { name: /Clear body data/ }));

    expect(getPref(BODY_KEY, parseBodyProfile, DEFAULT_BODY).heightCm).toBe(175);
    expect(getPref(WEIGHINS_KEY, parseWeighIns, [])).toHaveLength(2);
    expect(screen.getByRole("button", { name: /Tap again to confirm/ })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /Tap again to confirm/ }));
    expect(getPref(BODY_KEY, parseBodyProfile, DEFAULT_BODY)).toEqual(DEFAULT_BODY);
    expect(getPref(WEIGHINS_KEY, parseWeighIns, [])).toEqual([]);
  });
});
