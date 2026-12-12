-- KAIROX DIGITAL builder foundation. Customer project writes are server-only.
create table if not exists public.projects (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null references auth.users(id) on delete cascade,
 business_name text not null check (char_length(business_name) between 2 and 80),
 industry text not null check (char_length(industry) between 2 and 80),
 brief jsonb not null default '{}'::jsonb,
 preview_data jsonb not null,
 project_status text not null default 'preview' check (project_status in ('preview','paid','delivered')),
 payment_status text not null default 'unpaid' check (payment_status in ('unpaid','pending','paid','refunded','failed')),
 payment_provider text,
 payment_reference text unique,
 amount_minor integer check (amount_minor is null or amount_minor > 0),
 currency text,
 paid_at timestamptz,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create index if not exists projects_owner_created_idx on public.projects(owner_id, created_at desc);
alter table public.projects enable row level security;
drop policy if exists "Owners can read their projects" on public.projects;
create policy "Owners can read their projects" on public.projects for select to authenticated using (auth.uid() = owner_id);
-- Deliberately no authenticated INSERT/UPDATE/DELETE policy. Edge Functions only.

create table if not exists public.preview_generation_usage (
 user_id uuid not null references auth.users(id) on delete cascade,
 month_start date not null,
 generation_count integer not null default 0 check (generation_count >= 0),
 primary key (user_id, month_start)
);
alter table public.preview_generation_usage enable row level security;
-- No client policies: quota counters are server-managed.

create or replace function public.consume_preview_quota(p_user_id uuid)
returns boolean language plpgsql security definer set search_path = public, pg_temp
as $$
declare
 v_month_start date := date_trunc('month', now())::date;
 v_count integer;
begin
 insert into public.preview_generation_usage(user_id, month_start, generation_count)
 values (p_user_id, v_month_start, 1)
 on conflict (user_id, month_start)
 do update set generation_count = public.preview_generation_usage.generation_count + 1
 where public.preview_generation_usage.generation_count < 3
 returning generation_count into v_count;
 return v_count is not null;
end;
$$;
revoke all on function public.consume_preview_quota(uuid) from public, anon, authenticated;
grant execute on function public.consume_preview_quota(uuid) to service_role;
