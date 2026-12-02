-- Bloom — billing idempotency keys: one intent, one provider object.
--
-- A checkout tap can be retried by the network, the browser or the
-- member while the first attempt is still in flight — and without a
-- key, every retry asks Razorpay for a NEW subscription or order, so
-- one intent becomes several provider objects. This table is the
-- billing function's claim-and-replay ledger for that problem:
--
--   · The client mints one key per purchase INTENT (per tier+period,
--     per cancel) and sends it with every retry of that intent.
--   · The function claims the key for the signed-in user BEFORE it
--     runs the handler: the claim row lands with a NULL
--     response_status (in flight). A second request with the same
--     key finds the claim and is answered 409 in_progress — it never
--     reaches the provider.
--   · When the handler finishes with a status under 500, the claim
--     is completed with that status and body; a later retry replays
--     the stored response verbatim instead of running again.
--   · A status of 500 or more DELETES the claim: a transient failure
--     never poisons a key, so the same intent can be retried for
--     real once the provider or the server recovers.
--
-- The unique (user_id, idempotency_key) pair is the whole race
-- story: two concurrent first attempts cannot both insert, and the
-- loser re-reads the winner's row and follows the same rules.
--
-- This table is service-role only, like billing_plans: RLS is on,
-- there are NO client policies, and every client grant is revoked —
-- the billing edge function (service role) is the only reader or
-- writer. A key is meaningless across users, so the caller's own id
-- is part of the unique pair, never trusted from the request body.
--
-- Erasure: billing_idempotency_keys.user_id is a per-person column,
-- so erase_my_data() owes it a delete — restated in the companion
-- 20261202_billing_idempotency_erase.sql.
--
-- NOT APPLIED to the live project by this file's existence:
-- migrations ship in the repo and are applied with the owner's
-- approval, and the billing function must be redeployed with the
-- idempotency layer before any of this is live. Until the table
-- lands, the function's lookups fail and it runs keyed requests
-- bare (logged) — today's behaviour, never a fabricated replay.

-- ---------------------------------------------------------------------------
-- billing_idempotency_keys — the claim-and-replay ledger
-- ---------------------------------------------------------------------------
create table if not exists public.billing_idempotency_keys (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  idempotency_key text not null,
  action text not null,
  response_status int,
  response_body jsonb,
  created_at timestamptz not null default now(),
  unique (user_id, idempotency_key)
);

comment on table public.billing_idempotency_keys is
  'Claim-and-replay ledger for billing intents: one row per (user_id, idempotency_key); response_status is NULL while the first attempt is in flight, and a completed row replays its stored response instead of creating a second provider object. Service role only — written and read exclusively by the billing edge function.';

alter table public.billing_idempotency_keys enable row level security;

revoke all on public.billing_idempotency_keys from anon;
revoke all on public.billing_idempotency_keys from authenticated;
revoke all on public.billing_idempotency_keys from public;
grant select, insert, update, delete on public.billing_idempotency_keys to service_role;
