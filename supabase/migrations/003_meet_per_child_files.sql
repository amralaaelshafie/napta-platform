-- 003: Google Meet link per student (admin-only), teachers can delete lesson files from storage
alter table public.children add column if not exists meet_link text not null default '';

create or replace function public.guard_child_meet() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.meet_link is distinct from old.meet_link and not is_admin() then new.meet_link := old.meet_link; end if;
  if new.meet_link is distinct from old.meet_link and coalesce(new.meet_link, '') <> '' then
    perform notify(new.parent_id, 'lesson', 'تم إضافة لينك Meet لحصص ' || new.name, 'A Meet link was added for ' || new.name || '''s lessons', 'p-home');
    if new.teacher_id is not null then perform notify(new.teacher_id, 'lesson', 'لينك Meet خاص بالطالب ' || new.name || ' اتضاف', 'A Meet link was added for ' || new.name, 't-students'); end if;
  end if;
  return new;
end $$;
drop trigger if exists guard_child_meet on public.children;
create trigger guard_child_meet before update on public.children for each row execute function public.guard_child_meet();

drop policy if exists st_lf_del on storage.objects;
create policy st_lf_del on storage.objects for delete using (bucket_id = 'lesson-files' and exists(select 1 from public.lessons l where l.id::text = (storage.foldername(name))[1] and (l.teacher_id = auth.uid() or public.is_admin())));
