/* NAPTA platform — live classroom: Meet call + synced whiteboard, files, chat (Supabase Realtime) */
const PAL = ['#1C2B24', '#245C45', '#8A5D17', '#B4432F', '#2D6A8A'];
const C = { l: null, strokes: [], chat: [], files: [], tool: 'pen', color: PAL[1], size: 4, tab: 'board', ch: null, drawing: null, urls: {} };
VIEWS.class = { role: 'any', full: true, title: ['Classroom', 'الفصل'], async render() {
  const id = S.params.l; if (C.ch) { sb.removeChannel(C.ch); C.ch = null; }
  const l = await q(sb.from('lessons').select('*, child:children(name, parent_id), teacher:teachers(meet_link, profile:profiles(full_name))').eq('id', id).single());
  C.l = l; C.isT = l.teacher_id === S.me.id || S.me.role === 'admin';
  const [strokes, chat, files] = await Promise.all([q(sb.from('board_strokes').select('*').eq('lesson_id', id).order('id')), q(sb.from('chat_messages').select('*').eq('lesson_id', id).order('id').limit(200)), q(sb.from('lesson_files').select('*').eq('lesson_id', id).order('created_at'))]);
  C.strokes = strokes; C.chat = chat; C.files = files;
  if (C.isT && l.status === 'scheduled') sb.from('lessons').update({ status: 'live' }).eq('id', id).then(() => {});
  return classHTML();
}, after() { subscribe(); initBoard(); scrollChat(); } };
const plan = () => C.l.plan || {};
const page = () => plan().page || 0;
function classHTML() {
  const l = C.l, p = plan(), canDraw = C.isT || p.pen, pages = Math.max(1, (p.pages || 1));
  const bgF = C.files.find(f => f.id === (p.bg || {})[page()]);
  const tools = [['pen', 'pen', t('Pen', 'قلم')], ['hl', 'hl', t('Highlighter', 'تظليل')], ['line', 'line', t('Line', 'خط')], ['eraser', 'eraser', t('Eraser', 'ممحاة')]];
  const meet = l.teacher?.meet_link;
  return `<div class="cls" id="cls"><header class="cls-top"><span class="live">${t('LIVE', 'مباشر')}</span><div class="grow" style="min-width:0"><b>${esc(l.topic || t('Lesson', 'الحصة'))}</b><small>${esc(l.teacher?.profile?.full_name || '')} · ${esc(l.child?.name || '')}</small></div>
   ${meet ? `<button class="btn sm gold" data-act="meet">${ic('video', 16)} ${t('Open video call', 'افتح مكالمة الفيديو')}</button>` : `<span class="small" style="opacity:.8">${t('No call link yet', 'لا يوجد لينك مكالمة')}</span>`}
   <div class="lang" role="group" aria-label="Language"><button data-lang="en" aria-pressed="${L === 'en'}">EN</button><button data-lang="ar" aria-pressed="${L === 'ar'}">ع</button></div></header>
  <div class="cls-body nv"><section class="cls-stage"><div class="cls-tabs st-tabs" role="tablist">${[['board', 'board', t('Whiteboard', 'السبورة')], ['files', 'file', t('Files', 'الملفات')]].map(([k, i, x]) => `<button role="tab" data-act="ctab" data-k="${k}" aria-selected="${C.tab === k}">${ic(i, 16)} ${x}</button>`).join('')}</div>
   <div class="stage-in">${C.tab === 'board' ? `<div class="wb"><div class="wb-bar" role="toolbar">${canDraw ? `${tools.map(([k, i, x]) => `<button class="tb" data-act="tool" data-k="${k}" aria-pressed="${C.tool === k}" title="${x}" aria-label="${x}">${ic(i, 18)}</button>`).join('')}<span class="sep"></span>${PAL.map(c => `<button class="sw-c" data-act="color" data-k="${c}" aria-pressed="${C.color === c}" style="--c:${c}" aria-label="${c}"></button>`).join('')}<span class="sep"></span>${[2, 4, 8].map(s => `<button class="tb sz" data-act="size" data-k="${s}" aria-pressed="${C.size === s}" aria-label="${s}"><i style="width:${s + 3}px;height:${s + 3}px"></i></button>`).join('')}<span class="sep"></span><button class="tb" data-act="undo" aria-label="${t('Undo', 'تراجع')}" title="${t('Undo', 'تراجع')}">${ic('undo', 18)}</button>${C.isT ? `<button class="tb" data-act="wclear" aria-label="${t('Clear page', 'مسح الصفحة')}" title="${t('Clear page', 'مسح الصفحة')}">${ic('trash', 18)}</button>` : ''}` : `<span class="pen-lock">${ic('lock', 16)} ${t('Only the teacher can write now', 'المعلم بس اللي يقدر يكتب دلوقتي')}</span>`}
     <div class="grow"></div>${C.isT ? `<div class="seg mini">${[['lines', t('Lines', 'سطور')], ['grid', t('Grid', 'مربعات')], ['blank', t('Blank', 'فارغة')]].map(([k, x]) => `<button data-act="wbg" data-k="${k}" aria-selected="${(p.grid || 'lines') === k}">${x}</button>`).join('')}</div>` : ''}
     <div class="pager">${C.isT ? `<button class="tb" data-act="pg" data-k="-1" aria-label="${t('Previous page', 'السابقة')}">${ic('chev', 18, 'flip back')}</button>` : ''}<span class="num small">${page() + 1} / ${pages}</span>${C.isT ? `<button class="tb" data-act="pg" data-k="1" aria-label="${t('Next page', 'التالية')}">${ic('chev', 18, 'flip')}</button>` : ''}</div></div>
    <div class="wb-stage bg-${p.grid || 'lines'}">${bgF ? (bgF.kind === 'img' && C.urls[bgF.id] ? `<img class="wb-img" alt="${esc(bgF.name)}" src="${C.urls[bgF.id]}">` : `<div class="wb-img pdf-page"><b>${esc(bgF.name)}</b><span class="xs muted">${t('Open the PDF from the Files tab.', 'افتح الـ PDF من تبويب الملفات.')}</span></div>`) : ''}<canvas id="wbC" class="${canDraw ? 'on' : ''}"></canvas>
     ${C.isT ? `<div class="pen-chip">${ic('pen', 14)} ${p.pen ? t('Student can write', 'الطالب يقدر يكتب') : t('Only you can write', 'أنت فقط تكتب')}</div>` : p.pen ? `<div class="pen-chip on">${ic('pen', 14)} ${t('Your teacher let you write!', 'المعلم سمحلك تكتب!')}</div>` : ''}</div></div>`
    : `<div class="cls-pane"><header><h2>${t('Lesson files', 'ملفات الحصة')}</h2>${C.isT ? `<label class="btn sm">${ic('upload', 16)} ${t('Upload', 'رفع')}<input type="file" id="cfu" multiple accept="image/*,.pdf" class="sr"></label>` : ''}</header>
      ${C.files.filter(f => C.isT || f.shared).map(f => `<div class="att" style="margin-top:8px"><div class="ft">${f.kind === 'img' ? ic('img', 18) : 'PDF'}</div><div class="grow"><b style="font-size:14.5px">${esc(f.name)}</b>${f.shared ? `<div class="xs muted">${t('Shared with student', 'متاح للطالب')}</div>` : ''}</div><button class="btn ghost sm" data-act="fopen" data-id="${f.id}">${t('Open', 'فتح')}</button>${C.isT ? `<button class="btn ghost sm" data-act="fboard" data-id="${f.id}">${t('On board', 'على السبورة')}</button>${f.shared ? '' : `<button class="btn text sm" data-act="fshare" data-id="${f.id}">${t('Share', 'مشاركة')}</button>`}` : ''}</div>`).join('') || emptyBox('file', t('No files', 'لا توجد ملفات'), '')}</div>`}</div></section>
   <aside class="cls-side"><div class="cls-tabs"><span style="padding:8px;font-weight:600">${ic('msg', 16)} ${t('Chat', 'الدردشة')}</span></div><div class="cls-sb">
    ${C.isT ? `<div class="ctl-list"><label class="tg"><input type="checkbox" data-act="pen" ${p.pen ? 'checked' : ''}><span class="sw"></span><span>${t('Let the student write on the board', 'اسمح للطالب يكتب على السبورة')}</span></label></div>` : ''}
    <div class="chat" id="chatL">${C.chat.map(chatRow).join('')}</div>
    <div class="quick">${(C.isT ? [t('Well done!', 'أحسنت!'), t('Repeat once more', 'كرر مرة كمان'), t('Listen carefully', 'اسمع كويس')] : [t('Ready', 'جاهز'), t('Can you repeat?', 'ممكن تعيد؟'), t('I can’t hear', 'مش سامع')]).map(x => `<button data-act="qm" data-k="${esc(x)}">${x}</button>`).join('')}</div>
    <form id="chatF" class="chat-in"><input class="input" id="chatT" maxlength="1000" placeholder="${t('Write a message…', 'اكتب رسالة…')}" autocomplete="off"><button class="iconbtn" type="submit" aria-label="${t('Send', 'إرسال')}">${ic('send', 18, 'flip')}</button></form></div></aside></div>
  <footer class="cls-ctl">${meet ? `<button class="cb" data-act="meet">${ic('video', 22)}<span>${t('Video call', 'المكالمة')}</span></button>` : ''}<button class="cb side-t" data-act="cside">${ic('msg', 22)}<span>${t('Chat', 'الدردشة')}</span></button><span class="grow"></span>
   ${C.isT ? `<button class="cb end" data-act="cend">${ic('end', 22)}<span>${t('End halaqa', 'إنهاء الحلقة')}</span></button>` : `<a class="cb end" href="#/">${ic('end', 22)}<span>${t('Leave', 'خروج')}</span></a>`}</footer></div>`;
}
const chatRow = m => `<div class="cmsg ${m.author === S.me.id ? 'me' : ''}"><small>${m.author === C.l.teacher_id ? esc(C.l.teacher?.profile?.full_name || t('Teacher', 'المعلم')) : esc(C.l.child?.name || '')}</small><span>${esc(m.body)}</span></div>`;
const scrollChat = () => { const c = $('#chatL'); if (c) c.scrollTop = c.scrollHeight; };
async function loadBgUrls() { for (const f of C.files) if (f.kind === 'img' && !C.urls[f.id]) C.urls[f.id] = await signed('lesson-files', f.path); }
function rerender() { const y = $('#chatT')?.value; $('#app').innerHTML = classHTML(); initBoard(); scrollChat(); if (y) $('#chatT').value = y; }
function subscribe() {
  const id = C.l.id, f = `lesson_id=eq.${id}`;
  loadBgUrls().then(() => { if ((plan().bg || {})[page()]) rerender(); });
  C.ch = sb.channel('lesson-' + id)
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'board_strokes', filter: f }, ({ new: s }) => { if (!C.strokes.some(x => x.id === s.id)) { C.strokes.push(s); drawAll(); } })
    .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'board_strokes' }, ({ old }) => { C.strokes = C.strokes.filter(x => x.id !== old.id); drawAll(); })
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'chat_messages', filter: f }, ({ new: m }) => { if (!C.chat.some(x => x.id === m.id)) { C.chat.push(m); const c = $('#chatL'); if (c) { c.insertAdjacentHTML('beforeend', chatRow(m)); scrollChat(); } } })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'lesson_files', filter: f }, async () => { C.files = await q(sb.from('lesson_files').select('*').eq('lesson_id', id).order('created_at')); await loadBgUrls(); rerender(); })
    .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'lessons', filter: `id=eq.${id}` }, ({ new: n2 }) => { const ended = ['done', 'absent'].includes(n2.status); C.l = { ...C.l, ...n2 }; if (ended && !C.isT) { toast(t('The lesson has ended. The summary appears in Lessons.', 'الحصة خلصت. الملخص هيظهر في صفحة الحصص.')); go('p-lessons'); } else rerender(); })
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
  meet: () => { const w = Math.min(560, screen.availWidth / 2.5); window.open(C.l.teacher.meet_link, 'napta-meet', `width=${w},height=${Math.round(w * .75)},left=${screen.availWidth - w},top=60`); },
  ctab: d => { C.tab = d.k; rerender(); }, tool: d => { C.tool = d.k; rerender(); }, color: d => { C.color = d.k; if (C.tool === 'eraser') C.tool = 'pen'; rerender(); }, size: d => { C.size = +d.k; rerender(); },
  undo: async () => { const mine = C.strokes.filter(s => s.page === page() && s.author === S.me.id && s.id > 0).pop(); if (!mine) return; C.strokes = C.strokes.filter(s => s !== mine); drawAll(); await q(sb.from('board_strokes').delete().eq('id', mine.id)); },
  wclear: async () => { if (!confirm(t('Clear this page for everyone?', 'مسح الصفحة عند الجميع؟'))) return; const pg = page(); C.strokes = C.strokes.filter(s => s.page !== pg); drawAll(); await q(sb.from('board_strokes').delete().eq('lesson_id', C.l.id).eq('page', pg)); },
  wbg: d => setPlan({ grid: d.k }),
  pg: d => { const pages = plan().pages || 1, nx = page() + +d.k; if (nx < 0) return; setPlan({ page: nx, pages: Math.max(pages, nx + 1) }); },
  pen: (d, el) => setPlan({ pen: !plan().pen }),
  fopen: async d => { const f = C.files.find(x => x.id === d.id); window.open(await signed('lesson-files', f.path), '_blank', 'noopener'); },
  fboard: d => { C.tab = 'board'; setPlan({ bg: { ...(plan().bg || {}), [page()]: d.id } }); },
  fshare: async d => { await q(sb.from('lesson_files').update({ shared: true }).eq('id', d.id)); },
  qm: d => sendChat(d.k), cside: () => $('#cls')?.classList.toggle('side-open'),
  cend: () => ACTS['close-lesson']({ id: C.l.id })
});
async function sendChat(body) { if (!body) return; await q(sb.from('chat_messages').insert({ lesson_id: C.l.id, author: S.me.id, body })); }
FORMS.chatF = async () => { const v = val('chatT'); if (!v) return; $('#chatT').value = ''; await sendChat(v); $('#chatT')?.focus(); };
document.addEventListener('change', async e => { if (e.target.id !== 'cfu') return; for (const x of e.target.files) { const p = await upload('lesson-files', `${C.l.id}/${safeName(x)}`, x); await q(sb.from('lesson_files').insert({ lesson_id: C.l.id, path: p, name: x.name, kind: x.type.startsWith('image') ? 'img' : 'pdf' })); } });
addEventListener('hashchange', () => { if (S.route !== 'class' && C.ch) { sb.removeChannel(C.ch); C.ch = null; ctx = null; } });
