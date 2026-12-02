// @vitest-environment jsdom
/**
 * Mood delete undo — the gap beside habit / food-log / cycle undo.
 *
 * The record module is replaced with an in-memory store honouring the
 * same contract the real outbox does: `save(entry)` brings an entry
 * back (and, in the real store, un-queues a pending removal of the same
 * id), `remove(id)` takes it out. Pins: the delete exposes an undoable
 * snapshot, Undo restores the identical entry, dismiss drops the
 * snapshot without restoring, and the window expiring clears it.
 */
import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { MoodEntry } from "@/lib/mood/types";
import type { MoodRecordState } from "@/lib/mood/record";

const fake = vi.hoisted(() => {
  let entries: MoodEntry[] = [];
  const listeners = new Set<() => void>();
  const snapshotOf = (): MoodRecordState => ({
    loading: false,
    entries,
    profileId: null,
    authError: null,
    sync: { state: "signed-out", message: "Saved on this device.", signedIn: false, pending: 0 },
  });
  let snapshot = snapshotOf();
  const publish = () => {
    snapshot = snapshotOf();
    for (const l of listeners) l();
  };
  return {
    moodRecord: {
      subscribe(listener: () => void) {
        listeners.add(listener);
        return () => {
          listeners.delete(listener);
        };
      },
      getSnapshot: () => snapshot,
      getServerSnapshot: () => snapshot,
      async save(entry: MoodEntry) {
        entries = [...entries.filter((e) => e.id !== entry.id), entry];
        publish();
      },
      async remove(id: string) {
        entries = entries.filter((e) => e.id !== id);
        publish();
      },
      async reset() {},
      async retry() {},
    },
    seed(list: MoodEntry[]) {
      entries = [...list];
      publish();
    },
    reset() {
      entries = [];
      publish();
    },
  };
});

vi.mock("@/lib/mood/record", () => ({ moodRecord: fake.moodRecord }));

import { useMoodSystem } from "./useMoodSystem";
import { UNDO_WINDOW_MS } from "@/lib/undo";

const entry = (over: Partial<MoodEntry> & { id: string }): MoodEntry => ({
  timestamp: "2026-12-01T09:00:00.000Z",
  mood: 7,
  energy: 6,
  stress: 3,
  emotions: ["calm"],
  tags: [],
  ...over,
});

beforeEach(() => {
  fake.reset();
});

afterEach(() => {
  vi.useRealTimers();
});

describe("useMoodSystem — undoable mood delete", () => {
  it("removeEntryWithUndo removes the entry and exposes the undoable snapshot", () => {
    const gone = entry({ id: "m-gone" });
    fake.seed([gone, entry({ id: "m-kept" })]);
    const view = renderHook(() => useMoodSystem());

    act(() => view.result.current.removeEntryWithUndo(gone));

    expect(view.result.current.entries.map((e) => e.id)).toEqual(["m-kept"]);
    expect(view.result.current.undoable?.message).toBe("Entry removed.");
    expect(view.result.current.undoable?.entry).toEqual(gone);
    expect(view.result.current.undoable?.until).toBeGreaterThan(Date.now());
  });

  it("undoRemove restores the identical entry, same id", () => {
    const gone = entry({ id: "m-gone", note: "a real note" });
    fake.seed([gone]);
    const view = renderHook(() => useMoodSystem());

    act(() => view.result.current.removeEntryWithUndo(gone));
    expect(view.result.current.entries).toEqual([]);

    act(() => view.result.current.undoRemove());

    expect(view.result.current.entries).toEqual([gone]);
    expect(view.result.current.entries[0]?.id).toBe("m-gone");
    expect(view.result.current.undoable).toBeNull();
  });

  it("dismissUndo clears the snapshot without restoring", () => {
    const gone = entry({ id: "m-gone" });
    fake.seed([gone]);
    const view = renderHook(() => useMoodSystem());

    act(() => view.result.current.removeEntryWithUndo(gone));
    act(() => view.result.current.dismissUndo());

    expect(view.result.current.undoable).toBeNull();
    expect(view.result.current.entries).toEqual([]);
  });

  it("the undo window expiring clears the snapshot", () => {
    vi.useFakeTimers();
    const gone = entry({ id: "m-gone" });
    fake.seed([gone]);
    const view = renderHook(() => useMoodSystem());

    act(() => view.result.current.removeEntryWithUndo(gone));
    expect(view.result.current.undoable).not.toBeNull();

    act(() => {
      vi.advanceTimersByTime(UNDO_WINDOW_MS);
    });

    expect(view.result.current.undoable).toBeNull();
    expect(view.result.current.entries).toEqual([]);
  });

  it("removeEntry(id) still removes without an undo snapshot", () => {
    const gone = entry({ id: "m-gone" });
    fake.seed([gone]);
    const view = renderHook(() => useMoodSystem());

    act(() => {
      void view.result.current.removeEntry(gone.id);
    });

    expect(view.result.current.entries).toEqual([]);
    expect(view.result.current.undoable).toBeNull();
  });
});
