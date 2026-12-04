-- Cycle daily-log check alignment (M-311; follow-up to M-305).
--
-- M-305 repaired the writer and dropped the NOT NULLs that refused every
-- unplaceable day — but the live `cycle_entries` table carries a second
-- legacy layer nobody had read: CHECK constraints from the old snapshot
-- schema, proven live 2026-12-04 against the real table (pg_constraint):
--
--   cycle_entries_phase_check        phase in ('Menstrual', 'Follicular',
--                                    'Ovulation', 'Luteal')  — capitalised
--   cycle_entries_cycle_day_check    cycle_day between 1 and 45
--   cycle_entries_cycle_length_check cycle_length between 20 and 45
--
-- The writer sends the engine's own vocabulary — phase is lowercase
-- ('menstrual', 'follicular', 'ovulation', 'luteal') — so EVERY placed
-- day's upsert died on a 23514 check violation even after M-305 landed
-- (proven live: the client's exact payload is refused on
-- cycle_entries_phase_check; the capitalised twin is accepted). And the
-- range checks veto real bodies outright: a 46-day average cycle — a
-- rhythm the variability research (2026-12-04) treats as ordinary — can
-- never be written, nor can its 46th day.
--
--   1. The phase check is re-stated in the writer's vocabulary. The
--      column stays guarded against garbage; it just speaks the same
--      language as the only writer it has.
--   2. The range checks keep their sanity floor (>= 1) and lose the
--      ceilings that veto real cycles. A person's own plausible ceiling
--      lives in their settings (personalMaxPlausible), not in a global
--      table constraint written for a dead snapshot model.
--
-- No new table, no new column, no data rewritten: the erase function
-- already deletes cycle_entries rows by profile_id, so no erase
-- restatement is needed.
--
-- Run once in the Supabase SQL editor. Safe to re-run.

-- ---------------------------------------------------------------------------
-- 1. phase check, in the writer's vocabulary
-- ---------------------------------------------------------------------------
alter table public.cycle_entries drop constraint if exists cycle_entries_phase_check;

alter table public.cycle_entries add constraint cycle_entries_phase_check
  check (phase in ('menstrual', 'follicular', 'ovulation', 'luteal'));

-- ---------------------------------------------------------------------------
-- 2. range checks: sanity floor stays, the 45/20-45 ceilings go
-- ---------------------------------------------------------------------------
alter table public.cycle_entries drop constraint if exists cycle_entries_cycle_day_check;

alter table public.cycle_entries add constraint cycle_entries_cycle_day_check
  check (cycle_day >= 1);

alter table public.cycle_entries drop constraint if exists cycle_entries_cycle_length_check;

alter table public.cycle_entries add constraint cycle_entries_cycle_length_check
  check (cycle_length >= 1);
