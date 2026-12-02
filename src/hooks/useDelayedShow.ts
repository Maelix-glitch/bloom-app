import { useEffect, useState } from "react";

/**
 * useDelayedShow — the ~300ms skeleton rule: a loading visual that flashes
 * for a frame or two is worse than none, so `shown` only turns true once
 * `active` has been CONTINUOUSLY true for `delayMs`. The moment `active`
 * drops, the result is false again on that very render (no timer wait),
 * and a later re-activation re-arms the full delay from zero.
 *
 * Timers are cleared on every flip and on unmount, so nothing can set
 * state after the component is gone.
 */
export function useDelayedShow(active: boolean, delayMs = 300): boolean {
  const [elapsed, setElapsed] = useState(false);

  useEffect(() => {
    if (!active) {
      setElapsed(false);
      return;
    }
    const timer = setTimeout(() => setElapsed(true), delayMs);
    return () => clearTimeout(timer);
  }, [active, delayMs]);

  /* `active &&` is what makes the hide immediate: the render that first
     sees active=false already returns false, before the effect tidies up. */
  return active && elapsed;
}
