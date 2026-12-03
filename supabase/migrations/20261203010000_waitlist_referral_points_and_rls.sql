-- Applies after 20261203000000_waitlist_referrals.sql.
-- This migration changes access controls and referral scoring only. It does
-- not delete or modify existing waitlist registrations.

begin;

-- A valid referral is a successful waitlist entry that was saved with an
-- existing referrer's code. Each such entry awards the referrer 50 points.
create or replace view public.waitlist_referral_leaderboard as
select
  owner.id,
  owner.first_name,
  owner.last_name,
  owner.category,
  owner.referral_code,
  count(referral.id)::integer as referral_count,
  (count(referral.id) * 50)::integer as referral_points
from public.waitlist_entries as owner
left join public.waitlist_entries as referral
  on referral.referred_by_code = owner.referral_code
group by
  owner.id,
  owner.first_name,
  owner.last_name,
  owner.category,
  owner.referral_code;

-- Waitlist/referral data is accessed only through the server API, which uses
-- the Supabase service-role key. Browser roles cannot read or alter it.
alter table public.waitlist_entries enable row level security;

revoke all on table public.waitlist_entries from anon, authenticated;
grant usage on schema public to service_role;
grant select, insert, update, delete on table public.waitlist_entries
  to service_role;

drop policy if exists "Allow public waitlist registrations"
  on public.waitlist_entries;
drop policy if exists "Service role manages waitlist entries"
  on public.waitlist_entries;
create policy "Service role manages waitlist entries"
  on public.waitlist_entries
  for all
  to service_role
  using (true)
  with check (true);

-- Security invoker mode makes the view obey the caller's table permissions
-- and RLS policies. It is not exposed to anon/authenticated roles.
alter view public.waitlist_referral_leaderboard
  set (security_invoker = true);
revoke all on table public.waitlist_referral_leaderboard
  from anon, authenticated;
grant select on table public.waitlist_referral_leaderboard to service_role;

comment on view public.waitlist_referral_leaderboard is
  'Referral count and 50 points per valid referral for waitlist entrants.';

commit;
