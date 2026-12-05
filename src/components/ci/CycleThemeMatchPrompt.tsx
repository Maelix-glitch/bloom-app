/**
 * CycleThemeMatchPrompt (M-318) — the premium popup that follows a
 * whole-app theme change: "Match your Cycle theme as well?"
 *
 * Mounted once at the root, beside BloomSkin. It watches the
 * rewards store's equipped theme; when the theme CHANGES (never on
 * first load, never for Bloom Default), it asks the gate in
 * lib/cycle/themeMatch — female AND cycle open, the owner's exact
 * rule — and only then opens. "Match" writes the paired cycle
 * theme through the same stored key the Cycle settings gallery
 * uses (saveThemeId); "Not now" changes nothing. One prompt per
 * change: the prompt is keyed to the change that raised it, and
 * dismissing it spends it.
 *
 * The popup is the house BloomSheet — opaque panel, real backdrop,
 * capped height — dressed with the paired theme's own artwork, so
 * what she is being offered is visible before she decides.
 */

import { useEffect, useRef, useState } from "react";

import { BloomSheet, SheetBody } from "@/components/ui/bloom-sheet";
import { Button } from "@/components/ui/button";
import { heroArtFor } from "./cycleArtwork";
import { useCycleMode } from "@/hooks/useCycleMode";
import { useCycleTheme } from "@/hooks/usePeriodLog";
import { useOnboarding } from "@/hooks/useOnboarding";
import { componentsById } from "@/lib/rewards/catalog";
import { loadRewardsStore, subscribeRewards } from "@/lib/rewards/store";
import { saveThemeId } from "@/lib/cycle/periodStore";
import { themeById, CYCLE_ONLY_THEMES } from "@/lib/cycle/themes";
import {
  cycleThemeForAppTheme,
  shouldAskCycleThemeMatch,
} from "@/lib/cycle/themeMatch";
import { tracksCycle } from "@/lib/onboarding/profileKind";

interface PendingMatch {
  appThemeId: string;
  appThemeName: string;
  cycleThemeId: string;
  cycleThemeName: string;
}

function cycleThemeName(id: string): string {
  const only = CYCLE_ONLY_THEMES.find((t) => t.id === id);
  return only ? only.name : themeById(id).name;
}

export function CycleThemeMatchPrompt() {
  const { state, hydrated } = useOnboarding();
  const mode = useCycleMode();
  const [cycleTheme] = useCycleTheme();
  const [pending, setPending] = useState<PendingMatch | null>(null);
  const lastThemeRef = useRef<string | null | undefined>(undefined);
  /* The gate facts, read at decision time from refs so the store
     subscription never re-registers for them. */
  const gateRef = useRef({ sex: state.sex, capable: false, mode, hydrated });
  gateRef.current = {
    sex: state.sex,
    capable: hydrated && tracksCycle(state),
    mode,
    hydrated,
  };
  const cycleThemeRef = useRef(cycleTheme);
  cycleThemeRef.current = cycleTheme;

  useEffect(() => {
    const check = () => {
      const themeId = loadRewardsStore().equipped.themeId ?? null;
      const prev = lastThemeRef.current;
      lastThemeRef.current = themeId;
      /* First read is the baseline — the theme she already had is
         not a change, and never raises the question. */
      if (prev === undefined || prev === themeId) return;
      const pair = cycleThemeForAppTheme(themeId);
      if (!pair) return;
      const gate = gateRef.current;
      if (!gate.hydrated) return;
      if (
        !shouldAskCycleThemeMatch({
          sex: gate.sex,
          cycleCapable: gate.capable,
          mode: gate.mode,
        })
      ) {
        return;
      }
      /* Already wearing the pair — nothing to ask. */
      if (cycleThemeRef.current === pair) return;
      setPending({
        appThemeId: themeId as string,
        appThemeName: componentsById.get(themeId as string)?.title ?? "your new theme",
        cycleThemeId: pair,
        cycleThemeName: cycleThemeName(pair),
      });
    };
    check();
    return subscribeRewards(check);
  }, []);

  if (!pending) return null;

  const match = () => {
    saveThemeId(pending.cycleThemeId);
    setPending(null);
  };

  return (
    <BloomSheet
      open
      onClose={() => setPending(null)}
      title="Match your Cycle theme?"
      size="md"
    >
      <SheetBody>
        <div data-testid="cycle-theme-match">
          <img
            src={heroArtFor(pending.cycleThemeId)}
            alt=""
            aria-hidden="true"
            className="h-36 w-full rounded-[var(--radius-card)] object-cover"
          />
          <h3 className="font-display mt-4 text-[length:var(--text-section)] leading-tight">
            Your theme is now {pending.appThemeName}
          </h3>
          <p className="mt-2 text-[length:var(--text-support)] leading-relaxed text-muted-foreground">
            Your Cycle page has its own themes. {pending.cycleThemeName} is the one
            made to sit with {pending.appThemeName}. Match your Cycle theme as well?
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Button type="button" onClick={match} data-testid="cycle-theme-match-yes">
              Match Cycle theme
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => setPending(null)}
              data-testid="cycle-theme-match-no"
            >
              Not now
            </Button>
          </div>
        </div>
      </SheetBody>
    </BloomSheet>
  );
}
