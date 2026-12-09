/* NAPTA Phase 4 — Student + Parent portals prototype. Sample data only; nothing leaves the page. */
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
const ic = (n, s = 20, c = '') => `<svg class="${c}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]||''}</svg>`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ph = s => String(s).replace(/\[\[(.+?)\]\]/g, '<span class="ph" title="Placeholder: business decision pending">$1</span>');
let L = 'ar'; try { L = localStorage.getItem('napta-lang') || 'ar'; } catch (e) {}
const t = (en, ar) => L === 'ar' ? ar : en;
const loc = () => L === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB';
const n = x => Number(x).toLocaleString(loc());
const $ = s => document.querySelector(s);
const TZ = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { return 'UTC'; } })();
const today = new Date(); today.setSeconds(0, 0);
const at = (dd, h, m = 0) => { const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + dd, h, m); return d; };
const fD = (d, o = { weekday: 'short', day: 'numeric', month: 'short' }) => new Intl.DateTimeFormat(loc(), o).format(d);
const fT = d => new Intl.DateTimeFormat(loc(), { hour: 'numeric', minute: '2-digit' }).format(d);
const nm = o => o[L] || o.en;

/* ---------- sample data ---------- */
const SIM = { now: false, empty: false, payFail: false, camBlocked: false, recon: false, noStu: false };
const TEACH = { y: { en: 'Ustadha Maryam', ar: 'أ. مريم' }, l: { en: 'Ustadh Khaled', ar: 'أ. خالد' } };
const KIDS = [
  { id: 'y', en: 'Yusuf', ar: 'يوسف', age: 9, prog: { en: 'Quran memorization', ar: 'تحفيظ القرآن' }, lvl: { en: "Juz' Amma · Level [[2]]", ar: 'جزء عمّ · المستوى [[2]]' }, left: 5, att: [7, 8], mem: 14 },
  { id: 'l', en: 'Laila', ar: 'ليلى', age: 7, prog: { en: 'Arabic for children', ar: 'العربية للأطفال' }, lvl: { en: 'Early reader · Level [[1]]', ar: 'قارئة مبتدئة · المستوى [[1]]' }, left: 2, att: [6, 6], mem: 0 }
];
let kid = 'y';
const K = () => KIDS.find(k => k.id === kid);
const SUR = [['النبأ','An-Naba'],['النازعات',"An-Nazi'at"],['عبس','Abasa'],['التكوير','At-Takwir'],['الانفطار','Al-Infitar'],['المطففين','Al-Mutaffifin'],['الانشقاق','Al-Inshiqaq'],['البروج','Al-Buruj'],['الطارق','At-Tariq'],['الأعلى',"Al-A'la"],['الغاشية','Al-Ghashiyah'],['الفجر','Al-Fajr'],['البلد','Al-Balad'],['الشمس','Ash-Shams'],['الليل','Al-Layl'],['الضحى','Ad-Duha'],['الشرح','Ash-Sharh'],['التين','At-Tin'],['العلق',"Al-'Alaq"],['القدر','Al-Qadr'],['البينة','Al-Bayyinah'],['الزلزلة','Az-Zalzalah'],['العاديات',"Al-'Adiyat"],['القارعة',"Al-Qari'ah"],['التكاثر','At-Takathur'],['العصر',"Al-'Asr"],['الهمزة','Al-Humazah'],['الفيل','Al-Fil'],['قريش','Quraysh'],['الماعون',"Al-Ma'un"],['الكوثر','Al-Kawthar'],['الكافرون','Al-Kafirun'],['النصر','An-Nasr'],['المسد','Al-Masad'],['الإخلاص','Al-Ikhlas'],['الفلق','Al-Falaq'],['الناس','An-Nas']];
const surState = i => i >= 23 ? (i === 27 || i === 28 ? 'r' : 'm') : i === 22 ? 'c' : '';
const NEXT = { y: () => SIM.now ? at(0, today.getHours(), today.getMinutes() + 4) : at(1, 17, 0), l: () => at(2, 16, 30) };
const LESSONS = {
  y: [
    { d: -2, h: 17, st: 'ok', en: "Al-'Adiyat 1–5 · new memorization", ar: 'العاديات 1–5 · حفظ جديد', fb: { en: 'Strong start. Watch the qalqalah on ضبحا.', ar: 'بداية قوية. انتبه للقلقلة في «ضبحًا».' }, hw: true },
    { d: -5, h: 17, st: 'ok', en: "Al-Qari'ah · revision", ar: 'القارعة · مراجعة', fb: { en: 'Fluent recitation, very few slips.', ar: 'تلاوة متقنة وأخطاء قليلة جدًا.' }, hw: true },
    { d: -7, h: 17, st: 'err', en: 'Missed lesson', ar: 'حصة فائتة', fb: null, hw: false },
    { d: -9, h: 17, st: 'ok', en: 'At-Takathur · completed', ar: 'التكاثر · إتمام', fb: { en: 'Surah completed. Badge earned.', ar: 'أتم السورة وحصل على وسام.' }, hw: false },
    { d: -12, h: 17, st: 'mute', en: 'Cancelled by parent', ar: 'ألغاها ولي الأمر', fb: null, hw: false },
    { d: -14, h: 17, st: 'ok', en: "Al-'Asr · makharij practice", ar: 'العصر · تدريب المخارج', fb: { en: 'Better ع and ح distinction.', ar: 'تحسن واضح في التفريق بين ع و ح.' }, hw: true }
  ],
  l: [
    { d: -1, h: 16, st: 'ok', en: 'Letters with fatha and kasra', ar: 'الحروف بالفتحة والكسرة', fb: { en: 'Reads short syllables confidently.', ar: 'تقرأ المقاطع القصيرة بثقة.' }, hw: true },
    { d: -4, h: 16, st: 'ok', en: 'Joining letters: ب ت ث', ar: 'وصل الحروف: ب ت ث', fb: { en: 'Neat handwriting, keep practising.', ar: 'خط مرتب، استمري في التدريب.' }, hw: true }
  ]
};
const HW = [
  { id: 1, k: 'y', st: 'warn', due: 1, en: "Recite Al-'Adiyat 1–5, three times a day", ar: 'تلاوة العاديات 1–5 ثلاث مرات يوميًا', ins: { en: 'Recite slowly with the teacher\'s recording, then record yourself once and upload it.', ar: 'اقرأ ببطء مع تسجيل المعلمة، ثم سجّل تلاوتك مرة واحدة وارفعها.' }, file: 'adiyat-1-5-practice.pdf' },
  { id: 2, k: 'y', st: 'warn', due: 3, en: 'Tajweed worksheet: qalqalah letters', ar: 'ورقة تجويد: حروف القلقلة', ins: { en: 'Circle the qalqalah letters and answer the three questions.', ar: 'ضع دائرة حول حروف القلقلة وأجب عن الأسئلة الثلاثة.' }, file: 'qalqalah-worksheet.pdf' },
  { id: 3, k: 'y', st: 'info', due: -1, en: 'Revise Al-Fil and Quraysh', ar: 'مراجعة الفيل وقريش', ins: { en: 'Recite both surahs from memory and upload a recording.', ar: 'اقرأ السورتين غيبًا وارفع تسجيلًا.' }, file: null, sub: true },
  { id: 4, k: 'y', st: 'ok', due: -6, en: 'Makharij practice: ق and ك', ar: 'تدريب المخارج: ق و ك', ins: { en: 'Practise the word list and record it.', ar: 'تدرّب على قائمة الكلمات وسجّلها.' }, file: 'qaf-kaf-words.pdf', sub: true, fb: { en: 'Excellent improvement. Your ق is now clear and deep. Keep it up!', ar: 'تحسن ممتاز. أصبحت القاف واضحة وعميقة. أحسنت!' } },
  { id: 5, k: 'l', st: 'err', due: -1, en: 'Write the letters with harakat', ar: 'اكتبي الحروف بالحركات', ins: { en: 'Copy each letter with fatha, kasra and damma.', ar: 'انسخي كل حرف بالفتحة والكسرة والضمة.' }, file: 'harakat-sheet.pdf' },
  { id: 6, k: 'l', st: 'warn', due: 2, en: 'Read the five short words', ar: 'اقرئي الكلمات الخمس القصيرة', ins: { en: 'Read aloud to a parent and tick each word.', ar: 'اقرئي بصوت عالٍ أمام ولي الأمر وضعي علامة على كل كلمة.' }, file: null }
];
const ST = { ok: [ 'Attended', 'حضر' ], err: [ 'Missed', 'فائتة' ], mute: [ 'Cancelled', 'ملغاة' ] };
const HST = { warn: ['To do', 'مطلوب'], info: ['Submitted', 'تم التسليم'], ok: ['Reviewed', 'تمت المراجعة'], err: ['Late', 'متأخر'] };
const PAY = [
  { id: 'NPT-1042', d: -3, m: 'InstaPay', st: 'warn', stl: ['Pending verification', 'بانتظار التحقق'] },
  { id: 'NPT-0987', d: -34, m: 'Vodafone Cash', st: 'ok', stl: ['Paid', 'مدفوعة'] },
  { id: 'NPT-0921', d: -64, m: 'Card', st: 'err', stl: ['Failed', 'فشلت'] },
  { id: 'NPT-0920', d: -64, m: 'Card', st: 'ok', stl: ['Paid', 'مدفوعة'] }
];
const BADGES = [['star', ['First surah', 'أول سورة'], 1], ['leaf', ['10 lessons', '10 حصص'], 1], ['check', ['Homework streak', 'مواظبة الواجبات'], 1], ['book', ["Half of Juz' Amma", 'نصف جزء عمّ'], 0], ['shield', ['Perfect month', 'شهر كامل'], 0]];

/* ---------- shell ---------- */
const LOGO = window.NAPTA_LOGO || { ar: '<b>نبتة</b>', en: '<b>NAPTA</b>' };
const NAV = {
  s: [['s-home', 'home', ['Home', 'الرئيسية']], ['s-lessons', 'cal', ['Lessons', 'حصصي']], ['s-homework', 'task', ['Homework', 'الواجبات'], 2], ['s-progress', 'chart', ['Progress', 'تقدّمي']], ['s-profile', 'user', ['Profile', 'ملفي']]],
  p: [['p-home', 'home', ['Home', 'الرئيسية']], ['p-progress', 'chart', ['Progress', 'التقدم']], ['p-schedule', 'cal', ['Schedule', 'الجدول']], ['p-billing', 'card', ['Billing', 'الاشتراك']], ['p-settings', 'gear', ['Settings', 'الإعدادات']]],
  t: [['t-home', 'home', ['Home', 'الرئيسية']], ['t-schedule', 'cal', ['Schedule', 'الجدول']], ['t-students', 'users', ['Students', 'الطلاب']], ['t-homework', 'task', ['Reviews', 'المراجعات'], 3], ['t-profile', 'user', ['Profile', 'ملفي']]]
};
const TITLES = { 's-home': ['Home', 'الرئيسية'], 's-lessons': ['My lessons', 'حصصي'], 's-lesson': ['Lesson summary', 'ملخص الحصة'], 's-homework': ['Homework', 'الواجبات'], 's-hw': ['Homework', 'الواجب'], 's-progress': ['My progress', 'تقدّمي'], 's-profile': ['My profile', 'ملفي'], 's-notifs': ['Notifications', 'الإشعارات'], 'join': ['Device check', 'فحص الجهاز'], 'wait': ['Waiting room', 'غرفة الانتظار'], 'p-home': ['Home', 'الرئيسية'], 'p-progress': ['Progress', 'التقدم'], 'p-schedule': ['Schedule', 'الجدول'], 'p-billing': ['Subscription & payments', 'الاشتراك والمدفوعات'], 'p-checkout': ['Renew subscription', 'تجديد الاشتراك'], 'p-settings': ['Settings', 'الإعدادات'], 'p-notifs': ['Notifications', 'الإشعارات'], 't-home': ['Home', 'الرئيسية'], 't-schedule': ['My schedule', 'جدولي'], 't-students': ['My students', 'طلابي'], 't-student': ['Student', 'الطالب'], 't-homework': ['Homework reviews', 'مراجعة الواجبات'], 't-review': ['Review submission', 'مراجعة التسليم'], 't-prep': ['Prepare halaqa', 'تجهيز الحلقة'], 't-profile': ['My profile', 'ملفي'], 't-notifs': ['Notifications', 'الإشعارات'], 'class': ['Classroom', 'الفصل'] };
const ROUTES = Object.keys(TITLES);
let route = 's-home', modal = '';
const role = () => route.startsWith('p-') ? 'p' : route.startsWith('t-') || (route === 'class' && CLS && CLS.as === 't') ? 't' : 's';
function shell(body) {
  const r = role(), cur = route === 's-lesson' ? 's-lessons' : route === 's-hw' ? 's-homework' : route === 'p-checkout' ? 'p-billing' : route === 't-student' ? 't-students' : route === 't-review' ? 't-homework' : route === 't-prep' ? 't-home' : route;
  const who = r === 't' ? { n: t('Ustadha Maryam', 'أ. مريم'), s: t('Teacher · Quran', 'معلمة · قرآن') } : r === 's' ? { n: t('Yusuf', 'يوسف'), s: t('Student · 9 yrs', 'طالب · 9 سنوات') } : { n: t('Sara Ahmed', 'سارة أحمد'), s: t('Parent · 2 children', 'ولية أمر · طفلان') };
  const focus = route === 'join' || route === 'wait';
  return `<div class="shell">
  <aside class="side" aria-label="${t('Main navigation', 'التنقل الرئيسي')}"><a class="logo" href="#${r}-home">${LOGO[L]}</a>
   <nav class="snav">${NAV[r].map(([h, i, l, c]) => `<a href="#${h}" ${cur === h ? 'aria-current="page"' : ''}>${ic(i)}<span>${t(...l)}</span>${c && !SIM.empty ? `<span class="cnt">${n(c)}</span>` : ''}</a>`).join('')}</nav>
   <div class="side-foot">${r === 'p' ? `<div class="note" style="font-size:13.5px">${ic('msg', 18)}<span>${t('Need help? Call', 'تحتاج مساعدة؟ اتصل')} <a class="num" href="tel:+201017997528">+20 101 799 7528</a></span></div>` : ''}
    <div class="me"><span class="avatar">${who.n.slice(0, 1)}</span><div><b>${who.n}</b><span>${who.s}</span></div></div></div></aside>
  <div class="main">
   <header class="topbar"><a class="mob-logo" href="#${r}-home" aria-label="NAPTA">${LOGO[L]}</a><h1 class="hide-m">${t(...TITLES[route])}</h1><div class="grow"></div>
    <span class="sample hide-m">${ic('info', 14)} ${t('Sample data', 'بيانات افتراضية')}</span>
    <div class="lang" role="group" aria-label="Language"><button data-lang="en" aria-pressed="${L === 'en'}">EN</button><button data-lang="ar" aria-pressed="${L === 'ar'}">ع</button></div>
    <a class="iconbtn" href="#${r}-notifs" aria-label="${t('Notifications', 'الإشعارات')}">${ic('bell')}${SIM.empty ? '' : '<span class="dot"></span>'}</a></header>
   <main class="content fade" id="main">${focus ? '' : `<h1 class="sr">${t(...TITLES[route])}</h1>`}${body}</main>
  </div></div>
  <nav class="tabbar" aria-label="${t('Main navigation', 'التنقل الرئيسي')}">${NAV[r].map(([h, i, l, c]) => `<a href="#${h}" ${cur === h ? 'aria-current="page"' : ''}>${ic(i, 22)}<span>${t(...l)}</span>${c && !SIM.empty ? `<span class="cnt">${n(c)}</span>` : ''}</a>`).join('')}</nav>`;
}
const panel = (title, body, link, cls = 'c6') => `<section class="panel ${cls}"><header><h2>${title}</h2>${link || ''}</header>${body}</section>`;
const st = (cls, txt) => `<span class="st ${cls}">${txt}</span>`;
const emptyBox = (icn, title, txt, cta = '') => `<div class="empty"><div class="ico">${ic(icn, 28)}</div><b style="color:var(--ink)">${title}</b><span class="small">${txt}</span>${cta}</div>`;
const memBar = k => `<div class="meter"><span style="width:${Math.round(k.mem / 37 * 100)}%"></span></div>`;

/* ---------- next lesson card ---------- */
function nextCard(k, forParent) {
  if (SIM.empty) return `<div class="next"><div><div class="lbl">${t('Next lesson', 'الحصة القادمة')}</div><h3>${t('No lessons booked yet', 'لا توجد حصص محجوزة بعد')}</h3><div class="meta">${t('Your first lesson will appear here once it is scheduled.', 'ستظهر حصتك الأولى هنا بمجرد جدولتها.')}</div></div>${forParent ? `<div class="act"><a class="btn join" href="#p-schedule">${t('Book a lesson', 'احجز حصة')}</a></div>` : ''}</div>`;
  const d = NEXT[k.id](), mins = Math.round((d - new Date()) / 60000), open = mins <= 10;
  const when = mins < 60 ? t(`Starts in ${mins} min`, `تبدأ بعد ${n(mins)} دقيقة`) : fD(d, { weekday: 'long' }) + ' · ' + fT(d);
  const act = forParent ? `<div class="act"><span class="count">${when}</span><a class="btn ghost" style="color:var(--cream);border-color:#7EAA83" href="#p-schedule">${t('Manage', 'إدارة')}</a></div>` :
    `<div class="act"><span class="count" aria-live="polite">${when}</span><a class="btn join" href="${open ? '#join' : '#s-home'}" ${open ? '' : 'aria-disabled="true" data-act="early"'}>${ic('video', 20)} ${t('Join lesson', 'ادخل الحصة')}</a><span class="hint">${open ? t('Your teacher is getting ready', 'معلمتك تستعد الآن') : ph(t('Opens 10 min before start [[Join window]]', 'يفتح قبل البداية بـ 10 دقائق [[نافذة الدخول]]'))}</span></div>`;
  return `<div class="next"><div><div class="lbl">${t('Next lesson', 'الحصة القادمة')}${forParent ? ' · ' + nm(k) : ''}</div><h3>${k.id === 'y' ? t("Al-'Adiyat 6–11 · new memorization", 'العاديات 6–11 · حفظ جديد') : t('Reading short words', 'قراءة كلمات قصيرة')}</h3>
   <div class="meta"><span>${ic('cal', 16)} ${fD(d, { weekday: 'long', day: 'numeric', month: 'long' })}</span><span>${ic('clock', 16)} ${fT(d)} · ${ph(t('[[30]] min', '[[30]] دقيقة'))}</span><span>${ic('user', 16)} ${nm(TEACH[k.id])}</span></div></div>${act}</div>`;
}

/* ---------- STUDENT ---------- */
function sHome() {
  const k = KIDS[0];
  const hw = HW.filter(h => h.k === 'y' && (h.st === 'warn' || h.st === 'err'));
  const wk = [['Sat', 'سبت', 'done'], ['Sun', 'أحد', ''], ['Mon', 'اثنين', 'done'], ['Tue', 'ثلاثاء', 'today'], ['Wed', 'أربعاء', 'up'], ['Thu', 'خميس', ''], ['Fri', 'جمعة', '']];
  return `<div class="greet"><div><h2>${t('Good to see you, Yusuf', 'أهلًا يا يوسف')}</h2><p>${t('Keep growing, one ayah at a time.', 'استمر في النمو، آية بعد آية.')}</p></div><span class="small muted">${fD(today, { weekday: 'long', day: 'numeric', month: 'long' })}</span></div>
  <div class="dash">
   <div class="c12">${nextCard(k)}</div>
   ${SIM.empty ? panel(t('Your journey starts here', 'رحلتك تبدأ هنا'), emptyBox('leaf', t('Nothing to show yet', 'لا يوجد شيء بعد'), t('After your first lesson you will see your progress, homework and badges here.', 'بعد أول حصة سترى هنا تقدمك وواجباتك وأوسمتك.')), '', 'c12') : `
   ${panel(t('This week', 'هذا الأسبوع'), `<div class="kpi"><span class="v">${n(2)}<span class="small muted" style="font-weight:500"> / ${n(3)}</span></span><span class="l">${t('lessons this week', 'حصص هذا الأسبوع')}</span></div><div class="week">${wk.map(w => `<i class="${w[2]}" title="${t(w[0], w[1])}">${t(w[0], w[1]).slice(0, L === 'ar' ? 5 : 2)}</i>`).join('')}</div>`, '', 'c4')}
   ${panel(t("Quran memorization", 'حفظ القرآن'), `<div style="display:flex;gap:18px;align-items:center"><div class="ring" style="--p:${Math.round(14 / 37 * 100)}"><b>${n(14)}</b></div><div><b style="font-size:17px">${t("Juz' Amma", 'جزء عمّ')}</b><p class="small muted" style="margin:4px 0">${t('14 of 37 surahs memorized', '14 من 37 سورة محفوظة')}</p><span class="st warn">${t("Now: Al-'Adiyat", 'الآن: العاديات')}</span></div></div>`, `<a href="#s-progress">${t('See map', 'الخريطة')}</a>`, 'c4')}
   ${panel(t('My program', 'برنامجي'), `<b style="font-size:17px">${nm(k.prog)}</b><p class="small muted" style="margin:4px 0 12px">${ph(nm(k.lvl))}</p><div class="tch"><div class="av" aria-hidden="true"></div><div><b>${nm(TEACH.y)}</b><div class="small muted">${t('Your teacher', 'معلمتك')}</div></div></div>`, '', 'c4')}
   ${panel(t('Homework', 'الواجبات'), `<div class="rows">${hw.map(h => `<a class="rowi" href="#s-hw" data-hw="${h.id}"><div class="ico" style="width:40px;height:40px">${ic('task', 18)}</div><div class="grow"><b>${t(h.en, h.ar)}</b><small>${h.due > 0 ? t(`Due in ${h.due} day(s)`, `خلال ${n(h.due)} يوم`) : t('Overdue', 'متأخر')}</small></div>${st(h.st, t(...HST[h.st]))}</a>`).join('')}</div>`, `<a href="#s-homework">${t('All', 'الكل')}</a>`, 'c7')}
   ${panel(t('Achievements', 'إنجازاتي'), `<div class="badges">${BADGES.map(([i, l, on]) => `<div class="badge-i ${on ? '' : 'off'}"><div class="b">${ic(i, 26)}</div>${t(...l)}</div>`).join('')}</div><p class="xs muted" style="margin-top:12px">${ph(t('Badge criteria [[To confirm]]', 'معايير الأوسمة [[بانتظار التأكيد]]'))}</p>`, '', 'c5')}
   ${panel(t('Recent lessons', 'آخر الحصص'), `<div class="rows">${LESSONS.y.slice(0, 3).map((l, i) => `<a class="rowi" href="#s-lesson" data-les="${i}"><div class="grow"><b>${t(l.en, l.ar)}</b><small>${fD(at(l.d, l.h))}</small></div>${st(l.st, t(...ST[l.st]))}</a>`).join('')}</div>`, `<a href="#s-lessons">${t('History', 'السجل')}</a>`, 'c7')}
   ${panel(t('Notifications', 'الإشعارات'), notifList('s', 3), `<a href="#s-notifs">${t('All', 'الكل')}</a>`, 'c5')}`}
  </div>`;
}
function notifList(r, max = 9) {
  if (SIM.empty) return emptyBox('bell', t('All caught up', 'لا جديد'), t('New notifications will appear here.', 'ستظهر الإشعارات الجديدة هنا.'));
  const N = r === 't' ? [['users', t('Hana\'s parent asked to reschedule', 'ولية أمر هنا طلبت تأجيل'), t('1h ago', 'منذ ساعة')], ['task', t('Yusuf submitted homework', 'يوسف سلّم الواجب'), t('Yesterday', 'أمس')], ['cal', t('New student assigned: Zaid', 'تم إسناد طالب جديد: زيد'), t('2 days ago', 'منذ يومين')]] : r === 's' ? [['star', t('New badge: Homework streak', 'وسام جديد: مواظبة الواجبات'), t('2h ago', 'منذ ساعتين')], ['task', t('New homework from Ustadha Maryam', 'واجب جديد من أ. مريم'), t('Yesterday', 'أمس')], ['cal', t('Lesson tomorrow at 5:00 PM', 'حصة غدًا الساعة 5:00 م'), t('Yesterday', 'أمس')], ['msg', t('Feedback on Makharij practice', 'ملاحظات على تدريب المخارج'), t('3 days ago', 'منذ 3 أيام')]] :
    [['alert', t("Laila has 2 lessons left", 'تبقّت لليلى حصتان فقط'), t('Today', 'اليوم')], ['card', t('Payment NPT-1042 is being verified', 'الدفعة NPT-1042 قيد التحقق'), t('3 days ago', 'منذ 3 أيام')], ['msg', t("New feedback for Yusuf", 'ملاحظات جديدة ليوسف'), t('2 days ago', 'منذ يومين')], ['task', t("Laila's homework is overdue", 'واجب ليلى متأخر'), t('Yesterday', 'أمس')]];
  return `<div class="rows notif">${N.slice(0, max).map(([i, x, w]) => `<div class="rowi"><div class="ico">${ic(i, 18)}</div><div class="grow"><b style="font-weight:500">${x}</b><small>${w}</small></div></div>`).join('')}</div>`;
}
let lesTab = 'up';
function sLessons() {
  const ups = [1, 4, 8].map(d => at(d, 17));
  const tabs = `<div class="seg" role="tablist">${[['up', t('Upcoming', 'القادمة')], ['hist', t('History', 'السجل')]].map(([k, l]) => `<button role="tab" data-lt="${k}" aria-selected="${lesTab === k}">${l}</button>`).join('')}</div>`;
  if (SIM.empty) return tabs + `<div class="panel">${emptyBox('cal', t('No lessons yet', 'لا توجد حصص بعد'), t('Booked lessons will appear here.', 'ستظهر الحصص المحجوزة هنا.'))}</div>`;
  if (lesTab === 'up') return tabs + `<div class="panel"><div class="rows">${ups.map((d, i) => `<div class="rowi"><div class="ico" style="width:52px;height:52px;flex-direction:column;display:grid;text-align:center;line-height:1.1"><b style="font-size:17px">${fD(d, { day: 'numeric' })}</b><small style="font-size:11px">${fD(d, { month: 'short' })}</small></div><div class="grow"><b>${i ? t('Memorization + revision', 'حفظ ومراجعة') : t("Al-'Adiyat 6–11 · new memorization", 'العاديات 6–11 · حفظ جديد')}</b><small>${fD(d, { weekday: 'long' })} · ${fT(d)} · ${nm(TEACH.y)}</small></div>${st('info', t('Scheduled', 'مجدولة'))}</div>`).join('')}</div></div>`;
  return tabs + `<div class="panel" style="padding:8px 12px"><table class="tbl stack"><thead><tr><th>${t('Date', 'التاريخ')}</th><th>${t('Lesson', 'الدرس')}</th><th>${t('Teacher', 'المعلم')}</th><th>${t('Duration', 'المدة')}</th><th>${t('Attendance', 'الحضور')}</th><th>${t('Homework', 'واجب')}</th></tr></thead><tbody>${LESSONS.y.map((l, i) => `<tr data-les="${i}" tabindex="0"><td data-l="${t('Date', 'التاريخ')}">${fD(at(l.d, l.h))}</td><td data-l="${t('Lesson', 'الدرس')}"><b style="font-weight:600">${t(l.en, l.ar)}</b>${l.fb ? `<div class="xs muted">${nm(l.fb)}</div>` : ''}</td><td data-l="${t('Teacher', 'المعلم')}">${nm(TEACH.y)}</td><td data-l="${t('Duration', 'المدة')}">${l.st === 'ok' ? ph(t('[[30]] min', '[[30]] د')) : '—'}</td><td data-l="${t('Attendance', 'الحضور')}">${st(l.st, t(...ST[l.st]))}</td><td data-l="${t('Homework', 'واجب')}">${l.hw ? ic('check', 18) : '—'}</td></tr>`).join('')}</tbody></table></div>`;
}
let lesIdx = 0;
function sLesson() {
  const l = LESSONS.y[lesIdx] || LESSONS.y[0];
  return `<a class="btn text sm" href="#s-lessons">${ic('arrow', 18, 'flip back')} ${t('All lessons', 'كل الحصص')}</a>
  <div class="dash" style="margin-top:10px"><section class="panel c8"><span class="small muted">${fD(at(l.d, l.h), { weekday: 'long', day: 'numeric', month: 'long' })} · ${fT(at(l.d, l.h))}</span><h2 class="h3" style="font-size:26px;margin:6px 0 12px">${t(l.en, l.ar)}</h2>${st(l.st, t(...ST[l.st]))}
   ${l.fb ? `<h3 style="font-size:16px;margin:22px 0 10px">${t('Teacher feedback', 'ملاحظات المعلمة')}</h3><div class="fb">${nm(l.fb)}<div class="xs muted" style="margin-top:8px">— ${nm(TEACH.y)}</div></div>
   <h3 style="font-size:16px;margin:22px 0 10px">${t('What we covered', 'ما تم في الحصة')}</h3><ul class="list">${[t('New: ayat 1–5 with tajweed', 'جديد: الآيات 1–5 مع التجويد'), t('Revision: Al-Fil, Quraysh', 'مراجعة: الفيل، قريش'), t('Focus: qalqalah', 'التركيز: القلقلة')].map(x => `<li>${ic('check', 18)}<span>${x}</span></li>`).join('')}</ul>` : `<div class="note" style="margin-top:18px">${ic('info', 20)}<span>${t('No summary for this lesson.', 'لا يوجد ملخص لهذه الحصة.')}</span></div>`}</section>
   <section class="panel c4"><h2 style="font-size:17px;margin-bottom:12px">${t('Details', 'التفاصيل')}</h2><div class="summary"><div class="r"><span>${t('Teacher', 'المعلمة')}</span><span>${nm(TEACH.y)}</span></div><div class="r"><span>${t('Duration', 'المدة')}</span><span>${ph(t('[[30]] min', '[[30]] دقيقة'))}</span></div><div class="r"><span>${t('Homework', 'الواجب')}</span><span>${l.hw ? `<a href="#s-homework">${t('Assigned', 'تم التكليف')}</a>` : '—'}</span></div></div></section></div>`;
}
let hwTab = 'todo', hwId = 1, hwSent = {};
function sHomework() {
  const all = HW.filter(h => h.k === 'y').map(h => hwSent[h.id] ? { ...h, st: 'info', sub: true } : h);
  const f = { todo: all.filter(h => h.st === 'warn' || h.st === 'err'), done: all.filter(h => h.st === 'info' || h.st === 'ok') };
  const tabs = `<div class="seg" role="tablist">${[['todo', t('To do', 'مطلوب')], ['done', t('Submitted', 'المُسلَّمة')]].map(([k, l]) => `<button role="tab" data-ht="${k}" aria-selected="${hwTab === k}">${l} <span class="muted">(${n(SIM.empty ? 0 : f[k].length)})</span></button>`).join('')}</div>`;
  const list = SIM.empty ? [] : f[hwTab];
  return tabs + `<div class="panel">${list.length ? `<div class="rows">${list.map(h => `<a class="rowi" href="#s-hw" data-hw="${h.id}"><div class="ico" style="width:44px;height:44px">${ic(h.file ? 'file' : 'task', 20)}</div><div class="grow"><b>${t(h.en, h.ar)}</b><small>${h.due > 0 ? t(`Due ${fD(at(h.due, 20))}`, `التسليم ${fD(at(h.due, 20))}`) : t(`Due ${fD(at(h.due, 20))}`, `كان التسليم ${fD(at(h.due, 20))}`)}</small></div>${st(h.st, t(...HST[h.st]))}${ic('chev', 18, 'flip')}</a>`).join('')}</div>` : emptyBox('task', hwTab === 'todo' ? t('No homework right now', 'لا توجد واجبات الآن') : t('Nothing submitted yet', 'لم تسلّم شيئًا بعد'), t('Great job staying on top of things.', 'أحسنت، أنت منظم.'))}</div>`;
}
let hwFiles = [], hwErr = false;
function sHw() {
  let h = HW.find(x => x.id === hwId) || HW[0];
  if (hwSent[h.id]) h = { ...h, st: 'info', sub: true };
  const form = h.sub ? (h.fb ? `<h3 style="font-size:16px;margin:24px 0 10px">${t('Teacher feedback', 'ملاحظات المعلمة')}</h3><div class="fb">${nm(h.fb)}<div class="xs muted" style="margin-top:8px">— ${nm(TEACH.y)}</div></div>` : `<div class="note" style="margin-top:22px">${ic('check', 20)}<span>${t('Submitted. Your teacher will review it soon.', 'تم التسليم. ستراجعه معلمتك قريبًا.')}</span></div>`) :
   `<form id="hwF" novalidate style="margin-top:24px"><div class="field"><label for="hwa">${t('Your answer', 'إجابتك')} <span class="muted" style="font-weight:400">(${t('optional', 'اختياري')})</span></label><textarea class="input" id="hwa" placeholder="${t('Write a note or your answers here…', 'اكتب ملاحظة أو إجاباتك هنا…')}"></textarea></div>
    <div class="field"><span class="lbl">${t('Attach files', 'إرفاق ملفات')}</span><label class="drop"><input type="file" id="hwfile" multiple accept="audio/*,image/*,.pdf" class="sr">${ic('upload', 24)}<b>${t('Upload a recording, photo or PDF', 'ارفع تسجيلًا أو صورة أو PDF')}</b><span class="xs muted">${ph(t('Max [[size]] per file', 'حد أقصى [[الحجم]] للملف'))}</span></label><div id="hwfl" class="small" style="margin-top:8px">${hwFiles.map(f => `<div class="att" style="margin-top:6px"><div class="ft">${esc(f.split('.').pop().toUpperCase().slice(0, 4))}</div><div class="grow">${esc(f)}</div></div>`).join('')}</div>${hwErr ? `<span class="err">${ic('alert', 16)}${t('Add an answer or attach a file.', 'اكتب إجابة أو أرفق ملفًا.')}</span>` : ''}</div>
    <button class="btn" type="submit">${t('Submit homework', 'تسليم الواجب')}</button></form>`;
  return `<a class="btn text sm" href="#s-homework">${ic('arrow', 18, 'flip back')} ${t('All homework', 'كل الواجبات')}</a>
  <div class="dash" style="margin-top:10px"><section class="panel c8">${st(h.st, t(...HST[h.st]))}<h2 class="h3" style="font-size:26px;margin:10px 0 6px">${t(h.en, h.ar)}</h2><span class="small muted">${t('Due', 'التسليم')} ${fD(at(h.due, 20), { weekday: 'long', day: 'numeric', month: 'long' })} · ${nm(TEACH.y)}</span>
   <h3 style="font-size:16px;margin:22px 0 8px">${t('Instructions', 'التعليمات')}</h3><p>${nm(h.ins)}</p>
   ${h.file ? `<div class="att" style="margin-top:14px"><div class="ft">PDF</div><div class="grow"><b style="font-size:14.5px">${h.file}</b><div class="xs muted">${t('Attachment from your teacher', 'مرفق من المعلمة')}</div></div><button class="btn ghost sm" data-act="open-pdf">${t('Open', 'فتح')}</button></div>` : ''}${form}</section>
   <section class="panel c4"><h2 style="font-size:17px;margin-bottom:12px">${t('Status', 'الحالة')}</h2><ol class="rows" style="list-style:none;padding:0;margin:0">${[[t('Assigned', 'تم التكليف'), 1], [t('Submitted', 'تم التسليم'), h.sub], [t('Reviewed', 'تمت المراجعة'), !!h.fb]].map(([x, on]) => `<li class="rowi"><span class="ico" style="width:32px;height:32px;${on ? 'background:var(--forest);color:var(--cream)' : ''}">${on ? ic('check', 16) : ''}</span><b style="font-weight:${on ? 600 : 400}">${x}</b></li>`).join('')}</ol></section></div>`;
}
function surMap() {
  return `<div class="legend"><span><i style="background:var(--forest)"></i>${t('Memorized', 'محفوظة')}</span><span><i style="background:var(--botanical)"></i>${t('In revision', 'قيد المراجعة')}</span><span><i style="background:var(--paper);border:1.5px solid var(--gold)"></i>${t('Current', 'الحالية')}</span><span><i style="background:#F1ECE0"></i>${t('Not started', 'لم تبدأ')}</span></div>
  <div class="smap">${SUR.map(([a, e], i) => `<div class="sur ${surState(i)}" title="${e}">${a}<small>${n(78 + i)}</small></div>`).join('')}</div>`;
}
function sProgress() {
  if (SIM.empty) return `<div class="panel">${emptyBox('chart', t('Your progress will grow here', 'سيظهر تقدمك هنا'), t('Complete your first lesson to start your memorization map.', 'أكمل حصتك الأولى لتبدأ خريطة الحفظ.'))}</div>`;
  return `<div class="dash"><section class="panel c12"><header><h2>${t("Juz' Amma map", 'خريطة جزء عمّ')}</h2><span class="st ok">${t('14 / 37 memorized', '14 / 37 محفوظة')}</span></header>${surMap()}<p class="xs muted" style="margin-top:12px">${ph(t('Tracking unit: surah [[Unit to confirm: surah / ayah / page]]', 'وحدة المتابعة: السورة [[بانتظار التأكيد: سورة / آية / صفحة]]'))}</p></section>
  ${panel(t('Achievements', 'إنجازاتي'), `<div class="badges">${BADGES.map(([i, l, on]) => `<div class="badge-i ${on ? '' : 'off'}"><div class="b">${ic(i, 26)}</div>${t(...l)}${on ? '' : `<span class="xs muted" style="font-weight:400">${t('Locked', 'مقفل')}</span>`}</div>`).join('')}</div>`, '', 'c6')}
  ${panel(t('Attendance', 'الحضور'), `<div class="kpi"><span class="v">${n(7)} / ${n(8)}</span><span class="l">${t('lessons attended this month', 'حصص حضرتها هذا الشهر')}</span></div><div class="meter" style="margin-top:16px"><span style="width:87%"></span></div>`, '', 'c6')}</div>`;
}
function sProfile() {
  return `<div class="dash"><section class="panel c7"><div style="display:flex;gap:16px;align-items:center;margin-bottom:18px"><span class="avatar" style="width:72px;height:72px;font-size:28px">${t('Y', 'ي')}</span><div><h2 class="h3" style="font-size:24px">${t('Yusuf', 'يوسف')}</h2><span class="muted">${t('9 years · London, UK', '9 سنوات · لندن، المملكة المتحدة')}</span></div></div>
   <div class="summary">${[[t('Program', 'البرنامج'), nm(KIDS[0].prog)], [t('Level', 'المستوى'), ph(nm(KIDS[0].lvl))], [t('Teacher', 'المعلمة'), nm(TEACH.y)], [t('Lessons completed', 'حصص مكتملة'), n(23)], [t('Language', 'اللغة'), t('English + Arabic', 'الإنجليزية + العربية')], [t('Time zone', 'المنطقة الزمنية'), `<span class="num">${esc(TZ)}</span>`]].map(([k, v]) => `<div class="r"><span>${k}</span><span>${v}</span></div>`).join('')}</div>
   <p class="xs muted" style="margin-top:12px">${t('Profile details are managed by your parent.', 'بيانات الملف يديرها ولي أمرك.')}</p></section>
   <section class="panel c5"><h2 style="font-size:17px;margin-bottom:14px">${t('My teacher', 'معلمتي')}</h2><div class="tch"><div class="av"></div><div><b style="font-size:17px">${nm(TEACH.y)}</b><div class="small muted">${t('Quran memorization', 'تحفيظ القرآن')}</div></div></div><p class="small muted" style="margin-top:14px">${ph(t('Teacher bio and qualifications [[After teacher approval]]', 'نبذة ومؤهلات المعلمة [[بعد اعتماد المعلمة]]'))}</p>
   <a class="btn ghost block" href="#s-home" data-act="logout" style="margin-top:18px">${ic('logout', 18)} ${t('Log out', 'تسجيل الخروج')}</a></section></div>`;
}

/* ---------- join flow ---------- */
let chk = { cam: 0, mic: 0, spk: 0, net: 0 }, chkTimer = null, waitState = 0;
function joinPage() {
  const S = (k, i, title, okTxt) => { const s = chk[k]; const bad = k === 'cam' && SIM.camBlocked && s === 2;
    return `<div class="chk">${ic(i, 22)}<div class="grow"><b>${title}</b><div class="xs muted">${s === 0 ? t('Checking…', 'جارٍ الفحص…') : bad ? t('Blocked by browser', 'محظورة من المتصفح') : okTxt}</div></div>${s === 0 ? '<span class="spin" style="width:20px;height:20px;border:2px solid var(--sage);border-inline-end-color:transparent;border-radius:50%;animation:sp .7s linear infinite"></span>' : bad ? st('err', t('Blocked', 'محظورة')) : st('ok', t('Ready', 'جاهز'))}</div>`; };
  const blocked = SIM.camBlocked && chk.cam === 2, allOk = Object.values(chk).every(v => v === 2) && !blocked;
  return `<div class="dash"><section class="panel c7"><div class="cam">${blocked ? `<div style="text-align:center;padding:20px">${ic('video', 40)}<p style="color:#DCE9D8;margin:10px auto 0">${t('Camera is off', 'الكاميرا مغلقة')}</p></div>` : '<div class="silh"></div>'}<span class="you">${t('You', 'أنت')} · ${t('Yusuf', 'يوسف')}</span></div>
   <div class="btn-row" style="margin-top:14px;justify-content:center"><button class="iconbtn" aria-label="${t('Microphone', 'الميكروفون')}">${ic('mic')}</button><button class="iconbtn" aria-label="${t('Camera', 'الكاميرا')}">${ic('video')}</button></div>
   <p class="xs muted" style="text-align:center;margin:10px auto 0">${t('Prototype: a real build asks the browser for camera and microphone permission here.', 'نموذج أولي: النسخة الفعلية تطلب هنا إذن الكاميرا والميكروفون من المتصفح.')}</p></section>
   <section class="panel c5"><h2 style="font-size:20px">${t('Ready for your lesson?', 'جاهز للحصة؟')}</h2><p class="small muted" style="margin:6px 0 16px">${t("Al-'Adiyat 6–11 with", 'العاديات 6–11 مع')} ${nm(TEACH.y)}</p>
   <div class="checks">${S('cam', 'video', t('Camera', 'الكاميرا'), t('HD camera found', 'تم العثور على الكاميرا'))}${S('mic', 'mic', t('Microphone', 'الميكروفون'), `<span class="lvl on" style="display:inline-flex">${'<i></i>'.repeat(5)}</span>`)}${S('spk', 'spk', t('Speakers', 'السماعات'), `<button class="btn text sm" style="min-height:28px;padding:0" data-act="sound">${t('Play test sound', 'تشغيل صوت تجريبي')}</button>`)}${S('net', 'wifi', t('Connection', 'الاتصال'), t('Good connection', 'اتصال جيد'))}</div>
   ${blocked ? `<div class="note err-n" style="margin-top:14px" role="alert">${ic('alert', 20)}<span><b>${t('Camera access is blocked', 'تم حظر الوصول للكاميرا')}</b><br>${t('Click the camera icon in the address bar, choose Allow, then try again. On a Mac also check System Settings → Privacy & Security → Camera.', 'اضغط على أيقونة الكاميرا في شريط العنوان واختر «سماح» ثم حاول مرة أخرى. على الماك راجع أيضًا إعدادات النظام ← الخصوصية والأمان ← الكاميرا.')}</span></div><div class="btn-row" style="margin-top:12px"><button class="btn ghost" data-act="recheck">${t('Try again', 'حاول مرة أخرى')}</button><a class="btn text" href="#wait">${t('Join without camera', 'ادخل بدون كاميرا')}</a></div>` :
   `<a class="btn block" style="margin-top:18px" href="#wait" ${allOk ? '' : 'aria-disabled="true" data-act="early"'}>${t('Join now', 'ادخل الآن')}</a>`}
   <a class="btn text block" href="#s-home" style="margin-top:6px">${t('Back to home', 'العودة للرئيسية')}</a></section></div>`;
}
function runChecks() { chk = { cam: 0, mic: 0, spk: 0, net: 0 }; clearTimeout(chkTimer); const keys = ['cam', 'mic', 'spk', 'net']; let i = 0; const step = () => { if (route !== 'join') return; chk[keys[i]] = 2; i++; render(true); if (i < keys.length) chkTimer = setTimeout(step, 550); }; chkTimer = setTimeout(step, 700); }
function waitPage() {
  return `<div class="panel" style="max-width:640px;margin:20px auto"><div class="wait" aria-live="polite">${waitState ? `<div class="pulse" style="animation:none;background:var(--forest);color:var(--cream)">${ic('check', 40)}</div><h2 class="h2" style="font-size:28px">${t('Your teacher is ready', 'معلمتك جاهزة')}</h2><p class="muted">${t('You can enter the classroom now.', 'يمكنك دخول الفصل الآن.')}</p><button class="btn gold" data-act="enter">${t('Enter classroom', 'ادخل الفصل')} ${ic('arrow', 18, 'flip')}</button>` :
   `<div class="pulse">${ic('leaf', 40)}</div><h2 class="h2" style="font-size:28px">${t('Your teacher will let you in', 'معلمتك ستدخلك بعد قليل')}</h2><p class="muted">${t('Get your Mushaf ready and sit somewhere quiet.', 'جهّز مصحفك واجلس في مكان هادئ.')}</p><div class="summary" style="width:100%;max-width:400px;margin-top:8px"><div class="r"><span>${t('Lesson', 'الحصة')}</span><span>${t("Al-'Adiyat 6–11", 'العاديات 6–11')}</span></div><div class="r"><span>${t('Teacher', 'المعلمة')}</span><span>${nm(TEACH.y)}</span></div></div><p class="xs muted">${ph(t('If the teacher has not joined after [[X]] min, the parent is notified [[No-show policy]]', 'إذا لم تنضم المعلمة بعد [[X]] دقيقة يُبلَّغ ولي الأمر [[سياسة الغياب]]'))}</p>`}
   <a class="btn text" href="#s-home">${t('Leave waiting room', 'مغادرة غرفة الانتظار')}</a></div></div>`;
}

/* ---------- PARENT ---------- */
const kidSwitch = () => `<div class="kids" role="group" aria-label="${t('Choose child', 'اختر الطفل')}">${KIDS.map(k => `<button class="kid" data-kid="${k.id}" aria-pressed="${kid === k.id}"><span class="avatar">${nm(k).slice(0, 1)}</span><span style="text-align:start">${nm(k)}<small>${nm(k.prog)}</small></span></button>`).join('')}<button class="kid add" data-act="add-kid">${ic('plus', 18)} ${t('Add child', 'إضافة طفل')}</button></div>`;
function pHome() {
  const k = K(), low = k.left <= 2;
  const hw = HW.filter(h => h.k === k.id), late = hw.filter(h => h.st === 'err').length, todo = hw.filter(h => h.st === 'warn').length;
  const last = LESSONS[k.id].find(l => l.fb);
  return `<div class="greet"><div><h2>${t('Welcome, Sara', 'أهلًا يا سارة')}</h2><p>${t("Here's how your children are growing.", 'هذا ما وصل إليه أبناؤك.')}</p></div></div>
  <div style="margin-bottom:18px">${kidSwitch()}</div>
  ${low && !SIM.empty ? `<div class="note warn" style="margin-bottom:18px;align-items:center" role="status">${ic('alert', 20)}<span style="flex:1"><b>${t(`${nm(k)} has ${k.left} lessons left`, `تبقّت لـ${nm(k)} ${n(k.left)} حصة فقط`)}</b> · ${ph(t('Renew to keep the same teacher and time [[Renewal rules]]', 'جدّد للحفاظ على نفس المعلم والموعد [[قواعد التجديد]]'))}</span><a class="btn sm" href="#p-checkout">${t('Renew', 'تجديد')}</a></div>` : ''}
  <div class="dash"><div class="c12">${nextCard(k, true)}</div>
  ${SIM.empty ? panel(t('Getting started', 'البداية'), emptyBox('leaf', t('No lessons yet', 'لا توجد حصص بعد'), t('Book a free trial or choose a package to get started.', 'احجز حصة تجريبية أو اختر باقة للبدء.'), `<a class="btn" href="#p-checkout">${t('Choose a package', 'اختر باقة')}</a>`), '', 'c12') : `
   ${panel(t('Lessons left', 'الحصص المتبقية'), `<div class="kpi"><span class="v">${n(k.left)}</span><span class="l">${ph(t('of [[N]] in this package', 'من [[N]] في هذه الباقة'))}</span></div><div class="meter ${low ? 'low' : ''}"><span style="width:${low ? 17 : 42}%"></span></div><a class="small" href="#p-billing">${t('Subscription details', 'تفاصيل الاشتراك')}</a>`, '', 'c4')}
   ${panel(t('Attendance this month', 'الحضور هذا الشهر'), `<div class="kpi"><span class="v">${n(k.att[0])} / ${n(k.att[1])}</span><span class="l">${t('lessons attended', 'حصص تم حضورها')}</span></div><div class="meter"><span style="width:${Math.round(k.att[0] / k.att[1] * 100)}%"></span></div>`, '', 'c4')}
   ${panel(t('Homework', 'الواجبات'), `<div style="display:flex;gap:18px"><div class="kpi"><span class="v">${n(todo)}</span><span class="l">${t('to do', 'مطلوبة')}</span></div><div class="kpi"><span class="v" style="color:${late ? 'var(--err)' : 'inherit'}">${n(late)}</span><span class="l">${t('late', 'متأخرة')}</span></div></div>`, '', 'c4')}
   ${panel(k.id === 'y' ? t('Quran memorization', 'حفظ القرآن') : t('Arabic level', 'مستوى العربية'), k.id === 'y' ? `<p style="margin:0 0 6px"><b>${t('14 of 37 surahs', '14 من 37 سورة')}</b> · ${t("Juz' Amma", 'جزء عمّ')}</p>${memBar(k)}<p class="small muted">${t("Now memorizing Al-'Adiyat. Revising Al-Fil and Quraysh.", 'يحفظ الآن العاديات، ويراجع الفيل وقريش.')}</p>` : `<p style="margin:0 0 6px"><b>${ph(nm(k.lvl))}</b></p><div class="meter"><span style="width:35%"></span></div><p class="small muted">${t('Unit 3 of [[N]]: joining letters', 'الوحدة 3 من [[N]]: وصل الحروف').replace(/\[\[(.+?)\]\]/g, '<span class="ph">$1</span>')}</p>`, `<a href="#p-progress">${t('Details', 'التفاصيل')}</a>`, 'c7')}
   ${panel(t('Latest teacher feedback', 'آخر ملاحظات المعلم'), last ? `<div class="fb">${nm(last.fb)}<div class="xs muted" style="margin-top:8px">— ${nm(TEACH[k.id])} · ${fD(at(last.d, last.h))}</div></div>` : '', '', 'c5')}
   ${panel(t('Payments', 'المدفوعات'), `<div class="rows">${PAY.slice(0, 2).map(p => `<button class="rowi" style="width:100%;background:none;border:0;border-bottom:1px solid var(--line);text-align:start;cursor:pointer" data-inv="${p.id}"><div class="grow"><b class="num">${p.id}</b><small>${fD(at(p.d, 12))} · ${p.m}</small></div>${st(p.st, t(...p.stl))}</button>`).join('')}</div>`, `<a href="#p-billing">${t('History', 'السجل')}</a>`, 'c7')}
   ${panel(t('Notifications', 'الإشعارات'), notifList('p', 3), `<a href="#p-notifs">${t('All', 'الكل')}</a>`, 'c5')}`}</div>`;
}
function pProgress() {
  const k = K();
  return `<div style="margin-bottom:18px">${kidSwitch()}</div>` + (SIM.empty ? `<div class="panel">${emptyBox('chart', t('No progress yet', 'لا يوجد تقدم بعد'), t('Progress appears after the first lesson.', 'يظهر التقدم بعد أول حصة.'))}</div>` : `<div class="dash">
   ${k.id === 'y' ? `<section class="panel c12"><header><h2>${t("Juz' Amma map", 'خريطة جزء عمّ')}</h2><span class="st ok">${t('14 / 37 memorized', '14 / 37 محفوظة')}</span></header>${surMap()}</section>` :
   `<section class="panel c12"><header><h2>${t('Arabic levels', 'مستويات العربية')}</h2></header><div class="rows">${[[t('Letters and sounds', 'الحروف وأصواتها'), 'ok', t('Completed', 'مكتمل')], [t('Short vowels', 'الحركات القصيرة'), 'ok', t('Completed', 'مكتمل')], [t('Joining letters', 'وصل الحروف'), 'warn', t('In progress', 'جارٍ')], [t('Reading short words', 'قراءة كلمات قصيرة'), 'mute', t('Next', 'التالي')]].map(([x, c, s]) => `<div class="rowi"><div class="grow"><b>${x}</b></div>${st(c, s)}</div>`).join('')}</div><p class="xs muted" style="margin-top:10px">${ph(t('Level structure [[To confirm]]', 'هيكل المستويات [[بانتظار التأكيد]]'))}</p></section>`}
   ${panel(t('Teacher feedback', 'ملاحظات المعلم'), `<div class="rows">${LESSONS[k.id].filter(l => l.fb).map(l => `<div class="rowi" style="align-items:flex-start"><div class="ico" style="width:40px;height:40px">${ic('msg', 18)}</div><div class="grow"><b style="font-weight:500">${nm(l.fb)}</b><small>${t(l.en, l.ar)} · ${fD(at(l.d, l.h))}</small></div></div>`).join('')}</div>`, '', 'c7')}
   ${panel(t('Attendance', 'الحضور'), `<div class="rows">${LESSONS[k.id].map(l => `<div class="rowi"><div class="grow"><b style="font-weight:500">${fD(at(l.d, l.h))}</b></div>${st(l.st, t(...ST[l.st]))}</div>`).join('')}</div>`, '', 'c5')}</div>`);
}
let req = {};
function pSchedule() {
  const k = K(); const ups = [1, 4, 8, 11].map(d => k.id === 'y' ? at(d, 17) : at(d + 1, 16, 30));
  return `<div style="margin-bottom:18px">${kidSwitch()}</div><div class="tz-line">${ic('globe', 16)} ${t('Times shown in', 'المواعيد بتوقيت')} <b class="num">${esc(TZ)}</b></div>
  <div class="panel">${SIM.empty ? emptyBox('cal', t('No upcoming lessons', 'لا توجد حصص قادمة'), t('Lessons appear here once your package is active.', 'تظهر الحصص هنا بعد تفعيل الباقة.')) : `<div class="rows">${ups.map((d, i) => { const key = k.id + i, r = req[key];
   return `<div class="rowi" style="flex-wrap:wrap"><div class="ico" style="width:52px;height:52px;display:grid;text-align:center;line-height:1.1"><b style="font-size:17px">${fD(d, { day: 'numeric' })}</b><small style="font-size:11px">${fD(d, { month: 'short' })}</small></div><div class="grow"><b>${fD(d, { weekday: 'long' })} · ${fT(d)}</b><small>${nm(k.prog)} · ${nm(TEACH[k.id])}</small></div>
   ${r ? st('warn', r === 'res' ? t('Reschedule requested', 'طلب تأجيل') : t('Cancellation requested', 'طلب إلغاء')) : `${st('info', t('Scheduled', 'مجدولة'))}<div class="btn-row" style="gap:6px"><button class="btn ghost sm" data-req="res" data-key="${key}">${t('Reschedule', 'تأجيل')}</button><button class="btn text sm" data-req="can" data-key="${key}">${t('Cancel', 'إلغاء')}</button></div>`}</div>`; }).join('')}</div>`}</div>
  <p class="small muted" style="margin-top:12px">${ph(t('Changes allowed up to [[X hours]] before the lesson. Credit rules [[To confirm]].', 'يُسمح بالتعديل حتى [[X ساعة]] قبل الحصة. قواعد الرصيد [[بانتظار التأكيد]].'))}</p>`;
}
function reqModal() {
  const [type, key] = modal.split(':').slice(1);
  const res = type === 'res';
  const opts = [1, 2, 3].map(d => at(d + 5, 17 + d % 2));
  return `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt"><div class="box"><header><div><h2 class="h3" id="mt" style="font-size:22px">${res ? t('Request a new time', 'طلب موعد جديد') : t('Cancel this lesson?', 'إلغاء هذه الحصة؟')}</h2><p class="small muted" style="margin:4px 0 0">${t('The teacher or our team will confirm.', 'سيؤكد المعلم أو فريقنا الطلب.')}</p></div><button class="iconbtn" data-act="close" aria-label="${t('Close', 'إغلاق')}">${ic('x')}</button></header>
  <form id="reqF" data-type="${type}" data-key="${key}" novalidate><div class="field"><span class="lbl">${t('Reason', 'السبب')}</span><div class="chips">${[t('School', 'المدرسة'), t('Travel', 'سفر'), t('Illness', 'مرض'), t('Other', 'أخرى')].map((x, i) => `<label><input type="radio" name="rr" value="${i}"><span>${x}</span></label>`).join('')}</div><span class="err" id="rr-e" hidden></span></div>
  ${res ? `<div class="field"><span class="lbl">${t('Preferred new times', 'المواعيد المفضلة')}</span><div class="chips">${opts.map((d, i) => `<label><input type="checkbox" name="rt" value="${i}"><span>${fD(d)} · ${fT(d)}</span></label>`).join('')}</div><span class="hint">${t('Based on the teacher\'s availability (sample).', 'حسب أوقات المعلم المتاحة (افتراضي).')}</span></div>` : `<div class="note warn">${ic('alert', 20)}<span>${ph(t('This lesson may still count from your balance [[Cancellation policy]]', 'قد تُحتسب هذه الحصة من رصيدك [[سياسة الإلغاء]]'))}</span></div>`}
  <div class="field" style="margin-top:14px"><label for="rnote">${t('Note (optional)', 'ملاحظة (اختياري)')}</label><textarea class="input" id="rnote" style="min-height:80px"></textarea></div>
  <div class="btn-row" style="justify-content:flex-end"><button type="button" class="btn ghost" data-act="close">${t('Back', 'رجوع')}</button><button class="btn" type="submit">${res ? t('Send request', 'إرسال الطلب') : t('Request cancellation', 'طلب الإلغاء')}</button></div></form></div></div>`;
}
function pBilling() {
  const k = K();
  return `<div style="margin-bottom:18px">${kidSwitch()}</div><div class="dash">
  <section class="panel c7"><header><h2>${t('Active subscription', 'الاشتراك الحالي')} · ${nm(k)}</h2>${SIM.empty ? st('mute', t('None', 'لا يوجد')) : st(k.left <= 2 ? 'warn' : 'ok', k.left <= 2 ? t('Running low', 'الرصيد منخفض') : t('Active', 'فعّال'))}</header>
   ${SIM.empty ? emptyBox('card', t('No active package', 'لا توجد باقة فعّالة'), t('Choose a package to schedule regular lessons.', 'اختر باقة لجدولة حصص منتظمة.'), `<a class="btn" href="#p-checkout">${t('Choose a package', 'اختر باقة')}</a>`) : `
   <div class="bal"><div class="kpi"><span class="v">${n(k.left)}</span><span class="l">${t('lessons left', 'حصص متبقية')}</span></div><div style="flex:1;min-width:220px"><div class="meter ${k.left <= 2 ? 'low' : ''}"><span style="width:${k.left <= 2 ? 17 : 42}%"></span></div><span class="xs muted">${ph(t('Used [[X]] of [[N]]', 'تم استخدام [[X]] من [[N]]'))}</span></div></div>
   <div class="summary" style="margin-top:16px">${[[t('Package', 'الباقة'), ph(t('[[Package name]]', '[[اسم الباقة]]'))], [t('Program', 'البرنامج'), nm(k.prog)], [t('Lesson duration', 'مدة الحصة'), ph(t('[[XX]] min', '[[XX]] دقيقة'))], [t('Period', 'الفترة'), ph(t('[[Period]]', '[[الفترة]]'))], [t('Renews / expires', 'التجديد / الانتهاء'), `${fD(at(9, 12), { day: 'numeric', month: 'long' })} ${ph(t('[[Rule]]', '[[القاعدة]]'))}`]].map(([a, b]) => `<div class="r"><span>${a}</span><span>${b}</span></div>`).join('')}</div>
   <div class="btn-row" style="margin-top:16px"><a class="btn" href="#p-checkout">${t('Renew or change package', 'تجديد أو تغيير الباقة')}</a></div>`}</section>
  ${panel(t('Payment methods', 'طرق الدفع'), `<div class="methods">${[['InstaPay', t('Egypt · manual verification', 'مصر · تحقق يدوي')], ['Vodafone Cash', t('Egypt · manual verification', 'مصر · تحقق يدوي')], [t('Debit / credit card', 'بطاقة بنكية'), t('International · via payment gateway', 'دوليًا · عبر بوابة دفع')]].map(([a, b]) => `<div class="chk"><div class="grow"><b>${a}</b><div class="xs muted">${b}</div></div>${st('mute', t('Not active yet', 'غير مفعّل بعد'))}</div>`).join('')}</div><p class="xs muted" style="margin-top:10px">${ph(t('Activation per method [[To confirm]]', 'تفعيل كل طريقة [[بانتظار التأكيد]]'))}</p>`, '', 'c5')}
  <section class="panel c12" style="padding:8px 12px"><header style="padding:12px 8px 0"><h2>${t('Payment history', 'سجل المدفوعات')}</h2></header>${SIM.empty ? emptyBox('card', t('No payments yet', 'لا توجد مدفوعات بعد'), '') : `<table class="tbl stack"><thead><tr><th>${t('Invoice', 'الفاتورة')}</th><th>${t('Date', 'التاريخ')}</th><th>${t('Package', 'الباقة')}</th><th>${t('Method', 'الطريقة')}</th><th>${t('Amount', 'المبلغ')}</th><th>${t('Status', 'الحالة')}</th></tr></thead><tbody>${PAY.map(p => `<tr data-inv="${p.id}" tabindex="0"><td data-l="${t('Invoice', 'الفاتورة')}"><b class="num">${p.id}</b></td><td data-l="${t('Date', 'التاريخ')}">${fD(at(p.d, 12))}</td><td data-l="${t('Package', 'الباقة')}">${ph(t('[[Package]]', '[[الباقة]]'))}</td><td data-l="${t('Method', 'الطريقة')}">${p.m === 'Card' ? t('Card', 'بطاقة') : p.m}</td><td data-l="${t('Amount', 'المبلغ')}">${ph(t('[[Amount]]', '[[المبلغ]]'))}</td><td data-l="${t('Status', 'الحالة')}">${st(p.st, t(...p.stl))}</td></tr>`).join('')}</tbody></table>`}</section></div>`;
}
function invModal() {
  const p = PAY.find(x => x.id === modal.split(':')[1]) || PAY[0];
  return `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt"><div class="box"><header><div><span class="small muted">${t('Invoice', 'فاتورة')}</span><h2 class="h3 num" id="mt" style="font-size:24px">${p.id}</h2></div><button class="iconbtn" data-act="close" aria-label="${t('Close', 'إغلاق')}">${ic('x')}</button></header>
  ${st(p.st, t(...p.stl))}<div class="summary" style="margin-top:14px">${[[t('Date', 'التاريخ'), fD(at(p.d, 12), { day: 'numeric', month: 'long', year: 'numeric' })], [t('Billed to', 'باسم'), t('Sara Ahmed', 'سارة أحمد')], [t('Child', 'الطفل'), nm(K())], [t('Package', 'الباقة'), ph(t('[[Package name]]', '[[اسم الباقة]]'))], [t('Method', 'الطريقة'), p.m], [t('Subtotal', 'المجموع الفرعي'), ph(t('[[Amount]]', '[[المبلغ]]'))], [t('Tax', 'الضريبة'), ph(t('[[Tax rules]]', '[[قواعد الضريبة]]'))], [t('Total', 'الإجمالي'), ph(t('[[Total]]', '[[الإجمالي]]'))]].map(([a, b]) => `<div class="r"><span>${a}</span><span>${b}</span></div>`).join('')}</div>
  ${p.st === 'err' ? `<div class="note err-n" style="margin-top:14px">${ic('alert', 20)}<span>${t('The card payment was declined. No money was taken.', 'تم رفض الدفع بالبطاقة، ولم يُخصم أي مبلغ.')}</span></div>` : p.st === 'warn' ? `<div class="note warn" style="margin-top:14px">${ic('clock', 20)}<span>${ph(t('Our finance team is checking your transfer proof [[Verification time]]', 'يراجع فريق المالية إثبات التحويل [[مدة التحقق]]'))}</span></div>` : ''}
  <div class="btn-row" style="margin-top:18px;justify-content:flex-end"><button class="btn ghost" data-act="toast-pdf">${ic('file', 18)} ${t('Download PDF', 'تحميل PDF')}</button></div></div></div>`;
}
let CO = { step: 0, pk: null, m: null, files: [], busy: false, res: null };
function pCheckout() {
  const steps = [t('Package', 'الباقة'), t('Method', 'الطريقة'), t('Pay', 'الدفع'), t('Status', 'الحالة')];
  const meta = `<div class="step-meta"><span>${t(`Step ${CO.step + 1} of 4`, `الخطوة ${n(CO.step + 1)} من ${n(4)}`)}</span><span>${steps[CO.step]}</span></div><div class="stepper">${steps.map((_, i) => `<i class="${i < CO.step ? 'done' : i === CO.step ? 'cur' : ''}"></i>`).join('')}</div>`;
  const PK = [t('Starter', 'البداية'), t('Standard', 'الأساسية'), t('Intensive', 'المكثفة')];
  const manual = CO.m === 0 || CO.m === 1, mName = ['InstaPay', 'Vodafone Cash', t('Card', 'بطاقة')][CO.m];
  let b = '';
  if (CO.step === 0) b = `<h2 class="h3" style="font-size:24px">${t('Choose a package for', 'اختر باقة لـ')} ${nm(K())}</h2><div class="note warn" style="margin:14px 0">${ic('alert', 20)}<span>${t('Packages and prices are placeholders until confirmed by NAPTA.', 'الباقات والأسعار بيانات مؤقتة حتى اعتمادها من نبتة.')}</span></div>
   <div class="opt-grid">${PK.map((x, i) => `<label class="opt"><input type="radio" name="pk" value="${i}" ${CO.pk == i ? 'checked' : ''}><span class="ot">${x}</span><span class="od">${ph(t('[[N]] lessons · [[XX]] min · [[Period]]', '[[N]] حصة · [[XX]] دقيقة · [[الفترة]]'))}</span><span class="od"><b>${ph(t('[[Price]]', '[[السعر]]'))}</b></span></label>`).join('')}</div><span class="err" id="pk-e" hidden></span>`;
  if (CO.step === 1) b = `<h2 class="h3" style="font-size:24px">${t('How would you like to pay?', 'كيف تفضّل الدفع؟')}</h2><div class="opt-grid one" style="margin-top:16px">${[['InstaPay', t('Transfer, then upload proof. Egypt.', 'حوّل ثم ارفع الإثبات. داخل مصر.')], ['Vodafone Cash', t('Transfer, then upload proof. Egypt.', 'حوّل ثم ارفع الإثبات. داخل مصر.')], [t('Debit / credit card', 'بطاقة خصم / ائتمان'), t('Instant confirmation via payment gateway. International.', 'تأكيد فوري عبر بوابة الدفع. دوليًا.')]].map(([x, d], i) => `<label class="opt"><input type="radio" name="pm" value="${i}" ${CO.m == i ? 'checked' : ''}><span class="ot">${i < 2 ? ic('phone', 18) : ic('card', 18)} ${x}</span><span class="od">${d}</span></label>`).join('')}</div><span class="err" id="pm-e" hidden></span><p class="xs muted" style="margin-top:10px">${ph(t('Methods shown by country [[To confirm]]', 'الطرق حسب الدولة [[بانتظار التأكيد]]'))}</p>`;
  if (CO.step === 2) b = manual ? `<h2 class="h3" style="font-size:24px">${t('Pay with', 'الدفع عبر')} ${mName}</h2><ol class="list" style="margin:16px 0;list-style:none;padding:0">${[t('Open your', 'افتح تطبيق') + ' ' + mName, t('Transfer the exact amount to:', 'حوّل المبلغ بالضبط إلى:'), t('Use this reference in the transfer note', 'اكتب هذا الرقم المرجعي في ملاحظة التحويل'), t('Upload a screenshot of the transfer', 'ارفع لقطة شاشة للتحويل')].map((x, i) => `<li><span class="avatar" style="width:28px;height:28px;font-size:13px">${n(i + 1)}</span><span>${x}</span></li>`).join('')}</ol>
   <div class="summary"><div class="r"><span>${t('Amount', 'المبلغ')}</span><span>${ph(t('[[Amount]]', '[[المبلغ]]'))}</span></div><div class="r"><span>${t('Send to', 'إلى')}</span><span>${ph(t('[[Account / number]]', '[[الحساب / الرقم]]'))}</span></div><div class="r"><span>${t('Reference', 'المرجع')}</span><span class="num">NPT-1043 <button class="btn text sm" style="min-height:28px" data-act="copy-ref">${ic('copy', 16)}</button></span></div></div>
   <div class="field" style="margin-top:18px"><span class="lbl">${t('Transfer proof', 'إثبات التحويل')}</span><label class="drop"><input type="file" id="proof" accept="image/*,.pdf" class="sr">${ic('upload', 24)}<b>${t('Upload screenshot or PDF', 'ارفع صورة أو PDF')}</b><span class="xs muted">${t('JPG, PNG or PDF', 'JPG أو PNG أو PDF')}</span></label><div id="prf" class="small" style="margin-top:8px">${CO.files.map(f => `<div class="att"><div class="ft">${esc(f.split('.').pop().toUpperCase().slice(0, 4))}</div><div class="grow">${esc(f)}</div></div>`).join('')}</div><span class="err" id="proof-e" hidden></span></div>` :
   `<h2 class="h3" style="font-size:24px">${t('Card payment', 'الدفع بالبطاقة')}</h2>${CO.res === 'fail' ? `<div class="note err-n" role="alert" style="margin-top:14px">${ic('alert', 20)}<span><b>${t('Payment failed', 'فشل الدفع')}</b><br>${t('Your bank declined the payment. No money was taken. Try another card or method.', 'رفض البنك عملية الدفع ولم يُخصم أي مبلغ. جرّب بطاقة أو طريقة أخرى.')}</span></div>` : ''}
   <div class="panel" style="margin-top:16px;border-style:dashed;text-align:center;padding:30px 16px;background:#FAF6EC">${ic('shield', 32)}<p style="margin:10px auto 4px"><b>${t('Secure card form from the payment provider', 'نموذج البطاقة الآمن من مزود الدفع')}</b></p><p class="small muted" style="margin:0 auto">${ph(t('Embedded by [[Payment gateway]]. NAPTA never stores card numbers.', 'يُضمَّن من [[بوابة الدفع]]. لا تحتفظ نبتة بأرقام البطاقات.'))}</p></div>`;
  if (CO.step === 3) b = CO.m === 2 ? `<div class="wait"><div class="pulse" style="animation:none;background:var(--forest);color:var(--cream)">${ic('check', 40)}</div><h2 class="h2" style="font-size:28px">${t('Payment successful', 'تم الدفع بنجاح')}</h2><p class="muted">${t('Lessons have been added to', 'تمت إضافة الحصص إلى رصيد')} ${nm(K())}.</p><a class="btn" href="#p-billing">${t('View subscription', 'عرض الاشتراك')}</a></div>` :
   `<div class="wait"><div class="pulse">${ic('clock', 40)}</div><h2 class="h2" style="font-size:28px">${t('Payment pending verification', 'الدفع بانتظار التحقق')}</h2><p class="muted">${ph(t("We'll notify you when the transfer is confirmed [[Verification time]].", 'سنبلغك عند تأكيد التحويل [[مدة التحقق]].'))}</p>
   <ol class="rows" style="list-style:none;padding:0;width:100%;max-width:380px;text-align:start">${[[t('Proof uploaded', 'تم رفع الإثبات'), 1], [t('Finance team verifies', 'يتحقق فريق المالية'), 0], [t('Lessons added to balance', 'إضافة الحصص للرصيد'), 0]].map(([x, on], i) => `<li class="rowi"><span class="ico" style="width:32px;height:32px;${on ? 'background:var(--forest);color:var(--cream)' : i === 1 ? 'background:var(--gold-soft);color:var(--gold-deep)' : ''}">${on ? ic('check', 16) : i === 1 ? ic('clock', 16) : ''}</span><b style="font-weight:${on ? 600 : 400}">${x}</b></li>`).join('')}</ol><a class="btn ghost" href="#p-billing">${t('Back to billing', 'العودة للاشتراك')}</a></div>`;
  return `<div class="panel" style="max-width:720px;margin:0 auto">${CO.step < 3 ? meta : ''}${b}${CO.step < 3 ? `<div class="form-nav">${CO.step ? `<button class="btn ghost" data-act="co-back">${ic('arrow', 18, 'flip back')} ${t('Back', 'رجوع')}</button>` : `<a class="btn ghost" href="#p-billing">${t('Cancel', 'إلغاء')}</a>`}<button class="btn" data-act="co-next" ${CO.busy ? 'aria-disabled="true"' : ''}>${CO.busy ? '<span class="spin" style="width:18px;height:18px;border:2px solid currentColor;border-inline-end-color:transparent;border-radius:50%;animation:sp .7s linear infinite"></span>' : ''}${CO.step === 2 ? (manual ? t('Submit proof', 'إرسال الإثبات') : t('Pay now', 'ادفع الآن')) : t('Continue', 'متابعة')}</button></div>` : ''}</div>`;
}
function pSettings() {
  return `<div class="dash"><section class="panel c7"><h2 style="font-size:18px;margin-bottom:16px">${t('Account', 'الحساب')}</h2>
   <div class="row2"><div class="field"><label for="sl">${t('Language', 'اللغة')}</label><select class="input" id="sl" data-act="lang-sel"><option value="ar" ${L === 'ar' ? 'selected' : ''}>العربية</option><option value="en" ${L === 'en' ? 'selected' : ''}>English</option></select></div><div class="field"><label for="stz">${t('Time zone', 'المنطقة الزمنية')}</label><input class="input num" id="stz" value="${esc(TZ)}"></div></div>
   <h2 style="font-size:18px;margin:10px 0 12px">${t('Notifications', 'الإشعارات')}</h2>${[[t('Lesson reminders', 'تذكير بالحصص'), 1], [t('Teacher feedback', 'ملاحظات المعلم'), 1], [t('Homework due', 'مواعيد الواجبات'), 1], [t('Low balance and renewals', 'الرصيد المنخفض والتجديد'), 1], [t('NAPTA news', 'أخبار نبتة'), 0]].map(([x, on], i) => `<label class="chk" style="margin-bottom:8px;cursor:pointer"><span class="grow"><b style="font-weight:500">${x}</b></span><input type="checkbox" ${on ? 'checked' : ''} style="width:22px;height:22px;accent-color:var(--forest)"></label>`).join('')}
   <p class="xs muted">${ph(t('Channels: email, WhatsApp, push [[To confirm]]', 'القنوات: بريد، واتساب، إشعارات [[بانتظار التأكيد]]'))}</p></section>
  ${panel(t('Children', 'الأبناء'), `<div class="rows">${KIDS.map(k => `<div class="rowi"><span class="avatar">${nm(k).slice(0, 1)}</span><div class="grow"><b>${nm(k)}</b><small>${t(`${k.age} yrs`, `${n(k.age)} سنوات`)} · ${nm(k.prog)}</small></div><button class="btn text sm" data-act="toast-edit">${t('Edit', 'تعديل')}</button></div>`).join('')}</div><button class="btn ghost block" data-act="add-kid" style="margin-top:12px">${ic('plus', 18)} ${t('Add child', 'إضافة طفل')}</button><p class="xs muted" style="margin-top:12px">${ph(t('Child login codes [[Method to confirm]]', 'رموز دخول الأطفال [[الطريقة بانتظار التأكيد]]'))}</p>`, '', 'c5')}</div>`;
}

/* ---------- TEACHER (Phase 5) ---------- */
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
const STU = [
  { id: 'y', en: 'Yusuf', ar: 'يوسف', age: 9, mem: 14, att: [7, 8], cur: ["Al-'Adiyat", 'العاديات'], note: ['Strong start. Watch the qalqalah on ضبحا.', 'بداية قوية. انتبه للقلقلة في «ضبحًا».'], par: ['Sara Ahmed', 'سارة أحمد'] },
  { id: 'h', en: 'Hana', ar: 'هنا', age: 11, mem: 22, att: [8, 8], cur: ['Al-Bayyinah', 'البينة'], note: ['Excellent tajweed. Ready for longer revision.', 'تجويد ممتاز. جاهزة لمراجعة أطول.'], par: ['Mona Khalil', 'منى خليل'] },
  { id: 'a', en: 'Adam', ar: 'آدم', age: 8, mem: 6, att: [5, 8], cur: ["Al-Humazah", 'الهمزة'], note: ['Needs shorter daily revision.', 'يحتاج مراجعة يومية أقصر.'], par: ['Tarek Nabil', 'طارق نبيل'] },
  { id: 'z', en: 'Zaid', ar: 'زيد', age: 10, mem: 11, att: [6, 7], cur: ['At-Takathur', 'التكاثر'], note: ['Good focus, improving fluency.', 'تركيز جيد وطلاقة تتحسن.'], par: ['Huda Saleh', 'هدى صالح'] },
  { id: 'o', en: 'Omar', ar: 'عمر', age: 12, mem: 30, att: [8, 8], cur: ['Al-Fajr', 'الفجر'], note: ['Close to completing Juz\' Amma.', 'قارب على إتمام جزء عمّ.'], par: ['Ali Hassan', 'علي حسن'] }
];
const SB = id => STU.find(s => s.id === id) || STU[0];
const tn = a => t(a[0], a[1]);
const UPC = () => [
  { key: 'y1', s: ['y'], d: NEXT.y(), en: "Al-'Adiyat 6–11 · new memorization", ar: 'العاديات 6–11 · حفظ جديد' },
  { key: 'g1', s: ['z', 'o', 'h', 'a'], d: at(1, 19), en: 'Group revision halaqa', ar: 'حلقة مراجعة جماعية', grp: 1 },
  { key: 'z1', s: ['z'], d: at(2, 16), en: 'At-Takathur · revision', ar: 'التكاثر · مراجعة' },
  { key: 'o1', s: ['o'], d: at(2, 18), en: 'Al-Fajr 15–30', ar: 'الفجر 15–30' }
];
let wrapDone = {}, reqDone = {}, rvDone = {}, tNotes = {};
const RECENT = [
  { key: 'h0', s: 'h', d: -0.2, en: 'Al-Bayyinah 1–4 · revision', ar: 'البينة 1–4 · مراجعة', st: 'wrap' },
  { key: 'a0', s: 'a', d: -0.3, en: 'Al-Humazah · new memorization', ar: 'الهمزة · حفظ جديد', st: 'noshow' },
  { key: 'z0', s: 'z', d: -1, en: 'At-Takathur 1–4', ar: 'التكاثر 1–4', st: 'ok' }
];
const REQS = [
  { key: 'r1', s: 'y', type: 'res', d: at(4, 17), why: ['School trip', 'رحلة مدرسية'], opts: [at(5, 17), at(6, 18)] },
  { key: 'r2', s: 'z', type: 'can', d: at(2, 16), why: ['Illness', 'مرض'] }
];
const RV = [
  { id: 3, s: 'y', d: -1, en: 'Revise Al-Fil and Quraysh', ar: 'مراجعة الفيل وقريش', ans: ['I recited both surahs twice before recording.', 'قرأت السورتين مرتين قبل التسجيل.'], audio: '01:42' },
  { id: 7, s: 'h', d: -1, en: 'Al-Bayyinah 1–4 recording', ar: 'تسجيل البينة 1–4', ans: ['', ''], audio: '02:15' },
  { id: 8, s: 'o', d: -2, en: 'Tajweed worksheet: madd', ar: 'ورقة تجويد: المدود', ans: ['Done, question 3 was hard.', 'خلصت، السؤال 3 كان صعب.'], file: 'madd-worksheet-omar.jpg' },
  { id: 4, s: 'y', d: -6, en: 'Makharij practice: ق and ك', ar: 'تدريب المخارج: ق و ك', ans: ['', ''], audio: '01:05', done: 1 }
];
const avs = ids => `<span class="avs">${ids.slice(0, 4).map(i => `<span class="avatar">${tn([SB(i).en, SB(i).ar]).slice(0, 1)}</span>`).join('')}</span>`;
const who = ids => ids.length > 1 ? t(`${ids.length} students`, `${n(ids.length)} طلاب`) : tn([SB(ids[0]).en, SB(ids[0]).ar]);
const openWin = d => (d - new Date()) / 60000 <= 15;

function tNext() {
  const u = UPC()[0], mins = Math.round((u.d - new Date()) / 60000), open = openWin(u.d);
  const when = mins < 60 ? t(`Starts in ${mins} min`, `تبدأ بعد ${n(mins)} دقيقة`) : fD(u.d, { weekday: 'long' }) + ' · ' + fT(u.d);
  return `<div class="next"><div><div class="lbl">${t('Next halaqa', 'الحلقة القادمة')} · ${who(u.s)}</div><h3>${t(u.en, u.ar)}</h3>
   <div class="meta"><span>${ic('cal', 16)} ${fD(u.d, { weekday: 'long', day: 'numeric', month: 'long' })}</span><span>${ic('clock', 16)} ${fT(u.d)} · ${ph(t('[[30]] min', '[[30]] دقيقة'))}</span><span>${ic('book', 16)} ${t('Plan ready', 'خطة الحصة جاهزة')}</span></div></div>
   <div class="act"><span class="count">${when}</span><a class="btn join" href="${open ? '#t-prep' : '#t-prep'}">${ic('video', 20)} ${open ? t('Open halaqa', 'افتح الحلقة') : t('Prepare lesson', 'جهّز الحصة')}</a><span class="hint">${open ? t('Yusuf is in the waiting room', 'يوسف في غرفة الانتظار') : ph(t('Opens 15 min before [[Teacher window]]', 'تُفتح قبل البداية بـ 15 دقيقة [[نافذة المعلم]]'))}</span></div></div>`;
}
function tHome() {
  const toRv = RV.filter(r => !r.done && !rvDone[r.id]);
  const reqs = REQS.filter(r => !reqDone[r.key]);
  return `<div class="greet"><div><h2>${t('Welcome back, Ustadha Maryam', 'أهلًا يا أ. مريم')}</h2><p>${t('Your halaqat, students and reviews in one place.', 'حلقاتك وطلابك ومراجعاتك في مكان واحد.')}</p></div><span class="small muted">${fD(today, { weekday: 'long', day: 'numeric', month: 'long' })}</span></div>
  <div class="dash"><div class="c12">${SIM.empty ? `<div class="next"><div><div class="lbl">${t('Next halaqa', 'الحلقة القادمة')}</div><h3>${t('No halaqat assigned yet', 'لم تُسند لك حلقات بعد')}</h3><div class="meta">${ph(t('Students are assigned by the NAPTA team [[Assignment policy]]', 'يُسند فريق نبتة الطلاب إليك [[سياسة الإسناد]]'))}</div></div></div>` : tNext()}</div>
  ${SIM.empty ? panel(t('Getting started', 'البداية'), emptyBox('leaf', t('Your profile is approved', 'تم اعتماد ملفك'), t('Complete your availability and wait for your first students.', 'أكمل مواعيدك المتاحة وانتظر أول طلابك.'), `<a class="btn" href="#t-schedule">${t('Set availability', 'حدّد مواعيدك')}</a>`), '', 'c12') : `
  <section class="panel c4"><div class="kpi"><span class="v">${n(4)}</span><span class="l">${t('halaqat in the next 48h', 'حلقات خلال 48 ساعة')}</span></div></section>
  <section class="panel c4"><div class="kpi"><span class="v">${n(toRv.length)}</span><span class="l">${t('submissions to review', 'تسليمات للمراجعة')}</span></div></section>
  <section class="panel c4"><div class="kpi"><span class="v" style="color:${RECENT.some(r => r.st !== 'ok' && !wrapDone[r.key]) ? 'var(--warn)' : 'inherit'}">${n(RECENT.filter(r => r.st !== 'ok' && !wrapDone[r.key]).length)}</span><span class="l">${t('lessons need a summary', 'حصص تحتاج ملخصًا')}</span></div></section>
  ${panel(t('Upcoming halaqat', 'الحلقات القادمة'), `<div class="rows">${UPC().map(u => `<div class="rowi"><div class="tm"><b>${fT(u.d)}</b><small>${fD(u.d, { weekday: 'short' })}</small></div>${avs(u.s)}<div class="grow"><b>${t(u.en, u.ar)}</b><small>${who(u.s)}${u.grp ? ' · ' + ph(t('[[Group lessons: to confirm]]', '[[الحلقات الجماعية: بانتظار التأكيد]]')) : ''}</small></div><a class="btn ghost sm" href="#t-prep" data-tk="${u.key}">${t('Prepare', 'تحضير')}</a></div>`).join('')}</div>`, `<a href="#t-schedule">${t('Schedule', 'الجدول')}</a>`, 'c7')}
  ${panel(t('Needs your attention', 'يحتاج انتباهك'), `<div class="rows">${RECENT.filter(r => r.st !== 'ok').map(r => wrapDone[r.key] ? `<div class="rowi"><div class="grow"><b>${t(r.en, r.ar)}</b><small>${tn([SB(r.s).en, SB(r.s).ar])}</small></div>${st('ok', t('Summary sent', 'تم إرسال الملخص'))}</div>` : `<div class="rowi"><div class="grow"><b>${t(r.en, r.ar)}</b><small>${tn([SB(r.s).en, SB(r.s).ar])} · ${r.st === 'noshow' ? t('Student did not join', 'الطالب لم يحضر') : t('Summary missing', 'الملخص ناقص')}</small></div><button class="btn sm ${r.st === 'noshow' ? 'ghost' : ''}" data-tw="${r.key}">${r.st === 'noshow' ? t('Confirm absence', 'تأكيد الغياب') : t('Write summary', 'اكتب الملخص')}</button></div>`).join('')}</div>`, '', 'c5')}
  ${panel(t('Submissions to review', 'تسليمات للمراجعة'), toRv.length ? `<div class="rows">${toRv.map(r => `<a class="rowi" href="#t-review" data-rv="${r.id}"><span class="avatar">${tn([SB(r.s).en, SB(r.s).ar]).slice(0, 1)}</span><div class="grow"><b>${t(r.en, r.ar)}</b><small>${tn([SB(r.s).en, SB(r.s).ar])} · ${r.audio ? t('Recording', 'تسجيل') + ' ' + r.audio : t('Photo', 'صورة')}</small></div>${ic('chev', 18, 'flip')}</a>`).join('')}</div>` : emptyBox('check', t('All reviewed', 'تمت مراجعة الكل'), t('New submissions will appear here.', 'ستظهر التسليمات الجديدة هنا.')), `<a href="#t-homework">${t('All', 'الكل')}</a>`, 'c7')}
  ${panel(t('Parent requests', 'طلبات أولياء الأمور'), reqs.length ? `<div class="rows">${reqs.map(r => `<div class="rowi" style="flex-wrap:wrap;align-items:flex-start"><div class="grow" style="min-width:200px"><b>${r.type === 'res' ? t('Reschedule', 'تأجيل') : t('Cancellation', 'إلغاء')} · ${tn([SB(r.s).en, SB(r.s).ar])}</b><small>${fD(r.d)} · ${fT(r.d)} · ${tn(r.why)}</small>${r.opts ? `<div class="chips" style="margin-top:8px">${r.opts.map((o, i) => `<label><input type="radio" name="ro-${r.key}" ${i ? '' : 'checked'}><span style="min-height:36px;font-size:13.5px">${fD(o)} · ${fT(o)}</span></label>`).join('')}</div>` : ''}</div><div class="btn-row" style="gap:6px"><button class="btn sm" data-rq="${r.key}:ok">${r.type === 'res' ? t('Approve time', 'اعتماد الموعد') : t('Approve', 'موافقة')}</button><button class="btn text sm" data-rq="${r.key}:no">${t('Decline', 'رفض')}</button></div></div>`).join('')}</div><p class="xs muted" style="margin-top:8px">${ph(t('Who approves changes [[Teacher or admin: to confirm]]', 'من يعتمد التغييرات [[المعلم أو الإدارة: بانتظار التأكيد]]'))}</p>` : emptyBox('check', t('No pending requests', 'لا توجد طلبات معلقة'), ''), '', 'c5')}`}
  </div>`;
}
function tSchedule() {
  const days = [0, 1, 2, 3, 4, 5, 6].map(d => at(d, 12));
  const ev = { 1: [[17, 'y', "Al-'Adiyat 6–11", 'العاديات 6–11'], [19, 'g', 'Group revision', 'مراجعة جماعية']], 2: [[16, 'z', 'At-Takathur', 'التكاثر'], [18, 'o', 'Al-Fajr', 'الفجر']], 3: [[16, 'h', 'Al-Bayyinah', 'البينة'], [17, 'a', 'Al-Humazah', 'الهمزة']], 4: [[17, 'y', 'Revision', 'مراجعة']], 5: [[16, 'z', 'At-Takathur', 'التكاثر'], [18, 'o', 'Al-Fajr', 'الفجر']], 0: [[14, 'h', 'Al-Bayyinah 1–4', 'البينة 1–4'], [16, 'a', 'Al-Humazah', 'الهمزة']] };
  return `<div class="tz-line">${ic('globe', 16)} ${t('Times shown in', 'المواعيد بتوقيت')} <b class="num">${esc(TZ)}</b></div>
  <div class="wkcal">${days.map((d, i) => `<section class="${i ? '' : 'today'}"><header><b>${fD(d, { weekday: 'short' })}</b><span>${fD(d, { day: 'numeric', month: 'short' })}</span></header>${SIM.empty ? '' : (ev[i] || []).map(([h, s, en, ar]) => `<a class="ev ${s === 'g' ? 'grp' : ''}" href="#t-prep"><b>${fT(at(i, h))}</b><span>${s === 'g' ? t('Group', 'جماعية') : tn([SB(s).en, SB(s).ar])}</span><small>${t(en, ar)}</small></a>`).join('')}${i === 6 ? `<div class="off">${t('Day off', 'إجازة')}</div>` : ''}</section>`).join('')}</div>
  <div class="dash" style="margin-top:18px">${panel(t('Availability', 'المواعيد المتاحة'), `<p class="small muted" style="margin-top:0">${ph(t('In v1 the NAPTA team assigns students into your available slots [[Assignment policy]]', 'في الإصدار الأول يُسند فريق نبتة الطلاب في مواعيدك المتاحة [[سياسة الإسناد]]'))}</p><div class="chips">${[t('Sat–Thu · 2–9 PM', 'السبت–الخميس · 2–9 م'), t('Fri · off', 'الجمعة · إجازة')].map(x => `<label><input type="checkbox" checked><span>${x}</span></label>`).join('')}</div><div class="btn-row" style="margin-top:14px"><button class="btn ghost" data-act="t-avail">${t('Edit availability', 'تعديل المواعيد')}</button><button class="btn text" data-act="t-off">${t('Request time off', 'طلب إجازة')}</button></div>`, '', 'c12')}</div>`;
}
function tStudents() {
  if (SIM.empty) return `<div class="panel">${emptyBox('users', t('No students yet', 'لا يوجد طلاب بعد'), t('Assigned students will appear here.', 'سيظهر الطلاب المسندون إليك هنا.'))}</div>`;
  return `<div class="panel" style="padding:8px 12px"><table class="tbl stack"><thead><tr><th>${t('Student', 'الطالب')}</th><th>${t('Age', 'العمر')}</th><th>${t('Current surah', 'السورة الحالية')}</th><th>${t('Memorized', 'المحفوظ')}</th><th>${t('Attendance', 'الحضور')}</th><th>${t('Parent', 'ولي الأمر')}</th></tr></thead><tbody>${STU.map(s => `<tr data-stu="${s.id}" tabindex="0"><td data-l="${t('Student', 'الطالب')}"><span style="display:inline-flex;gap:10px;align-items:center"><span class="avatar">${tn([s.en, s.ar]).slice(0, 1)}</span><b style="font-weight:600">${tn([s.en, s.ar])}</b></span></td><td data-l="${t('Age', 'العمر')}">${n(s.age)}</td><td data-l="${t('Current surah', 'السورة الحالية')}">${tn(s.cur)}</td><td data-l="${t('Memorized', 'المحفوظ')}"><div style="display:flex;gap:8px;align-items:center;min-width:140px"><div class="meter" style="flex:1;margin:0"><span style="width:${Math.round(s.mem / 37 * 100)}%"></span></div><span class="small">${n(s.mem)}/${n(37)}</span></div></td><td data-l="${t('Attendance', 'الحضور')}">${n(s.att[0])}/${n(s.att[1])}</td><td data-l="${t('Parent', 'ولي الأمر')}">${tn(s.par)}</td></tr>`).join('')}</tbody></table></div>`;
}
let stuId = 'y';
function tStudent() {
  const s = SB(stuId), notes = tNotes[s.id] || [];
  return `<a class="btn text sm" href="#t-students">${ic('arrow', 18, 'flip back')} ${t('All students', 'كل الطلاب')}</a>
  <div class="dash" style="margin-top:10px"><section class="panel c12"><div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><span class="avatar" style="width:64px;height:64px;font-size:26px">${tn([s.en, s.ar]).slice(0, 1)}</span><div class="grow"><h2 class="h3" style="font-size:24px">${tn([s.en, s.ar])}</h2><span class="muted">${t(`${s.age} yrs · Quran memorization`, `${n(s.age)} سنوات · تحفيظ القرآن`)} · ${t('Parent', 'ولي الأمر')}: ${tn(s.par)}</span></div><button class="btn ghost" data-act="t-msg">${ic('msg', 18)} ${t('Message parent', 'راسل ولي الأمر')}</button><button class="btn" data-act="t-assign">${ic('plus', 18)} ${t('Assign homework', 'كلّف بواجب')}</button></div></section>
  <section class="panel c12"><header><h2>${t("Juz' Amma map", 'خريطة جزء عمّ')}</h2><span class="st ok">${n(s.mem)} / ${n(37)}</span></header>${s.id === 'y' ? surMap() : `<p class="small muted">${t('Map uses the same component as the student view.', 'الخريطة بنفس مكوّن واجهة الطالب.')}</p>`}<p class="xs muted" style="margin-top:10px">${t('Tap a surah in the build to change its state (memorized / revision / current).', 'في التنفيذ: اضغط على السورة لتغيير حالتها (محفوظة / مراجعة / حالية).')}</p></section>
  ${panel(t('Lesson notes', 'ملاحظات الحصص'), `<div class="rows">${[...notes.map(x => [x, t('Just now', 'الآن'), 1]), [tn(s.note), fD(at(-2, 17)), 0], [t('Fluent recitation, very few slips.', 'تلاوة متقنة وأخطاء قليلة جدًا.'), fD(at(-5, 17)), 0]].map(([x, w, me]) => `<div class="rowi" style="align-items:flex-start"><div class="ico" style="width:36px;height:36px">${ic(me ? 'lock' : 'msg', 16)}</div><div class="grow"><b style="font-weight:500">${esc(x)}</b><small>${w}${me ? ' · ' + t('Private note', 'ملاحظة خاصة') : ' · ' + t('Shared with parent', 'تمت مشاركتها مع ولي الأمر')}</small></div></div>`).join('')}</div>
   <form id="tNoteF" style="margin-top:12px" novalidate><div class="field"><label for="tnote">${t('Private note (only teachers and admin see it)', 'ملاحظة خاصة (يراها المعلمون والإدارة فقط)')}</label><textarea class="input" id="tnote" style="min-height:80px"></textarea></div><button class="btn ghost" type="submit">${t('Save note', 'حفظ الملاحظة')}</button></form>`, '', 'c7')}
  ${panel(t('Attendance', 'الحضور'), `<div class="kpi"><span class="v">${n(s.att[0])} / ${n(s.att[1])}</span><span class="l">${t('this month', 'هذا الشهر')}</span></div><div class="meter" style="margin-top:14px"><span style="width:${Math.round(s.att[0] / s.att[1] * 100)}%"></span></div>`, '', 'c5')}</div>`;
}
let rvTab = 'todo', rvId = 3, rvPlay = false;
function tHomework() {
  const all = RV.map(r => ({ ...r, done: r.done || rvDone[r.id] }));
  const f = { todo: all.filter(r => !r.done), done: all.filter(r => r.done) };
  const list = SIM.empty ? [] : f[rvTab];
  return `<div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><div class="seg" role="tablist">${[['todo', t('To review', 'للمراجعة')], ['done', t('Reviewed', 'تمت مراجعتها')]].map(([k, l]) => `<button role="tab" data-rt="${k}" aria-selected="${rvTab === k}">${l} <span class="muted">(${n(SIM.empty ? 0 : f[k].length)})</span></button>`).join('')}</div><button class="btn" data-act="t-assign">${ic('plus', 18)} ${t('Assign homework', 'كلّف بواجب')}</button></div>
  <div class="panel">${list.length ? `<div class="rows">${list.map(r => `<a class="rowi" href="#t-review" data-rv="${r.id}"><span class="avatar">${tn([SB(r.s).en, SB(r.s).ar]).slice(0, 1)}</span><div class="grow"><b>${t(r.en, r.ar)}</b><small>${tn([SB(r.s).en, SB(r.s).ar])} · ${t('Submitted', 'سُلّم')} ${fD(at(r.d, 19))}</small></div>${st(r.done ? 'ok' : 'info', r.done ? t('Reviewed', 'تمت المراجعة') : t('Submitted', 'تم التسليم'))}${ic('chev', 18, 'flip')}</a>`).join('')}</div>` : emptyBox('task', t('Nothing here', 'لا يوجد شيء هنا'), t('Submissions appear here when students hand in homework.', 'تظهر التسليمات هنا عندما يسلّم الطلاب واجباتهم.'))}</div>`;
}
function tReview() {
  const r = RV.find(x => x.id === rvId) || RV[0], s = SB(r.s), done = r.done || rvDone[r.id];
  return `<a class="btn text sm" href="#t-homework">${ic('arrow', 18, 'flip back')} ${t('All submissions', 'كل التسليمات')}</a>
  <div class="dash" style="margin-top:10px"><section class="panel c8">${st(done ? 'ok' : 'info', done ? t('Reviewed', 'تمت المراجعة') : t('Submitted', 'تم التسليم'))}<h2 class="h3" style="font-size:26px;margin:10px 0 6px">${t(r.en, r.ar)}</h2><span class="small muted">${tn([s.en, s.ar])} · ${fD(at(r.d, 19), { weekday: 'long', day: 'numeric', month: 'long' })}</span>
   ${tn(r.ans) ? `<h3 style="font-size:16px;margin:20px 0 8px">${t("Student's note", 'ملاحظة الطالب')}</h3><p style="margin:0">${tn(r.ans)}</p>` : ''}
   ${r.audio ? `<div class="aud"><button class="iconbtn" data-act="t-play" aria-label="${rvPlay ? t('Pause', 'إيقاف') : t('Play', 'تشغيل')}">${ic(rvPlay ? 'pause' : 'play', 20)}</button><div class="wave ${rvPlay ? 'on' : ''}">${Array.from({ length: 48 }, (_, i) => `<i style="height:${8 + Math.round(Math.abs(Math.sin(i * 1.7) * 22 + Math.cos(i * .6) * 8))}px"></i>`).join('')}</div><span class="num small">${r.audio}</span></div><p class="xs muted">${t('Sample waveform. Real audio playback in the build.', 'موجة صوتية افتراضية. التشغيل الحقيقي في التنفيذ.')}</p>` : `<div class="att" style="margin-top:16px"><div class="ft">JPG</div><div class="grow"><b style="font-size:14.5px">${r.file}</b><div class="xs muted">${t('Photo of worksheet', 'صورة ورقة العمل')}</div></div><button class="btn ghost sm" data-act="open-pdf">${t('Open', 'فتح')}</button></div>`}
   ${done ? `<div class="note" style="margin-top:20px">${ic('check', 20)}<span>${t('Feedback sent to the student and parent.', 'تم إرسال الملاحظات للطالب وولي الأمر.')}</span></div>` : `<form id="rvF" novalidate style="margin-top:22px"><div class="field"><span class="lbl">${t('Rating', 'التقييم')}</span><div class="chips">${[t('Excellent', 'ممتاز'), t('Very good', 'جيد جدًا'), t('Good', 'جيد'), t('Needs another try', 'يحتاج إعادة')].map((x, i) => `<label><input type="radio" name="rvr" value="${i}"><span>${x}</span></label>`).join('')}</div><span class="err" id="rvr-e" hidden></span><span class="hint">${ph(t('Rating scale [[To confirm]]', 'مقياس التقييم [[بانتظار التأكيد]]'))}</span></div>
    <div class="field"><label for="rvt">${t('Feedback to student and parent', 'ملاحظات للطالب وولي الأمر')}</label><textarea class="input" id="rvt" placeholder="${t('What went well, and what to practise next…', 'ما الذي أحسن فيه، وما الذي يتدرب عليه…')}"></textarea></div>
    <div class="btn-row"><button class="btn" type="submit">${t('Send feedback', 'إرسال الملاحظات')}</button><button class="btn ghost" type="button" data-act="t-redo">${t('Ask to resubmit', 'اطلب إعادة التسليم')}</button></div></form>`}</section>
   <section class="panel c4"><h2 style="font-size:17px;margin-bottom:12px">${t('Student', 'الطالب')}</h2><div class="tch"><span class="avatar" style="width:52px;height:52px;font-size:20px">${tn([s.en, s.ar]).slice(0, 1)}</span><div><b>${tn([s.en, s.ar])}</b><div class="small muted">${t('Now', 'الآن')}: ${tn(s.cur)}</div></div></div><a class="btn ghost block" style="margin-top:16px" href="#t-student" data-stu="${s.id}">${t('Open profile', 'فتح الملف')}</a></section></div>`;
}
let PREP = { files: [{ n: 'adiyat-6-11.pdf', k: 'pdf' }, { n: 'qalqalah-chart.png', k: 'img', demo: 1 }], rev: { 27: 1, 28: 1 } };
function tPrep() {
  const u = UPC()[0], open = openWin(u.d), s = SB('y');
  return `<a class="btn text sm" href="#t-home">${ic('arrow', 18, 'flip back')} ${t('Home', 'الرئيسية')}</a>
  <div class="dash" style="margin-top:10px"><section class="panel c8"><span class="small muted">${fD(u.d, { weekday: 'long', day: 'numeric', month: 'long' })} · ${fT(u.d)}</span><h2 class="h3" style="font-size:26px;margin:6px 0 18px">${t('Prepare the halaqa', 'تجهيز الحلقة')}</h2>
   <h3 class="sub-h">${t('1 · Lesson plan', '1 · خطة الحصة')}</h3>
   <div class="row2"><div class="field"><label for="pS">${t('New memorization', 'الحفظ الجديد')}</label><select class="input" id="pS">${SUR.map(([a, e], i) => `<option ${i === 22 ? 'selected' : ''}>${t(e, a)}</option>`).join('')}</select></div><div class="row2"><div class="field"><label for="pA">${t('From ayah', 'من آية')}</label><input class="input num" id="pA" value="${n(6)}" inputmode="numeric"></div><div class="field"><label for="pB">${t('To ayah', 'إلى آية')}</label><input class="input num" id="pB" value="${n(11)}" inputmode="numeric"></div></div></div>
   <div class="field"><span class="lbl">${t('Revision', 'المراجعة')}</span><div class="chips">${[27, 28, 23, 25].map(i => `<label><input type="checkbox" ${PREP.rev[i] ? 'checked' : ''}><span>${t(SUR[i][1], SUR[i][0])}</span></label>`).join('')}</div></div>
   <div class="field"><label for="pF">${t('Focus for today', 'تركيز اليوم')}</label><input class="input" id="pF" value="${t('Qalqalah and madd in ayat 6–11', 'القلقلة والمد في الآيات 6–11')}"></div>
   <h3 class="sub-h">${t('2 · Materials for the board', '2 · مواد السبورة')}</h3>
   <div class="rows">${PREP.files.map((f, i) => `<div class="att" style="margin-top:8px"><div class="ft">${f.k === 'pdf' ? 'PDF' : ic('img', 18)}</div><div class="grow"><b style="font-size:14.5px">${esc(f.n)}</b><div class="xs muted">${t('Available in the classroom Files tab', 'متاح في تبويب الملفات داخل الفصل')}</div></div><button class="btn text sm" data-pf="${i}" aria-label="${t('Remove', 'حذف')}">${ic('x', 18)}</button></div>`).join('')}</div>
   <label class="drop" style="margin-top:10px"><input type="file" id="prepfile" multiple accept="image/*,.pdf" class="sr">${ic('upload', 24)}<b>${t('Add PDF or images to this lesson', 'أضف PDF أو صورًا لهذه الحصة')}</b><span class="xs muted">${ph(t('Images open on the whiteboard. Max [[size]].', 'الصور تُفتح على السبورة. حد أقصى [[الحجم]].'))}</span></label>
   <h3 class="sub-h">${t('3 · Class settings', '3 · إعدادات الفصل')}</h3>
   <div class="tg-list">${[[t('Student can draw on the board', 'الطالب يقدر يكتب على السبورة'), 0], [t('Allow chat', 'السماح بالدردشة'), 1], [t('Record this lesson', 'تسجيل الحصة'), 0, ph(t('[[Recording + consent policy]]', '[[سياسة التسجيل والموافقة]]'))]].map(([x, on, extra], i) => `<label class="tg"><input type="checkbox" ${on ? 'checked' : ''} ${i === 2 ? 'disabled' : ''}><span class="sw"></span><span>${x} ${extra || ''}</span></label>`).join('')}</div></section>
  <aside class="c4" style="display:grid;gap:18px;align-content:start">
   <section class="panel open-card"><div class="kpi"><span class="l">${t('Halaqa', 'الحلقة')}</span><b style="font-size:20px">${t(u.en, u.ar)}</b></div>
    <div class="checks" style="margin:14px 0">${[['video', t('Camera', 'الكاميرا')], ['mic', t('Microphone', 'الميكروفون')], ['wifi', t('Connection', 'الاتصال')]].map(([i, l]) => `<div class="chk" style="padding:10px 12px"><span class="ico">${ic(i, 18)}</span><div class="grow"><b style="font-size:14.5px">${l}</b></div>${st('ok', t('Ready', 'جاهز'))}</div>`).join('')}</div>
    <a class="btn gold block" href="#class" data-as="t" ${open ? '' : 'aria-disabled="true" data-act="t-early"'}>${ic('video', 20)} ${t('Open halaqa', 'افتح الحلقة')}</a>
    <p class="xs muted" style="margin:10px 0 0;text-align:center">${open ? t('Yusuf is waiting. He enters when you open.', 'يوسف منتظر، وهيدخل أول ما تفتحي.') : ph(t('Available 15 min before start [[Teacher window]]. Use “Lesson starts now” below to try it.', 'متاحة قبل البداية بـ 15 دقيقة [[نافذة المعلم]]. جرّب «الحصة تبدأ الآن» من الشريط.'))}</p></section>
   <section class="panel"><h2 style="font-size:17px;margin-bottom:12px">${tn([s.en, s.ar])}</h2><div class="summary">${[[t('Last lesson', 'آخر حصة'), t("Al-'Adiyat 1–5", 'العاديات 1–5')], [t('Homework', 'الواجب'), st('info', t('Submitted', 'تم التسليم'))], [t('Attendance', 'الحضور'), `${n(7)}/${n(8)}`]].map(([a, b]) => `<div class="r"><span>${a}</span><span>${b}</span></div>`).join('')}</div><div class="fb" style="margin-top:12px">${tn(s.note)}</div></section></aside></div>`;
}

/* ---------- CLASSROOM (Phase 6) ---------- */
const PALETTE = ['#1C2B24', '#245C45', '#8A5D17', '#B4432F', '#2D6A8A'];
let CLS = null;
const clsInit = as => { CLS = { as, start: Date.now(), tab: 'board', side: 'chat', mic: 1, cam: 1, hand: 0, pen: 0, tool: 'pen', color: PALETTE[1], size: 4, bg: 'lines', page: 0, pages: [[]], bgImg: [null], share: 'idle', files: PREP.files.map(f => ({ ...f })), chat: [{ me: 0, who: 't', x: t('Assalamu alaikum Yusuf! Ready?', 'السلام عليكم يا يوسف! جاهز؟') }], stuIn: 1, smute: 0, stars: 0, wrap: 0 }; };
function vtile(k, big) {
  const isT = k === 't', me = (CLS.as === 't') === isT, name = isT ? nm(TEACH.y) : t('Yusuf', 'يوسف');
  const camOn = me ? CLS.cam : 1, micOn = me ? CLS.mic : (isT ? 1 : !CLS.smute);
  if (!isT && !CLS.stuIn) return `<div class="vt wait-t"><div class="spin2"></div><span>${t('Waiting for Yusuf…', 'في انتظار يوسف…')}</span><small>${t('We notified the student and parent.', 'تم تنبيه الطالب وولي الأمر.')}</small></div>`;
  return `<div class="vt ${isT && CLS.as === 's' ? 'spk' : ''} ${big ? 'big' : ''}">${camOn ? `<div class="vimg ${isT ? 'tch-v' : 'stu-v'}"><i></i></div>` : `<div class="vimg off"><span class="avatar">${name.slice(0, 1)}</span></div>`}
   <span class="vn">${micOn ? '' : ic('micoff', 14)} ${name}${me ? ' · ' + t('You', 'أنت') : ''}</span>${!isT && CLS.hand ? `<span class="vhand">${ic('hand', 16)}</span>` : ''}</div>`;
}
function clsBoard() {
  const canDraw = CLS.as === 't' || CLS.pen;
  const tools = [['pen', 'pen', t('Pen', 'قلم')], ['hl', 'hl', t('Highlighter', 'تظليل')], ['line', 'line', t('Line', 'خط')], ['eraser', 'eraser', t('Eraser', 'ممحاة')]];
  return `<div class="wb">
   <div class="wb-bar" role="toolbar" aria-label="${t('Whiteboard tools', 'أدوات السبورة')}">${canDraw ? `${tools.map(([k, i, l]) => `<button class="tb" data-tool="${k}" aria-pressed="${CLS.tool === k}" title="${l}" aria-label="${l}">${ic(i, 18)}</button>`).join('')}<span class="sep"></span>
    ${PALETTE.map(c => `<button class="sw-c" data-color="${c}" aria-pressed="${CLS.color === c}" style="--c:${c}" aria-label="${c}"></button>`).join('')}<span class="sep"></span>
    ${[2, 4, 8].map(s => `<button class="tb sz" data-size="${s}" aria-pressed="${CLS.size === s}" aria-label="${t('Size', 'الحجم')} ${s}"><i style="width:${s + 3}px;height:${s + 3}px"></i></button>`).join('')}<span class="sep"></span>
    <button class="tb" data-act="wb-undo" title="${t('Undo', 'تراجع')}" aria-label="${t('Undo', 'تراجع')}">${ic('undo', 18)}</button>${CLS.as === 't' ? `<button class="tb" data-act="wb-clear" title="${t('Clear page', 'مسح الصفحة')}" aria-label="${t('Clear page', 'مسح الصفحة')}">${ic('trash', 18)}</button>` : ''}` :
    `<span class="pen-lock">${ic('lock', 16)} ${t('Only your teacher can write now', 'المعلمة بس اللي تقدر تكتب دلوقتي')}</span>`}
    <div class="grow"></div>
    ${CLS.as === 't' ? `<div class="seg mini" role="group" aria-label="${t('Background', 'الخلفية')}">${[['blank', t('Blank', 'فارغة')], ['lines', t('Lines', 'سطور')], ['grid', t('Grid', 'مربعات')]].map(([k, l]) => `<button data-bg="${k}" aria-selected="${CLS.bg === k}">${l}</button>`).join('')}</div>` : ''}
    <div class="pager"><button class="tb" data-pg="-1" aria-label="${t('Previous page', 'الصفحة السابقة')}">${ic('chev', 18, 'flip back')}</button><span class="num small">${n(CLS.page + 1)} / ${n(CLS.pages.length)}</span><button class="tb" data-pg="1" aria-label="${t('Next page', 'الصفحة التالية')}">${ic('chev', 18, 'flip')}</button>${CLS.as === 't' ? `<button class="tb" data-act="wb-add" title="${t('New page', 'صفحة جديدة')}" aria-label="${t('New page', 'صفحة جديدة')}">${ic('plus', 18)}</button>` : ''}</div></div>
   <div class="wb-stage bg-${CLS.bg}" id="wbS">${CLS.bgImg[CLS.page] ? CLS.bgImg[CLS.page].demo ? `<div class="wb-img demo-img" aria-label="${esc(CLS.bgImg[CLS.page].n)}">${demoChart()}</div>` : CLS.bgImg[CLS.page].pdf ? `<div class="wb-img pdf-page"><b>${esc(CLS.bgImg[CLS.page].n)}</b>${'<i></i>'.repeat(9)}<span class="xs muted">${t('PDF pages render here in the build', 'صفحات الـ PDF تظهر هنا في التنفيذ')}</span></div>` : `<img class="wb-img" alt="${esc(CLS.bgImg[CLS.page].n)}" src="${CLS.bgImg[CLS.page].src}">` : ''}<canvas id="wbC" class="${canDraw ? 'on' : ''} t-${CLS.tool}" aria-label="${t('Whiteboard', 'السبورة')}"></canvas>
    ${CLS.as === 't' ? `<div class="pen-chip">${ic('pen', 14)} ${CLS.pen ? t('Yusuf can write', 'يوسف يقدر يكتب') : t('Only you can write', 'أنتِ فقط تكتبين')}</div>` : CLS.pen ? `<div class="pen-chip on">${ic('pen', 14)} ${t('Your teacher let you write!', 'المعلمة سمحتلك تكتب!')}</div>` : ''}</div></div>`;
}
function demoChart() {
  const L1 = ['ق', 'ط', 'ب', 'ج', 'د'];
  return `<div class="dc"><b>${t('Qalqalah letters', 'حروف القلقلة')}</b><div>${L1.map(x => `<span>${x}</span>`).join('')}</div><small>${t('Sample image uploaded by the teacher', 'صورة افتراضية رفعتها المعلمة')}</small></div>`;
}
function clsFiles() {
  return `<div class="cls-pane"><header><h2>${t('Lesson files', 'ملفات الحصة')}</h2>${CLS.as === 't' ? `<label class="btn sm">${ic('upload', 16)} ${t('Upload', 'رفع ملف')}<input type="file" id="clsfile" multiple accept="image/*,.pdf" class="sr"></label>` : ''}</header>
  <div class="rows">${CLS.files.map((f, i) => `<div class="att" style="margin-top:8px"><div class="ft">${f.k === 'pdf' ? 'PDF' : ic('img', 18)}</div><div class="grow"><b style="font-size:14.5px">${esc(f.n)}</b><div class="xs muted">${f.k === 'pdf' ? t('Document', 'مستند') : t('Image', 'صورة')}${f.shared ? ' · ' + t('Shared with student', 'تمت مشاركته مع الطالب') : ''}</div></div>${CLS.as === 't' ? `<button class="btn ghost sm" data-fb="${i}">${t('Show on board', 'اعرض على السبورة')}</button><button class="btn text sm" data-fs="${i}">${f.shared ? ic('check', 16) : t('Send to student', 'ابعت للطالب')}</button>` : f.shared ? `<button class="btn ghost sm" data-act="open-pdf">${t('Open', 'فتح')}</button>` : ''}</div>`).join('')}</div>
  ${CLS.as === 's' && !CLS.files.some(f => f.shared) ? emptyBox('file', t('No files yet', 'لا توجد ملفات بعد'), t('Files your teacher shares appear here.', 'الملفات اللي المعلمة تشاركها هتظهر هنا.')) : ''}</div>`;
}
function clsShare() {
  const s = CLS.share;
  if (CLS.as === 's') return s === 'on' ? shareView(false) : `<div class="cls-pane center">${emptyBox('screen', t('Nothing shared', 'لا توجد مشاركة'), t('When your teacher shares her screen, you will see it here.', 'لما المعلمة تشارك شاشتها هتشوفها هنا.'))}</div>`;
  if (s === 'on') return shareView(true);
  if (s === 'pick') return `<div class="cls-pane center"><h2 class="h3" style="font-size:22px;margin-bottom:6px">${t('Choose what to share', 'اختاري ما تريدين مشاركته')}</h2><p class="small muted" style="margin:0 0 16px">${t('The browser shows this picker. Sample only.', 'المتصفح هو اللي بيعرض الاختيار ده. نموذج فقط.')}</p>
   <div class="pick">${[['screen', t('Entire screen', 'الشاشة كلها')], ['board', t('A window', 'نافذة')], ['globe', t('A browser tab', 'تبويب متصفح')]].map(([i, l]) => `<button class="pk" data-act="sh-go">${ic(i, 28)}<b>${l}</b></button>`).join('')}</div>
   <div class="btn-row" style="justify-content:center;margin-top:16px"><button class="btn text" data-act="sh-deny">${t('Simulate: permission denied', 'محاكاة: رفض الإذن')}</button><button class="btn ghost" data-act="sh-cancel">${t('Cancel', 'إلغاء')}</button></div></div>`;
  return `<div class="cls-pane center">${s === 'denied' ? `<div class="note err-n" role="alert" style="max-width:520px;margin-bottom:16px">${ic('alert', 20)}<span><b>${t('Screen sharing was blocked', 'تم منع مشاركة الشاشة')}</b><br>${t('Allow screen recording for your browser (on Mac: System Settings → Privacy & Security → Screen Recording), then try again.', 'اسمحي للمتصفح بتسجيل الشاشة (على الماك: إعدادات النظام ← الخصوصية والأمان ← تسجيل الشاشة) وحاولي مرة أخرى.')}</span></div>` : ''}
   ${emptyBox('screen', t('Share your screen', 'شاركي شاشتك'), t('Show a Mushaf app, a video or a document. The student sees it here and the board stays saved.', 'اعرضي تطبيق مصحف أو فيديو أو مستند. الطالب يشوفها هنا والسبورة تفضل محفوظة.'), `<button class="btn" data-act="sh-pick">${ic('screen', 18)} ${s === 'denied' ? t('Try again', 'حاولي مرة أخرى') : t('Start sharing', 'ابدئي المشاركة')}</button>`)}</div>`;
}
const shareView = mine => `<div class="share-v"><div class="share-bar">${ic('screen', 16)} ${mine ? t('You are sharing your screen', 'أنتِ تشاركين شاشتك') : t('Ustadha Maryam is sharing her screen', 'أ. مريم تشارك شاشتها')}${mine ? `<button class="btn sm danger" data-act="sh-stop">${t('Stop sharing', 'إيقاف المشاركة')}</button>` : ''}</div><div class="share-mock"><div class="sm-top"><i></i><i></i><i></i></div><div class="sm-body"><div class="sm-side"></div><div class="sm-main"><b>${t('Shared window (sample)', 'نافذة مشتركة (نموذج)')}</b>${'<i></i>'.repeat(6)}</div></div></div></div>`;
function clsSide() {
  const tabs = [['chat', 'msg', t('Chat', 'الدردشة')], ['people', 'users', t('Students', 'الطلاب')]].concat(CLS.as === 't' ? [['notes', 'task', t('Notes', 'ملاحظات')]] : []);
  const seg = `<div class="cls-tabs" role="tablist">${tabs.map(([k, i, l]) => `<button role="tab" data-side="${k}" aria-selected="${CLS.side === k}">${ic(i, 16)} ${l}</button>`).join('')}</div>`;
  let b = '';
  if (CLS.side === 'chat') b = `<div class="chat" id="chatL">${CLS.chat.map(m => `<div class="cmsg ${m.who === CLS.as ? 'me' : ''}"><small>${m.who === 't' ? nm(TEACH.y) : t('Yusuf', 'يوسف')}</small><span>${m.star ? ic('star', 16) + ' ' : ''}${esc(m.x)}</span></div>`).join('')}</div>
   <div class="quick">${(CLS.as === 't' ? [t('Well done!', 'أحسنت!'), t('Repeat once more', 'كرر مرة كمان'), t('Listen carefully', 'اسمع كويس')] : [t('Ready', 'جاهز'), t('Can you repeat?', 'ممكن تعيدي؟'), t('I can’t hear', 'مش سامع')]).map(x => `<button data-qm="${esc(x)}">${x}</button>`).join('')}</div>
   <form id="chatF" class="chat-in"><input class="input" id="chatT" placeholder="${t('Write a message…', 'اكتب رسالة…')}" autocomplete="off"><button class="iconbtn" type="submit" aria-label="${t('Send', 'إرسال')}">${ic('send', 18, 'flip')}</button></form>`;
  if (CLS.side === 'people') b = `<div class="rows">${[['t', nm(TEACH.y), t('Teacher · Host', 'المعلمة · المضيفة')], ['y', t('Yusuf', 'يوسف'), CLS.stuIn ? t('Student · joined', 'طالب · داخل الفصل') : t('Not joined yet', 'لم يدخل بعد')]].map(([k, x, s]) => `<div class="rowi"><span class="avatar">${x.slice(0, 1)}</span><div class="grow"><b>${x}</b><small>${s}</small></div>${k === 'y' && CLS.hand ? `<span class="st warn">${ic('hand', 14)} ${t('Hand up', 'رافع إيده')}</span>` : ''}</div>`).join('')}</div>
   ${CLS.as === 't' && CLS.stuIn ? `<div class="ctl-list"><label class="tg"><input type="checkbox" data-ctl="pen" ${CLS.pen ? 'checked' : ''}><span class="sw"></span><span>${t('Let Yusuf write on the board', 'اسمحي ليوسف يكتب على السبورة')}</span></label><label class="tg"><input type="checkbox" data-ctl="smute" ${CLS.smute ? 'checked' : ''}><span class="sw"></span><span>${t('Mute Yusuf', 'كتم صوت يوسف')}</span></label>
    <button class="btn ghost block" data-act="give-star">${ic('star', 18)} ${t('Give a star', 'إدّي نجمة')} ${CLS.stars ? `<span class="st warn">${n(CLS.stars)}</span>` : ''}</button>${CLS.hand ? `<button class="btn text block" data-act="lower-hand">${t('Lower hand', 'إنزال اليد')}</button>` : ''}</div>` : ''}`;
  if (CLS.side === 'notes') b = `<div class="field"><span class="lbl">${t('Covered today', 'تم اليوم')}</span><div class="chips sm">${[t("Al-'Adiyat 6–8", 'العاديات 6–8'), t("Al-'Adiyat 9–11", 'العاديات 9–11'), t('Al-Fil', 'الفيل'), t('Quraysh', 'قريش')].map((x, i) => `<label><input type="checkbox" ${i < 1 ? 'checked' : ''}><span>${x}</span></label>`).join('')}</div></div>
   <div class="field"><label for="cn">${t('Quick notes (draft for the summary)', 'ملاحظات سريعة (مسودة للملخص)')}</label><textarea class="input" id="cn" style="min-height:120px">${t('Good qalqalah on ayah 6. Repeat ayah 9.', 'قلقلة جيدة في آية 6. يعيد آية 9.')}</textarea></div>
   <div class="summary"><div class="r"><span>${t('Attendance', 'الحضور')}</span><span>${CLS.stuIn ? st('ok', t('Joined on time', 'دخل في الموعد')) : st('warn', t('Waiting', 'منتظر'))}</span></div></div>`;
  return `<aside class="cls-side">${seg}<div class="cls-sb">${b}</div></aside>`;
}
function classroom() {
  const isT = CLS.as === 't', stage = CLS.tab === 'board' ? clsBoard() : CLS.tab === 'files' ? clsFiles() : clsShare();
  const el = Math.max(0, Math.floor((Date.now() - CLS.start) / 1000));
  return `<div class="cls ${SIM.recon ? 'recon' : ''}">
  <header class="cls-top"><span class="live">${t('LIVE', 'مباشر')}</span><div class="grow" style="min-width:0"><b>${t("Al-'Adiyat 6–11 · new memorization", 'العاديات 6–11 · حفظ جديد')}</b><small>${nm(TEACH.y)} · ${t('Yusuf', 'يوسف')}</small></div>
   <span class="num tmr" id="clsT">${String(Math.floor(el / 60)).padStart(2, '0')}:${String(el % 60).padStart(2, '0')}</span><span class="small hide-m" style="opacity:.75">/ ${ph(t('[[30]] min', '[[30]] د'))}</span>
   <span class="net" title="${t('Connection', 'الاتصال')}">${ic('wifi', 18)}</span>
   <div class="lang" role="group" aria-label="Language"><button data-lang="en" aria-pressed="${L === 'en'}">EN</button><button data-lang="ar" aria-pressed="${L === 'ar'}">ع</button></div></header>
  ${SIM.recon ? `<div class="recon-bar" role="status"><span class="spin2 sm"></span> ${t('Reconnecting… your lesson is still running.', 'جارٍ إعادة الاتصال… الحصة لسه شغالة.')}</div>` : ''}
  <div class="cls-body"><section class="cls-stage">
   <div class="cls-tabs st-tabs" role="tablist">${[['board', 'board', t('Whiteboard', 'السبورة')], ['files', 'file', t('Files', 'الملفات')], ['share', 'screen', t('Screen share', 'مشاركة الشاشة')]].map(([k, i, l]) => `<button role="tab" data-tab="${k}" aria-selected="${CLS.tab === k}">${ic(i, 16)} ${l}${k === 'share' && CLS.share === 'on' ? ' <span class="dotr"></span>' : ''}</button>`).join('')}</div>
   <div class="stage-in">${stage}</div></section>
   <div class="cls-vids">${vtile('t')}${vtile('y')}</div>
   ${clsSide()}</div>
  <footer class="cls-ctl" role="toolbar" aria-label="${t('Call controls', 'أدوات المكالمة')}">
   <button class="cb ${CLS.mic ? '' : 'off'}" data-act="c-mic" aria-pressed="${!CLS.mic}">${ic(CLS.mic ? 'mic' : 'micoff', 22)}<span>${CLS.mic ? t('Mute', 'كتم') : t('Unmute', 'تشغيل')}</span></button>
   <button class="cb ${CLS.cam ? '' : 'off'}" data-act="c-cam" aria-pressed="${!CLS.cam}">${ic(CLS.cam ? 'video' : 'camoff', 22)}<span>${t('Camera', 'الكاميرا')}</span></button>
   ${isT ? `<button class="cb ${CLS.share === 'on' ? 'on' : ''}" data-act="c-share">${ic('screen', 22)}<span>${CLS.share === 'on' ? t('Stop share', 'إيقاف') : t('Share', 'مشاركة')}</span></button>` : `<button class="cb ${CLS.hand ? 'on' : ''}" data-act="c-hand" aria-pressed="${!!CLS.hand}">${ic('hand', 22)}<span>${CLS.hand ? t('Lower', 'إنزال') : t('Raise hand', 'ارفع إيدك')}</span></button>`}
   <button class="cb" data-act="c-react">${ic('star', 22)}<span>${t('React', 'تفاعل')}</span></button>
   <button class="cb side-t" data-act="c-side">${ic('msg', 22)}<span>${t('Chat', 'الدردشة')}</span></button>
   <span class="grow"></span>
   <button class="cb end" data-act="${isT ? 'c-end' : 'c-leave'}">${ic('end', 22)}<span>${isT ? t('End halaqa', 'إنهاء الحلقة') : t('Leave', 'خروج')}</span></button></footer></div>`;
}
let strokes = null, drawing = null;
function initBoard() {
  const cv = $('#wbC'); if (!cv) return;
  const box = cv.parentElement, r = box.getBoundingClientRect(), dpr = devicePixelRatio || 1;
  cv.width = r.width * dpr; cv.height = r.height * dpr; cv.style.width = r.width + 'px'; cv.style.height = r.height + 'px';
  const g = cv.getContext('2d'); g.scale(dpr, dpr);
  const W = r.width, H = r.height, page = CLS.pages[CLS.page];
  const paint = s => { g.save(); g.globalCompositeOperation = s.tool === 'eraser' ? 'destination-out' : 'source-over'; g.globalAlpha = s.tool === 'hl' ? .32 : 1; g.strokeStyle = s.color; g.lineWidth = s.tool === 'hl' ? s.size * 4 + 8 : s.tool === 'eraser' ? s.size * 5 + 10 : s.size; g.lineCap = g.lineJoin = 'round'; g.beginPath(); const p = s.pts; if (s.tool === 'line') { g.moveTo(p[0][0] * W, p[0][1] * H); g.lineTo(p[p.length - 1][0] * W, p[p.length - 1][1] * H); } else { g.moveTo(p[0][0] * W, p[0][1] * H); for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i]; g.quadraticCurveTo(a[0] * W, a[1] * H, (a[0] + b[0]) / 2 * W, (a[1] + b[1]) / 2 * H); } if (p.length === 1) g.lineTo(p[0][0] * W + .1, p[0][1] * H); } g.stroke(); g.restore(); };
  const redraw = () => { g.clearRect(0, 0, W, H); page.forEach(paint); if (drawing) paint(drawing); };
  redraw();
  if (!cv.classList.contains('on')) return;
  const pt = e => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height]; };
  cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); drawing = { tool: CLS.tool, color: CLS.color, size: CLS.size, pts: [pt(e)] }; redraw(); };
  cv.onpointermove = e => { if (!drawing) return; const p = pt(e); if (drawing.tool === 'line') drawing.pts[1] = p; else drawing.pts.push(p); redraw(); };
  cv.onpointerup = cv.onpointercancel = () => { if (!drawing) return; page.push(drawing); drawing = null; redraw(); };
}
if (!window.__nbResize) { window.__nbResize = 1; addEventListener('resize', () => { if (route === 'class') initBoard(); }); }
setInterval(() => { const el = $('#clsT'); if (el && CLS) { const s = Math.floor((Date.now() - CLS.start) / 1000); el.textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); } }, 1000);
function floatStar() { const s = document.createElement('div'); s.className = 'fstar'; s.innerHTML = ic('star', 44); document.body.appendChild(s); setTimeout(() => s.remove(), 1600); }

/* teacher modals */
let wrapKey = null;
function tModal() {
  if (modal === 'assign') return `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt"><div class="box"><header><h2 class="h3" id="mt" style="font-size:22px">${t('Assign homework', 'تكليف بواجب')}</h2><button class="iconbtn" data-act="close" aria-label="${t('Close', 'إغلاق')}">${ic('x')}</button></header>
   <form id="asF" novalidate><div class="field"><label for="asS">${t('Student', 'الطالب')}</label><select class="input" id="asS">${STU.map(s => `<option ${s.id === stuId ? 'selected' : ''}>${tn([s.en, s.ar])}</option>`).join('')}</select></div>
   <div class="field"><label for="asT">${t('Title', 'العنوان')}</label><input class="input" id="asT" placeholder="${t("e.g. Recite Al-'Adiyat 6–11 three times", 'مثال: تلاوة العاديات 6–11 ثلاث مرات')}"><span class="err" id="asT-e" hidden></span></div>
   <div class="field"><label for="asI">${t('Instructions', 'التعليمات')}</label><textarea class="input" id="asI" style="min-height:80px"></textarea></div>
   <div class="row2"><div class="field"><label for="asD">${t('Due', 'التسليم')}</label><select class="input" id="asD">${[1, 2, 3, 7].map(d => `<option>${fD(at(d, 20))}</option>`).join('')}</select></div><div class="field"><span class="lbl">${t('Student submits', 'الطالب يسلّم')}</span><div class="chips sm">${[t('Recording', 'تسجيل'), t('Photo/PDF', 'صورة/PDF'), t('Text', 'نص')].map((x, i) => `<label><input type="checkbox" ${i ? '' : 'checked'}><span>${x}</span></label>`).join('')}</div></div></div>
   <label class="drop" style="margin-bottom:14px"><input type="file" class="sr" multiple>${ic('upload', 22)}<b>${t('Attach a file (optional)', 'إرفاق ملف (اختياري)')}</b></label>
   <div class="btn-row" style="justify-content:flex-end"><button type="button" class="btn ghost" data-act="close">${t('Cancel', 'إلغاء')}</button><button class="btn" type="submit">${t('Assign', 'تكليف')}</button></div></form></div></div>`;
  if (modal === 'endq') return `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt"><div class="box" style="max-width:460px"><header><h2 class="h3" id="mt" style="font-size:22px">${t('End the halaqa for everyone?', 'إنهاء الحلقة للجميع؟')}</h2><button class="iconbtn" data-act="close" aria-label="${t('Close', 'إغلاق')}">${ic('x')}</button></header><p class="muted" style="margin-top:0">${t('The board and files are saved to the lesson. Next you will write a short summary for the parent.', 'السبورة والملفات بتتحفظ في الحصة. بعدها هتكتبي ملخص قصير لولي الأمر.')}</p><div class="btn-row" style="justify-content:flex-end"><button class="btn ghost" data-act="close">${t('Stay', 'البقاء')}</button><button class="btn danger" data-act="c-end-ok">${t('End halaqa', 'إنهاء الحلقة')}</button></div></div></div>`;
  if (modal === 'wrap') {
    const r = RECENT.find(x => x.key === wrapKey), s = r ? SB(r.s) : SB('y'), noshow = r && r.st === 'noshow';
    return `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt"><div class="box" style="max-width:640px"><header><div><span class="small muted">${t('Lesson summary', 'ملخص الحصة')} · ${tn([s.en, s.ar])}</span><h2 class="h3" id="mt" style="font-size:22px">${r ? t(r.en, r.ar) : t("Al-'Adiyat 6–11 · new memorization", 'العاديات 6–11 · حفظ جديد')}</h2></div><button class="iconbtn" data-act="close" aria-label="${t('Close', 'إغلاق')}">${ic('x')}</button></header>
    <form id="wrapF" novalidate><div class="field"><span class="lbl">${t('Attendance', 'الحضور')}</span><div class="chips">${[t('Attended', 'حضر'), t('Late', 'متأخر'), t('Absent', 'غائب')].map((x, i) => `<label><input type="radio" name="wa" value="${i}" ${(noshow ? i === 2 : i === 0) ? 'checked' : ''}><span>${x}</span></label>`).join('')}</div>${noshow ? `<span class="hint">${ph(t('Whether an absence uses a lesson credit [[No-show policy]]', 'هل الغياب يُخصم من الرصيد [[سياسة الغياب]]'))}</span>` : ''}</div>
    ${noshow ? '' : `<div class="field"><span class="lbl">${t('Memorization level today', 'مستوى الحفظ اليوم')}</span><div class="chips">${[t('Excellent', 'ممتاز'), t('Very good', 'جيد جدًا'), t('Good', 'جيد'), t('Needs revision', 'يحتاج مراجعة')].map((x, i) => `<label><input type="radio" name="wl" value="${i}"><span>${x}</span></label>`).join('')}</div><span class="err" id="wl-e" hidden></span></div>
    <div class="field"><label for="wf">${t('Feedback to the parent', 'ملاحظات لولي الأمر')}</label><textarea class="input" id="wf">${t('Good qalqalah on ayah 6. Repeat ayah 9.', 'قلقلة جيدة في آية 6. يعيد آية 9.')}</textarea><span class="hint">${t('Shown to the parent and student.', 'تظهر لولي الأمر والطالب.')}</span></div>
    <div class="field"><span class="lbl">${t('Homework', 'الواجب')}</span><div class="chips">${[t('No homework', 'بدون واجب'), t("Recite Al-'Adiyat 6–11", 'تلاوة العاديات 6–11'), t('Custom…', 'واجب مخصص…')].map((x, i) => `<label><input type="radio" name="wh" ${i === 1 ? 'checked' : ''}><span>${x}</span></label>`).join('')}</div></div>`}
    <div class="btn-row" style="justify-content:flex-end"><button type="button" class="btn ghost" data-act="close">${t('Later', 'لاحقًا')}</button><button class="btn" type="submit">${t('Send summary', 'إرسال الملخص')}</button></div></form></div></div>`;
  }
  return '';
}
document.addEventListener('click', e => {
  const el = e.target.closest('[data-tk],[data-tw],[data-rq],[data-rv],[data-rt],[data-stu],[data-pf],[data-as],[data-tool],[data-color],[data-size],[data-bg],[data-pg],[data-tab],[data-side],[data-fb],[data-fs],[data-qm],[data-act^="t-"],[data-act^="c-"],[data-act^="wb-"],[data-act^="sh-"],[data-act="give-star"],[data-act="lower-hand"],[data-act="enter"]');
  if (!el) return; const d = el.dataset, a = d.act;
  if (d.tw) { wrapKey = d.tw; modal = 'wrap'; return render(true); }
  if (d.rq) { const [k, v] = d.rq.split(':'); reqDone[k] = v; toast(v === 'ok' ? t('Approved. Parent notified.', 'تم الاعتماد وإبلاغ ولي الأمر.') : t('Declined. Parent notified.', 'تم الرفض وإبلاغ ولي الأمر.')); return render(true); }
  if (d.rv) { rvId = +d.rv; rvPlay = false; return; }
  if (d.rt) { rvTab = d.rt; return render(true); }
  if (d.stu) { stuId = d.stu; if (el.tagName !== 'A') location.hash = 't-student'; return; }
  if (d.pf) { PREP.files.splice(+d.pf, 1); return render(true); }
  if (d.as) { if (a === 't-early') { e.preventDefault(); toast(t('Opens 15 minutes before the lesson.', 'تُفتح قبل الحصة بـ 15 دقيقة.')); return; } clsInit(d.as); return; }
  if (!CLS && route === 'class') return;
  if (d.tool) { CLS.tool = d.tool; return render(true); }
  if (d.color) { CLS.color = d.color; if (CLS.tool === 'eraser') CLS.tool = 'pen'; return render(true); }
  if (d.size) { CLS.size = +d.size; return render(true); }
  if (d.bg) { CLS.bg = d.bg; return render(true); }
  if (d.pg) { CLS.page = Math.min(CLS.pages.length - 1, Math.max(0, CLS.page + +d.pg)); return render(true); }
  if (d.tab) { CLS.tab = d.tab; return render(true); }
  if (d.side) { CLS.side = d.side; return render(true); }
  if (d.fb) { const f = CLS.files[+d.fb]; CLS.bgImg[CLS.page] = f.k === 'pdf' ? { n: f.n, pdf: 1 } : f; CLS.tab = 'board'; return render(true); }
  if (d.fs) { CLS.files[+d.fs].shared = 1; toast(t('Sent to Yusuf', 'تم الإرسال ليوسف')); return render(true); }
  if (d.qm) { CLS.chat.push({ who: CLS.as, x: d.qm }); return render(true); }
  if (a === 'enter') { clsInit('s'); location.hash = 'class'; return; }
  if (a === 't-assign') { modal = 'assign'; return render(true); }
  if (a === 't-early') { e.preventDefault(); return; }
  if (a === 't-msg') toast(t('Opens messaging with the parent (Phase 7 scope)', 'يفتح المراسلة مع ولي الأمر (ضمن مرحلة لاحقة)'));
  if (a === 't-avail') toast(t('Opens the weekly availability editor', 'يفتح محرر المواعيد الأسبوعية'));
  if (a === 't-off') toast(t('Time-off request sent to admin (prototype)', 'تم إرسال طلب الإجازة للإدارة (نموذج)'));
  if (a === 't-play') { rvPlay = !rvPlay; return render(true); }
  if (a === 't-redo') { rvDone[rvId] = 1; toast(t('Student asked to resubmit', 'تم طلب إعادة التسليم')); return render(true); }
  if (a === 'wb-undo') { CLS.pages[CLS.page].pop(); return render(true); }
  if (a === 'wb-clear') { CLS.pages[CLS.page] = []; CLS.bgImg[CLS.page] = null; return render(true); }
  if (a === 'wb-add') { CLS.pages.push([]); CLS.bgImg.push(null); CLS.page = CLS.pages.length - 1; return render(true); }
  if (a === 'sh-pick' || a === 'c-share') { if (a === 'c-share' && CLS.share === 'on') { CLS.share = 'idle'; } else { CLS.tab = 'share'; CLS.share = 'pick'; } return render(true); }
  if (a === 'sh-go') { CLS.share = 'on'; return render(true); }
  if (a === 'sh-deny') { CLS.share = 'denied'; return render(true); }
  if (a === 'sh-cancel' || a === 'sh-stop') { CLS.share = 'idle'; return render(true); }
  if (a === 'c-mic') { CLS.mic = !CLS.mic; return render(true); }
  if (a === 'c-cam') { CLS.cam = !CLS.cam; return render(true); }
  if (a === 'c-hand') { CLS.hand = !CLS.hand; return render(true); }
  if (a === 'lower-hand') { CLS.hand = 0; return render(true); }
  if (a === 'c-react') { floatStar(); return; }
  if (a === 'give-star') { CLS.stars++; CLS.chat.push({ who: 't', x: t('You earned a star!', 'أخدت نجمة!'), star: 1 }); floatStar(); return render(true); }
  if (a === 'c-side') { document.querySelector('.cls')?.classList.toggle('side-open'); return; }
  if (a === 'c-end') { modal = 'endq'; return render(true); }
  if (a === 'c-end-ok') { wrapKey = null; modal = 'wrap'; return render(true); }
  if (a === 'c-leave') { toast(t('You left the lesson. The summary appears after your teacher sends it.', 'خرجت من الحصة. الملخص هيظهر بعد ما المعلمة تبعته.')); location.hash = 's-home'; }
});
document.addEventListener('change', e => {
  const c = e.target.dataset?.ctl; if (c && CLS) { CLS[c] = e.target.checked ? 1 : 0; if (c === 'pen') toast(CLS.pen ? t('Yusuf can now write on the board', 'يوسف يقدر يكتب على السبورة دلوقتي') : t('Pen returned to you', 'القلم رجعلك')); return render(true); }
  if (e.target.id === 'prepfile' || e.target.id === 'clsfile') {
    const list = e.target.id === 'prepfile' ? PREP.files : CLS.files;
    [...e.target.files].forEach(f => { const it = { n: f.name, k: /pdf$/i.test(f.name) ? 'pdf' : 'img' }; list.push(it); if (it.k === 'img' && f.size < 6e6) { const fr = new FileReader(); fr.onload = () => { it.src = fr.result; }; fr.readAsDataURL(f); } });
    toast(t('File added to the lesson', 'تمت إضافة الملف للحصة')); render(true);
  }
});
document.addEventListener('submit', e => {
  const id = e.target.id;
  if (id === 'chatF') { e.preventDefault(); const v = $('#chatT').value.trim(); if (!v) return; CLS.chat.push({ who: CLS.as, x: v }); render(true); $('#chatT')?.focus(); }
  if (id === 'tNoteF') { e.preventDefault(); const v = $('#tnote').value.trim(); if (!v) return; (tNotes[stuId] = tNotes[stuId] || []).unshift(v); toast(t('Note saved', 'تم حفظ الملاحظة')); render(true); }
  if (id === 'rvF') { e.preventDefault(); if (!$('input[name=rvr]:checked')) { const er = $('#rvr-e'); er.hidden = false; er.innerHTML = ic('alert', 16) + t('Choose a rating.', 'اختاري التقييم.'); return; } rvDone[rvId] = 1; toast(t('Feedback sent', 'تم إرسال الملاحظات')); render(true); }
  if (id === 'asF') { e.preventDefault(); if (!$('#asT').value.trim()) { const er = $('#asT-e'); er.hidden = false; er.innerHTML = ic('alert', 16) + t('Add a title.', 'اكتبي عنوانًا.'); return; } modal = ''; toast(t('Homework assigned. Student and parent notified.', 'تم التكليف وإبلاغ الطالب وولي الأمر.')); render(true); }
  if (id === 'wrapF') { e.preventDefault(); if ($('#wl-e') && !$('input[name=wl]:checked')) { const er = $('#wl-e'); er.hidden = false; er.innerHTML = ic('alert', 16) + t('Choose a level.', 'اختاري المستوى.'); return; } if (wrapKey) wrapDone[wrapKey] = 1; modal = ''; toast(t('Summary sent to the parent', 'تم إرسال الملخص لولي الأمر')); if (route === 'class') { CLS = null; location.hash = 't-home'; } else render(true); }
});

/* ---------- render ---------- */
const PAGES = { 's-home': sHome, 's-lessons': sLessons, 's-lesson': sLesson, 's-homework': sHomework, 's-hw': sHw, 's-progress': sProgress, 's-profile': sProfile, 's-notifs': () => `<div class="panel">${notifList('s')}</div>`, join: joinPage, wait: waitPage, 'p-home': pHome, 'p-progress': pProgress, 'p-schedule': pSchedule, 'p-billing': pBilling, 'p-checkout': pCheckout, 'p-settings': pSettings, 'p-notifs': () => `<div class="panel">${notifList('p')}</div>`, 't-home': tHome, 't-schedule': tSchedule, 't-students': tStudents, 't-student': tStudent, 't-homework': tHomework, 't-review': tReview, 't-prep': tPrep, 't-profile': tProfile, 't-notifs': () => `<div class="panel">${notifList('t')}</div>`, class: () => '' };
function proto() {
  const r = route === 'class' ? 'c' : role(), sb = (k, l) => `<button data-sim="${k}" aria-pressed="${SIM[k]}">${SIM[k] ? '✓ ' : ''}${l}</button>`;
  const roles = `<span class="proto-seg">${[['s-home', 's', t('Student', 'طالب')], ['p-home', 'p', t('Parent', 'ولي أمر')], ['t-home', 't', t('Teacher', 'معلم')]].map(([h, k, l]) => `<button data-go="${h}" aria-pressed="${r === k}">${l}</button>`).join('')}</span>`;
  const sims = r === 'c' ? `<button data-act="cls-as">${ic('swap', 14)} ${CLS && CLS.as === 't' ? t('See student view', 'شوف شاشة الطالب') : t('See teacher view', 'شوف شاشة المعلمة')}</button>${sb('recon', t('Reconnecting', 'انقطاع الاتصال'))}${sb('noStu', t('Student not joined', 'الطالب لم يدخل'))}<button data-act="cls-exit">${t('Exit', 'خروج')}</button>`
    : r === 's' ? sb('now', t('Lesson starts now', 'الحصة تبدأ الآن')) + sb('camBlocked', t('Camera blocked', 'الكاميرا محظورة')) + sb('empty', t('Empty account', 'حساب جديد'))
    : r === 't' ? sb('now', t('Lesson starts now', 'الحصة تبدأ الآن')) + sb('empty', t('New teacher', 'معلم جديد')) + `<button data-act="cls-demo">${ic('video', 14)} ${t('Open classroom', 'افتح الفصل')}</button>`
    : sb('payFail', t('Card fails', 'فشل البطاقة')) + sb('empty', t('Empty account', 'حساب جديد'));
  return `<div class="proto" role="region" aria-label="Prototype controls"><b>${t('Prototype', 'نموذج')}</b>${route === 'class' ? '' : roles}${sims}</div>`;
}
function tProfile() {
  return `<div class="dash"><section class="panel c7"><div style="display:flex;gap:16px;align-items:center;margin-bottom:18px"><span class="avatar" style="width:72px;height:72px;font-size:28px">${t('M', 'م')}</span><div><h2 class="h3" style="font-size:24px">${nm(TEACH.y)}</h2><span class="muted">${t('Quran memorization · Tajweed', 'تحفيظ القرآن · التجويد')}</span></div></div>
   <div class="summary">${[[t('Status', 'الحالة'), st('ok', t('Approved', 'معتمدة'))], [t('Qualifications', 'المؤهلات'), ph(t('[[From application, verified by admin]]', '[[من طلب التقديم بعد تحقق الإدارة]]'))], [t('Students', 'الطلاب'), n(5)], [t('Lessons this month', 'حصص هذا الشهر'), n(38)], [t('Payout', 'المستحقات'), ph(t('[[Per lesson or salary: to confirm]]', '[[بالحصة أو راتب: بانتظار التأكيد]]'))], [t('Time zone', 'المنطقة الزمنية'), `<span class="num">${esc(TZ)}</span>`]].map(([k, v]) => `<div class="r"><span>${k}</span><span>${v}</span></div>`).join('')}</div></section>
   <section class="panel c5"><h2 style="font-size:17px;margin-bottom:12px">${t('Public profile', 'الملف العام')}</h2><p class="small muted" style="margin-top:0">${ph(t('Bio shown to parents [[Written after approval]]', 'نبذة تظهر لأولياء الأمور [[تُكتب بعد الاعتماد]]'))}</p><button class="btn ghost block" data-act="t-avail">${t('Edit profile', 'تعديل الملف')}</button><a class="btn ghost block" href="#t-home" data-act="logout" style="margin-top:10px">${ic('logout', 18)} ${t('Log out', 'تسجيل الخروج')}</a></section></div>`;
}
function render(keep) {
  document.documentElement.lang = L; document.documentElement.dir = L === 'ar' ? 'rtl' : 'ltr';
  document.title = `${t(...TITLES[route])} · NAPTA`;
  const y = scrollY;
  if (route === 'class' && CLS) CLS.stuIn = SIM.noStu ? 0 : 1;
  document.body.classList.toggle('in-class', route === 'class');
  $('#app').innerHTML = (route === 'class' ? classroom() : shell(PAGES[route]())) + (modal.startsWith('req') ? reqModal() : modal.startsWith('inv') ? invModal() : modal ? tModal() : '') + proto();
  if (route === 'class') initBoard();
  if (keep) scrollTo(0, y); else scrollTo(0, 0);
  const fi = $('#hwfile'); if (fi) fi.onchange = () => { hwFiles = [...fi.files].map(f => f.name); hwErr = false; render(true); };
  const pf = $('#proof'); if (pf) pf.onchange = () => { CO.files = [...pf.files].map(f => f.name); render(true); };
  if (modal) $('.modal .box button, .modal .box input')?.focus();
}
function go() {
  const h = (location.hash || '#s-home').slice(1); const prev = route;
  route = ROUTES.includes(h) ? h : 's-home'; modal = '';
  if (route === 'join' && prev !== 'join') runChecks();
  if (route === 'wait') { waitState = 0; setTimeout(() => { if (route === 'wait') { waitState = 1; render(true); } }, 3500); }
  if (route === 'p-checkout' && prev !== 'p-checkout') CO = { step: 0, pk: null, m: null, files: [], busy: false, res: null };
  if (route === 's-hw') { hwFiles = []; hwErr = false; }
  if (route === 'class' && !CLS) clsInit('t');
  render();
  $('main h1, main h2')?.setAttribute('tabindex', '-1'); $('main h1, main h2')?.focus({ preventScroll: true });
}
function toast(msg) { const el = document.createElement('div'); el.className = 'toast fade'; el.setAttribute('role', 'status'); el.textContent = msg; document.body.appendChild(el); setTimeout(() => el.remove(), 2800); }
document.addEventListener('click', e => {
  const el = e.target.closest('[data-lang],[data-act],[data-kid],[data-lt],[data-ht],[data-hw],[data-les],[data-req],[data-inv],[data-sim],[data-go]');
  if (!el) return;
  const d = el.dataset;
  if (d.lang) { L = d.lang; try { localStorage.setItem('napta-lang', L); } catch (x) {} return render(true); }
  if (d.go) { location.hash = d.go; return; }
  if (d.sim) { SIM[d.sim] = !SIM[d.sim]; if (d.sim === 'camBlocked' && route === 'join') runChecks(); return render(true); }
  if (d.kid) { kid = d.kid; return render(true); }
  if (d.lt) { lesTab = d.lt; return render(true); }
  if (d.ht) { hwTab = d.ht; return render(true); }
  if (d.hw) { hwId = +d.hw; if (route === 's-hw') render(); return; }
  if (d.les && el.tagName !== 'A') { lesIdx = +d.les; location.hash = 's-lesson'; return; }
  if (d.les) { lesIdx = +d.les; return; }
  if (d.req) { modal = `req:${d.req}:${d.key}`; return render(true); }
  if (d.inv) { modal = `inv:${d.inv}`; return render(true); }
  const a = d.act;
  if (a === 'early') { e.preventDefault(); toast(route === 'join' ? t('Finishing checks…', 'جارٍ إنهاء الفحص…') : t('The join button opens 10 minutes before the lesson.', 'يفتح زر الدخول قبل الحصة بـ 10 دقائق.')); }
  if (a === 'close') { modal = ''; render(true); }
  if (a === 'cls-as') { CLS.as = CLS.as === 't' ? 's' : 't'; CLS.side = 'chat'; render(true); }
  if (a === 'cls-exit') { location.hash = CLS && CLS.as === 's' ? 's-home' : 't-home'; }
  if (a === 'cls-demo') { clsInit('t'); location.hash = 'class'; }
  if (a === 'recheck') { SIM.camBlocked = false; runChecks(); render(true); }
  if (a === 'sound') toast(t('Playing test sound (prototype)', 'تشغيل صوت تجريبي (نموذج)'));
  if (a === 'open-pdf') toast(t('Opens the PDF viewer (prototype)', 'يفتح عارض PDF (نموذج)'));
  if (a === 'add-kid') toast(t('Opens the add-child steps from registration', 'يفتح خطوات إضافة طفل من التسجيل'));
  if (a === 'toast-pdf') toast(t('Invoice PDF is generated in the build', 'ملف الفاتورة يُنشأ في التنفيذ'));
  if (a === 'toast-edit') toast(t('Opens child profile editing', 'يفتح تعديل بيانات الطفل'));
  if (a === 'logout') { e.preventDefault(); toast(t('Prototype: returns to the website login', 'نموذج: يعود لصفحة الدخول بالموقع')); }
  if (a === 'copy-ref') { try { navigator.clipboard.writeText('NPT-1043'); } catch (x) {} toast(t('Reference copied', 'تم نسخ المرجع')); }
  if (a === 'co-back') { CO.step--; CO.res = null; render(true); }
  if (a === 'co-next') {
    if (CO.busy) return;
    if (CO.step === 0) { const v = $('input[name=pk]:checked')?.value; const er = $('#pk-e'); if (v == null) { er.hidden = false; er.innerHTML = ic('alert', 16) + t('Choose a package.', 'اختر باقة.'); return; } CO.pk = +v; CO.step = 1; return render(); }
    if (CO.step === 1) { const v = $('input[name=pm]:checked')?.value; const er = $('#pm-e'); if (v == null) { er.hidden = false; er.innerHTML = ic('alert', 16) + t('Choose a payment method.', 'اختر طريقة الدفع.'); return; } CO.m = +v; CO.step = 2; CO.res = null; return render(); }
    if (CO.step === 2) {
      if (CO.m < 2 && !CO.files.length) { const er = $('#proof-e'); er.hidden = false; er.innerHTML = ic('alert', 16) + t('Upload the transfer proof first.', 'ارفع إثبات التحويل أولًا.'); return; }
      CO.busy = true; render(true);
      setTimeout(() => { CO.busy = false; if (CO.m === 2 && SIM.payFail) { CO.res = 'fail'; } else { CO.step = 3; } render(true); }, 1200);
    }
  }
});
document.addEventListener('change', e => { if (e.target.id === 'sl') { L = e.target.value; try { localStorage.setItem('napta-lang', L); } catch (x) {} render(true); } });
document.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'hwF') { if (!$('#hwa').value.trim() && !hwFiles.length) { hwErr = true; return render(true); } hwSent[hwId] = true; toast(t('Homework submitted', 'تم تسليم الواجب')); render(true); }
  if (e.target.id === 'reqF') { const r = $('input[name=rr]:checked'); const er = $('#rr-e'); if (!r) { er.hidden = false; er.innerHTML = ic('alert', 16) + t('Choose a reason.', 'اختر السبب.'); return; } req[e.target.dataset.key] = e.target.dataset.type; modal = ''; toast(t('Request sent', 'تم إرسال الطلب')); render(true); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal) { modal = ''; render(true); } if (e.key === 'Enter' && e.target.matches('tr[data-les],tr[data-inv],tr[data-stu]')) e.target.click(); });
addEventListener('hashchange', go);
document.body.classList.add('app');
go();
}
