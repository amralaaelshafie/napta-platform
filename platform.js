/* NAPTA platform bundle */
{
const I = {
  home:'<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z"/><path d="M4 19a2 2 0 0 1 2-2h13"/>',
  task:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  user:'<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/><path d="M4 20c1.5-3.5 4.4-5 8-5s6.5 1.5 8 5"/>',
  bell:'<path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4l2-2Z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
  video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  spk:'<path d="M4 9v6h4l5 4V5L8 9H4Z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
  wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19" r="1"/>',
  check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>', x:'<path d="M6 6l12 12M18 6 6 18"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>', chev:'<path d="m9 6 6 6-6 6"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  alert:'<path d="M12 3 2 20h20L12 3Z"/><path d="M12 10v4M12 17h.01"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  file:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Z"/><path d="M14 3v6h6"/>',
  upload:'<path d="M12 16V4M7 9l5-5 5 5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
  star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/>',
  leaf:'<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15"/><path d="M5 19 14 10"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', swap:'<path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
  msg:'<path d="M4 5h16v11H8l-4 4V5Z"/>', logout:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"/>',
  shield:'<path d="M12 3 5 6v5c0 4.4 2.9 8.3 7 9.5 4.1-1.2 7-5.1 7-9.5V6l-7-3Z"/>'
};
Object.assign(I, {
  pen: '<path d="M4 20l4-1 11-11-3-3L5 16l-1 4Z"/><path d="m14 6 3 3"/>',
  hl: '<path d="m9 15-4 4h5l2-2"/><path d="m8 14 7-11 6 6-11 7-2-2Z"/>',
  eraser: '<path d="m7 21-4-4 10-10 7 7-7 7H7Z"/><path d="M21 21H7"/>',
  line: '<path d="M5 19 19 5"/>', undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', screen: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
  board: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20l4-4 4 4M7 9h6M7 12h9"/>', hand: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7 6 6 0 0 1-5-3l-2.6-4.4a1.5 1.5 0 0 1 2.5-1.6L8 15"/>',
  end: '<path d="M3 15.5c5-4.7 13-4.7 18 0l-2.4 2.4-3.3-1.6v-2.8a11 11 0 0 0-6.6 0v2.8L5.4 17.9 3 15.5Z"/>', users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.4 3.4-5 6.5-5s5.5 1.6 6.5 5"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.4 0 4 1.3 4.6 4"/>',
  img: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>', micoff: '<path d="M4 4l16 16"/><path d="M9 9v2a3 3 0 0 0 5 2.2M15 11V6a3 3 0 0 0-5.7-1.3M5 11a7 7 0 0 0 11.5 5.3M19 11a7 7 0 0 1-.6 2.8M12 18v3"/>',
  camoff: '<path d="M4 4l16 16"/><path d="M16 10l5-3v10l-3-1.8M14.5 18H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h1M10 6h4a2 2 0 0 1 2 2v3"/>', send: '<path d="M4 12 20 4l-6 16-3-7-7-1Z"/>',
  play: '<path d="M7 4v16l13-8L7 4Z"/>', pause: '<path d="M7 4h4v16H7zM13 4h4v16h-4z"/>', lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', grid: '<path d="M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18"/>'
});
/* NAPTA platform — core: config, i18n, helpers, auth, router, shell */
const CFG = window.NAPTA_CFG || {};
const sb = CFG.url && CFG.anon ? supabase.createClient(CFG.url, CFG.anon) : null;
const PHONES = ['01017997528', '01007934196'], EMAIL = 'nabta@gmail.com';
let L = 'ar'; try { L = localStorage.getItem('napta-lang') || 'ar'; } catch (e) {}
const t = (en, ar) => L === 'ar' ? ar : en;
const loc = () => L === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB';
const n = x => Number(x || 0).toLocaleString(loc());
const money = x => `${n(x)} ${t('EGP', 'ج.م')}`;
const fD = (d, o = { weekday: 'short', day: 'numeric', month: 'short' }) => new Intl.DateTimeFormat(loc(), o).format(new Date(d));
const fT = d => new Intl.DateTimeFormat(loc(), { hour: 'numeric', minute: '2-digit' }).format(new Date(d));
const fDT = d => fD(d, { weekday: 'long', day: 'numeric', month: 'long' }) + ' · ' + fT(d);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ic = (k, s = 20, c = '') => `<svg class="${c}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k] || ''}</svg>`;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const st = (c, x) => `<span class="st ${c}">${x}</span>`;
const panel = (title, body, link = '', cls = 'c6') => `<section class="panel ${cls}"><header><h2>${title}</h2>${link}</header>${body}</section>`;
const emptyBox = (i, a, b = '', cta = '') => `<div class="empty"><div class="ico">${ic(i, 28)}</div><b style="color:var(--ink)">${a}</b><span class="small">${b}</span>${cta}</div>`;
const field = (id, label, input, hint = '') => `<div class="field"><label for="${id}">${label}</label>${input}${hint ? `<span class="hint">${hint}</span>` : ''}<span class="err" id="${id}-e" hidden></span></div>`;
const inp = (id, attrs = '') => `<input class="input" id="${id}" name="${id}" ${attrs}>`;
const val = id => ($('#' + id)?.value || '').trim();
const ferr = (id, msg) => { const e = $('#' + id + '-e'); if (e) { e.hidden = false; e.innerHTML = ic('alert', 16) + msg; } $('#' + id)?.focus(); return false; };
function toast(msg, bad) { const el = document.createElement('div'); el.className = 'toast fade' + (bad ? ' bad' : ''); el.setAttribute('role', 'status'); el.textContent = msg; document.body.appendChild(el); setTimeout(() => el.remove(), 3200); }
async function q(p) { const { data, error } = await p; if (error) { console.error(error); toast(errMsg(error), 1); throw error; } return data; }
const errMsg = e => { const m = e.message || String(e); if (/Invalid login/i.test(m)) return t('Wrong mobile/email or password.', 'الرقم/الإيميل أو كلمة السر غلط.'); if (/already registered|profiles_phone_uq|duplicate key/i.test(m)) return t('This number or email already has an account. Log in instead.', 'الرقم أو الإيميل ده عليه حساب بالفعل. سجّل دخول.'); if (/trial_once|trial_lesson_once/i.test(m)) return t('This child already used the free trial.', 'الطفل ده استخدم الحصة التجريبية قبل كده.'); if (/row-level security|not allowed/i.test(m)) return t('You are not allowed to do that.', 'غير مسموح بهذه العملية.'); if (/Failed to fetch|NetworkError/i.test(m)) return t('No connection. Try again.', 'لا يوجد اتصال. حاول مرة أخرى.'); return m; };
async function upload(bucket, path, file) { if (file.size > 10e6) { toast(t('File is larger than 10 MB.', 'الملف أكبر من 10 ميجا.'), 1); throw new Error('big'); } await q(sb.storage.from(bucket).upload(path, file, { upsert: false })); return path; }
async function signed(bucket, path) { const { data } = await sb.storage.from(bucket).createSignedUrl(path, 3600); return data?.signedUrl || '#'; }
const safeName = f => Date.now() + '-' + f.name.replace(/[^\w.\-]+/g, '_').slice(-60);
const PROG = { quran: ['Quran memorization', 'تحفيظ القرآن'], arabic: ['Arabic for children', 'العربية للأطفال'], foundations: ['Islamic foundations', 'أساسيات الإسلام'] };
const LST = { scheduled: ['info', 'Scheduled', 'مجدولة'], live: ['live', 'Live', 'مباشرة'], done: ['ok', 'Attended', 'حضر'], absent: ['err', 'Absent', 'غياب'], cancelled: ['mute', 'Cancelled', 'ملغاة'] };
const lst = s => st(LST[s][0], t(LST[s][1], LST[s][2]));
const PST = { pending: ['warn', 'Pending verification', 'بانتظار التحقق'], verified: ['ok', 'Paid', 'مدفوعة'], rejected: ['err', 'Rejected', 'مرفوضة'] };
const ageOf = y => y ? new Date().getFullYear() - y : '';

/* ---------- state & router ---------- */
const S = { user: null, me: null, route: '', params: {}, modal: null, cache: {} };
const go = (r) => { location.hash = '#/' + r; };
function parseHash() { const h = location.hash.replace(/^#\/?/, ''); const [p, qs] = h.split('?'); S.route = p || ''; S.params = Object.fromEntries(new URLSearchParams(qs || '')); }
const VIEWS = {}; // filled by role modules: VIEWS[name] = { role, title:[en,ar], nav, render: async () => html, after?: fn }
const NAV = {};
let renderSeq = 0;
async function render() {
  document.documentElement.lang = L; document.documentElement.dir = L === 'ar' ? 'rtl' : 'ltr';
  parseHash();
  const seq = ++renderSeq;
  if (!sb) return $('#app').innerHTML = setupScreen();
  if (!S.user) { const pub = ['login', 'signup', 'teacher-invite', 'forgot', 'reset', 'terms', 'privacy']; if (!pub.includes(S.route)) S.route = 'login'; return paint(await AUTH[S.route]()); }
  const role = S.me.role, home = role === 'admin' ? 'a-home' : role === 'teacher' ? 't-home' : 'p-home';
  let v = VIEWS[S.route];
  if (S.route === 'terms' || S.route === 'privacy') return paint(await AUTH[S.route]());
  if (!v || (v.role !== role && v.role !== 'any' && role !== 'admin')) { S.route = home; v = VIEWS[home]; history.replaceState(null, '', '#/' + home); }
  if (v.full) { const html = await v.render(); if (seq === renderSeq) { paint(html); v.after?.(); } return; }
  paint(shell(v, `<div class="skel-wrap"><div class="skel-b"></div><div class="skel-b"></div></div>`));
  try { const body = await v.render(); if (seq !== renderSeq) return; $('#main').innerHTML = body; v.after?.(); }
  catch (e) { if (seq === renderSeq) $('#main').innerHTML = `<div class="panel">${emptyBox('alert', t('Something went wrong', 'حدث خطأ'), errMsg(e), `<button class="btn" data-act="reload">${t('Try again', 'حاول مرة أخرى')}</button>`)}</div>`; }
}
function paint(html) { $('#app').innerHTML = html + (S.modal ? S.modal : ''); }
function openModal(html) { S.modal = `<div class="modal" role="dialog" aria-modal="true"><div class="box">${html}</div></div>`; document.body.insertAdjacentHTML('beforeend', S.modal.replace('class="modal"', 'class="modal" id="mdl"')); S.modal = null; $('#mdl .box input, #mdl .box select, #mdl .box textarea, #mdl .box button')?.focus(); }
function closeModal() { $('#mdl')?.remove(); }
const mHead = (title, sub = '') => `<header><div>${sub ? `<span class="small muted">${sub}</span>` : ''}<h2 class="h3" style="font-size:22px">${title}</h2></div><button class="iconbtn" data-act="close" aria-label="${t('Close', 'إغلاق')}">${ic('x')}</button></header>`;

function shell(v, body) {
  const role = S.me.role, items = NAV[role] || [];
  const cur = v.nav || S.route;
  const logo = window.NAPTA_LOGO ? window.NAPTA_LOGO[L] : '<b>NAPTA</b>';
  const roleName = { parent: t('Parent', 'ولي أمر'), teacher: t('Teacher', 'معلم'), admin: t('Admin', 'إدارة') }[role];
  return `<div class="shell"><aside class="side" aria-label="${t('Main navigation', 'التنقل الرئيسي')}"><a class="logo" href="#/">${logo}</a>
   <nav class="snav">${items.map(([r, i, l]) => `<a href="#/${r}" ${cur === r ? 'aria-current="page"' : ''}>${ic(i)}<span>${t(...l)}</span></a>`).join('')}</nav>
   <div class="side-foot">${role === 'parent' ? `<div class="note" style="font-size:13.5px">${ic('msg', 18)}<span>${t('Need help? WhatsApp', 'محتاج مساعدة؟ واتساب')} <a class="num" href="https://wa.me/2${PHONES[0]}" target="_blank" rel="noopener">+20 ${PHONES[0].slice(1)}</a></span></div>` : ''}
    <div class="me"><span class="avatar">${esc((S.me.full_name || '?').slice(0, 1))}</span><div><b>${esc(S.me.full_name || shownPhone() || S.user.email)}</b><span>${roleName}</span></div></div>
    <button class="btn text sm" data-act="logout">${ic('logout', 18)} ${t('Log out', 'تسجيل الخروج')}</button></div></aside>
  <div class="main"><header class="topbar"><a class="mob-logo" href="#/" aria-label="NAPTA">${logo}</a><h1 class="hide-m">${t(...v.title)}</h1><div class="grow"></div>
    <button class="iconbtn bell" data-act="bell" aria-label="${t('Notifications', 'الإشعارات')}">${ic('bell')}<i class="nbadge" id="nb" ${NT.unread ? '' : 'hidden'}>${NT.unread > 9 ? '9+' : NT.unread}</i></button>
    <div class="lang" role="group" aria-label="Language"><button data-lang="en" aria-pressed="${L === 'en'}">EN</button><button data-lang="ar" aria-pressed="${L === 'ar'}">ع</button></div>
    <button class="iconbtn show-m" data-act="logout" aria-label="${t('Log out', 'تسجيل الخروج')}">${ic('logout')}</button></header>
   <main class="content fade" id="main">${body}</main></div></div>
  <nav class="tabbar" aria-label="${t('Main navigation', 'التنقل الرئيسي')}">${items.slice(0, 5).map(([r, i, l]) => `<a href="#/${r}" ${cur === r ? 'aria-current="page"' : ''}>${ic(i, 22)}<span>${t(...l)}</span></a>`).join('')}</nav>`;
}
const setupScreen = () => `<div class="authw"><div class="auth-box"><h1 class="h3">NAPTA — setup needed</h1><p>Add the Supabase URL and anon key in <code>config.js</code>.</p></div></div>`;

/* ---------- auth ---------- */
const authWrap = (title, sub, body, foot = '') => `<div class="authw"><a class="auth-logo" href="index.html">${window.NAPTA_LOGO ? window.NAPTA_LOGO[L] : 'NAPTA'}</a><div class="auth-box panel"><h1 class="h3" style="font-size:28px">${title}</h1>${sub ? `<p class="muted" style="margin:6px 0 20px">${sub}</p>` : ''}${body}</div>${foot}<div class="lang" role="group" style="margin-top:16px"><button data-lang="en" aria-pressed="${L === 'en'}">EN</button><button data-lang="ar" aria-pressed="${L === 'ar'}">ع</button></div></div>`;
const pw = (id, ac = 'current-password') => inp(id, `type="password" autocomplete="${ac}" minlength="8" required`);
const AUTH = {
  login: async () => authWrap(t('Welcome back', 'أهلًا بعودتك'), t('Parents sign in with their mobile number.', 'أولياء الأمور بيدخلوا برقم الموبايل.'),
    `<form id="loginF" novalidate>${field('em', t('Mobile number (or email for teachers)', 'رقم الموبايل (أو الإيميل للمعلمين)'), inp('em', 'type="text" inputmode="email" autocomplete="username" dir="ltr" required'))}${field('pw', t('Password', 'كلمة السر'), pw('pw'))}
     <button class="btn block" type="submit">${t('Log in', 'دخول')}</button></form><p class="small" style="margin-top:14px"><a href="#/forgot">${t('Forgot password?', 'نسيت كلمة السر؟')}</a></p>`,
    `<p class="small" style="margin-top:14px">${t('New parent?', 'ولي أمر جديد؟')} <a href="#/signup"><b>${t('Create an account and book a free trial', 'اعمل حساب واحجز حصة مجانية')}</b></a></p>`),
  signup: async () => authWrap(t('Create a parent account', 'إنشاء حساب ولي أمر'), t('Add your children after signing up. The first trial lesson is free (30 min).', 'بعد التسجيل ضيف أولادك. أول حصة تجريبية مجانية (30 دقيقة).'),
    `<form id="signupF" novalidate>${field('fn', t('Full name', 'الاسم بالكامل'), inp('fn', 'autocomplete="name" required'))}
     <div class="row2">${field('ph', t('Mobile / WhatsApp', 'الموبايل / واتساب'), inp('ph', 'type="tel" autocomplete="tel" dir="ltr" required'))}${field('co', t('Country', 'الدولة'), `<select class="input" id="co"><option value="EG">${t('Egypt', 'مصر')}</option><option value="SA">${t('Saudi Arabia', 'السعودية')}</option><option value="OT">${t('Other', 'أخرى')}</option></select>`)}</div>
     ${field('pw', t('Password (8+ characters)', 'كلمة السر (8 حروف أو أكثر)'), pw('pw', 'new-password'), t('You will log in with your mobile number and this password.', 'هتدخل بعد كده برقم الموبايل وكلمة السر دي.'))}
     <label class="check" style="display:flex;gap:10px;margin:6px 0 16px;font-size:14px"><input type="checkbox" id="agree"> <span>${t('I agree to the', 'أوافق على')} <a href="#/terms" target="_blank">${t('Terms', 'الشروط')}</a> ${t('and', 'و')} <a href="#/privacy" target="_blank">${t('Privacy policy', 'سياسة الخصوصية')}</a></span></label><span class="err" id="agree-e" hidden></span>
     <button class="btn block" type="submit">${t('Create account', 'إنشاء الحساب')}</button></form>`,
    `<p class="small" style="margin-top:14px">${t('Already have an account?', 'عندك حساب؟')} <a href="#/login"><b>${t('Log in', 'دخول')}</b></a></p>`),
  'teacher-invite': async () => authWrap(t('Join NAPTA as a teacher', 'انضم لنبتة كمعلم'), t('Use the email your invitation was sent to.', 'استخدم نفس الإيميل اللي وصلتك عليه الدعوة.'),
    `<form id="tinvF" novalidate>${field('code', t('Invitation code', 'كود الدعوة'), inp('code', `value="${esc(S.params.code || '')}" dir="ltr" required`))}${field('fn', t('Full name', 'الاسم بالكامل'), inp('fn', 'required'))}${field('ph', t('Mobile', 'الموبايل'), inp('ph', 'type="tel" dir="ltr"'))}${field('em', t('Email', 'الإيميل'), inp('em', 'type="email" required'))}${field('pw', t('Password (8+ characters)', 'كلمة السر (8 حروف أو أكثر)'), pw('pw', 'new-password'))}
     <button class="btn block" type="submit">${t('Create teacher account', 'إنشاء حساب المعلم')}</button></form>`),
  forgot: async () => authWrap(t('Reset your password', 'استعادة كلمة السر'), t('Registered with a mobile number? Message us on WhatsApp and we will reset it for you. Teachers: enter your email.', 'مسجل برقم موبايل؟ ابعتلنا واتساب وهنغيرهالك. المعلمين: اكتبوا الإيميل.'), `<a class="btn ghost block" style="margin-bottom:16px" href="https://wa.me/2${PHONES[0]}?text=${encodeURIComponent('نسيت كلمة السر في نبتة')}" target="_blank" rel="noopener">${ic('msg', 18)} WhatsApp</a><form id="forgotF" novalidate>${field('em', t('Email', 'الإيميل'), inp('em', 'type="email" required'))}<button class="btn block" type="submit">${t('Send link', 'ابعت اللينك')}</button></form>`, `<p class="small" style="margin-top:14px"><a href="#/login">${t('Back to login', 'رجوع للدخول')}</a></p>`),
  reset: async () => authWrap(t('Choose a new password', 'اختر كلمة سر جديدة'), '', `<form id="resetF" novalidate>${field('pw', t('New password', 'كلمة السر الجديدة'), pw('pw', 'new-password'))}<button class="btn block" type="submit">${t('Save', 'حفظ')}</button></form>`),
  terms: async () => legalPage('terms'), privacy: async () => legalPage('privacy')
};
const legalPage = k => `<div class="legal"><a class="auth-logo" href="index.html">${window.NAPTA_LOGO ? window.NAPTA_LOGO[L] : 'NAPTA'}</a><article class="panel">${(window.LEGAL && window.LEGAL[k] && window.LEGAL[k][L]) || ''}</article><p class="small" style="text-align:center"><a href="#/">${t('Back', 'رجوع')}</a></p></div>`;
const PDOM = '@phone.napta.app';
const isPhoneUser = () => (S.user?.email || '').endsWith(PDOM);
const shownPhone = () => isPhoneUser() ? '+' + S.user.email.split('@')[0] : '';
function normPhone(raw, co) { let d = String(raw || '').replace(/[^\d+]/g, ''); if (d.startsWith('+')) return d.slice(1).replace(/\D/g, ''); if (d.startsWith('00')) return d.slice(2); d = d.replace(/\D/g, '');
  if ((co === 'EG' || !co) && /^01\d{9}$/.test(d)) return '20' + d.slice(1); if ((co === 'SA' || !co) && /^05\d{8}$/.test(d)) return '966' + d.slice(1); if (co === 'SA' && /^5\d{8}$/.test(d)) return '966' + d; if (co === 'EG' && /^1\d{9}$/.test(d)) return '20' + d; return d; }
const phoneOk = d => /^\d{10,15}$/.test(d);
const emailOk = e => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
async function busy(btn, fn) { if (!btn || btn.disabled) return; btn.disabled = true; const h = btn.innerHTML; btn.innerHTML = `<span class="spin2 sm"></span>`; try { await fn(); } finally { if (btn.isConnected) { btn.disabled = false; btn.innerHTML = h; } } }
const FORMS = {
  loginF: async () => { let em = val('em'); const p = $('#pw').value; if (!em.includes('@')) { const d = normPhone(em); if (!phoneOk(d)) return ferr('em', t('Enter your mobile number.', 'اكتب رقم الموبايل.')); em = d + PDOM; } else if (!emailOk(em)) return ferr('em', t('Enter a valid email.', 'اكتب إيميل صحيح.')); if (!p) return ferr('pw', t('Enter your password.', 'اكتب كلمة السر.')); await q(sb.auth.signInWithPassword({ email: em, password: p })); },
  signupF: async () => {
    const fn = val('fn'), co = val('co'), d = normPhone(val('ph'), co), p = $('#pw').value, em = d + PDOM;
    if (fn.length < 3) return ferr('fn', t('Enter your full name.', 'اكتب اسمك بالكامل.'));
    if (!phoneOk(d) || (co === 'OT' && !/^[+0]/.test(val('ph')))) return ferr('ph', co === 'OT' ? t('Write the number with the country code, e.g. +44…', 'اكتب الرقم بكود الدولة، مثلًا +44…') : t('Enter a valid mobile number.', 'اكتب رقم موبايل صحيح.'));
    if (p.length < 8) return ferr('pw', t('Use at least 8 characters.', 'استخدم 8 حروف على الأقل.'));
    if (!$('#agree').checked) return ferr('agree', t('Please accept the terms.', 'من فضلك وافق على الشروط.'));
    const r = await q(sb.auth.signUp({ email: em, password: p, options: { data: { full_name: fn, phone: '+' + d, country: co, lang: L }, emailRedirectTo: location.origin + location.pathname } }));
    if (!r.session) { $('#app').innerHTML = authWrap(t('Account created', 'تم إنشاء الحساب'), t('Your account was created. Log in with your mobile number.', 'الحساب اتعمل. ادخل برقم الموبايل.'), `<a class="btn block" href="#/login">${t('Go to login', 'الذهاب للدخول')}</a>`); }
  },
  tinvF: async () => {
    const em = val('em'), p = $('#pw').value; if (!val('code')) return ferr('code', t('Enter the code.', 'اكتب الكود.')); if (!val('fn')) return ferr('fn', t('Enter your name.', 'اكتب اسمك.')); if (!emailOk(em)) return ferr('em', t('Enter a valid email.', 'اكتب إيميل صحيح.')); if (p.length < 8) return ferr('pw', t('Use at least 8 characters.', 'استخدم 8 حروف على الأقل.'));
    const r = await q(sb.auth.signUp({ email: em, password: p, options: { data: { full_name: val('fn'), phone: val('ph'), invite: val('code'), lang: L }, emailRedirectTo: location.origin + location.pathname } }));
    if (!r.session) $('#app').innerHTML = authWrap(t('Check your email', 'راجع الإيميل'), t('Confirm your email, then log in. If the code or email does not match the invitation, the account opens as a parent account; contact the admin.', 'أكّد الإيميل وبعدين سجّل دخول. لو الكود أو الإيميل مش مطابقين للدعوة، الحساب هيتعمل كولي أمر؛ كلّم الإدارة.'), `<a class="btn block" href="#/login">${t('Go to login', 'الذهاب للدخول')}</a>`);
  },
  forgotF: async () => { const em = val('em'); if (!emailOk(em)) return ferr('em', t('Enter a valid email.', 'اكتب إيميل صحيح.')); await q(sb.auth.resetPasswordForEmail(em, { redirectTo: location.origin + location.pathname + '#/reset' })); toast(t('If the email exists, a link is on its way.', 'لو الإيميل مسجل، اللينك في الطريق.')); },
  resetF: async () => { const p = $('#pw').value; if (p.length < 8) return ferr('pw', t('Use at least 8 characters.', 'استخدم 8 حروف على الأقل.')); await q(sb.auth.updateUser({ password: p })); toast(t('Password updated', 'تم تحديث كلمة السر')); go(''); }
};
const ACTS = {
  close: () => closeModal(), reload: () => render(),
  logout: async () => { if (NT.ch) { sb.removeChannel(NT.ch); NT.ch = null; } await sb.auth.signOut(); S.user = S.me = null; go('login'); },
};

/* ---------- events ---------- */
document.addEventListener('click', async e => {
  const el = e.target.closest('[data-act],[data-lang]'); if (!el) return;
  if (el.dataset.lang) { L = el.dataset.lang; try { localStorage.setItem('napta-lang', L); } catch (x) {} if (S.me) sb.from('profiles').update({ lang: L }).eq('id', S.me.id).then(() => {}); return render(); }
  const f = ACTS[el.dataset.act]; if (!f) return; e.preventDefault();
  if (el.tagName === 'BUTTON') await busy(el, () => f(el.dataset, el)); else await f(el.dataset, el);
});
document.addEventListener('submit', async e => {
  const f = FORMS[e.target.id]; if (!f) return; e.preventDefault();
  $$(`#${e.target.id} .err`).forEach(x => x.hidden = true);
  await busy(e.target.querySelector('[type=submit]'), () => f(e.target).catch(() => {}));
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#mdl')) closeModal(); });
addEventListener('hashchange', () => { closeModal(); render(); });

/* ---------- notifications ---------- */
const NT = { list: [], unread: 0, ch: null };
const nTitle = x => t(x.title_en, x.title_ar) + (x.ts ? ' · ' + fDT(x.ts) : '');
function nBadge() { const b = $('#nb'); if (!b) return; b.hidden = !NT.unread; b.textContent = NT.unread > 9 ? '9+' : NT.unread; }
function chime() { try { const a = new (window.AudioContext || window.webkitAudioContext)(), o = a.createOscillator(), g = a.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(660, a.currentTime); o.frequency.setValueAtTime(880, a.currentTime + .15); g.gain.setValueAtTime(.0001, a.currentTime); g.gain.exponentialRampToValueAtTime(.2, a.currentTime + .03); g.gain.exponentialRampToValueAtTime(.0001, a.currentTime + .5); o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + .55); } catch (e) {} }
function sysNotify(title, link) { try { if ('Notification' in window && Notification.permission === 'granted' && document.hidden) { const n2 = new Notification('NAPTA · نبتة', { body: title, icon: 'favicon.svg', tag: 'napta-' + Date.now() }); n2.onclick = () => { focus(); if (link) go(link); n2.close(); }; } } catch (e) {} }
async function loadNotifs() {
  NT.list = (await sb.from('notifications').select('*').order('created_at', { ascending: false }).limit(40)).data || [];
  NT.unread = NT.list.filter(x => !x.read_at).length; nBadge();
  if (NT.ch) sb.removeChannel(NT.ch);
  NT.ch = sb.channel('notif-' + S.user.id).on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'notifications', filter: `user_id=eq.${S.user.id}` }, ({ new: x }) => {
    NT.list.unshift(x); NT.unread++; nBadge(); const ti = nTitle(x); notifToast(x); if (x.kind === 'live') chime(); sysNotify(ti, x.link);
  }).subscribe();
}
function notifToast(x) { const el = document.createElement('button'); el.className = 'toast ntoast fade'; el.setAttribute('role', 'status'); el.innerHTML = `${ic(x.kind === 'live' ? 'video' : 'bell', 18)}<span>${esc(nTitle(x))}</span>`; el.onclick = () => { el.remove(); if (x.link) go(x.link); }; document.body.appendChild(el); setTimeout(() => el.remove(), x.kind === 'live' ? 12000 : 5000); }
ACTS.bell = async () => {
  const perm = 'Notification' in window && Notification.permission === 'default';
  openModal(`${mHead(t('Notifications', 'الإشعارات'))}${perm ? `<button class="btn ghost sm" data-act="npush" style="margin-bottom:12px">${ic('bell', 16)} ${t('Turn on browser alerts', 'فعّل تنبيهات المتصفح')}</button>` : ''}
   <div class="nlist">${NT.list.map(x => `<button class="nitem ${x.read_at ? '' : 'new'}" data-act="nopen" data-l="${esc(x.link || '')}">${ic(x.kind === 'live' ? 'video' : x.kind === 'pay' ? 'card' : x.kind === 'hw' ? 'task' : x.kind === 'lesson' ? 'cal' : 'bell', 18)}<span><b>${esc(t(x.title_en, x.title_ar))}</b>${x.ts ? `<small>${fDT(x.ts)}</small>` : ''}<small class="muted">${fD(x.created_at, { day: 'numeric', month: 'short' })} · ${fT(x.created_at)}</small></span></button>`).join('') || emptyBox('bell', t('No notifications yet', 'لا توجد إشعارات'), '')}</div>`);
  if (NT.unread) { NT.list.forEach(x => x.read_at = x.read_at || new Date().toISOString()); NT.unread = 0; nBadge(); await sb.from('notifications').update({ read_at: new Date().toISOString() }).is('read_at', null).eq('user_id', S.user.id); }
};
ACTS.nopen = d => { closeModal(); if (d.l) go(d.l); };
ACTS.npush = async () => { try { await Notification.requestPermission(); } catch (e) {} closeModal(); toast(Notification.permission === 'granted' ? t('Browser alerts are on', 'تنبيهات المتصفح اتفعلت') : t('Alerts were not allowed', 'التنبيهات مش مسموحة')); };

async function loadMe() {
  const { data } = await sb.from('profiles').select('*').eq('id', S.user.id).single();
  S.me = data || { id: S.user.id, role: 'parent', full_name: '' };
  if (S.me.lang && !localStorage.getItem('napta-lang')) L = S.me.lang;
  loadNotifs().catch(() => {});
}
async function boot() {
  document.body.classList.add('app');
  if (!sb) return render();
  const { data } = await sb.auth.getSession();
  S.user = data.session?.user || null; if (S.user) await loadMe();
  sb.auth.onAuthStateChange(async (ev, session) => {
    const was = S.user?.id; S.user = session?.user || null;
    if (ev === 'PASSWORD_RECOVERY') { S.me = null; S.user = null; return go('reset'); }
    if (S.user && S.user.id !== was) { await loadMe(); if (['login', 'signup', 'teacher-invite', ''].includes(S.route)) go(''); else render(); }
    if (!S.user && was) render();
  });
  render();
}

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

/* NAPTA platform — live classroom: Meet call + synced whiteboard, files, chat (Supabase Realtime) */
const PAL = ['#1C2B24', '#245C45', '#8A5D17', '#B4432F', '#2D6A8A'];
const C = { l: null, strokes: [], chat: [], files: [], tool: 'pen', color: PAL[1], size: 4, tab: 'board', ch: null, drawing: null, urls: {} };
VIEWS.class = { role: 'any', full: true, title: ['Classroom', 'الفصل'], async render() {
  const id = S.params.l; if (C.ch) { sb.removeChannel(C.ch); C.ch = null; }
  const l = await q(sb.from('lessons').select('*, child:children(name, parent_id, meet_link), teacher:teachers(meet_link, profile:profiles(full_name))').eq('id', id).single());
  C.l = l; C.isT = l.teacher_id === S.me.id || S.me.role === 'admin';
  const [strokes, chat, files] = await Promise.all([q(sb.from('board_strokes').select('*').eq('lesson_id', id).order('id')), q(sb.from('chat_messages').select('*').eq('lesson_id', id).order('id').limit(200)), q(sb.from('lesson_files').select('*').eq('lesson_id', id).order('created_at'))]);
  C.strokes = strokes; C.chat = chat; C.files = files;
  V.role = l.teacher_id === S.me.id ? 'T' : l.child?.parent_id === S.me.id ? 'S' : 'A';
  if (V.lid !== id) { callStop(); V.joined = false; V.lid = id; }
  if (!V.joined && V.role !== 'A') return prejoinHTML();
  if (!C.isT && (l.plan || {}).game && !C.gp) C.tab = 'game';
  if (l.teacher_id === S.me.id && l.status === 'scheduled') sb.from('lessons').update({ status: 'live' }).eq('id', id).then(() => {});
  return classHTML();
}, after() { if (!V.joined && V.role !== 'A') return pjStart(); subscribe(); initBoard(); scrollChat(); callStart(); postPaint(); } };
const plan = () => C.l.plan || {};
const page = () => plan().page || 0;
function classHTML() {
  const l = C.l, p = plan(), canDraw = C.isT || p.pen, pages = Math.max(1, (p.pages || 1));
  const bgF = C.files.find(f => f.id === (p.bg || {})[page()]);
  const tools = [['pen', 'pen', t('Pen', 'قلم')], ['hl', 'hl', t('Highlighter', 'تظليل')], ['line', 'line', t('Line', 'خط')], ['eraser', 'eraser', t('Eraser', 'ممحاة')]];
  const meet = l.child?.meet_link || l.teacher?.meet_link;
  return `<div class="cls" id="cls"><header class="cls-top"><span class="live">${t('LIVE', 'مباشر')}</span><div class="grow" style="min-width:0"><b>${esc(l.topic || t('Lesson', 'الحصة'))}</b><small>${esc(l.teacher?.profile?.full_name || '')} · ${esc(l.child?.name || '')}</small></div>
   <div class="lang" role="group" aria-label="Language"><button data-lang="en" aria-pressed="${L === 'en'}">EN</button><button data-lang="ar" aria-pressed="${L === 'ar'}">ع</button></div></header>
  <div class="cls-body"><section class="cls-stage"><div class="cls-tabs st-tabs" role="tablist">${[['board', 'board', t('Whiteboard', 'السبورة')], ['files', 'file', t('Files', 'الملفات')], ...(C.isT || p.game ? [['game', 'play', t('Games', 'ألعاب')]] : [])].map(([k, i, x]) => `<button role="tab" data-act="ctab" data-k="${k}" aria-selected="${C.tab === k}">${ic(i, 16)} ${x}</button>`).join('')}</div>
   <div class="stage-in">${C.tab === 'game' && (C.isT || p.game) ? gameHTML() : C.tab === 'board' ? `<div class="wb"><div class="wb-bar" role="toolbar">${canDraw ? `${tools.map(([k, i, x]) => `<button class="tb" data-act="tool" data-k="${k}" aria-pressed="${C.tool === k}" title="${x}" aria-label="${x}">${ic(i, 18)}</button>`).join('')}<span class="sep"></span>${PAL.map(c => `<button class="sw-c" data-act="color" data-k="${c}" aria-pressed="${C.color === c}" style="--c:${c}" aria-label="${c}"></button>`).join('')}<span class="sep"></span>${[2, 4, 8].map(s => `<button class="tb sz" data-act="size" data-k="${s}" aria-pressed="${C.size === s}" aria-label="${s}"><i style="width:${s + 3}px;height:${s + 3}px"></i></button>`).join('')}<span class="sep"></span><button class="tb" data-act="undo" aria-label="${t('Undo', 'تراجع')}" title="${t('Undo', 'تراجع')}">${ic('undo', 18)}</button>${C.isT ? `<button class="tb" data-act="wclear" aria-label="${t('Clear page', 'مسح الصفحة')}" title="${t('Clear page', 'مسح الصفحة')}">${ic('trash', 18)}</button>` : ''}` : `<span class="pen-lock">${ic('lock', 16)} ${t('Only the teacher can write now', 'المعلم بس اللي يقدر يكتب دلوقتي')}</span>`}
     <div class="grow"></div>${C.isT ? `<div class="seg mini">${[['lines', t('Lines', 'سطور')], ['grid', t('Grid', 'مربعات')], ['blank', t('Blank', 'فارغة')]].map(([k, x]) => `<button data-act="wbg" data-k="${k}" aria-selected="${(p.grid || 'lines') === k}">${x}</button>`).join('')}</div>` : ''}
     <div class="pager">${C.isT ? `<button class="tb" data-act="pg" data-k="-1" aria-label="${t('Previous page', 'السابقة')}">${ic('chev', 18, 'flip back')}</button>` : ''}<span class="num small">${page() + 1} / ${pages}</span>${C.isT ? `<button class="tb" data-act="pg" data-k="1" aria-label="${t('Next page', 'التالية')}">${ic('chev', 18, 'flip')}</button>` : ''}</div></div>
    <div class="wb-stage bg-${p.grid || 'lines'}"><div class="ccbar" id="ccBar" hidden></div>${bgF ? bgHTML(bgF) : ''}<canvas id="wbC" class="${canDraw ? 'on' : ''}"></canvas>
     ${C.isT ? `<div class="pen-chip">${ic('pen', 14)} ${p.pen ? t('Student can write', 'الطالب يقدر يكتب') : t('Only you can write', 'أنت فقط تكتب')}</div>` : p.pen ? `<div class="pen-chip on">${ic('pen', 14)} ${t('Your teacher let you write!', 'المعلم سمحلك تكتب!')}</div>` : ''}</div></div>`
    : `<div class="cls-pane"><header><h2>${t('Lesson files', 'ملفات الحصة')}</h2>${C.isT ? `<label class="btn sm">${ic('upload', 16)} ${t('Upload', 'رفع')}<input type="file" id="cfu" multiple accept="image/*,.pdf" class="sr"></label>` : ''}</header>
      ${C.files.filter(f => C.isT || f.shared).map(f => `<div class="att" style="margin-top:8px"><div class="ft th">${f.kind === 'img' && C.urls[f.id] ? `<img alt="" src="${C.urls[f.id]}">` : f.kind === 'pdf' ? `<img alt="" data-pth="${f.id}" hidden><span>PDF</span>` : ic('img', 18)}</div><div class="grow"><b style="font-size:14.5px">${esc(f.name)}</b>${f.shared ? `<div class="xs muted">${t('Shared with student', 'متاح للطالب')}</div>` : ''}</div><button class="btn ghost sm" data-act="fopen" data-id="${f.id}">${t('Open', 'فتح')}</button>${C.isT ? `<button class="btn ghost sm" data-act="fboard" data-id="${f.id}">${t('On board', 'على السبورة')}</button>${f.shared ? '' : `<button class="btn text sm" data-act="fshare" data-id="${f.id}">${t('Share', 'مشاركة')}</button>`}<button class="iconbtn sm" data-act="fdel" data-id="${f.id}" aria-label="${t('Delete file', 'حذف الملف')}" title="${t('Delete file', 'حذف الملف')}">${ic('trash', 16)}</button>` : ''}</div>`).join('') || emptyBox('file', t('No files', 'لا توجد ملفات'), '')}</div>`}</div></section>
   ${vidsHTML()}
   <aside class="cls-side"><div class="cls-tabs"><span style="padding:8px;font-weight:600">${ic('msg', 16)} ${t('Chat', 'الدردشة')}</span></div><div class="cls-sb">
    ${C.isT ? `<div class="ctl-list"><label class="tg"><input type="checkbox" data-act="pen" ${p.pen ? 'checked' : ''}><span class="sw"></span><span>${t('Let the student write on the board', 'اسمح للطالب يكتب على السبورة')}</span></label></div>` : ''}
    ${C.isT && V.role === 'T' ? stkPanel() : ''}${ccPanel()}
    <div class="chat" id="chatL">${C.chat.map(chatRow).join('')}</div>
    <div class="quick">${(C.isT ? [t('Well done!', 'أحسنت!'), t('Repeat once more', 'كرر مرة كمان'), t('Listen carefully', 'اسمع كويس')] : [t('Ready', 'جاهز'), t('Can you repeat?', 'ممكن تعيد؟'), t('I can’t hear', 'مش سامع')]).map(x => `<button data-act="qm" data-k="${esc(x)}">${x}</button>`).join('')}</div>
    <form id="chatF" class="chat-in"><input class="input" id="chatT" maxlength="1000" placeholder="${t('Write a message…', 'اكتب رسالة…')}" autocomplete="off"><button class="iconbtn" type="submit" aria-label="${t('Send', 'إرسال')}">${ic('send', 18, 'flip')}</button></form></div></aside></div>
  <footer class="cls-ctl">${V.role !== 'A' ? `<button class="cb ${V.mic ? '' : 'off'}" data-act="vmic">${ic(V.mic ? 'mic' : 'micoff', 22)}<span>${V.mic ? t('Mute', 'اقفل المايك') : t('Unmute', 'افتح المايك')}</span></button><button class="cb ${V.cam ? '' : 'off'}" data-act="vcam">${ic(V.cam ? 'video' : 'camoff', 22)}<span>${V.cam ? t('Camera off', 'اقفل الكاميرا') : t('Camera on', 'افتح الكاميرا')}</span></button>` : ''}
   ${V.role === 'T' && V.peer ? `<button class="cb ${V.peer.mic ? '' : 'off'}" data-act="smic">${ic(V.peer.mic ? 'micoff' : 'mic', 22)}<span>${V.peer.mic ? t('Mute student', 'اقفل مايك الطالب') : t('Unmute student', 'افتح مايك الطالب')}</span></button>` : ''}
   ${meet ? `<button class="cb" data-act="meet" title="${t('Backup call (Google Meet)', 'مكالمة بديلة (Google Meet)')}">${ic('globe', 22)}<span>${t('Backup call', 'مكالمة بديلة')}</span></button>` : ''}<button class="cb side-t" data-act="cside">${ic('msg', 22)}<span>${t('Chat', 'الدردشة')}</span></button><span class="grow"></span>
   ${C.isT ? `<button class="cb end" data-act="cend">${ic('end', 22)}<span>${t('End halaqa', 'إنهاء الحلقة')}</span></button>` : `<button class="cb end" data-act="vleave">${ic('end', 22)}<span>${t('Leave', 'خروج')}</span></button>`}</footer></div>`;
}
const chatRow = m => `<div class="cmsg ${m.author === S.me.id ? 'me' : ''}"><small>${m.author === C.l.teacher_id ? esc(C.l.teacher?.profile?.full_name || t('Teacher', 'المعلم')) : esc(C.l.child?.name || '')}</small><span>${esc(m.body)}</span></div>`;
const scrollChat = () => { const c = $('#chatL'); if (c) c.scrollTop = c.scrollHeight; };
async function loadBgUrls() { for (const f of C.files) if (!C.urls[f.id]) C.urls[f.id] = await signed('lesson-files', f.path); }
function rerender() { const y = $('#chatT')?.value, old = $('.cls-vids'), cc = $('#ccBar')?.innerHTML; $('#app').innerHTML = classHTML(); if (old) $('.cls-vids').replaceWith(old); updTiles(); initBoard(); scrollChat(); if (y) $('#chatT').value = y; if (cc) { const b = $('#ccBar'); b.innerHTML = cc; b.hidden = false; } postPaint(); }
function subscribe() {
  const id = C.l.id, f = `lesson_id=eq.${id}`;
  loadBgUrls().then(() => { if ((plan().bg || {})[page()]) rerender(); });
  C.ch = sb.channel('lesson-' + id)
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'board_strokes', filter: f }, ({ new: s }) => { if (!C.strokes.some(x => x.id === s.id)) { C.strokes.push(s); drawAll(); } })
    .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'board_strokes' }, ({ old }) => { C.strokes = C.strokes.filter(x => x.id !== old.id); drawAll(); })
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'chat_messages', filter: f }, ({ new: m }) => { if (!C.chat.some(x => x.id === m.id)) { C.chat.push(m); const c = $('#chatL'); if (c) { c.insertAdjacentHTML('beforeend', chatRow(m)); scrollChat(); } } })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'lesson_files', filter: f }, async () => { C.files = await q(sb.from('lesson_files').select('*').eq('lesson_id', id).order('created_at')); await loadBgUrls(); rerender(); })
    .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'lessons', filter: `id=eq.${id}` }, async ({ new: n2 }) => { const ended = ['done', 'absent'].includes(n2.status), o = plan(), np = n2.plan || {}; C.l = { ...C.l, ...n2 };
      if (!C.isT) { if (np.game && np.game.id !== o.game?.id) C.tab = 'game'; if (!np.game && C.tab === 'game') C.tab = 'board'; }
      if ((np.fv || 0) !== (o.fv || 0)) { C.files = await q(sb.from('lesson_files').select('*').eq('lesson_id', id).order('created_at')); await loadBgUrls(); } ccSync(); if (ended && !C.isT) { toast(t('The lesson has ended. The summary appears in Lessons.', 'الحصة خلصت. الملخص هيظهر في صفحة الحصص.')); go('p-lessons'); } else rerender(); })
    .subscribe();
}
let ctx = null, cW = 0, cH = 0;
function initBoard() {
  const cv = $('#wbC'); if (!cv) return; const r = cv.parentElement.getBoundingClientRect(), dpr = devicePixelRatio || 1;
  cv.width = r.width * dpr; cv.height = r.height * dpr; cv.style.width = r.width + 'px'; cv.style.height = r.height + 'px';
  ctx = cv.getContext('2d'); ctx.scale(dpr, dpr); cW = r.width; cH = r.height; drawAll();
  if (!cv.classList.contains('on')) return;
  const pt = e => { const b = cv.getBoundingClientRect(); return [+((e.clientX - b.left) / b.width).toFixed(4), +((e.clientY - b.top) / b.height).toFixed(4)]; };
  cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); C.drawing = { tool: C.tool, color: C.color, size: C.size, pts: [pt(e)] }; drawAll(); };
  cv.onpointermove = e => { if (!C.drawing) return; const p = pt(e); if (C.drawing.tool === 'line') C.drawing.pts[1] = p; else C.drawing.pts.push(p); drawAll(); };
  cv.onpointerup = cv.onpointercancel = async () => { const d = C.drawing; if (!d) return; C.drawing = null; const tmp = { id: -Date.now(), page: page(), data: d, author: S.me.id }; C.strokes.push(tmp); drawAll();
    const { data, error } = await sb.from('board_strokes').insert({ lesson_id: C.l.id, page: page(), data: d, author: S.me.id }).select().single();
    C.strokes = C.strokes.filter(x => x !== tmp); if (error) toast(errMsg(error), 1); else if (!C.strokes.some(x => x.id === data.id)) C.strokes.push(data); drawAll(); };
}
function paintStroke(s) { const g = ctx, W = cW, H = cH, p = s.pts; if (!p?.length) return; g.save(); g.globalCompositeOperation = s.tool === 'eraser' ? 'destination-out' : 'source-over'; g.globalAlpha = s.tool === 'hl' ? .32 : 1; g.strokeStyle = s.color; g.lineWidth = s.tool === 'hl' ? s.size * 4 + 8 : s.tool === 'eraser' ? s.size * 5 + 10 : s.size; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(p[0][0] * W, p[0][1] * H);
  if (s.tool === 'line') g.lineTo(p[p.length - 1][0] * W, p[p.length - 1][1] * H); else { for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i]; g.quadraticCurveTo(a[0] * W, a[1] * H, (a[0] + b[0]) / 2 * W, (a[1] + b[1]) / 2 * H); } if (p.length === 1) g.lineTo(p[0][0] * W + .1, p[0][1] * H); } g.stroke(); g.restore(); }
function drawAll() { if (!ctx) return; ctx.clearRect(0, 0, cW, cH); C.strokes.filter(s => s.page === page()).forEach(s => paintStroke(s.data)); if (C.drawing) paintStroke(C.drawing); }
addEventListener('resize', () => { if (S.route === 'class') initBoard(); });
const setPlan = async patch => { const p = { ...plan(), ...patch }; C.l.plan = p; rerender(); await q(sb.from('lessons').update({ plan: p }).eq('id', C.l.id)); };
Object.assign(ACTS, {
  meet: () => { const w = Math.min(560, screen.availWidth / 2.5); window.open(C.l.child?.meet_link || C.l.teacher.meet_link, 'napta-meet', `width=${w},height=${Math.round(w * .75)},left=${screen.availWidth - w},top=60`); },
  ctab: d => { C.tab = d.k; rerender(); }, tool: d => { C.tool = d.k; rerender(); }, color: d => { C.color = d.k; if (C.tool === 'eraser') C.tool = 'pen'; rerender(); }, size: d => { C.size = +d.k; rerender(); },
  undo: async () => { const mine = C.strokes.filter(s => s.page === page() && s.author === S.me.id && s.id > 0).pop(); if (!mine) return; C.strokes = C.strokes.filter(s => s !== mine); drawAll(); await q(sb.from('board_strokes').delete().eq('id', mine.id)); },
  wclear: async () => { if (!confirm(t('Clear this page for everyone?', 'مسح الصفحة عند الجميع؟'))) return; const pg = page(); C.strokes = C.strokes.filter(s => s.page !== pg); drawAll(); await q(sb.from('board_strokes').delete().eq('lesson_id', C.l.id).eq('page', pg)); },
  wbg: d => setPlan({ grid: d.k }),
  pg: d => { const pages = plan().pages || 1, nx = page() + +d.k; if (nx < 0) return; setPlan({ page: nx, pages: Math.max(pages, nx + 1) }); },
  pen: (d, el) => setPlan({ pen: !plan().pen }),
  fopen: async d => { const f = C.files.find(x => x.id === d.id); window.open(await signed('lesson-files', f.path), '_blank', 'noopener'); },
  fboard: d => { C.tab = 'board'; setPlan({ bg: { ...(plan().bg || {}), [page()]: d.id }, bgz: { ...(plan().bgz || {}), [page()]: 1 }, bgo: { ...(plan().bgo || {}), [page()]: [0, 0] }, bgp: { ...(plan().bgp || {}), [page()]: 1 } }); },
  fshare: async d => { await q(sb.from('lesson_files').update({ shared: true }).eq('id', d.id)); },
  qm: d => sendChat(d.k), cside: () => $('#cls')?.classList.toggle('side-open'),
  cend: () => ACTS['close-lesson']({ id: C.l.id }),
  vleave: () => { callStop(); go('') }
});
async function sendChat(body) { if (!body) return; await q(sb.from('chat_messages').insert({ lesson_id: C.l.id, author: S.me.id, body })); }
FORMS.chatF = async () => { const v = val('chatT'); if (!v) return; $('#chatT').value = ''; await sendChat(v); $('#chatT')?.focus(); };
document.addEventListener('change', async e => { if (e.target.id !== 'cfu') return; for (const x of e.target.files) { const p = await upload('lesson-files', `${C.l.id}/${safeName(x)}`, x); await q(sb.from('lesson_files').insert({ lesson_id: C.l.id, path: p, name: x.name, kind: x.type.startsWith('image') ? 'img' : 'pdf' })); } });
addEventListener('hashchange', () => { if (S.route !== 'class') { if (C.ch) { sb.removeChannel(C.ch); C.ch = null; ctx = null; } callStop(); V.lid = null; } });

/* ===== in-platform video (WebRTC 1:1, Supabase Realtime signaling) + live captions ===== */
const V = { sid: '', psid: '', oid: 0, audioBlocked: false, joined: false, lid: null, role: 'A', stream: null, mic: true, cam: true, pc: null, tx: {}, ch: null, remote: null, peer: null, peerRef: null, ice: [], conn: '', rec: null, recOn: false, tr: {}, ccT: null };
const ICE = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302', 'stun:stun2.l.google.com:19302'] }];
const live = k => V.stream?.getTracks().find(x => x.kind === k && x.readyState === 'live') || null;
const peerName = () => V.role === 'T' ? (C.l.child?.name || t('Student', 'الطالب')) : (C.l.teacher?.profile?.full_name || t('Teacher', 'المعلم'));
const myName = () => V.role === 'T' ? (C.l.teacher?.profile?.full_name || t('Teacher', 'المعلم')) : (C.l.child?.name || S.me.full_name || '');
function mediaErr(e) { const m = e && e.name; return m === 'NotAllowedError' ? t('Camera/mic permission was blocked. Allow it from the lock icon next to the address bar.', 'إذن الكاميرا/المايك مقفول. اسمح بيه من علامة القفل جنب العنوان.') : m === 'NotFoundError' ? t('No camera or mic was found on this device.', 'مفيش كاميرا أو مايك على الجهاز ده.') : t('Could not start the camera/mic.', 'مقدرناش نشغل الكاميرا/المايك.'); }
async function getTrack(kind) {
  const have = live(kind); if (have) return have;
  try { const s = await navigator.mediaDevices.getUserMedia(kind === 'audio' ? { audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } } : { video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: 'user' } });
    const tr = s.getTracks()[0]; if (!V.stream) V.stream = new MediaStream(); V.stream.addTrack(tr); return tr; } catch (e) { toast(mediaErr(e), 1); return null; }
}
function dropTrack(kind) { const tr = live(kind); if (tr) { tr.stop(); V.stream.removeTrack(tr); } }
/* --- pre-join --- */
function prejoinHTML() {
  const l = C.l;
  return `<div class="pj"><div class="pj-box"><span class="kicker">${t('Before you join', 'قبل ما تدخل')}</span><h1 class="h3" style="font-size:26px;margin:4px 0">${esc(l.topic || t('Lesson', 'الحصة'))}</h1><p class="muted small" style="margin:0 0 14px">${esc(l.teacher?.profile?.full_name || '')} · ${esc(l.child?.name || '')}</p>
   <div class="vt pj-v"><video id="pjv" autoplay playsinline muted></video><div class="voff" id="pjoff" hidden><span class="avatar">${esc(myName().slice(0, 1))}</span></div></div>
   <p class="small" style="margin:14px 0 8px;font-weight:600">${t('Turn your mic and camera on or off before joining:', 'شغّل أو اقفل المايك والكاميرا قبل ما تدخل:')}</p>
   <div class="pj-tg" id="pjtg">${pjBtns()}</div><p class="small err-t" id="pjerr" hidden></p>
   <button class="btn block" data-act="vjoin" style="margin-top:14px">${ic('video', 20)} ${t('Join lesson', 'ادخل الحصة')}</button><a class="btn text block" href="#/">${t('Back', 'رجوع')}</a></div></div>`;
}
const pjBtns = () => `<button class="pjb ${V.mic ? 'on' : ''}" data-act="pjmic" aria-pressed="${V.mic}">${ic(V.mic ? 'mic' : 'micoff', 20)}<span>${V.mic ? t('Mic on', 'المايك شغال') : t('Mic off', 'المايك مقفول')}</span></button><button class="pjb ${V.cam ? 'on' : ''}" data-act="pjcam" aria-pressed="${V.cam}">${ic(V.cam ? 'video' : 'camoff', 20)}<span>${V.cam ? t('Camera on', 'الكاميرا شغالة') : t('Camera off', 'الكاميرا مقفولة')}</span></button>`;
function pjPaint() { const v = $('#pjv'); if (v) { v.srcObject = V.stream; v.hidden = !live('video'); } const o = $('#pjoff'); if (o) o.hidden = !!live('video'); const g = $('#pjtg'); if (g) g.innerHTML = pjBtns(); }
async function pjStart() {
  if (!navigator.mediaDevices?.getUserMedia) { const e = $('#pjerr'); e.hidden = false; e.textContent = t('This browser cannot open the camera. Use Chrome, Edge or Safari.', 'المتصفح ده مش بيفتح الكاميرا. استخدم Chrome أو Edge أو Safari.'); return pjPaint(); }
  try { const s = await navigator.mediaDevices.getUserMedia({ audio: V.mic ? { echoCancellation: true, noiseSuppression: true } : false, video: V.cam ? { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: 'user' } : false });
    V.stream = V.stream || new MediaStream(); s.getTracks().forEach(x => { if (!live(x.kind)) V.stream.addTrack(x); else x.stop(); });
  } catch (e) { if (V.mic && V.cam) { V.cam = false; await getTrack('audio'); } const er = $('#pjerr'); if (er) { er.hidden = false; er.textContent = mediaErr(e); } }
  pjPaint();
}
/* --- call --- */
function vidsHTML() {
  if (V.role === 'A') return `<div class="cls-vids"><div class="vt wait-t">${ic('shield', 22)}<span>${t('Admin view: board and chat only', 'عرض الإدارة: السبورة والدردشة فقط')}</span></div></div>`;
  return `<div class="cls-vids"><div class="vt" id="tpeer"><video id="vpeer" autoplay playsinline muted></video><audio id="apeer" autoplay></audio><button class="vunmute" data-act="vaudio" hidden>${ic('spk', 18)} ${t('Tap to hear', 'اضغط لتشغيل الصوت')}</button><div class="voff" hidden><span class="avatar">${esc(peerName().slice(0, 1))}</span></div><div class="vwait"><div class="spin2"></div><span></span></div><span class="vn"></span></div>
   <div class="vt" id="tme"><video id="vme" autoplay playsinline muted></video><div class="voff" hidden><span class="avatar">${esc(myName().slice(0, 1))}</span></div><span class="vn"></span></div></div>`;
}
function updTiles() {
  const pe = $('#tpeer'), me = $('#tme'); if (!pe || !me) return;
  const vm = $('#vme'); if (vm.srcObject !== V.stream) vm.srcObject = V.stream; const camMe = !!live('video') && V.cam;
  vm.hidden = !camMe; me.querySelector('.voff').hidden = camMe; me.querySelector('.vn').innerHTML = `${V.mic ? '' : ic('micoff', 14)} ${esc(t('You', 'أنت'))}`;
  const vp = $('#vpeer'), ap = $('#apeer');
  if (V.remote) { const vt = V.remote.getVideoTracks()[0], at = V.remote.getAudioTracks()[0];
    if (vt && vp.srcObject?.getVideoTracks?.()[0] !== vt) { vp.srcObject = new MediaStream([vt]); vp.play?.().catch(() => {}); }
    if (at && ap.srcObject?.getAudioTracks?.()[0] !== at) { ap.srcObject = new MediaStream([at]); playAudio(); } }
  pe.querySelector('.vunmute').hidden = !V.audioBlocked;
  const here = !!V.peer, conn = V.conn === 'connected';
  pe.classList.toggle('bad', V.conn === 'failed');
  pe.querySelector('.vwait').hidden = here && conn;
  pe.querySelector('.vwait span').textContent = !here ? (V.role === 'T' ? t('Waiting for the student…', 'في انتظار الطالب…') : t('Waiting for the teacher…', 'في انتظار المعلم…')) : V.conn === 'failed' ? t('Connection failed. Use the backup call.', 'الاتصال فشل. استخدم المكالمة البديلة.') : t('Connecting…', 'جاري الاتصال…');
  const camP = here && conn && V.peer.cam; vp.hidden = !camP; pe.querySelector('.voff').hidden = !(here && conn && !V.peer.cam);
  pe.querySelector('.vn').hidden = !(here && conn); pe.querySelector('.vn').innerHTML = here ? `${V.peer.mic ? '' : ic('micoff', 14)} ${esc(peerName())}` : esc(peerName());
}
const sig = m => V.ch?.send({ type: 'broadcast', event: 'sig', payload: { ...m, from: S.me.id } });
const meta = () => ({ role: V.role, sid: V.sid, mic: V.mic, cam: V.cam && !!live('video') });
function playAudio() { const ap = $('#apeer'); if (!ap) return; ap.muted = false; ap.volume = 1; const p = ap.play(); if (p) p.then(() => { if (V.audioBlocked) { V.audioBlocked = false; updTiles(); } }).catch(() => { V.audioBlocked = true; const b = $('#tpeer .vunmute'); if (b) b.hidden = false; }); }
async function callStart() {
  if (V.role === 'A' || V.ch) return updTiles();
  V.sid = Math.random().toString(36).slice(2, 10);
  V.ch = sb.channel('call-' + C.l.id, { config: { presence: { key: S.me.id }, broadcast: { self: false } } });
  V.ch.on('broadcast', { event: 'sig' }, ({ payload }) => onSig(payload).catch(e => console.error(e)))
    .on('presence', { event: 'sync' }, onPresence)
    .subscribe(async st => { if (st === 'SUBSCRIBED') { await V.ch.track(meta()); sb.rpc('notify_join', { l: C.l.id }).then(() => {}); } });
  updTiles(); ccSync();
}
function onPresence() {
  const stt = V.ch.presenceState(); let other = null, ref = null;
  for (const [k, arr] of Object.entries(stt)) { if (k === S.me.id) continue; const m = arr[arr.length - 1]; if ((V.role === 'T' && m.role === 'S') || (V.role === 'S' && m.role === 'T')) { other = m; ref = m.sid || m.presence_ref; } }
  const was = !!V.peer;
  if (other && !was) { toast(V.role === 'T' ? t(`${peerName()} joined the lesson`, `${peerName()} دخل الحصة`) : t('The teacher joined the lesson', 'المعلم دخل الحصة')); chime(); }
  if (!other && was) { toast(V.role === 'T' ? t(`${peerName()} left the lesson`, `${peerName()} خرج من الحصة`) : t('The teacher left the lesson', 'المعلم خرج من الحصة')); V.pc?.close(); V.pc = null; V.remote = null; V.conn = ''; V.peerRef = null; }
  const micChanged = was && other && V.peer.mic !== other.mic;
  V.peer = other ? { mic: other.mic, cam: other.cam } : null;
  if (other && V.role === 'T' && ref !== V.peerRef) { V.peerRef = ref; offer(); }
  if (S.route === 'class' && V.joined) { if (micChanged || was !== !!other) rerender(); else updTiles(); }
}
function newPC() {
  V.pc?.close(); const pc = new RTCPeerConnection({ iceServers: ICE }); V.pc = pc; V.ice = []; V.remote = new MediaStream(); V.tx = {};
  pc.ontrack = e => { if (!V.remote.getTracks().includes(e.track)) V.remote.addTrack(e.track); e.track.onunmute = () => updTiles(); updTiles(); };
  pc.onicecandidate = e => { if (e.candidate) sig({ t: 'ice', oid: V.oid, c: e.candidate.toJSON() }); };
  pc.onconnectionstatechange = () => { if (V.pc !== pc) return; V.conn = pc.connectionState; updTiles(); if (pc.connectionState === 'failed' && V.role === 'T') setTimeout(() => { if (V.pc === pc && V.peer) offer(); }, 3000); };
  return pc;
}
async function applyTracks() { const a = live('audio'), v = live('video'); if (a) a.enabled = V.mic; if (V.tx.a) await V.tx.a.sender.replaceTrack(a); if (V.tx.v) await V.tx.v.sender.replaceTrack(V.cam ? v : null); }
async function offer() { const pc = newPC(); V.tx.a = pc.addTransceiver('audio', { direction: 'sendrecv' }); V.tx.v = pc.addTransceiver('video', { direction: 'sendrecv' }); await applyTracks(); await pc.setLocalDescription(await pc.createOffer()); V.oid = Date.now(); sig({ t: 'offer', oid: V.oid, sdp: pc.localDescription.toJSON() }); }
async function flushIce() { const pc = V.pc; for (const c of V.ice.splice(0)) await pc.addIceCandidate(c).catch(() => {}); }
async function onSig(m) {
  if (V.role === 'A') return;
  if (m.t === 'offer' && V.role === 'S') { V.oid = m.oid; const pc = newPC(); await pc.setRemoteDescription(m.sdp); for (const tr of pc.getTransceivers()) { tr.direction = 'sendrecv'; V.tx[tr.receiver.track.kind === 'audio' ? 'a' : 'v'] = tr; } await applyTracks(); await pc.setLocalDescription(await pc.createAnswer()); V.oid = m.oid; sig({ t: 'answer', oid: m.oid, sdp: pc.localDescription.toJSON() }); await flushIce(); }
  else if (m.t === 'answer' && V.role === 'T' && V.pc && m.oid === V.oid && V.pc.signalingState === 'have-local-offer') { await V.pc.setRemoteDescription(m.sdp); await flushIce(); }
  else if (m.t === 'ice') { if (m.oid && m.oid !== V.oid) return; if (V.pc?.remoteDescription) await V.pc.addIceCandidate(m.c).catch(() => {}); else V.ice.push(m.c); }
  else if (m.t === 'smic' && V.role === 'S') { await setMic(m.on); toast(m.on ? t('The teacher turned your mic on', 'المعلم فتح المايك بتاعك') : t('The teacher muted your mic', 'المعلم قفل المايك بتاعك')); }
  else if (m.t === 'cc') showCC(m);
  else if (m.t === 'stk') showSticker(m.k);
  else if (m.t === 'ccerr' && V.role === 'T') toast(t('The student’s browser does not support live captions. Ask them to use Chrome or Edge.', 'متصفح الطالب مش بيدعم الترجمة. خليه يستخدم Chrome أو Edge.'), 1);
}
async function setMic(on) { if (on && !live('audio')) { if (!await getTrack('audio')) return; } V.mic = on; await applyTracks(); V.ch?.track(meta()); ccSync(); if (S.route === 'class') rerender(); }
async function setCam(on) { if (on) { if (!await getTrack('video')) return; } else dropTrack('video'); V.cam = on; await applyTracks(); V.ch?.track(meta()); if (S.route === 'class') rerender(); }
function callStop() { recStop(); if (V.ch) { V.ch.untrack().catch(() => {}); sb.removeChannel(V.ch); V.ch = null; } V.pc?.close(); V.pc = null; V.stream?.getTracks().forEach(x => x.stop()); V.stream = null; V.remote = null; V.peer = null; V.peerRef = null; V.conn = ''; }
/* --- live captions (Web Speech API on the speaker's device + translation) --- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const cc = () => plan().cc || {};
function ccPanel() {
  const c = cc();
  if (V.role === 'T') return `<div class="ctl-list cc-box"><b class="small">${ic('globe', 16)} ${t('Live translation (speech only)', 'الترجمة التلقائية (الكلام المنطوق فقط)')}</b>
    <label class="tg"><input type="checkbox" data-act="ccset" data-k="t" ${c.t ? 'checked' : ''}><span class="sw"></span><span>${t('For me: student speech → Arabic', 'ليا: كلام الطالب ← عربي')}</span></label>
    <label class="tg"><input type="checkbox" data-act="ccset" data-k="s" ${c.s ? 'checked' : ''}><span class="sw"></span><span>${t('For the student: my speech → English', 'للطالب: كلامي ← إنجليزي')}</span></label>${SR ? '' : `<span class="xs" style="opacity:.75">${t('Speech recognition needs Chrome or Edge.', 'التعرف على الكلام محتاج Chrome أو Edge.')}</span>`}</div>`;
  if (V.role === 'S' && (c.t || c.s)) return `<div class="ctl-list cc-box"><b class="small">${ic('globe', 16)} ${t('Live translation is on', 'الترجمة التلقائية شغالة')}</b><span class="xs" style="opacity:.8">${c.s ? t('Your teacher’s words appear in English.', 'كلام المعلم هيظهر بالإنجليزي.') : ''} ${c.t ? t('Your words are translated to Arabic for the teacher.', 'كلامك بيتترجم للمعلم بالعربي.') : ''}</span></div>`;
  return '';
}
function ccSync() {
  if (!V.joined || V.role === 'A') return; const c = cc();
  const need = V.mic && ((V.role === 'S' && c.t) || (V.role === 'T' && c.s));
  if (need && !V.recOn) recStart(); else if (!need && V.recOn) recStop();
}
function recStart() {
  if (!SR) { sig({ t: 'ccerr' }); return; }
  const r = new SR(); V.rec = r; V.recOn = true;
  const from = V.role === 'S' ? 'en' : 'ar', to = V.role === 'S' ? 'ar' : 'en';
  r.lang = V.role === 'S' ? 'en-US' : 'ar-EG'; r.continuous = true; r.interimResults = true;
  r.onresult = async e => { for (let i = e.resultIndex; i < e.results.length; i++) { const x = e.results[i], txt = x[0].transcript.trim(); if (!txt) continue;
    if (x.isFinal) { const tr = await translate(txt, from, to); sig({ t: 'cc', text: tr, orig: txt, fin: true }); } else sig({ t: 'cc', orig: txt, fin: false }); } };
  r.onerror = e => { if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { V.recOn = false; sig({ t: 'ccerr' }); } };
  r.onend = () => { if (V.rec === r && V.recOn) { try { r.start(); } catch (e) {} } };
  try { r.start(); } catch (e) {}
}
function recStop() { V.recOn = false; const r = V.rec; V.rec = null; try { r?.stop(); } catch (e) {} }
async function translate(text, from, to) {
  try { if ('Translator' in self) { const k = from + to; if (!V.tr[k]) { const av = await Translator.availability({ sourceLanguage: from, targetLanguage: to }); if (av === 'available') V.tr[k] = await Translator.create({ sourceLanguage: from, targetLanguage: to }); } if (V.tr[k]) return await V.tr[k].translate(text); } } catch (e) {}
  try { const r = await fetch('https://api.mymemory.translated.net/get?q=' + encodeURIComponent(text.slice(0, 480)) + '&langpair=' + from + '|' + to); const j = await r.json(); if (j.responseStatus === 200 && j.responseData?.translatedText) return j.responseData.translatedText; } catch (e) {}
  return '';
}
function showCC(m) {
  const b = $('#ccBar'); if (!b) return; const c = cc();
  if (!((V.role === 'T' && c.t) || (V.role === 'S' && c.s))) return;
  b.hidden = false; b.innerHTML = m.fin ? `${m.text ? `<b>${esc(m.text)}</b>` : ''}<small>${esc(m.orig)}</small>` : `<small class="interim">${esc(m.orig)}…</small>`;
  clearTimeout(V.ccT); V.ccT = setTimeout(() => { b.hidden = true; }, m.fin ? 9000 : 6000);
}
Object.assign(ACTS, {
  pjmic: async () => { V.mic = !V.mic; if (V.mic) await getTrack('audio'); else dropTrack('audio'); pjPaint(); },
  pjcam: async () => { V.cam = !V.cam; if (V.cam) { if (!await getTrack('video')) V.cam = false; } else dropTrack('video'); pjPaint(); },
  vjoin: async () => { V.joined = true; try { const a = new (window.AudioContext || window.webkitAudioContext)(); await a.resume(); a.close(); } catch (e) {} render(); },
  vaudio: () => playAudio(),
  vmic: () => setMic(!V.mic), vcam: () => setCam(!V.cam),
  smic: () => { if (!V.peer) return; sig({ t: 'smic', on: !V.peer.mic }); toast(V.peer.mic ? t('Muting the student…', 'جاري قفل مايك الطالب…') : t('Turning the student’s mic on…', 'جاري فتح مايك الطالب…')); },
  ccset: async d => { await setPlan({ cc: { ...cc(), [d.k]: !cc()[d.k] } }); ccSync(); },
});
window.NAPTA_DEBUG = () => ({ sig: V.pc?.signalingState, ice: V.pc?.iceConnectionState, conn: V.conn, peer: !!V.peer, oid: V.oid });

/* ===== board files: PDF render (pdf.js, lazy), zoom/pan, remove/delete, thumbnails ===== */
let PDFJS = null; C.pdf = {}; C.pimg = {};
async function pdfLib() { if (!PDFJS) { const b = new URL('vendor/pdfjs/', location.href).href; PDFJS = await import(b + 'pdf.min.mjs'); PDFJS.GlobalWorkerOptions.workerSrc = b + 'pdf.worker.min.mjs'; } return PDFJS; }
async function pdfDoc(f) { if (!C.pdf[f.id]) { const lib = await pdfLib(); if (!C.urls[f.id]) C.urls[f.id] = await signed('lesson-files', f.path); C.pdf[f.id] = lib.getDocument({ url: C.urls[f.id] }).promise; } return C.pdf[f.id]; }
async function pdfPage(f, p, w) {
  const key = `${f.id}:${p}:${w}`; if (C.pimg[key]) return C.pimg[key];
  const doc = await pdfDoc(f), pg = await doc.getPage(Math.min(Math.max(1, p), doc.numPages)), v1 = pg.getViewport({ scale: 1 }), vp = pg.getViewport({ scale: w / v1.width });
  const cv = document.createElement('canvas'); cv.width = vp.width; cv.height = vp.height; const g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height);
  await pg.render({ canvasContext: g, viewport: vp }).promise; return (C.pimg[key] = cv.toDataURL('image/jpeg', .86));
}
const bgv = k => (plan()[k] || {})[page()];
function bgHTML(f) {
  const z = bgv('bgz') || 1, o = bgv('bgo') || [0, 0], pp = bgv('bgp') || 1, tf = `style="transform:translate(${o[0]}%,${o[1]}%) scale(${z})"`;
  const img = f.kind === 'img' ? (C.urls[f.id] ? `<img class="wb-img" alt="${esc(f.name)}" src="${C.urls[f.id]}" ${tf}>` : '') : `<img class="wb-img" alt="${esc(f.name)}" data-pbg="${f.id}" data-pp="${pp}" ${tf} hidden><div class="wb-load">${t('Loading the file…', 'جاري تحميل الملف…')}</div>`;
  if (!C.isT) return img;
  const pan = z > 1 ? [['0,8', '↓', t('Move down', 'لتحت')], ['0,-8', '↑', t('Move up', 'لفوق')], ['8,0', '→', t('Move right', 'يمين')], ['-8,0', '←', t('Move left', 'شمال')]].map(([k, i, x]) => `<button class="tb" data-act="bgpan" data-k="${k}" aria-label="${x}" title="${x}"><b>${i}</b></button>`).join('') : '';
  return img + `<div class="bg-ctl" role="toolbar" aria-label="${t('File on board', 'الملف على السبورة')}"><button class="tb" data-act="bgzoom" data-k="-1" aria-label="${t('Zoom out', 'تصغير')}" title="${t('Zoom out', 'تصغير')}"><b>−</b></button><span class="num xs">${Math.round(z * 100)}%</span><button class="tb" data-act="bgzoom" data-k="1" aria-label="${t('Zoom in', 'تكبير')}" title="${t('Zoom in', 'تكبير')}"><b>+</b></button><button class="tb" data-act="bgzoom" data-k="0" title="${t('Fit', 'الحجم الأصلي')}" aria-label="${t('Fit', 'الحجم الأصلي')}">${ic('img', 16)}</button>${pan}
   ${f.kind === 'pdf' ? `<span class="sep"></span><button class="tb" data-act="bgpp" data-k="-1" aria-label="${t('Previous page of file', 'صفحة الملف السابقة')}">${ic('chev', 16, 'flip back')}</button><span class="num xs" data-pn="${f.id}">${pp}</span><button class="tb" data-act="bgpp" data-k="1" aria-label="${t('Next page of file', 'صفحة الملف التالية')}">${ic('chev', 16, 'flip')}</button>` : ''}
   <span class="sep"></span><button class="tb" data-act="bgoff" title="${t('Remove from board', 'شيله من السبورة')}" aria-label="${t('Remove from board', 'شيله من السبورة')}"><b>×</b></button><button class="tb dz" data-act="fdel" data-id="${f.id}" title="${t('Delete file', 'حذف الملف')}" aria-label="${t('Delete file', 'حذف الملف')}">${ic('trash', 16)}</button></div>`;
}
async function fillPdf() {
  for (const el of $$('[data-pbg]')) { const f = C.files.find(x => x.id === el.dataset.pbg); if (!f) continue;
    try { const w = Math.min(1600, Math.round((el.parentElement.clientWidth || 900) * (devicePixelRatio || 1))); el.src = await pdfPage(f, +el.dataset.pp, w); el.hidden = false; el.nextElementSibling?.classList.contains('wb-load') && el.nextElementSibling.remove();
      const doc = await pdfDoc(f), pn = $(`[data-pn="${f.id}"]`); if (pn) pn.textContent = `${el.dataset.pp} / ${doc.numPages}`; } catch (e) { console.error(e); const ld = el.nextElementSibling; if (ld) ld.textContent = t('Could not show this file. Open it from the Files tab.', 'مقدرناش نعرض الملف. افتحه من تبويب الملفات.'); } }
  for (const el of $$('[data-pth]')) { const f = C.files.find(x => x.id === el.dataset.pth); if (!f) continue; try { el.src = await pdfPage(f, 1, 160); el.hidden = false; el.nextElementSibling?.remove(); } catch (e) {} }
}
function postPaint() { gamePaint(); fillPdf(); }
const bgSet = (k, v) => setPlan({ [k]: { ...(plan()[k] || {}), [page()]: v } });
Object.assign(ACTS, {
  bgzoom: d => { const z = bgv('bgz') || 1, nz = d.k === '0' ? 1 : Math.min(4, Math.max(.4, +(z * (d.k === '1' ? 1.25 : .8)).toFixed(2))); setPlan({ bgz: { ...(plan().bgz || {}), [page()]: nz }, ...(nz <= 1 ? { bgo: { ...(plan().bgo || {}), [page()]: [0, 0] } } : {}) }); },
  bgpan: d => { const [dx, dy] = d.k.split(',').map(Number), o = bgv('bgo') || [0, 0]; const lim = 50 * ((bgv('bgz') || 1) - 1) / (bgv('bgz') || 1) + 10; bgSet('bgo', [Math.max(-lim, Math.min(lim, o[0] + dx)), Math.max(-lim, Math.min(lim, o[1] + dy))]); },
  bgpp: async d => { const f = C.files.find(x => x.id === bgv('bg')); if (!f) return; const doc = await pdfDoc(f); const np = Math.min(doc.numPages, Math.max(1, (bgv('bgp') || 1) + +d.k)); bgSet('bgp', np); },
  bgoff: () => bgSet('bg', null),
  fdel: async d => { const f = C.files.find(x => x.id === d.id); if (!f || !confirm(t(`Delete “${f.name}” from this lesson for everyone?`, `حذف «${f.name}» من الحصة عند الجميع؟`))) return;
    await q(sb.from('lesson_files').delete().eq('id', f.id)); sb.storage.from('lesson-files').remove([f.path]).then(() => {});
    C.files = C.files.filter(x => x.id !== f.id); const bg = { ...(plan().bg || {}) }; Object.keys(bg).forEach(k => { if (bg[k] === f.id) bg[k] = null; });
    await setPlan({ bg, fv: Date.now() }); toast(t('File deleted', 'تم حذف الملف')); }
});

/* ===== sounds (WebAudio, no files) ===== */
let AC = null;
const ac = () => { try { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) {} return AC; };
function tone(f, at, d, type = 'sine', v = .16, f2) { const a = ac(); if (!a) return; const t0 = a.currentTime + at, o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.setValueAtTime(f, t0); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + d); g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(v, t0 + .02); g.gain.exponentialRampToValueAtTime(.0001, t0 + d); o.connect(g).connect(a.destination); o.start(t0); o.stop(t0 + d + .05); }
const SFX = {
  hop: () => { tone(380, 0, .16, 'triangle', .2, 760); tone(990, .13, .14, 'sine', .12, 1480); },
  back: () => { tone(640, 0, .28, 'triangle', .16, 280); },
  grow: () => { [392, 523, 659].forEach((f, i) => tone(f, i * .07, .22, 'sine', .14)); },
  drop: () => { tone(1568, 0, .12, 'sine', .12, 2093); tone(784, .08, .25, 'triangle', .14, 392); },
  win: () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .13, .38, 'triangle', .2)); [1319, 1568, 2093, 2637].forEach((f, i) => tone(f, .6 + i * .09, .45, 'sine', .1)); [784, 1047].forEach(f => tone(f, 1.05, .7, 'triangle', .12)); },
  star: () => { [1047, 1319, 1568, 2093].forEach((f, i) => tone(f, i * .07, .32, 'sine', .14)); },
  heart: () => { tone(523, 0, .2, 'sine', .16); tone(784, .16, .35, 'sine', .16); },
  medal: () => { [659, 784, 988, 1319].forEach((f, i) => tone(f, i * .09, .3, 'triangle', .15)); },
};

/* ===== encouragement stickers (teacher → student, live) ===== */
const STK = {
  star: ['<path d="M32 4l8.5 17.3 19.1 2.8-13.8 13.4 3.3 19L32 47.6 14.9 56.5l3.3-19L4.4 24.1l19.1-2.8z" fill="#E9B96E" stroke="#8A5D17" stroke-width="2.5" stroke-linejoin="round"/><path d="M24 26l3-1" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>', ['Excellent!', 'ممتاز!'], 'star'],
  heart: ['<path d="M32 56S6 40 6 22a13 13 0 0 1 26-5 13 13 0 0 1 26 5c0 18-26 34-26 34z" fill="#D9604A" stroke="#8A2F1F" stroke-width="2.5" stroke-linejoin="round"/><path d="M15 20a6 6 0 0 1 6-5" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".7"/>', ['Bravo!', 'برافو عليك!'], 'heart'],
  sprout: ['<path d="M32 58V30" stroke="#245C45" stroke-width="4" stroke-linecap="round"/><path d="M32 36C32 21 22 13 7 13c0 15 10 23 25 23z" fill="#7EAA83" stroke="#245C45" stroke-width="2.5" stroke-linejoin="round"/><path d="M32 30c0-13 9-21 23-21 0 13-9 21-23 21z" fill="#245C45"/><path d="M16 58h32" stroke="#8A5D17" stroke-width="4" stroke-linecap="round"/>', ['You’re growing!', 'نبتة بتكبر!'], 'star'],
  medal: ['<path d="M18 3h11l7 19H25zM46 3H35l-7 19h11z" fill="#245C45"/><circle cx="32" cy="40" r="19" fill="#E9B96E" stroke="#8A5D17" stroke-width="2.5"/><circle cx="32" cy="40" r="13" fill="none" stroke="#8A5D17" stroke-width="1.5" opacity=".5"/><path d="M32 31l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L32 45.5l-5.7 3 1.1-6.3-4.6-4.5 6.4-.9z" fill="#F6F1E6"/>', ['Gold medal!', 'الميدالية الذهبية!'], 'medal'],
  trophy: ['<path d="M18 7h28v15a14 14 0 0 1-28 0z" fill="#E9B96E" stroke="#8A5D17" stroke-width="2.5" stroke-linejoin="round"/><path d="M18 11H8c0 10 5 15 11 16M46 11h10c0 10-5 15-11 16" fill="none" stroke="#8A5D17" stroke-width="2.5"/><path d="M28 35h8v10h-8z" fill="#8A5D17"/><path d="M19 58h26v-6a5 5 0 0 0-5-5H24a5 5 0 0 0-5 5z" fill="#245C45"/>', ['Amazing work!', 'إنجاز رائع!'], 'medal'],
  moon: ['<path d="M38 6a26 26 0 1 0 20 40A21 21 0 1 1 38 6z" fill="#E9B96E" stroke="#8A5D17" stroke-width="2.5" stroke-linejoin="round"/><path d="M47 16l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7z" fill="#F6F1E6" stroke="#8A5D17" stroke-width="1.4" stroke-linejoin="round"/>', ['MashaAllah!', 'ما شاء الله!'], 'star'],
};
const stkSvg = (k, s = 64) => `<svg viewBox="0 0 64 64" width="${s}" height="${s}" aria-hidden="true">${STK[k][0]}</svg>`;
const stkPanel = () => `<div class="ctl-list stk-box"><b class="small">${ic('star', 16)} ${t('Encourage the student', 'شجّع الطالب')}</b><div class="stk-g">${Object.keys(STK).map(k => `<button data-act="stk" data-k="${k}" title="${t(...STK[k][1])}" aria-label="${t(...STK[k][1])}">${stkSvg(k, 34)}</button>`).join('')}</div></div>`;
function showSticker(k, mine) {
  if (!STK[k]) return; SFX[STK[k][2]]?.(); const host = $('#cls') || document.body;
  const el = document.createElement('div'); el.className = 'stk-pop' + (mine ? ' mine' : ''); el.setAttribute('role', 'status');
  el.innerHTML = `<div class="stk-burst">${[...Array(10)].map((_, i) => `<i style="--a:${i * 36}deg;--c:${['#E9B96E', '#7EAA83', '#245C45', '#D9604A', '#F6F1E6'][i % 5]}"></i>`).join('')}</div>${stkSvg(k, 150)}<b>${t(...STK[k][1])}</b>`;
  host.appendChild(el); setTimeout(() => el.remove(), 2600);
}
ACTS.stk = d => { if (!V.ch) return toast(t('Join the call first.', 'ادخل الحصة الأول.'), 1); sig({ t: 'stk', k: d.k }); showSticker(d.k, true); };

/* ===== kids' games (synced through lessons.plan.game) ===== */
const GAMES = {
  rabbit: [['Rabbit & carrot', 'الأرنب والجزرة'], ['Each right answer moves the rabbit one hop closer to the carrot.', 'كل إجابة صح الأرنب ينط خطوة ناحية الجزرة.']],
  plant: [['Grow the plant', 'النبتة بتكبر'], ['Each right answer waters the plant until it blooms.', 'كل إجابة صح النبتة تكبر لحد ما تطلع وردة.']],
  jar: [['Star jar', 'برطمان النجوم'], ['Each right answer drops a star in the jar until it is full.', 'كل إجابة صح نجمة تنزل في البرطمان لحد ما يتملي.']],
};
const RABBIT = '<svg viewBox="0 0 96 90" width="96" height="90" aria-hidden="true"><ellipse cx="36" cy="22" rx="5.5" ry="17" transform="rotate(-14 36 22)" fill="#F6F1E6" stroke="#1C2B24" stroke-width="2.2"/><ellipse cx="36" cy="23" rx="2.4" ry="11" transform="rotate(-14 36 23)" fill="#EFB8A8"/><ellipse cx="47" cy="22" rx="5.5" ry="17" transform="rotate(12 47 22)" fill="#F6F1E6" stroke="#1C2B24" stroke-width="2.2"/><ellipse cx="47" cy="23" rx="2.4" ry="11" transform="rotate(12 47 23)" fill="#EFB8A8"/><ellipse cx="58" cy="62" rx="24" ry="18" fill="#F6F1E6" stroke="#1C2B24" stroke-width="2.2"/><circle cx="82" cy="58" r="7" fill="#fff" stroke="#1C2B24" stroke-width="2.2"/><circle cx="36" cy="48" r="16" fill="#F6F1E6" stroke="#1C2B24" stroke-width="2.2"/><circle cx="30" cy="45" r="2.6" fill="#1C2B24"/><circle cx="29" cy="44" r=".9" fill="#fff"/><ellipse cx="22" cy="51" rx="3" ry="2.3" fill="#D9604A"/><circle cx="33" cy="53" r="3.2" fill="#EFB8A8" opacity=".7"/><ellipse cx="44" cy="78" rx="9" ry="4.5" fill="#F6F1E6" stroke="#1C2B24" stroke-width="2.2"/><ellipse cx="66" cy="79" rx="9" ry="4.5" fill="#F6F1E6" stroke="#1C2B24" stroke-width="2.2"/></svg>';
const CARROT = '<svg viewBox="0 0 70 96" width="70" height="96" aria-hidden="true"><path d="M35 30c-3-12-11-18-19-19 2 9 9 16 19 19zM35 30c3-12 11-18 19-19-2 9-9 16-19 19zM35 31V7" stroke="#245C45" stroke-width="2.5" fill="#7EAA83" stroke-linejoin="round" stroke-linecap="round"/><path d="M21 31h28l-14 60z" fill="#E58A3A" stroke="#8A4A17" stroke-width="2.4" stroke-linejoin="round"/><path d="M27 42h7M29 54h6M31 66h5" stroke="#8A4A17" stroke-width="2" stroke-linecap="round"/></svg>';
const STAR = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 4l8.5 17.3 19.1 2.8-13.8 13.4 3.3 19L32 47.6 14.9 56.5l3.3-19L4.4 24.1l19.1-2.8z" stroke-linejoin="round"/></svg>';
const plantSvg = x => { const lv = [[.18, 168, -1], [.34, 142, 1], [.5, 116, -1], [.66, 92, 1], [.82, 70, -1]];
  return `<svg viewBox="0 0 220 260" class="g-plant-svg" aria-hidden="true"><circle cx="186" cy="40" r="22" fill="#E9B96E" opacity="${x >= 1 ? 1 : .25}"/><path d="M110 200V${200 - 150 * Math.min(1, x)}" stroke="#245C45" stroke-width="7" stroke-linecap="round" class="g-stem"/>
  ${lv.map(([th, y, sd]) => x >= th ? `<path class="g-leaf" style="transform-origin:110px ${y}px" d="M110 ${y}c${sd * 10}-18 ${sd * 28}-24 ${sd * 46}-22c${-sd * 4} 18 ${-sd * 22} 26 ${-sd * 46} 22z" fill="${sd < 0 ? '#7EAA83' : '#245C45'}"/>` : '').join('')}
  ${x >= 1 ? `<g class="g-flower" style="transform-origin:110px 48px">${[0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="110" cy="30" rx="11" ry="18" fill="#E9B96E" stroke="#8A5D17" stroke-width="1.6" transform="rotate(${a} 110 48)"/>`).join('')}<circle cx="110" cy="48" r="11" fill="#245C45"/></g>` : x > 0 ? '' : `<ellipse cx="110" cy="196" rx="9" ry="6" fill="#8A5D17"/>`}
  <path d="M62 200h96l-12 52H74z" fill="#C9874A" stroke="#8A4A17" stroke-width="2.5" stroke-linejoin="round"/><rect x="56" y="192" width="108" height="14" rx="5" fill="#B4743A" stroke="#8A4A17" stroke-width="2.5"/></svg>`; };
const G = () => plan().game;
function gameHTML() {
  const g = G();
  if (!g) return C.isT ? `<div class="cls-pane game-pick"><header><h2>${t('Classroom games', 'ألعاب الحصة')}</h2></header><p class="small muted" style="margin-top:0">${t('Pick a game and the number of steps. Every time the student answers correctly, press “Right answer”.', 'اختار اللعبة وعدد الخطوات. كل ما الطالب يجاوب صح اضغط «إجابة صح».')}</p>
    <div class="gp-cards">${Object.entries(GAMES).map(([k, v], i) => `<label class="gp-card"><input type="radio" name="gk" value="${k}" ${i === 0 ? 'checked' : ''}><span class="gp-ico">${k === 'rabbit' ? RABBIT : k === 'plant' ? plantSvg(.7) : `<span class="g-mini-jar">${STAR}</span>`}</span><b>${t(...v[0])}</b><small>${t(...v[1])}</small></label>`).join('')}</div>
    <div class="gp-row"><label class="small" for="gn"><b>${t('Number of steps', 'عدد الخطوات')}</b></label><select class="input" id="gn">${[3, 4, 5, 6, 7, 8, 10, 12, 15, 20].map(x => `<option ${x === 6 ? 'selected' : ''}>${x}</option>`).join('')}</select><button class="btn" data-act="gstart">${ic('play', 18)} ${t('Start game', 'ابدأ اللعبة')}</button></div></div>` : '';
  const done = g.p >= g.n, title = t(...GAMES[g.k][0]);
  const stage = g.k === 'rabbit' ? `<div class="g-track"><div class="g-stones">${[...Array(g.n + 1)].map((_, i) => `<i class="${i <= g.p ? 'on' : ''}" style="--i:${i / g.n}"></i>`).join('')}</div><div class="g-carrot ${done ? 'eaten' : ''}">${CARROT}</div><div class="g-rabbit" data-gx>${RABBIT}</div></div>`
    : g.k === 'plant' ? `<div class="g-plant" data-gx>${plantSvg(g.p / g.n)}</div>`
    : `<div class="g-jar-w"><div class="g-jar" style="--cols:${g.n > 12 ? 5 : g.n > 6 ? 4 : 3}">${[...Array(g.n)].map((_, i) => `<i class="${i < g.p ? 'on' : ''} ${i === g.p - 1 ? 'new' : ''}">${STAR}</i>`).join('')}</div></div>`;
  return `<div class="game gm-${g.k} ${done ? 'won' : ''}"><div class="g-head"><b>${title}</b><span class="g-cnt num">${n(Math.min(g.p, g.n))} / ${n(g.n)}</span></div>
   <div class="g-stage">${stage}${done ? `<div class="g-win"><div class="stk-burst big">${[...Array(14)].map((_, i) => `<i style="--a:${i * 26}deg;--c:${['#E9B96E', '#7EAA83', '#245C45', '#D9604A', '#2D6A8A'][i % 5]}"></i>`).join('')}</div><b>${t('You did it!', 'برافو! كسبت!')}</b></div>` : ''}</div>
   ${C.isT ? `<div class="g-ctl"><button class="btn g-ok" data-act="gstep" data-k="1" ${done ? 'disabled' : ''}>${ic('check', 20)} ${t('Right answer (+1 step)', 'إجابة صح (+ خطوة)')}</button><button class="btn ghost sm" data-act="gstep" data-k="-1" ${g.p <= 0 ? 'disabled' : ''}>${t('Step back', 'رجوع خطوة')}</button><button class="btn ghost sm" data-act="greset">${t('Play again', 'العب تاني')}</button><button class="btn text sm" data-act="gend">${t('End game', 'إنهاء اللعبة')}</button></div>`
    : `<p class="g-tip small">${done ? t('Great job! 🌟', 'شاطر جدًا! 🌟') : t(...GAMES[g.k][1])}</p>`}</div>`;
}
C.gp = null;
function gamePaint() {
  const g = G(), el = $('[data-gx]'), prev = C.gp; C.gp = g ? { id: g.id, p: g.p } : null;
  if (!g) return; const x = Math.min(1, g.p / g.n), same = prev && prev.id === g.id, d = same ? g.p - prev.p : 0;
  if (g.k === 'rabbit' && el) { const px = same ? Math.min(1, prev.p / g.n) : x; el.style.setProperty('--x', px); if (px !== x) requestAnimationFrame(() => requestAnimationFrame(() => { el.style.setProperty('--x', x); if (d > 0) { el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop'); } })); }
  if (!same || !d || C.tab !== 'game') return;
  if (g.p >= g.n && prev.p < g.n) setTimeout(SFX.win, g.k === 'rabbit' ? 650 : 200);
  else if (d > 0) (g.k === 'rabbit' ? SFX.hop : g.k === 'plant' ? SFX.grow : SFX.drop)(); else SFX.back();
}
Object.assign(ACTS, {
  gstart: () => { const k = $('input[name=gk]:checked')?.value || 'rabbit', nn = +val('gn') || 6; C.tab = 'game'; ac(); setPlan({ game: { id: Date.now(), k, n: nn, p: 0 } }); },
  gstep: d => { const g = G(); if (!g) return; ac(); setPlan({ game: { ...g, p: Math.max(0, Math.min(g.n, g.p + +d.k)) } }); },
  greset: () => { const g = G(); if (g) setPlan({ game: { ...g, id: Date.now(), p: 0 } }); },
  gend: () => setPlan({ game: null }),
});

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

boot();
}
