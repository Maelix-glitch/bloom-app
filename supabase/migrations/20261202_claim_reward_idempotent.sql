-- Bloom — claim_reward() made idempotent: a replay returns the claim.
--
-- Claiming is a single tap, but the answer can be lost — a timeout, a
-- dropped connection — after the assignment has already flipped from
-- 'published' to 'claimed'. The member taps again and the original
-- definition (20260826_reward_delivery.sql, the only definition of
-- this function) answered 42501 "not available", which reads as a
-- failure for a claim that in fact succeeded.
--
-- This restatement changes exactly one behaviour: when the caller's
-- own assignment for the reward is already in state 'claimed', the
-- function returns the existing row — the reward's id and title,
-- 'claimed', and the assignment's ORIGINAL claimed_at — instead of
-- raising. Everything else is the 20260826 definition verbatim: the
-- published-state claim path, the grants, security definer and
-- search_path are unchanged.
--
-- A claim still creates exactly one claim: the assignment row flips
-- published → claimed once, under the item row lock, and the replay
-- path above is read-only — it never writes a second claimed_at.
--
-- NOT APPLIED to the live project by this file's existence:
-- migrations ship in the repo and are applied with the owner's
-- approval.

create or replace function public.claim_reward(p_reward_id uuid)
returns table (
  id uuid,
  title text,
  delivery_state text,
  claimed_at timestamptz
)
language plpgsql
security definer
set search_path = public
as $$
declare
  selected public.reward_items;
  already_title text;
  already_claimed_at timestamptz;
begin
  -- Idempotent replay: this caller already claimed this reward. Hand
  -- back the original result — the stored claimed_at, not now() — so
  -- a retried claim reads as the success it was.
  select item.title, assignment.claimed_at
  into already_title, already_claimed_at
  from public.reward_items item
  join public.reward_assignments assignment on assignment.reward_id = item.id
  where item.id = p_reward_id
    and assignment.user_id = auth.uid()
    and assignment.state = 'claimed';

  if found then
    return query select p_reward_id, already_title, 'claimed'::text, already_claimed_at;
    return;
  end if;

  select item.* into selected
  from public.reward_items item
  join public.reward_assignments assignment on assignment.reward_id = item.id
  where item.id = p_reward_id
    and assignment.user_id = auth.uid()
    and assignment.state = 'published'
    and item.state = 'published'
    and (item.publish_at is null or item.publish_at <= now())
    and (item.expires_at is null or item.expires_at > now())
  for update of item;

  if not found then
    raise exception using
      errcode = '42501',
      message = 'This reward is not available to the current user.';
  end if;

  update public.reward_assignments assignment
  set state = 'claimed', claimed_at = now()
  where assignment.reward_id = p_reward_id
    and assignment.user_id = auth.uid()
    and assignment.state = 'published';

  return query
  select selected.id, selected.title, 'claimed'::text, now();
end;
$$;

revoke all on function public.claim_reward(uuid) from public, anon;
grant execute on function public.claim_reward(uuid) to authenticated;
