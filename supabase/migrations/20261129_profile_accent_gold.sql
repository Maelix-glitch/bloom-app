-- M-271: the profile accent constraint learns "gold" (owner report
-- 2026-11-29: on his other account, editing name / handle / bio in the
-- profile editor never saved).
--
-- The break: M-225 retired the "violet" accent in the client —
-- normalizeAccent (src/lib/profile/types.ts) maps a stored "violet" to
-- "gold", and BLOOM_ACCENTS is gold / sky / amber / sage / rose. The
-- database never got the same news: profiles_accent_allowed (added in
-- 20260828_profile_identity_stories.sql) still permits violet and forbids
-- gold. Every editor save writes the accent the client resolved, so an
-- account whose row still holds "violet" sends accent = 'gold' on every
-- save and the whole UPDATE dies on the check constraint (23514) — name,
-- handle and bio are lost with it, behind a generic "Couldn't save that
-- just now." Accounts already on sage / rose / amber / sky were never
-- touched by this, which is why editing worked on some accounts and not
-- on others (live census at the fix: 4 of 6 rows still held "violet",
-- including both of the owner's accounts).
--
-- The fix is the constraint learning the client's real set, and the
-- stored rows taking the same migration the client already applies on
-- read: violet rows become gold, so what is stored is what the app shows.

alter table public.profiles
  drop constraint if exists profiles_accent_allowed;

update public.profiles
   set accent = 'gold'
 where accent = 'violet';

alter table public.profiles
  add constraint profiles_accent_allowed
  check (accent in ('gold', 'sky', 'amber', 'sage', 'rose'));
