/* NAPTA platform — admin */
NAV.admin = [['a-home', 'home', ['Overview', 'نظرة عامة']], ['a-payments', 'card', ['Payments', 'المدفوعات']], ['a-children', 'users', ['Students', 'الطلاب']], ['a-teachers', 'book', ['Teachers', 'المعلمون']], ['a-schedule', 'clock', ['Teachers’ schedule', 'جدول المعلمين']], ['a-lessons', 'cal', ['Lessons', 'الحصص']], ['a-packages', 'gear', ['Packages', 'الباقات']]];
VIEWS['a-home'] = { role: 'admin', title: ['Overview', 'نظرة عامة'], async render() {
  const c = async (tb, f) => { let x = sb.from(tb).select('*', { count: 'exact', head: true }); if (f) x = f(x); const { count } = await x; return count || 0; };
  const [pay, tr, cr, kids, today] = await Promise.all([c('payments', x => x.eq('status', 'pending')), c('trial_requests', x => x.eq('status', 'new')), c('change_requests', x => x.eq('status', 'pending')), c('children'), c('lessons', x => x.gte('starts_at', new Date(new Date().setHours(0, 0, 0, 0)).toISOString()).lt('starts_at', new Date(new Date().setHours(24, 0, 0, 0)).toISOString()))]);
  const trials = await q(sb.from('trial_requests').select('*, child:children(name, program, birth_year), parent:profiles(full_name, phone)').eq('status', 'new').order('created_at'));
  const crs = await q(sb.from('change_requests').select('*, lesson:lessons(starts_at, child:children(name))').eq('status', 'pending').order('created_at'));
  const k = (v, l, h) => `<a class="panel c3 kpi-l" href="#/${h}"><div class="kpi"><span class="v">${n(v)}</span><span class="l">${l}</span></div></a>`;
  return `<div class="dash">${k(pay, t('payments to verify', 'مدفوعات للمراجعة'), 'a-payments')}${k(tr, t('trial requests', 'طلبات تجريبية'), 'a-home')}${k(cr, t('change requests', 'طلبات تعديل'), 'a-home')}${k(today, t('lessons today', 'حصص النهارده'), 'a-lessons')}
  ${panel(t('Free trial requests', 'طلبات الحصة التجريبية'), trials.length ? `<div class="rows">${trials.map(r => `<div class="rowi" style="flex-wrap:wrap"><div class="grow" style="min-width:220px"><b>${esc(r.child?.name)} · ${t(...PROG[r.child?.program || 'quran'])}${r.child?.birth_year ? ' · ' + ageOf(r.child.birth_year) + t(' yrs', ' سنة') : ''}</b><small>${esc(r.parent?.full_name)} · <a dir="ltr" href="https://wa.me/${waNum(r.parent?.phone)}" target="_blank" rel="noopener">${esc(r.parent?.phone || '')}</a></small><small>${esc(r.preferred)}</small></div><button class="btn sm" data-act="sched" data-c="${r.child_id}" data-trial="${r.id}">${t('Schedule trial', 'حدد الحصة')}</button><button class="btn text sm" data-act="trial-close" data-id="${r.id}">${t('Close', 'إغلاق')}</button></div>`).join('')}</div>` : `<p class="muted small">${t('No new requests.', 'لا توجد طلبات جديدة.')}</p>`, '', 'c6')}
  ${panel(t('Reschedule / cancel requests', 'طلبات التأجيل والإلغاء'), crs.length ? `<div class="rows">${crs.map(r => `<div class="rowi" style="flex-wrap:wrap"><div class="grow" style="min-width:220px"><b>${r.kind === 'cancel' ? t('Cancel', 'إلغاء') : t('Reschedule', 'تأجيل')} · ${esc(r.lesson?.child?.name)}</b><small>${fDT(r.lesson.starts_at)} · ${esc(r.reason)}${r.preferred ? ' · ' + esc(r.preferred) : ''}</small></div><button class="btn sm" data-act="cr" data-id="${r.id}" data-l="${r.lesson_id}" data-k="${r.kind}" data-ok="1">${r.kind === 'cancel' ? t('Approve', 'موافقة') : t('Approve & move', 'موافقة ونقل')}</button><button class="btn text sm" data-act="cr" data-id="${r.id}" data-ok="0">${t('Decline', 'رفض')}</button></div>`).join('')}</div>` : `<p class="muted small">${t('No pending requests.', 'لا توجد طلبات.')}</p>`, '', 'c6')}</div>`;
} };
const waNum = p => { const d = String(p || '').replace(/\D/g, ''); return d.startsWith('0') ? '2' + d : d; };
ACTS['trial-close'] = async d => { await q(sb.from('trial_requests').update({ status: 'closed' }).eq('id', d.id)); render(); };
ACTS.cr = async d => {
  if (d.ok === '1' && d.k === 'cancel') await q(sb.from('lessons').update({ status: 'cancelled' }).eq('id', d.l));
  if (d.ok === '1' && d.k === 'reschedule') { const v = prompt(t('New date & time (YYYY-MM-DD HH:MM, your local time)', 'الميعاد الجديد (YYYY-MM-DD HH:MM بتوقيتك)')); if (!v) return; const dt = new Date(v.replace(' ', 'T')); if (isNaN(dt)) return toast(t('Invalid date', 'تاريخ غير صحيح'), 1); await q(sb.from('lessons').update({ starts_at: dt.toISOString() }).eq('id', d.l)); }
  await q(sb.from('change_requests').update({ status: d.ok === '1' ? 'approved' : 'declined' }).eq('id', d.id)); toast(t('Done', 'تم')); render();
};

VIEWS['a-payments'] = { role: 'admin', title: ['Payments', 'المدفوعات'], async render() {
  const ps = await q(sb.from('payments').select('*, parent:profiles(full_name, phone), child:children(name), package:packages(name_ar,name_en,lessons)').order('created_at', { ascending: false }).limit(100));
  const pend = ps.filter(p => p.status === 'pending'), rest = ps.filter(p => p.status !== 'pending');
  const row = p => `<div class="rowi" style="flex-wrap:wrap"><div class="grow" style="min-width:240px"><b class="num">${p.ref} · ${money(p.amount_egp)}</b><small>${esc(p.parent?.full_name)} · ${esc(p.child?.name)} · ${t(p.package?.name_en, p.package?.name_ar)} · ${p.method} · ${fD(p.created_at)}</small></div>${p.proof_path ? `<button class="btn ghost sm" data-act="open-file" data-b="proofs" data-p="${esc(p.proof_path)}">${t('Proof', 'الإثبات')}</button>` : ''}${p.status === 'pending' ? `<button class="btn sm" data-act="verify" data-id="${p.id}" data-ok="1">${t('Verify & activate', 'تأكيد وتفعيل')}</button><button class="btn text sm" data-act="verify" data-id="${p.id}" data-ok="0">${t('Reject', 'رفض')}</button>` : st(PST[p.status][0], t(PST[p.status][1], PST[p.status][2]))}</div>`;
  return `<div class="dash">${panel(t('To verify', 'للمراجعة'), pend.length ? `<div class="rows">${pend.map(row).join('')}</div>` : emptyBox('check', t('Nothing to verify', 'لا يوجد'), ''), '', 'c12')}${panel(t('History', 'السجل'), `<div class="rows">${rest.map(row).join('') || '—'}</div>`, '', 'c12')}</div>`;
} };
ACTS.verify = async d => { const note = d.ok === '1' ? null : prompt(t('Reason shown to the parent', 'السبب اللي هيظهر لولي الأمر')) || ''; await q(sb.rpc('verify_payment', { p: d.id, ok: d.ok === '1', note })); toast(d.ok === '1' ? t('Package activated', 'تم تفعيل الباقة') : t('Rejected', 'تم الرفض')); render(); };

VIEWS['a-children'] = { role: 'admin', title: ['Students', 'الطلاب'], async render() {
  const [ks, ts] = await Promise.all([q(sb.from('children').select('*, parent:profiles!children_parent_id_fkey(full_name, phone), subscriptions(*)').order('created_at', { ascending: false })), teachersList()]);
  return `<div class="panel" style="padding:8px 12px"><table class="tbl stack"><thead><tr><th>${t('Student', 'الطالب')}</th><th>${t('Parent', 'ولي الأمر')}</th><th>${t('Package', 'الباقة')}</th><th>${t('Teacher', 'المعلم')}</th><th>${t('Meet link', 'لينك Meet')}</th><th></th></tr></thead><tbody>${ks.map(k => { const s = (k.subscriptions || []).find(x => x.active);
    return `<tr><td data-l="${t('Student', 'الطالب')}"><b>${esc(k.name)}</b><div class="xs muted">${t(...PROG[k.program])}${k.birth_year ? ' · ' + ageOf(k.birth_year) : ''}</div></td><td data-l="${t('Parent', 'ولي الأمر')}">${esc(k.parent?.full_name)}<div class="xs"><a dir="ltr" href="https://wa.me/${waNum(k.parent?.phone)}" target="_blank" rel="noopener">${esc(k.parent?.phone || '')}</a></div></td><td data-l="${t('Package', 'الباقة')}">${s ? `${n(s.lessons_total - s.lessons_used)} / ${n(s.lessons_total)}` : '—'}</td>
     <td data-l="${t('Teacher', 'المعلم')}"><select class="input" style="min-height:38px" data-chg="tch" data-id="${k.id}"><option value="">—</option>${ts.map(x => `<option value="${x.id}" ${x.id === k.teacher_id ? 'selected' : ''}>${esc(x.profile?.full_name)}</option>`).join('')}</select></td><td data-l="${t('Meet link', 'لينك Meet')}"><input class="input" dir="ltr" style="min-height:38px;min-width:190px;font-size:13px" type="url" placeholder="https://meet.google.com/…" value="${esc(k.meet_link || '')}" data-chg="cmeet" data-id="${k.id}"></td><td><button class="btn ghost sm" data-act="sched" data-c="${k.id}">${t('Schedule', 'جدولة')}</button></td></tr>`; }).join('')}</tbody></table>${ks.length ? '' : emptyBox('users', t('No students yet', 'لا يوجد طلاب'), '')}</div>`;
} };
const teachersList = () => q(sb.from('teachers').select('id, active, meet_link, profile:profiles(full_name, phone)').order('id'));
document.addEventListener('change', async e => { if (e.target.dataset.chg !== 'cmeet') return; const v = e.target.value.trim(); if (v && !/^https:\/\/\S+$/.test(v)) return toast(t('Paste a full link that starts with https://', 'الصق لينك كامل يبدأ بـ https://'), 1); await q(sb.from('children').update({ meet_link: v }).eq('id', e.target.dataset.id)); toast(v ? t('Meet link saved for this student', 'تم حفظ لينك Meet للطالب') : t('Meet link removed', 'تم حذف اللينك')); });
document.addEventListener('change', async e => { if (e.target.dataset.chg !== 'tch') return; await q(sb.from('children').update({ teacher_id: e.target.value || null }).eq('id', e.target.dataset.id)); toast(t('Teacher assigned', 'تم تعيين المعلم')); });
ACTS.sched = async d => {
  const [k, ts, av] = await Promise.all([q(sb.from('children').select('*, subscriptions(*)').eq('id', d.c).single()), teachersList(), q(sb.from('availability').select('*'))]);
  const s = (k.subscriptions || []).find(x => x.active), trial = !!d.trial;
  const avTxt = tid => av.filter(a => a.teacher_id === tid).map(a => `${t(...WD[a.weekday])} ${a.start_time.slice(0, 5)}–${a.end_time.slice(0, 5)}`).join(' · ');
  openModal(`${mHead(trial ? t('Schedule the free trial', 'تحديد الحصة التجريبية') : t('Schedule lessons', 'جدولة الحصص'), esc(k.name) + (s ? ` · ${n(s.lessons_total - s.lessons_used)} ${t('left', 'متبقية')}` : ''))}<form id="schedF" data-c="${k.id}" data-s="${s?.id || ''}" data-trial="${d.trial || ''}" novalidate>
   ${field('st', t('Teacher', 'المعلم'), `<select class="input" id="st">${ts.filter(x => x.active).map(x => `<option value="${x.id}" ${x.id === k.teacher_id ? 'selected' : ''}>${esc(x.profile?.full_name)}</option>`).join('')}</select>`, ts.map(x => `<span data-av="${x.id}" ${x.id === (k.teacher_id || ts[0]?.id) ? '' : 'hidden'}>${esc(avTxt(x.id) || t('No availability set', 'لم تُحدد مواعيد'))}</span>`).join(''))}
   <div class="row2">${field('sd', t('First lesson date', 'تاريخ أول حصة'), inp('sd', 'type="date" required'))}${field('sh', t('Time (your local time)', 'الوقت (بتوقيتك)'), inp('sh', 'type="time" required'))}</div>
   ${trial ? '' : `<div class="row2">${field('sw', t('Repeat weekly for', 'تكرار أسبوعي لمدة'), `<select class="input" id="sw">${[1, 2, 4, 6, 8].map(x => `<option value="${x}" ${x === 4 ? 'selected' : ''}>${x} ${t('weeks', 'أسابيع')}</option>`).join('')}</select>`)}${field('sx', t('Extra days per week', 'أيام إضافية في الأسبوع'), `<div class="chips sm">${WD.map((w, i) => `<label><input type="checkbox" name="sx" value="${i}"><span>${t(...w)}</span></label>`).join('')}</div>`)}</div>`}
   ${!trial && !s ? `<div class="note warn">${ic('alert', 18)}<span>${t('No active package: lessons will not be deducted from a balance.', 'لا توجد باقة فعّالة: الحصص مش هتتخصم من رصيد.')}</span></div>` : ''}
   <button class="btn block" type="submit" style="margin-top:12px">${t('Create lessons', 'إنشاء الحصص')}</button></form>`);
  $('#st').onchange = e => $$('[data-av]').forEach(x => x.hidden = x.dataset.av !== e.target.value);
};
FORMS.schedF = async f => {
  if (!val('sd')) return ferr('sd', t('Choose a date.', 'اختر التاريخ.')); if (!val('sh')) return ferr('sh', t('Choose a time.', 'اختر الوقت.'));
  const first = new Date(val('sd') + 'T' + val('sh')); const trial = !!f.dataset.trial; const weeks = trial ? 1 : +val('sw'); const extra = $$('input[name=sx]:checked').map(x => +x.value);
  const dates = []; for (let w = 0; w < weeks; w++) { const b = new Date(first.getTime() + w * 7 * 864e5); dates.push(b); extra.forEach(wd => { if (wd === first.getDay()) return; const x = new Date(b); x.setDate(b.getDate() + ((wd - b.getDay() + 7) % 7)); dates.push(x); }); }
  const teacher = val('st'), rows = dates.sort((a, b) => a - b).map(d => ({ child_id: f.dataset.c, teacher_id: teacher, subscription_id: trial ? null : (f.dataset.s || null), starts_at: d.toISOString(), minutes: 30, is_trial: trial, topic: trial ? t('Free trial lesson', 'الحصة التجريبية المجانية') : '' }));
  const made = await q(sb.from('lessons').insert(rows).select('id'));
  await q(sb.from('children').update({ teacher_id: teacher }).eq('id', f.dataset.c));
  if (trial) await q(sb.from('trial_requests').update({ status: 'scheduled', lesson_id: made[0].id }).eq('id', f.dataset.trial));
  closeModal(); toast(t(`${made.length} lesson(s) created`, `تم إنشاء ${made.length} حصة`)); render();
};

VIEWS['a-teachers'] = { role: 'admin', title: ['Teachers', 'المعلمون'], async render() {
  const [ts, tp, inv] = await Promise.all([teachersList(), q(sb.from('teacher_private').select('*')), q(sb.from('invites').select('*').order('created_at', { ascending: false }))]);
  const rate = id => tp.find(x => x.id === id)?.rate_egp ?? 80;
  const base = location.origin + location.pathname;
  return `<div class="dash">${panel(t('Teachers', 'المعلمون'), ts.length ? `<div class="rows">${ts.map(x => `<div class="rowi" style="flex-wrap:wrap"><span class="avatar">${esc((x.profile?.full_name || '?').slice(0, 1))}</span><div class="grow"><b>${esc(x.profile?.full_name)}</b><small dir="ltr">${esc(x.profile?.phone || '')} ${x.meet_link ? '· Meet ✓' : '· ' + t('no Meet link', 'لا يوجد لينك Meet')}</small></div><label class="small">${t('Rate', 'سعر الحصة')} <input class="input" style="width:90px;min-height:36px;display:inline-block" type="number" min="0" value="${rate(x.id)}" data-chg="rate" data-id="${x.id}"></label><label class="tg"><input type="checkbox" data-chg="tact" data-id="${x.id}" ${x.active ? 'checked' : ''}><span class="sw"></span><span class="small">${t('Active', 'نشط')}</span></label></div>`).join('')}</div>` : `<p class="muted small">${t('No teachers yet. Send an invitation.', 'لا يوجد معلمون. ابعت دعوة.')}</p>`, '', 'c7')}
  <section class="panel c5"><header><h2>${t('Invite a teacher', 'دعوة معلم')}</h2></header><form id="invF" novalidate>${field('ie', t('Teacher email', 'إيميل المعلم'), inp('ie', 'type="email" required'))}${field('in', t('Name', 'الاسم'), inp('in'))}<button class="btn block" type="submit">${t('Create invitation', 'إنشاء الدعوة')}</button></form>
   <div class="rows" style="margin-top:14px">${inv.map(i => `<div class="rowi"><div class="grow"><b dir="ltr">${esc(i.email)}</b><small>${i.used_by ? t('Used', 'مستخدمة') : `<span class="num" dir="ltr">${base}#/teacher-invite?code=${i.code}</span>`}</small></div>${i.used_by ? st('ok', '✓') : `<button class="btn ghost sm" data-act="copy" data-k="${base}#/teacher-invite?code=${i.code}">${t('Copy link', 'نسخ اللينك')}</button>`}</div>`).join('')}</div>
   <p class="xs muted">${t('Acceptance: test + interview before sending the invitation.', 'القبول: اختبار ومقابلة قبل إرسال الدعوة.')}</p></section></div>`;
} };
FORMS.invF = async () => { const e = val('ie'); if (!emailOk(e)) return ferr('ie', t('Enter a valid email.', 'اكتب إيميل صحيح.')); await q(sb.from('invites').insert({ email: e.toLowerCase(), full_name: val('in') })); toast(t('Invitation created. Copy the link and send it on WhatsApp.', 'تم إنشاء الدعوة. انسخ اللينك وابعته واتساب.')); render(); };
ACTS.copy = async d => { try { await navigator.clipboard.writeText(d.k); toast(t('Copied', 'تم النسخ')); } catch (e) { prompt('', d.k); } };
document.addEventListener('change', async e => { const c = e.target.dataset.chg; if (c === 'rate') { await q(sb.from('teacher_private').upsert({ id: e.target.dataset.id, rate_egp: +e.target.value })); toast(t('Saved', 'تم الحفظ')); } if (c === 'tact') { await q(sb.from('teachers').update({ active: e.target.checked }).eq('id', e.target.dataset.id)); toast(t('Saved', 'تم الحفظ')); } });

VIEWS['a-lessons'] = { role: 'admin', title: ['Lessons', 'الحصص'], async render() {
  const from = new Date(Date.now() - 864e5).toISOString();
  const ls = await q(sb.from('lessons').select('*, child:children(name), teacher:teachers(profile:profiles(full_name))').gte('starts_at', from).order('starts_at').limit(150));
  return `<div class="panel" style="padding:8px 12px">${ls.length ? `<table class="tbl stack"><thead><tr><th>${t('Time', 'الميعاد')}</th><th>${t('Student', 'الطالب')}</th><th>${t('Teacher', 'المعلم')}</th><th>${t('Status', 'الحالة')}</th><th></th></tr></thead><tbody>${ls.map(l => `<tr><td data-l="${t('Time', 'الميعاد')}">${fD(l.starts_at)} · ${fT(l.starts_at)}${l.is_trial ? ` <span class="st warn">${t('Trial', 'تجريبية')}</span>` : ''}</td><td data-l="${t('Student', 'الطالب')}">${esc(l.child?.name)}</td><td data-l="${t('Teacher', 'المعلم')}">${esc(l.teacher?.profile?.full_name || '—')}</td><td data-l="${t('Status', 'الحالة')}">${lst(l.status)}</td><td>${['scheduled', 'live'].includes(l.status) ? `<button class="btn text sm" data-act="lcancel" data-id="${l.id}">${t('Cancel', 'إلغاء')}</button>` : ''}</td></tr>`).join('')}</tbody></table>` : emptyBox('cal', t('No lessons', 'لا توجد حصص'), '')}</div>`;
} };
ACTS.lcancel = async d => { if (!confirm(t('Cancel this lesson?', 'إلغاء الحصة؟'))) return; await q(sb.from('lessons').update({ status: 'cancelled' }).eq('id', d.id)); render(); };

VIEWS['a-packages'] = { role: 'admin', title: ['Packages', 'الباقات'], async render() {
  const ps = await q(sb.from('packages').select('*').order('sort'));
  return `<div class="panel"><p class="small muted" style="margin-top:0">${t('Starting prices are estimates from the market. Edit anytime; existing subscriptions keep their terms.', 'الأسعار المبدئية تقديرية من السوق. عدّلها في أي وقت، والاشتراكات الحالية مش بتتأثر.')}</p>${ps.map(p => `<form class="pk-row" id="pkF" data-id="${p.id}"><input class="input" name="name_ar" value="${esc(p.name_ar)}" aria-label="AR"><input class="input" name="name_en" value="${esc(p.name_en)}" aria-label="EN"><label>${t('Lessons', 'حصص')}<input class="input" type="number" name="lessons" value="${p.lessons}"></label><label>${t('Min', 'دقيقة')}<input class="input" type="number" name="minutes" value="${p.minutes}"></label><label>${t('EGP', 'جنيه')}<input class="input" type="number" name="price_egp" value="${p.price_egp}"></label><label class="tg"><input type="checkbox" name="active" ${p.active ? 'checked' : ''}><span class="sw"></span></label><button class="btn sm" type="submit">${t('Save', 'حفظ')}</button></form>`).join('')}
   <button class="btn ghost" data-act="pk-add" style="margin-top:12px">${ic('plus', 18)} ${t('Add package', 'إضافة باقة')}</button></div>`;
} };
FORMS.pkF = async f => { const g = k => f.querySelector(`[name=${k}]`); await q(sb.from('packages').update({ name_ar: g('name_ar').value, name_en: g('name_en').value, lessons: +g('lessons').value, minutes: +g('minutes').value, price_egp: +g('price_egp').value, active: g('active').checked }).eq('id', f.dataset.id)); toast(t('Saved', 'تم الحفظ')); };
ACTS['pk-add'] = async () => { await q(sb.from('packages').insert({ name_ar: 'باقة جديدة', name_en: 'New package', lessons: 8, minutes: 30, price_egp: 800, active: false, sort: 99 })); render(); };

/* ===== teachers' weekly schedule: booked slots (student names) + free slots ===== */
const SCH = { w: 0, tid: '' };
const satStart = w => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 1) % 7) + w * 7); return d; };
const hm = x => { const [h, m] = String(x).split(':'); return +h * 60 + +m; };
VIEWS['a-schedule'] = { role: 'admin', title: ['Teachers’ schedule', 'جدول المعلمين'], async render() {
  const from = satStart(SCH.w), to = new Date(from.getTime() + 7 * 864e5);
  const [ts, av, ls] = await Promise.all([teachersList(), q(sb.from('availability').select('*')), q(sb.from('lessons').select('id, teacher_id, starts_at, minutes, status, is_trial, child:children(name)').gte('starts_at', from.toISOString()).lt('starts_at', to.toISOString()).neq('status', 'cancelled').order('starts_at'))]);
  const days = [...Array(7)].map((_, i) => { const d = new Date(from); d.setDate(from.getDate() + i); return d; });
  const today = new Date().toDateString();
  const list = ts.filter(x => !SCH.tid || x.id === SCH.tid);
  const grid = x => {
    const A = av.filter(a => a.teacher_id === x.id), Ls = ls.filter(l => l.teacher_id === x.id);
    const lm = l => { const d = new Date(l.starts_at); return d.getHours() * 60 + d.getMinutes(); };
    let lo = Math.min(...A.map(a => hm(a.start_time)), ...Ls.map(lm)), hi = Math.max(...A.map(a => hm(a.end_time)), ...Ls.map(l => lm(l) + (l.minutes || 30)));
    if (!isFinite(lo)) { lo = 15 * 60; hi = 21 * 60; } lo = Math.floor(lo / 30) * 30; hi = Math.ceil(hi / 30) * 30;
    const slots = []; for (let m = lo; m < hi; m += 30) slots.push(m);
    let free = 0, booked = 0; const seen = new Set();
    const cell = (d, m) => {
      const l = Ls.find(l => { const s = new Date(l.starts_at); return s.toDateString() === d.toDateString() && lm(l) < m + 30 && lm(l) + (l.minutes || 30) > m; });
      if (l) { if (!seen.has(l.id)) { seen.add(l.id); booked++; } return `<td class="b ${l.is_trial ? 'tr' : ''} ${l.status === 'done' ? 'dn' : ''}" title="${esc(l.child?.name || '')} · ${fT(l.starts_at)}"><b>${esc(l.child?.name || '—')}</b><small>${l.is_trial ? t('Trial', 'تجريبية') : lst(l.status).replace(/<[^>]+>/g, '')}</small></td>`; }
      const ok = A.some(a => a.weekday === d.getDay() && hm(a.start_time) <= m && hm(a.end_time) >= m + 30);
      if (ok) { free++; return `<td class="f"><span>${t('Free', 'متاح')}</span></td>`; }
      return `<td class="o"></td>`;
    };
    const lbl = m => fT(new Date(2026, 0, 1, Math.floor(m / 60), m % 60));
    const body = `<div class="sch-wrap"><table class="sch"><thead><tr><th></th>${days.map(d => `<th class="${d.toDateString() === today ? 'td' : ''}">${t(...WD[d.getDay()])}<small>${fD(d, { day: 'numeric', month: 'short' })}</small></th>`).join('')}</tr></thead><tbody>${slots.map(m => `<tr><th class="num">${lbl(m)}</th>${days.map(d => cell(d, m)).join('')}</tr>`).join('')}</tbody></table></div>`;
    return `<section class="panel c12"><header><h2>${esc(x.profile?.full_name || '')}</h2><span class="sch-k">${st('ok', `${n(booked)} ${t('booked', 'محجوزة')}`)} ${st('mute', `${n(free)} ${t('free slots', 'مواعيد فاضية')}`)}</span></header>${A.length ? '' : `<p class="xs muted" style="margin-top:0">${t('This teacher has not set availability yet.', 'المعلم لسه محددش مواعيده المتاحة.')}</p>`}${body}</section>`;
  };
  return `<div class="sch-bar panel"><div class="pager"><button class="tb" data-act="schw" data-k="-1" aria-label="${t('Previous week', 'الأسبوع اللي فات')}">${ic('chev', 18, 'flip back')}</button><b class="small">${fD(days[0], { day: 'numeric', month: 'short' })} – ${fD(days[6], { day: 'numeric', month: 'short' })}</b><button class="tb" data-act="schw" data-k="1" aria-label="${t('Next week', 'الأسبوع الجاي')}">${ic('chev', 18, 'flip')}</button>${SCH.w ? `<button class="btn text sm" data-act="schw" data-k="0">${t('This week', 'الأسبوع ده')}</button>` : ''}</div>
   <select class="input" style="min-height:40px;max-width:240px" data-chg="scht"><option value="">${t('All teachers', 'كل المعلمين')}</option>${ts.map(x => `<option value="${x.id}" ${x.id === SCH.tid ? 'selected' : ''}>${esc(x.profile?.full_name)}</option>`).join('')}</select>
   <div class="legend" style="margin:0"><span><i style="background:var(--forest)"></i>${t('Booked', 'محجوز')}</span><span><i style="background:var(--gold)"></i>${t('Trial', 'تجريبية')}</span><span><i style="background:var(--botanical)"></i>${t('Free', 'متاح')}</span><span><i style="background:#F1ECE0"></i>${t('Off', 'غير متاح')}</span></div></div>
  <div class="dash" style="margin-top:14px">${list.map(grid).join('') || emptyBox('users', t('No teachers yet', 'لا يوجد معلمون'), '')}</div>`;
} };
ACTS.schw = d => { SCH.w = d.k === '0' ? 0 : SCH.w + +d.k; render(); };
document.addEventListener('change', e => { if (e.target.dataset.chg === 'scht') { SCH.tid = e.target.value; render(); } });
