-- NAPTA | نبتة — platform schema v1 (Supabase / Postgres)
-- Run once in Supabase SQL editor (or via Management API). Idempotent where practical.

create extension if not exists pgcrypto;

-- ---------- enums ----------
do $$ begin
  create type user_role as enum ('parent','teacher','admin');
exception when duplicate_object then null; end $$;
do $$ begin
  create type lesson_status as enum ('scheduled','live','done','absent','cancelled');
exception when duplicate_object then null; end $$;
do $$ begin
  create type pay_status as enum ('pending','verified','rejected');
exception when duplicate_object then null; end $$;

-- ---------- profiles ----------
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role user_role not null default 'parent',
  full_name text not null default '',
  phone text,
  country text default 'EG',
  tz text default 'Africa/Cairo',
  lang text default 'ar',
  created_at timestamptz not null default now()
);

create or replace function is_admin() returns boolean language sql stable security definer set search_path = public as
$$ select exists(select 1 from profiles where id = auth.uid() and role = 'admin') $$;
create or replace function my_role() returns user_role language sql stable security definer set search_path = public as
$$ select role from profiles where id = auth.uid() $$;

-- teacher invites (invite-only teachers)
create table if not exists invites (
  code text primary key default encode(gen_random_bytes(6),'hex'),
  email text not null,
  full_name text,
  used_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

-- new auth user -> profile. Teacher role only with a valid unused invite code matching the email.
create or replace function handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
declare inv invites; r user_role := 'parent';
begin
  if new.raw_user_meta_data ? 'invite' then
    select * into inv from invites where code = new.raw_user_meta_data->>'invite' and used_by is null and lower(email) = lower(new.email);
    if found then r := 'teacher'; update invites set used_by = new.id where code = inv.code; end if;
  end if;
  insert into profiles(id, role, full_name, phone, country, lang)
  values (new.id, r, coalesce(new.raw_user_meta_data->>'full_name',''), new.raw_user_meta_data->>'phone',
          coalesce(new.raw_user_meta_data->>'country','EG'), coalesce(new.raw_user_meta_data->>'lang','ar'));
  if r = 'teacher' then insert into teachers(id) values (new.id) on conflict do nothing; end if;
  return new;
end $$;

-- ---------- teachers ----------
create table if not exists teachers (
  id uuid primary key references profiles(id) on delete cascade,
  title_ar text default '', title_en text default '',
  bio_ar text default '', bio_en text default '',
  qualifications text default '',
  meet_link text default '',
  active boolean not null default true
);
-- private teacher data (rate) — readable by the teacher and admin only
create table if not exists teacher_private (
  id uuid primary key references teachers(id) on delete cascade,
  rate_egp numeric not null default 80
);
create table if not exists availability (
  id bigint generated always as identity primary key,
  teacher_id uuid not null references teachers(id) on delete cascade,
  weekday int not null check (weekday between 0 and 6), -- 0 = Sunday
  start_time time not null, end_time time not null check (end_time > start_time)
);

-- ---------- families ----------
create table if not exists children (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid not null references profiles(id) on delete cascade,
  name text not null,
  birth_year int,
  gender text check (gender in ('m','f')),
  program text not null default 'quran' check (program in ('quran','arabic','foundations')),
  level text default '',
  teacher_id uuid references teachers(id),
  notes text default '',
  created_at timestamptz not null default now()
);

-- ---------- catalogue & billing ----------
create table if not exists packages (
  id serial primary key,
  name_ar text not null, name_en text not null,
  lessons int not null, minutes int not null default 30,
  price_egp numeric not null, period_days int not null default 30,
  active boolean not null default true, sort int default 0
);
create table if not exists payments (
  id uuid primary key default gen_random_uuid(),
  ref text unique not null default ('NPT-' || upper(encode(gen_random_bytes(3),'hex'))),
  parent_id uuid not null references profiles(id) on delete cascade,
  child_id uuid not null references children(id) on delete cascade,
  package_id int not null references packages(id),
  method text not null check (method in ('instapay','vodafone','kashier')),
  amount_egp numeric not null,
  proof_path text,
  status pay_status not null default 'pending',
  admin_note text,
  created_at timestamptz not null default now(), verified_at timestamptz
);
create table if not exists subscriptions (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references children(id) on delete cascade,
  package_id int not null references packages(id),
  payment_id uuid references payments(id),
  lessons_total int not null, lessons_used int not null default 0,
  free_absences_used int not null default 0,
  starts_on date not null default current_date, ends_on date,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- ---------- lessons ----------
create table if not exists lessons (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references children(id) on delete cascade,
  teacher_id uuid references teachers(id),
  subscription_id uuid references subscriptions(id),
  starts_at timestamptz not null,
  minutes int not null default 30,
  is_trial boolean not null default false,
  status lesson_status not null default 'scheduled',
  topic text default '',
  plan jsonb default '{}'::jsonb,
  summary text, rating int check (rating between 1 and 4),
  counted boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists lessons_teacher_time on lessons(teacher_id, starts_at);
create index if not exists lessons_child_time on lessons(child_id, starts_at);

create table if not exists trial_requests (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid not null references profiles(id) on delete cascade,
  child_id uuid not null references children(id) on delete cascade,
  preferred text not null default '', status text not null default 'new' check (status in ('new','scheduled','closed')),
  lesson_id uuid references lessons(id), created_at timestamptz not null default now()
);

create table if not exists change_requests (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references lessons(id) on delete cascade,
  parent_id uuid not null references profiles(id) on delete cascade,
  kind text not null check (kind in ('reschedule','cancel')),
  reason text default '', preferred text default '',
  status text not null default 'pending' check (status in ('pending','approved','declined')),
  created_at timestamptz not null default now()
);

create table if not exists lesson_files (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references lessons(id) on delete cascade,
  path text not null, name text not null, kind text not null default 'file',
  shared boolean not null default false, created_at timestamptz not null default now()
);
create table if not exists board_strokes (
  id bigint generated always as identity primary key,
  lesson_id uuid not null references lessons(id) on delete cascade,
  page int not null default 0, data jsonb not null,
  author uuid references auth.users(id), created_at timestamptz not null default now()
);
create table if not exists chat_messages (
  id bigint generated always as identity primary key,
  lesson_id uuid not null references lessons(id) on delete cascade,
  author uuid not null references auth.users(id), body text not null check (length(body) <= 1000),
  created_at timestamptz not null default now()
);

-- ---------- homework ----------
create table if not exists homework (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references children(id) on delete cascade,
  teacher_id uuid not null references teachers(id),
  lesson_id uuid references lessons(id) on delete set null,
  title text not null, instructions text default '', file_path text,
  due_on date, created_at timestamptz not null default now()
);
create table if not exists submissions (
  id uuid primary key default gen_random_uuid(),
  homework_id uuid not null references homework(id) on delete cascade,
  body text default '', files text[] default '{}',
  feedback text, rating int, status text not null default 'submitted' check (status in ('submitted','reviewed','redo')),
  created_at timestamptz not null default now(), reviewed_at timestamptz
);
create table if not exists progress (
  child_id uuid not null references children(id) on delete cascade,
  unit text not null, state text not null check (state in ('current','revision','memorized')),
  updated_at timestamptz not null default now(), primary key (child_id, unit)
);

-- ---------- helpers ----------
create or replace function is_parent_of(c uuid) returns boolean language sql stable security definer set search_path = public as
$$ select exists(select 1 from children where id = c and parent_id = auth.uid()) $$;
create or replace function teaches(c uuid) returns boolean language sql stable security definer set search_path = public as
$$ select exists(select 1 from children where id = c and teacher_id = auth.uid())
       or exists(select 1 from lessons where child_id = c and teacher_id = auth.uid()) $$;
create or replace function can_see_lesson(l uuid) returns boolean language sql stable security definer set search_path = public as
$$ select exists(select 1 from lessons x where x.id = l and (x.teacher_id = auth.uid() or is_parent_of(x.child_id) or is_admin())) $$;

create or replace function child_teacher(c uuid) returns uuid language sql stable security definer set search_path = public as
$$ select teacher_id from children where id = c $$;

-- verify payment -> activate subscription (admin only)
create or replace function verify_payment(p uuid, ok boolean, note text default null) returns void language plpgsql security definer set search_path = public as $$
declare pay payments; pk packages;
begin
  if not is_admin() then raise exception 'not allowed'; end if;
  select * into pay from payments where id = p for update;
  if pay.status <> 'pending' then raise exception 'already handled'; end if;
  if ok then
    select * into pk from packages where id = pay.package_id;
    update subscriptions set active = false where child_id = pay.child_id and active;
    insert into subscriptions(child_id, package_id, payment_id, lessons_total, ends_on)
    values (pay.child_id, pk.id, pay.id, pk.lessons, current_date + pk.period_days);
    update payments set status = 'verified', verified_at = now(), admin_note = note where id = p;
  else
    update payments set status = 'rejected', admin_note = note where id = p;
  end if;
end $$;

-- close a lesson: attendance + summary; applies the "2 free absences" rule
create or replace function close_lesson(l uuid, attended boolean, summary_txt text, rate int, topic_txt text default null) returns void language plpgsql security definer set search_path = public as $$
declare x lessons; s subscriptions; count_it boolean := true;
begin
  select * into x from lessons where id = l for update;
  if x.teacher_id <> auth.uid() and not is_admin() then raise exception 'not allowed'; end if;
  if x.status in ('done','absent','cancelled') then raise exception 'already closed'; end if;
  if x.is_trial then count_it := false; end if;
  select * into s from subscriptions where id = x.subscription_id;
  if not attended and s.id is not null and s.free_absences_used < 2 then
    count_it := false; update subscriptions set free_absences_used = free_absences_used + 1 where id = s.id;
  end if;
  if count_it and s.id is not null then update subscriptions set lessons_used = lessons_used + 1 where id = s.id; end if;
  update lessons set status = case when attended then 'done'::lesson_status else 'absent'::lesson_status end,
    summary = summary_txt, rating = rate, topic = coalesce(topic_txt, topic), counted = count_it where id = l;
end $$;

-- teacher earnings (teacher sees own, admin sees all). Trial and uncounted absences still pay the teacher? -> pays for done lessons only.
create or replace view teacher_earnings with (security_invoker = true) as
select l.teacher_id, date_trunc('month', l.starts_at) as month, count(*) filter (where l.status = 'done') as lessons_done,
       count(*) filter (where l.status = 'done') * max(tp.rate_egp) as amount_egp
from lessons l join teacher_private tp on tp.id = l.teacher_id
group by l.teacher_id, date_trunc('month', l.starts_at);

-- ---------- RLS ----------
alter table profiles enable row level security;
alter table invites enable row level security;
alter table teachers enable row level security;
alter table teacher_private enable row level security;
alter table availability enable row level security;
alter table children enable row level security;
alter table packages enable row level security;
alter table payments enable row level security;
alter table subscriptions enable row level security;
alter table lessons enable row level security;
alter table trial_requests enable row level security;
alter table change_requests enable row level security;
alter table lesson_files enable row level security;
alter table board_strokes enable row level security;
alter table chat_messages enable row level security;
alter table homework enable row level security;
alter table submissions enable row level security;
alter table progress enable row level security;

do $$ declare r record; begin
  for r in select policyname, tablename from pg_policies where schemaname = 'public' loop
    execute format('drop policy %I on %I', r.policyname, r.tablename);
  end loop;
end $$;

-- profiles: self, admin; teachers can see parents of their students; parents can see their teachers' names
create policy p_self on profiles for select using (id = auth.uid() or is_admin()
  or exists(select 1 from children c where c.parent_id = profiles.id and teaches(c.id))
  or exists(select 1 from teachers t where t.id = profiles.id));
create policy p_upd on profiles for update using (id = auth.uid() or is_admin())
  with check (is_admin() or role = my_role());
create policy inv_admin on invites for all using (is_admin()) with check (is_admin());

create policy t_read on teachers for select using (auth.uid() is not null);
create policy t_upd on teachers for update using (id = auth.uid() or is_admin());
create policy t_ins on teachers for insert with check (is_admin());
create policy tp_read on teacher_private for select using (id = auth.uid() or is_admin());
create policy tp_admin on teacher_private for all using (is_admin()) with check (is_admin());
create policy av_read on availability for select using (auth.uid() is not null);
create policy av_own on availability for all using (teacher_id = auth.uid() or is_admin()) with check (teacher_id = auth.uid() or is_admin());

create policy ch_read on children for select using (parent_id = auth.uid() or teacher_id = auth.uid() or teaches(id) or is_admin());
create policy ch_ins on children for insert with check (parent_id = auth.uid() and teacher_id is null);
create policy ch_upd on children for update using (parent_id = auth.uid() or is_admin())
  with check (is_admin() or (parent_id = auth.uid() and teacher_id is not distinct from child_teacher(id)));
create policy ch_del on children for delete using (parent_id = auth.uid() or is_admin());

create policy pk_read on packages for select using (active or is_admin());
create policy pk_admin on packages for all using (is_admin()) with check (is_admin());

create policy pay_read on payments for select using (parent_id = auth.uid() or is_admin());
create policy pay_ins on payments for insert with check (parent_id = auth.uid() and is_parent_of(child_id) and status = 'pending'
  and amount_egp = (select price_egp from packages where id = package_id));
create policy sub_read on subscriptions for select using (is_parent_of(child_id) or teaches(child_id) or is_admin());
create policy sub_admin on subscriptions for all using (is_admin()) with check (is_admin());

create policy l_read on lessons for select using (teacher_id = auth.uid() or is_parent_of(child_id) or is_admin());
create policy l_admin on lessons for all using (is_admin()) with check (is_admin());
create policy l_teacher on lessons for update using (teacher_id = auth.uid()) with check (teacher_id = auth.uid());

create policy tr_parent on trial_requests for select using (parent_id = auth.uid() or is_admin());
create policy tr_ins on trial_requests for insert with check (parent_id = auth.uid() and is_parent_of(child_id));
create policy tr_admin on trial_requests for update using (is_admin());

create policy cr_read on change_requests for select using (parent_id = auth.uid() or is_admin()
  or exists(select 1 from lessons l where l.id = lesson_id and l.teacher_id = auth.uid()));
create policy cr_ins on change_requests for insert with check (parent_id = auth.uid()
  and exists(select 1 from lessons l where l.id = lesson_id and is_parent_of(l.child_id) and l.starts_at > now() + interval '8 hours'));
create policy cr_upd on change_requests for update using (is_admin());

create policy lf_read on lesson_files for select using (
  exists(select 1 from lessons l where l.id = lesson_id and (l.teacher_id = auth.uid() or is_admin() or (shared and is_parent_of(l.child_id)))));
create policy lf_write on lesson_files for all using (exists(select 1 from lessons l where l.id = lesson_id and (l.teacher_id = auth.uid() or is_admin())))
  with check (exists(select 1 from lessons l where l.id = lesson_id and (l.teacher_id = auth.uid() or is_admin())));

create policy bs_read on board_strokes for select using (can_see_lesson(lesson_id));
create policy bs_ins on board_strokes for insert with check (can_see_lesson(lesson_id) and author = auth.uid());
create policy bs_del on board_strokes for delete using (exists(select 1 from lessons l where l.id = lesson_id and (l.teacher_id = auth.uid() or is_admin())) or author = auth.uid());
create policy cm_read on chat_messages for select using (can_see_lesson(lesson_id));
create policy cm_ins on chat_messages for insert with check (can_see_lesson(lesson_id) and author = auth.uid());

create policy hw_read on homework for select using (teacher_id = auth.uid() or is_parent_of(child_id) or is_admin());
create policy hw_write on homework for all using (teacher_id = auth.uid() or is_admin()) with check ((teacher_id = auth.uid() and teaches(child_id)) or is_admin());
create policy sb_read on submissions for select using (exists(select 1 from homework h where h.id = homework_id and (h.teacher_id = auth.uid() or is_parent_of(h.child_id) or is_admin())));
create policy sb_ins on submissions for insert with check (status = 'submitted' and feedback is null and exists(select 1 from homework h where h.id = homework_id and is_parent_of(h.child_id)));
create policy sb_rev on submissions for update using (exists(select 1 from homework h where h.id = homework_id and (h.teacher_id = auth.uid() or is_admin())));

create policy pr_read on progress for select using (is_parent_of(child_id) or teaches(child_id) or is_admin());
create policy pr_write on progress for all using (teaches(child_id) or is_admin()) with check (teaches(child_id) or is_admin());

-- profile trigger (after tables exist)
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function handle_new_user();

-- realtime for the classroom
do $$ begin
  alter publication supabase_realtime add table board_strokes, chat_messages, lesson_files, lessons;
exception when others then null; end $$;

-- ---------- storage buckets (private) ----------
insert into storage.buckets (id, name, public) values ('proofs','proofs',false), ('homework','homework',false), ('lesson-files','lesson-files',false)
on conflict (id) do nothing;
-- object path convention: <owner-uid>/<...> for proofs & homework uploads; <lesson-id>/<...> for lesson files
drop policy if exists st_proofs_ins on storage.objects;
drop policy if exists st_proofs_read on storage.objects;
drop policy if exists st_hw_ins on storage.objects;
drop policy if exists st_hw_read on storage.objects;
drop policy if exists st_lf_all on storage.objects;
drop policy if exists st_lf_read on storage.objects;
create policy st_proofs_ins on storage.objects for insert with check (bucket_id = 'proofs' and (storage.foldername(name))[1] = auth.uid()::text);
create policy st_proofs_read on storage.objects for select using (bucket_id = 'proofs' and ((storage.foldername(name))[1] = auth.uid()::text or is_admin()));
create policy st_hw_ins on storage.objects for insert with check (bucket_id = 'homework' and (storage.foldername(name))[1] = auth.uid()::text);
create policy st_hw_read on storage.objects for select using (bucket_id = 'homework' and auth.uid() is not null);
create policy st_lf_all on storage.objects for insert with check (bucket_id = 'lesson-files' and exists(select 1 from lessons l where l.id::text = (storage.foldername(name))[1] and (l.teacher_id = auth.uid() or is_admin())));
create policy st_lf_read on storage.objects for select using (bucket_id = 'lesson-files' and can_see_lesson(((storage.foldername(name))[1])::uuid));

-- ---------- seed: packages (researched ESTIMATES — confirm with client) ----------
insert into packages (name_ar, name_en, lessons, minutes, price_egp, sort)
select * from (values
  ('أساسية', 'Starter', 8, 30, 800, 1),
  ('منتظمة', 'Regular', 12, 30, 1100, 2),
  ('مكثفة', 'Intensive', 16, 30, 1400, 3)
) v(a,b,c,d,e,f) where not exists (select 1 from packages);

-- ---------- admin bootstrap (applied 2026-12-08): this email becomes admin on signup ----------
create or replace function promote_admin() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if exists(select 1 from auth.users u where u.id = new.id and lower(u.email) = 'napta.web@gmail.com') then new.role := 'admin'; end if;
  return new;
end $$;
drop trigger if exists profiles_promote_admin on profiles;
create trigger profiles_promote_admin before insert on profiles for each row execute function promote_admin();

-- ---------- Data API grants (new projects don't auto-grant; RLS still enforces row access) ----------
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;
grant execute on all functions in schema public to authenticated;
grant select on public.packages to anon;
alter default privileges in schema public grant select, insert, update, delete on tables to authenticated;
alter default privileges in schema public grant usage, select on sequences to authenticated;
alter default privileges in schema public grant execute on functions to authenticated;
