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
