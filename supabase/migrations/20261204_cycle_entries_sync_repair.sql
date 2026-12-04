-- Cycle daily-log sync repair (M-305; audit 2026-12-04, defects D1 + D2).
--
-- The live `cycle_entries` table still carries the legacy snapshot model's
-- shape: one row was meant to hold computed facts about a whole cycle, so
-- `cycle_day`, `cycle_length` and `phase` are NOT NULL with no default, and
-- a UNIQUE index on `profile_id` alone caps every person at one row ever.
-- The current writer treats the table as what it is — a raw daily log, one
-- row per (profile_id, date) — and cannot always supply those computed
-- facts: a day logged before any period exists has no honest cycle_day,
-- cycle_length or phase. Every day-log push therefore failed, forever,
-- for everyone (verified live 2026-12-04: cycle_entries held 0 rows across
-- all profiles while cycle_periods synced fine).
--
--   1. The three computed columns become nullable. The writer now sends
--      real values whenever the day can be placed in a cycle (from the
--      same analysis that places it), and null — the honest record — when
--      it cannot. Nothing is backfilled and no value is invented.
--   2. The one-row-per-person unique index is dropped. The composite
--      unique on (profile_id, date) — the writer's actual conflict target —
--      already exists on live as cycle_entries_owner_day_key; it is
--      re-asserted here so this migration is self-contained.
--
-- No new table, no new column, no data rewritten: the erase function
-- already deletes cycle_entries rows by profile_id, so no erase
-- restatement is needed.
--
-- Run once in the Supabase SQL editor. Safe to re-run.

-- ---------------------------------------------------------------------------
-- 1. computed snapshot columns become nullable
-- ---------------------------------------------------------------------------
alter table public.cycle_entries alter column cycle_day drop not null;
alter table public.cycle_entries alter column cycle_length drop not null;
alter table public.cycle_entries alter column phase drop not null;

-- ---------------------------------------------------------------------------
-- 2. one row per person per day — not one row per person, ever
-- ---------------------------------------------------------------------------
alter table public.cycle_entries drop constraint if exists cycle_entries_profile_id_key;

create unique index if not exists cycle_entries_owner_day_key
  on public.cycle_entries (profile_id, date);
