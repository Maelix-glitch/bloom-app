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
 *   (e) the bridge CSS carries the WebGL stand-down and NO pane
 *       dress at all — since M-309 round 4 the library's own frost
 *       is the fallback and no Bloom rule sets a --glass-* variable
 *       on a pane — layered after glass.css;
 *   (f) the library loads lazily, in a browser, never in tests;
 *   (g) the M-169 SVG filter retired on the gate surfaces only —
 *       glass.css keeps it for the material's other surfaces.
 */

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it, vi } from "vitest";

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
  it("the scene component is imported by exactly the six surfaces", () => {
    /* M-301 (owner correction 2026-12-04): the sidebar's scene
       (M-297) was retired — the rail solid chrome, its selected tab
       ONE CSS-glass indicator. The owner's ruling later that day
       (~22:26 IST, the M-309 fix pass) restores the rail's glass as
       a real pane: HomeSidebar re-enters this census with ONE
       pill-sized aurora scene whose only pane is the indicator —
       the scene element itself slides, so no pane re-lays on a
       switch (pinned in the M-301 block below). Round 4 (~23:40
       IST) added OverviewQuickNav as a sixth importer (Today's
       quick-nav buttons as real panes of their own scene); the
       FINAL TRIM (owner tap 2026-12-05 ~00:05 IST: "Remove the
       quick-nav before merging") removes the quick-nav completely
       — it duplicated the sidebar, floated in the content's way,
       and the Vitalis orb is the only floating control — so the
       census is five again and the component file is gone.
       M-318 (owner order 2026-12-05 ~12:00 IST) makes it six once
       more, by his direct instruction: the Cycle page's section
       navigation becomes the zerowing glass CONTROL, replicated
       exactly — a control-layer scene (the library's own demo
       pattern) whose backdrop is the page's own artwork. It is a
       navigation control, not content glass: no stacked card or
       panel joins it, and the census below counts its two panes. */
    expect(importersOf("LiquidGlassScene")).toEqual([
      "components/auth/AccessGate.tsx",
      "components/ci/CyclePanels.tsx",
      "components/home/HomeSidebar.tsx",
      "components/mood/page/MoodPage.tsx",
      "components/welcome/Welcome.tsx",
      "routes/index.tsx",
    ]);
  });

  it("the pane attribute is imported by exactly the pane owners", () => {
    /* M-309 retired TopBar and NotificationCenter from this census
       (the toolbar's bell and gift became CSS discs); the owner's
       ruling of 2026-12-04 ~22:26 IST restores them — the panes
       were the build he loved — and HomeSidebar joins with the
       indicator pane. All three are back, rendering the library's
       stock glass (round 4: no tuning anywhere — see the budgets
       below). Round 3 (~23:30 IST) adds routes/index.tsx itself:
       the hero's chip row (mood, metrics, weekly report) is
       restored as panes of the Overview scene, under the browsing
       line — VoiceMic's chip was already a pane owner in its own
       right. Round 4 added OverviewQuickNav (its four buttons
       panes of the quick-nav's own scene); the FINAL TRIM (owner
       tap 2026-12-05 ~00:05 IST) removes the quick-nav completely,
       and it leaves this census with it. */
    expect(importersOf("glassAttr")).toEqual([
      "components/auth/AccessGate.tsx",
      "components/ci/CyclePanels.tsx",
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
    /* The Overview scene's panes: M-291 counted 3 (the gift cap +
       the bell's wrap + the rank strip). M-309 retired the two
       toolbar panes to CSS discs; the owner's ruling of 2026-12-04
       ~22:26 IST restores them and adds a profile disc completing
       the top-right cluster he named (bell, gift, profile) — the
       scene carried 4 panes: bell wrap + gift + profile + rank
       strip. Round 3 (~23:30 IST) restores the hero's own button
       row under the browsing line — the M-291 chip cluster M-299
       had taken out: mood, metrics and weekly-report chips marked
       in routes/index.tsx, plus the voice chip marked inside
       VoiceMic. The BMI chip is NOT restored (M-298 removed its
       target section). The scene now carries 8 panes; the Today's
       focus card below the scene is a solid panel and marks none. */
    const overview =
      count("components/home/TopBar.tsx", "glassAttr") -
      1 +
      (count("components/home/LevelCard.tsx", "glassAttr") - 1) +
      (count("components/notifications/NotificationCenter.tsx", "glassAttr") - 1) +
      (count("routes/index.tsx", "glassAttr") - 1) +
      (count("components/home/VoiceMic.tsx", "glassAttr") - 1);
    expect(overview).toBe(8);
    expect(overview).toBeLessThanOrEqual(16);
    expect(count("routes/index.tsx", "glassAttr")).toBe(4); // import + mood, metrics, weekly report
    expect(count("components/home/VoiceMic.tsx", "glassAttr")).toBe(2); // import + the chip
    expect(count("components/home/TopBar.tsx", "glassAttr")).toBe(3);
    expect(count("components/notifications/NotificationCenter.tsx", "glassAttr")).toBe(2);
    expect(count("components/notifications/NotificationCenter.tsx", "glassPane")).toBeGreaterThanOrEqual(1);
    /* The Mood hero is backdrop-only: it imports the scene and marks
       no panes — its check-in faces stay on their solid panel. */
    expect(count("components/mood/page/MoodPage.tsx", "glassAttr")).toBe(0);
    /* The sidebar marks exactly one pane (restoration, same ruling):
       the selected-tab indicator inside its own pill-sized scene —
       the import plus the one spread. */
    expect(count("components/home/HomeSidebar.tsx", "glassAttr")).toBe(2);
    /* The quick-nav's own scene (round 4: four buttons, one spread
       site) stood here until the FINAL TRIM (owner tap 2026-12-05
       ~00:05 IST) removed the quick-nav completely — its scene and
       its 4 panes are gone with the component; the removal itself
       is pinned in the M-309 block below. */
    /* M-318: the Cycle nav control's scene carries exactly two
       panes — the control container and its sliding indicator —
       the demo's own two. Import + two spreads = 3 mentions. */
    expect(count("components/ci/CyclePanels.tsx", "glassAttr")).toBe(3);
  });
});

describe("liquid glass guard: the sidebar's glass is one sliding pane in its own scene (M-301, restored in the M-309 fix pass)", () => {
  const sidebar = read("components/home/HomeSidebar.tsx");
  const styles = read("styles.css");
  const bridge = read("styles/liquid-glass.css");

  it("the rail renders exactly one indicator, and no scene dressing remains", () => {
    expect(count("components/home/HomeSidebar.tsx", 'data-testid="app-nav-indicator"')).toBe(1);
    expect(sidebar).not.toContain("sb-pane");
    expect(sidebar).not.toContain("sb-scene");
    expect(bridge).not.toContain("sb-scene");
    expect(bridge).not.toContain("sb-pane");
    /* Restoration (owner ruling 2026-12-04 ~22:26 IST): the one
       indicator is a REAL pane again — a pill-sized aurora scene
       whose element carries the slide, so the pane inside never
       re-lays on a switch (the M-297 flaw, answered). */
    expect(sidebar).toContain('backdrop="aurora"');
    expect(sidebar).toContain("app-nav-indicator-scene");
    expect(sidebar).toContain("{...glassAttr}");
    expect(bridge).toContain("liquid-glass.app-nav-indicator-scene");
  });

  it("the indicator is measured from the one link carrying aria-current", () => {
    /* One element, positioned from the selected link alone — it can
       only ever sit under the active destination. M-309: the query
       is scoped to the destination links (data-nav-dest) — TanStack
       stamps aria-current on the brand link too, and the unscoped
       query measured the brand row, parking the indicator over the
       logo as an empty pill. */
    expect(sidebar).toContain(
      "querySelector<HTMLElement>('[data-nav-dest][aria-current=\"page\"]')",
    );
    expect(sidebar).toContain("translateY(");
  });

  it("the indicator wears the CSS recipe and transfers on the house page motion", () => {
    /* The CSS recipe is the pane's PRE-UPGRADE dress: it paints
       only until the library's chunk lands. In WebGL mode the
       bridge stands it down; in CSS mode the vendor's own frost
       outranks it (round 4) — the library's render is the only
       material in both modes. The dress and its motion pins stand
       as written for M-301/M-309. */
    const block = styles.slice(styles.indexOf(".app-nav-indicator {"));
    const rule = block.slice(0, block.indexOf("}"));
    expect(rule).toContain("background-color: var(--lg-fallback)");
    expect(rule).toContain("background-color: var(--lg-tint)");
    expect(rule).toContain("backdrop-filter: var(--lg-blur)");
    /* M-309: the full rim, not the capsule-soft one — at pill scale
       over the rail's flat ground the soft rim read as a plain dark
       fill. Same recipe, the recipe's own full rim value. */
    expect(rule).toContain("box-shadow: var(--lg-rim)");
    expect(rule).toContain("transform var(--motion-page) var(--ease-out-expo)");
    /* It starts disarmed (no transition on first mount) and jumps
       instantly under reduced motion. */
    expect(styles).toContain('.app-nav-indicator[data-armed="false"]');
    const fromIndicator = styles.slice(styles.indexOf(".app-nav-indicator {"));
    const rmIndex = fromIndicator.indexOf("@media (prefers-reduced-motion: reduce)");
    expect(rmIndex).toBeGreaterThan(-1);
    const rmBlock = fromIndicator.slice(rmIndex, rmIndex + 200);
    expect(rmBlock).toContain(".app-nav-indicator");
    expect(rmBlock).toContain("transition: none");
  });

  it("the rail's own ground stays solid", () => {
    const rail = styles.slice(styles.lastIndexOf(".app-sidebar {"));
    expect(rail.slice(0, rail.indexOf("}"))).toContain("background: var(--sidebar)");
  });
});

describe("liquid glass guard: the bridge CSS holds both modes", () => {
  const css = read("styles/liquid-glass.css");

  it("WebGL mode stands the panes' own material down", () => {
    expect(css).toContain('liquid-glass.lg-scene[data-renderer="webgl"] [glass]');
  });

  it("no Bloom rule sets a --glass-* variable on a pane — the library renders stock (M-309 round 4)", () => {
    /* Rounds 2–3 tuned the panes (cream 0.16/0.38/1.5, then one
       neutral set 0.14/0.18/1.3 on the hero panes, the indicator
       pane, and an ink tint on chosen panes in WebGL mode). The
       owner rejected every tuned render against the library's own
       site and ruled (~23:40 IST): "use it directly — don't change
       anything." So the bridge — and every other Bloom sheet —
       declares NO --glass-* glass parameter at all: each variable
       the vendor bundle reads stays unset, and the bundle renders
       its shipped defaults (tint none, frost 0, depth 1, ior 1.38,
       chroma 0.008, press 1.045). Prose may still NAME the
       variables; a declaration (name followed by a colon) may not
       exist. The vendor bundle's own reads are its business. One
       name is deliberately absent from the list: --glass-shadow.
       Bloom's styles.css has carried a --glass-shadow TOKEN (a
       box-shadow string for the app's own cards) since long before
       the library; the bundle reads that name numerically and its
       parser falls back to its default (1) on a non-numeric value,
       so the token is a proven no-op for panes — renaming the app's
       token is a different slice. */
    const sheets = [
      "styles/liquid-glass.css",
      "styles.css",
      "styles/glass.css",
      "styles/shell.css",
      "styles/responsive.css",
    ];
    for (const rel of sheets) {
      const text = read(rel);
      expect(
        /--glass-(tint|frost|depth|dome|ior|chroma|pull|lens|glow|press)\s*:/.test(text),
        `${rel} must not declare a --glass-* glass parameter`,
      ).toBe(false);
    }
  });

  it("fallback mode is the library's own frost — the bridge dresses no pane", () => {
    /* Until round 4 the bridge re-asserted Bloom's Night Glass
       recipe over the library's CSS-mode frost (selectors naming
       [glass].glass-pill / .glass-cta / .home-chip and friends).
       All of it is retired: the vendor bundle's own fallback rule
       is the only dress a pane wears in CSS mode. */
    expect(css).not.toContain(':not([data-renderer="webgl"]) [glass]');
    expect(css).not.toContain("[glass].glass-pill");
    expect(css).not.toContain("[glass].home-chip");
    const lib = read("lib/glass/vendor/liquid-glass.js");
    expect(lib).toContain("liquid-glass:not([data-renderer='webgl']) [glass]");
    expect(lib).toContain("backdrop-filter: blur(14px) saturate(1.7)");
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

describe("liquid glass guard: M-309 — one glass, synced selection (quick-nav removed in the final trim)", () => {
  const sidebar = read("components/home/HomeSidebar.tsx");
  const styles = read("styles.css");
  const shell = read("styles/shell.css");
  const glass = read("styles/glass.css");
  const responsive = read("styles/responsive.css");
  const bridge = read("styles/liquid-glass.css");
  const today = read("routes/index.tsx");

  it("the destination links carry the measurement hook — brand never does", () => {
    /* Two attribute sites (the attribute alone on its line): the
       mapped primary links and the Profile link. The brand link
       must never carry it (that was the stray pill: the indicator
       parked over the logo). */
    const attrLines = sidebar
      .split("\n")
      .filter((l) => l.trim() === "data-nav-dest").length;
    expect(attrLines).toBe(2);
    const brand = sidebar.slice(sidebar.indexOf('aria-label="Bloom - Today"') - 200);
    expect(brand.slice(0, 200)).not.toContain("data-nav-dest");
  });

  it("no flat duplicate selection survives: every .app-nav-link-active block is fill-less", () => {
    const blocks = styles.split(".app-nav-link-active {").slice(1);
    expect(blocks.length).toBeGreaterThanOrEqual(2);
    for (const b of blocks) {
      const rule = b.slice(0, b.indexOf("}"));
      /* Comments may name the retired tokens; declarations may not
         paint with them. */
      const declarations = rule
        .split("\n")
        .filter((l) => !l.trim().startsWith("/*") && !l.trim().startsWith("*"))
        .join("\n");
      expect(declarations).toContain("background: transparent");
      expect(declarations).not.toContain("background-color: var(--lg-tint)");
    }
  });

  it("the header disc wears the one recipe (shell.css)", () => {
    const block = shell.slice(shell.indexOf(".bloom-icon-btn {"));
    const rule = block.slice(0, block.indexOf("}"));
    expect(rule).toContain("background-color: var(--lg-fallback)");
    expect(rule).toContain("background-color: var(--lg-tint)");
    expect(rule).toContain("background-image: var(--lg-lens)");
    expect(rule).toContain("border: 1px solid var(--lg-border)");
    expect(rule).toContain("backdrop-filter: var(--lg-blur)");
    /* M-309 fix pass: the FULL rim, not the capsule-soft one — at
       40px over dark grounds the soft rim's dimmer top line
       measured darker than the page behind it and the discs
       composited near-black. Same step the indicator took. */
    expect(rule).toContain("box-shadow:");
    expect(rule).toContain("var(--lg-rim),");
  });

  it("no hover effects on glass — the sidebar's link lens is the one CSS hover", () => {
    expect(shell).not.toContain(".bloom-icon-btn:hover");
    expect(shell).not.toContain(".bloom-bell:hover");
    expect(glass).not.toContain(".glass-pill:hover");
    expect(glass).not.toContain(".glass-cap:hover");
    expect(glass).not.toContain(".glass-cta:hover");
    /* The sidebar links' pointer lens survives: the links are not
       panes (the indicator is), and the owner's hover law names the
       sidebar as a hover-glass surface — its lens is a light layer
       keyed to the --mx/--my pointer properties. It is now the ONLY
       hover-glass surface: the quick-nav, whose library hover was
       the other sanctioned one, was removed completely in the
       final trim (owner tap 2026-12-05 ~00:05 IST) — no .ov-qn
       selector survives in any sheet. */
    const navHover = styles.slice(styles.indexOf(".app-sidebar .app-nav-link:hover"));
    expect(navHover.slice(0, navHover.indexOf("}"))).toContain("var(--mx");
    expect(styles).not.toContain(".ov-qn");
    expect(bridge).not.toContain("ov-qn");
  });

  it("the mobile nav is plain solid — no glass dress where a pane cannot live (round 4)", () => {
    /* Rounds 1–3 dressed the tab bar in the product recipe (and
       before that, M-249's white glass). Round 4: the bar floats
       over live page content on every route — it cannot be a pane
       of a scene — so it wears NO glass at all: a solid surface
       panel, and its active destination a plain ink pill. Fake
       glass is the one thing the ruling forbids here. */
    const bar = responsive.slice(responsive.indexOf("nav.app-mobile-nav {"));
    const barRule = bar.slice(0, bar.indexOf("}"));
    expect(barRule).toContain("background-color: var(--surface)");
    expect(barRule).not.toContain("--lg-");
    expect(barRule).not.toContain("backdrop-filter");
    const active = responsive.slice(responsive.indexOf('.app-mobile-nav > a[aria-current="page"] {'));
    const activeRule = active.slice(0, active.indexOf("}"));
    expect(activeRule).toContain("background-color: var(--background)");
    expect(activeRule).toContain("color: var(--gold)");
    expect(activeRule).not.toContain("--lg-");
  });

  it("the rail keeps its solid ground — and no lens layer (M-309 fix pass)", () => {
    /* M-309 first laid the recipe's lens layer over the solid
       ground; the owner's after-capture showed the rail reading
       WHITISH — a diagonal specular sweep stretched over a
       full-height rail is a pale wash, and it ate the selected
       pill's contrast. The fix pass removes it outright: the rail
       is flat solid again, and its only glass is the indicator
       pane in its own scene. */
    const rail = styles.slice(styles.lastIndexOf(".app-sidebar {"));
    const rule = rail.slice(0, rail.indexOf("}"));
    expect(rule).toContain("background: var(--sidebar)");
    expect(rule).not.toContain("background-image");
  });

  it("no pane carries any tuning — the library renders stock (round 4, replacing the round-3 one-tuning pin)", () => {
    /* Round 3 pinned ONE neutral tuning repeated on every pane
       (white 0.14 / frost 0.18 / depth 1.3). The owner still found
       the glass missing beside the library's own site and ruled
       (~23:40 IST): use the library directly, change nothing. So
       the tuning is not unified — it is GONE: neither bridge rule
       states a --glass-* value (the full declaration sweep lives
       in the bridge-modes block above), and the cream of round 2
       stays gone. (Rounds 1–4 also pinned the quick-nav buttons'
       dress here; the final trim removed the quick-nav entirely —
       the removal pin below holds that.) */
    expect(bridge).not.toContain("255, 241, 205");
    expect(bridge).not.toContain("liquid-glass.ov-scene [glass] {");
  });

  it("the hero's inner air rides on a real class, twin to the ::part rule", () => {
    expect(bridge).toContain(".ov-scene-inner");
    expect(today).toContain('className="ov-scene-inner"');
  });

  it("the quick-nav is REMOVED — component, scene, styles and mount all gone (final trim)", () => {
    /* M-309 rounds 1–4 built Today's quick-nav (four jump buttons
       to the page's own anchors — CSS discs, then real panes of
       their own aurora scene). The owner, reviewing the round-4
       capture, ruled it had no logic there (tap 2026-12-05 ~00:05
       IST: "Remove the quick-nav before merging"): it duplicates
       the sidebar, it floats in the content's way, and Bloom's
       rule is the Vitalis orb is the only floating control. So the
       removal is total and pinned: the component file does not
       exist, no source imports or mounts it, the anchor ids it
       jumped to are gone from Today, and no .ov-qn style survives
       in any sheet. The rest of M-309 stands untouched. */
    expect(existsSync(join(SRC, "components/home/OverviewQuickNav.tsx"))).toBe(false);
    const importers = TSX_FILES.filter(
      (f) => f !== SELF && read(f).includes("OverviewQuickNav"),
    );
    expect(importers).toEqual([]);
    expect(today).not.toContain("OverviewQuickNav");
    for (const id of ["today-focus", "today-habits", "today-journey", "today-nutrition"]) {
      expect(today).not.toContain(`id="${id}"`);
    }
    expect(styles).not.toContain(".ov-qn");
    expect(bridge).not.toContain("ov-qn");
    expect(shell).not.toContain("ov-qn");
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

describe("liquid glass guard: M-314 — a mounted-forever scene freezes when idle", () => {
  /* Owner report 2026-12-05 ~00:51 IST, minutes after deploying
     main 186daaf9: "the side bar is veryy laggy like hella laggy".
     Measured on the served build before fixing: the library's
     frame loop never idles for an aurora backdrop — the aurora is
     time-animated, so the scene is dirtied every frame and each
     frame costs a scene draw plus a glass composite (~3 GL draw
     calls per frame per scene over idle windows on a plain route).
     The sidebar's indicator is an aurora scene mounted on every
     route: the app paid that forever, everywhere. The fix is
     wrapper-level ONLY (the owner's M-309 round-4 law: use the
     library directly, change nothing): the wrapper drives the
     library's OWN static-mode switch — the `reduce-motion`
     attribute the bundle reads fresh every frame — parking the
     scene on its last drawn frame while idle and waking it for
     the slide, for interaction, for resizes. The vendored bundle
     is not edited, no --glass-* value appears, and the glass
     renders stock whenever it renders. The Overview hero was
     audited and deliberately NOT frozen: a still-image backdrop
     already draws ~nothing at rest (10 draws over a 30 s idle
     window — settle noise), and freezing would snap its panes'
     live springs for no gain. */
  it("the mechanism the freeze relies on is the library's own, in the stock bundle", () => {
    const lib = read("lib/glass/vendor/liquid-glass.js");
    expect(lib).toContain('hasAttribute("reduce-motion")');
    expect(lib).toContain("animatedScene");
  });

  it("the wrapper owns the freeze: opt-in prop, the attribute driven from one place", () => {
    const wrapper = read(WRAPPER);
    expect(wrapper).toContain("freezeWhenIdle");
    expect(wrapper).toContain('setAttribute("reduce-motion", "")');
    expect(wrapper).toContain('removeAttribute("reduce-motion")');
    expect(wrapper).toContain("FREEZE_AFTER_MS");
    /* No other Bloom source drives the library's switch. */
    const drivers = TSX_FILES.filter(
      (f) =>
        f !== WRAPPER &&
        f !== SELF &&
        (read(f).includes('setAttribute("reduce-motion"') ||
          read(f).includes('removeAttribute("reduce-motion"')),
    );
    expect(drivers).toEqual([]);
  });

  it("the sidebar's indicator scene — and only it — opts into the freeze", () => {
    const sidebar = read("components/home/HomeSidebar.tsx");
    expect(sidebar).toMatch(/freezeWhenIdle[\s\S]{0,300}app-nav-indicator-scene/);
    expect(sidebar).toContain("wakeSignal");
    const optIns = TSX_FILES.filter(
      (f) => f !== SELF && f !== WRAPPER && read(f).includes("freezeWhenIdle"),
    );
    expect(optIns).toEqual(["components/home/HomeSidebar.tsx"]);
  });

  it("behaviour: an opted-in scene freezes after the settle window and wakes on the pointer", async () => {
    const { render, fireEvent, act, cleanup } = await import("@testing-library/react");
    const { createElement } = await import("react");
    const { LiquidGlassScene } = await import("./LiquidGlassScene");
    vi.useFakeTimers();
    try {
      const view = render(
        createElement(
          LiquidGlassScene,
          { backdrop: "aurora", freezeWhenIdle: true, wakeSignal: "a" },
          createElement("span", { glass: "" }),
        ),
      );
      const el = view.container.querySelector("liquid-glass");
      expect(el).not.toBeNull();
      /* Awake on arrival — the first frames render live. */
      expect(el?.hasAttribute("reduce-motion")).toBe(false);
      act(() => {
        vi.advanceTimersByTime(950);
      });
      expect(el?.hasAttribute("reduce-motion")).toBe(true);
      /* The pointer wakes it; the window runs again from there. */
      fireEvent.pointerEnter(el as Element);
      expect(el?.hasAttribute("reduce-motion")).toBe(false);
      act(() => {
        vi.advanceTimersByTime(950);
      });
      expect(el?.hasAttribute("reduce-motion")).toBe(true);
      /* A wakeSignal change wakes it too (the sidebar's seat). */
      view.rerender(
        createElement(
          LiquidGlassScene,
          { backdrop: "aurora", freezeWhenIdle: true, wakeSignal: "b" },
          createElement("span", { glass: "" }),
        ),
      );
      expect(el?.hasAttribute("reduce-motion")).toBe(false);
      /* A scene that never opted in never freezes. */
      const plain = render(
        createElement(
          LiquidGlassScene,
          { backdrop: "aurora" },
          createElement("span", { glass: "" }),
        ),
      );
      const plainEl = plain.container.querySelector("liquid-glass");
      act(() => {
        vi.advanceTimersByTime(5000);
      });
      expect(plainEl?.hasAttribute("reduce-motion")).toBe(false);
    } finally {
      cleanup();
      vi.useRealTimers();
    }
  });
});

describe("liquid glass guard: M-318 — the sidebar indicator wakes on signal only", () => {
  /* Owner report 2026-12-05 ~11:50 IST, after M-314 deployed: the
     sidebar was still laggy on his device. The M-314 wake set
     included pointerenter/pointermove — a desktop pointer resting
     near the rail kept the indicator's WebGL scene awake and
     rendering under his cursor. The fix narrows the indicator
     scene's wake set to mount + wakeSignal changes (the selection's
     seat = the slide itself). The DEFAULT freeze behaviour above
     is untouched — other scenes keep the interaction wake set;
     only a scene that opts into signalOnlyWake loses it. */
  it("the wrapper carries the opt-in and the sidebar — only it — takes it", () => {
    const wrapper = read(WRAPPER);
    expect(wrapper).toContain("signalOnlyWake");
    const sidebar = read("components/home/HomeSidebar.tsx");
    expect(sidebar).toContain("signalOnlyWake");
    const optIns = TSX_FILES.filter(
      (f) => f !== SELF && f !== WRAPPER && read(f).includes("signalOnlyWake"),
    );
    expect(optIns).toEqual(["components/home/HomeSidebar.tsx"]);
  });

  it("the cycle nav control carries the demo's own two --glass-* values, and no others (M-318)", () => {
    /* The M-309 law stands everywhere else: no Bloom-invented
       tuning. The zerowing CONTROL the owner ordered replicated
       EXACTLY ("exact too exact no changes") ships with two values
       of its own — --glass-press: 1 on the container and the
       indicator, and the indicator's --glass-tint .5 override.
       They are the demo's, in cycle.css's nav block, and they are
       the ONLY --glass-* declarations cycle.css may carry. */
    const cycleCss = read("styles/cycle.css").replace(/\/\*[\s\S]*?\*\//g, " ");
    const decls = cycleCss.match(/--glass-[a-z-]+\s*:/g) ?? [];
    expect(decls).toEqual(["--glass-press:", "--glass-tint:", "--glass-press:"]);
    const panels = read("components/ci/CyclePanels.tsx");
    expect(panels).toContain("ci-navcontrol");
    expect(panels).toContain("ci-navcontrol__indicator");
    expect(cycleCss).toContain("height: 48px");
    expect(cycleCss).toContain("cubic-bezier(0.3, 1.35, 0.45, 1)");
    expect(cycleCss).toContain("--glass-tint: rgba(255, 255, 255, 0.5) !important");
  });

  it("behaviour: pointer and focus never wake a signal-only scene; a signal change does", async () => {
    const { render, fireEvent, act, cleanup } = await import("@testing-library/react");
    const { createElement } = await import("react");
    const { LiquidGlassScene } = await import("./LiquidGlassScene");
    vi.useFakeTimers();
    try {
      const view = render(
        createElement(
          LiquidGlassScene,
          { backdrop: "aurora", freezeWhenIdle: true, signalOnlyWake: true, wakeSignal: "a" },
          createElement("span", { glass: "" }),
        ),
      );
      const el = view.container.querySelector("liquid-glass");
      expect(el).not.toBeNull();
      /* Mount wakes it (arrival renders live), then it freezes. */
      expect(el?.hasAttribute("reduce-motion")).toBe(false);
      act(() => {
        vi.advanceTimersByTime(950);
      });
      expect(el?.hasAttribute("reduce-motion")).toBe(true);
      /* The pointer — the M-314 leak — must NOT wake it now. */
      fireEvent.pointerEnter(el as Element);
      expect(el?.hasAttribute("reduce-motion")).toBe(true);
      fireEvent.pointerMove(el as Element);
      expect(el?.hasAttribute("reduce-motion")).toBe(true);
      fireEvent.focusIn(el as Element);
      expect(el?.hasAttribute("reduce-motion")).toBe(true);
      /* A selection change (the wakeSignal) still wakes it — the
         slide renders live — and it re-freezes on its final frame. */
      view.rerender(
        createElement(
          LiquidGlassScene,
          { backdrop: "aurora", freezeWhenIdle: true, signalOnlyWake: true, wakeSignal: "b" },
          createElement("span", { glass: "" }),
        ),
      );
      expect(el?.hasAttribute("reduce-motion")).toBe(false);
      act(() => {
        vi.advanceTimersByTime(950);
      });
      expect(el?.hasAttribute("reduce-motion")).toBe(true);
    } finally {
      cleanup();
      vi.useRealTimers();
    }
  });
});
