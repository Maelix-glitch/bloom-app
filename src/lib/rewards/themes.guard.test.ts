import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { CATALOG } from "./catalog";
import { THEME_ART } from "./themeArt";
import { THEME_PALETTE_IDS, themePalette } from "./themePalettes";

/**
 * Themes guard (M-237).
 *
 * The approved line-up is the founded themes — twelve dark (M-237)
 * plus Daybreak, the one light theme (M-327). A theme only counts as
 * shipped when all three of its parts exist together:
 *
 *   1. a catalogue entry (kind "theme") in the rewards catalog, free
 *      at 0 points (owner decision, 2026-11-24, M-238: the twelve base
 *      themes are free for every user; M-237's 850 points was
 *      superseded before ship, and premium themes will be a later,
 *      separate set);
 *   2. a complete token block in src/styles.css (all seven tokens the
 *      theme system restyles);
 *   3. a complete art set in THEME_ART, with the three artwork files
 *      really on disk under src/assets/themes/<slug>/.
 *
 * The blue-violet band pin for theme surfaces lives in
 * noViolet.guard.test.ts (M-236) and runs over every block found here.
 */

const SRC = join(process.cwd(), "src");
const TOKENS = [
  "--background",
  "--surface",
  "--surface-2",
  "--surface-3",
  "--border",
  "--border-strong",
  "--accent-secondary",
];

const themes = CATALOG.components.filter((c) => c.kind === "theme");

describe("M-237 · the founded themes are complete (thirteen since M-327)", () => {
  it("the catalogue carries exactly the approved themes, free at 0 points", () => {
    expect(themes.map((t) => t.id).sort()).toEqual(
      [
        "th-brass-lamp",
        "th-cedar-shelf",
        "th-clay-court",
        "th-daybreak",
        "th-dusk-rose",
        "th-ember",
        "th-honey-hour",
        "th-ink-serenity",
        "th-midnight-tide",
        "th-moss-rest",
        "th-rain-leaf",
        "th-rosewood",
        "th-velvet-night",
      ].sort(),
    );
    for (const theme of themes) {
      expect(theme.points, theme.id).toBe(0);
      expect(theme.rarity, theme.id).toBe("premium");
    }
  });

  it("every theme has a complete token block in styles.css", () => {
    const css = readFileSync(join(SRC, "styles.css"), "utf8").replace(
      /\/\*[\s\S]*?\*\//g,
      "",
    );
    for (const theme of themes) {
      const block =
        css.match(
          new RegExp(`html\\[data-bloom-theme="${theme.id}"\\]\\s*\\{[^}]*\\}`),
        )?.[0] ?? "";
      expect(block, theme.id).not.toBe("");
      for (const token of TOKENS) {
        expect(block, `${theme.id} ${token}`).toContain(`${token}:`);
      }
    }
  });

  it("every theme has a complete art set and the files exist", () => {
    for (const theme of themes) {
      const set = THEME_ART[theme.id];
      expect(set, theme.id).toBeDefined();
      expect(set!.sidebar, theme.id).toBeTruthy();
      expect(set!.overview, theme.id).toBeTruthy();
      expect(set!.mood, theme.id).toBeTruthy();
      const slug = theme.id.replace(/^th-/, "");
      for (const slot of ["sidebar", "overview", "mood"] as const) {
        const path = join(SRC, "assets", "themes", slug, `${slot}.webp`);
        expect(existsSync(path), `${theme.id} ${slot}`).toBe(true);
      }
    }
    // No orphan art sets for themes the catalogue does not carry.
    expect(Object.keys(THEME_ART).sort()).toEqual(
      themes.map((t) => t.id).sort(),
    );
  });

  it("the gallery palette module mirrors styles.css value for value (M-238)", () => {
    const css = readFileSync(join(SRC, "styles.css"), "utf8").replace(
      /\/\*[\s\S]*?\*\//g,
      "",
    );
    expect(THEME_PALETTE_IDS.sort()).toEqual(themes.map((t) => t.id).sort());
    for (const theme of themes) {
      const block =
        css.match(
          new RegExp(`html\\[data-bloom-theme="${theme.id}"\\]\\s*\\{[^}]*\\}`),
        )?.[0] ?? "";
      const palette = themePalette(theme.id);
      expect(palette, theme.id).toHaveLength(TOKENS.length);
      for (const entry of palette) {
        expect(entry.value, `${theme.id} ${entry.token}`).not.toBe("");
        expect(block, `${theme.id} ${entry.token}`).toContain(
          `${entry.token}: ${entry.value};`,
        );
      }
    }
  });

  it("no catalogue copy reaches for a sky or blue accent that no longer exists", () => {
    for (const theme of themes) {
      const words = `${theme.intent} ${theme.detail}`.toLowerCase();
      expect(words, theme.id).not.toContain("sky accent");
      expect(words, theme.id).not.toContain("ink-blue");
      expect(words, theme.id).not.toContain("deep blue");
    }
  });
});

/* ------------------------- M-327 · Daybreak ------------------------- */

/* WCAG 2.x relative luminance over sRGB, with a small oklch bridge so
   the guard measures the block's real values, hex and oklch alike. */
function srgbLuminance(r: number, g: number, b: number): number {
  const f = (c: number) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function parseColour(value: string): [number, number, number] {
  const hex = value.match(/^#([0-9a-f]{6})$/i);
  if (hex) {
    const n = parseInt(hex[1]!, 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }
  const ok = value.match(/^oklch\(([\d.]+)\s+([\d.]+)\s+([\d.]+)\)$/);
  if (ok) {
    const L = parseFloat(ok[1]!);
    const C = parseFloat(ok[2]!);
    const H = (parseFloat(ok[3]!) * Math.PI) / 180;
    const a = C * Math.cos(H);
    const b = C * Math.sin(H);
    const l = Math.pow(L + 0.3963377774 * a + 0.2158037573 * b, 3);
    const m = Math.pow(L - 0.1055613458 * a - 0.0638541728 * b, 3);
    const s = Math.pow(L - 0.0894841775 * a - 1.291485548 * b, 3);
    const lin = [
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
    ];
    return lin.map((c) => {
      const v = Math.max(0, Math.min(1, c));
      return v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;
    }) as [number, number, number];
  }
  throw new Error(`unparseable colour in the Daybreak block: ${value}`);
}

function contrast(a: string, b: string): number {
  const la = srgbLuminance(...parseColour(a));
  const lb = srgbLuminance(...parseColour(b));
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

describe("M-327 · Daybreak is a real light theme, not a warm dark one", () => {
  const css = readFileSync(join(SRC, "styles.css"), "utf8").replace(
    /\/\*[\s\S]*?\*\//g,
    "",
  );
  const block =
    css.match(/html\[data-bloom-theme="th-daybreak"\]\s*\{[^}]*\}/)?.[0] ?? "";
  const token = (name: string): string => {
    const m = block.match(new RegExp(`${name}:\\s*([^;]+);`));
    if (!m) throw new Error(`th-daybreak block is missing ${name}`);
    return m[1]!.trim();
  };

  it("the ground is genuinely light (oklch lightness at least 0.9)", () => {
    expect(block).not.toBe("");
    const bg = token("--background").match(/^oklch\(([\d.]+)/);
    expect(Number(bg?.[1]), "--background lightness").toBeGreaterThanOrEqual(0.9);
    const surface = token("--surface").match(/^oklch\(([\d.]+)/);
    expect(Number(surface?.[1]), "--surface lightness").toBeGreaterThanOrEqual(0.9);
  });

  it("the text and accent pairings hold WCAG AA on the light ground", () => {
    const bg = token("--background");
    const surface = token("--surface");
    const surface2 = token("--surface-2");
    for (const ground of [bg, surface]) {
      expect(contrast(token("--foreground"), ground), "foreground").toBeGreaterThanOrEqual(4.5);
      expect(contrast(token("--muted-foreground"), ground), "muted").toBeGreaterThanOrEqual(4.5);
      expect(contrast(token("--accent-secondary"), ground), "accent").toBeGreaterThanOrEqual(4.5);
      expect(contrast(token("--gold"), ground), "gold").toBeGreaterThanOrEqual(4.5);
    }
    expect(contrast(token("--faint-strong"), surface2), "faint-strong").toBeGreaterThanOrEqual(4.5);
    expect(contrast(token("--success"), bg), "success").toBeGreaterThanOrEqual(4.5);
    expect(contrast(token("--danger"), bg), "danger").toBeGreaterThanOrEqual(4.5);
  });

  it("the block inverts the chrome, not just the seven surfaces", () => {
    /* A light theme that only restyled the seven surface tokens would
       leave cream text on paper. These are the tokens whose base
       values assume a dark ground; the block must carry them. */
    for (const name of [
      "--foreground",
      "--muted-foreground",
      "--faint",
      "--faint-strong",
      "--glass-bg",
      "--glass-border",
      "--gold-soft",
      "--sidebar",
    ]) {
      expect(block, name).toContain(`${name}:`);
    }
  });
});
