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
