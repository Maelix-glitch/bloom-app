// @vitest-environment jsdom
/**
 * The dots guard (M-319, owner order 2026-12-05 — "begin with the
 * dots"): four zerowing hardware controls vendored and placed.
 *
 * Pinned here:
 *   · the four component files are vendored under
 *     src/lib/dots/vendor/ beside a PROVENANCE.md that records the
 *     licence position honestly (the pack states no licence; the
 *     author's glass library is MIT; the owner's 2026-12-05
 *     decision to ship anyway stands recorded beside the facts) —
 *     if that note is ever softened, this guard fails on purpose;
 *   · the wrapper (DotsControls) drives the controls only through
 *     their documented API and mutes their SFX through the pack's
 *     own __TE_MUTE switch;
 *   · the shredder carries both destructive confirms: Profile's
 *     clear body data and Cycle settings' clear all open a sheet
 *     and fire only from DotsShredder's completion — and neither
 *     surface keeps its old two-tap arm ("Tap again to confirm" /
 *     "Tap again to clear everything" are gone from both);
 *   · the Daybreak row stands in Settings' Appearance group and
 *     maps to Daybreak (th-daybreak — M-327's real light theme;
 *     M-319's Honey Hour mapping was the owner's "brown, not white"
 *     catch) through setEquipped, at a compact settings-row seat;
 *   · the cartridge rides the plan-building view (finish wired to
 *     the compose sequence's real end) and the doctor report's
 *     print preparation, which keeps a "Print now" fallback;
 *   · the stepper is vendored and wrapped but placed NOWHERE: no
 *     product surface imports DotsStepper (its displayed value
 *     cannot be set from outside, so every Bloom stepper surface
 *     would contradict the record — see the M-319 registry row).
 */

import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

const SRC = join(process.cwd(), "src");
const read = (rel: string) => readFileSync(join(SRC, rel), "utf8");

const PROVENANCE = read("lib/dots/vendor/PROVENANCE.md");
const WRAPPER = read("components/dots/DotsControls.tsx");
const BODY = read("components/profile/BodySection.tsx");
const CYCLE_SETTINGS = read("components/ci/CycleSettingsSection.tsx");
const ACCOUNT = read("components/profile/AccountRow.tsx");
const PLAN = read("components/nutrition/NutritionPlanSection.tsx");
const REPORT = read("components/ci/DoctorSummaryPage.tsx");

describe("dots vendoring + licence note (M-319)", () => {
  it("all four components are vendored, self-registering", () => {
    for (const [file, tag] of [
      ["te-shredder.js", "te-shredder"],
      ["te-daybreak.js", "te-daybreak"],
      ["te-stepper.js", "te-stepper"],
      ["te-download.js", "te-download"],
    ] as const) {
      const source = read(`lib/dots/vendor/${file}`);
      expect(source.length).toBeGreaterThan(10_000);
      expect(source).toContain(`customElements.define`);
      expect(source).toContain(tag);
    }
  });

  it("the provenance note records the licence position, unsoftened", () => {
    expect(PROVENANCE).toContain("https://zerowing.in/dots/");
    expect(PROVENANCE).toContain("2026-12-05");
    expect(PROVENANCE).toContain("states no licence");
    expect(PROVENANCE).toContain("Owner decision, 2026-12-05 — ship it.");
    expect(PROVENANCE).toContain("no need for license or anything");
  });

  it("the wrapper uses only the documented surface", () => {
    expect(WRAPPER).toContain("__TE_MUTE");
    expect(WRAPPER).toContain('addEventListener("change"');
    /* No reaching into the components' private fields. */
    expect(WRAPPER).not.toMatch(/\._(phase|prog|val|pos|target)\b/);
  });
});

describe("shredder confirms (M-319)", () => {
  it("Profile's clear body data fires only from the shredder", () => {
    expect(BODY).toContain("DotsShredder");
    expect(BODY).toContain("onShred={clearBodyData}");
    expect(BODY).toContain("Clear your body record");
    expect(BODY).not.toContain("Tap again to confirm");
    expect(BODY).not.toContain("confirmClear");
  });

  it("Cycle settings' clear all fires only from the shredder", () => {
    expect(CYCLE_SETTINGS).toContain("DotsShredder");
    expect(CYCLE_SETTINGS).toContain("onShred={clearAll}");
    expect(CYCLE_SETTINGS).toContain("Clear your cycle record");
    expect(CYCLE_SETTINGS).not.toContain("Tap again to clear everything");
    expect(CYCLE_SETTINGS).not.toContain("clearArmed");
  });
});

describe("daybreak (M-319, re-founded by M-327)", () => {
  it("stands in the Appearance group, mapped to the light theme", () => {
    expect(ACCOUNT).toContain("DaybreakRow");
    expect(ACCOUNT).toContain('"th-daybreak"');
    expect(ACCOUNT).toContain("DotsDaybreak");
    expect(ACCOUNT).toContain("setEquipped({ themeId: DAYBREAK_THEME_ID })");
  });

  it("the copy claims the light theme it now actually equips", () => {
    expect(ACCOUNT).toContain("Bloom&rsquo;s light theme");
    expect(ACCOUNT).not.toContain("Bloom has no light mode");
    expect(ACCOUNT).not.toContain("th-honey-hour");
  });

  it("the seat is a compact settings-row control, not the M-319 centrepiece", () => {
    const dotsCss = read("styles/dots.css");
    expect(dotsCss).toContain("max-width: 184px");
    expect(dotsCss).not.toContain("max-width: 400px");
  });
});

describe("cartridge (M-319)", () => {
  it("rides the plan build, gated on the real work finishing", () => {
    expect(PLAN).toContain("DotsCartridge");
    expect(PLAN).toContain("finish={composeDone}");
    expect(PLAN).toContain("setComposeDone(true)");
    expect(PLAN).toContain("COMPOSE_REVEAL_FALLBACK_MS");
  });

  it("prepares the doctor report print, with a plain fallback", () => {
    expect(REPORT).toContain("DotsCartridge");
    expect(REPORT).toContain("Preparing your report");
    expect(REPORT).toContain("Print now");
    expect(REPORT).toContain("ci-report-print-hide");
  });
});

describe("stepper (M-319)", () => {
  it("is wrapped in the kit but placed on no product surface", () => {
    expect(WRAPPER).toContain("export function DotsStepper");
    for (const surface of [BODY, CYCLE_SETTINGS, ACCOUNT, PLAN, REPORT]) {
      expect(surface).not.toContain("DotsStepper");
    }
  });
});
