-- Cycle account-level enablement (M-308, cycle rebuild phase 3; audit D5).
--
-- Until now, whether cycle tracking is ON for a person existed only on
-- the device that switched it on (localStorage) plus an onboarding doc:
-- cycle_state got a row only when the check-in memory or a setting was
-- worth syncing (the isEmptyState design), so a fresh device could not
-- learn "this account tracks its cycle" from the account itself.
--
-- Two columns on the existing one-row-per-person table:
--
--   cycle_state.enabled     the account-level truth: cycle tracking is
--                           on for this person. Written through the
--                           existing state sync path; a state carrying
--                           enabled = true is never "empty", so the row
--                           is created at enablement time.
--   cycle_state.enabled_at  when tracking was switched on (the
--                           onboarding doc's stamp, carried across).
--
-- Both are additive and defaulted, so existing rows are untouched, and
-- the client degrades exactly like the missing-table path until this
-- has run (periodCloud treats a missing-column answer the same way).
--
-- Run once in the Supabase SQL editor. Safe to re-run.
-- NOT applied by the build — the parent applies migrations live.

alter table public.cycle_state
  add column if not exists enabled boolean not null default false;

alter table public.cycle_state
  add column if not exists enabled_at timestamptz;
