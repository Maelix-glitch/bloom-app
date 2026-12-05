/**
 * The five design directions for Cycle Intelligence. Themes are pure CSS
 * custom properties (see src/styles/cycle.css) — this file only carries the
 * metadata the style gallery needs to show and compare them.
 *
 * M-312: every direction now derives its ground/surface/line/text tokens
 * from the equipped app theme (the nocturne mapping in cycle.css); a
 * direction flavours only the phase hues, accent, geometry and shadow.
 * The Ground/Surface/Ink swatches below predate that change — they name the
 * hues a direction is associated with, not literal page colours.
 */

export interface CycleTheme {
  id: string;
  name: string;
  tagline: string;
  description: string;
  /** Swatch row: ground, surface, ink, then the four phase hues. */
  palette: { label: string; hex: string }[];
  traits: string[];
  best: string;
}

export const CYCLE_THEMES: CycleTheme[] = [
  {
    id: "nocturne",
    name: "Nocturne",
    tagline: "Ink ground, champagne and rose",
    description:
      "The default. A near-black neutral ink ground, hairline-bordered cards, a rose bleed phase and champagne ovulation. Calm, editorial, and easy on the eyes at night, which is when most people check.",
    palette: [
      { label: "Ground", hex: "#0a0b0e" },
      { label: "Surface", hex: "#111318" },
      { label: "Ink", hex: "#f2ecec" },
      { label: "Menstrual", hex: "#cf6d8f" },
      { label: "Follicular", hex: "#8fc7a2" },
      { label: "Ovulation", hex: "#e3c187" },
      { label: "Luteal", hex: "#8fc7a2" },
    ],
    traits: ["Hairline 1px cards", "14px radius", "Fraunces + Inter", "Quiet radial glow"],
    best: "The main direction, calm, legible, distinctive without being loud.",
  },
  {
    id: "orchid",
    name: "Garnet ink",
    tagline: "Warm charcoal ground, garnet and jade",
    description:
      "Warmer and more saturated than Nocturne. Warm charcoal surfaces with a faint inner highlight, rounder 20px corners, and a garnet bleed phase against jade and brass.",
    palette: [
      { label: "Ground", hex: "#131110" },
      { label: "Surface", hex: "#1d1917" },
      { label: "Ink", hex: "#f4efe9" },
      { label: "Menstrual", hex: "#d2608f" },
      { label: "Follicular", hex: "#52b69b" },
      { label: "Ovulation", hex: "#e3b55e" },
      { label: "Luteal", hex: "#3e8c90" },
    ],
    traits: ["Glassy raised panels", "20px radius", "Inner top highlight", "Deepest shadow"],
    best: "When you want the page to feel a little more luxurious and less clinical.",
  },
  {
    id: "tide",
    name: "Deep tide",
    tagline: "Neutral ink ground, crisp and technical",
    description:
      "The most instrument-like direction: neutral ink charcoal, tight 10px radii, no drop shadows, heavier rules between rows. Raspberry, aqua and saffron do the semantic work.",
    palette: [
      { label: "Ground", hex: "#0a0b0e" },
      { label: "Surface", hex: "#111318" },
      { label: "Ink", hex: "#edf1f5" },
      { label: "Menstrual", hex: "#c4557a" },
      { label: "Follicular", hex: "#3fb6c6" },
      { label: "Ovulation", hex: "#edbb5f" },
      { label: "Luteal", hex: "#2f8ca0" },
    ],
    traits: ["Flat, shadowless", "10px radius", "Stronger rules", "Cool neutral ink"],
    best: "When data density matters, the busiest cycles still read cleanly.",
  },
  {
    id: "fern",
    name: "Fern & fig",
    tagline: "Charcoal-green ground, shadow-built surfaces",
    description:
      "Drops borders almost entirely: cards are separated by depth alone, with a deep green-black ground, fig bleed phase, fern follicular and soft 18px geometry.",
    palette: [
      { label: "Ground", hex: "#0d1512" },
      { label: "Surface", hex: "#131e19" },
      { label: "Ink", hex: "#eef1e7" },
      { label: "Menstrual", hex: "#b4547c" },
      { label: "Follicular", hex: "#7fb8a6" },
      { label: "Ovulation", hex: "#dfb35c" },
      { label: "Luteal", hex: "#5f8f9d" },
    ],
    traits: ["Border-free depth", "18px radius", "Softest contrast", "Green-leaning teal"],
    best: "A gentler, more organic read, good if Nocturne feels too cool.",
  },
  {
    id: "aurora",
    name: "Aurora",
    tagline: "Deep ink, glass panels, drifting light",
    description:
      "The most atmospheric direction: three blurred orbs drift behind translucent, blurred cards. Mint follicular, hot berry menstrual, saffron ovulation on a deep ink ground.",
    palette: [
      { label: "Ground", hex: "#090b0d" },
      { label: "Surface", hex: "#111318" },
      { label: "Ink", hex: "#e8f6f4" },
      { label: "Menstrual", hex: "#e2578c" },
      { label: "Follicular", hex: "#45e0c0" },
      { label: "Ovulation", hex: "#ffd166" },
      { label: "Luteal", hex: "#2f9fbb" },
    ],
    traits: ["Glass + blur", "18px radius", "Drifting aurora", "Brightest accents"],
    best: "When you want the page to feel alive, the signature look.",
  },
  {
    id: "ember",
    name: "Ember",
    tagline: "Warm charcoal and candlelight",
    description:
      "The warmest of the dark directions: brown-black ground, amber glow, rose bleed phase and 22px geometry. Reads like a room lit by a lamp rather than a screen.",
    palette: [
      { label: "Ground", hex: "#14100e" },
      { label: "Surface", hex: "#1d1714" },
      { label: "Ink", hex: "#f6ece1" },
      { label: "Menstrual", hex: "#d05a6e" },
      { label: "Follicular", hex: "#4fae9b" },
      { label: "Ovulation", hex: "#f0a94c" },
      { label: "Luteal", hex: "#3a8c86" },
    ],
    traits: ["Warm glow", "22px radius", "Amber accents", "Heavy grain"],
    best: "Evening use, or if the cool directions feel clinical to you.",
  },
  {
    id: "ink",
    name: "Ink",
    tagline: "Near-black, bone white, nothing extra",
    description:
      "The stripped-back one: 6px corners, no shadows, no atmosphere, white as the accent. Type and data only, the closest thing to a printed page.",
    palette: [
      { label: "Ground", hex: "#0a0a0b" },
      { label: "Surface", hex: "#111113" },
      { label: "Ink", hex: "#f4f4f1" },
      { label: "Menstrual", hex: "#e35d84" },
      { label: "Follicular", hex: "#7fd1c3" },
      { label: "Ovulation", hex: "#f2c46b" },
      { label: "Luteal", hex: "#4fa3ae" },
    ],
    traits: ["No shadows", "6px radius", "White accent", "Flat black"],
    best: "When content density wins, the most legible of the eight.",
  },
  {
    id: "daybreak",
    name: "Daybreak",
    tagline: "The same page in daylight",
    description:
      "A light counterpart, included for contrast rather than as the main direction: warm paper, ink text, and the same four phase hues darkened to hold contrast. Useful for bright rooms and screenshots.",
    palette: [
      { label: "Paper", hex: "#f3efe6" },
      { label: "Surface", hex: "#fbf9f3" },
      { label: "Ink", hex: "#1b211e" },
      { label: "Menstrual", hex: "#a63e68" },
      { label: "Follicular", hex: "#1f7f74" },
      { label: "Ovulation", hex: "#a8781f" },
      { label: "Luteal", hex: "#16636f" },
    ],
    traits: ["Light scheme", "12px radius", "Paper + ink", "Muted accent wash"],
    best: "An alternate, not the brief, pick it if the app is mostly used in daylight.",
  },
];

export const DEFAULT_THEME_ID = "nocturne";

export function themeById(id: string | null | undefined): CycleTheme {
  return CYCLE_THEMES.find((t) => t.id === id) ?? CYCLE_THEMES[0]!;
}

/**
 * The cycle-only themes (M-316, owner expansion) — twelve looks that exist
 * ONLY on this page. Each carries its OWN dedicated artwork (abstract
 * light-and-water, generated for its mood — see src/assets/cycle/themes/)
 * plus a matching phase-hue set; the ground, ink and type stay on the app
 * theme's tokens exactly like the eight directions above. Ids are
 * `cycle:`-prefixed inside the same stored selection key
 * (bloom.cycle.theme.v1), so no new store or sync path exists for them.
 */
export interface CycleOnlyTheme {
  id: string;
  name: string;
  /** deep / warm / cool / bright — the mood family the gallery groups by. */
  mood: string;
  tagline: string;
  description: string;
  palette: { label: string; hex: string }[];
}

export const CYCLE_ONLY_THEMES: CycleOnlyTheme[] = [
  {
    id: "cycle:abyss",
    name: "Abyss",
    mood: "deep · calm",
    tagline: "Moonlight sinking through deep water",
    description:
      "Very deep blue-green water, near-black depths, one soft gold glint far above. The quietest of the twelve.",
    palette: [
      { label: "Menstrual", hex: "#d4698a" },
      { label: "Follicular", hex: "#45b8a4" },
      { label: "Ovulation", hex: "#ecc987" },
      { label: "Luteal", hex: "#4a90b8" },
    ],
  },
  {
    id: "cycle:ember-dusk",
    name: "Ember Dusk",
    mood: "warm",
    tagline: "Last light over dark water",
    description:
      "Amber and rust reflections on a calm surface at dusk. An evening theme, warm without going orange.",
    palette: [
      { label: "Menstrual", hex: "#d96a5a" },
      { label: "Follicular", hex: "#6fae8f" },
      { label: "Ovulation", hex: "#f2b25c" },
      { label: "Luteal", hex: "#a86a44" },
    ],
  },
  {
    id: "cycle:first-light",
    name: "First Light",
    mood: "bright",
    tagline: "Pale dawn on still water",
    description:
      "Silver-gold dawn light, airy and soft. The brightest of the calm themes, for morning checks.",
    palette: [
      { label: "Menstrual", hex: "#c96a86" },
      { label: "Follicular", hex: "#5fae8f" },
      { label: "Ovulation", hex: "#d9a83f" },
      { label: "Luteal", hex: "#5f96a8" },
    ],
  },
  {
    id: "cycle:monsoon",
    name: "Monsoon",
    mood: "cool",
    tagline: "Rain rings on dark water",
    description:
      "Overcast light, rain rings on green-grey water. Muted and quiet, the monsoon-season read.",
    palette: [
      { label: "Menstrual", hex: "#c4557a" },
      { label: "Follicular", hex: "#4fae9b" },
      { label: "Ovulation", hex: "#e3c187" },
      { label: "Luteal", hex: "#5f7f8c" },
    ],
  },
  {
    id: "cycle:rosewood",
    name: "Rosewood",
    mood: "warm · deep",
    tagline: "Lamplight on a dark canal",
    description:
      "Deep warm brown-red dusk, lamplight doubled in still water. Rich, still, a little formal.",
    palette: [
      { label: "Menstrual", hex: "#d4697e" },
      { label: "Follicular", hex: "#6fae8f" },
      { label: "Ovulation", hex: "#eab54c" },
      { label: "Luteal", hex: "#96604a" },
    ],
  },
  {
    id: "cycle:glacier",
    name: "Glacier",
    mood: "bright · cool",
    tagline: "Pale light through icy shallows",
    description:
      "Clear pale-blue light over dark stone. Crisp and clean, the most daylight of the twelve.",
    palette: [
      { label: "Menstrual", hex: "#c95f82" },
      { label: "Follicular", hex: "#3fb6a6" },
      { label: "Ovulation", hex: "#e8c46b" },
      { label: "Luteal", hex: "#4a90b8" },
    ],
  },
  {
    id: "cycle:velvet-night",
    name: "Velvet Night",
    mood: "deep",
    tagline: "Plum-dark, luxurious, still",
    description:
      "Velvet darkness with a faint plum sheen on black water. The most luxurious of the deep themes.",
    palette: [
      { label: "Menstrual", hex: "#d4698f" },
      { label: "Follicular", hex: "#5fae9b" },
      { label: "Ovulation", hex: "#e3c187" },
      { label: "Luteal", hex: "#a05f83" },
    ],
  },
  {
    id: "cycle:desert-rose",
    name: "Desert Rose",
    mood: "warm",
    tagline: "Sand tones and dusk rose",
    description:
      "Warm shallows at golden dusk, dry calm, a soft haze over the water. Gentle and unhurried.",
    palette: [
      { label: "Menstrual", hex: "#d4697a" },
      { label: "Follicular", hex: "#7fae7f" },
      { label: "Ovulation", hex: "#e8b45c" },
      { label: "Luteal", hex: "#b0765a" },
    ],
  },
  {
    id: "cycle:jade-garden",
    name: "Jade Garden",
    mood: "cool · deep",
    tagline: "Shade and green water",
    description:
      "Shaded light through leaves onto dark green water. Cool, sheltered, very calm.",
    palette: [
      { label: "Menstrual", hex: "#c95f7e" },
      { label: "Follicular", hex: "#4fae7f" },
      { label: "Ovulation", hex: "#dfc06a" },
      { label: "Luteal", hex: "#3f8c7a" },
    ],
  },
  {
    id: "cycle:stormlight",
    name: "Stormlight",
    mood: "cool · dramatic",
    tagline: "Rain-washed slate light",
    description:
      "Slate blue-grey light breaking over dark water after rain. The most dramatic of the twelve.",
    palette: [
      { label: "Menstrual", hex: "#c4557a" },
      { label: "Follicular", hex: "#4faea6" },
      { label: "Ovulation", hex: "#e3c187" },
      { label: "Luteal", hex: "#4f8296" },
    ],
  },
  {
    id: "cycle:honey-dusk",
    name: "Honey Dusk",
    mood: "warm",
    tagline: "Soft gold, late evening",
    description:
      "Honeyed light on calm water at the end of the day. Soft gold everywhere, nothing sharp.",
    palette: [
      { label: "Menstrual", hex: "#d4696a" },
      { label: "Follicular", hex: "#7fae6f" },
      { label: "Ovulation", hex: "#f0b94c" },
      { label: "Luteal", hex: "#a87f3a" },
    ],
  },
  {
    id: "cycle:pearl-mist",
    name: "Pearl Mist",
    mood: "bright",
    tagline: "Pale silver light and mist",
    description:
      "Fine mist over pale water, luminous silver light. The lightest touch of the twelve.",
    palette: [
      { label: "Menstrual", hex: "#c96a86" },
      { label: "Follicular", hex: "#5fae9b" },
      { label: "Ovulation", hex: "#d9a83f" },
      { label: "Luteal", hex: "#6f96a8" },
    ],
  },
];

export function cycleOnlyThemeById(id: string | null | undefined): CycleOnlyTheme | null {
  return CYCLE_ONLY_THEMES.find((t) => t.id === id) ?? null;
}

export function isCycleOnlyTheme(id: string | null | undefined): boolean {
  return typeof id === "string" && id.startsWith("cycle:");
}
