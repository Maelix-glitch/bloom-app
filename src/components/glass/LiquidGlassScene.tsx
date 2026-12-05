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
 *
 * Idle freeze (M-314, owner report 2026-12-05 ~00:51 IST, minutes
 * after the 186daaf9 deploy: "the side bar is veryy laggy like hella
 * laggy"). Diagnosis, measured on the served build before fixing:
 * the library's frame loop never idles — for an AURORA backdrop it
 * marks the scene dirty every frame (the aurora is time-animated),
 * so every frame the element lives costs a full scene draw plus a
 * glass composite (~3 GL draw calls per frame per scene, counted
 * over idle windows on a plain route). The sidebar's indicator is
 * an aurora scene mounted on EVERY route, so the app paid that
 * forever, everywhere. The library ships its own static mode — the
 * `reduce-motion` attribute, read fresh on every frame alongside the
 * real prefers-reduced-motion query: with it set, the aurora's
 * clock stops, the springs snap instead of integrating, and the
 * element draws only when something actually dirties it (a resize,
 * a mutation, a geometry change), holding its last frame between
 * draws. `freezeWhenIdle` makes the WRAPPER drive that switch —
 * the vendored bundle is untouched, no --glass-* value is set, the
 * glass renders stock whenever it renders: the scene wakes (the
 * attribute comes off) on pointer entry/move, on focus entering it,
 * on a window resize, on any style/class mutation of the element
 * (the sidebar's slide IS a style mutation — React rewrites the
 * scene's transform), and whenever the caller's `wakeSignal` value
 * changes; FREEZE_AFTER_MS after the last wake it freezes again on
 * its final frame. The Overview hero was audited the same way and
 * deliberately NOT frozen: its backdrop is a still image, the
 * library already draws ~nothing for it at rest (10 draw calls over
 * a 30 s idle window, settle noise against the indicator's 3 per
 * frame), and freezing would snap the toolbar panes' live springs
 * for no gain.
 *
 * Signal-only wake (M-318, owner report 2026-12-05 ~11:50 IST: the
 * sidebar still laggy on his device after M-314 deployed). The
 * M-314 wake set included pointerenter/pointermove — on a desktop
 * the pointer lives near or over the rail while he works, so the
 * indicator scene was being woken continuously and the WebGL loop
 * ran on under his cursor: the freeze helped everywhere EXCEPT
 * where his pointer actually was. `signalOnlyWake` narrows a
 * frozen scene's wake set to exactly two events — mount, and a
 * `wakeSignal` change (for the sidebar: the selection's seat, i.e.
 * the slide itself). No pointer listener, no focus listener, no
 * MutationObserver, no resize listener is registered in this mode:
 * the library still redraws a frozen scene itself when a resize
 * dirties it (the static mode draws on dirty, it does not draw on
 * a clock), so nothing visual is lost — only the wake sources are.
 */

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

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
  /**
   * M-314: park the scene in the library's own static mode (its
   * `reduce-motion` attribute) whenever it has been idle for
   * FREEZE_AFTER_MS, and wake it on interaction, resize, element
   * style/class mutation or a `wakeSignal` change. For scenes that
   * must stay mounted forever but move rarely — the sidebar's
   * indicator. Scenes whose life is the animation (the gates) and
   * scenes that already idle at ~zero draws (still-image heroes)
   * leave it off.
   */
  freezeWhenIdle?: boolean | undefined;
  /**
   * M-314: any value; when it changes, a `freezeWhenIdle` scene
   * wakes. For callers whose motion is not a DOM mutation of the
   * element itself (the sidebar passes its indicator's seat, whose
   * style mutation already wakes the scene — this is the explicit
   * twin of that signal).
   */
  wakeSignal?: unknown;
  /**
   * M-318: with `freezeWhenIdle`, narrow the wake set to mount +
   * `wakeSignal` changes ONLY — pointer entry/move, focus, element
   * mutation and window resize never wake the scene. For the
   * sidebar's indicator, whose only real motion IS the selection
   * change the caller already signals; a desktop pointer resting
   * near the rail must not keep the scene's render loop alive.
   */
  signalOnlyWake?: boolean | undefined;
  children: ReactNode;
}

/** How long a `freezeWhenIdle` scene stays awake after its last
 * wake: the house page motion (--motion-page, 320ms — the sidebar
 * indicator's slide) plus the library's spring settle, with air.
 * The frozen scene holds its last drawn frame, so the exact value
 * is a cost detail, never a visual one. */
const FREEZE_AFTER_MS = 900;

export function LiquidGlassScene({
  backdrop,
  colors,
  dim,
  className,
  style,
  freezeWhenIdle,
  wakeSignal,
  signalOnlyWake,
  children,
}: LiquidGlassSceneProps) {
  const sceneRef = useRef<HTMLElement | null>(null);
  const wakeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    loadLiquidGlass();
  }, []);

  /* M-314 idle freeze — wrapper-level only: the sole thing touched
     is the library's own `reduce-motion` attribute on the element
     (set = static mode, removed = fully live). React never manages
     that attribute, so driving it from here cannot fight a render. */
  useEffect(() => {
    if (!freezeWhenIdle) return;
    const el = sceneRef.current;
    if (!el) return;
    let timer: number | undefined;
    const freeze = () => {
      el.setAttribute("reduce-motion", "");
    };
    const wake = () => {
      el.removeAttribute("reduce-motion");
      if (timer !== undefined) window.clearTimeout(timer);
      timer = window.setTimeout(freeze, FREEZE_AFTER_MS);
    };
    wakeRef.current = wake;
    /* Starts awake: the first frames (and any arrival motion, like
       the indicator's first arm) render live; the first freeze
       lands one settle window later. Even if a freeze somehow beat
       the library's upgrade, the static mode still draws the first
       frame — the backdrop landing dirties the scene, and dirty
       scenes draw in both modes. */
    wake();
    /* M-318: a signal-only scene registers NO wake listeners at
       all — mount (the wake() above) and `wakeSignal` changes (the
       effect below) are its whole wake set. Pointer, focus, resize
       and mutation are deliberately absent: the pointer resting
       near the sidebar was keeping the M-314 scene awake forever,
       and a resize still redraws through the library's own dirty
       path in static mode. */
    if (signalOnlyWake) {
      return () => {
        wakeRef.current = null;
        if (timer !== undefined) window.clearTimeout(timer);
      };
    }
    el.addEventListener("pointerenter", wake);
    el.addEventListener("pointermove", wake);
    el.addEventListener("focusin", wake);
    window.addEventListener("resize", wake);
    /* The element's own style/class changing is motion the scene
       must answer — for the sidebar indicator it is the slide
       itself (React rewrites the scene's transform/height). The
       library's own attribute writes (data-ready, data-renderer)
       are outside the filter, so this cannot self-wake. */
    const mo =
      typeof MutationObserver === "function"
        ? new MutationObserver(wake)
        : null;
    mo?.observe(el, { attributes: true, attributeFilter: ["style", "class"] });
    return () => {
      wakeRef.current = null;
      if (timer !== undefined) window.clearTimeout(timer);
      el.removeEventListener("pointerenter", wake);
      el.removeEventListener("pointermove", wake);
      el.removeEventListener("focusin", wake);
      window.removeEventListener("resize", wake);
      mo?.disconnect();
    };
  }, [freezeWhenIdle, signalOnlyWake]);

  useEffect(() => {
    if (wakeSignal !== undefined) wakeRef.current?.();
  }, [wakeSignal]);

  return (
    <liquid-glass
      ref={sceneRef}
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
