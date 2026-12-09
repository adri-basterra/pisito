-- Keep the previous state whenever the single-user cloud document changes.
-- Run once in the Supabase SQL editor. Photos remain in app_photos and are
-- removed only when a property is explicitly deleted.
create table if not exists public.app_state_history (
  id bigint generated always as identity primary key,
  owner_id uuid not null references auth.users(id) on delete cascade,
  data jsonb not null,
  saved_at timestamptz not null default now()
);

create index if not exists app_state_history_owner_saved_idx
  on public.app_state_history (owner_id, saved_at desc);

alter table public.app_state_history enable row level security;
revoke all on public.app_state_history from anon, authenticated;
grant select on public.app_state_history to authenticated;

drop policy if exists "Admin can read own history" on public.app_state_history;
create policy "Admin can read own history"
  on public.app_state_history for select to authenticated
  using (owner_id = auth.uid() and public.is_admin());

create or replace function public.save_app_state_history()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if old.data is distinct from new.data then
    insert into public.app_state_history (owner_id, data)
    values (old.owner_id, old.data);

    delete from public.app_state_history h
    where h.owner_id = old.owner_id
      and h.id not in (
        select id from public.app_state_history
        where owner_id = old.owner_id
        order by saved_at desc, id desc
        limit 20
      );
  end if;
  return new;
end;
$$;

drop trigger if exists save_app_state_history on public.app_state;
create trigger save_app_state_history
before update of data on public.app_state
for each row execute function public.save_app_state_history();
