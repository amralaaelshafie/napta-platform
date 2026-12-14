/* NAPTA platform — teacher */
NAV.teacher = [['t-home', 'home', ['Home', 'الرئيسية']], ['t-schedule', 'cal', ['Availability', 'مواعيدي']], ['t-students', 'users', ['Students', 'طلابي']], ['t-homework', 'task', ['Reviews', 'المراجعات']], ['t-profile', 'user', ['Profile', 'ملفي']]];
const WD = [['Sun', 'الأحد'], ['Mon', 'الاثنين'], ['Tue', 'الثلاثاء'], ['Wed', 'الأربعاء'], ['Thu', 'الخميس'], ['Fri', 'الجمعة'], ['Sat', 'السبت']];
const tOpen = l => { const m = (new Date(l.starts_at) - Date.now()) / 60000; return m <= 15 && m > -(l.minutes + 30) && ['scheduled', 'live'].includes(l.status); };

VIEWS['t-home'] = { role: 'teacher', title: ['Home', 'الرئيسية'], async render() {
  const since = new Date(Date.now() - 2 * 864e5).toISOString();
  const [ls, subs, earn, me] = await Promise.all([
    q(sb.from('lessons').select('*, child:children(name, program)').eq('teacher_id', S.me.id).gte('starts_at', since).order('starts_at').limit(40)),
    q(sb.from('submissions').select('id, created_at, homework!inner(title, teacher_id, child:children(name))').eq('status', 'submitted').eq('homework.teacher_id', S.me.id).order('created_at').limit(10)),
    q(sb.from('teacher_earnings').select('*').eq('teacher_id', S.me.id).order('month', { ascending: false }).limit(1)),
    q(sb.from('teachers').select('meet_link').eq('id', S.me.id).single())]);
  const up = ls.filter(l => ['scheduled', 'live'].includes(l.status) && new Date(l.starts_at) > Date.now() - (l.minutes + 30) * 60e3);
  const open = ls.filter(l => ['scheduled', 'live'].includes(l.status) && new Date(l.starts_at) < Date.now() - (l.minutes + 30) * 60e3);
  const nx = up[0], e = earn[0];
  return `<div class="greet"><div><h2>${t('Welcome', 'أهلًا')} ${esc(S.me.full_name)}</h2><p>${t('Your halaqat, students and reviews.', 'حلقاتك وطلابك ومراجعاتك.')}</p></div></div>
  ${!me.meet_link ? `<div class="note warn" style="margin-bottom:16px">${ic('alert', 20)}<span>${t('Add your Google Meet link in your profile so students can join the call.', 'ضيفي لينك Google Meet في ملفك عشان الطلاب يدخلوا المكالمة.')} <a href="#/t-profile"><b>${t('Add link', 'إضافة اللينك')}</b></a></span></div>` : ''}
  <div class="dash">${nx ? `<div class="c12"><div class="next"><div><div class="lbl">${t('Next halaqa', 'الحلقة القادمة')} · ${esc(nx.child?.name)}${nx.is_trial ? ' · ' + t('Free trial', 'تجريبية') : ''}</div><h3>${esc(nx.topic || t(...PROG[nx.child?.program || 'quran']))}</h3><div class="meta"><span>${ic('cal', 16)} ${fDT(nx.starts_at)}</span><span>${ic('clock', 16)} ${n(nx.minutes)} ${t('min', 'دقيقة')}</span></div></div>
   <div class="act"><a class="btn join" href="#/t-prep?l=${nx.id}">${ic('video', 20)} ${tOpen(nx) ? t('Open halaqa', 'افتح الحلقة') : t('Prepare', 'جهّز الحصة')}</a><span class="hint">${t('Opens 15 min before the start', 'تُفتح قبل البداية بـ 15 دقيقة')}</span></div></div></div>` :
   `<div class="c12 panel">${emptyBox('cal', t('No upcoming halaqat', 'لا توجد حلقات قادمة'), t('The admin assigns students into your available times.', 'الإدارة بتوزع الطلاب على مواعيدك المتاحة.'), `<a class="btn" href="#/t-schedule">${t('Set availability', 'حدد مواعيدك')}</a>`)}</div>`}
  <section class="panel c4"><div class="kpi"><span class="v">${n(up.length)}</span><span class="l">${t('upcoming halaqat', 'حلقات قادمة')}</span></div></section>
  <section class="panel c4"><div class="kpi"><span class="v">${n(subs.length)}</span><span class="l">${t('submissions to review', 'تسليمات للمراجعة')}</span></div></section>
  <section class="panel c4"><div class="kpi"><span class="v">${money(e?.amount_egp || 0)}</span><span class="l">${t('earned this month', 'مستحقات هذا الشهر')} · ${n(e?.lessons_done || 0)} ${t('lessons', 'حصة')}</span></div></section>
  ${panel(t('Upcoming halaqat', 'الحلقات القادمة'), up.length ? `<div class="rows">${up.map(l => `<div class="rowi"><div class="tm"><b>${fT(l.starts_at)}</b><small>${fD(l.starts_at, { weekday: 'short', day: 'numeric' })}</small></div><span class="avatar">${esc((l.child?.name || '?').slice(0, 1))}</span><div class="grow"><b>${esc(l.child?.name)}</b><small>${esc(l.topic || t(...PROG[l.child?.program || 'quran']))}${l.is_trial ? ' · ' + t('Trial', 'تجريبية') : ''}</small></div><a class="btn ghost sm" href="#/t-prep?l=${l.id}">${t('Prepare', 'تحضير')}</a></div>`).join('')}</div>` : `<p class="muted small">${t('Nothing scheduled.', 'لا يوجد.')}</p>`, '', 'c7')}
  ${panel(t('Needs your attention', 'يحتاج انتباهك'), open.length || subs.length ? `<div class="rows">${open.map(l => `<div class="rowi"><div class="grow"><b>${esc(l.child?.name)} · ${fD(l.starts_at)}</b><small>${t('Lesson not closed yet', 'الحصة لسه متقفلتش')}</small></div><button class="btn sm" data-act="close-lesson" data-id="${l.id}">${t('Write summary', 'اكتب الملخص')}</button></div>`).join('')}${subs.map(s => `<a class="rowi" href="#/t-review?id=${s.id}"><div class="grow"><b>${esc(s.homework.title)}</b><small>${esc(s.homework.child?.name)} · ${fD(s.created_at)}</small></div>${st('info', t('Review', 'مراجعة'))}</a>`).join('')}</div>` : emptyBox('check', t('All clear', 'كله تمام'), ''), '', 'c5')}</div>`;
} };

VIEWS['t-schedule'] = { role: 'teacher', title: ['My availability', 'مواعيدي المتاحة'], async render() {
  const av = await q(sb.from('availability').select('*').eq('teacher_id', S.me.id).order('weekday').order('start_time'));
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return `<div class="tz-line">${ic('globe', 16)} ${t('Times in', 'المواعيد بتوقيت')} <b class="num">${esc(tz)}</b></div><div class="dash"><section class="panel c7"><header><h2>${t('Weekly availability', 'المواعيد الأسبوعية')}</h2></header>
   ${av.length ? `<div class="rows">${av.map(a => `<div class="rowi"><div class="grow"><b>${t(...WD[a.weekday])}</b><small class="num">${a.start_time.slice(0, 5)} – ${a.end_time.slice(0, 5)}</small></div><button class="btn text sm" data-act="av-del" data-id="${a.id}" aria-label="${t('Remove', 'حذف')}">${ic('trash', 18)}</button></div>`).join('')}</div>` : `<p class="muted small">${t('No times yet. Add the times you can teach.', 'لسه مفيش مواعيد. ضيفي الأوقات اللي تقدري تدرّسي فيها.')}</p>`}</section>
   <section class="panel c5"><header><h2>${t('Add time', 'إضافة وقت')}</h2></header><form id="avF" novalidate>${field('aw', t('Day', 'اليوم'), `<select class="input" id="aw">${WD.map((d, i) => `<option value="${i}">${t(...d)}</option>`).join('')}</select>`)}<div class="row2">${field('as', t('From', 'من'), inp('as', 'type="time" value="16:00" required'))}${field('ae', t('To', 'إلى'), inp('ae', 'type="time" value="20:00" required'))}</div><button class="btn block" type="submit">${t('Add', 'إضافة')}</button></form>
   <p class="xs muted" style="margin-top:12px">${t('The admin assigns students into these times.', 'الإدارة بتوزع الطلاب على المواعيد دي.')}</p></section></div>`;
} };
FORMS.avF = async () => { if (val('ae') <= val('as')) return ferr('ae', t('End must be after start.', 'النهاية لازم بعد البداية.')); await q(sb.from('availability').insert({ teacher_id: S.me.id, weekday: +val('aw'), start_time: val('as'), end_time: val('ae') })); render(); };
ACTS['av-del'] = async d => { await q(sb.from('availability').delete().eq('id', d.id)); render(); };

VIEWS['t-students'] = { role: 'teacher', title: ['My students', 'طلابي'], async render() {
  const ks = await q(sb.from('children').select('*, parent:profiles!children_parent_id_fkey(full_name, phone)').eq('teacher_id', S.me.id).order('name'));
  return `<div class="panel" style="padding:8px 12px">${ks.length ? `<table class="tbl stack"><thead><tr><th>${t('Student', 'الطالب')}</th><th>${t('Age', 'العمر')}</th><th>${t('Program', 'البرنامج')}</th><th>${t('Parent', 'ولي الأمر')}</th><th></th></tr></thead><tbody>${ks.map(k => `<tr><td data-l="${t('Student', 'الطالب')}"><b>${esc(k.name)}</b></td><td data-l="${t('Age', 'العمر')}">${ageOf(k.birth_year)}</td><td data-l="${t('Program', 'البرنامج')}">${t(...PROG[k.program])}</td><td data-l="${t('Parent', 'ولي الأمر')}">${esc(k.parent?.full_name)}</td><td><a class="btn ghost sm" href="#/t-student?id=${k.id}">${t('Open', 'فتح')}</a></td></tr>`).join('')}</tbody></table>` : emptyBox('users', t('No students yet', 'لا يوجد طلاب بعد'), t('Students assigned to you appear here.', 'الطلاب المسندين ليكي بيظهروا هنا.'))}</div>`;
} };
VIEWS['t-student'] = { role: 'teacher', title: ['Student', 'الطالب'], nav: 't-students', async render() {
  const id = S.params.id;
  const [k, pr, ls] = await Promise.all([q(sb.from('children').select('*').eq('id', id).single()), q(sb.from('progress').select('*').eq('child_id', id)), q(sb.from('lessons').select('*').eq('child_id', id).order('starts_at', { ascending: false }).limit(12))]);
  return `<a class="btn text sm" href="#/t-students">${ic('arrow', 18, 'flip back')} ${t('All students', 'كل الطلاب')}</a><div class="dash" style="margin-top:10px">
  <section class="panel c12"><div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><span class="avatar" style="width:56px;height:56px;font-size:22px">${esc(k.name.slice(0, 1))}</span><div class="grow"><h2 class="h3" style="font-size:24px">${esc(k.name)}</h2><span class="muted">${ageOf(k.birth_year) ? t(`${ageOf(k.birth_year)} yrs`, `${ageOf(k.birth_year)} سنة`) + ' · ' : ''}${t(...PROG[k.program])}${k.level ? ' · ' + esc(k.level) : ''}</span></div><button class="btn" data-act="assign" data-c="${k.id}">${ic('plus', 18)} ${t('Assign homework', 'كلّفي بواجب')}</button></div></section>
  <section class="panel c12"><header><h2>${t('Memorization map (whole Quran)', 'خريطة الحفظ (القرآن كامل)')}</h2><span class="xs muted">${t('Tap a part or a surah to change: current → revision → memorized → none', 'اضغط على الجزء أو السورة للتغيير: حالي ← مراجعة ← محفوظ ← بدون')}</span></header>${surMap(pr, true)}</section>
  ${panel(t('Lessons', 'الحصص'), `<div class="rows">${ls.map(l => `<div class="rowi"><div class="grow"><b>${fD(l.starts_at)} · ${fT(l.starts_at)}</b><small>${esc(l.summary || l.topic || '')}</small></div>${lst(l.status)}</div>`).join('') || `<p class="muted small">—</p>`}</div>`, '', 'c12')}</div>`;
} };
ACTS.sur = async d => { const nxt = { '': 'current', current: 'revision', revision: 'memorized', memorized: '' }[d.s || '']; const c = S.params.id;
  if (nxt) await q(sb.from('progress').upsert({ child_id: c, unit: d.u, state: nxt, updated_at: new Date().toISOString() })); else await q(sb.from('progress').delete().eq('child_id', c).eq('unit', d.u)); render(); };
ACTS.assign = async d => {
  const ks = d.c ? [] : await q(sb.from('children').select('id,name').eq('teacher_id', S.me.id));
  openModal(`${mHead(t('Assign homework', 'تكليف بواجب'))}<form id="hwNewF" data-c="${d.c || ''}" data-l="${d.l || ''}" novalidate>${d.c ? '' : field('hc', t('Student', 'الطالب'), `<select class="input" id="hc">${ks.map(k => `<option value="${k.id}">${esc(k.name)}</option>`).join('')}</select>`)}
  ${field('ht', t('Title', 'العنوان'), inp('ht', `placeholder="${t("e.g. Recite Al-'Adiyat 6–11 three times", 'مثال: تلاوة العاديات 6–11 ثلاث مرات')}" required`))}${field('hi', t('Instructions', 'التعليمات'), `<textarea class="input" id="hi" style="min-height:80px"></textarea>`)}
  ${field('hd', t('Due date', 'موعد التسليم'), inp('hd', `type="date" value="${new Date(Date.now() + 3 * 864e5).toISOString().slice(0, 10)}"`))}
  <div class="field"><span class="lbl">${t('Attachment (optional)', 'مرفق (اختياري)')}</span><label class="drop"><input type="file" id="hfa" class="sr">${ic('upload', 22)}<b>${t('Choose file', 'اختر ملف')}</b><span class="xs muted" id="hfal"></span></label></div>
  <button class="btn block" type="submit">${t('Assign', 'تكليف')}</button></form>`);
  $('#hfa').onchange = e => { $('#hfal').textContent = e.target.files[0]?.name || ''; };
};
FORMS.hwNewF = async f => {
  const c = f.dataset.c || val('hc'); if (!c) return toast(t('No student', 'لا يوجد طالب'), 1); if (!val('ht')) return ferr('ht', t('Add a title.', 'اكتبي عنوان.'));
  const file = $('#hfa').files[0]; const fp = file ? await upload('homework', `${S.me.id}/${safeName(file)}`, file) : null;
  await q(sb.from('homework').insert({ child_id: c, teacher_id: S.me.id, lesson_id: f.dataset.l || null, title: val('ht'), instructions: val('hi'), due_on: val('hd') || null, file_path: fp }));
  closeModal(); toast(t('Homework assigned', 'تم التكليف')); if (S.route !== 'class') render();
};

VIEWS['t-homework'] = { role: 'teacher', title: ['Homework reviews', 'مراجعة الواجبات'], async render() {
  const subs = await q(sb.from('submissions').select('id, status, created_at, homework!inner(title, teacher_id, child:children(name))').eq('homework.teacher_id', S.me.id).order('created_at', { ascending: false }).limit(60));
  const todo = subs.filter(s => s.status === 'submitted'), done = subs.filter(s => s.status !== 'submitted');
  const row = s => `<a class="rowi" href="#/t-review?id=${s.id}"><span class="avatar">${esc((s.homework.child?.name || '?').slice(0, 1))}</span><div class="grow"><b>${esc(s.homework.title)}</b><small>${esc(s.homework.child?.name)} · ${fD(s.created_at)}</small></div>${s.status === 'submitted' ? st('info', t('To review', 'للمراجعة')) : st('ok', t('Reviewed', 'تمت المراجعة'))}</a>`;
  return `<div style="display:flex;justify-content:flex-end;margin-bottom:12px"><button class="btn" data-act="assign">${ic('plus', 18)} ${t('Assign homework', 'كلّفي بواجب')}</button></div><div class="dash">${panel(t('To review', 'للمراجعة'), todo.length ? `<div class="rows">${todo.map(row).join('')}</div>` : emptyBox('check', t('All reviewed', 'تمت مراجعة الكل'), ''), '', 'c7')}${panel(t('Reviewed', 'تمت مراجعتها'), `<div class="rows">${done.slice(0, 15).map(row).join('') || '<p class="muted small">—</p>'}</div>`, '', 'c5')}</div>`;
} };
VIEWS['t-review'] = { role: 'teacher', title: ['Review', 'مراجعة'], nav: 't-homework', async render() {
  const s = await q(sb.from('submissions').select('*, homework(title, instructions, child:children(name))').eq('id', S.params.id).single());
  return `<a class="btn text sm" href="#/t-homework">${ic('arrow', 18, 'flip back')} ${t('All submissions', 'كل التسليمات')}</a><div class="dash" style="margin-top:10px"><section class="panel c8"><span class="small muted">${esc(s.homework.child?.name)} · ${fD(s.created_at)}</span><h2 class="h3" style="font-size:24px;margin:6px 0 14px">${esc(s.homework.title)}</h2>
   ${s.body ? `<div class="fb">${esc(s.body)}</div>` : ''}${(s.files || []).map(p => `<div class="att" style="margin-top:10px"><div class="ft">${ic('file', 18)}</div><div class="grow"><b style="font-size:14.5px">${esc(p.split('/').pop())}</b></div><button class="btn ghost sm" data-act="open-file" data-b="homework" data-p="${esc(p)}">${t('Open', 'فتح')}</button></div>`).join('')}
   ${s.status === 'submitted' ? `<form id="revF" data-id="${s.id}" novalidate style="margin-top:20px"><div class="field"><span class="lbl">${t('Rating', 'التقييم')}</span><div class="chips">${[t('Excellent', 'ممتاز'), t('Very good', 'جيد جدًا'), t('Good', 'جيد'), t('Needs another try', 'يحتاج إعادة')].map((x, i) => `<label><input type="radio" name="rv" value="${i + 1}"><span>${x}</span></label>`).join('')}</div><span class="err" id="rv-e" hidden></span></div>
   ${field('rf', t('Feedback (the parent sees it)', 'الملاحظات (ولي الأمر بيشوفها)'), `<textarea class="input" id="rf"></textarea>`)}<div class="btn-row"><button class="btn" type="submit">${t('Send feedback', 'إرسال الملاحظات')}</button><label class="check" style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="redo"> ${t('Ask to resubmit', 'اطلبي إعادة التسليم')}</label></div></form>` : `<div class="note" style="margin-top:16px">${ic('check', 20)}<span>${esc(s.feedback || t('Reviewed', 'تمت المراجعة'))}</span></div>`}</section></div>`;
} };
FORMS.revF = async f => { const r = $('input[name=rv]:checked'); if (!r) return ferr('rv', t('Choose a rating.', 'اختاري التقييم.')); await q(sb.from('submissions').update({ rating: +r.value, feedback: val('rf'), status: $('#redo').checked ? 'redo' : 'reviewed', reviewed_at: new Date().toISOString() }).eq('id', f.dataset.id)); toast(t('Feedback sent', 'تم إرسال الملاحظات')); go('t-homework'); };

VIEWS['t-profile'] = { role: 'teacher', title: ['My profile', 'ملفي'], async render() {
  const [tc, tp, earn] = await Promise.all([q(sb.from('teachers').select('*').eq('id', S.me.id).single()), q(sb.from('teacher_private').select('*').eq('id', S.me.id).maybeSingle()), q(sb.from('teacher_earnings').select('*').eq('teacher_id', S.me.id).order('month', { ascending: false }).limit(6))]);
  return accountForm() + `<div class="dash" style="margin-top:18px"><section class="panel c7"><header><h2>${t('Teaching profile', 'ملف التدريس')}</h2></header><form id="tpF" novalidate>
   ${field('ml', t('Google Meet link (permanent)', 'لينك Google Meet الثابت'), inp('ml', `value="${esc(tc.meet_link)}" dir="ltr" placeholder="https://meet.google.com/abc-defg-hij"`), t('Open meet.google.com → New meeting → Create a meeting for later, then copy the link.', 'افتحي meet.google.com ← اجتماع جديد ← إنشاء اجتماع لوقت لاحق، وانسخي اللينك.'))}
   ${field('tq', t('Qualifications', 'المؤهلات'), `<textarea class="input" id="tq" style="min-height:70px">${esc(tc.qualifications)}</textarea>`)}${field('tb', t('Short bio (shown to parents)', 'نبذة قصيرة (تظهر لأولياء الأمور)'), `<textarea class="input" id="tb" style="min-height:70px">${esc(tc.bio_ar)}</textarea>`)}
   <button class="btn" type="submit">${t('Save', 'حفظ')}</button></form></section>
   ${panel(t('Earnings', 'المستحقات'), `<div class="summary">${earn.map(e => `<div class="r"><span>${fD(e.month, { month: 'long', year: 'numeric' })} · ${n(e.lessons_done)} ${t('lessons', 'حصة')}</span><b>${money(e.amount_egp)}</b></div>`).join('') || `<div class="r"><span>—</span></div>`}</div><p class="xs muted" style="margin-top:10px">${t('Rate per completed lesson', 'سعر الحصة المكتملة')}: ${money(tp?.rate_egp || 0)}</p>`, '', 'c5')}</div>`;
} };
FORMS.tpF = async () => { const ml = val('ml'); if (ml && !/^https:\/\/(meet\.google\.com|.*zoom\.us|meet\.jit\.si)\//.test(ml)) return ferr('ml', t('Paste a Google Meet, Zoom or Jitsi link.', 'الصقي لينك Google Meet أو Zoom أو Jitsi.')); await q(sb.from('teachers').update({ meet_link: ml, qualifications: val('tq'), bio_ar: val('tb') }).eq('id', S.me.id)); toast(t('Saved', 'تم الحفظ')); };

VIEWS['t-prep'] = { role: 'teacher', title: ['Prepare halaqa', 'تجهيز الحلقة'], nav: 't-home', async render() {
  const l = await q(sb.from('lessons').select('*, child:children(id, name, program, level), lesson_files(*)').eq('id', S.params.l).single());
  const last = await q(sb.from('lessons').select('summary, starts_at').eq('child_id', l.child_id).eq('status', 'done').order('starts_at', { ascending: false }).limit(1));
  const open = tOpen(l);
  return `<a class="btn text sm" href="#/t-home">${ic('arrow', 18, 'flip back')} ${t('Home', 'الرئيسية')}</a><div class="dash" style="margin-top:10px"><section class="panel c8"><span class="small muted">${fDT(l.starts_at)}</span><h2 class="h3" style="font-size:26px;margin:6px 0 16px">${t('Prepare the halaqa', 'تجهيز الحلقة')} · ${esc(l.child.name)}</h2>
   <form id="planF" data-id="${l.id}" novalidate>${field('pt', t('Lesson topic', 'موضوع الحصة'), inp('pt', `value="${esc(l.topic)}" placeholder="${t("e.g. Al-'Adiyat 6–11 · new memorization", 'مثال: العاديات 6–11 · حفظ جديد')}"`))}${field('pf', t('Focus / plan notes', 'تركيز الحصة / ملاحظات الخطة'), `<textarea class="input" id="pfo" style="min-height:70px">${esc(l.plan?.focus || '')}</textarea>`)}<button class="btn ghost" type="submit">${t('Save plan', 'حفظ الخطة')}</button></form>
   <h3 class="sub-h">${t('Files for the board', 'ملفات السبورة')}</h3><div class="rows">${(l.lesson_files || []).map(f => `<div class="att" style="margin-top:8px"><div class="ft">${f.kind === 'img' ? ic('img', 18) : 'PDF'}</div><div class="grow"><b style="font-size:14.5px">${esc(f.name)}</b></div></div>`).join('')}</div>
   <label class="drop" style="margin-top:10px"><input type="file" id="lfu" multiple accept="image/*,.pdf" class="sr">${ic('upload', 24)}<b>${t('Add PDF or images (max 10 MB)', 'أضيفي PDF أو صور (حد أقصى 10 ميجا)')}</b></label></section>
   <aside class="c4" style="display:grid;gap:18px;align-content:start"><section class="panel"><a class="btn gold block" href="#/class?l=${l.id}" ${open ? '' : 'aria-disabled="true" data-act="t-early"'}>${ic('video', 20)} ${t('Open halaqa', 'افتحي الحلقة')}</a><p class="xs muted" style="text-align:center;margin:10px 0 0">${open ? t('The student can join now.', 'الطالب يقدر يدخل دلوقتي.') : t('Opens 15 minutes before the start.', 'تُفتح قبل البداية بـ 15 دقيقة.')}</p></section>
   <section class="panel"><h2 style="font-size:17px;margin-bottom:10px">${esc(l.child.name)}</h2><div class="summary"><div class="r"><span>${t('Program', 'البرنامج')}</span><span>${t(...PROG[l.child.program])}</span></div>${l.child.level ? `<div class="r"><span>${t('Level', 'المستوى')}</span><span>${esc(l.child.level)}</span></div>` : ''}</div>${last[0] ? `<div class="fb" style="margin-top:12px">${esc(last[0].summary || '')}<div class="xs muted">${fD(last[0].starts_at)}</div></div>` : ''}</section></aside></div>`;
}, after() { const f = $('#lfu'); if (f) f.onchange = async () => { for (const x of f.files) { const p = await upload('lesson-files', `${S.params.l}/${safeName(x)}`, x); await q(sb.from('lesson_files').insert({ lesson_id: S.params.l, path: p, name: x.name, kind: x.type.startsWith('image') ? 'img' : 'pdf' })); } toast(t('Added', 'تمت الإضافة')); render(); }; } };
ACTS['t-early'] = () => toast(t('Opens 15 minutes before the lesson.', 'تُفتح قبل الحصة بـ 15 دقيقة.'));
FORMS.planF = async f => { await q(sb.from('lessons').update({ topic: val('pt'), plan: { focus: val('pfo') } }).eq('id', f.dataset.id)); toast(t('Plan saved', 'تم حفظ الخطة')); };

ACTS['close-lesson'] = async d => {
  const l = await q(sb.from('lessons').select('*, child:children(name)').eq('id', d.id).single());
  openModal(`${mHead(t('Lesson summary', 'ملخص الحصة'), esc(l.child?.name) + ' · ' + fDT(l.starts_at))}<form id="closeF" data-id="${l.id}" data-c="${l.child_id}" novalidate>
   <div class="field"><span class="lbl">${t('Attendance', 'الحضور')}</span><div class="chips">${[['1', t('Attended', 'حضر')], ['0', t('Absent', 'غائب')]].map(([v, x], i) => `<label><input type="radio" name="ca" value="${v}" ${i ? '' : 'checked'}><span>${x}</span></label>`).join('')}</div><span class="hint">${t('The first 2 absences in a package are not deducted.', 'أول غيابين في الباقة مش بيتخصموا.')}</span></div>
   ${field('ctp', t('What was covered', 'اللي اتعمل في الحصة'), inp('ctp', `value="${esc(l.topic)}"`))}
   <div class="field"><span class="lbl">${t('Level today', 'المستوى اليوم')}</span><div class="chips sm">${[t('Excellent', 'ممتاز'), t('Very good', 'جيد جدًا'), t('Good', 'جيد'), t('Needs revision', 'يحتاج مراجعة')].map((x, i) => `<label><input type="radio" name="cr" value="${i + 1}"><span>${x}</span></label>`).join('')}</div></div>
   ${field('cs', t('Feedback to the parent', 'ملاحظات لولي الأمر'), `<textarea class="input" id="cs"></textarea>`)}
   <label class="check" style="display:flex;gap:8px;align-items:center;margin-bottom:14px"><input type="checkbox" id="chw"> ${t('Assign homework next', 'كلّفي بواجب بعدها')}</label>
   <button class="btn block" type="submit">${t('Close lesson & send', 'إغلاق الحصة وإرسال الملخص')}</button></form>`);
};
FORMS.closeF = async f => {
  const att = $('input[name=ca]:checked').value === '1', r = $('input[name=cr]:checked');
  if (att && !val('cs')) return ferr('cs', t('Write a short note for the parent.', 'اكتبي ملاحظة قصيرة لولي الأمر.'));
  await q(sb.rpc('close_lesson', { l: f.dataset.id, attended: att, summary_txt: val('cs'), rate: r ? +r.value : null, topic_txt: val('ctp') }));
  const hw = $('#chw').checked, c = f.dataset.c, id = f.dataset.id; closeModal(); toast(t('Lesson closed', 'تم إغلاق الحصة'));
  if (hw) ACTS.assign({ c, l: id }); if (S.route === 'class') go('t-home'); else render();
};
