import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { CYCLE_CONFLICT, dayToRow } from "@/lib/cycle/cycleCloud";
import { cycleLengthOf, placeDate } from "@/lib/cycle/dayLogs";
import { analyzeCycle } from "@/lib/cycle/predict";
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

  it("drops the one-row-per-person unique constraint", () => {
    /* the live object was a UNIQUE CONSTRAINT, not an index — the file was
       corrected to the DDL actually applied (M-311 found this assertion
       still expecting the pre-correction wording, so it could never pass) */
    expect(MIGRATION).toMatch(/drop constraint if exists cycle_entries_profile_id_key/);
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

/**
 * The second legacy layer (M-311): CHECK constraints.
 *
 * The column model above could not see these either. Read from
 * pg_constraint on the live table, 2026-12-04: the phase check speaks
 * the dead snapshot model's capitalised vocabulary while the writer
 * sends the engine's lowercase phases, and the range checks cap
 * cycle_day at 45 and cycle_length at 20–45 — a veto on real bodies
 * (a 46-day average can never be written). Proven live with the
 * client's exact payload: 23514 on cycle_entries_phase_check.
 *
 * The post-migration checks are derived by parsing the alignment
 * migration's own DDL, the same discipline as the NOT NULLs above.
 */

interface Checks {
  /** Allowed phase values, or null when no phase check stands. */
  phaseIn: string[] | null;
  ranges: Record<string, { min: number; max: number | null }>;
}

/** Live cycle_entries CHECK constraints, 2026-12-04 (pg_constraint). */
const LIVE_CHECKS: Checks = {
  phaseIn: ["Menstrual", "Follicular", "Ovulation", "Luteal"],
  ranges: {
    cycle_day: { min: 1, max: 45 },
    cycle_length: { min: 20, max: 45 },
  },
};

const CHECK_MIGRATION = readFileSync(
  join(process.cwd(), "supabase/migrations/20261204_cycle_entries_check_alignment.sql"),
  "utf8",
);

const DROPPED_CHECKS = new Set(
  [...CHECK_MIGRATION.matchAll(/drop constraint if exists (\w+)/g)].map((m) => m[1]),
);

const addedPhaseIn = ((): string[] | null => {
  const m = /add constraint cycle_entries_phase_check\s+check \(phase in \(([^)]*)\)\)/.exec(
    CHECK_MIGRATION,
  );
  return m ? [...m[1].matchAll(/'([^']+)'/g)].map((g) => g[1]) : null;
})();

const addedFloor = (name: string): number | null => {
  const m = new RegExp(`add constraint ${name}\\s+check \\(\\w+ >= (\\d+)\\)`).exec(CHECK_MIGRATION);
  return m ? Number(m[1]) : null;
};

const POST_CHECKS: Checks = {
  phaseIn: DROPPED_CHECKS.has("cycle_entries_phase_check") ? addedPhaseIn : LIVE_CHECKS.phaseIn,
  ranges: Object.fromEntries(
    Object.entries(LIVE_CHECKS.ranges).map(([column, r]) => {
      const name = `cycle_entries_${column}_check`;
      if (!DROPPED_CHECKS.has(name)) return [column, r];
      const floor = addedFloor(name);
      return [column, floor === null ? r : { min: floor, max: null }];
    }),
  ),
};

/** Every way a payload can violate the CHECK constraints: a phase the
 *  check doesn't speak, or a number outside a checked range. Nulls pass
 *  CHECKs — that is what made the M-305 unplaceable-day fix work. */
function checkViolations(payload: Record<string, unknown>, checks: Checks): string[] {
  const out: string[] = [];
  const phase = payload["phase"];
  if (typeof phase === "string" && checks.phaseIn && !checks.phaseIn.includes(phase)) {
    out.push(`phase: '${phase}' violates cycle_entries_phase_check`);
  }
  for (const [column, r] of Object.entries(checks.ranges)) {
    const v = payload[column];
    if (typeof v === "number" && (v < r.min || (r.max !== null && v > r.max))) {
      out.push(`${column}: ${v} violates cycle_entries_${column}_check`);
    }
  }
  return out;
}

describe("the alignment migration says what M-311 needs", () => {
  it("drops exactly the three legacy checks", () => {
    expect([...DROPPED_CHECKS].sort()).toEqual([
      "cycle_entries_cycle_day_check",
      "cycle_entries_cycle_length_check",
      "cycle_entries_phase_check",
    ]);
  });

  it("re-states the phase check in the writer's own vocabulary", () => {
    expect(POST_CHECKS.phaseIn).toEqual(["menstrual", "follicular", "ovulation", "luteal"]);
  });

  it("keeps a sanity floor and drops the ceilings that veto real cycles", () => {
    expect(POST_CHECKS.ranges["cycle_day"]).toEqual({ min: 1, max: null });
    expect(POST_CHECKS.ranges["cycle_length"]).toEqual({ min: 1, max: null });
  });
});

describe("dayToRow payloads against the CHECK constraints", () => {
  it("every phase the engine writes is refused by the live check — and clean after alignment", () => {
    for (const phase of ["menstrual", "follicular", "ovulation", "luteal"] as const) {
      const row = dayToRow(day(), "profile-1", { cycleDay: 12, cycleLength: 28, phase });
      expect(checkViolations(row, LIVE_CHECKS)).toEqual([
        `phase: '${phase}' violates cycle_entries_phase_check`,
      ]);
      expect(checkViolations(row, POST_CHECKS)).toEqual([]);
    }
  });

  it("a 46-day average cycle is refused live on its length (and its 46th day) — and clean after alignment", () => {
    const row = dayToRow(day(), "profile-1", { cycleDay: 46, cycleLength: 46, phase: "luteal" });
    const live = checkViolations(row, LIVE_CHECKS);
    expect(live).toContain("cycle_length: 46 violates cycle_entries_cycle_length_check");
    expect(live).toContain("cycle_day: 46 violates cycle_entries_cycle_day_check");
    expect(checkViolations(row, POST_CHECKS)).toEqual([]);
  });

  it("an unplaceable day passes the checks on both schemas (nulls pass CHECKs)", () => {
    const row = dayToRow(day(), "profile-1", { cycleDay: null, cycleLength: null, phase: null });
    expect(checkViolations(row, LIVE_CHECKS)).toEqual([]);
    expect(checkViolations(row, POST_CHECKS)).toEqual([]);
  });

  it("the real writer path — analysis, placement, payload — is refused live and clean after alignment", () => {
    const analysis = analyzeCycle(
      [{ id: "p1", start: "2026-08-02", end: "2026-08-06", flow: "medium", notes: null }],
      "2026-08-30",
      { expecting: true },
    );
    const placement = placeDate(analysis, "2026-08-30");
    expect(placement).not.toBeNull();
    const row = dayToRow(day({ date: "2026-08-30" }), "profile-1", {
      cycleDay: placement?.cycleDay ?? null,
      cycleLength: placement ? cycleLengthOf(analysis) : null,
      phase: placement?.phase ?? null,
    });
    expect(checkViolations(row, LIVE_CHECKS)).toEqual([
      `phase: '${placement?.phase}' violates cycle_entries_phase_check`,
    ]);
    expect(checkViolations(row, POST_CHECKS)).toEqual([]);
  });
});
