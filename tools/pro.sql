-- Wortschatz Pro: who has Pro and until when. Paste in Supabase → SQL Editor → New query → Run.
-- Safe to run again.
--
-- plan    'trial' = 7 free days of Pro after creating an account (no card needed)
--         'pro'   = paid with Polar; pro_until = end of the paid period + 3 days of grace
--         'free'  = everything else
-- Only the server writes this table: a trigger when an account is created, and the
-- polar-webhook Edge Function (service role) when Polar reports a payment or cancellation.
-- Each person can read their own row, nothing else.
create table if not exists public.plans (
  user_id uuid primary key references auth.users (id) on delete cascade,
  plan text not null default 'free' check (plan in ('free', 'trial', 'pro')),
  pro_until timestamptz,
  polar_customer_id text,
  updated_at timestamptz not null default now()
);
alter table public.plans enable row level security;
drop policy if exists "read own plan" on public.plans;
create policy "read own plan" on public.plans for select to authenticated using ((select auth.uid()) = user_id);
revoke insert, update, delete on public.plans from anon, authenticated;

-- True while the signed-in person has Pro (trial or paid). Use it in the RLS of Pro content.
create or replace function public.is_pro() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.plans
    where user_id = auth.uid() and plan in ('trial', 'pro') and pro_until > now()
  );
$$;
revoke execute on function public.is_pro() from public, anon;
grant execute on function public.is_pro() to authenticated;

-- New account: 7 days of Pro to try it.
create or replace function public.start_trial() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.plans (user_id, plan, pro_until)
  values (new.id, 'trial', now() + interval '7 days')
  on conflict (user_id) do nothing;
  return new;
end;
$$;
revoke execute on function public.start_trial() from public, anon, authenticated;
drop trigger if exists start_trial on auth.users;
create trigger start_trial after insert on auth.users for each row execute function public.start_trial();

-- Accounts that already exist also get their 7 days, counted from today.
insert into public.plans (user_id, plan, pro_until)
select id, 'trial', now() + interval '7 days' from auth.users
on conflict (user_id) do nothing;
