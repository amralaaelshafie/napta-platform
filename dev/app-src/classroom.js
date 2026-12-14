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
