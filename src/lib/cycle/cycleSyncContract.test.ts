import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { CYCLE_CONFLICT, dayToRow } from "@/lib/cycle/cycleCloud";
import {
  isEmptyState,
  mergeState,
  rowToState,
  sameState,
  stateToRow,
  type CycleState,
} from "@/lib/cycle/periodCloud";
import type { DayLog } from "@/lib/cycle/dayLogs";

/**
 * The contract the accept-anything mocks could not see (audit D10).
 *
 * The schemas below are the LIVE `cycle_entries` table as read from
 * information_schema on 2026-12-04 — not the repo's create-table migration,
 * which the live table predates and diverges from. The post-migration
 * schema is derived by applying the repair migration's own DDL, parsed
 * from the file, so the client payload, the migration and this test can
 * never drift apart silently again.
 */

interface Col {
  nullable: boolean;
  hasDefault: boolean;
}

const col = (nullable: boolean, hasDefault = false): Col => ({ nullable, hasDefault });

/** Live cycle_entries, 2026-12-04 (information_schema + pg_indexes). */
const LIVE_SCHEMA: Record<string, Col> = {
  id: col(false, true),
  profile_id: col(false),
  cycle_day: col(false),
  cycle_length: col(false),
  phase: col(false),
  next_period_in_days: col(false, true),
  mood_label: col(true),
  symptoms: col(true, true),
  last_logged_at: col(false, true),
  created_at: col(false, true),
  updated_at: col(false, true),
  date: col(true, true),
  mood: col(true),
  logged_at: col(true, true),
  flow: col(true, true),
  temperature: col(true),
  cervical_mucus: col(true),
  lh_test: col(true),
  pain_level: col(true, true),
  sexual_activity: col(true),
  contraceptive: col(true),
  energy: col(true, true),
  sleep_hours: col(true),
  notes: col(true),
  clots: col(true),
  symptom_severity: col(true),
};

const MIGRATION = readFileSync(
  join(process.cwd(), "supabase/migrations/20261204_cycle_entries_sync_repair.sql"),
  "utf8",
);

/** Columns whose NOT NULL the repair migration drops, parsed from its DDL. */
const DROPPED_NOT_NULL = new Set(
  [...MIGRATION.matchAll(/alter column (\w+) drop not null/g)].map((m) => m[1]),
);

const POST_SCHEMA: Record<string, Col> = Object.fromEntries(
  Object.entries(LIVE_SCHEMA).map(([name, c]) => [
    name,
    DROPPED_NOT_NULL.has(name) ? { ...c, nullable: true } : c,
  ]),
);

/** Every way a payload can violate the table: unknown columns, and a null
 *  (or a missing key) landing in a NOT NULL column that has no default. */
function violations(payload: Record<string, unknown>, schema: Record<string, Col>): string[] {
  const out: string[] = [];
  for (const key of Object.keys(payload)) {
    if (!(key in schema)) out.push(`unknown column: ${key}`);
  }
  for (const [name, c] of Object.entries(schema)) {
    if (!c.nullable && !c.hasDefault && (payload[name] === null || payload[name] === undefined)) {
      out.push(`${name}: null into NOT NULL with no default`);
    }
  }
  return out;
}

const day = (over: Partial<DayLog> = {}): DayLog => ({
  date: "2026-08-30",
  flow: "light",
  symptoms: ["cramps"],
  mood: null,
  energy: 3,
  pain: 2,
  sleep: null,
  temperature: null,
  mucus: null,
  lh: null,
  notes: null,
  updatedAt: null,
  ...over,
});

describe("the repair migration says what D1/D2 need", () => {
  it("drops NOT NULL on exactly the computed snapshot columns", () => {
    expect([...DROPPED_NOT_NULL].sort()).toEqual(["cycle_day", "cycle_length", "phase"]);
  });

  it("drops the one-row-per-person unique index", () => {
    expect(MIGRATION).toMatch(/drop index if exists public\.cycle_entries_profile_id_key/);
  });

  it("stands on the composite (profile_id, date) unique — the writer's conflict target", () => {
    expect(MIGRATION).toMatch(
      /create unique index if not exists cycle_entries_owner_day_key\s+on public\.cycle_entries \(profile_id, date\)/,
    );
    expect(CYCLE_CONFLICT).toBe("profile_id,date");
  });
});

describe("dayToRow payloads against the real schema", () => {
  it("a placed day carries its cycle length from the same analysis, and satisfies even the old schema", () => {
    const row = dayToRow(day(), "profile-1", { cycleDay: 12, cycleLength: 28, phase: "follicular" });
    expect(row["cycle_day"]).toBe(12);
    expect(row["cycle_length"]).toBe(28);
    expect(row["phase"]).toBe("follicular");
    expect(violations(row, LIVE_SCHEMA)).toEqual([]);
    expect(violations(row, POST_SCHEMA)).toEqual([]);
  });

  it("an unplaceable day is exactly the D1 failure on the live schema — and clean after the migration", () => {
    const row = dayToRow(day(), "profile-1", { cycleDay: null, cycleLength: null, phase: null });
    expect(row["cycle_day"]).toBeNull();
    expect(row["cycle_length"]).toBeNull();
    /* the old table refused this row on all three computed columns */
    expect(violations(row, LIVE_SCHEMA).sort()).toEqual([
      "cycle_day: null into NOT NULL with no default",
      "cycle_length: null into NOT NULL with no default",
      "phase: null into NOT NULL with no default",
    ]);
    expect(violations(row, POST_SCHEMA)).toEqual([]);
  });

  it("never invents a placement: no meta, no numbers", () => {
    const row = dayToRow(day(), "profile-1");
    expect(row["cycle_day"]).toBeNull();
    expect(row["cycle_length"]).toBeNull();
    expect(row["phase"]).toBeNull();
    expect(violations(row, POST_SCHEMA)).toEqual([]);
  });
});

describe("cycle settings travel whole (D7)", () => {
  const T1 = "2026-09-01T00:00:00.000Z";
  const T2 = "2026-09-02T00:00:00.000Z";
  const withPrefs: CycleState = {
    memory: { dismissed: {}, snoozed: {} },
    settings: {
      personalMaxPlausible: null,
      mode: "tracking",
      pause: null,
      predictionsOff: true,
      easeBeforePeriod: true,
    },
    updatedAt: T1,
  };

  it("stateToRow writes both preferences into the settings payload", () => {
    const row = stateToRow(withPrefs, "p1");
    const settings = row["settings"] as Record<string, unknown>;
    expect(settings["predictionsOff"]).toBe(true);
    expect(settings["easeBeforePeriod"]).toBe(true);
  });

  it("both preferences survive the round trip through the row", () => {
    const back = rowToState(stateToRow(withPrefs, "p1"));
    expect(back?.settings.predictionsOff).toBe(true);
    expect(back?.settings.easeBeforePeriod).toBe(true);
  });

  it("a state holding only a preference is worth a row, and sameState can see the difference", () => {
    expect(isEmptyState(withPrefs)).toBe(false);
    const without: CycleState = {
      ...withPrefs,
      settings: { personalMaxPlausible: null, mode: "tracking", pause: null },
    };
    expect(sameState(withPrefs, without)).toBe(false);
  });

  it("merge keeps the preferences from the fresher row", () => {
    const stale: CycleState = {
      memory: { dismissed: {}, snoozed: {} },
      settings: { personalMaxPlausible: null, mode: "tracking", pause: null },
      updatedAt: T1,
    };
    const fresh: CycleState = { ...withPrefs, updatedAt: T2 };
    expect(mergeState(stale, fresh).settings.predictionsOff).toBe(true);
    expect(mergeState(fresh, stale).settings.easeBeforePeriod).toBe(true);
    /* and a fresher row that turned them off wins over a stale one that had them on */
    const freshOff: CycleState = { ...stale, updatedAt: T2 };
    expect(mergeState(withPrefs, freshOff).settings.predictionsOff).toBeUndefined();
  });
});
