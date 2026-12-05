-- Bloom — refund revocation: money back means the entitlement ends.
--
-- The gap (M-326, found by auditing the billing function against a
-- paywall-bypass checklist): the webhook honoured money arriving
-- (payment.captured, subscription.charged) and lifecycle changes
-- (cancelled, halted, expired) — but a REFUND was invisible to it.
-- A member could be refunded in full at Razorpay and keep Premium
-- and every credit the payment granted, forever: the word "refund"
-- appeared nowhere in the billing function.
--
-- This migration adds the reverse of activate_subscription():
--
--   revoke_refunded_payment(p_user_id, p_plan, p_refunded_at, p_ref)
--
-- called by the billing webhook ONLY after a verified
-- refund.processed (or a lost dispute) whose payment the mapper
-- attributed to a Bloom purchase and whose live entitlement row
-- still carries that purchase's provider id. It:
--
--   · ends the entitlement at the refund instant — status
--     'cancelled' with current_period_end = the refund time, so
--     billing_effective_tier() reads the member as free from that
--     moment (a cancelled row stays live only until its period
--     end, and the period end IS the refund time);
--   · claws back the credit grant the payment produced — bounded
--     by the tier allowance (one activation never grants more
--     than the allowance: it tops UP TO it), deducted from the
--     balance with a hard floor at zero, and resets
--     monthly_allowance to the free allowance;
--   · ledgers the clawback in ai_credit_ledger with reason
--     'refund_clawback' and ref = the refund (or dispute) id, and
--     returns (clawed, shortfall, already): the shortfall is the
--     part of the grant already spent and therefore unrecoverable,
--     which the caller logs — never silently dropped.
--
-- Idempotency is per REFUND, not per delivery: the caller already
-- dedupes verbatim re-deliveries by raw-body hash
-- (billing_webhook_events), but the same refund can legitimately
-- surface under a second delivery with a different body — so this
-- function checks the ledger for an existing 'refund_clawback'
-- row under p_ref and answers already = true without writing
-- anything. A duplicate refund event can never double-claw.
--
-- No new table is created, so no erase restatement is owed: the
-- only rows written land in subscriptions and ai_credit_ledger,
-- both already covered by erase_my_data(). The function is
-- SERVICE ROLE ONLY, like every entitlement writer.

create or replace function public.revoke_refunded_payment(
  p_user_id uuid,
  p_plan text,
  p_refunded_at timestamptz,
  p_ref text
)
returns table (clawed integer, shortfall integer, already boolean)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_allowance integer;
  v_free_allowance integer;
  v_balance integer;
  v_claw integer;
begin
  if p_user_id is null then
    raise exception 'revoke_refunded_payment() needs a user id';
  end if;
  if p_plan not in ('premium', 'premium_plus') then
    raise exception 'revoke_refunded_payment() plan must be premium or premium_plus';
  end if;
  if p_ref is null or p_ref = '' then
    raise exception 'revoke_refunded_payment() needs the refund ref';
  end if;

  /* One clawback per refund, however many times it is delivered. */
  if exists (
    select 1 from public.ai_credit_ledger
    where reason = 'refund_clawback' and ref = p_ref
  ) then
    return query select 0, 0, true;
    return;
  end if;

  v_allowance := public.billing_tier_allowance(p_plan);
  v_free_allowance := public.billing_tier_allowance('free');

  /* End the entitlement at the refund instant. */
  update public.subscriptions
  set status = 'cancelled',
      current_period_end = coalesce(p_refunded_at, now()),
      cancel_at_period_end = false,
      updated_at = now()
  where user_id = p_user_id;

  /* Claw the grant back, floored at zero: the balance can never
     go negative (the table's own check would refuse it anyway),
     and what was already spent is reported as the shortfall. */
  select balance into v_balance
  from public.ai_credit_balances
  where user_id = p_user_id;
  if not found then
    v_balance := 0;
  end if;
  v_claw := least(v_balance, v_allowance);

  if v_claw > 0 then
    update public.ai_credit_balances
    set balance = balance - v_claw,
        monthly_allowance = v_free_allowance,
        updated_at = now()
    where user_id = p_user_id
    returning balance into v_balance;
    insert into public.ai_credit_ledger (user_id, delta, reason, balance_after, ref)
    values (p_user_id, -v_claw, 'refund_clawback', v_balance, p_ref);
  else
    update public.ai_credit_balances
    set monthly_allowance = v_free_allowance,
        updated_at = now()
    where user_id = p_user_id;
  end if;

  return query select v_claw, v_allowance - v_claw, false;
end;
$$;

comment on function public.revoke_refunded_payment(uuid, text, timestamptz, text) is
  'Ends a refunded payment''s entitlement at the refund instant and claws back its credit grant (floored at zero, shortfall returned), ledgered per refund id so a duplicate refund event is a no-op. SERVICE ROLE ONLY — called by the billing webhook after a verified refund.processed or lost dispute.';

revoke all on function public.revoke_refunded_payment(uuid, text, timestamptz, text) from public;
revoke all on function public.revoke_refunded_payment(uuid, text, timestamptz, text) from authenticated;
grant execute on function public.revoke_refunded_payment(uuid, text, timestamptz, text) to service_role;
