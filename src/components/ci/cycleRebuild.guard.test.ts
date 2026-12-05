import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { CYCLE_ONLY_THEMES } from "@/lib/cycle/themes";
import { CYCLE_ONLY_ART } from "./cycleArtwork";

/**
 * M-316 — Cycle rebuild to Prototype S: guards.
 *
 * The rebuild replaced the page's opening with the dedicated hero,
 * gathered every preference into one settings sheet, added the doctor
 * print section and twelve cycle-only themes. These pins keep the
 * owner's rulings from drifting back:
 *
 *   - the hero draws the estimate as a hatched band, never a bare date;
 *   - no sync/account text rides the page (the record syncs silently);
 *   - the settings hold the mode, the gathered preferences, the
 *     SEPARATE fertile-reminder opt-in and the doctor section —
 *     since M-318 they live in the Settings page's Cycle section,
 *     and the Cycle page carries no settings surface at all;
 *   - the doctor report carries the institute's full name and the
 *     honesty block, and never claims clinical verification;
 *   - the twelve cycle-only themes each have artwork + a token-grounded
 *     CSS block;
 *   - the fertile reminder stays gated on its own opt-in.
 */

const SRC = join(process.cwd(), "src");
const read = (p: string) => readFileSync(join(SRC, p), "utf8");
const css = read("styles/cycle.css").replace(/\/\*[\s\S]*?\*\//g, " ");
const page = read("components/ci/CycleIntelligence.tsx");
const hero = read("components/ci/CycleHero.tsx");
/* M-318: the settings sheet left the Cycle page for the main
   Settings page (owner order) — the gathered sections now live in
   CycleSettingsSection, and the pins below follow them there. */
const sheet = read("components/ci/CycleSettingsSection.tsx");
const report = read("components/ci/DoctorSummaryPage.tsx");

function blockOf(text: string, theme: string): string {
  const sel = text.indexOf(`[data-theme="${theme}"]`);
  expect(sel, `theme block ${theme}`).toBeGreaterThan(-1);
  const open = text.indexOf("{", sel);
  let depth = 0;
  for (let i = open; i < text.length; i++) {
    if (text[i] === "{") depth++;
    else if (text[i] === "}") {
      depth--;
      if (depth === 0) return text.slice(open, i + 1);
    }
  }
  throw new Error(`unterminated block for ${theme}`);
}

describe("cycle rebuild (M-316)", () => {
  it("the hero draws the estimate band and never shows a bare single date", () => {
    expect(hero).toContain("ci-band__fill");
    expect(hero).toContain("Drawn as a stretch, not a date");
    expect(hero).toContain("most likely");
    expect(hero).toContain("ci-tag-est");
    expect(css).toContain(".ci-band__fill");
    expect(css).toMatch(/\.ci-band__fill\s*\{[^}]*repeating-linear-gradient/);
  });

  it("SyncLine is deleted and nothing sync-shaped rides the page", () => {
    expect(existsSync(join(SRC, "components/ci/SyncLine.tsx"))).toBe(false);
    expect(page).not.toContain("SyncLine");
    expect(hero.toLowerCase()).not.toContain("sync");
    expect(hero.toLowerCase()).not.toContain("account");
  });

  it("the settings section on the Settings page gathers mode, preferences and the doctor section (M-318)", () => {
    expect(sheet).toContain("CycleModeCard");
    expect(sheet).toContain("Ease this week");
    expect(sheet).toContain("Fertile-window reminder");
    /* the H-8 line rides the fertile surface in the section too */
    expect(sheet).toContain(
      "Do not use Bloom to prevent pregnancy. It is not a contraceptive.",
    );
    expect(sheet).toContain("How the next period is shown");
    expect(sheet).toContain("For your doctor");
    expect(sheet).toContain("DOCTOR_PARTS");
    /* M-318: the Cycle page itself carries NO settings surface —
       no sheet, no settings button; the section is mounted by the
       Settings page's AccountSettings instead. */
    expect(existsSync(join(SRC, "components/ci/CycleSettingsSheet.tsx"))).toBe(false);
    expect(page).not.toContain("CycleSettingsSheet");
    expect(page).not.toContain("cycle-settings-open");
    expect(page).not.toContain("Cycle settings");
    expect(read("components/profile/AccountSettings.tsx")).toContain("CycleSettingsSection");
    expect(page).toContain("CycleMonthGrid");
  });

  it("the fertile reminder fires only on its separate opt-in", () => {
    const reminders = read("hooks/useReminders.ts");
    expect(reminders).toContain("fertileReminder === true");
  });

  it("the doctor report carries the institute name and the honesty block", () => {
    expect(report).toContain("Vitalis International");
    expect(report).toContain(
      "Bloom Vitalis International Institute for Advanced Research in Nutrition, Exercise",
    );
    expect(report).toContain("Human Performance Sciences");
    expect(report).toContain("not a clinical verification, not a diagnosis");
    expect(report).toContain("no doctor or dietitian has verified the contents");
    expect(report).toContain("unaltered");
    expect(report).not.toMatch(/verified by (a|our) (doctor|dietitian)/i);
    expect(report).not.toMatch(/clinically verified/i);
  });

  it("twelve cycle-only themes, each with artwork and a grounded CSS block", () => {
    expect(CYCLE_ONLY_THEMES).toHaveLength(12);
    const ids = CYCLE_ONLY_THEMES.map((t) => t.id);
    expect(new Set(ids).size).toBe(12);
    for (const t of CYCLE_ONLY_THEMES) {
      expect(t.id.startsWith("cycle:")).toBe(true);
      expect(CYCLE_ONLY_ART[t.id], `${t.id} artwork`).toBeTruthy();
      const block = blockOf(css, t.id);
      expect(block, t.id).toContain("--ci-bg: var(--background)");
      expect(block, t.id).toContain("--ci-surface: var(--surface)");
      expect(block, t.id).toContain("--ci-text: var(--foreground)");
      expect(block, t.id).toContain("--ci-menstrual:");
      expect(block, t.id).not.toMatch(/--ci-bg:\s*#/);
    }
    /* M-329: the gallery lives in the Themes surface as its "Cycle"
       category (CycleThemesCategory, rendered by ThemesGallery) —
       the Settings page's Cycle section hosts no theme picker. */
    const gallery = readFileSync(join(SRC, "components/progression/ThemesGallery.tsx"), "utf8");
    const category = readFileSync(
      join(SRC, "components/progression/CycleThemesCategory.tsx"),
      "utf8",
    );
    expect(gallery).toContain("CycleThemesCategory");
    expect(category).toContain("CYCLE_ONLY_THEMES");
    expect(sheet).not.toContain("CYCLE_ONLY_THEMES");
  });

  it("every direction re-lights the one artwork (hero filter + tint vars)", () => {
    for (const theme of ["nocturne", "orchid", "tide", "fern", "aurora", "ember", "ink", "daybreak"]) {
      const block = blockOf(css, theme);
      expect(block, theme).toContain("--hero-filter:");
      expect(block, theme).toContain("--hero-tint:");
    }
  });

  it("the nav control's seat carries the M-320 corrections (owner catches on the M-318 captures)", () => {
    /* (1) the selected label is Bloom's ink on the pale pill — the
       demo's dark-on-pale pairing; the inherited cream washed out. */
    expect(css).toMatch(/\.ci-navcontrol button\.is-on\s*\{[^}]*color:\s*var\(--ink\)/);
    /* (2) the seat centres in the column instead of hugging the left. */
    expect(css).toMatch(/\.ci-navseat\s*\{[^}]*margin-inline:\s*auto/);
    /* (3) the scene host clips to the pill radius — the library's
       :host has overflow hidden and no radius of its own, so an
       unrounded host painted the artwork as a square-cornered
       rectangle behind the rounded glass. */
    expect(css).toMatch(/liquid-glass\.ci-navscene\s*\{[^}]*border-radius:\s*var\(--radius-pill\)/);
  });
});
