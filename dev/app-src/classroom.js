/* NAPTA platform — live classroom: Meet call + synced whiteboard, files, chat (Supabase Realtime) */
const PAL = ['#1C2B24', '#245C45', '#8A5D17', '#B4432F', '#2D6A8A'];
const C = { l: null, strokes: [], chat: [], files: [], tool: 'pen', color: PAL[1], size: 4, tab: 'board', ch: null, drawing: null, urls: {} };
VIEWS.class = { role: 'any', full: true, title: ['Classroom', 'الفصل'], async render() {
  const id = S.params.l; if (C.ch) { sb.removeChannel(C.ch); C.ch = null; }
  const l = await q(sb.from('lessons').select('*, child:children(name, parent_id), teacher:teachers(meet_link, profile:profiles(full_name))').eq('id', id).single());
  C.l = l; C.isT = l.teacher_id === S.me.id || S.me.role === 'admin';
  const [strokes, chat, files] = await Promise.all([q(sb.from('board_strokes').select('*').eq('lesson_id', id).order('id')), q(sb.from('chat_messages').select('*').eq('lesson_id', id).order('id').limit(200)), q(sb.from('lesson_files').select('*').eq('lesson_id', id).order('created_at'))]);
  C.strokes = strokes; C.chat = chat; C.files = files;
  V.role = l.teacher_id === S.me.id ? 'T' : l.child?.parent_id === S.me.id ? 'S' : 'A';
  if (V.lid !== id) { callStop(); V.joined = false; V.lid = id; }
  if (!V.joined && V.role !== 'A') return prejoinHTML();
  if (l.teacher_id === S.me.id && l.status === 'scheduled') sb.from('lessons').update({ status: 'live' }).eq('id', id).then(() => {});
  return classHTML();
}, after() { if (!V.joined && V.role !== 'A') return pjStart(); subscribe(); initBoard(); scrollChat(); callStart(); } };
const plan = () => C.l.plan || {};
const page = () => plan().page || 0;
function classHTML() {
  const l = C.l, p = plan(), canDraw = C.isT || p.pen, pages = Math.max(1, (p.pages || 1));
  const bgF = C.files.find(f => f.id === (p.bg || {})[page()]);
  const tools = [['pen', 'pen', t('Pen', 'قلم')], ['hl', 'hl', t('Highlighter', 'تظليل')], ['line', 'line', t('Line', 'خط')], ['eraser', 'eraser', t('Eraser', 'ممحاة')]];
  const meet = l.teacher?.meet_link;
  return `<div class="cls" id="cls"><header class="cls-top"><span class="live">${t('LIVE', 'مباشر')}</span><div class="grow" style="min-width:0"><b>${esc(l.topic || t('Lesson', 'الحصة'))}</b><small>${esc(l.teacher?.profile?.full_name || '')} · ${esc(l.child?.name || '')}</small></div>
   <div class="lang" role="group" aria-label="Language"><button data-lang="en" aria-pressed="${L === 'en'}">EN</button><button data-lang="ar" aria-pressed="${L === 'ar'}">ع</button></div></header>
  <div class="cls-body"><section class="cls-stage"><div class="cls-tabs st-tabs" role="tablist">${[['board', 'board', t('Whiteboard', 'السبورة')], ['files', 'file', t('Files', 'الملفات')]].map(([k, i, x]) => `<button role="tab" data-act="ctab" data-k="${k}" aria-selected="${C.tab === k}">${ic(i, 16)} ${x}</button>`).join('')}</div>
   <div class="stage-in">${C.tab === 'board' ? `<div class="wb"><div class="wb-bar" role="toolbar">${canDraw ? `${tools.map(([k, i, x]) => `<button class="tb" data-act="tool" data-k="${k}" aria-pressed="${C.tool === k}" title="${x}" aria-label="${x}">${ic(i, 18)}</button>`).join('')}<span class="sep"></span>${PAL.map(c => `<button class="sw-c" data-act="color" data-k="${c}" aria-pressed="${C.color === c}" style="--c:${c}" aria-label="${c}"></button>`).join('')}<span class="sep"></span>${[2, 4, 8].map(s => `<button class="tb sz" data-act="size" data-k="${s}" aria-pressed="${C.size === s}" aria-label="${s}"><i style="width:${s + 3}px;height:${s + 3}px"></i></button>`).join('')}<span class="sep"></span><button class="tb" data-act="undo" aria-label="${t('Undo', 'تراجع')}" title="${t('Undo', 'تراجع')}">${ic('undo', 18)}</button>${C.isT ? `<button class="tb" data-act="wclear" aria-label="${t('Clear page', 'مسح الصفحة')}" title="${t('Clear page', 'مسح الصفحة')}">${ic('trash', 18)}</button>` : ''}` : `<span class="pen-lock">${ic('lock', 16)} ${t('Only the teacher can write now', 'المعلم بس اللي يقدر يكتب دلوقتي')}</span>`}
     <div class="grow"></div>${C.isT ? `<div class="seg mini">${[['lines', t('Lines', 'سطور')], ['grid', t('Grid', 'مربعات')], ['blank', t('Blank', 'فارغة')]].map(([k, x]) => `<button data-act="wbg" data-k="${k}" aria-selected="${(p.grid || 'lines') === k}">${x}</button>`).join('')}</div>` : ''}
     <div class="pager">${C.isT ? `<button class="tb" data-act="pg" data-k="-1" aria-label="${t('Previous page', 'السابقة')}">${ic('chev', 18, 'flip back')}</button>` : ''}<span class="num small">${page() + 1} / ${pages}</span>${C.isT ? `<button class="tb" data-act="pg" data-k="1" aria-label="${t('Next page', 'التالية')}">${ic('chev', 18, 'flip')}</button>` : ''}</div></div>
    <div class="wb-stage bg-${p.grid || 'lines'}"><div class="ccbar" id="ccBar" hidden></div>${bgF ? (bgF.kind === 'img' && C.urls[bgF.id] ? `<img class="wb-img" alt="${esc(bgF.name)}" src="${C.urls[bgF.id]}">` : `<div class="wb-img pdf-page"><b>${esc(bgF.name)}</b><span class="xs muted">${t('Open the PDF from the Files tab.', 'افتح الـ PDF من تبويب الملفات.')}</span></div>`) : ''}<canvas id="wbC" class="${canDraw ? 'on' : ''}"></canvas>
     ${C.isT ? `<div class="pen-chip">${ic('pen', 14)} ${p.pen ? t('Student can write', 'الطالب يقدر يكتب') : t('Only you can write', 'أنت فقط تكتب')}</div>` : p.pen ? `<div class="pen-chip on">${ic('pen', 14)} ${t('Your teacher let you write!', 'المعلم سمحلك تكتب!')}</div>` : ''}</div></div>`
    : `<div class="cls-pane"><header><h2>${t('Lesson files', 'ملفات الحصة')}</h2>${C.isT ? `<label class="btn sm">${ic('upload', 16)} ${t('Upload', 'رفع')}<input type="file" id="cfu" multiple accept="image/*,.pdf" class="sr"></label>` : ''}</header>
      ${C.files.filter(f => C.isT || f.shared).map(f => `<div class="att" style="margin-top:8px"><div class="ft">${f.kind === 'img' ? ic('img', 18) : 'PDF'}</div><div class="grow"><b style="font-size:14.5px">${esc(f.name)}</b>${f.shared ? `<div class="xs muted">${t('Shared with student', 'متاح للطالب')}</div>` : ''}</div><button class="btn ghost sm" data-act="fopen" data-id="${f.id}">${t('Open', 'فتح')}</button>${C.isT ? `<button class="btn ghost sm" data-act="fboard" data-id="${f.id}">${t('On board', 'على السبورة')}</button>${f.shared ? '' : `<button class="btn text sm" data-act="fshare" data-id="${f.id}">${t('Share', 'مشاركة')}</button>`}` : ''}</div>`).join('') || emptyBox('file', t('No files', 'لا توجد ملفات'), '')}</div>`}</div></section>
   ${vidsHTML()}
   <aside class="cls-side"><div class="cls-tabs"><span style="padding:8px;font-weight:600">${ic('msg', 16)} ${t('Chat', 'الدردشة')}</span></div><div class="cls-sb">
    ${C.isT ? `<div class="ctl-list"><label class="tg"><input type="checkbox" data-act="pen" ${p.pen ? 'checked' : ''}><span class="sw"></span><span>${t('Let the student write on the board', 'اسمح للطالب يكتب على السبورة')}</span></label></div>` : ''}
    ${ccPanel()}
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
async function loadBgUrls() { for (const f of C.files) if (f.kind === 'img' && !C.urls[f.id]) C.urls[f.id] = await signed('lesson-files', f.path); }
function rerender() { const y = $('#chatT')?.value, old = $('.cls-vids'), cc = $('#ccBar')?.innerHTML; $('#app').innerHTML = classHTML(); if (old) $('.cls-vids').replaceWith(old); updTiles(); initBoard(); scrollChat(); if (y) $('#chatT').value = y; if (cc) { const b = $('#ccBar'); b.innerHTML = cc; b.hidden = false; } }
function subscribe() {
  const id = C.l.id, f = `lesson_id=eq.${id}`;
  loadBgUrls().then(() => { if ((plan().bg || {})[page()]) rerender(); });
  C.ch = sb.channel('lesson-' + id)
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'board_strokes', filter: f }, ({ new: s }) => { if (!C.strokes.some(x => x.id === s.id)) { C.strokes.push(s); drawAll(); } })
    .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'board_strokes' }, ({ old }) => { C.strokes = C.strokes.filter(x => x.id !== old.id); drawAll(); })
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'chat_messages', filter: f }, ({ new: m }) => { if (!C.chat.some(x => x.id === m.id)) { C.chat.push(m); const c = $('#chatL'); if (c) { c.insertAdjacentHTML('beforeend', chatRow(m)); scrollChat(); } } })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'lesson_files', filter: f }, async () => { C.files = await q(sb.from('lesson_files').select('*').eq('lesson_id', id).order('created_at')); await loadBgUrls(); rerender(); })
    .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'lessons', filter: `id=eq.${id}` }, ({ new: n2 }) => { const ended = ['done', 'absent'].includes(n2.status); C.l = { ...C.l, ...n2 }; ccSync(); if (ended && !C.isT) { toast(t('The lesson has ended. The summary appears in Lessons.', 'الحصة خلصت. الملخص هيظهر في صفحة الحصص.')); go('p-lessons'); } else rerender(); })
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
