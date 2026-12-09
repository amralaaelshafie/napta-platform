-- ===== NAPTA v2 (2026-12-09): trial once per child, notifications, join alerts =====
-- 1) free trial: once per child
delete from trial_requests a using trial_requests b where a.child_id = b.child_id and a.created_at > b.created_at;
create unique index if not exists trial_once_per_child on trial_requests(child_id);
create unique index if not exists trial_lesson_once on lessons(child_id) where is_trial and status <> 'cancelled';

-- 2) notifications
create table if not exists notifications (
  id bigint generated always as identity primary key,
  user_id uuid not null references profiles(id) on delete cascade,
  kind text not null default 'info',
  title_ar text not null, title_en text not null,
  ts timestamptz, link text,
  read_at timestamptz, created_at timestamptz not null default now()
);
create index if not exists notif_user on notifications(user_id, created_at desc);
alter table notifications enable row level security;
drop policy if exists n_read on notifications; drop policy if exists n_upd on notifications; drop policy if exists n_del on notifications;
create policy n_read on notifications for select using (user_id = auth.uid());
create policy n_upd on notifications for update using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy n_del on notifications for delete using (user_id = auth.uid());
grant select, update, delete on notifications to authenticated;
do $$ begin alter publication supabase_realtime add table notifications; exception when others then null; end $$;

create or replace function notify(u uuid, k text, ar text, en text, lnk text default null, t timestamptz default null) returns void
language sql security definer set search_path = public as
$$ insert into notifications(user_id, kind, title_ar, title_en, link, ts) select u, k, ar, en, lnk, t where u is not null $$;
create or replace function notify_admins(k text, ar text, en text, lnk text default null, t timestamptz default null) returns void
language sql security definer set search_path = public as
$$ insert into notifications(user_id, kind, title_ar, title_en, link, ts) select id, k, ar, en, lnk, t from profiles where role = 'admin' $$;
revoke execute on function notify(uuid,text,text,text,text,timestamptz) from public, anon, authenticated;
revoke execute on function notify_admins(text,text,text,text,timestamptz) from public, anon, authenticated;

create or replace function trg_notify() returns trigger language plpgsql security definer set search_path = public as $$
declare c children; p uuid; nm text;
begin
  if TG_TABLE_NAME = 'profiles' and TG_OP = 'INSERT' then
    if new.role = 'teacher' then perform notify_admins('user', 'معلم جديد سجّل: ' || new.full_name, 'New teacher signed up: ' || new.full_name, 'a-teachers');
    elsif new.role = 'parent' then perform notify_admins('user', 'ولي أمر جديد سجّل: ' || new.full_name, 'New parent signed up: ' || new.full_name, 'a-children'); end if;

  elsif TG_TABLE_NAME = 'children' then
    if TG_OP = 'INSERT' then perform notify_admins('child', 'طفل جديد اتضاف: ' || new.name, 'New child added: ' || new.name, 'a-children');
    elsif new.teacher_id is distinct from old.teacher_id and new.teacher_id is not null then
      perform notify(new.teacher_id, 'child', 'طالب جديد اتضاف لك: ' || new.name, 'New student assigned to you: ' || new.name, 't-students');
      perform notify(new.parent_id, 'child', 'تم تحديد المعلم لـ ' || new.name, 'A teacher was assigned to ' || new.name, 'p-home');
    end if;

  elsif TG_TABLE_NAME = 'trial_requests' then
    select * into c from children where id = new.child_id;
    if TG_OP = 'INSERT' then perform notify_admins('trial', 'طلب حصة تجريبية: ' || c.name, 'Trial lesson request: ' || c.name, 'a-home'); end if;

  elsif TG_TABLE_NAME = 'payments' then
    select * into c from children where id = new.child_id;
    if TG_OP = 'INSERT' then perform notify_admins('pay', 'دفعة جديدة بانتظار التحقق (' || new.ref || ')', 'New payment to verify (' || new.ref || ')', 'a-payments');
    elsif new.status is distinct from old.status then
      if new.status = 'verified' then perform notify(new.parent_id, 'pay', 'تم تأكيد الدفع وتفعيل الباقة لـ ' || c.name, 'Payment confirmed, package active for ' || c.name, 'p-billing');
      elsif new.status = 'rejected' then perform notify(new.parent_id, 'pay', 'لم يتم تأكيد الدفعة ' || new.ref || '، راجع التفاصيل', 'Payment ' || new.ref || ' was not confirmed, see details', 'p-billing'); end if;
    end if;

  elsif TG_TABLE_NAME = 'lessons' then
    select * into c from children where id = new.child_id; p := c.parent_id;
    if TG_OP = 'INSERT' then
      perform notify(p, 'lesson', case when new.is_trial then 'تم تحديد الحصة التجريبية لـ ' else 'حصة جديدة لـ ' end || c.name, case when new.is_trial then 'Trial lesson scheduled for ' else 'New lesson for ' end || c.name, 'p-lessons', new.starts_at);
      perform notify(new.teacher_id, 'lesson', 'حصة جديدة مع ' || c.name, 'New lesson with ' || c.name, 't-home', new.starts_at);
    else
      if new.starts_at is distinct from old.starts_at then
        perform notify(p, 'lesson', 'اتغير ميعاد حصة ' || c.name, 'Lesson time changed for ' || c.name, 'p-lessons', new.starts_at);
        perform notify(new.teacher_id, 'lesson', 'اتغير ميعاد حصة ' || c.name, 'Lesson time changed for ' || c.name, 't-home', new.starts_at);
      end if;
      if new.teacher_id is distinct from old.teacher_id then perform notify(new.teacher_id, 'lesson', 'حصة جديدة مع ' || c.name, 'New lesson with ' || c.name, 't-home', new.starts_at); end if;
      if new.status is distinct from old.status then
        if new.status = 'live' then perform notify(p, 'live', 'المعلم بدأ حصة ' || c.name || '، ادخل دلوقتي', 'The teacher started ' || c.name || '''s lesson, join now', 'class?l=' || new.id);
        elsif new.status = 'cancelled' then
          perform notify(p, 'lesson', 'اتلغت حصة ' || c.name, c.name || '''s lesson was cancelled', 'p-lessons', new.starts_at);
          perform notify(new.teacher_id, 'lesson', 'اتلغت حصة ' || c.name, c.name || '''s lesson was cancelled', 't-home', new.starts_at);
        elsif new.status in ('done','absent') then perform notify(p, 'lesson', 'ملخص حصة ' || c.name || ' جاهز', c.name || '''s lesson summary is ready', 'p-lessons'); end if;
      end if;
    end if;

  elsif TG_TABLE_NAME = 'change_requests' then
    select ch.* into c from lessons l join children ch on ch.id = l.child_id where l.id = new.lesson_id;
    if TG_OP = 'INSERT' then
      perform notify_admins('change', case when new.kind = 'cancel' then 'طلب إلغاء حصة: ' else 'طلب تغيير ميعاد: ' end || c.name, case when new.kind = 'cancel' then 'Cancel request: ' else 'Reschedule request: ' end || c.name, 'a-home');
      perform notify((select teacher_id from lessons where id = new.lesson_id), 'change', case when new.kind = 'cancel' then 'ولي الأمر طلب إلغاء حصة ' else 'ولي الأمر طلب تغيير ميعاد حصة ' end || c.name, 'Parent asked to ' || new.kind || ' ' || c.name || '''s lesson', 't-home');
    elsif new.status is distinct from old.status then
      perform notify(new.parent_id, 'change', case when new.status = 'approved' then 'تمت الموافقة على طلبك لحصة ' else 'تم رفض طلبك لحصة ' end || c.name, 'Your request for ' || c.name || ' was ' || new.status, 'p-lessons');
    end if;

  elsif TG_TABLE_NAME = 'homework' then
    select * into c from children where id = new.child_id;
    if TG_OP = 'INSERT' then perform notify(c.parent_id, 'hw', 'واجب جديد لـ ' || c.name || ': ' || new.title, 'New homework for ' || c.name || ': ' || new.title, 'p-homework'); end if;

  elsif TG_TABLE_NAME = 'submissions' then
    select ch.* into c from homework h join children ch on ch.id = h.child_id where h.id = new.homework_id;
    if TG_OP = 'INSERT' then perform notify((select teacher_id from homework where id = new.homework_id), 'hw', c.name || ' سلّم الواجب', c.name || ' submitted homework', 't-homework');
    elsif new.status is distinct from old.status and new.status in ('reviewed','redo') then
      perform notify(c.parent_id, 'hw', case when new.status = 'redo' then 'المعلم طلب إعادة واجب ' else 'المعلم صحّح واجب ' end || c.name, 'Teacher ' || case when new.status = 'redo' then 'asked to redo ' else 'reviewed ' end || c.name || '''s homework', 'p-homework');
    end if;

  elsif TG_TABLE_NAME = 'subscriptions' and TG_OP = 'UPDATE' then
    select * into c from children where id = new.child_id;
    if new.lessons_total - new.lessons_used = 1 and old.lessons_total - old.lessons_used = 2 then
      perform notify(c.parent_id, 'pay', 'فاضل حصة واحدة في باقة ' || c.name || '، جدّد عشان متتوقفش', 'One lesson left in ' || c.name || '''s package, renew to continue', 'p-billing');
      perform notify_admins('pay', 'باقة ' || c.name || ' قربت تخلص (حصة واحدة)', c.name || '''s package has 1 lesson left', 'a-children');
    end if;
  end if;
  return new;
end $$;

do $$ declare tb text; begin
  foreach tb in array array['profiles','children','trial_requests','payments','lessons','change_requests','homework','submissions','subscriptions'] loop
    execute format('drop trigger if exists zz_notify on %I', tb);
    execute format('create trigger zz_notify after insert or update on %I for each row execute function trg_notify()', tb);
  end loop;
end $$;

-- 3) classroom join alert (other side gets a notification)
create or replace function notify_join(l uuid) returns void language plpgsql security definer set search_path = public as $$
declare x lessons; c children;
begin
  select * into x from lessons where id = l; if not found or not can_see_lesson(l) then return; end if;
  select * into c from children where id = x.child_id;
  if auth.uid() = x.teacher_id then
    perform notify(c.parent_id, 'live', 'المعلم دخل حصة ' || c.name || '، ادخل دلوقتي', 'The teacher joined ' || c.name || '''s lesson, join now', 'class?l=' || l);
  elsif auth.uid() = c.parent_id then
    perform notify(x.teacher_id, 'live', c.name || ' دخل الحصة', c.name || ' joined the lesson', 'class?l=' || l);
  end if;
end $$;
grant execute on function notify_join(uuid) to authenticated;

-- 4) phone-only parents: phone is unique per profile
create unique index if not exists profiles_phone_uq on profiles(phone) where phone is not null and phone <> '';
select 'ok' as v2;
