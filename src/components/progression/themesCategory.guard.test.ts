import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

/**
 * M-329 — cycle themes move home, and the standing rule that keeps
 * them there.
 *
 * Owner directive, 2026-12-05 ~18:37 IST: "the cycle theme should be
 * on the themes popup not somewhere outside... just add a category
 * in the theme for cycle", "there is too much text on the settings
 * page especially in cycle settings", and "make this a strong rule
 * so we don't do it again". The rule, also written into the repo's
 * AGENTS.md: theme pickers live only in the Themes surface; cycle
 * themes appear only under the Themes "Cycle" category; settings
 * sections never host theme pickers. These pins hold all three
 * parts, plus the settings text diet (with the H-8 honesty sentence
 * kept verbatim — it is legal copy, not decoration).
 */

const ROOT = process.cwd();
const read = (p: string) => readFileSync(join(ROOT, p), "utf8");

const settingsSection = read("src/components/ci/CycleSettingsSection.tsx");
const gallery = read("src/components/progression/ThemesGallery.tsx");
const category = read("src/components/progression/CycleThemesCategory.tsx");
const agents = read("AGENTS.md");

describe("M-329 — the Themes Cycle category + the standing rule", () => {
  it("the Cycle category lives in the Themes gallery", () => {
    expect(gallery).toContain("CycleThemesCategory");
    expect(category).toContain("CYCLE_THEMES");
    expect(category).toContain("CYCLE_ONLY_THEMES");
    expect(category).toContain("CYCLE_ONLY_ART");
    /* Same equip behaviour: the same store write as before. */
    expect(category).toContain("saveThemeId");
    /* Same gate as the section it left: the onboarding answer. */
    expect(category).toContain("useCycleVisible");
    expect(category).toContain("optedOut");
    /* The category is labelled, as the owner asked. */
    expect(category).toContain(">Cycle</h3>");
  });

  it("the Settings Cycle section hosts NO theme picker", () => {
    expect(settingsSection).not.toContain("CYCLE_ONLY_THEMES");
    expect(settingsSection).not.toContain("CYCLE_THEMES");
    expect(settingsSection).not.toContain("saveThemeId");
    expect(settingsSection).not.toContain("ci-theme-chip");
    expect(settingsSection).not.toContain("ci-theme-card");
    expect(settingsSection).not.toContain('aria-label="Look"');
  });

  it("the standing rule is written into the repo's AGENTS.md", () => {
    expect(agents).toContain("THEME PICKERS");
    expect(agents).toContain("theme pickers live ONLY in the");
    expect(agents).toContain("Settings sections NEVER host");
    expect(agents).toContain("M-329");
  });

  it("the theme-match prompt still reads the lib (unaffected by the move)", () => {
    const prompt = read("src/components/ci/CycleThemeMatchPrompt.tsx");
    expect(prompt).toContain("themeMatch");
    expect(prompt).not.toContain("CycleSettingsSection");
  });

  it("the settings text diet landed, controls untouched", () => {
    /* One short line per control now. */
    expect(settingsSection).toContain(
      "Before a period is due, Today suggests one habit instead of two.",
    );
    expect(settingsSection).toContain("As a range, or with the most likely day leading.");
    expect(settingsSection).toContain(
      "A formal report of your record, issued by Vitalis International. Choose what goes in.",
    );
    expect(settingsSection).not.toContain("One preference, two places.");
    expect(settingsSection).not.toContain("The estimate never becomes one bare date.");
    /* The controls themselves are all still there. */
    expect(settingsSection).toContain("setEaseBeforePeriod");
    expect(settingsSection).toContain("setFertileReminder");
    expect(settingsSection).toContain("setPredictionDisplay");
  });

  it("the H-8 honesty sentence survives verbatim", () => {
    expect(settingsSection).toContain(
      "Do not use Bloom to prevent pregnancy. It is not a contraceptive.",
    );
  });

  it("the doctor footer honesty line survives verbatim", () => {
    expect(settingsSection).toContain(
      "Free, always. The report is a summary of what you recorded. It is not a",
    );
    expect(settingsSection).toContain("diagnosis, and no doctor has verified it.");
  });
});
