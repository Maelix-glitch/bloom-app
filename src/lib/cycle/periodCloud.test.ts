import { describe, expect, it } from "vitest";

import {
  isEmptyState,
  isMissingTable,
  liveLogs,
  mergePeriodRecords,
  mergeState,
  periodToRow,
  pruneTombstones,
  recordsFromLogs,
  rowToPeriod,
  rowToState,
  sameState,
  stateToRow,
  type CycleState,
  type PeriodRecord,
} from "@/lib/cycle/periodCloud";
import type { PeriodLog } from "@/lib/cycle/predict";

const log = (over: Partial<PeriodLog> & { id: string; start: string }): PeriodLog => ({
  end: null,
  flow: null,
  notes: null,
  ...over,
});

const rec = (l: PeriodLog, updatedAt: string, deletedAt: string | null = null): PeriodRecord => ({
  log: l,
  updatedAt,
  deletedAt,
});

const T1 = "2026-09-01T10:00:00.000Z";
const T2 = "2026-09-02T10:00:00.000Z";
const T3 = "2026-09-03T10:00:00.000Z";

describe("rows ↔ records", () => {
  it("round-trips an entry through the table shape", () => {
    const r = rec(
      log({ id: "a", start: "2026-08-01", end: "2026-08-05", flow: "medium", notes: "ok" }),
      T1,
    );
    const row = periodToRow(r, "p1");
    expect(row).toEqual({
      profile_id: "p1",
      id: "a",
      start_date: "2026-08-01",
      end_date: "2026-08-05",
      flow: "medium",
      notes: "ok",
      /* Wave B8: the row now carries the excluded mark (column added by
         migration 20261119_cycle_record_detail). */
      excluded: false,
      updated_at: T1,
      deleted_at: null,
    });
    expect(rowToPeriod(row)).toEqual(r);
  });

  it("round-trips an excluded entry through the table shape", () => {
    const r = rec(log({ id: "a", start: "2026-08-01", end: "2026-08-05", excluded: true }), T1);
    const row = periodToRow(r, "p1");
    expect(row["excluded"]).toBe(true);
    expect(rowToPeriod(row)).toEqual(r);
    /* …and an older row without the column reads back as not excluded. */
    const legacy = rowToPeriod({ id: "a", start_date: "2026-08-01", end_date: "2026-08-05" });
    expect(legacy?.log.excluded).toBeUndefined();
  });

  it("drops rows it cannot trust and tolerates a missing stamp", () => {
    expect(rowToPeriod(null)).toBeNull();
    expect(rowToPeriod({ id: "x", start_date: "nope" })).toBeNull();
    expect(rowToPeriod({ id: "", start_date: "2026-08-01" })).toBeNull();
    const r = rowToPeriod({ id: "x", start_date: "2026-08-01", end_date: "2026-07-30" })!;
    expect(r.log.end).toBeNull(); // an end before the start is ignored, the entry kept
    expect(r.updatedAt).toBe(new Date(0).toISOString());
  });
});

describe("mergePeriodRecords — per entry, the later change wins", () => {
  const a = log({ id: "a", start: "2026-07-01", end: "2026-07-05" });
  const b = log({ id: "b", start: "2026-08-01" });

  it("keeps entries that exist on only one side", () => {
    const { records, newerLocal } = mergePeriodRecords([rec(a, T1)], [rec(b, T1)]);
    expect(liveLogs(records).map((l) => l.id)).toEqual(["a", "b"]);
    expect(newerLocal).toEqual([]);
  });

  it("takes the fresher edit and reports what the device holds ahead of the table", () => {
    const mineNewer = mergePeriodRecords(
      [rec({ ...b, end: "2026-08-06" }, T3)],
      [rec({ ...b, end: "2026-08-04" }, T2)],
    );
    expect(liveLogs(mineNewer.records)[0]!.end).toBe("2026-08-06");
    expect(mineNewer.newerLocal).toEqual(["b"]);

    const theirsNewer = mergePeriodRecords(
      [rec({ ...b, end: "2026-08-06" }, T1)],
      [rec({ ...b, end: "2026-08-04" }, T2)],
    );
    expect(liveLogs(theirsNewer.records)[0]!.end).toBe("2026-08-04");
    expect(theirsNewer.newerLocal).toEqual([]);
  });

  it("a deletion made elsewhere removes the entry here — and a later edit here revives it", () => {
    const deletedThere = mergePeriodRecords([rec(a, T1)], [rec(a, T2, T2)]);
    expect(liveLogs(deletedThere.records)).toEqual([]);
    expect(deletedThere.records[0]!.deletedAt).toBe(T2);

    const editedAfter = mergePeriodRecords([rec({ ...a, notes: "back" }, T3)], [rec(a, T2, T2)]);
    expect(liveLogs(editedAfter.records)[0]!.notes).toBe("back");
    expect(editedAfter.newerLocal).toEqual(["a"]);
  });

  it("retires a duplicate period logged on two devices before they first synced", () => {
    const here = rec(log({ id: "here", start: "2026-08-01", end: "2026-08-05" }), T1);
    const there = rec(log({ id: "there", start: "2026-08-01" }), T2);
    const { records, newerLocal } = mergePeriodRecords([here], [there], T3);
    const live = liveLogs(records);
    expect(live).toHaveLength(1);
    expect(live[0]!.id).toBe("here"); // the one with a last day wins
    expect(records.find((r) => r.log.id === "there")!.deletedAt).toBe(T3);
    expect(newerLocal).toEqual(["there"]); // the tombstone goes up
  });
});

describe("recordsFromLogs — the plain list becomes stamped records", () => {
  const a = log({ id: "a", start: "2026-07-01" });
  const b = log({ id: "b", start: "2026-08-01" });

  it("stamps new and changed entries, leaves untouched ones alone", () => {
    const known = [rec(a, T1), rec(b, T1)];
    const { records, changed } = recordsFromLogs([a, { ...b, end: "2026-08-04" }], known, T2);
    expect(changed).toEqual(["b"]);
    expect(records.find((r) => r.log.id === "a")!.updatedAt).toBe(T1);
    expect(records.find((r) => r.log.id === "b")!.updatedAt).toBe(T2);
  });

  it("turns a vanished entry into a tombstone, once", () => {
    const first = recordsFromLogs([a], [rec(a, T1), rec(b, T1)], T2);
    expect(first.changed).toEqual(["b"]);
    const tomb = first.records.find((r) => r.log.id === "b")!;
    expect(tomb.deletedAt).toBe(T2);
    // next pass: nothing new to say about it
    const second = recordsFromLogs([a], first.records, T3);
    expect(second.changed).toEqual([]);
    expect(second.records.find((r) => r.log.id === "b")!.deletedAt).toBe(T2);
  });

  it("re-adding a deleted entry brings it back alive", () => {
    const { records, changed } = recordsFromLogs([a, b], [rec(a, T1), rec(b, T2, T2)], T3);
    expect(changed).toEqual(["b"]);
    expect(records.find((r) => r.log.id === "b")!.deletedAt).toBeNull();
  });

  it("forgets tombstones every device has long since seen", () => {
    const old = rec(b, "2026-01-01T00:00:00.000Z", "2026-01-01T00:00:00.000Z");
    expect(pruneTombstones([rec(a, T1), old], T3)).toHaveLength(1);
    expect(pruneTombstones([rec(a, T1), rec(b, T2, T2)], T3)).toHaveLength(2);
  });
});

describe("check-in memory + settings travel together", () => {
  const local: CycleState = {
    memory: { dismissed: { "late:x": "2026-09-01" }, snoozed: { "still-open:y": "2026-09-05" } },
    settings: { personalMaxPlausible: 52, mode: "tracking", pause: null },
    enabled: true,
    enabledAt: "2026-08-10T00:00:00.000Z",
    updatedAt: T2,
  };
  const remote: CycleState = {
    memory: {
      dismissed: { "missed-log:z": "2026-08-20" },
      snoozed: { "still-open:y": "2026-09-08" },
    },
    settings: { personalMaxPlausible: 58, mode: "tracking", pause: null },
    enabled: false,
    enabledAt: null,
    updatedAt: T1,
  };

  it("keeps every dismissal, the later snooze and the higher confirmed ceiling", () => {
    const m = mergeState(local, remote);
    expect(Object.keys(m.memory.dismissed).sort()).toEqual(["late:x", "missed-log:z"]);
    expect(m.memory.snoozed["still-open:y"]).toBe("2026-09-08");
    expect(m.settings.personalMaxPlausible).toBe(58);
    expect(m.updatedAt).toBe(T2);
  });

  it("a dismissal anywhere beats a snooze anywhere", () => {
    const m = mergeState(
      { ...local, memory: { dismissed: { q: "2026-09-01" }, snoozed: {} } },
      { ...remote, memory: { dismissed: {}, snoozed: { q: "2026-09-09" } } },
    );
    expect(m.memory.snoozed["q"]).toBeUndefined();
    expect(m.memory.dismissed["q"]).toBe("2026-09-01");
  });

  it("round-trips through the table row and shrugs at junk", () => {
    const row = stateToRow(local, "p1");
    expect(rowToState(row)).toEqual(local);
    expect(rowToState({ checkins: "junk", settings: { personalMaxPlausible: -3 } })).toEqual({
      memory: { dismissed: {}, snoozed: {} },
      settings: { personalMaxPlausible: null, mode: "tracking", pause: null },
      enabled: false,
      enabledAt: null,
      updatedAt: new Date(0).toISOString(),
    });
  });

  it("the cycle mode is one deliberate choice — the later choice wins on either side", () => {
    const paused: CycleState = {
      ...local,
      settings: {
        personalMaxPlausible: 52,
        mode: "paused",
        pause: { until: null, reason: "pregnant", since: "2026-09-01" },
        modeChangedAt: T2,
      },
    };
    const backOn: CycleState = {
      ...remote,
      settings: { personalMaxPlausible: 58, mode: "tracking", pause: null, modeChangedAt: T3 },
    };
    expect(mergeState(paused, backOn).settings.mode).toBe("tracking");
    expect(mergeState(backOn, paused).settings.mode).toBe("tracking");
    const olderOn: CycleState = {
      ...backOn,
      settings: { ...backOn.settings, modeChangedAt: T1 },
    };
    const m = mergeState(olderOn, paused);
    expect(m.settings.mode).toBe("paused");
    expect(m.settings.pause?.reason).toBe("pregnant");
    /* the ceiling still merges independently */
    expect(m.settings.personalMaxPlausible).toBe(58);
    /* an "off" choice is worth a row even with nothing else in it */
    expect(
      isEmptyState({
        memory: { dismissed: {}, snoozed: {} },
        settings: { personalMaxPlausible: null, mode: "off", pause: null },
        enabled: false,
        enabledAt: null,
        updatedAt: T1,
      }),
    ).toBe(false);
    /* round trip keeps the pause */
    expect(rowToState(stateToRow(paused, "p1"))).toEqual(paused);
  });
});

describe("account-level enablement (M-308)", () => {
  const base: CycleState = {
    memory: { dismissed: {}, snoozed: {} },
    settings: { personalMaxPlausible: null, mode: "tracking", pause: null },
    enabled: false,
    enabledAt: null,
    updatedAt: T1,
  };

  it("round-trips the enablement columns through the row", () => {
    const on: CycleState = { ...base, enabled: true, enabledAt: "2026-08-10T00:00:00.000Z" };
    const row = stateToRow(on, "p1");
    expect(row["enabled"]).toBe(true);
    expect(row["enabled_at"]).toBe("2026-08-10T00:00:00.000Z");
    expect(rowToState(row)).toEqual(on);
  });

  it("a legacy row without the columns reads as never enabled", () => {
    const row = stateToRow(base, "p1");
    delete row["enabled"];
    delete row["enabled_at"];
    const s = rowToState(row);
    expect(s?.enabled).toBe(false);
    expect(s?.enabledAt).toBeNull();
  });

  it("an enabled state is never empty — enablement alone earns the row", () => {
    expect(isEmptyState(base)).toBe(true);
    expect(isEmptyState({ ...base, enabled: true, enabledAt: T1 })).toBe(false);
  });

  it("merge: the later-written state's enablement wins, the stamp is the earliest", () => {
    const older: CycleState = {
      ...base,
      enabled: true,
      enabledAt: "2026-08-10T00:00:00.000Z",
      updatedAt: T1,
    };
    const newerOff: CycleState = { ...base, enabled: false, enabledAt: null, updatedAt: T2 };
    const off = mergeState(newerOff, older);
    expect(off.enabled).toBe(false);
    expect(off.enabledAt).toBe("2026-08-10T00:00:00.000Z");
    const on = mergeState(older, { ...newerOff, enabled: true, enabledAt: "2026-08-20T00:00:00.000Z" });
    expect(on.enabled).toBe(true);
    expect(on.enabledAt).toBe("2026-08-10T00:00:00.000Z");
  });

  it("sameState notices an enablement difference", () => {
    expect(sameState(base, { ...base })).toBe(true);
    expect(sameState(base, { ...base, enabled: true, enabledAt: T1 })).toBe(false);
  });

  it("a missing enablement column degrades like a missing table", () => {
    expect(isMissingTable({ code: "42703", message: "column cycle_state.enabled does not exist" })).toBe(true);
    expect(isMissingTable({ code: "PGRST204", message: "'enabled' column not found in cycle_state" })).toBe(true);
    expect(isMissingTable({ code: "23505", message: "duplicate key" })).toBe(false);
  });
});

describe("the M-316 settings fields ride the same state row", () => {
  const base: CycleState = {
    memory: { dismissed: {}, snoozed: {} },
    settings: { personalMaxPlausible: null, mode: "tracking", pause: null },
    enabled: false,
    enabledAt: null,
    updatedAt: T1,
  };

  it("round-trips fertileReminder + predictionDisplay through the row", () => {
    const s: CycleState = {
      ...base,
      settings: { ...base.settings, fertileReminder: true, predictionDisplay: "best" },
      updatedAt: T2,
    };
    expect(rowToState(stateToRow(s, "p1"))).toEqual(s);
  });

  it("a state carrying only the new prefs is not 'empty'", () => {
    expect(
      isEmptyState({ ...base, settings: { ...base.settings, fertileReminder: true } }),
    ).toBe(false);
    expect(
      isEmptyState({ ...base, settings: { ...base.settings, predictionDisplay: "best" } }),
    ).toBe(false);
  });

  it("mergeState carries both fields from the fresher state", () => {
    const fresh: CycleState = {
      ...base,
      settings: { ...base.settings, fertileReminder: true, predictionDisplay: "best" },
      updatedAt: T3,
    };
    const m = mergeState(base, fresh);
    expect(m.settings.fertileReminder).toBe(true);
    expect(m.settings.predictionDisplay).toBe("best");
    const back = mergeState(fresh, { ...base, updatedAt: T1 });
    expect(back.settings.fertileReminder).toBe(true);
    expect(back.settings.predictionDisplay).toBe("best");
  });
});
