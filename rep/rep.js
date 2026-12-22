/* Rep — program latihan 4 minggu (isi program di program.js atau hasil impor). Modul roundapp, dimuat di dalam roundapp (iframe, alamat sama).
   Data di localStorage 'rep.v1':
   { v:1, log:{ 'YYYY-MM-DD': { s:'A'|'B'|'C'|'D', done:{ 'i-j':1 }, jog:bool } }, checkins:[{date,weight,waist}], ready:[bool,bool,bool], schedule:bool, program:{…program pribadi, opsional}, sampleStart }
   Jadwal harian bisa dimasukkan ke Tasks ('tasks.v1', list "Routine"); task latihan membuka Rep lewat field link. */
(function () {
'use strict';
const KEY = 'rep.v1', TASKS_KEY = 'tasks.v1';
const $ = s => document.querySelector(s);
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const pad = n => String(n).padStart(2, '0');
const dstr = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const pdate = s => new Date(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10));
const addDays = (s, n) => { const d = pdate(s); d.setDate(d.getDate() + n); return dstr(d); };
const today = () => dstr(new Date());
const short = s => { const d = pdate(s); return `${MONTHS[d.getMonth()].slice(0, 3)} ${d.getDate()}`; };
const esc = x => String(x == null ? '' : x).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const ART = window.REP_ART || {};

/* ---------- program: contoh atau milik sendiri ----------
   sets = jumlah set; work = perkiraan detik kerja per set (untuk timer); rest = detik istirahat. */
let P0; try { P0 = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { P0 = {}; }
const P = window.REP_PROGRAM.of(P0);
const START = P.start, END = P.end, START_WEIGHT = +P.startWeight || null, GOAL = P.goal, GOAL_MID = +P.goalMid || null;
const SESSIONS = P.sessions, DAYPLAN = P.dayplan, RESTDAY = P.restday, FOCUS = P.focus, READY = P.ready, SCHED = P.sched;
const weekOf = s => Math.min(4, Math.max(1, Math.floor((pdate(s) - pdate(START)) / 6048e5) + 1));
const setsFor = (ex, i, wk) => wk === 1 ? 2 : wk === 4 ? ex.sets + (i < 2 ? 1 : 0) : ex.sets;
const sessionOn = (d, day) => (d.log[day] && SESSIONS[d.log[day].s] && d.log[day].s) || DAYPLAN[pdate(day).getDay()];
const isSession = k => !!SESSIONS[k];
function totals(d, day) {
  const k = sessionOn(d, day); if (!isSession(k)) return { k, done: 0, total: 0 };
  const S = SESSIONS[k], wk = weekOf(day), L = d.log[day] || {}, done = L.done || {};
  let total = 0, n = 0;
  S.ex.forEach((ex, i) => { const s = setsFor(ex, i, wk); total += s; for (let j = 0; j < s; j++) if (done[i + '-' + j]) n++; });
  if (S.jog) { total++; if (L.jog) n++; }
  return { k, done: n, total };
}

/* ---------- roundapp ---------- */
const EMBED = (() => { try { return window.parent !== window && window.parent.location.origin === location.origin; } catch (e) { return false; } })();
if (EMBED) document.body.classList.add('embed');
function toRoundapp() { if (EMBED) { try { window.parent.postMessage({ type: 'roundapp:back' }, location.origin); } catch (e) { /* abaikan */ } } else location.href = '../'; }

/* ---------- data ---------- */
function load() {
  let d; try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { d = {}; }
  d.v = 1; d.log = d.log || {}; d.checkins = d.checkins || []; d.ready = d.ready || [false, false, false]; if (P.sample && !d.sampleStart) d.sampleStart = START;
  return d;
}
function write(fn) { const d = load(); const r = fn(d); try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { toast('Could not save. Is your phone storage full?'); return false; } return r === undefined ? true : r; }

/* ---------- gambar ---------- */
const ICO = {
  back: '<path d="M15 5l-7 7 7 7"/>', close: '<path d="M6 6l12 12"/><path d="M18 6L6 18"/>', check: '<path d="M5 12l4.5 4.5L19 7"/>',
  dumb: '<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>', cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  timer: '<circle cx="12" cy="13.5" r="7"/><path d="M12 10v3.5l2.5 1.5M10 3h4"/>', chart: '<path d="M4 19h16"/><path d="M5 15l4-4 4 3 6-7"/>',
  play: '<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>', pause: '<path d="M8 5v14M16 5v14" stroke-width="3"/>',
  prev: '<path d="M18 6l-8 6 8 6z" fill="currentColor" stroke="none"/><path d="M6 6v12" stroke-width="2.4"/>', next: '<path d="M6 6l8 6-8 6z" fill="currentColor" stroke="none"/><path d="M18 6v12" stroke-width="2.4"/>',
  arrow: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>', run: '<circle cx="14" cy="4.5" r="1.8"/><path d="M8 21l3-6 3 2v5M6 12l3-3 4 1 3 4h3"/>'
};
const ico = (k, s = 20, w = 1.8) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg>`;
function ring(frac, size, stroke, label, color) {
  const r = size / 2 - stroke, C = 2 * Math.PI * r, f = Math.max(0, Math.min(1, frac));
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc(label)}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="${stroke}"/><circle class="rg" cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color || '#F3EFE7'}" stroke-width="${stroke}" stroke-linecap="round" opacity="${f > 0 ? 1 : 0}" stroke-dasharray="${(f * C).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 ${size / 2} ${size / 2})"/></svg>`;
}
const backBtn = `<button class="circ" type="button" data-act="roundapp" aria-label="Back to roundapp">${ico('back', 18)}</button>`;
const head = (lbl, h1, left) => `<header class="hd"><div class="hd-l">${left || backBtn}<div class="title"><span class="lbl">${lbl}</span><h1>${h1}</h1></div></div></header>`;

/* ---------- tampilan ---------- */
function route() { const h = location.hash.slice(1), [path, q] = h.split('?'), p = {}; (q || '').split('&').forEach(x => { const [k, v] = x.split('='); if (k) p[k] = decodeURIComponent(v || ''); }); return { v: ['today', 'timer', 'plan', 'progress'].includes(path) ? path : 'today', p }; }

let viewDay = today();
function vToday(r) {
  const d = load(), day = viewDay, wk = weekOf(day), dn = DAYS[pdate(day).getDay()];
  // dari task di Tasks (?s=B): hari istirahat langsung pindah; hari latihan lain cukup ditawarkan
  let offer = null;
  if (r.p.s && isSession(r.p.s) && sessionOn(d, day) !== r.p.s) {
    if (!isSession(sessionOn(d, day))) { write(x => { x.log[day] = { s: r.p.s, done: {}, jog: false }; }); T = null; }
    else offer = r.p.s;
  }
  const fresh = load(), k = sessionOn(fresh, day), lbl = `${dn} · week ${wk} of 4${day > END ? ' · program done' : ''}`;
  if (!isSession(k)) {
    const R = RESTDAY[k];
    let o = head(lbl, R.title || esc(R.name));
    o += `<section class="hero">${ART.hero || ''}<div class="in"><div class="col"><span class="chip">${ico('cal', 14)}No weights today</span><span class="note" style="font-size:15px;line-height:1.45;max-width:30ch">${esc(R.text)}</span></div></div></section>`;
    o += `<div class="secth">Do a session today instead</div><section class="card tl">${Object.keys(SESSIONS).map(s => `<button type="button" class="srow" data-act="swap" data-v="${s}"><b>${SESSIONS[s].name}</b><small>${SESSIONS[s].ex.length} exercises · ${SESSIONS[s].mins} min</small>${ico('arrow', 16)}</button>`).join('')}</section>`;
    return o;
  }
  const S = SESSIONS[k], L = fresh.log[day] || {}, done = L.done || {}, t = totals(fresh, day), planned = DAYPLAN[pdate(day).getDay()];
  const when = esc((P.when || {})[pdate(day).getDay()] || (P.when || {}).d || 'Today');
  let o = head(lbl, S.name.replace(/ ([A-D])$/, ' <i>$1</i>'));
  if (offer) o += `<section class="card sched"><div><b>Do ${SESSIONS[offer].name} today instead?</b><small>Today's plan is ${S.name}${t.done ? ` (${t.done} sets ticked)` : ''}.</small></div><button type="button" class="mini" data-act="swap" data-v="${offer}">Switch</button></section>`;
  o += `<section class="hero">${ART.hero || ''}<div class="in"><div class="col" style="flex:1;min-width:0"><span class="note">${when} · ±${S.mins} min</span><span class="big" style="font-size:26px;line-height:1.12">${S.focus}</span>
    <a class="go-btn" href="#timer">${ico('play', 16)}${t.done >= t.total ? 'Done · open timer' : t.done ? 'Resume timer' : 'Start session'}</a></div>
    <div class="ring" style="width:100px;height:100px">${ring(t.total ? t.done / t.total : 0, 100, 9, `${t.done} of ${t.total} sets done`)}<span><b style="font-size:28px">${t.done}/${t.total}</b><small>sets</small></span></div></div></section>`;
  o += `<section class="card tl">`;
  S.ex.forEach((ex, i) => {
    const s = setsFor(ex, i, wk);
    let dots = ''; for (let j = 0; j < s; j++) { const on = !!done[i + '-' + j]; dots += `<button type="button" class="set${on ? ' on' : ''}" data-act="set" data-v="${i}-${j}" aria-pressed="${on}" aria-label="${esc(ex.n)}, set ${j + 1}${on ? ', done' : ''}"><span>${j + 1}</span></button>`; }
    o += `<div class="exrow"><div class="t"><b>${esc(ex.n)}</b><small>${s} × ${esc(ex.reps)} · rest ${ex.rest}s</small></div><div class="sets">${dots}</div></div>`;
  });
  if (S.jog) o += `<div class="exrow"><div class="t"><b>Easy jog</b><small>3–5 km · you can still talk</small></div><div class="sets"><button type="button" class="set wide${L.jog ? ' on' : ''}" data-act="jog" aria-pressed="${!!L.jog}" aria-label="Jog done">${L.jog ? ico('check', 16, 2.4) : ico('run', 16)}</button></div></div>`;
  o += `</section>`;
  o += `<p class="info">${esc(FOCUS[wk][0])}: ${esc(FOCUS[wk][1])} Stop every set with 1–3 reps left. Warm up 5 min first; cool down and stretch after.</p>`;
  if (k !== planned) o += `<button type="button" class="btn sec" data-act="unswap">Back to today's plan (${isSession(planned) ? SESSIONS[planned].name : RESTDAY[planned].name})</button>`;
  else o += `<button type="button" class="btn sec" data-act="swapsheet">Do another session today</button>`;
  return o;
}

/* ---------- timer: langkah kerja/istirahat, pakai jam (bukan hitungan) supaya tetap benar saat layar mati ---------- */
let T = null; // { day, k, steps, i, endAt, left, running, finished }
function buildSteps(day, k) {
  const S = SESSIONS[k], wk = weekOf(day), steps = [];
  S.ex.forEach((ex, i) => {
    const s = setsFor(ex, i, wk);
    for (let j = 0; j < s; j++) {
      steps.push({ kind: 'work', name: ex.n, secs: ex.work, set: j + 1, of: s, hint: ex.hint, key: i + '-' + j, reps: ex.reps });
      const last = i === S.ex.length - 1 && j === s - 1;
      if (!last) steps.push({ kind: 'rest', name: 'Rest', secs: ex.rest, hint: 'Breathe, sip water' });
    }
  });
  return steps;
}
function ensureTimer() {
  const d = load(), day = viewDay, k = sessionOn(d, day);
  if (!isSession(k)) return null;
  if (!T || T.day !== day || T.k !== k) {
    const steps = buildSteps(day, k), done = (d.log[day] || {}).done || {};
    let i = steps.findIndex(s => s.kind === 'work' && !done[s.key]); if (i < 0) i = 0;
    T = { day, k, steps, i, left: steps[i].secs, endAt: 0, running: false, finished: false };
  }
  return T;
}
let audio = null;
function beep(freq, dur, when) {
  try {
    if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator(), g = audio.createGain(), t0 = audio.currentTime + (when || 0);
    o.frequency.value = freq; o.type = 'sine'; g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.4, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(audio.destination); o.start(t0); o.stop(t0 + dur + 0.05);
  } catch (e) { /* tanpa suara */ }
}
function chime(rest) { if (rest) { beep(660, .18); beep(660, .18, .25); } else { beep(880, .15); beep(880, .15, .2); beep(1175, .35, .4); } try { navigator.vibrate && navigator.vibrate([120, 80, 120]); } catch (e) { /* abaikan */ } }
let lock = null;
async function wake(on) {
  try {
    if (on && 'wakeLock' in navigator && !lock) { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => { lock = null; }); }
    if (!on && lock) { await lock.release(); lock = null; }
  } catch (e) { /* tidak didukung */ }
}
function markSet(day, key, on) { write(d => { const L = d.log[day] = d.log[day] || {}; if (!L.s) L.s = sessionOn(d, day); L.done = L.done || {}; if (on) L.done[key] = 1; else delete L.done[key]; }); }
function goStep(i, auto) {
  if (!T) return;
  const cur = T.steps[T.i];
  if (cur && cur.kind === 'work' && i > T.i) markSet(T.day, cur.key, true);
  if (i < 0) i = 0;
  if (i >= T.steps.length) { T.running = false; T.finished = true; T.left = 0; wake(false); if (auto) { beep(880, .2); beep(1175, .2, .25); beep(1568, .5, .5); } paintTimer(); return; }
  T.i = i; T.left = T.steps[i].secs; T.finished = false;
  if (T.running) T.endAt = Date.now() + T.left * 1000;
  if (auto) chime(T.steps[i].kind === 'rest');
  paintTimer();
}
let tick = null;
function startTick() {
  clearInterval(tick);
  tick = setInterval(() => {
    if (!T || !T.running) return;
    let left = Math.ceil((T.endAt - Date.now()) / 1000);
    // layar sempat mati: lompati langkah yang sudah lewat
    while (left <= 0 && T.running) {
      const over = -left;
      goStep(T.i + 1, over < 2);
      if (!T.running) return;
      T.endAt -= over * 1000; left = Math.ceil((T.endAt - Date.now()) / 1000);
    }
    if (left !== T.left) { T.left = left; if (left <= 3 && left > 0) beep(T.steps[T.i].kind === 'rest' ? 520 : 440, .08); paintTimer(); }
  }, 250);
}
function vTimer() {
  if (T && !T.running && !T.finished) T = null; // ambil ulang set yang belum dicentang
  const t = ensureTimer();
  if (!t) return head('Rep', 'Session <i>timer</i>', `<a class="circ" href="#today" aria-label="Back to today">${ico('back', 18)}</a>`) + `<section class="card empty"><p>No weights planned today. Pick a session on Today to use the timer.</p><a class="btn pri" href="#today">Go to Today</a></section>`;
  return `<div id="tm"></div>`;
}
function paintTimer() {
  const el = $('#tm'); if (!el || !T) return;
  const st = T.steps[T.i], rest = st.kind === 'rest', S = SESSIONS[T.k];
  let nextWork = null; for (let k = T.i + 1; k < T.steps.length; k++) if (T.steps[k].kind === 'work') { nextWork = T.steps[k]; break; }
  let remaining = T.left; for (let k = T.i + 1; k < T.steps.length; k++) remaining += T.steps[k].secs;
  const mm = Math.floor(T.left / 60), ss = T.left % 60, col = T.finished ? '#3DDC97' : rest ? '#F2B35E' : '#3DDC97';
  const name = T.finished ? 'Session complete' : rest ? (nextWork ? 'Rest · next ' + nextWork.name : 'Rest') : st.name;
  const tot = totals(load(), T.day);
  el.innerHTML = head(`${esc(S.name)} · step ${T.i + 1} of ${T.steps.length}`, 'Session <i>timer</i>', `<a class="circ" href="#today" aria-label="Back to today's session">${ico('back', 18)}</a>`) +
    `<section class="card tmr"><div class="dial">${ring(T.finished ? 1 : st.secs ? T.left / st.secs : 0, 240, 12, `${T.left} seconds left in this step`, col)}<span><small style="color:${col}">${T.finished ? 'DONE' : rest ? 'REST' : 'WORK'}</small><b class="num">${T.finished ? '✓' : mm + ':' + pad(ss)}</b><small>${T.finished ? `${tot.done} of ${tot.total} sets` : rest ? '' : `Set ${st.set} of ${st.of} · ${esc(st.reps)}`}</small></span></div>
      <div class="tx"><b>${esc(name)}</b><small>${esc(T.finished ? 'Cool down 3–5 min and stretch' : st.hint)}</small></div></section>
    <div class="ctrl"><button type="button" class="circ big" data-act="t-prev" aria-label="Previous step">${ico('prev', 20)}</button>
      <button type="button" class="play" data-act="t-toggle" aria-label="${T.running ? 'Pause' : T.finished ? 'Start again' : 'Start'}">${ico(T.running ? 'pause' : 'play', 28)}</button>
      <button type="button" class="circ big" data-act="t-next" aria-label="${rest ? 'Skip rest' : 'Set done, next step'}">${ico('next', 20)}</button></div>
    <section class="card nextup"><div><span class="lbl">Next up</span><b>${esc(T.finished ? 'Stretch and cool down' : nextWork ? nextWork.name + ' · set ' + nextWork.set : 'Finish and cool down')}</b></div><span class="mut">±${Math.ceil(remaining / 60)} min left</span></section>
    <p class="info">Work time is an estimate: tap <b>next</b> when you finish the set early, and it is ticked off in Today. Sound plays while the screen is on; the screen stays awake while the timer runs.</p>`;
}

function weekRows(wk) {
  const t = today(), mon = addDays(START, (wk - 1) * 7), d = load(); let o = '';
  for (let i = 0; i < 7; i++) {
    const ds = addDays(mon, i), k = sessionOn(d, ds), isT = ds === t, tt = totals(d, ds);
    const title = isSession(k) ? SESSIONS[k].name + (SESSIONS[k].jog ? ' + jog' : '') : RESTDAY[k].name;
    const det = isSession(k) ? `${SESSIONS[k].ex.length} exercises · ${SESSIONS[k].mins} min${tt.done ? ` · ${tt.done}/${tt.total} sets` : ''}` : RESTDAY[k].det || '';
    const dot = isSession(k) ? (tt.total && tt.done >= tt.total ? '#3DDC97' : 'rgba(61,220,151,.55)') : k === 'active' ? '#F2B35E' : 'rgba(243,239,231,.22)';
    o += `<button type="button" class="dayrow" data-act="day" data-v="${ds}"><span class="dn${isT ? ' t' : ''}">${DAYS[pdate(ds).getDay()].slice(0, 3).toUpperCase()}<small>${pdate(ds).getDate()}</small></span><i style="background:${dot}"></i><span class="tt"><b>${esc(title)}</b><small>${esc(det)}</small></span>${isT ? '<span class="today">Today</span>' : ''}</button>`;
  }
  return o;
}
function vPlan(r) {
  const wk = +(r.p.w || weekOf(today()));
  let o = head(`4-week ${P.sample ? 'sample ' : ''}program · ${short(START)} – ${short(END)}`, 'This <i>week</i>');
  o += `<div class="wkchips" role="group" aria-label="Choose week">${[1, 2, 3, 4].map(n => `<a href="#plan?w=${n}" aria-pressed="${n === wk}">Week ${n}</a>`).join('')}</div>`;
  o += `<section class="card focus"><span class="lbl" style="color:var(--rose)">${esc(FOCUS[wk][0])}</span><span>${esc(FOCUS[wk][1])}</span></section>`;
  o += `<section class="card tl">`;
  o += weekRows(wk);
  o += `</section>`;
  const tk = scheduleTasks().length;
  o += `<section class="card sched"><div><b>Daily schedule in Tasks</b><small>${tk ? `${tk} repeating tasks in the <b>Routine</b> list · workouts open Rep` : esc(P.schedText || 'Your program as repeating tasks')}</small></div>
    ${tk ? `<button type="button" class="pill" data-act="sched-off">Remove</button>` : `<button type="button" class="mini" data-act="sched-on">Add to Tasks</button>`}</section>`;
  return o;
}

function vProgress() {
  const d = load(), log = (START_WEIGHT ? [{ date: START, weight: START_WEIGHT, waist: null, start: true }] : []).concat(d.checkins.slice().sort((a, b) => a.date.localeCompare(b.date)));
  const first = log.length ? +log[0].weight : null, latest = log.length ? +log[log.length - 1].weight : null, lost = first ? Math.max(0, first - latest) : 0;
  const pct = first && GOAL_MID && first > GOAL_MID ? Math.min(100, Math.round(lost / (first - GOAL_MID) * 100)) : null, pace = P.pace ? ' · ' + esc(P.pace) : '';
  const mon = (() => { const t = today(), x = pdate(t); return addDays(t, -((x.getDay() + 6) % 7)); })();
  let wkDone = 0; for (let i = 0; i < 7; i++) { const tt = totals(d, addDays(mon, i)); if (tt.total && tt.done >= Math.ceil(tt.total * 0.8)) wkDone++; }
  let o = head('Check in every Monday', 'Your <i>progress</i>');
  o += `<section class="hero"><div class="in" style="flex-direction:column;align-items:stretch;gap:14px"><div style="display:flex;justify-content:space-between;align-items:flex-end;gap:10px"><div class="col" style="gap:4px"><span class="note">Latest weight</span><span class="big num">${latest ? latest.toFixed(1) + ' <i style="font-size:20px">kg</i>' : '—'}</span></div>${GOAL ? `<div class="col" style="gap:4px;text-align:right"><span class="note">Goal by ${short(END)}</span><span class="big" style="font-size:24px">${esc(GOAL)} kg</span></div>` : ''}</div>
    ${pct === null ? '' : `<div class="pbar"><i style="width:${pct}%"></i></div>`}<span class="note">${!latest ? 'Save your first check-in below' : (lost > 0 ? `−${lost.toFixed(1)} kg so far` : log.length > 1 ? `${log.length} check-ins so far` : 'Starting point') + pace}</span></div></section>`;
  o += `<section class="card form"><div class="lbl" style="padding:14px 0 4px">New check-in · waist at the navel</div>
    <label class="fr" for="c-w"><span>Weight</span><input id="c-w" type="text" inputmode="decimal" autocomplete="off" placeholder="70.0"><span class="unit">kg</span></label>
    <label class="fr" for="c-ws"><span>Waist</span><input id="c-ws" type="text" inputmode="decimal" autocomplete="off" placeholder="80"><span class="unit">cm</span></label></section>
    <p class="err" id="c-err" role="alert"></p><button type="button" class="btn pri" data-act="checkin">Save check-in</button>`;
  o += `${log.length ? `<div class="secth">History<small>${log.length}</small></div><section class="card tl">${log.slice().reverse().slice(0, 8).map(e => `<div class="hrow"><span><b>${short(e.date)}</b><small>${e.start ? 'Start' : 'Check-in'}</small></span><span class="num">${(+e.weight).toFixed(1)} kg<small>${e.waist ? ' · waist ' + e.waist + ' cm' : ''}</small></span>${e.start ? '' : `<button type="button" class="x" data-act="c-del" data-v="${esc(e.id)}" aria-label="Delete check-in ${short(e.date)}">${ico('close', 14)}</button>`}</div>`).join('')}</section>` : ''}`;
  o += `<section class="card ready"><span class="lbl">Ready for the gym when</span>${READY.map((l, i) => `<button type="button" data-act="ready" data-v="${i}" aria-pressed="${!!d.ready[i]}"><span class="bx">${ico('check', 14, 2.6)}</span><span>${esc(l)}${i === 2 ? `<small>${wkDone} of ${+P.perWeek || 4} sessions done this week</small>` : ''}</span></button>`).join('')}</section>`;
  if (P.info) o += `<p class="info">${esc(P.info)}</p>`;
  return o;
}

/* ---------- jadwal harian di Tasks ---------- */
function readTasks() { let d; try { d = JSON.parse(localStorage.getItem(TASKS_KEY)) || {}; } catch (e) { d = {}; } d.v = 1; d.tasks = d.tasks || []; d.lists = d.lists && d.lists.length ? d.lists : [{ id: 'inbox', name: 'Inbox', color: '#9DB9FF' }]; return d; }
const scheduleTasks = () => readTasks().tasks.filter(t => t.src === 'rep' && !t.done && !t.repeatOf);
function firstDate(item) {
  const now = new Date(), [h, m] = item.time.split(':').map(Number);
  for (let i = 0; i < 14; i++) {
    const ds = addDays(today(), i), x = pdate(ds), dow = x.getDay(); x.setHours(h, m, 0, 0);
    if (x <= now) continue;
    if (item.repeat === 'weekdays' && (dow === 0 || dow === 6)) continue;
    if (item.repeat === 'weekly' && dow !== item.dow) continue;
    return ds;
  }
  return today();
}
function addSchedule() {
  const d = readTasks(); let list = d.lists.find(l => l.id === 'routine');
  if (!list) d.lists.push(list = { id: 'routine', name: 'Routine', color: '#9EE0B0' });
  const created = Date.now();
  SCHED.forEach((it, n) => {
    if (d.tasks.some(t => t.src === 'rep' && !t.done && !t.repeatOf && t.title === it.title)) return;
    d.tasks.push({ id: uid(), title: it.title, note: it.note || '', listId: 'routine', priority: 0, date: firstDate(it), time: it.time, remind: null, repeat: it.repeat,
      subs: (it.subs || []).map(s => ({ id: uid(), title: s, done: false })), done: false, doneAt: null, created: created + n, src: 'rep',
      link: it.s ? { mod: 'rep', view: 'today?s=' + it.s, label: 'Open Rep' } : null });
  });
  try { localStorage.setItem(TASKS_KEY, JSON.stringify(d)); } catch (e) { toast('Could not save.'); return; }
  write(x => { x.schedule = true; }); render(); toast('Added to Tasks · Routine list.');
}
function removeSchedule() {
  const d = readTasks(); d.tasks = d.tasks.filter(t => !(t.src === 'rep' && !t.done && !t.repeatOf));
  try { localStorage.setItem(TASKS_KEY, JSON.stringify(d)); } catch (e) { toast('Could not save.'); return; }
  write(x => { x.schedule = false; }); closeSheet(); render(); toast('Schedule removed from Tasks.');
}

/* ---------- render ---------- */
/* layar lebar (Mac/iPad): isi dibagi dua kolom; HP tidak berubah */
const WIDE = window.matchMedia('(min-width:760px)');
function wide(right) {
  const m = $('#main'); m.classList.toggle('one', !right);
  if (!WIDE.matches || !right) return;
  const l = document.createElement('div'), r = document.createElement('div'); l.className = 'dc dl'; r.className = 'dc dr';
  [...m.children].forEach(e => { if (e.matches('svg,header,.hd,.title,.rapill,.back,.top')) return; (e.matches(right) ? r : l).append(e); });
  m.append(l, r);
}
WIDE.addEventListener('change', () => render());

function render() {
  const r = route();
  if (r.v !== 'timer') { if (T && T.running) { T.running = false; T.left = Math.max(1, Math.ceil((T.endAt - Date.now()) / 1000)); wake(false); } }
  if (r.v === 'today' && !r.p.d) viewDay = today();
  $('#main').innerHTML = ({ plan: ART.upcoming, timer: ART.done, progress: ART.done }[r.v] || '') + { today: vToday, timer: vTimer, plan: vPlan, progress: vProgress }[r.v](r);
  document.body.dataset.v = r.v;
  if (r.v === 'today' && WIDE.matches) $('#main').insertAdjacentHTML('beforeend', `<section class="card wrkday"><div class="secth">This week<small>Week ${weekOf(viewDay)} of 4</small></div>${weekRows(weekOf(viewDay))}</section>`);
  wide({ today: '.wrkday', plan: '.sched,.focus', progress: '.secth,.tl,.ready,.info' }[r.v]);
  if (r.v === 'timer') paintTimer();
  document.querySelectorAll('#nav a').forEach(a => a.dataset.v === r.v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
}
function openSheet(title, html) { const s = $('#sheet'); s.innerHTML = `<div class="sh"><h3 id="sheetTitle">${esc(title)}</h3><button type="button" class="pill" data-act="close">Close</button></div>` + html; s.classList.add('on'); $('#backdrop').classList.add('on'); s.scrollTop = 0; }
function closeSheet() { $('#sheet').classList.remove('on'); $('#backdrop').classList.remove('on'); }
function daySheet(ds) {
  const d = load(), k = sessionOn(d, ds), wk = weekOf(ds), x = pdate(ds);
  if (!isSession(k)) { openSheet(`${DAYS[x.getDay()]}, ${short(ds)}`, `<p class="mut" style="margin:0;line-height:1.5">${esc(RESTDAY[k].text)}</p>${ds === today() ? `<a class="btn pri" href="#today">Open Today</a>` : ''}`); return; }
  const S = SESSIONS[k];
  openSheet(`${S.name} · ${short(ds)}`, `<section class="card tl">${S.ex.map((ex, i) => `<div class="exrow"><div class="t"><b>${esc(ex.n)}</b><small>${setsFor(ex, i, wk)} × ${esc(ex.reps)} · rest ${ex.rest}s</small></div></div>`).join('')}${S.jog ? `<div class="exrow"><div class="t"><b>Easy jog</b><small>3–5 km</small></div></div>` : ''}</section>
    ${ds === today() ? `<a class="btn pri" href="#today">Open Today</a>` : `<p class="info">Week ${wk} · ${esc(FOCUS[wk][0].split('· ')[1])}</p>`}`);
}

/* ---------- interaksi ---------- */
let tt;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2400); }
const num = v => { const n = parseFloat(String(v || '').replace(',', '.')); return isNaN(n) ? 0 : n; };
document.addEventListener('click', e => {
  const a = e.target.closest('[data-act]'); if (!a) return;
  const act = a.dataset.act, v = a.dataset.v;
  switch (act) {
    case 'roundapp': toRoundapp(); break;
    case 'close': closeSheet(); break;
    case 'set': { const on = a.getAttribute('aria-pressed') !== 'true'; markSet(viewDay, v, on); render(); const t = totals(load(), viewDay); if (on && t.done === t.total) toast('Session done. Nice work.'); break; }
    case 'jog': write(d => { const L = d.log[viewDay] = d.log[viewDay] || {}; if (!L.s) L.s = sessionOn(d, viewDay); L.jog = !L.jog; }); render(); break;
    case 'swap': write(d => { d.log[viewDay] = { s: v, done: {}, jog: false }; }); closeSheet(); T = null; history.replaceState(null, '', '#today'); render(); toast(`${SESSIONS[v].name} today.`); break;
    case 'unswap': write(d => { if (d.log[viewDay]) { delete d.log[viewDay].s; d.log[viewDay].done = {}; d.log[viewDay].jog = false; } }); T = null; history.replaceState(null, '', '#today'); render(); break;
    case 'swapsheet': openSheet('Another session today', `<section class="card tl">${Object.keys(SESSIONS).filter(s => s !== sessionOn(load(), viewDay)).map(s => `<button type="button" class="srow" data-act="swap" data-v="${s}"><b>${SESSIONS[s].name}</b><small>${SESSIONS[s].ex.length} exercises · ${SESSIONS[s].mins} min</small>${ico('arrow', 16)}</button>`).join('')}</section><p class="info">Switching starts today's ticks fresh.</p>`); break;
    case 't-toggle': {
      if (!T) break;
      beep(1, .01); // membuka suara di iPhone (butuh ketukan)
      if (T.finished) { T = null; ensureTimer(); T.i = 0; T.left = T.steps[0].secs; }
      T.running = !T.running;
      if (T.running) { T.endAt = Date.now() + T.left * 1000; wake(true); startTick(); } else { T.left = Math.max(1, Math.ceil((T.endAt - Date.now()) / 1000)); wake(false); }
      paintTimer(); break;
    }
    case 't-next': if (T) { beep(1, .01); goStep(T.i + 1, false); } break;
    case 't-prev': if (T) { const pi = T.finished ? T.steps.length - 1 : Math.max(0, T.i - 1); if (T.steps[pi].kind === 'work') markSet(T.day, T.steps[pi].key, false); T.i = pi; T.left = T.steps[T.i].secs; if (T.running) T.endAt = Date.now() + T.left * 1000; T.finished = false; paintTimer(); } break;
    case 'day': daySheet(v); break;
    case 'sched-on': addSchedule(); break;
    case 'sched-off': openSheet('Remove the schedule?', `<p class="mut" style="margin:0;line-height:1.5">Deletes the ${scheduleTasks().length} repeating tasks Rep added to Tasks. Tasks you already ticked off stay in Completed.</p><button type="button" class="btn danger" data-act="sched-off-yes" style="background:var(--card);border:1px solid var(--line)">Remove from Tasks</button>`); break;
    case 'sched-off-yes': removeSchedule(); break;
    case 'checkin': {
      const w = num($('#c-w').value), ws = num($('#c-ws').value), err = $('#c-err');
      if (!(w >= 30 && w <= 200)) { err.textContent = 'Enter your weight in kg, e.g. 70.0'; return; }
      write(d => { d.checkins = d.checkins.filter(c => c.date !== today()); d.checkins.push({ id: uid(), date: today(), weight: Math.round(w * 10) / 10, waist: ws ? Math.round(ws * 2) / 2 : null }); });
      render(); toast('Check-in saved.'); break;
    }
    case 'c-del': write(d => { d.checkins = d.checkins.filter(c => c.id !== v); }); render(); break;
    case 'ready': write(d => { d.ready[+v] = !d.ready[+v]; }); render(); break;
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });
window.addEventListener('hashchange', () => { closeSheet(); render(); window.scrollTo(0, 0); });
window.addEventListener('storage', e => { if ((e.key === KEY || e.key === TASKS_KEY || e.key === null) && route().v !== 'timer' && !$('#sheet').classList.contains('on')) render(); });
document.addEventListener('visibilitychange', () => {
  if (document.hidden) return;
  if (T && T.running) { wake(true); return; } // tick akan mengejar langkah yang lewat
  if (!$('#sheet').classList.contains('on')) { if (route().v !== 'timer') viewDay = today(); render(); }
});
if (EMBED) {
  let sx = null, sy = 0;
  document.addEventListener('touchstart', e => { const t = e.touches[0]; sx = t.clientX < 24 && !$('#sheet').classList.contains('on') ? t.clientX : null; sy = t.clientY; }, { passive: true });
  document.addEventListener('touchend', e => { if (sx === null) return; const t = e.changedTouches[0]; if (t.clientX - sx > 70 && Math.abs(t.clientY - sy) < 60) toRoundapp(); sx = null; }, { passive: true });
}
render();
})();
