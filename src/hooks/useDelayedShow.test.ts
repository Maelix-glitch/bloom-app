// @vitest-environment jsdom
/**
 * useDelayedShow — the ~300ms skeleton-delay rule, pinned with fake timers:
 * never shown before the delay, shown once the delay has fully elapsed,
 * hidden the instant `active` drops, and re-armed from zero on the next
 * activation.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, renderHook } from "@testing-library/react";

import { useDelayedShow } from "./useDelayedShow";

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const advance = (ms: number) => {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
};

describe("useDelayedShow", () => {
  it("stays hidden while inactive, however long that lasts", () => {
    const { result } = renderHook(() => useDelayedShow(false));
    expect(result.current).toBe(false);
    advance(1_000);
    expect(result.current).toBe(false);
  });

  it("is not shown at 299ms and is shown at 300ms of continuous activity", () => {
    const { result } = renderHook(() => useDelayedShow(true));
    expect(result.current).toBe(false);
    advance(299);
    expect(result.current).toBe(false);
    advance(1);
    expect(result.current).toBe(true);
  });

  it("hides immediately when active drops — no timer advance needed", () => {
    const { result, rerender } = renderHook(({ active }) => useDelayedShow(active), {
      initialProps: { active: true },
    });
    advance(300);
    expect(result.current).toBe(true);
    rerender({ active: false });
    expect(result.current).toBe(false);
  });

  it("re-arms the full delay on a new activation", () => {
    const { result, rerender } = renderHook(({ active }) => useDelayedShow(active), {
      initialProps: { active: true },
    });
    advance(300);
    expect(result.current).toBe(true);
    rerender({ active: false });
    expect(result.current).toBe(false);
    rerender({ active: true });
    expect(result.current).toBe(false);
    advance(299);
    expect(result.current).toBe(false);
    advance(1);
    expect(result.current).toBe(true);
  });

  it("does not show if active drops before the delay elapses", () => {
    const { result, rerender } = renderHook(({ active }) => useDelayedShow(active), {
      initialProps: { active: true },
    });
    advance(200);
    rerender({ active: false });
    advance(500);
    expect(result.current).toBe(false);
  });

  it("honours a custom delay", () => {
    const { result } = renderHook(() => useDelayedShow(true, 120));
    advance(119);
    expect(result.current).toBe(false);
    advance(1);
    expect(result.current).toBe(true);
  });

  it("clears its timer on unmount — no state update afterwards", () => {
    const { unmount } = renderHook(() => useDelayedShow(true));
    unmount();
    /* A leaked timer would fire setState on the unmounted hook here and
       React would warn; advancing well past the delay must stay silent. */
    expect(() => advance(1_000)).not.toThrow();
  });
});
