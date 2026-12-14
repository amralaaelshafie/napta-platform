/* NAPTA platform — parent (children use the parent account) */
NAV.parent = [['p-home', 'home', ['Home', 'الرئيسية']], ['p-lessons', 'cal', ['Lessons', 'الحصص']], ['p-homework', 'task', ['Homework', 'الواجبات']], ['p-billing', 'card', ['Packages', 'الباقات']], ['p-settings', 'gear', ['Account', 'الحساب']]];
async function kids() { return q(sb.from('children').select('*, teacher:teachers(id, meet_link, profile:profiles(full_name)), subscriptions(*)').eq('parent_id', S.me.id).order('created_at')); }
const activeSub = c => (c.subscriptions || []).find(s => s.active);
const tName = c => c.teacher?.profile?.full_name || t('Teacher to be assigned', 'سيتم تحديد المعلم');
let curKid = null;
const kidSwitch = (ks, route) => ks.length > 1 ? `<div class="kids" role="group" style="margin-bottom:18px">${ks.map(k => `<button class="kid" data-act="kid" data-id="${k.id}" aria-pressed="${curKid === k.id}"><span class="avatar">${esc(k.name.slice(0, 1))}</span><span style="text-align:start">${esc(k.name)}<small>${t(...PROG[k.program])}</small></span></button>`).join('')}</div>` : '';
const pickKid = ks => { if (!ks.find(k => k.id === curKid)) curKid = ks[0]?.id; return ks.find(k => k.id === curKid); };
const canJoin = l => { const m = (new Date(l.starts_at) - Date.now()) / 60000; return m <= 10 && m > -l.minutes && ['scheduled', 'live'].includes(l.status); };

VIEWS['p-home'] = { role: 'parent', title: ['Home', 'الرئيسية'], async render() {
  const ks = await kids();
  const ids = ks.map(k => k.id);
  const [les, trials, pays] = ids.length ? await Promise.all([
    q(sb.from('lessons').select('*').in('child_id', ids).in('status', ['scheduled', 'live']).gte('starts_at', new Date(Date.now() - 3600e3).toISOString()).order('starts_at').limit(20)),
    q(sb.from('trial_requests').select('*').eq('parent_id', S.me.id)),
    q(sb.from('payments').select('*').eq('parent_id', S.me.id).eq('status', 'pending'))]) : [[], [], []];
  const first = (S.me.full_name || '').split(' ')[0];
  if (!ks.length) return `<div class="greet"><div><h2>${t(`Welcome, ${esc(first)}`, `أهلًا يا ${esc(first)}`)}</h2><p>${t("Let's add your first child.", 'يلا نضيف أول طفل.')}</p></div></div><div class="panel">${emptyBox('leaf', t('No children yet', 'لا يوجد أطفال بعد'), t('Add a child, then book the free 30-minute trial lesson.', 'ضيف طفل وبعدها احجز الحصة التجريبية المجانية (30 دقيقة).'), `<button class="btn" data-act="add-kid">${ic('plus', 18)} ${t('Add a child', 'إضافة طفل')}</button>`)}</div>`;
  const next = les[0];
  return `<div class="greet"><div><h2>${t(`Welcome, ${esc(first)}`, `أهلًا يا ${esc(first)}`)}</h2><p>${t("Here's how your children are growing.", 'هذا ما وصل إليه أبناؤك.')}</p></div></div>
  ${pays.length ? `<div class="note warn" style="margin-bottom:16px">${ic('clock', 20)}<span>${t('Your payment is being verified. We will activate the package soon.', 'دفعتك قيد المراجعة، وهنفعّل الباقة قريب.')} <b class="num">${pays.map(p => p.ref).join(', ')}</b></span></div>` : ''}
  <div class="dash">${next ? `<div class="c12"><div class="next"><div><div class="lbl">${t('Next lesson', 'الحصة القادمة')} · ${esc(ks.find(k => k.id === next.child_id)?.name)}${next.is_trial ? ' · ' + t('Free trial', 'تجريبية مجانية') : ''}</div><h3>${esc(next.topic || t(...PROG[ks.find(k => k.id === next.child_id)?.program || 'quran']))}</h3><div class="meta"><span>${ic('cal', 16)} ${fDT(next.starts_at)}</span><span>${ic('clock', 16)} ${n(next.minutes)} ${t('min', 'دقيقة')}</span></div></div>
   <div class="act">${canJoin(next) ? `<a class="btn join" href="#/class?l=${next.id}">${ic('video', 20)} ${t('Join lesson', 'ادخل الحصة')}</a>` : `<a class="btn join" aria-disabled="true" data-act="early" href="#">${ic('video', 20)} ${t('Join lesson', 'ادخل الحصة')}</a>`}<span class="hint">${t('Opens 10 minutes before the start', 'يفتح قبل البداية بـ 10 دقائق')}</span></div></div></div>` : ''}
  ${ks.map(k => { const s = activeSub(k); const left = s ? s.lessons_total - s.lessons_used : 0; const tr = trials.find(x => x.child_id === k.id);
    return `<section class="panel c6"><header><h2 style="display:flex;gap:10px;align-items:center"><span class="avatar">${esc(k.name.slice(0, 1))}</span>${esc(k.name)}</h2><button class="lnk" data-act="edit-kid" data-id="${k.id}">${t('Edit', 'تعديل')}</button></header>
     <div class="summary">${[[t('Program', 'البرنامج'), t(...PROG[k.program])], [t('Teacher', 'المعلم'), esc(tName(k))], [t('Lessons left', 'الحصص المتبقية'), s ? `<b>${n(left)}</b> / ${n(s.lessons_total)}` : t('No active package', 'لا توجد باقة')]].map(([a, b]) => `<div class="r"><span>${a}</span><span>${b}</span></div>`).join('')}</div>
     ${s && left <= 2 ? `<div class="note warn" style="margin-top:12px">${ic('alert', 18)}<span>${t('Running low. Renew to keep the same time.', 'الرصيد قليل، جدّد عشان تحافظ على نفس الميعاد.')}</span></div>` : ''}
     <div class="btn-row" style="margin-top:14px">${!s ? (tr ? (tr.status === 'new' ? st('warn', t('Trial requested', 'تم طلب الحصة التجريبية')) : st('mute', t('Free trial used', 'تم استخدام الحصة التجريبية'))) : `<button class="btn" data-act="trial" data-id="${k.id}">${t('Book free trial', 'احجز الحصة المجانية')}</button>`) : ''}<a class="btn ${s ? '' : 'ghost'}" href="#/p-billing?c=${k.id}">${s ? t('Renew', 'تجديد') : t('Choose a package', 'اختر باقة')}</a><a class="btn text" href="#/p-progress?c=${k.id}">${t('Progress', 'التقدم')}</a></div></section>`; }).join('')}
  <section class="panel c6" style="display:grid;place-items:center"><button class="btn ghost" data-act="add-kid">${ic('plus', 18)} ${t('Add another child', 'إضافة طفل آخر')}</button></section></div>`;
} };

function kidForm(k = {}) {
  return `${mHead(k.id ? t('Edit child', 'تعديل بيانات الطفل') : t('Add a child', 'إضافة طفل'))}<form id="kidF" data-id="${k.id || ''}" novalidate>
   ${field('kn', t("Child's name", 'اسم الطفل'), inp('kn', `value="${esc(k.name || '')}" required`))}
   <div class="row2">${field('ky', t('Birth year', 'سنة الميلاد'), inp('ky', `type="number" min="2005" max="${new Date().getFullYear() - 3}" value="${k.birth_year || ''}" dir="ltr"`))}${field('kg', t('Gender', 'النوع'), `<select class="input" id="kg"><option value="m" ${k.gender === 'm' ? 'selected' : ''}>${t('Boy', 'ولد')}</option><option value="f" ${k.gender === 'f' ? 'selected' : ''}>${t('Girl', 'بنت')}</option></select>`)}</div>
   ${field('kp', t('Program', 'البرنامج'), `<select class="input" id="kp">${Object.entries(PROG).map(([v, l]) => `<option value="${v}" ${k.program === v ? 'selected' : ''}>${t(...l)}</option>`).join('')}</select>`)}
   ${field('kl', t('Current level (optional)', 'المستوى الحالي (اختياري)'), inp('kl', `value="${esc(k.level || '')}" placeholder="${t("e.g. memorized 5 surahs of Juz' Amma", 'مثال: حافظ 5 سور من جزء عمّ')}"`))}
   <div class="btn-row" style="justify-content:space-between">${k.id ? `<button type="button" class="btn text" style="color:var(--err)" data-act="del-kid" data-id="${k.id}">${t('Delete', 'حذف')}</button>` : '<span></span>'}<button class="btn" type="submit">${t('Save', 'حفظ')}</button></div></form>`;
}
ACTS['add-kid'] = () => openModal(kidForm());
ACTS['edit-kid'] = async d => { const k = await q(sb.from('children').select('*').eq('id', d.id).single()); openModal(kidForm(k)); };
ACTS['del-kid'] = async d => { if (!confirm(t('Delete this child and all their records?', 'حذف الطفل وكل بياناته؟'))) return; await q(sb.from('children').delete().eq('id', d.id)); closeModal(); render(); };
ACTS.kid = d => { curKid = d.id; render(); };
ACTS.early = () => toast(t('The join button opens 10 minutes before the lesson.', 'زرار الدخول بيفتح قبل الحصة بـ 10 دقائق.'));
FORMS.kidF = async f => {
  const name = val('kn'); if (name.length < 2) return ferr('kn', t("Enter the child's name.", 'اكتب اسم الطفل.'));
  const row = { name, birth_year: +val('ky') || null, gender: val('kg'), program: val('kp'), level: val('kl') };
  if (f.dataset.id) await q(sb.from('children').update(row).eq('id', f.dataset.id)); else await q(sb.from('children').insert({ ...row, parent_id: S.me.id }));
  closeModal(); toast(t('Saved', 'تم الحفظ')); render();
};
ACTS.trial = d => openModal(`${mHead(t('Book the free trial lesson', 'حجز الحصة التجريبية المجانية'), t('30 minutes · free', '30 دقيقة · مجانًا'))}<form id="trialF" data-id="${d.id}" novalidate>
  <div class="field"><span class="lbl">${t('Preferred days', 'الأيام المناسبة')}</span><div class="chips sm">${[['Sat', 'السبت'], ['Sun', 'الأحد'], ['Mon', 'الاثنين'], ['Tue', 'الثلاثاء'], ['Wed', 'الأربعاء'], ['Thu', 'الخميس'], ['Fri', 'الجمعة']].map(([e, a]) => `<label><input type="checkbox" name="td" value="${t(e, a)}"><span>${t(e, a)}</span></label>`).join('')}</div><span class="err" id="td-e" hidden></span></div>
  <div class="field"><span class="lbl">${t('Preferred time', 'الوقت المناسب')}</span><div class="chips sm">${[t('Morning', 'صباحًا'), t('Afternoon', 'بعد الظهر'), t('Evening', 'مساءً')].map(x => `<label><input type="checkbox" name="tt" value="${x}"><span>${x}</span></label>`).join('')}</div></div>
  ${field('tn', t('Anything we should know? (optional)', 'أي ملاحظات؟ (اختياري)'), `<textarea class="input" id="tn" style="min-height:70px"></textarea>`)}
  <p class="small muted">${t('Our team will confirm the time with you on WhatsApp.', 'فريقنا هيأكد معاك الميعاد على واتساب.')}</p><button class="btn block" type="submit">${t('Send request', 'إرسال الطلب')}</button></form>`);
FORMS.trialF = async f => {
  const days = $$('input[name=td]:checked').map(x => x.value), times = $$('input[name=tt]:checked').map(x => x.value);
  if (!days.length) return ferr('td', t('Choose at least one day.', 'اختر يوم واحد على الأقل.'));
  await q(sb.from('trial_requests').insert({ parent_id: S.me.id, child_id: f.dataset.id, preferred: [days.join('، '), times.join('، '), val('tn')].filter(Boolean).join(' | ') }));
  closeModal(); toast(t('Request sent. We will contact you soon.', 'تم إرسال الطلب، وهنتواصل معاك قريب.')); render();
};

VIEWS['p-lessons'] = { role: 'parent', title: ['Lessons', 'الحصص'], async render() {
  const ks = await kids(); const k = pickKid(ks);
  if (!k) return `<div class="panel">${emptyBox('cal', t('No children yet', 'لا يوجد أطفال'), '', `<button class="btn" data-act="add-kid">${t('Add a child', 'إضافة طفل')}</button>`)}</div>`;
  const ls = await q(sb.from('lessons').select('*, change_requests(status, kind)').eq('child_id', k.id).order('starts_at', { ascending: false }).limit(60));
  const up = ls.filter(l => ['scheduled', 'live'].includes(l.status) && new Date(l.starts_at) > Date.now() - l.minutes * 60e3).reverse(), past = ls.filter(l => !up.includes(l));
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return kidSwitch(ks) + `<div class="tz-line">${ic('globe', 16)} ${t('Times shown in', 'المواعيد بتوقيت')} <b class="num">${esc(tz)}</b></div>
  <div class="panel" style="margin-bottom:18px"><header><h2>${t('Upcoming', 'القادمة')}</h2></header>${up.length ? `<div class="rows">${up.map(l => { const cr = (l.change_requests || []).find(c => c.status === 'pending'), late = new Date(l.starts_at) - Date.now() < 8 * 3600e3;
    return `<div class="rowi" style="flex-wrap:wrap"><div class="ico" style="width:52px;height:52px;display:grid;text-align:center;line-height:1.1"><b style="font-size:17px">${fD(l.starts_at, { day: 'numeric' })}</b><small style="font-size:11px">${fD(l.starts_at, { month: 'short' })}</small></div><div class="grow"><b>${fD(l.starts_at, { weekday: 'long' })} · ${fT(l.starts_at)}</b><small>${esc(l.topic || t(...PROG[k.program]))}${l.is_trial ? ' · ' + t('Free trial', 'تجريبية') : ''}</small></div>
     ${canJoin(l) ? `<a class="btn sm gold" href="#/class?l=${l.id}">${ic('video', 16)} ${t('Join', 'دخول')}</a>` : cr ? st('warn', cr.kind === 'cancel' ? t('Cancellation requested', 'طلب إلغاء') : t('Reschedule requested', 'طلب تأجيل')) : late ? `<span class="xs muted">${t('Changes closed (8h rule)', 'التعديل مقفول (قبلها بـ8 ساعات)')}</span>` : `<div class="btn-row" style="gap:6px"><button class="btn ghost sm" data-act="req" data-k="reschedule" data-id="${l.id}">${t('Reschedule', 'تأجيل')}</button><button class="btn text sm" data-act="req" data-k="cancel" data-id="${l.id}">${t('Cancel', 'إلغاء')}</button></div>`}</div>`; }).join('')}</div>` : emptyBox('cal', t('No upcoming lessons', 'لا توجد حصص قادمة'), t('Lessons appear here once the admin schedules them.', 'الحصص بتظهر هنا بعد ما الإدارة تحددها.'))}</div>
  <div class="panel" style="padding:8px 12px"><header style="padding:8px"><h2>${t('History', 'السجل')}</h2></header>${past.length ? `<table class="tbl stack"><thead><tr><th>${t('Date', 'التاريخ')}</th><th>${t('Lesson', 'الدرس')}</th><th>${t('Attendance', 'الحضور')}</th><th>${t('Teacher notes', 'ملاحظات المعلم')}</th></tr></thead><tbody>${past.map(l => `<tr><td data-l="${t('Date', 'التاريخ')}">${fD(l.starts_at)} · ${fT(l.starts_at)}</td><td data-l="${t('Lesson', 'الدرس')}">${esc(l.topic || '—')}</td><td data-l="${t('Attendance', 'الحضور')}">${lst(l.status)}${l.status === 'absent' && !l.counted ? `<div class="xs muted">${t('Not deducted', 'لم تُخصم')}</div>` : ''}</td><td data-l="${t('Teacher notes', 'ملاحظات المعلم')}">${esc(l.summary || '—')}</td></tr>`).join('')}</tbody></table>` : `<p class="muted small" style="padding:8px">${t('No past lessons yet.', 'لا توجد حصص سابقة.')}</p>`}
  <p class="xs muted" style="padding:8px">${t('Reschedule or cancel up to 8 hours before. The first 2 absences in a package are not deducted.', 'التأجيل أو الإلغاء متاح لحد قبل الحصة بـ8 ساعات. أول غيابين في الباقة مش بيتخصموا.')}</p></div>`;
} };
ACTS.req = d => openModal(`${mHead(d.k === 'cancel' ? t('Cancel this lesson?', 'إلغاء الحصة؟') : t('Request a new time', 'طلب موعد جديد'), t('The admin will confirm.', 'الإدارة هتأكد الطلب.'))}<form id="reqF" data-id="${d.id}" data-k="${d.k}" novalidate>
  ${field('rr', t('Reason', 'السبب'), inp('rr', 'required'))}${d.k === 'reschedule' ? field('rp', t('Preferred new times', 'المواعيد المقترحة'), inp('rp', `placeholder="${t('e.g. Sunday 5 PM or Monday 6 PM', 'مثال: الأحد 5 م أو الاثنين 6 م')}"`)) : ''}
  <button class="btn block" type="submit">${t('Send request', 'إرسال الطلب')}</button></form>`);
FORMS.reqF = async f => { if (!val('rr')) return ferr('rr', t('Write the reason.', 'اكتب السبب.')); await q(sb.from('change_requests').insert({ lesson_id: f.dataset.id, parent_id: S.me.id, kind: f.dataset.k, reason: val('rr'), preferred: val('rp') })); closeModal(); toast(t('Request sent', 'تم إرسال الطلب')); render(); };

VIEWS['p-homework'] = { role: 'parent', title: ['Homework', 'الواجبات'], async render() {
  const ks = await kids(); const k = pickKid(ks);
  if (!k) return `<div class="panel">${emptyBox('task', t('No children yet', 'لا يوجد أطفال'), '')}</div>`;
  const hw = await q(sb.from('homework').select('*, submissions(*)').eq('child_id', k.id).order('created_at', { ascending: false }));
  const state = h => { const s = (h.submissions || []).sort((a, b) => b.created_at.localeCompare(a.created_at))[0]; return !s ? ['warn', t('To do', 'مطلوب')] : s.status === 'reviewed' ? ['ok', t('Reviewed', 'تمت المراجعة')] : s.status === 'redo' ? ['err', t('Redo', 'إعادة')] : ['info', t('Submitted', 'تم التسليم')]; };
  return kidSwitch(ks) + `<div class="panel">${hw.length ? `<div class="rows">${hw.map(h => `<a class="rowi" href="#/p-hw?id=${h.id}"><div class="ico" style="width:44px;height:44px">${ic('task', 20)}</div><div class="grow"><b>${esc(h.title)}</b><small>${h.due_on ? t('Due', 'التسليم') + ' ' + fD(h.due_on) : ''}</small></div>${st(...state(h))}${ic('chev', 18, 'flip')}</a>`).join('')}</div>` : emptyBox('task', t('No homework yet', 'لا توجد واجبات'), t('Homework from the teacher appears here.', 'واجبات المعلم بتظهر هنا.'))}</div>`;
} };
VIEWS['p-hw'] = { role: 'parent', title: ['Homework', 'الواجب'], nav: 'p-homework', async render() {
  const h = await q(sb.from('homework').select('*, submissions(*)').eq('id', S.params.id).single());
  const subs = (h.submissions || []).sort((a, b) => b.created_at.localeCompare(a.created_at)), last = subs[0];
  const att = h.file_path ? `<div class="att" style="margin-top:14px"><div class="ft">${ic('file', 18)}</div><div class="grow"><b style="font-size:14.5px">${esc(h.file_path.split('/').pop())}</b></div><button class="btn ghost sm" data-act="open-file" data-b="homework" data-p="${esc(h.file_path)}">${t('Open', 'فتح')}</button></div>` : '';
  const form = !last || last.status === 'redo' ? `<form id="hwF" data-id="${h.id}" novalidate style="margin-top:22px">${field('ha', t('Answer or note (optional)', 'الإجابة أو ملاحظة (اختياري)'), `<textarea class="input" id="ha"></textarea>`)}
    <div class="field"><span class="lbl">${t('Attach recording, photo or PDF', 'إرفاق تسجيل أو صورة أو PDF')}</span><label class="drop"><input type="file" id="hf" multiple accept="audio/*,image/*,.pdf" class="sr">${ic('upload', 24)}<b>${t('Choose files (max 10 MB each)', 'اختر الملفات (حد أقصى 10 ميجا للملف)')}</b><span class="xs muted" id="hfl"></span></label><span class="err" id="ha-e" hidden></span></div>
    <button class="btn" type="submit">${t('Submit homework', 'تسليم الواجب')}</button></form>` : '';
  return `<a class="btn text sm" href="#/p-homework">${ic('arrow', 18, 'flip back')} ${t('All homework', 'كل الواجبات')}</a><div class="dash" style="margin-top:10px"><section class="panel c8"><h2 class="h3" style="font-size:26px;margin:0 0 6px">${esc(h.title)}</h2>${h.due_on ? `<span class="small muted">${t('Due', 'التسليم')} ${fD(h.due_on, { weekday: 'long', day: 'numeric', month: 'long' })}</span>` : ''}
   ${h.instructions ? `<p style="margin-top:16px;white-space:pre-wrap">${esc(h.instructions)}</p>` : ''}${att}
   ${last ? `<h3 style="font-size:16px;margin:22px 0 8px">${t('Your submission', 'التسليم')}</h3><div class="fb">${esc(last.body || '—')}${(last.files || []).map(p => `<div><button class="btn text sm" data-act="open-file" data-b="homework" data-p="${esc(p)}">${ic('file', 16)} ${esc(p.split('/').pop())}</button></div>`).join('')}</div>` : ''}
   ${last?.feedback ? `<h3 style="font-size:16px;margin:22px 0 8px">${t('Teacher feedback', 'ملاحظات المعلم')}</h3><div class="fb">${esc(last.feedback)}</div>` : ''}${form}</section></div>`;
}, after() { const f = $('#hf'); if (f) f.onchange = () => { $('#hfl').textContent = [...f.files].map(x => x.name).join('، '); }; } };
ACTS['open-file'] = async d => { const u = await signed(d.b, d.p); window.open(u, '_blank', 'noopener'); };
FORMS.hwF = async f => {
  const files = [...($('#hf')?.files || [])]; if (!val('ha') && !files.length) return ferr('ha', t('Write an answer or attach a file.', 'اكتب إجابة أو أرفق ملف.'));
  const paths = []; for (const x of files) paths.push(await upload('homework', `${S.me.id}/${f.dataset.id}/${safeName(x)}`, x));
  await q(sb.from('submissions').insert({ homework_id: f.dataset.id, body: val('ha'), files: paths })); toast(t('Homework submitted', 'تم تسليم الواجب')); render();
};

VIEWS['p-progress'] = { role: 'parent', title: ['Progress', 'التقدم'], nav: 'p-home', async render() {
  const ks = await kids(); if (S.params.c) curKid = S.params.c; const k = pickKid(ks); if (!k) return '';
  const pr = await q(sb.from('progress').select('*').eq('child_id', k.id));
  return kidSwitch(ks) + `<section class="panel"><header><h2>${t('Memorization map', 'خريطة الحفظ')} · ${esc(k.name)}</h2>${st('ok', `${n(pr.filter(p => p.state === 'memorized' && !p.unit.startsWith('juz:')).length)} / 114 ${t('surahs', 'سورة')}`)}</header>${surMap(pr)}</section>`;
} };
const QURAN = [["الفاتحة", 1], ["البقرة", 1], ["آل عمران", 3], ["النساء", 4], ["المائدة", 6], ["الأنعام", 7], ["الأعراف", 8], ["الأنفال", 9], ["التوبة", 10], ["يونس", 11], ["هود", 11], ["يوسف", 12], ["الرعد", 13], ["إبراهيم", 13], ["الحجر", 14], ["النحل", 14], ["الإسراء", 15], ["الكهف", 15], ["مريم", 16], ["طه", 16], ["الأنبياء", 17], ["الحج", 17], ["المؤمنون", 18], ["النور", 18], ["الفرقان", 18], ["الشعراء", 19], ["النمل", 19], ["القصص", 20], ["العنكبوت", 20], ["الروم", 21], ["لقمان", 21], ["السجدة", 21], ["الأحزاب", 21], ["سبأ", 22], ["فاطر", 22], ["يس", 22], ["الصافات", 23], ["ص", 23], ["الزمر", 23], ["غافر", 24], ["فصلت", 24], ["الشورى", 25], ["الزخرف", 25], ["الدخان", 25], ["الجاثية", 25], ["الأحقاف", 26], ["محمد", 26], ["الفتح", 26], ["الحجرات", 26], ["ق", 26], ["الذاريات", 26], ["الطور", 27], ["النجم", 27], ["القمر", 27], ["الرحمن", 27], ["الواقعة", 27], ["الحديد", 27], ["المجادلة", 28], ["الحشر", 28], ["الممتحنة", 28], ["الصف", 28], ["الجمعة", 28], ["المنافقون", 28], ["التغابن", 28], ["الطلاق", 28], ["التحريم", 28], ["الملك", 29], ["القلم", 29], ["الحاقة", 29], ["المعارج", 29], ["نوح", 29], ["الجن", 29], ["المزمل", 29], ["المدثر", 29], ["القيامة", 29], ["الإنسان", 29], ["المرسلات", 29], ["النبأ", 30], ["النازعات", 30], ["عبس", 30], ["التكوير", 30], ["الانفطار", 30], ["المطففين", 30], ["الانشقاق", 30], ["البروج", 30], ["الطارق", 30], ["الأعلى", 30], ["الغاشية", 30], ["الفجر", 30], ["البلد", 30], ["الشمس", 30], ["الليل", 30], ["الضحى", 30], ["الشرح", 30], ["التين", 30], ["العلق", 30], ["القدر", 30], ["البينة", 30], ["الزلزلة", 30], ["العاديات", 30], ["القارعة", 30], ["التكاثر", 30], ["العصر", 30], ["الهمزة", 30], ["الفيل", 30], ["قريش", 30], ["الماعون", 30], ["الكوثر", 30], ["الكافرون", 30], ["النصر", 30], ["المسد", 30], ["الإخلاص", 30], ["الفلق", 30], ["الناس", 30]];
const SURAHS = QURAN.slice(77).map(x => x[0]);
const JALIGN = { 1: 1, 26: 46, 28: 58, 29: 67, 30: 78 };
const surJuz = i => { const a = QURAN[i][1]; if (i === 113) return [a, 30]; const nx = QURAN[i + 1][1], b = JALIGN[nx] === i + 2 ? nx - 1 : nx; return [a, Math.max(a, b)]; };
const QJ = { j: 30 };
const surMap = (pr, editable) => { const m = Object.fromEntries(pr.map(p => [p.unit, p.state])); const cls = { memorized: 'm', revision: 'r', current: 'c' }; const T = editable ? 'button' : 'div';
  const inJ = j => QURAN.map((x, i) => [x[0], i + 1, surJuz(i)]).filter(x => x[2][0] <= j && x[2][1] >= j);
  const memJ = j => inJ(j).filter(x => m[x[0]] === 'memorized').length;
  return `<div class="legend"><span><i style="background:var(--forest)"></i>${t('Memorized', 'محفوظ')}</span><span><i style="background:var(--botanical)"></i>${t('Revision', 'مراجعة')}</span><span><i style="background:var(--paper);border:1.5px solid var(--gold)"></i>${t('Current', 'الحالي')}</span></div>
  <h3 class="qh">${t('The 30 parts (ajzāʾ)', 'الأجزاء الثلاثين')} <span class="xs muted">${n(Object.entries(m).filter(([k, v]) => k.startsWith('juz:') && v === 'memorized').length)} / 30 ${t('memorized', 'محفوظ')}</span></h3>
  <div class="jmap">${[...Array(30)].map((_, k) => { const j = k + 1, u = 'juz:' + j, all = inJ(j).length; return `<${T} class="sur jz ${cls[m[u]] || ''} ${QJ.j === j ? 'sel' : ''}" ${editable ? `data-act="sur" data-u="${u}" data-s="${m[u] || ''}"` : `data-act="juzsel" data-k="${j}" role="button" tabindex="0"`}>${t('Juz', 'الجزء')} ${n(j)}<small>${n(memJ(j))}/${n(all)} ${t('surahs', 'سورة')}</small></${T}>`; }).join('')}</div>
  <div class="qsel"><label class="small" for="juzS"><b>${t('Surahs of part', 'سور الجزء')}</b></label><select class="input" id="juzS" data-chg="juzsel">${[...Array(30)].map((_, k) => `<option value="${k + 1}" ${QJ.j === k + 1 ? 'selected' : ''}>${t('Juz', 'الجزء')} ${n(k + 1)}${k === 29 ? ' · ' + t("'Amma", 'عمّ') : k === 28 ? ' · ' + t('Tabarak', 'تبارك') : ''}</option>`).join('')}</select><span class="xs muted">${n(QURAN.filter(x => m[x[0]] === 'memorized').length)} / 114 ${t('surahs memorized', 'سورة محفوظة')}</span></div>
  <div class="smap">${inJ(QJ.j).map(([s, no]) => `<${T} class="sur ${cls[m[s]] || ''}" ${editable ? `data-act="sur" data-u="${s}" data-s="${m[s] || ''}"` : ''}>${s}<small>${no}</small></${T}>`).join('')}</div>`; };
ACTS.juzsel = d => { QJ.j = +d.k; render(); };
document.addEventListener('change', e => { if (e.target.dataset.chg === 'juzsel') { QJ.j = +e.target.value; render(); } });


VIEWS['p-billing'] = { role: 'parent', title: ['Packages & payments', 'الباقات والمدفوعات'], async render() {
  const [ks, pk, pays] = await Promise.all([kids(), q(sb.from('packages').select('*').eq('active', true).order('sort')), q(sb.from('payments').select('*, child:children(name), package:packages(name_ar,name_en)').eq('parent_id', S.me.id).order('created_at', { ascending: false }))]);
  if (!ks.length) return `<div class="panel">${emptyBox('card', t('Add a child first', 'ضيف طفل الأول'), '', `<button class="btn" data-act="add-kid">${t('Add a child', 'إضافة طفل')}</button>`)}</div>`;
  if (S.params.c) curKid = S.params.c; const k = pickKid(ks);
  return kidSwitch(ks) + `<div class="dash"><section class="panel c12"><header><h2>${t('Choose a package for', 'اختر باقة لـ')} ${esc(k.name)}</h2></header>
   <div class="pk-grid">${pk.map(p => `<button class="pk-card" data-act="buy" data-p="${p.id}" data-c="${k.id}"><b>${t(p.name_en, p.name_ar)}</b><span class="pk-price">${money(p.price_egp)}</span><span>${n(p.lessons)} ${t('lessons', 'حصة')} · ${n(p.minutes)} ${t('min each', 'دقيقة للحصة')}</span><span class="xs muted">${t(`${n(p.period_days)} days · about ${money(Math.round(p.price_egp / p.lessons))} per lesson`, `${n(p.period_days)} يوم · حوالي ${money(Math.round(p.price_egp / p.lessons))} للحصة`)}</span><span class="btn sm" style="margin-top:8px">${t('Choose', 'اختيار')}</span></button>`).join('')}</div>
   <p class="xs muted" style="margin-top:12px">${t('Renewal is manual. The first 2 absences per package are not deducted. Changes up to 8 hours before a lesson.', 'التجديد يدوي. أول غيابين في الباقة مش بيتخصموا. التعديل لحد قبل الحصة بـ8 ساعات.')}</p></section>
  ${panel(t('Payment history', 'سجل المدفوعات'), pays.length ? `<div class="rows">${pays.map(p => `<div class="rowi"><div class="grow"><b class="num">${p.ref}</b><small>${fD(p.created_at)} · ${esc(p.child?.name)} · ${t(p.package?.name_en, p.package?.name_ar)} · ${money(p.amount_egp)}</small>${p.admin_note ? `<small>${esc(p.admin_note)}</small>` : ''}</div>${st(PST[p.status][0], t(PST[p.status][1], PST[p.status][2]))}</div>`).join('')}</div>` : `<p class="muted small">${t('No payments yet.', 'لا توجد مدفوعات.')}</p>`, '', 'c12')}</div>`;
} };
ACTS.buy = async d => {
  const p = await q(sb.from('packages').select('*').eq('id', d.p).single());
  openModal(`${mHead(t('Pay for the package', 'دفع الباقة'), `${t(p.name_en, p.name_ar)} · ${money(p.price_egp)}`)}<form id="payF" data-p="${p.id}" data-c="${d.c}" novalidate>
   <div class="field"><span class="lbl">${t('Payment method', 'طريقة الدفع')}</span><div class="chips">${[['instapay', 'InstaPay'], ['vodafone', 'Vodafone Cash']].map(([v, l], i) => `<label><input type="radio" name="pm" value="${v}" ${i ? '' : 'checked'}><span>${l}</span></label>`).join('')}<label><input type="radio" name="pm" value="kashier" disabled><span style="opacity:.55">${t('Card (Kashier) · soon', 'بطاقة (Kashier) · قريبًا')}</span></label></div></div>
   <div class="summary"><div class="r"><span>${t('Amount', 'المبلغ')}</span><b>${money(p.price_egp)}</b></div><div class="r"><span>${t('Send to', 'ابعت على')}</span><span class="num" dir="ltr">${PHONES[0]}</span></div><div class="r"><span>${t('Write in the transfer note', 'اكتب في ملاحظة التحويل')}</span><span>${t("Child's name", 'اسم الطفل')}</span></div></div>
   <div class="field" style="margin-top:14px"><span class="lbl">${t('Upload the transfer screenshot', 'ارفع صورة التحويل')}</span><label class="drop"><input type="file" id="pf" accept="image/*,.pdf" class="sr">${ic('upload', 24)}<b>${t('Choose screenshot', 'اختر الصورة')}</b><span class="xs muted" id="pfl"></span></label><span class="err" id="pf-e" hidden></span></div>
   <p class="small muted">${t('We activate the package after verifying the transfer, usually the same day.', 'بنفعّل الباقة بعد التأكد من التحويل، غالبًا في نفس اليوم.')}</p><button class="btn block" type="submit">${t('Submit payment', 'إرسال الدفع')}</button></form>`);
  $('#pf').onchange = e => { $('#pfl').textContent = e.target.files[0]?.name || ''; };
};
FORMS.payF = async f => {
  const file = $('#pf').files[0]; if (!file) return ferr('pf', t('Upload the transfer screenshot.', 'ارفع صورة التحويل.'));
  const p = await q(sb.from('packages').select('price_egp').eq('id', f.dataset.p).single());
  const path = await upload('proofs', `${S.me.id}/${safeName(file)}`, file);
  const r = await q(sb.from('payments').insert({ parent_id: S.me.id, child_id: f.dataset.c, package_id: +f.dataset.p, method: $('input[name=pm]:checked').value, amount_egp: p.price_egp, proof_path: path }).select().single());
  closeModal(); toast(t(`Payment ${r.ref} received. We will verify it soon.`, `تم استلام الدفع ${r.ref}، وهنراجعه قريب.`)); render();
};

VIEWS['p-settings'] = { role: 'parent', title: ['Account', 'الحساب'], async render() { return accountForm(); } };
const accountForm = (extra = '') => `<div class="dash"><section class="panel c7"><header><h2>${t('Your details', 'بياناتك')}</h2></header><form id="meF" novalidate>${field('mn', t('Full name', 'الاسم بالكامل'), inp('mn', `value="${esc(S.me.full_name)}"`))}${field('mp', t('Mobile / WhatsApp', 'الموبايل / واتساب'), inp('mp', `value="${esc(S.me.phone || '')}" dir="ltr"`))}<div class="field"><span class="lbl">${isPhoneUser() ? t('Login number', 'رقم الدخول') : t('Email', 'الإيميل')}</span><span class="num" dir="ltr">${esc(isPhoneUser() ? shownPhone() : S.user.email)}</span></div><button class="btn" type="submit">${t('Save', 'حفظ')}</button></form>${extra}</section>
  <section class="panel c5"><header><h2>${t('Help', 'المساعدة')}</h2></header><div class="summary">${PHONES.map(p => `<div class="r"><span>WhatsApp</span><a class="num" dir="ltr" href="https://wa.me/2${p}" target="_blank" rel="noopener">+20 ${p.slice(1)}</a></div>`).join('')}<div class="r"><span>${t('Email', 'الإيميل')}</span><a href="mailto:${EMAIL}">${EMAIL}</a></div></div><p class="small" style="margin-top:12px"><a href="#/terms">${t('Terms', 'الشروط')}</a> · <a href="#/privacy">${t('Privacy', 'الخصوصية')}</a></p></section></div>`;
FORMS.meF = async () => { await q(sb.from('profiles').update({ full_name: val('mn'), phone: val('mp') }).eq('id', S.me.id)); S.me.full_name = val('mn'); S.me.phone = val('mp'); toast(t('Saved', 'تم الحفظ')); render(); };
