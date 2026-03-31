create extension if not exists pgcrypto;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'pool_visibility') then
    create type pool_visibility as enum ('public', 'private');
  end if;

  if not exists (select 1 from pg_type where typname = 'member_role') then
    create type member_role as enum ('owner', 'admin', 'member');
  end if;

  if not exists (select 1 from pg_type where typname = 'fixture_status') then
    create type fixture_status as enum ('upcoming', 'live', 'final');
  end if;

  if not exists (select 1 from pg_type where typname = 'market_type') then
    create type market_type as enum ('1x2', 'exact_score');
  end if;

  if not exists (select 1 from pg_type where typname = 'challenge_status') then
    create type challenge_status as enum ('pending', 'approved', 'rejected');
  end if;

  if not exists (select 1 from pg_type where typname = 'ledger_entry_type') then
    create type ledger_entry_type as enum (
      'seed_credits',
      'bet_stake',
      'bet_payout',
      'challenge_reward',
      'admin_adjustment'
    );
  end if;
end $$;

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null,
  avatar_url text,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.tournaments (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  season text not null,
  location text,
  phase text,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.pools (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text,
  visibility pool_visibility not null default 'private',
  invite_code text not null unique,
  owner_profile_id uuid not null references public.profiles (id) on delete restrict,
  tournament_id uuid not null references public.tournaments (id) on delete cascade,
  bonus_policy text,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.pool_members (
  pool_id uuid not null references public.pools (id) on delete cascade,
  profile_id uuid not null references public.profiles (id) on delete cascade,
  role member_role not null default 'member',
  starting_credits integer not null default 1000 check (starting_credits = 1000),
  current_credits integer not null default 1000,
  challenge_credits_earned integer not null default 0 check (challenge_credits_earned between 0 and 500),
  wins integer not null default 0,
  joined_at timestamptz not null default timezone('utc', now()),
  primary key (pool_id, profile_id)
);

create table if not exists public.pool_invites (
  id uuid primary key default gen_random_uuid(),
  pool_id uuid not null references public.pools (id) on delete cascade,
  code text not null unique,
  created_by uuid not null references public.profiles (id) on delete cascade,
  expires_at timestamptz,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.fixtures (
  id uuid primary key default gen_random_uuid(),
  external_fixture_id text unique,
  tournament_id uuid not null references public.tournaments (id) on delete cascade,
  kickoff_at timestamptz not null,
  status fixture_status not null default 'upcoming',
  home_team text not null,
  away_team text not null,
  venue text,
  home_score integer,
  away_score integer,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.fixture_markets (
  id uuid primary key default gen_random_uuid(),
  fixture_id uuid not null references public.fixtures (id) on delete cascade,
  market_type market_type not null,
  option_code text not null,
  option_label text not null,
  multiplier numeric(8, 2) not null check (multiplier > 1),
  max_stake integer not null check (max_stake > 0),
  closes_at timestamptz not null,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.bets (
  id uuid primary key default gen_random_uuid(),
  pool_id uuid not null references public.pools (id) on delete cascade,
  fixture_id uuid not null references public.fixtures (id) on delete cascade,
  profile_id uuid not null references public.profiles (id) on delete cascade,
  market_type market_type not null,
  selection_code text not null,
  stake integer not null check (stake > 0),
  multiplier_snapshot numeric(8, 2) not null check (multiplier_snapshot > 1),
  status text not null default 'open' check (status in ('open', 'won', 'lost')),
  payout integer not null default 0,
  placed_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.bet_settlements (
  id uuid primary key default gen_random_uuid(),
  bet_id uuid not null unique references public.bets (id) on delete cascade,
  fixture_id uuid not null references public.fixtures (id) on delete cascade,
  result_code text not null,
  payout integer not null default 0,
  settled_by uuid references public.profiles (id) on delete set null,
  notes text,
  settled_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.challenge_templates (
  id uuid primary key default gen_random_uuid(),
  pool_id uuid not null references public.pools (id) on delete cascade,
  title text not null,
  description text,
  reward_credits integer not null check (reward_credits > 0 and reward_credits <= 500),
  verification_mode text not null default 'proof_upload_and_vote',
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.challenge_submissions (
  id uuid primary key default gen_random_uuid(),
  pool_id uuid not null references public.pools (id) on delete cascade,
  challenge_template_id uuid not null references public.challenge_templates (id) on delete cascade,
  profile_id uuid not null references public.profiles (id) on delete cascade,
  title text not null,
  proof_path text not null,
  reward_credits integer not null check (reward_credits > 0 and reward_credits <= 500),
  status challenge_status not null default 'pending',
  submitted_at timestamptz not null default timezone('utc', now()),
  approved_at timestamptz
);

create table if not exists public.challenge_votes (
  submission_id uuid not null references public.challenge_submissions (id) on delete cascade,
  profile_id uuid not null references public.profiles (id) on delete cascade,
  approved boolean not null,
  voted_at timestamptz not null default timezone('utc', now()),
  primary key (submission_id, profile_id)
);

create table if not exists public.credit_ledger (
  id uuid primary key default gen_random_uuid(),
  pool_id uuid not null references public.pools (id) on delete cascade,
  profile_id uuid not null references public.profiles (id) on delete cascade,
  bet_id uuid references public.bets (id) on delete set null,
  challenge_submission_id uuid references public.challenge_submissions (id) on delete set null,
  entry_type ledger_entry_type not null,
  amount integer not null,
  note text not null,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.admin_actions_audit (
  id uuid primary key default gen_random_uuid(),
  pool_id uuid not null references public.pools (id) on delete cascade,
  actor_profile_id uuid not null references public.profiles (id) on delete cascade,
  action text not null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1))
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

create or replace function public.refresh_pool_member_balance()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  target_pool_id uuid;
  target_profile_id uuid;
begin
  target_pool_id := coalesce(new.pool_id, old.pool_id);
  target_profile_id := coalesce(new.profile_id, old.profile_id);

  update public.pool_members
  set current_credits = coalesce((
    select sum(amount)
    from public.credit_ledger
    where pool_id = target_pool_id
      and profile_id = target_profile_id
  ), 0)
  where pool_id = target_pool_id
    and profile_id = target_profile_id;

  return coalesce(new, old);
end;
$$;

drop trigger if exists refresh_pool_member_balance_trigger on public.credit_ledger;
create trigger refresh_pool_member_balance_trigger
  after insert or update or delete on public.credit_ledger
  for each row execute procedure public.refresh_pool_member_balance();

create or replace function public.seed_member_credits()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.credit_ledger (
    pool_id,
    profile_id,
    entry_type,
    amount,
    note
  )
  values (
    new.pool_id,
    new.profile_id,
    'seed_credits',
    new.starting_credits,
    'Startsaldo voor nieuwe deelnemer'
  );

  return new;
end;
$$;

drop trigger if exists seed_member_credits_trigger on public.pool_members;
create trigger seed_member_credits_trigger
  after insert on public.pool_members
  for each row execute procedure public.seed_member_credits();

create or replace function public.required_challenge_approvals(target_pool_id uuid, submitter_id uuid)
returns integer
language sql
stable
as $$
  select case
    when count(*) filter (where profile_id <> submitter_id) <= 0 then 0
    else ceil((count(*) filter (where profile_id <> submitter_id)) / 2.0)::integer
  end
  from public.pool_members
  where pool_id = target_pool_id
$$;

create or replace function public.approve_challenge_if_threshold_met(target_submission_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  submission_record public.challenge_submissions%rowtype;
  approval_count integer;
  required_approvals integer;
  total_challenge_credits integer;
begin
  select *
  into submission_record
  from public.challenge_submissions
  where id = target_submission_id;

  if submission_record.id is null then
    raise exception 'Challenge submission % does not exist', target_submission_id;
  end if;

  select count(*)
  into approval_count
  from public.challenge_votes
  where submission_id = target_submission_id
    and approved is true;

  required_approvals := public.required_challenge_approvals(
    submission_record.pool_id,
    submission_record.profile_id
  );

  select coalesce(sum(amount), 0)
  into total_challenge_credits
  from public.credit_ledger
  where pool_id = submission_record.pool_id
    and profile_id = submission_record.profile_id
    and entry_type = 'challenge_reward';

  if approval_count >= required_approvals
     and total_challenge_credits + submission_record.reward_credits <= 500
     and submission_record.status = 'pending' then
    update public.challenge_submissions
    set status = 'approved',
        approved_at = timezone('utc', now())
    where id = target_submission_id;

    insert into public.credit_ledger (
      pool_id,
      profile_id,
      challenge_submission_id,
      entry_type,
      amount,
      note
    )
    values (
      submission_record.pool_id,
      submission_record.profile_id,
      submission_record.id,
      'challenge_reward',
      submission_record.reward_credits,
      'Challenge reward toegekend na voldoende goedkeuring'
    );

    update public.pool_members
    set challenge_credits_earned = least(challenge_credits_earned + submission_record.reward_credits, 500)
    where pool_id = submission_record.pool_id
      and profile_id = submission_record.profile_id;
  end if;
end;
$$;

create or replace view public.pool_leaderboard as
select
  pm.pool_id,
  pm.profile_id,
  p.full_name,
  pm.role,
  coalesce(sum(cl.amount), 0) as current_credits,
  pm.challenge_credits_earned,
  pm.wins
from public.pool_members pm
join public.profiles p on p.id = pm.profile_id
left join public.credit_ledger cl
  on cl.pool_id = pm.pool_id
 and cl.profile_id = pm.profile_id
group by pm.pool_id, pm.profile_id, p.full_name, pm.role, pm.challenge_credits_earned, pm.wins;

alter table public.profiles enable row level security;
alter table public.pools enable row level security;
alter table public.pool_members enable row level security;
alter table public.pool_invites enable row level security;
alter table public.fixtures enable row level security;
alter table public.fixture_markets enable row level security;
alter table public.bets enable row level security;
alter table public.bet_settlements enable row level security;
alter table public.challenge_templates enable row level security;
alter table public.challenge_submissions enable row level security;
alter table public.challenge_votes enable row level security;
alter table public.credit_ledger enable row level security;
alter table public.admin_actions_audit enable row level security;

create policy "profiles are viewable by the owner"
on public.profiles
for select
using (auth.uid() = id);

create policy "profiles are updateable by the owner"
on public.profiles
for update
using (auth.uid() = id);

create policy "members can read pools they belong to or public pools"
on public.pools
for select
using (
  visibility = 'public'
  or exists (
    select 1
    from public.pool_members pm
    where pm.pool_id = id
      and pm.profile_id = auth.uid()
  )
);

create policy "owners can manage pools"
on public.pools
for all
using (owner_profile_id = auth.uid())
with check (owner_profile_id = auth.uid());

create policy "members can read memberships of their pools"
on public.pool_members
for select
using (
  exists (
    select 1
    from public.pool_members self_pm
    where self_pm.pool_id = pool_id
      and self_pm.profile_id = auth.uid()
  )
);

create policy "users can join themselves to pools"
on public.pool_members
for insert
with check (profile_id = auth.uid());

create policy "members can read fixtures"
on public.fixtures
for select
using (true);

create policy "members can read fixture markets"
on public.fixture_markets
for select
using (true);

create policy "users can read their own bets"
on public.bets
for select
using (profile_id = auth.uid());

create policy "users can create their own bets"
on public.bets
for insert
with check (profile_id = auth.uid());

create policy "members can read challenge templates"
on public.challenge_templates
for select
using (
  exists (
    select 1
    from public.pool_members pm
    where pm.pool_id = challenge_templates.pool_id
      and pm.profile_id = auth.uid()
  )
);

create policy "members can read challenge submissions"
on public.challenge_submissions
for select
using (
  exists (
    select 1
    from public.pool_members pm
    where pm.pool_id = challenge_submissions.pool_id
      and pm.profile_id = auth.uid()
  )
);

create policy "users can create their own challenge submissions"
on public.challenge_submissions
for insert
with check (profile_id = auth.uid());

create policy "members can vote in their pools"
on public.challenge_votes
for insert
with check (
  profile_id = auth.uid()
  and exists (
    select 1
    from public.challenge_submissions cs
    join public.pool_members pm
      on pm.pool_id = cs.pool_id
    where cs.id = submission_id
      and pm.profile_id = auth.uid()
      and cs.profile_id <> auth.uid()
  )
);

create policy "members can read their pool ledger"
on public.credit_ledger
for select
using (
  exists (
    select 1
    from public.pool_members pm
    where pm.pool_id = credit_ledger.pool_id
      and pm.profile_id = auth.uid()
  )
);

create policy "admins can read audit log"
on public.admin_actions_audit
for select
using (
  exists (
    select 1
    from public.pool_members pm
    where pm.pool_id = admin_actions_audit.pool_id
      and pm.profile_id = auth.uid()
      and pm.role in ('owner', 'admin')
  )
);
