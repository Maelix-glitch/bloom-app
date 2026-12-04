/**
 * LiquidGlassScene — Bloom's one door to the vendored Liquid Glass
 * library (M-291, owner approval 2026-12-02: "Implement the glass —
 * gate + heroes first", the audit's steps 1–2).
 *
 * The library (MIT, Copyright (c) 2026 zerowing; vendored at
 * src/lib/glass/vendor/ with its licence) renders a real WebGL
 * refraction scene: a backdrop (an image, or the built-in aurora) is
 * bent through every descendant that carries the `glass` attribute —
 * at most 16 panes per scene, a hard cap in the library itself. Where
 * WebGL is unavailable it degrades to the frosted CSS fallback the
 * bundle itself ships. M-309 round 4 (owner ruling 2026-12-04
 * ~23:40 IST: "use it directly from zerowing.in/glass — don't change
 * anything"): Bloom sets NO --glass-* variable on any pane and no
 * bridge rule re-dresses one — the glass renders exactly as the
 * library ships it, in both modes; src/styles/liquid-glass.css owns
 * only the scenes' seats and the WebGL stand-down that keeps a
 * pane's own class paint from stacking under the shader.
 *
 * The owner's glass law binds this component's use:
 *   · scenes ONLY where the audit ruled yes — the invitation gate, the
 *     Welcome flow, the Overview hero, the Mood hero. (The desktop
 *     sidebar carried a scene under M-297 for one day; the owner's
 *     correction of 2026-12-04, M-301, retired it for a CSS
 *     indicator — and his ruling later that day (~22:26 IST)
 *     restored the rail's glass as a real pane: ONE pill-sized
 *     aurora scene whose only pane is the selected-tab indicator.
 *     The scene element itself slides between destinations, so no
 *     pane ever re-lays on a switch — the M-297 flaw answered, the
 *     rail's ground staying solid.);
 *   · never on sheets or modal panels (they stay solid slabs), never
 *     on the orb — a scene can only refract its own backdrop, not
 *     the page scrolling under it, so chrome that must float over
 *     live content either carries its own miniature scene (the
 *     sidebar's indicator — a pill-sized aurora scene of its own;
 *     Today's quick-nav carried one too until the M-309 final trim
 *     removed it, owner tap 2026-12-05 ~00:05 IST) or wears no
 *     glass at all (the mobile tab bar, plain since round 4 — no
 *     CSS imitation of glass).
 *     (The Overview toolbar's bell, gift and profile discs are not
 *     an exception: they sit INSIDE the hero scene and are its
 *     panes, as M-291 built them.)
 *
 * Loading: the ~48 KB library is imported lazily, once, the first
 * time a scene mounts, and only where the browser carries what the
 * element needs (custom elements, ResizeObserver, matchMedia) —
 * server rendering and the test environment render the bare element
 * (its children are fully usable un-upgraded; the upgrade is
 * material only). Cleanup is
 * the element's own: removing the scene disconnects its canvas,
 * observers and render loop.
 */

import { useEffect, type CSSProperties, type ReactNode } from "react";

declare global {
  namespace React {
    namespace JSX {
      interface IntrinsicElements {
        "liquid-glass": React.DetailedHTMLProps<
          React.HTMLAttributes<HTMLElement>,
          HTMLElement
        > & {
          backdrop?: string | undefined;
          colors?: string | undefined;
          dim?: string | undefined;
          "inner-light"?: string | undefined;
        };
      }
    }
  }
}

/**
 * The pane marker. Spread it onto the element that becomes glass:
 * `<button {...glassAttr} className="glass-pill">`. It must be the
 * interactive element itself — the library lenses the element's own
 * box, rim and radius — never a wrapper around it.
 */
export const glassAttr = { glass: "" } as unknown as React.HTMLAttributes<HTMLElement>;

let loadPromise: Promise<unknown> | null = null;

function loadLiquidGlass(): void {
  if (typeof window === "undefined" || !("customElements" in window)) return;
  /* Capability, not environment, is the gate: the element needs
     ResizeObserver and matchMedia to run, and where they are absent
     — jsdom in the test suites, very old browsers — the scene simply
     never upgrades and its panes keep their own plain layout, which
     is the designed un-upgraded state anyway. (The guards pin the
     scene's structure and attributes, never the shader.) */
  if (typeof ResizeObserver === "undefined") return;
  if (typeof window.matchMedia !== "function") return;
  loadPromise ??= import("@/lib/glass/vendor/liquid-glass.js").catch(() => {
    /* A failed chunk load leaves the scene un-upgraded — its panes
       keep their own plain layout — and the next scene mount may
       retry. */
    loadPromise = null;
  });
  void loadPromise;
}

export interface LiquidGlassSceneProps {
  /** An image URL, or "aurora" for the library's built-in light field. */
  backdrop: string;
  /** Space-separated aurora colours (aurora scenes only). */
  colors?: string | undefined;
  /** Backdrop dim, 0–1: how much ink sits over the art. */
  dim?: string | undefined;
  className?: string | undefined;
  style?: CSSProperties | undefined;
  children: ReactNode;
}

export function LiquidGlassScene({
  backdrop,
  colors,
  dim,
  className,
  style,
  children,
}: LiquidGlassSceneProps) {
  useEffect(() => {
    loadLiquidGlass();
  }, []);

  return (
    <liquid-glass
      backdrop={backdrop}
      colors={colors}
      dim={dim}
      className={className}
      style={style}
    >
      {children}
    </liquid-glass>
  );
}
