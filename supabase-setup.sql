-- Paste all of this into Supabase > SQL Editor and press Run. It is safe to run again.
-- It makes one table that holds each learner's Numora progress, and rules so that
-- a logged-in person can only see and change their own row.

create table if not exists public.numora_progress (
  user_id text primary key default (auth.jwt()->>'sub'),
  progress jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint numora_progress_size check (octet_length(progress::text) < 2000000)
);

alter table public.numora_progress enable row level security;

-- People who are not logged in get nothing.
revoke all on public.numora_progress from anon, authenticated;
grant select, insert, update on public.numora_progress to authenticated;

drop policy if exists "See your own progress" on public.numora_progress;
create policy "See your own progress" on public.numora_progress
  for select to authenticated
  using ((select auth.jwt()->>'sub') = user_id);

drop policy if exists "Add your own progress" on public.numora_progress;
create policy "Add your own progress" on public.numora_progress
  for insert to authenticated
  with check ((select auth.jwt()->>'sub') = user_id);

drop policy if exists "Change your own progress" on public.numora_progress;
create policy "Change your own progress" on public.numora_progress
  for update to authenticated
  using ((select auth.jwt()->>'sub') = user_id)
  with check ((select auth.jwt()->>'sub') = user_id);

-- The time comes from Supabase, so a wrong clock on someone's computer can't mix things up.
create or replace function public.numora_progress_time() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := clock_timestamp();
  return new;
end $$;

drop trigger if exists numora_progress_time on public.numora_progress;
create trigger numora_progress_time before insert or update on public.numora_progress
  for each row execute function public.numora_progress_time();
