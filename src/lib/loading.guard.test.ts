import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

/**
 * Loading-state guard (M-202, Final Audit F-01).
 *
 * The audit's cold-load finding: surfaces whose data had not landed
 * showed a bare "—" or "…" where a number or name belongs (the sidebar
 * points card, the points chip, the rail profile, the Journey hero),
 * and whole Journey sections collapsed to a "Loading…" paragraph.
 * The house pattern already exists — Profile holds its shape with a
 * shaped skeleton screen, Today holds its hero line's space — so the
 * fix holds every waiting surface to it: a skeleton in the slot the
 * content will take, the real layout reserved, the loading word kept
 * for screen readers only. These pins keep the placeholder characters
 * from creeping back into the number/name slots.
 */

const read = (rel: string) => readFileSync(join(process.cwd(), "src", rel), "utf8");

describe("loading guard: waiting surfaces hold their shape (M-202, F-01)", () => {
  it("the points card and chip skeleton their number slots — no dash, no ellipsis", () => {
    for (const rel of ["components/home/RailPointsCard.tsx", "components/system/PointsChip.tsx"]) {
      const src = read(rel);
      expect(src, `${rel} must skeleton its loading slots`).toContain("Skeleton");
      expect(src, `${rel} must not dash its loading balance`).not.toMatch(/loading \? "—"/);
      expect(src, `${rel} must not ellipsis its loading values`).not.toMatch(/loading \? "…"/);
    }
  });

  it("the rail profile skeletons its name and plan lines while the session restores", () => {
    const src = read("components/home/HomeSidebar.tsx");
    expect(src).toContain("Skeleton");
    expect(src).not.toMatch(/\? "…"/);
  });

  it("the Journey hero skeletons its slots and keeps the spoken loading line", () => {
    const src = read("components/progression/JourneyHero.tsx");
    expect(src).not.toMatch(/loading \? "—"/);
    expect(src).not.toContain('"Rank —"');
    /* The screen-reader announcement survives — render.smoke pins it too. */
    expect(src).toContain("Loading your points");
  });

  it("the Journey page's sections wait as shaped skeletons, not bare Loading lines", () => {
    const src = read("components/progression/page.tsx");
    expect(src).not.toContain('<p className="pg-empty">Loading…</p>');
    expect(src).not.toContain('<p className="pg-empty">Loading your achievements…</p>');
    expect(src).toContain("PgLoading");
  });
});

describe("loading guard: one treatment per surface (M-328)", () => {
  it("the connections gate never waits on the account sync, and its skeleton carries no spinner", () => {
    const gate = read("lib/home/constellation.ts");
    expect(gate).not.toContain("periodSyncState");
    const section = read("components/home/ConnectionConstellation.tsx");
    expect(section).not.toContain("periodSyncState");
    const skeleton = section.slice(
      section.indexOf("ConnectionConstellationSkeleton"),
      section.indexOf("/* --------------------------------- view"),
    );
    expect(skeleton).not.toContain("animate-spin");
    expect(skeleton).not.toContain("Reading your record");
    /* the loading words survive for screen readers only */
    expect(skeleton).toContain('aria-label="Loading your connections"');
  });

  it("the habits skeleton is rows only — no spinner line rides above them", () => {
    const src = read("components/home/HabitsSection.tsx");
    expect(src).not.toContain("Loading your habits…");
    expect(src).not.toContain("animate-spin");
    expect(src).toContain('data-testid="home-habits-skeleton"');
  });

  it("no bare full-screen or bare-line reading states remain on the swept surfaces", () => {
    const dashboard = read("routes/dashboard.tsx");
    expect(dashboard).not.toContain("items-center justify-center bg-background");
    expect(dashboard).toContain("Skeleton");
    /* The phrase may survive in comments and screen-reader-only
       spans (the M-202 rule); what is pinned is the VISIBLE form —
       a spinner paired with the line, or the line as visible text. */
    const mood = read("components/mood/page/MoodPage.tsx");
    expect(mood).not.toContain('<span className="text-sm">Reading your record…</span>');
    expect(mood).not.toMatch(/Loader2[\s\S]{0,40}Reading your record/);
    const coach = read("components/home/CoachPanel.tsx");
    expect(coach).not.toMatch(/Loader2[\s\S]{0,40}Reading your record/);
    const panels = read("components/home/panels.tsx");
    expect(panels).not.toContain('? "Reading your record…"');
    const report = read("components/ci/DoctorSummaryPage.tsx");
    expect(report).not.toMatch(/<p className="mt-8 text-\[13px\] ci-muted">Reading your record…<\/p>/);
  });
});
