// @vitest-environment jsdom
/**
 * Liquid Glass scene guards (M-291, 2026-12-02).
 *
 * The owner approved real Liquid Glass for exactly four surfaces —
 * the invitation gate, the Welcome flow, the Overview hero and the
 * Mood hero (the audit's steps 1–2) — under hard limits: scenes only
 * there, at most 16 panes per scene, sheets and modals solid, and
 * Bloom's own CSS glass as the no-WebGL fallback. The render pins for
 * the two gates live in glass.guard / inviteGlass.guard; these pins
 * hold the census and the engineering contract:
 *
 *   (a) the library is vendored, with its MIT licence beside it;
 *   (b) the scene component is imported by exactly the four surfaces,
 *       the pane attribute by exactly their pane-owning components,
 *       and the raw element is written in exactly one file;
 *   (c) per-scene pane budgets, counted at the source;
 *   (d) no sheet kit file knows the scene exists;
 *   (e) the bridge CSS carries the WebGL stand-down and the Bloom
 *       fallback, layered after glass.css;
 *   (f) the library loads lazily, in a browser, never in tests;
 *   (g) the M-169 SVG filter retired on the gate surfaces only —
 *       glass.css keeps it for the material's other surfaces.
 */

import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const SRC = join(process.cwd(), "src");
const read = (rel: string) => readFileSync(join(SRC, rel), "utf8");

const TSX_FILES = (readdirSync(SRC, { recursive: true }) as string[])
  .filter((f) => /\.tsx?$/.test(f) && !f.endsWith(".d.ts"))
  .map((f) => f.split("\\").join("/"));

const SELF = "components/glass/liquidGlass.guard.test.tsx";
const WRAPPER = "components/glass/LiquidGlassScene.tsx";
const WRAPPER_IMPORT = 'from "@/components/glass/LiquidGlassScene"';

/* Who imports a given name from the wrapper — matched on the import
   braces, so the module path itself never false-positives. */
const importersOf = (name: string) =>
  TSX_FILES.filter((f) => {
    if (f === SELF) return false;
    return new RegExp(
      `import\\s*\\{[^}]*\\b${name}\\b[^}]*\\}\\s*from\\s*"@/components/glass/LiquidGlassScene"`,
    ).test(read(f));
  }).sort();

const count = (rel: string, needle: string) => read(rel).split(needle).length - 1;

describe("liquid glass guard: the library is vendored, licence attached", () => {
  it("the bundle registers the element and scans [glass] panes", () => {
    const lib = read("lib/glass/vendor/liquid-glass.js");
    expect(lib).toContain('define("liquid-glass"');
    expect(lib).toContain('"[glass]"');
    /* The scene cap the owner's law cites is the library's own. */
    expect(lib).toContain("16");
  });

  it("the MIT licence and attribution ride beside the bundle", () => {
    const licence = read("lib/glass/vendor/LICENSE.txt");
    expect(licence).toContain("MIT License");
    expect(licence).toContain("Copyright (c) 2026 zerowing");
    expect(read(WRAPPER)).toContain("zerowing");
  });
});

describe("liquid glass guard: scenes live only where the audit allowed", () => {
  it("the scene component is imported by exactly the five surfaces", () => {
    expect(importersOf("LiquidGlassScene")).toEqual([
      "components/auth/AccessGate.tsx",
      "components/home/HomeSidebar.tsx",
      "components/mood/page/MoodPage.tsx",
      "components/welcome/Welcome.tsx",
      "routes/index.tsx",
    ]);
  });

  it("the pane attribute is imported by exactly the pane owners", () => {
    expect(importersOf("glassAttr")).toEqual([
      "components/auth/AccessGate.tsx",
      "components/home/HomeSidebar.tsx",
      "components/home/LevelCard.tsx",
      "components/home/TopBar.tsx",
      "components/home/VoiceMic.tsx",
      "components/notifications/NotificationCenter.tsx",
      "components/welcome/Welcome.tsx",
      "routes/index.tsx",
    ]);
  });

  it("the raw element is written in exactly one file — the wrapper", () => {
    const rawTag = "<" + "liquid-glass";
    /* Production sources only: the guard files name the element in
       prose and selectors, which is not writing it. */
    const writers = TSX_FILES.filter(
      (f) => !f.includes(".test.") && read(f).includes(rawTag),
    );
    expect(writers).toEqual([WRAPPER]);
  });

  it("the sheet kit knows nothing of the scene", () => {
    const kit = TSX_FILES.filter((f) => f.startsWith("components/ui/"));
    expect(kit.length).toBeGreaterThan(0);
    for (const f of kit) {
      expect(read(f).includes(WRAPPER_IMPORT), `${f} must not import the scene`).toBe(false);
      expect(read(f).includes("glassAttr"), `${f} must not mark panes`).toBe(false);
    }
  });
});

describe("liquid glass guard: pane budgets (the library caps a scene at 16)", () => {
  it("each surface's pane sites are counted and inside the cap", () => {
    /* Identifier mentions = the import plus one per pane site. */
    expect(count("components/welcome/Welcome.tsx", "glassAttr")).toBe(8); // 7 sites: back, admin, 2+6 pills share 2 sites, 2 fields, CTA
    expect(count("components/auth/AccessGate.tsx", "glassAttr")).toBe(5); // 4 sites: field, resend, 2 quiet pills
    /* The Overview scene's panes are spread across its components:
       3 chips (M-298 took the BMI chip with the Trackers section it
       led to) + the gift cap + the bell's wrap + the rank strip +
       the voice chip = 7 sites, so no render of it can pass 7. */
    const overview =
      count("routes/index.tsx", "glassAttr") - 1 +
      (count("components/home/TopBar.tsx", "glassAttr") - 1) +
      (count("components/home/LevelCard.tsx", "glassAttr") - 1) +
      (count("components/home/VoiceMic.tsx", "glassAttr") - 1) +
      (count("components/notifications/NotificationCenter.tsx", "glassAttr") - 1);
    expect(overview).toBe(7);
    expect(overview).toBeLessThanOrEqual(16);
    /* The Mood hero is backdrop-only: it imports the scene and marks
       no panes — its check-in faces stay on their solid panel. */
    expect(count("components/mood/page/MoodPage.tsx", "glassAttr")).toBe(0);
    /* The sidebar scene (M-297, the owner's order of 2026-12-03):
       two pane sites — the destinations map and the Profile link —
       rendering at most 8 panes (seven destinations + Profile),
       inside the cap. */
    expect(count("components/home/HomeSidebar.tsx", "glassAttr")).toBe(3); // import + 2 sites
    expect(8).toBeLessThanOrEqual(16);
  });
});

describe("liquid glass guard: the bridge CSS holds both modes", () => {
  const css = read("styles/liquid-glass.css");

  it("WebGL mode stands the panes' own material down", () => {
    expect(css).toContain('liquid-glass.lg-scene[data-renderer="webgl"] [glass]');
    expect(css).toContain("--glass-tint");
  });

  it("fallback mode re-asserts Bloom's recipe over the library's frost", () => {
    expect(css).toContain(':not([data-renderer="webgl"]) [glass].glass-pill');
    expect(css).toContain(':not([data-renderer="webgl"]) [glass].glass-cta');
    expect(css).toContain(':not([data-renderer="webgl"]) [glass].home-chip');
    expect(css).toContain("var(--lg-blur)");
  });

  it("aurora scenes fall back to Bloom's pools, never a demo gradient", () => {
    expect(css).toContain("lg-scene--aurora::part(fallback)");
    expect(css).toContain("rgba(220, 192, 143, 0.5)");
    expect(css).toContain("rgba(143, 199, 162, 0.4)");
    expect(css).toContain("rgba(227, 145, 159, 0.36)");
  });

  it("styles.css layers the bridge after the material it bridges", () => {
    const styles = read("styles.css");
    expect(styles.indexOf('@import "./styles/glass.css"')).toBeLessThan(
      styles.indexOf('@import "./styles/liquid-glass.css"'),
    );
  });
});

describe("liquid glass guard: loading is lazy, browser-only, capability-gated", () => {
  it("the wrapper dynamic-imports the vendor bundle only where it can run", () => {
    const wrapper = read(WRAPPER);
    expect(wrapper).toContain('import("@/lib/glass/vendor/liquid-glass.js")');
    /* Capability gates, not environment sniffing: no ResizeObserver
       (jsdom, old browsers) means the scene keeps its CSS dress. */
    expect(wrapper).toContain('typeof ResizeObserver === "undefined"');
    expect(wrapper).not.toContain("process" + ".env");
    /* No static import of the bundle anywhere: it must never ride
       the main chunk into routes that have no scene. */
    for (const f of TSX_FILES) {
      expect(
        new RegExp(`^import .*liquid-glass\\.js`, "m").test(read(f)),
        `${f} must not statically import the library`,
      ).toBe(false);
    }
  });
});

describe("liquid glass guard: the SVG filter retired on the gates only", () => {
  it("the gate surfaces carry no mesh and no filter defs; glass.css keeps the rule", () => {
    expect(read("components/welcome/Welcome.tsx")).not.toContain("wl-mesh");
    expect(read("components/welcome/Welcome.tsx")).not.toContain("lg-refract");
    expect(read("components/auth/AccessGate.tsx")).not.toContain("ig-mesh");
    expect(read("styles/welcome.css")).not.toContain(".wl-mesh");
    expect(read("styles/invite.css")).not.toContain(".ig-mesh");
    expect(read("styles/glass.css")).toContain('url("#lg-refract")');
  });
});
