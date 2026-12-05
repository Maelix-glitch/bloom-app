/**
 * The Cycle category of the Themes surface (M-329).
 *
 * Owner directive, 2026-12-05 ~18:37 IST: "the cycle theme should be
 * on the themes popup not somewhere outside... just add a category
 * in the theme for cycle" — with the standing rule he ordered made
 * strong in the same breath: theme pickers live ONLY in the Themes
 * surface; cycle themes appear only under this "Cycle" category;
 * settings sections never host theme pickers. The rule is written
 * into the repo's AGENTS.md and pinned by themesCategory.guard.
 *
 * Until M-329 the eight directions and the twelve cycle-only themes
 * were picked inside the Settings page's Cycle section. They live
 * here now, inside the one gallery (the Settings Themes sheet and
 * the Atelier render the same gallery, so there is one door, not
 * two). The behaviour is unchanged: the same stored theme key
 * (bloom.cycle.theme.v1), the same saveThemeId write, the same
 * artwork cards — only the home moved, and the styling is re-grounded
 * on app tokens (.ctg-*) because the .ci-* tokens resolve only
 * inside a .ci root, which the Themes surface is not.
 *
 * The category renders for exactly the people the Cycle section
 * renders for: anyone whose Bloom includes the cycle (the onboarding
 * answer). Mode "off" still sees it — the themes are the page's look,
 * and this surface is a way back in, as the section was.
 */

import { Check } from "lucide-react";

import { CYCLE_ONLY_ART } from "@/components/ci/cycleArtwork";
import { useCycleTheme } from "@/hooks/usePeriodLog";
import { useCycleVisible } from "@/hooks/useCycleVisible";
import { saveThemeId } from "@/lib/cycle/periodStore";
import {
  CYCLE_ONLY_THEMES,
  CYCLE_THEMES,
  type CycleOnlyTheme,
  type CycleTheme,
} from "@/lib/cycle/themes";

export function CycleThemesCategory() {
  const { optedOut } = useCycleVisible();
  const [theme] = useCycleTheme();

  if (optedOut) return null;

  const directionChip = (t: CycleTheme) => (
    <button
      key={t.id}
      type="button"
      className="ctg-chip"
      aria-pressed={theme === t.id}
      onClick={() => saveThemeId(t.id)}
    >
      <span className="ctg-chip__dots" aria-hidden="true">
        {t.palette.slice(3).map((p) => (
          <i key={p.label} style={{ background: p.hex }} />
        ))}
      </span>
      {t.name}
    </button>
  );

  const cycleOnlyCard = (t: CycleOnlyTheme) => (
    <button
      key={t.id}
      type="button"
      className="ctg-card"
      aria-pressed={theme === t.id}
      onClick={() => saveThemeId(t.id)}
      data-testid={`cycle-theme-${t.id}`}
    >
      <img src={CYCLE_ONLY_ART[t.id]} alt="" aria-hidden="true" />
      <span className="ctg-card__meta">
        <span className="ctg-card__name">{t.name}</span>
        <span className="ctg-card__mood">{t.mood}</span>
      </span>
      {theme === t.id ? (
        <span className="ctg-card__on">
          <Check size={12} aria-hidden /> On
        </span>
      ) : null}
    </button>
  );

  return (
    <section className="ctg" aria-label="Cycle themes">
      <h3 className="ctg-title">Cycle</h3>
      <p className="ctg-note">
        Themes for the Cycle page only. The eight directions re-light its one artwork; the
        twelve below are its own, each with its own artwork.
      </p>
      <div className="ctg-row">{CYCLE_THEMES.map(directionChip)}</div>
      <div className="ctg-grid">{CYCLE_ONLY_THEMES.map(cycleOnlyCard)}</div>
    </section>
  );
}
