import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

/**
 * M-312 — Cycle page experience guards.
 *
 * The page was the app's heaviest surface: three page-sized layers with a
 * 70px blur filter animated forever behind it, a full-page blend-mode grain,
 * per-card backdrop blur in one direction, a header block the owner ordered
 * removed, and not one memoized panel, so any local state change (a notice,
 * a tapped calendar day) re-rendered every chart on the page. Its alternate
 * colour directions also painted their own hard-coded grounds over whatever
 * Bloom theme was equipped. These guards pin the fixes:
 *
 *   - the header block stays removed;
 *   - the page's decoration is its own dedicated hero artwork (M-316 —
 *     the owner's ruling REPLACED the M-312 equipped-theme art band with
 *     the dedicated Cycle hero; the ruling is recorded here per house
 *     practice so the pin's history is not lost);
 *   - no continuous full-page paint effect comes back;
 *   - every direction grounds its surfaces in the app theme tokens;
 *   - the heavy panels stay memoized.
 */

const SRC = join(process.cwd(), "src");
const read = (p: string) => readFileSync(join(SRC, p), "utf8");
const css = read("styles/cycle.css").replace(/\/\*[\s\S]*?\*\//g, " ");
const page = read("components/ci/CycleIntelligence.tsx");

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

describe("cycle page experience (M-312)", () => {
  it("the wordy header block stays removed", () => {
    expect(page).not.toContain("Your cycle, read from your record");
    expect(page).not.toContain("<header");
    expect(page).not.toContain("estimates, not medical advice");
  });

  it("the page opens on its dedicated hero artwork (M-316, replacing the M-312 art band)", () => {
    expect(page).toContain("CycleHero");
    expect(page).not.toContain("ci-artband");
    expect(css).not.toContain(".ci-artband");
    expect(css).toContain(".ci-hero");
  });

  it("no sync or account text rides the page (M-316 — the record syncs silently)", () => {
    expect(page).not.toContain("SyncLine");
    const hero = read("components/ci/CycleHero.tsx");
    expect(hero.toLowerCase()).not.toContain("sync");
    expect(hero.toLowerCase()).not.toContain("account");
  });

  it("the page ground comes from the token chain", () => {
    expect(css).toMatch(/\.ci-root\s*\{[^}]*background:\s*var\(--ci-bg\)/);
  });

  it("no continuous full-page paint effects remain", () => {
    expect(css).not.toContain(".ci-atmos");
    expect(css).not.toContain("ci-drift");
    expect(css).not.toContain("blur(70px)");
    expect(css).not.toContain("backdrop-filter");
    /* the grain is a plain layer now, never blended against the page */
    expect(css).not.toMatch(/\.ci-grain\s*\{[^}]*mix-blend-mode/);
    /* the prediction strip's sheen is a single pass, not a loop */
    expect(css).not.toMatch(/animation:\s*ci-sheen[^;]*infinite/);
  });

  it("every cycle direction grounds itself in the app theme tokens", () => {
    for (const theme of ["orchid", "tide", "fern", "daybreak", "aurora", "ember", "ink"]) {
      const block = blockOf(css, theme);
      expect(block, theme).toContain("--ci-bg: var(--background)");
      expect(block, theme).toContain("--ci-surface: var(--surface)");
      expect(block, theme).toContain("--ci-text: var(--foreground)");
      expect(block, theme).not.toMatch(/--ci-bg:\s*#/);
      expect(block, theme).not.toMatch(/--ci-surface:\s*#/);
    }
  });

  it("the heavy panels stay memoized", () => {
    const heavy: Array<[string, string]> = [
      ["CycleDial.tsx", "CycleDial"],
      ["PhaseWave.tsx", "PhaseWave"],
      ["CycleHeatmap.tsx", "CycleHeatmap"],
      ["LogPanel.tsx", "LogPanel"],
      ["HistoryTable.tsx", "HistoryTable"],
    ];
    for (const [file, name] of heavy) {
      expect(read(`components/ci/${file}`), `${file}: ${name}`).toContain(
        `export const ${name} = memo(`,
      );
    }
  });
});
