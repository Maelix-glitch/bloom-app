/**
 * DotsControls — Bloom's one door to the vendored zerowing dots
 * controls (M-319; vendored unchanged at src/lib/dots/vendor/, see
 * PROVENANCE.md there — the pack states no licence, the author's
 * glass library is MIT, and the ship was directed by the owner on
 * 2026-12-05, who treats the pack as open source as presented).
 *
 * The pattern is LiquidGlassScene's: each control's module is
 * imported lazily, once, only where the browser carries what the
 * element needs (custom elements, ResizeObserver, matchMedia).
 * Server rendering and the test environment render the bare element;
 * the upgrade is material only, and every surface that seats a
 * control keeps a plain path that works un-upgraded.
 *
 * Two pieces of configuration, both through the pack's own public
 * surface, never its internals:
 *   · the pack's built-in Web Audio SFX are muted via its documented
 *     switch (window.__TE_MUTE) — Bloom's own sound layer owns audio;
 *   · controls are driven only through their documented API:
 *     .checked, .toggle(), and the "change" CustomEvent.
 */

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";

import { cn } from "@/lib/utils";
import "@/styles/dots.css";

declare global {
  namespace React {
    namespace JSX {
      interface IntrinsicElements {
        "te-shredder": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
        "te-daybreak": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
          /* Seeded through the element's own checked property: React
             applies it before insertion, so the component's mount
             contract (checked at mount = the day side) holds. */
          checked?: boolean | undefined;
        };
        "te-stepper": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
        "te-download": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
      }
    }
  }
  interface Window {
    __TE_MUTE?: boolean;
  }
}

type DotTag = "te-shredder" | "te-daybreak" | "te-stepper" | "te-download";

const MODULES: Record<DotTag, () => Promise<unknown>> = {
  "te-shredder": () => import("@/lib/dots/vendor/te-shredder.js"),
  "te-daybreak": () => import("@/lib/dots/vendor/te-daybreak.js"),
  "te-stepper": () => import("@/lib/dots/vendor/te-stepper.js"),
  "te-download": () => import("@/lib/dots/vendor/te-download.js"),
};

const loadPromises = new Map<DotTag, Promise<unknown> | null>();

/**
 * Load one control's module. Resolves true when the element is
 * defined and ready, false where the browser (or the test
 * environment) cannot carry it — the same capability gate the glass
 * loader uses.
 */
function loadDot(tag: DotTag): Promise<boolean> {
  if (typeof window === "undefined" || !("customElements" in window)) {
    return Promise.resolve(false);
  }
  if (typeof ResizeObserver === "undefined") return Promise.resolve(false);
  if (typeof window.matchMedia !== "function") return Promise.resolve(false);
  /* Bloom's sound layer owns audio; the pack's SFX stay off, through
     the switch the pack itself documents in every file header. */
  window.__TE_MUTE = true;
  let p = loadPromises.get(tag);
  if (!p) {
    p = MODULES[tag]().catch(() => {
      loadPromises.set(tag, null);
      return null;
    });
    loadPromises.set(tag, p);
  }
  return p.then(() => typeof window.customElements.get(tag) !== "undefined");
}

type ChangeDetail = { checked: boolean; value: number };

function changeDetail(event: Event): ChangeDetail | null {
  const detail = (event as CustomEvent).detail as Partial<ChangeDetail> | undefined;
  if (!detail || typeof detail.checked !== "boolean") return null;
  return { checked: detail.checked, value: typeof detail.value === "number" ? detail.value : 0 };
}

interface TeElement extends HTMLElement {
  checked: boolean;
  value: number;
  toggle(user?: boolean): void;
}

/* ------------------------------------------------------------------ */
/* Shredder                                                            */
/* ------------------------------------------------------------------ */

/**
 * The Safety Shredder. One full press runs the shred (about a
 * second); the destructive action fires only when the shred
 * completes — the control's own change event with checked=true.
 * A later press resets the control and re-arms it.
 */
export function DotsShredder({
  onShred,
  className,
  style,
  ariaLabel,
}: {
  onShred: () => void;
  className?: string | undefined;
  style?: CSSProperties | undefined;
  ariaLabel: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const onShredRef = useRef(onShred);
  onShredRef.current = onShred;
  const firedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    void loadDot("te-shredder");
    const onChange = (event: Event) => {
      const detail = changeDetail(event);
      if (!detail) return;
      if (detail.checked) {
        if (!firedRef.current) {
          firedRef.current = true;
          onShredRef.current();
        }
      } else {
        firedRef.current = false;
      }
    };
    el.addEventListener("change", onChange);
    return () => el.removeEventListener("change", onChange);
  }, []);

  return (
    <te-shredder
      ref={ref}
      className={cn("dots-seat dots-seat--shredder", className)}
      style={style}
      role="button"
      aria-label={ariaLabel}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Daybreak                                                            */
/* ------------------------------------------------------------------ */

/**
 * The Braun Daybreak flip. The element is seeded at mount from the
 * `checked` attribute (its own mount contract: checked = the day
 * side) and then owns its knob; Bloom owns the theme. A change
 * event is the user flipping it. If the theme changes somewhere
 * else (the gallery) while this stands mounted, the element is
 * remounted so its face reseeds — the one honest way to move a
 * control whose display cannot be set from outside.
 */
export function DotsDaybreak({
  day,
  onFlip,
  className,
  style,
  ariaLabel,
}: {
  day: boolean;
  onFlip: (day: boolean) => void;
  className?: string | undefined;
  style?: CSSProperties | undefined;
  ariaLabel: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const onFlipRef = useRef(onFlip);
  onFlipRef.current = onFlip;
  /* The last position the element itself reported. A `day` prop that
     disagrees with it arrived from outside, so the face must reseed. */
  const reportedRef = useRef(day);
  const [seed, setSeed] = useState(0);

  useEffect(() => {
    if (day !== reportedRef.current) {
      reportedRef.current = day;
      setSeed((s) => s + 1);
    }
  }, [day]);

  useLayoutEffect(() => {
    void loadDot("te-daybreak");
  }, [seed]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onChange = (event: Event) => {
      const detail = changeDetail(event);
      if (!detail) return;
      reportedRef.current = detail.checked;
      onFlipRef.current(detail.checked);
    };
    el.addEventListener("change", onChange);
    return () => el.removeEventListener("change", onChange);
  }, [seed]);

  return (
    <te-daybreak
      key={seed}
      ref={ref}
      checked={day}
      className={cn("dots-seat dots-seat--daybreak", className)}
      style={style}
      role="switch"
      aria-checked={day}
      aria-label={ariaLabel}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Stepper                                                             */
/* ------------------------------------------------------------------ */

/**
 * The Tactile Stepper, wrapped for completeness with the kit.
 * M-319 does NOT place it on any Bloom surface: its face is a fixed
 * integer counter (home 3, engraved "QTY · 06 / LIMIT 05") with no
 * public way to set the displayed value, and every Bloom stepper
 * surface either needs decimals and a wide range (weigh-in), a
 * blank-means-untouched contract (the snapshot sheet), or starts
 * from the stored value it would contradict (energy). See the
 * M-319 registry row.
 */
export function DotsStepper({
  onStep,
  className,
  style,
  ariaLabel,
}: {
  onStep: (value: number) => void;
  className?: string | undefined;
  style?: CSSProperties | undefined;
  ariaLabel: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const onStepRef = useRef(onStep);
  onStepRef.current = onStep;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    void loadDot("te-stepper");
    const onChange = (event: Event) => {
      const detail = changeDetail(event);
      if (detail) onStepRef.current(detail.value);
    };
    el.addEventListener("change", onChange);
    return () => el.removeEventListener("change", onChange);
  }, []);

  return (
    <te-stepper
      ref={ref}
      className={cn("dots-seat dots-seat--stepper", className)}
      style={style}
      role="spinbutton"
      aria-label={ariaLabel}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Data cartridge                                                      */
/* ------------------------------------------------------------------ */

/**
 * The Data Cartridge as an honest stream. The component runs one
 * fixed stream (about a second) per press and snaps to SAVED at the
 * end of it, so Bloom never lets that snap stand for work that has
 * not finished:
 *
 *   · while the real work runs (`finish` false), each completed
 *     stream is quietly restarted — the cartridge streams, it does
 *     not claim;
 *   · when the work is done (`finish` true), the next stream to
 *     complete is the last: onSettled fires as it snaps to SAVED,
 *     which is the moment the result lands.
 *
 * `onLive` reports when the element has actually upgraded, so a
 * caller can hold a reveal for the cartridge only where the
 * cartridge truly exists; where it cannot upgrade, nothing waits
 * on it.
 */
export function DotsCartridge({
  autoStart = false,
  finish = false,
  onSettled,
  onLive,
  className,
  style,
  ariaLabel,
}: {
  autoStart?: boolean;
  finish?: boolean;
  onSettled?: (() => void) | undefined;
  onLive?: (() => void) | undefined;
  className?: string | undefined;
  style?: CSSProperties | undefined;
  ariaLabel: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const phaseRef = useRef<"idle" | "loading" | "done">("idle");
  const settledRef = useRef(false);
  const timersRef = useRef<number[]>([]);
  const finishRef = useRef(finish);
  finishRef.current = finish;
  const onSettledRef = useRef(onSettled);
  onSettledRef.current = onSettled;
  const onLiveRef = useRef(onLive);
  onLiveRef.current = onLive;

  useEffect(() => {
    const el = ref.current as TeElement | null;
    if (!el) return;
    let alive = true;

    const later = (fn: () => void) => {
      const id = window.setTimeout(() => {
        if (alive) fn();
      }, 0);
      timersRef.current.push(id);
    };

    const startStream = () => {
      if (settledRef.current || phaseRef.current !== "idle") return;
      phaseRef.current = "loading";
      el.toggle(false);
    };

    const settle = () => {
      if (settledRef.current) return;
      settledRef.current = true;
      onSettledRef.current?.();
    };

    const onChange = (event: Event) => {
      const detail = changeDetail(event);
      if (!detail) return;
      if (detail.checked) {
        phaseRef.current = "done";
        /* A completed stream: settle if the work is done, otherwise
           wind the cartridge back and stream again. */
        later(() => {
          if (settledRef.current) return;
          if (finishRef.current) {
            settle();
            return;
          }
          if (phaseRef.current === "done") {
            phaseRef.current = "idle";
            el.toggle(false); /* done -> idle (fires checked=false) */
            later(startStream);
          }
        });
      } else if (phaseRef.current !== "loading") {
        phaseRef.current = "idle";
        later(startStream);
      }
    };

    el.addEventListener("change", onChange);
    void loadDot("te-download").then((live) => {
      if (!alive) return;
      if (live) {
        onLiveRef.current?.();
        if (autoStart) startStream();
      }
    });

    return () => {
      alive = false;
      el.removeEventListener("change", onChange);
      for (const id of timersRef.current) window.clearTimeout(id);
      timersRef.current = [];
    };
    // Mount-once: the stream's life is driven by refs and the finish
    // flag, never by re-running this effect.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <te-download
      ref={ref}
      className={cn("dots-seat dots-seat--cartridge", className)}
      style={style}
      role="img"
      aria-label={ariaLabel}
    />
  );
}
