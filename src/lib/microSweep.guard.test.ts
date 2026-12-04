import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

/**
 * Micro-sweep guards (M-313, 2026-12-04) — the literal classes the
 * 2026-12-04 micro-imperfection sweep cleaned, pinned so they cannot
 * regrow quietly:
 *
 *   1. Radius ladder: the stylesheets below write every border-radius
 *      as a token (control 10 / base 16 / card 24 / pill). The only
 *      literals allowed are the recorded sub-control geometry: the
 *      Coach recording EQ bar's 2px end-rounding (a 3px-wide bar) and
 *      Progression's two 4px small-geometry rules (a 20px theme swatch
 *      and a ticket-clipped card) — the ladder's documented no-rung
 *      zone (M-295 precedent).
 *   2. Type literals: the TSX files below write text sizes in the
 *      token form text-[length:var(--text-*)] and tracking in
 *      tracking-[var(--tracking-*)] — never literal text-[Npx] or
 *      tracking-[0.Nem] (the repo's migrated-TSX rule).
 *   3. Dialog call sites: no call site re-raises the kit's 88dvh cap
 *      (the sheet guard pins the primitives; these pins hold the
 *      call sites that override them).
 *   4. MoodPage panels pad on the spacing scale's token steps.
 */

const SRC = join(process.cwd(), "src");
const read = (rel: string) => readFileSync(join(SRC, rel), "utf8");
const stripComments = (text: string) => text.replace(/\/\*[\s\S]*?\*\//g, " ");

const radiusLiterals = (rel: string) =>
  [...stripComments(read(rel)).matchAll(/border-radius:\s*([0-9.]+px)/g)].map((m) => m[1]!);

describe("micro-sweep guard: the radius ladder holds (M-313)", () => {
  it("coach.css writes radii as tokens (the 2px EQ bar is the recorded exception)", () => {
    expect(radiusLiterals("styles/coach.css")).toEqual(["2px"]);
  });

  it("progression.css writes radii as tokens (the two 4px small-geometry rules are the recorded exceptions)", () => {
    expect(radiusLiterals("styles/progression.css")).toEqual(["4px", "4px"]);
  });

  it("health-tools.css writes radii as tokens", () => {
    expect(radiusLiterals("styles/health-tools.css")).toEqual([]);
  });
});

describe("micro-sweep guard: no literal type sizes in the swept TSX (M-313)", () => {
  const FILES = [
    "components/stories/MediaTrays.tsx",
    "components/stories/StorySettings.tsx",
    "components/stories/TemplateBrowser.tsx",
    "components/stories/InteractiveTray.tsx",
    "components/stories/StoryCreator.tsx",
    "components/stories/StoryEditor.tsx",
    "components/stories/StoryArchive.tsx",
    "components/highlights/HighlightComposer.tsx",
    "components/highlights/HighlightRail.tsx",
    "components/report/WeeklyReportPage.tsx",
  ];
  for (const rel of FILES) {
    it(`${rel} carries no text-[Npx] or tracking-[0.Nem] literal`, () => {
      const text = read(rel);
      expect(text).not.toMatch(/text-\[\d+(?:\.\d+)?px\]/);
      expect(text).not.toMatch(/tracking-\[0\.\d+em\]/);
    });
  }
});

describe("micro-sweep guard: dialog call sites hold the 88dvh cap (M-313)", () => {
  const FILES = [
    "components/profile/AccountSettings.tsx",
    "routes/profile.tsx",
    "components/highlights/HighlightComposer.tsx",
  ];
  for (const rel of FILES) {
    it(`${rel} does not re-raise the dialog cap`, () => {
      const text = read(rel);
      expect(text).not.toContain("max-h-[92dvh]");
      expect(text).not.toContain("90dvh");
    });
  }
});

describe("micro-sweep guard: MoodPage panels pad on token steps (M-313)", () => {
  it("no off-scale panel padding steps remain", () => {
    const text = read("components/mood/page/MoodPage.tsx");
    expect(text).not.toContain("sm:p-9");
    expect(text).not.toContain("lg:p-11");
    expect(text).not.toContain("sm:p-8");
  });
});
