/**
 * The Cycle page's artwork (M-316).
 *
 * One dedicated piece for the page — moonlight descending through deep
 * water — re-graded per design direction by CSS (see cycle.css
 * `--hero-filter` / `--hero-tint`), plus the twelve cycle-only themes,
 * each with its OWN artwork generated for its mood. Every piece is
 * abstract light-and-water: no bodily imagery, no literal flowers, no
 * text. Decorative only; the state is always carried by the words and
 * the drawn band over the artwork's dark lower half.
 */

import heroArt from "@/assets/cycle/cycle-hero.webp";
import abyss from "@/assets/cycle/themes/abyss.webp";
import emberDusk from "@/assets/cycle/themes/ember-dusk.webp";
import firstLight from "@/assets/cycle/themes/first-light.webp";
import monsoon from "@/assets/cycle/themes/monsoon.webp";
import rosewood from "@/assets/cycle/themes/rosewood.webp";
import glacier from "@/assets/cycle/themes/glacier.webp";
import velvetNight from "@/assets/cycle/themes/velvet-night.webp";
import desertRose from "@/assets/cycle/themes/desert-rose.webp";
import jadeGarden from "@/assets/cycle/themes/jade-garden.webp";
import stormlight from "@/assets/cycle/themes/stormlight.webp";
import honeyDusk from "@/assets/cycle/themes/honey-dusk.webp";
import pearlMist from "@/assets/cycle/themes/pearl-mist.webp";

/** The page's own artwork, used by the eight app directions. */
export const CYCLE_HERO_ART: string = heroArt;

/** Artwork for the twelve cycle-only themes, keyed by theme id. */
export const CYCLE_ONLY_ART: Record<string, string> = {
  "cycle:abyss": abyss,
  "cycle:ember-dusk": emberDusk,
  "cycle:first-light": firstLight,
  "cycle:monsoon": monsoon,
  "cycle:rosewood": rosewood,
  "cycle:glacier": glacier,
  "cycle:velvet-night": velvetNight,
  "cycle:desert-rose": desertRose,
  "cycle:jade-garden": jadeGarden,
  "cycle:stormlight": stormlight,
  "cycle:honey-dusk": honeyDusk,
  "cycle:pearl-mist": pearlMist,
};

/** The hero artwork for a stored theme id: a cycle-only theme's own
 *  piece, or the page artwork for the eight directions. */
export function heroArtFor(themeId: string): string {
  return CYCLE_ONLY_ART[themeId] ?? CYCLE_HERO_ART;
}
