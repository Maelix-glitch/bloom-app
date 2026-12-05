/**
 * Theme-match (M-318) — when the WHOLE-APP theme changes, should
 * Bloom ask whether the Cycle theme should match, and to what?
 *
 * The owner's gating, exact (2026-12-05 ~12:04 IST): ask ONLY when
 * the user is female AND her cycle is on/open. A male user is never
 * asked; a female user whose cycle is off is never asked. "Cycle
 * on/open" is the app's own visibility answer: the cycle is part of
 * her Bloom (the onboarding capability) and the mode is not "off"
 * (a pause is still an open cycle — the page, the nav entry and the
 * settings all stay; "off" is the closed state).
 *
 * The mapping pairs each app theme with the cycle look founded on
 * the same material or light — namesakes where they exist (Velvet
 * Night, Rosewood), family matches elsewhere (monsoon rain for
 * Rain Leaf, lamplight warmth for Brass Lamp). Targets are cycle
 * theme ids in the one stored selection key (bloom.cycle.theme.v1):
 * the eight directions by their plain ids, the twelve cycle-only
 * themes by their `cycle:` ids.
 */

import type { CycleMode } from "./periodStore";
import type { SexAnswer } from "@/lib/onboarding/profileKind";

export const APP_TO_CYCLE_THEME: Readonly<Record<string, string>> = {
  "th-velvet-night": "cycle:velvet-night",
  "th-honey-hour": "cycle:honey-dusk",
  "th-moss-rest": "cycle:jade-garden",
  "th-dusk-rose": "cycle:desert-rose",
  "th-midnight-tide": "tide",
  "th-daybreak": "cycle:first-light",
  "th-ink-serenity": "ink",
  "th-clay-court": "cycle:rosewood",
  "th-brass-lamp": "ember",
  "th-rain-leaf": "cycle:monsoon",
  "th-cedar-shelf": "fern",
  "th-rosewood": "cycle:rosewood",
  "th-ember": "cycle:ember-dusk",
};

/** The cycle theme a whole-app theme pairs with, or null when the
 *  app theme has no pair (an unknown id, or Bloom Default). */
export function cycleThemeForAppTheme(appThemeId: string | null | undefined): string | null {
  if (!appThemeId) return null;
  return APP_TO_CYCLE_THEME[appThemeId] ?? null;
}

export interface ThemeMatchGate {
  /** The sex answer from setup — the record, never an inference. */
  sex: SexAnswer;
  /** The cycle is part of this person's Bloom (onboarding capability). */
  cycleCapable: boolean;
  /** The cycle mode as it applies today. */
  mode: CycleMode;
}

/**
 * The one question, answered exactly as the owner specified:
 * female AND cycle on/open → ask. Male → never. Female with the
 * cycle off (or not part of her Bloom at all) → never. An unrecorded
 * or unspecified sex answer is not "female" → never.
 */
export function shouldAskCycleThemeMatch(gate: ThemeMatchGate): boolean {
  return gate.sex === "female" && gate.cycleCapable && gate.mode !== "off";
}
