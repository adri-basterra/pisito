-- Run once in the Supabase SQL editor for the Pisito project.
-- Status definitions live apart from app_state; each property keeps only its status ID.
create table if not exists public.app_statuses (
  owner_id uuid not null references auth.users(id) on delete cascade,
  id text not null check (id ~ '^custom_[a-f0-9]{32}$'),
  label text not null check (char_length(btrim(label)) between 1 and 40),
  sort_order integer not null check (sort_order between 0 and 10000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (owner_id, id)
);

alter table public.app_statuses enable row level security;
revoke all on public.app_statuses from anon, authenticated;
grant select, insert, update, delete on public.app_statuses to authenticated;

drop policy if exists "admin reads own statuses" on public.app_statuses;
drop policy if exists "admin creates own statuses" on public.app_statuses;
drop policy if exists "admin updates own statuses" on public.app_statuses;
drop policy if exists "admin deletes own statuses" on public.app_statuses;

create policy "admin reads own statuses" on public.app_statuses
  for select to authenticated
  using ((select public.is_admin()) and owner_id = (select auth.uid()));
create policy "admin creates own statuses" on public.app_statuses
  for insert to authenticated
  with check ((select public.is_admin()) and owner_id = (select auth.uid()));
create policy "admin updates own statuses" on public.app_statuses
  for update to authenticated
  using ((select public.is_admin()) and owner_id = (select auth.uid()))
  with check ((select public.is_admin()) and owner_id = (select auth.uid()));
create policy "admin deletes own statuses" on public.app_statuses
  for delete to authenticated
  using ((select public.is_admin()) and owner_id = (select auth.uid()));
