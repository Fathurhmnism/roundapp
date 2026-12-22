/* Tasks — pengganti TickTick. Modul roundapp, dimuat di dalam roundapp (iframe, alamat sama).
   Data di localStorage 'tasks.v1' (dipakai bersama roundapp):
   { v:1, reminders:false, lists:[{id,name,color}], tasks:[{id,title,note,listId,priority 0-3,date,time,remind,repeat,subs:[{id,title,done}],done,doneAt,created,repeatOf,src,link:{mod,view,label}}] }
   link (opsional) = tombol di baris task yang membuka modul lain di roundapp, mis. task latihan dari Rep.
   Pengingat dikirim ke app Reminders di iPhone lewat Shortcut "roundapp reminder" (gratis, tanpa server). */
(function () {
'use strict';
const KEY = 'tasks.v1';
const $ = s => document.querySelector(s);
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const pad = n => String(n).padStart(2, '0');
const dstr = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const pdate = s => new Date(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10));
const addDays = (s, n) => { const d = pdate(s); d.setDate(d.getDate() + n); return dstr(d); };
const today = () => dstr(new Date());
const esc = x => String(x == null ? '' : x).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const ART = window.TASKS_ART || {};
const PRIO = [[0, 'None'], [1, 'Low'], [2, 'Medium'], [3, 'High']];
const REPEAT = [['none', 'None'], ['daily', 'Daily'], ['weekdays', 'Weekdays'], ['weekly', 'Weekly'], ['monthly', 'Monthly']];
const REMIND = [[null, 'None'], [0, 'At time'], [10, '10 min before'], [30, '30 min before'], [60, '1 hour before'], [1440, '1 day before']];
const COLORS = ['#9DB9FF', '#E2C68E', '#FF8A7A', '#9EE0B0', '#D6A8FF', '#F3EFE7'];
const SHORTCUT = 'roundapp reminder';

/* ---------- roundapp ---------- */
const EMBED = (() => { try { return window.parent !== window && window.parent.location.origin === location.origin; } catch (e) { return false; } })();
if (EMBED) document.body.classList.add('embed');
function openLink(l) { if (EMBED) { try { window.parent.postMessage({ type: 'roundapp:open', mod: l.mod, view: l.view }, location.origin); } catch (e) { /* abaikan */ } } else location.href = '../#' + l.mod + '/' + l.view; }
function toRoundapp() { if (EMBED) { try { window.parent.postMessage({ type: 'roundapp:back' }, location.origin); } catch (e) { /* abaikan */ } } else location.href = '../'; }

/* ---------- data ---------- */
function load() {
  let d; try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { d = {}; }
  d.v = 1; d.tasks = d.tasks || []; d.lists = d.lists && d.lists.length ? d.lists : [{ id: 'inbox', name: 'Inbox', color: '#9DB9FF' }];
  return d;
}
function write(fn) { const d = load(); const r = fn(d); try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { toast('Could not save. Is your phone storage full?'); return false; } return r === undefined ? true : r; }
const listOf = (d, id) => d.lists.find(l => l.id === id) || d.lists[0];
function nextDate(date, rule) {
  if (rule === 'daily') return addDays(date, 1);
  if (rule === 'weekly') return addDays(date, 7);
  if (rule === 'weekdays') { let n = addDays(date, 1); while ([0, 6].includes(pdate(n).getDay())) n = addDays(n, 1); return n; }
  if (rule === 'monthly') { const d = pdate(date), day = d.getDate(), m = new Date(d.getFullYear(), d.getMonth() + 1, 1), last = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate(); m.setDate(Math.min(day, last)); return dstr(m); }
  return date;
}
const sortTasks = list => list.slice().sort((a, b) => (a.date || '9999').localeCompare(b.date || '9999') || (a.time || '99').localeCompare(b.time || '99') || (b.priority || 0) - (a.priority || 0) || a.created - b.created);
function dayLabel(s) {
  const t = today(); if (s === t) return 'Today'; if (s === addDays(t, 1)) return 'Tomorrow'; if (s === addDays(t, -1)) return 'Yesterday';
  const d = pdate(s); return `${DAYS[d.getDay()].slice(0, 3)}, ${MONTHS[d.getMonth()].slice(0, 3)} ${d.getDate()}`;
}
function alertAt(t) {
  if (t.remind == null || !t.date) return null;
  const [h, m] = (t.time || '09:00').split(':').map(Number), d = pdate(t.date); d.setHours(h, m, 0, 0);
  return new Date(d.getTime() - t.remind * 60000);
}

/* ---------- pengingat lewat Shortcut ---------- */
function sendReminder(t) {
  const at = alertAt(t); if (!at) return false;
  const d = load(); if (!d.reminders) return false;
  const payload = JSON.stringify({ title: t.title, alert: `${dstr(at)} ${pad(at.getHours())}:${pad(at.getMinutes())}`, notes: [listOf(d, t.listId).name, t.note].filter(Boolean).join(' · ') });
  const url = `shortcuts://run-shortcut?name=${encodeURIComponent(SHORTCUT)}&input=text&text=${encodeURIComponent(payload)}`;
  try { (window.top || window).location.href = url; } catch (e) { location.href = url; }
  return true;
}

/* ---------- gambar ---------- */
const ICO = {
  back: '<path d="M15 5l-7 7 7 7"/>', plus: '<path d="M12 5v14M5 12h14"/>', close: '<path d="M6 6l12 12"/><path d="M18 6L6 18"/>',
  check: '<path d="M5 12l4.5 4.5L19 7"/>', clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
  bell: '<path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  repeat: '<path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12"/><path d="M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/>',
  subs: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 5l1 1 2-2M4 11l1 1 2-2"/>', arrow: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>'
};
const ico = (k, s = 20, w = 1.8) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg>`;
function ring(frac, size, stroke, label) {
  const r = size / 2 - stroke, C = 2 * Math.PI * r, f = Math.max(0, Math.min(1, frac));
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc(label)}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="${stroke}"/>${f > 0 ? `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="#F3EFE7" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${(C * f).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 ${size / 2} ${size / 2})"/>` : ''}</svg>`;
}
function taskRow(t, d, opt) {
  opt = opt || {};
  const ns = (t.subs || []).length, nd = (t.subs || []).filter(s => s.done).length, late = !t.done && t.date && t.date < today();
  const meta = [];
  if (opt.date && t.date) meta.push(`<span class="${late ? 'late' : ''}">${esc(dayLabel(t.date))}</span>`);
  if (t.time) meta.push(`<span class="${late ? 'late' : ''}">${ico('clock', 12)}${esc(t.time)}</span>`);
  if (!opt.noList) { const l = listOf(d, t.listId); meta.push(`<span><i style="width:7px;height:7px;border-radius:4px;background:${l.color};display:inline-block"></i>${esc(l.name)}</span>`); }
  if (ns) meta.push(`<span>${ico('subs', 12)}${nd}/${ns}</span>`);
  if (t.repeat && t.repeat !== 'none') meta.push(`<span>${ico('repeat', 12)}</span>`);
  if (t.remind != null) meta.push(`<span>${ico('bell', 12)}</span>`);
  return `<div class="task${t.done ? ' done' : ''}"><button type="button" class="ck p${t.priority || 0}" role="checkbox" aria-checked="${!!t.done}" aria-label="${t.done ? 'Mark not done' : 'Complete'}: ${esc(t.title)}" data-act="toggle" data-v="${t.id}">${ico('check', 14, 2.4)}</button>
    <button type="button" class="b" data-act="open" data-v="${t.id}"><b>${esc(t.title)}</b>${meta.length ? `<span class="meta">${meta.join('')}</span>` : ''}</button>${t.link && !t.done ? `<button type="button" class="golink" data-act="link" data-v="${t.id}" aria-label="${esc(t.link.label || 'Open')}: ${esc(t.title)}">${esc(t.link.label || 'Open')}</button>` : t.priority ? `<span class="flag p${t.priority}" aria-label="${PRIO[t.priority][1]} priority">${'!'.repeat(t.priority)}</span>` : '<span></span>'}</div>`;
}
const section = (title, list, d, opt, cls) => list.length ? `<div class="secth${cls ? ' ' + cls : ''}">${esc(title)}<small>${list.length}</small></div><section class="card tl">${list.map(t => taskRow(t, d, opt)).join('')}</section>` : '';
const backBtn = `<button class="circ" type="button" data-act="roundapp" aria-label="Back to roundapp">${ico('back', 18)}</button>`;
const pill = `<button type="button" class="rapill" data-act="roundapp" aria-label="Back to roundapp">${ico('back', 16, 2)}<span>roundapp</span></button>`;

/* ---------- tampilan ---------- */
function route() { const h = location.hash.slice(1); const [path, q] = h.split('?'); const [v, id] = path.split('/'); const p = {}; (q || '').split('&').forEach(x => { const [k, val] = x.split('='); if (k) p[k] = decodeURIComponent(val || ''); }); return { v: ['today', 'upcoming', 'lists', 'list', 'done', 'new', 'edit', 'setup'].includes(v) ? v : 'today', id, p }; }

function vToday() {
  const d = load(), t = today(), open = d.tasks.filter(x => !x.done);
  const late = sortTasks(open.filter(x => x.date && x.date < t)), now = sortTasks(open.filter(x => x.date === t)), nodate = sortTasks(open.filter(x => !x.date));
  const doneToday = d.tasks.filter(x => x.done && x.doneAt && dstr(new Date(x.doneAt)) === t).length, todo = late.length + now.length;
  const h = new Date().getHours(), greet = h < 11 ? 'Good morning' : h < 15 ? 'Good afternoon' : h < 19 ? 'Good evening' : 'Good night';
  let o = `<header class="hd"><div class="hd-l">${backBtn}<div class="hi"><small>${greet}</small><b>Tasks</b></div></div><a class="circ" href="#upcoming" aria-label="Upcoming">${ico('arrow', 18)}</a></header>`;
  const frac = todo + doneToday ? doneToday / (todo + doneToday) : 0;
  o += `<section class="hero">${ART.hero || ''}<div class="in"><div class="col"><span class="chip">${ico('check', 14)}Today</span><span class="big">${todo ? `${todo} to do<br><i>${late.length ? late.length + ' overdue' : 'today'}</i>` : `All clear<br><i>for today</i>`}</span><span class="note">${doneToday} done today</span></div>
    <div class="ring" style="width:104px;height:104px">${ring(frac, 104, 10, `${doneToday} of ${todo + doneToday} done`)}<span><b style="font-size:26px">${todo + doneToday ? Math.round(frac * 100) + '%' : '—'}</b><small>done</small></span></div></div></section>`;
  o += section('Overdue', late, d, { date: true }, 'late') + section('Today', now, d, {});
  if (!todo) o += `<section class="card empty"><p>Nothing due today. Add a task with the + button.</p></section>`;
  o += section('No date', nodate, d, {});
  return o;
}
let upDay = null;
function vUpcoming() {
  const d = load(), t = today(), open = d.tasks.filter(x => !x.done && x.date && x.date > t);
  let o = (ART.upcoming || '') + pill + `<div class="title"><span class="lbl">Upcoming</span><h1>Next <i>two weeks</i></h1><span class="sub">${open.filter(x => x.date <= addDays(t, 14)).length} task${open.length === 1 ? '' : 's'} planned</span></div>`;
  let any = false;
  for (let i = 1; i <= 14; i++) { const ds = addDays(t, i), list = sortTasks(open.filter(x => x.date === ds)); if (list.length) { any = true; o += section(dayLabel(ds), list, d, {}); } }
  const later = sortTasks(open.filter(x => x.date > addDays(t, 14)));
  o += section('Later', later, d, { date: true });
  if (!any && !later.length) o += `<section class="card empty"><p>Nothing planned after today.</p><a class="btn pri" href="#new?date=${addDays(t, 1)}">Plan a task for tomorrow</a></section>`;
  return o;
}
function vLists() {
  const d = load();
  let o = (ART.lists || '') + pill + `<div class="title"><span class="lbl">Lists</span><h1>Your <i>lists</i></h1><span class="sub">${d.tasks.filter(x => !x.done).length} open tasks</span></div>`;
  o += `<section class="card form">${d.lists.map(l => `<a class="listrow" href="#list/${l.id}"><span class="dot" style="background:${l.color}"></span><span class="t">${esc(l.name)}</span><span class="n">${d.tasks.filter(x => !x.done && x.listId === l.id).length}</span></a>`).join('')}</section>`;
  o += `<button type="button" class="btn sec" data-act="newlist">${ico('plus', 18)}New list</button>`;
  o += `<a class="card row-link" href="#setup"><span class="ic">${ico('bell')}</span><span class="t"><b>iPhone reminders</b><small>${d.reminders ? 'On · via the "roundapp reminder" Shortcut' : 'Off · set up once to get alerts'}</small></span>${ico('arrow', 18)}</a>`;
  return o;
}
function vList(id) {
  const d = load(), l = d.lists.find(x => x.id === id); if (!l) { location.hash = '#lists'; return ''; }
  const open = sortTasks(d.tasks.filter(x => !x.done && x.listId === l.id)), done = d.tasks.filter(x => x.done && x.listId === l.id).length;
  let o = `<header class="hd"><a class="circ" href="#lists" aria-label="Back to lists">${ico('back', 18)}</a>${l.id !== 'inbox' ? `<button type="button" class="pill" data-act="editlist" data-v="${l.id}">Edit</button>` : ''}</header>`;
  o += `<div class="title"><span class="lbl" style="color:${l.color}">List</span><h1>${esc(l.name)}</h1><span class="sub">${open.length} open · ${done} done</span></div>`;
  o += open.length ? `<section class="card tl">${open.map(t => taskRow(t, d, { date: true, noList: true })).join('')}</section>` : `<section class="card empty"><p>No open tasks in this list.</p></section>`;
  o += `<a class="btn pri" href="#new?list=${l.id}">${ico('plus', 18)}Add to ${esc(l.name)}</a>`;
  return o;
}
function vDone() {
  const d = load(), list = d.tasks.filter(x => x.done).sort((a, b) => (b.doneAt || 0) - (a.doneAt || 0)).slice(0, 120);
  let o = (ART.done || '') + pill + `<div class="title"><span class="lbl">Completed</span><h1>What you <i>finished</i></h1><span class="sub">${d.tasks.filter(x => x.done).length} done in total</span></div>`;
  if (!list.length) return o + `<section class="card empty"><p>Tasks you check off show up here.</p></section>`;
  const g = {}; list.forEach(t => { const k = dstr(new Date(t.doneAt || t.created)); (g[k] = g[k] || []).push(t); });
  for (const k of Object.keys(g).sort().reverse()) o += section(dayLabel(k), g[k], d, {});
  return o;
}

let E = null; // isi form tugas
function startForm(r) {
  const d = load();
  if (r.v === 'edit') { const t = d.tasks.find(x => x.id === r.id); if (!t) { location.hash = '#today'; return false; } E = JSON.parse(JSON.stringify(t)); E.subs = E.subs || []; E._from = r.p.from || ''; }
  else E = { id: null, title: '', note: '', listId: r.p.list || 'inbox', priority: 0, date: r.p.date !== undefined ? r.p.date : today(), time: '', remind: null, repeat: 'none', subs: [], done: false, _from: r.p.from || '' };
  return true;
}
function vForm() {
  const d = load(), t = today(), tm = addDays(t, 1), nw = addDays(t, 7 - ((pdate(t).getDay() + 6) % 7));
  let o = (ART.form || '') + `<header class="hd"><button class="circ" type="button" data-act="cancel" aria-label="Close">${ico('close', 18)}</button><span style="font-size:16px;font-weight:600">${E.id ? 'Edit task' : 'New task'}</span><span style="width:44px"></span></header>`;
  o += `<section class="card" style="padding:10px 16px"><input class="big-in" id="e-title" maxlength="120" autocomplete="off" placeholder="What needs doing?" value="${esc(E.title)}" aria-label="Task"><textarea class="note-in" id="e-note" rows="2" maxlength="500" placeholder="Notes (optional)" aria-label="Notes">${esc(E.note)}</textarea></section>`;
  const dOpt = [[t, 'Today'], [tm, 'Tomorrow'], [nw, 'Next week'], ['', 'No date']];
  const custom = E.date && !dOpt.some(x => x[0] === E.date);
  o += `<div class="fl"><span class="lbl">Date</span><div class="opts">${dOpt.map(([v, l]) => `<button type="button" data-act="e-date" data-v="${v}" aria-pressed="${E.date === v}">${l}</button>`).join('')}<button type="button" data-act="e-pick" aria-pressed="${custom}">${custom ? esc(dayLabel(E.date)) : 'Pick a date'}</button></div>
    <section class="card form" ${E.date ? '' : 'hidden'}><label class="fr" for="e-dpick"><span>Date</span><input type="date" id="e-dpick" value="${esc(E.date)}"></label><label class="fr" for="e-time"><span>Time</span><input type="time" id="e-time" value="${esc(E.time)}"></label></section></div>`;
  if (E.date) {
    o += `<div class="fl"><span class="lbl">Reminder</span><div class="opts">${REMIND.map(([v, l]) => `<button type="button" data-act="e-remind" data-v="${v === null ? '' : v}" aria-pressed="${E.remind === v}">${l}</button>`).join('')}</div>
      ${E.remind != null ? `<p class="info">${d.reminders ? `Goes to your iPhone <b>Reminders</b> app${E.time ? '' : ' (at 09:00, since there is no time)'} when you save.` : `Saved in Tasks. To get an alert on your iPhone, <a href="#setup" style="color:var(--pink);font-weight:600">set up iPhone reminders</a> once.`}</p>` : ''}</div>`;
  }
  o += `<div class="fl"><span class="lbl">Repeat</span><div class="opts">${REPEAT.map(([v, l]) => `<button type="button" data-act="e-repeat" data-v="${v}" aria-pressed="${E.repeat === v}">${l}</button>`).join('')}</div></div>`;
  o += `<div class="fl"><span class="lbl">Priority</span><div class="opts">${PRIO.map(([v, l]) => `<button type="button" class="p${v}" data-act="e-prio" data-v="${v}" aria-pressed="${(E.priority || 0) === v}">${v ? '!'.repeat(v) + ' ' : ''}${l}</button>`).join('')}</div></div>`;
  o += `<div class="fl"><span class="lbl">List</span><div class="opts">${d.lists.map(l => `<button type="button" data-act="e-list" data-v="${l.id}" aria-pressed="${E.listId === l.id}"><i style="width:8px;height:8px;border-radius:4px;background:${l.color};display:inline-block;margin-right:6px"></i>${esc(l.name)}</button>`).join('')}<button type="button" data-act="newlist">+ New list</button></div></div>`;
  o += `<div class="fl"><span class="lbl">Subtasks${E.subs.length ? ' · ' + E.subs.filter(s => s.done).length + '/' + E.subs.length : ''}</span><section class="card subs">${E.subs.map(s => `<div class="subt${s.done ? ' done' : ''}"><button type="button" class="ck" role="checkbox" aria-checked="${!!s.done}" aria-label="Subtask done" data-act="s-toggle" data-v="${s.id}" style="width:22px;height:22px">${ico('check', 12, 2.4)}</button><input data-sub="${s.id}" value="${esc(s.title)}" maxlength="100" aria-label="Subtask"><button type="button" class="x" data-act="s-del" data-v="${s.id}" aria-label="Remove subtask">${ico('close', 14)}</button></div>`).join('')}
    <button type="button" class="addsub" data-act="s-add">${ico('plus', 18)}Add subtask</button></section></div>`;
  o += `<p class="err" id="e-err" role="alert"></p><button type="button" class="btn pri" data-act="e-save">${E.id ? 'Save changes' : 'Add task'}</button>`;
  if (E.id) o += `<button type="button" class="btn sec" data-act="e-done">${E.done ? 'Mark not done' : 'Mark done'}</button><button type="button" class="btn danger" data-act="e-del">Delete task</button>`;
  return o;
}
function readForm() {
  const g = id => { const e = document.getElementById(id); return e ? e.value : undefined; };
  if (g('e-title') !== undefined) E.title = g('e-title').trim();
  if (g('e-note') !== undefined) E.note = g('e-note').trim();
  if (g('e-dpick') !== undefined && E.date) E.date = g('e-dpick') || E.date;
  if (g('e-time') !== undefined) E.time = g('e-time');
  document.querySelectorAll('[data-sub]').forEach(i => { const s = E.subs.find(x => x.id === i.dataset.sub); if (s) s.title = i.value.trim(); });
}
function saveForm() {
  readForm();
  if (!E.title) { $('#e-err').textContent = 'Give the task a name.'; $('#e-title').focus(); return; }
  if (!E.date) { E.time = ''; E.remind = null; }
  const from = E._from, task = Object.assign({}, E); delete task._from;
  task.subs = task.subs.filter(s => s.title);
  const isNew = !task.id; if (isNew) { task.id = uid(); task.created = Date.now(); }
  const old = !isNew && load().tasks.find(x => x.id === task.id);
  write(d => { const i = d.tasks.findIndex(x => x.id === task.id); if (i >= 0) d.tasks[i] = task; else d.tasks.push(task); });
  const remChanged = task.remind != null && !task.done && (!old || old.remind !== task.remind || old.date !== task.date || old.time !== task.time || old.title !== task.title);
  toast(isNew ? `Added: ${task.title}` : 'Saved.');
  E = null;
  if (from === 'roundapp') toRoundapp(); else location.hash = task.date === today() || !task.date ? '#today' : task.date < today() ? '#today' : '#upcoming';
  if (remChanged && alertAt(task) > new Date()) setTimeout(() => sendReminder(task), 350);
}
function toggle(id) {
  let next = null, msg = '';
  write(d => {
    const t = d.tasks.find(x => x.id === id); if (!t) return;
    if (t.done) { t.done = false; t.doneAt = null; msg = 'Marked not done.'; return; }
    if (t.repeat && t.repeat !== 'none') {
      // simpan yang selesai sebagai catatan, lalu geser tugas ke jadwal berikutnya
      d.tasks.push(Object.assign(JSON.parse(JSON.stringify(t)), { id: uid(), done: true, doneAt: Date.now(), repeatOf: t.id, repeat: 'none', remind: null }));
      let n = nextDate(t.date || today(), t.repeat); while (n < today()) n = nextDate(n, t.repeat);
      t.date = n; t.subs = (t.subs || []).map(s => Object.assign({}, s, { done: false }));
      msg = `Done. Next: ${dayLabel(n)}`; if (t.remind != null) next = JSON.parse(JSON.stringify(t));
    } else { t.done = true; t.doneAt = Date.now(); msg = 'Done.'; }
  });
  render(); toast(msg);
  if (next && alertAt(next) > new Date()) setTimeout(() => sendReminder(next), 600);
}

function vSetup() {
  const d = load(), url = `https://fathurhmnism.github.io/roundapp/#tasks`;
  let o = `<header class="hd"><a class="circ" href="#lists" aria-label="Back">${ico('back', 18)}</a></header><div class="title"><span class="lbl">iPhone reminders</span><h1>Get <i>alerts</i></h1><span class="sub">A web app can't ring your phone by itself, so Tasks hands each reminder to the iPhone Reminders app through a Shortcut. Free, set up once.</span></div>`;
  o += `<section class="card" style="padding:18px"><ol class="steps">
    <li>Open <b>Shortcuts</b>, tap <b>+</b>, and name it exactly <code>${SHORTCUT}</code>.</li>
    <li>Add <b>Get Dictionary from Input</b>. Set the input to <b>Shortcut Input</b>.</li>
    <li>Add <b>Get Dictionary Value</b>: Get <b>Value</b> for <code>title</code> in Dictionary.</li>
    <li>Add another <b>Get Dictionary Value</b>: Get <b>Value</b> for <code>alert</code> in Dictionary. Then add <b>Get Dates from Input</b> with that value.</li>
    <li>Add <b>Add New Reminder</b>: the text is the <code>title</code> value, turn on <b>Alert</b>, choose <b>On a date</b>, and pick the <b>Dates</b> variable. Choose a list (e.g. a new list named roundapp).</li>
    <li>Add <b>Open URLs</b> with <code>${url}</code> so you come straight back.</li>
    <li>Come back here and tap <b>Send a test reminder</b>. It should appear in Reminders for 2 minutes from now.</li></ol></section>`;
  o += `<p class="info">Repeating tasks: Tasks sends the next reminder when you check one off. You'll see Shortcuts open for a moment each time a reminder is sent.</p>`;
  o += `<button type="button" class="btn pri" data-act="test">Send a test reminder</button>`;
  o += d.reminders ? `<button type="button" class="btn sec" data-act="rem-off">Turn iPhone reminders off</button>` : `<button type="button" class="btn sec" data-act="rem-on">It works · turn reminders on</button>`;
  return o;
}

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
  if (r.v !== 'new' && r.v !== 'edit') E = null;
  else if (!E && !startForm(r)) return;
  const html = { today: vToday, upcoming: vUpcoming, lists: vLists, list: () => vList(r.id), done: vDone, new: vForm, edit: vForm, setup: vSetup }[r.v]();
  $('#main').innerHTML = html;
  document.body.dataset.v = r.v;
  const fls = document.querySelectorAll('#main>.fl'); if (fls.length > 3) [...fls].slice(0, 3).forEach(e => e.classList.add('rt'));
  wide({ today: '.hero', new: '.rt,.err,.btn', edit: '.rt,.err,.btn' }[r.v]);
  document.body.classList.toggle('nonav', ['new', 'edit', 'setup'].includes(r.v));
  const navV = r.v === 'list' ? 'lists' : r.v;
  document.querySelectorAll('#nav a').forEach(a => a.dataset.v === navV ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (r.v === 'new' && !E.title) setTimeout(() => { const i = $('#e-title'); if (i) i.focus(); }, 300);
}

/* ---------- sheet ---------- */
function openSheet(title, html) { const s = $('#sheet'); s.innerHTML = `<div class="sh"><h3 id="sheetTitle">${esc(title)}</h3><button type="button" class="pill" data-act="close">Close</button></div>` + html; s.classList.add('on'); $('#backdrop').classList.add('on'); s.scrollTop = 0; }
function closeSheet() { $('#sheet').classList.remove('on'); $('#backdrop').classList.remove('on'); }
let sheetColor = COLORS[1], editList = null;
function listSheet(id) {
  const d = load(), l = id && d.lists.find(x => x.id === id); editList = l ? l.id : null; sheetColor = l ? l.color : COLORS[(d.lists.length) % COLORS.length];
  openSheet(l ? 'Edit list' : 'New list', `<section class="card form"><label class="fr" for="nl-name"><span>Name</span><input id="nl-name" maxlength="30" value="${esc(l ? l.name : '')}" placeholder="e.g. Work"></label></section>
    <div class="opts" id="nl-colors">${COLORS.map(c => `<button type="button" data-act="nl-color" data-v="${c}" aria-pressed="${c === sheetColor}" aria-label="Color" style="width:36px;padding:0;display:flex;align-items:center;justify-content:center"><i style="width:16px;height:16px;border-radius:8px;background:${c}"></i></button>`).join('')}</div>
    <button type="button" class="btn pri" data-act="nl-save">${l ? 'Save' : 'Create list'}</button>${l ? `<button type="button" class="btn danger" data-act="nl-del">Delete list (tasks move to Inbox)</button>` : ''}`);
  setTimeout(() => $('#nl-name').focus(), 250);
}

/* ---------- interaksi ---------- */
let tt;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2400); }
document.addEventListener('click', e => {
  const a = e.target.closest('[data-act]'); if (!a) return;
  const act = a.dataset.act, v = a.dataset.v; e.preventDefault();
  switch (act) {
    case 'roundapp': toRoundapp(); break;
    case 'close': closeSheet(); break;
    case 'toggle': toggle(v); break;
    case 'open': location.hash = '#edit/' + v; break;
    case 'link': { const t = load().tasks.find(x => x.id === v); if (t && t.link) openLink(t.link); break; }
    case 'cancel': { const from = E && E._from; E = null; if (from === 'roundapp') { toRoundapp(); location.hash = '#today'; } else if (history.length > 1) history.back(); else location.hash = '#today'; break; }
    case 'e-date': readForm(); E.date = v; render(); break;
    case 'e-pick': readForm(); if (!E.date) E.date = today(); render(); setTimeout(() => { const i = $('#e-dpick'); if (i) { try { i.showPicker(); } catch (x) { i.focus(); } } }, 50); break;
    case 'e-remind': readForm(); E.remind = v === '' ? null : +v; render(); break;
    case 'e-repeat': readForm(); E.repeat = v; if (v !== 'none' && !E.date) E.date = today(); render(); break;
    case 'e-prio': readForm(); E.priority = +v; render(); break;
    case 'e-list': readForm(); E.listId = v; render(); break;
    case 's-add': readForm(); E.subs.push({ id: uid(), title: '', done: false }); render(); setTimeout(() => { const ins = document.querySelectorAll('[data-sub]'); if (ins.length) ins[ins.length - 1].focus(); }, 30); break;
    case 's-toggle': readForm(); { const s = E.subs.find(x => x.id === v); if (s) s.done = !s.done; } render(); break;
    case 's-del': readForm(); E.subs = E.subs.filter(x => x.id !== v); render(); break;
    case 'e-save': saveForm(); break;
    case 'e-done': { const id = E.id; readForm(); const tk = Object.assign({}, E); delete tk._from; write(d => { const i = d.tasks.findIndex(x => x.id === id); if (i >= 0) d.tasks[i] = Object.assign(d.tasks[i], tk, { done: d.tasks[i].done }); }); E = null; location.hash = '#today'; toggle(id); break; }
    case 'e-del': { const id = E.id; write(d => { d.tasks = d.tasks.filter(x => x.id !== id); }); E = null; toast('Task deleted.'); location.hash = '#today'; break; }
    case 'newlist': if (E) readForm(); listSheet(null); break;
    case 'editlist': listSheet(v); break;
    case 'nl-color': sheetColor = v; document.querySelectorAll('#nl-colors button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === v))); break;
    case 'nl-save': { const name = $('#nl-name').value.trim(); if (!name) { $('#nl-name').focus(); return; }
      const id = editList || uid(); write(d => { const l = d.lists.find(x => x.id === id); if (l) { l.name = name; l.color = sheetColor; } else d.lists.push({ id, name, color: sheetColor }); });
      closeSheet(); if (E && !editList) E.listId = id; render(); toast(editList ? 'List saved.' : `List "${name}" created.`); break; }
    case 'nl-del': { const id = editList; write(d => { d.lists = d.lists.filter(x => x.id !== id); d.tasks.forEach(t => { if (t.listId === id) t.listId = 'inbox'; }); }); closeSheet(); location.hash = '#lists'; toast('List deleted.'); break; }
    case 'test': { const at = new Date(Date.now() + 2 * 60000); write(d => { d.reminders = true; }); sendReminder({ title: 'roundapp test reminder', date: dstr(at), time: `${pad(at.getHours())}:${pad(at.getMinutes())}`, remind: 0, listId: 'inbox' }); break; }
    case 'rem-on': write(d => { d.reminders = true; }); render(); toast('iPhone reminders are on.'); break;
    case 'rem-off': write(d => { d.reminders = false; }); render(); toast('iPhone reminders are off.'); break;
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); if (e.key === 'Enter' && e.target.matches('[data-sub]')) { e.preventDefault(); readForm(); E.subs.push({ id: uid(), title: '', done: false }); render(); setTimeout(() => { const ins = document.querySelectorAll('[data-sub]'); ins[ins.length - 1].focus(); }, 30); } });
window.addEventListener('hashchange', () => { closeSheet(); E = null; render(); window.scrollTo(0, 0); });
window.addEventListener('storage', e => { if ((e.key === KEY || e.key === null) && !E && !$('#sheet').classList.contains('on')) render(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && !E && !$('#sheet').classList.contains('on')) render(); });
if (EMBED) {
  let sx = null, sy = 0;
  document.addEventListener('touchstart', e => { const t = e.touches[0]; sx = t.clientX < 24 && !E && !$('#sheet').classList.contains('on') ? t.clientX : null; sy = t.clientY; }, { passive: true });
  document.addEventListener('touchend', e => { if (sx === null) return; const t = e.changedTouches[0]; if (t.clientX - sx > 70 && Math.abs(t.clientY - sy) < 60) toRoundapp(); sx = null; }, { passive: true });
}
render();
})();
