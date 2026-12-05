// @vitest-environment jsdom
/**
 * BodySection (M-300; the editor removed by M-317) — the body
 * record re-homed to Profile. Pinned here:
 *   · the card shows the three surviving controls: the weigh-in
 *     logger with its history, the M-268 hot-day water switch,
 *     and the M-279 clear-body-data control;
 *   · the BodyForm editor is GONE (M-317, owner order 2026-12-05):
 *     no "Edit numbers" entry, no form, no "Save my numbers" —
 *     not even for an account with no body record yet, where the
 *     form used to be the first thing shown. The Assessment is
 *     the one place the body numbers are set;
 *   · a weigh-in writes through to the same store (and shows in
 *     the history) — the feed Adaptation V2 reads;
 *   · the switch flips the same health.waterHeat.v1 preference;
 *   · clear runs through the M-319 Safety Shredder sheet: opening
 *     the sheet clears nothing; only the shredder's completed
 *     change event clears profile and weigh-ins.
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
  /* jsdom has no matchMedia; BloomSheet asks it about phone width
     (the same stub the PaywallSheet tests use). */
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
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("BodySection — the re-homed body record (M-300, editor removed by M-317)", () => {
  it("shows the weigh-in, the water switch and the clear control", () => {
    render(<BodySection />);

    expect(screen.getByRole("heading", { name: "Your body" })).toBeTruthy();
    /* (1) the weigh-in logger and its history */
    expect(screen.getByText("Weight check-in")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Log today" })).toBeTruthy();
    expect(screen.getByText("81.2 kg")).toBeTruthy();
    expect(screen.getByText("80 kg")).toBeTruthy();
    /* (2) the hot-day water switch, off until flipped */
    const heatSwitch = screen.getByRole("switch");
    expect(heatSwitch.getAttribute("aria-checked")).toBe("false");
    expect(screen.getByText("Hot-day water")).toBeTruthy();
    /* (3) the clear-body-data control */
    expect(screen.getByRole("button", { name: /Clear body data/ })).toBeTruthy();
  });

  it("never renders the body editor — no Edit numbers, no form, no Save my numbers (M-317)", () => {
    render(<BodySection />);

    expect(screen.queryByRole("button", { name: /Edit numbers/ })).toBeNull();
    expect(screen.queryByRole("button", { name: /Save my numbers/ })).toBeNull();
    expect(screen.queryByText("Biological sex (for the estimate)")).toBeNull();
    expect(screen.queryByText("Goal weight")).toBeNull();
    expect(screen.queryByText("Pace")).toBeNull();
  });

  it("renders no editor even with no body record yet — the state that used to open on the form (M-317)", () => {
    window.localStorage.clear();
    resetPrefCache();
    render(<BodySection />);

    expect(screen.queryByRole("button", { name: /Edit numbers/ })).toBeNull();
    expect(screen.queryByRole("button", { name: /Save my numbers/ })).toBeNull();
    expect(screen.queryByText("Biological sex (for the estimate)")).toBeNull();
    /* the surviving controls still stand */
    expect(screen.getByText("Weight check-in")).toBeTruthy();
    expect(screen.getByRole("switch")).toBeTruthy();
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

  it("clear goes through the shredder sheet: opening clears nothing, the completed shred clears", () => {
    render(<BodySection />);
    fireEvent.click(screen.getByRole("button", { name: /Clear body data/ }));

    expect(screen.getByText("Clear your body record")).toBeTruthy();
    expect(getPref(BODY_KEY, parseBodyProfile, DEFAULT_BODY).heightCm).toBe(175);
    expect(getPref(WEIGHINS_KEY, parseWeighIns, [])).toHaveLength(2);

    const shredder = document.querySelector("te-shredder");
    expect(shredder).toBeTruthy();
    fireEvent(
      shredder!,
      new CustomEvent("change", { bubbles: true, detail: { checked: true, value: 0 } }),
    );
    expect(getPref(BODY_KEY, parseBodyProfile, DEFAULT_BODY)).toEqual(DEFAULT_BODY);
    expect(getPref(WEIGHINS_KEY, parseWeighIns, [])).toEqual([]);
  });
});
