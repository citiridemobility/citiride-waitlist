-- Referral programme for CitiRide waitlist entries.
-- Every entry gets a durable unique code; a later entry can optionally credit
-- an existing code through referred_by_code.

begin;

create extension if not exists "pgcrypto";

alter table public.waitlist_entries
  add column if not exists referral_code text,
  add column if not exists referred_by_code text;

create or replace function public.assign_waitlist_referral_code()
returns trigger
language plpgsql
as $$
declare
  candidate text;
begin
  if new.referral_code is null or length(trim(new.referral_code)) = 0 then
    loop
      candidate := 'CR' || upper(substr(encode(gen_random_bytes(6), 'hex'), 1, 10));
      exit when not exists (
        select 1
        from public.waitlist_entries
        where referral_code = candidate
      );
    end loop;
    new.referral_code := candidate;
  else
    new.referral_code := upper(trim(new.referral_code));
  end if;

  if new.referred_by_code is not null then
    new.referred_by_code := nullif(upper(trim(new.referred_by_code)), '');
  end if;

  if new.referred_by_code is not null
    and new.referred_by_code = new.referral_code then
    raise exception 'A waitlist entry cannot refer itself.';
  end if;

  return new;
end;
$$;

drop trigger if exists assign_waitlist_referral_code_before_write
  on public.waitlist_entries;
create trigger assign_waitlist_referral_code_before_write
  before insert or update of referral_code, referred_by_code
  on public.waitlist_entries
  for each row
  execute function public.assign_waitlist_referral_code();

-- Backfill historical registrations before making the code mandatory.
update public.waitlist_entries
set referral_code = 'CR' || upper(substr(encode(digest(id::text, 'sha256'), 'hex'), 1, 10))
where referral_code is null or length(trim(referral_code)) = 0;

alter table public.waitlist_entries
  alter column referral_code set not null;

create unique index if not exists waitlist_entries_referral_code_idx
  on public.waitlist_entries (referral_code);

create index if not exists waitlist_entries_referred_by_code_idx
  on public.waitlist_entries (referred_by_code)
  where referred_by_code is not null;

alter table public.waitlist_entries
  drop constraint if exists waitlist_entries_referred_by_code_fkey;
alter table public.waitlist_entries
  add constraint waitlist_entries_referred_by_code_fkey
  foreign key (referred_by_code)
  references public.waitlist_entries (referral_code)
  on update cascade
  on delete set null;

create or replace view public.waitlist_referral_leaderboard as
select
  owner.id,
  owner.first_name,
  owner.last_name,
  owner.category,
  owner.referral_code,
  count(referral.id)::integer as referral_count,
  count(referral.id)::integer as referral_points
from public.waitlist_entries as owner
left join public.waitlist_entries as referral
  on referral.referred_by_code = owner.referral_code
group by
  owner.id,
  owner.first_name,
  owner.last_name,
  owner.category,
  owner.referral_code;

comment on column public.waitlist_entries.referral_code is
  'Unique CitiRide waitlist referral code assigned to each entrant.';
comment on column public.waitlist_entries.referred_by_code is
  'Referral code that credited this entrant, when supplied at registration.';
comment on view public.waitlist_referral_leaderboard is
  'Referral count and one-point-per-referral leaderboard for waitlist entrants.';

commit;
