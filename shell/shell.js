/* Shell — jurnal makan & kalori. Modul roundapp, dimuat di dalam roundapp (iframe, alamat sama).
   Data di localStorage 'shell.v1' (dipakai bersama roundapp):
   { v:1, target, pending:[pembelian makanan dari Penny], meals:[{id,date,time,slot,name,place,price,rating,baseKcal,portion,kcal,baseProtein,protein,txId,created}],
     dishes:{ kunci: {name,kcal,protein,place,price,rating,count,last} }, ptarget: gram protein per hari (kosong = tanpa target) }
   Nama pengguna dibaca (hanya baca) dari data Penny 'arus.v2'. */
(function () {
'use strict';
const KEY = 'shell.v1', PENNY_KEY = 'arus.v2';
const $ = s => document.querySelector(s);
const nf = new Intl.NumberFormat('en-US');
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const pad = n => String(n).padStart(2, '0');
const dstr = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const pdate = s => new Date(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10));
const addDays = (s, n) => { const d = pdate(s); d.setDate(d.getDate() + n); return dstr(d); };
const today = () => dstr(new Date());
const tstr = d => pad(d.getHours()) + '.' + pad(d.getMinutes());
const rp = n => 'Rp' + nf.format(Math.round(n));
const kc = n => nf.format(Math.round(n)) + ' kcal';
const esc = x => String(x == null ? '' : x).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = x => String(x || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const parseAmt = x => { const n = parseInt(String(x).replace(/\D/g, ''), 10); return isNaN(n) ? 0 : n; };
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const SLOTS = [['breakfast', 'Breakfast'], ['lunch', 'Lunch'], ['dinner', 'Dinner'], ['snack', 'Snacks']];
const slotName = v => (SLOTS.find(x => x[0] === v) || [0, 'Meal'])[1];
const slotFor = time => { const h = +String(time).slice(0, 2); return h < 10 ? 'breakfast' : h < 15 ? 'lunch' : h >= 17 && h < 22 ? 'dinner' : 'snack'; };
const RATES = [['good', 'So good'], ['ok', 'Not bad'], ['never', 'Never again']];
const rateName = v => (RATES.find(x => x[0] === v) || [0, ''])[1];
const ART = window.SHELL_ART || {};
// protein: perkiraan cepat per porsi lauk (dari dokumen program 4 minggu)
const PROT = [['Egg', 6], ['Chicken 100 g', 31], ['Fish 100 g', 22], ['Tempeh 100 g', 19], ['Tofu 100 g', 8], ['Milk 250 ml', 8], ['Greek yogurt', 15], ['Whey scoop', 24]];
const PT_DEFAULT = 0;

/* ---------- roundapp ---------- */
const EMBED = (() => { try { return window.parent !== window && window.parent.location.origin === location.origin; } catch (e) { return false; } })();
if (EMBED) document.body.classList.add('embed');
function toRoundapp() { if (EMBED) { try { window.parent.postMessage({ type: 'roundapp:back' }, location.origin); } catch (e) { /* abaikan */ } } else location.href = '../'; }

/* ---------- data ---------- */
function load() {
  let d; try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { d = {}; }
  d.v = 1; d.pending = d.pending || []; d.meals = d.meals || []; d.dishes = d.dishes || {}; return d;
}
function write(fn) { const d = load(); fn(d); try { localStorage.setItem(KEY, JSON.stringify(d)); return true; } catch (e) { toast('Could not save. Is your phone storage full?'); return false; } }
function userName() { try { const p = JSON.parse(localStorage.getItem(PENNY_KEY)); return (p && p.name) || ''; } catch (e) { return ''; } }
const eatenOn = (d, day) => d.meals.filter(m => m.date === day).reduce((s, m) => s + (m.kcal || 0), 0);
const protOn = (d, day) => d.meals.filter(m => m.date === day).reduce((s, m) => s + (m.protein || 0), 0);
const ptOf = d => d.ptarget == null ? PT_DEFAULT : +d.ptarget || 0;
function placesOf(d) {
  const map = {};
  for (const m of d.meals) {
    if (!m.place) continue; const k = norm(m.place); if (!k) continue;
    const p = map[k] || (map[k] = { key: k, name: m.place, visits: new Set(), meals: [], spent: 0, priced: 0, last: '' });
    p.visits.add(m.date + '|' + m.slot); p.meals.push(m); if (m.price) { p.spent += m.price; p.priced++; } if (m.date > p.last) { p.last = m.date; p.name = m.place; }
  }
  return Object.values(map).sort((a, b) => b.last.localeCompare(a.last));
}

/* ---------- gambar ---------- */
const ICO = {
  back: '<path d="M15 5l-7 7 7 7"/>', next: '<path d="M9 5l7 7-7 7"/>', plus: '<path d="M12 5v14M5 12h14"/>',
  cal: '<path d="M12 3c3 4 6 6.5 6 10.5A6 6 0 0 1 6 13.5C6 10 8 8 9 6c1 2 2 2.5 3 3 0-2 0-4 0-6z"/>',
  pin: '<path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',
  wallet: '<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18"/>',
  shuffle: '<path d="M4 7h4l8 10h4"/><path d="M4 17h4l2.5-3"/><path d="M13.5 10L16 7h4"/><path d="M18 5l2 2-2 2"/><path d="M18 15l2 2-2 2"/>',
  arrow: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>', close: '<path d="M6 6l12 12"/><path d="M18 6L6 18"/>',
  clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>'
};
const ico = (k, s = 20, w = 1.7) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg>`;
const FOODS = [['#C98A3E', '#F1D9A6'], ['#E8E1D2', '#B98A55'], ['#6B4A33', '#D8B48A'], ['#8E3B23', '#E0A45A'], ['#C9772E', '#F0C27A'], ['#D9B26A', '#8E5A2E'], ['#7A8B3A', '#E3D9A0'], ['#B5452E', '#F2C9A0']];
function hash(s) { let h = 0; for (const c of norm(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; }
function plate(name, size = 44) {
  const [a, b] = FOODS[hash(name) % FOODS.length], r = size / 2;
  let dots = ''; for (let k = 0; k < 5; k++) { const t = (k * 72 + 10 + hash(name) % 40) * Math.PI / 180; dots += `<circle cx="${(r + r * 0.38 * Math.cos(t)).toFixed(1)}" cy="${(r + r * 0.38 * Math.sin(t)).toFixed(1)}" r="${(size * 0.06).toFixed(1)}" fill="${b}"/>`; }
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="${r}" cy="${r}" r="${r - 1}" fill="#F3EFE7"/><circle cx="${r}" cy="${r}" r="${r - 1}" fill="none" stroke="#C9C2B4" stroke-width="1"/><circle cx="${r}" cy="${r}" r="${(r * 0.72).toFixed(1)}" fill="${a}"/>${dots}<circle cx="${r}" cy="${r}" r="${(r * 0.72).toFixed(1)}" fill="none" stroke="rgba(0,0,0,.15)" stroke-width="1"/></svg>`;
}
const stack = (names, size = 40) => `<span class="stack">${names.slice(0, 3).map(n => `<span>${plate(n, size)}</span>`).join('')}</span>`;
function ring(frac, size, stroke, label) {
  const r = size / 2 - stroke, C = 2 * Math.PI * r, f = Math.max(0, Math.min(1, frac));
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc(label)}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="${stroke}"/>${f > 0 ? `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="#F3EFE7" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${(C * f).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 ${size / 2} ${size / 2})"/>` : ''}</svg>`;
}
const italicLast = s => { const w = esc(s).split(' '); return w.length > 1 ? w.slice(0, -1).join(' ') + ' <i>' + w[w.length - 1] + '</i>' : '<i>' + w[0] + '</i>'; };
function dayName(s) { const t = today(); if (s === t) return 'today'; if (s === addDays(t, -1)) return 'yesterday'; const d = pdate(s); return DAYS[d.getDay()]; }
function ago(s) { const n = Math.round((pdate(today()) - pdate(s)) / 864e5); return n <= 0 ? 'today' : n === 1 ? 'yesterday' : n + ' days ago'; }

/* ---------- tampilan ---------- */
const VIEWS = ['home', 'places', 'log', 'dishes', 'calories', 'pick'];
const view = () => { const h = location.hash.slice(1); return VIEWS.includes(h) ? h : 'home'; };
let selDay = today(), dishFilter = 'all', pickMode = 'usual', pickId = null, pickSeen = [];
function head(left, right) { return `<header class="hd"><div class="hd-l">${left}</div>${right || ''}</header>`; }
const backBtn = `<button class="circ" type="button" data-act="roundapp" aria-label="Back to roundapp">${ico('back', 18)}</button>`;

function heroCard(d, day, big) {
  const eaten = eatenOn(d, day), t = +d.target || 0, sz = big ? 140 : 104;
  const isToday = day === today();
  let left;
  if (t > 0) {
    const rest = t - eaten;
    left = `<span class="big">${rest >= 0 ? nf.format(rest) + ' kcal' : nf.format(-rest) + ' kcal'}<br><i>${rest >= 0 ? (isToday ? 'left today' : 'left that day') : 'over target'}</i></span><span class="note">${nf.format(eaten)} of ${nf.format(t)} kcal eaten</span>`;
  } else left = `<span class="big">${nf.format(eaten)} kcal<br><i>eaten ${isToday ? 'today' : dayName(day)}</i></span><button type="button" class="tgt" data-act="target">Set a daily target</button>`;
  const pr = protOn(d, day), pt = ptOf(d);
  if (pt > 0) left += `<span class="pline"><span><b>${nf.format(pr)}</b> of ${nf.format(pt)} g protein</span><span class="pbar"><i style="width:${Math.min(100, Math.round(pr / pt * 100))}%"></i></span></span>`;
  const frac = t > 0 ? eaten / t : 0, pct = t > 0 ? Math.round(eaten / t * 100) : null;
  return `<section class="hero">${ART.hero || ''}<div class="in"><div class="col"><span class="chip">${ico('cal', 14)}Daily intake</span>${left}</div>
    <div class="ring" style="width:${sz}px;height:${sz}px">${ring(frac, sz, big ? 12 : 10, t > 0 ? `${eaten} of ${t} kcal eaten` : `${eaten} kcal eaten`)}<span><b style="font-size:${big ? 30 : 26}px">${pct === null ? '—' : pct + '%'}</b><small>${pct === null ? 'no target' : 'eaten'}</small></span></div></div></section>`;
}
function vHome() {
  const d = load(), h = new Date().getHours();
  const greet = h < 11 ? 'Good morning' : h < 15 ? 'Good afternoon' : h < 19 ? 'Good evening' : 'Good night';
  let o = head(`${backBtn}<div class="hi"><small>${userName() ? greet : 'Shell'}</small><b>${esc(userName() || greet)}</b></div>`, `<a class="circ" href="#pick" aria-label="Pick for me">${ico('shuffle', 19)}</a>`);
  o += heroCard(d, selDay);
  const pl = placesOf(d);
  o += `<div class="grid2"><button type="button" class="card tile" data-act="waiting"><span class="top"><span>From<br>Penny</span><span class="ic gold">${ico('wallet')}</span></span><span class="n">${d.pending.length} <small>meal${d.pending.length === 1 ? '' : 's'} waiting</small></span></button>
    <a class="card tile" href="#places"><span class="top"><span>Places<br>tried</span><span class="ic">${ico('pin')}</span></span><span class="n">${pl.length} <small>place${pl.length === 1 ? '' : 's'}</small></span></a></div>`;
  // minggu (Senin–Minggu) yang memuat hari terpilih
  const sd = pdate(selDay), mon = addDays(selDay, -((sd.getDay() + 6) % 7)), t = today();
  let days = '';
  for (let i = 0; i < 7; i++) { const ds = addDays(mon, i), x = pdate(ds), has = d.meals.some(m => m.date === ds);
    days += `<button type="button" data-act="day" data-v="${ds}" aria-pressed="${ds === selDay}" class="${has ? 'has' : ''}" ${ds > t ? 'disabled' : ''} aria-label="${DAYS[x.getDay()]} ${x.getDate()}"><small>${DAYS[x.getDay()].charAt(0)}</small><b>${x.getDate()}</b></button>`; }
  o += `<section class="card week"><div class="wh">${MONTHS[pdate(mon).getMonth()]} ${pdate(mon).getFullYear()}<span><button type="button" data-act="wk" data-v="-7" aria-label="Previous week">${ico('back', 14)}</button><button type="button" data-act="wk" data-v="7" aria-label="Next week" ${addDays(mon, 7) > t ? 'disabled' : ''}>${ico('next', 14)}</button></span></div><div class="days">${days}</div></section>`;
  for (const [v, l] of SLOTS) {
    const ms = d.meals.filter(m => m.date === selDay && m.slot === v), k = ms.reduce((s, m) => s + m.kcal, 0);
    const detail = ms.length ? `${esc(ms.map(m => m.name).join(' + '))} · ${kc(k)}` : 'Not logged yet';
    o += `<div class="card meal"><button type="button" class="t" data-act="slot" data-v="${v}" style="text-align:left"><b>${l}</b><span>${ico('cal', 15)}${detail}</span></button><div class="r">${ms.length ? stack(ms.map(m => m.name)) : ''}<button type="button" class="plus" data-act="log-slot" data-v="${v}" aria-label="Add to ${l}">${ico('plus', 18)}</button></div></div>`;
  }
  o += `<a class="card row-link" href="#pick"><span class="ic">${ico('shuffle')}</span><span class="t"><b>Can't decide what to eat?</b><small>Let Shell pick · usual or something new</small></span>${ico('arrow', 18)}</a>`;
  return o;
}

function pickPool(d) {
  const all = Object.values(d.dishes).filter(x => x.rating !== 'never');
  if (pickMode === 'usual') return all.filter(x => x.count >= 2 || x.rating === 'good').sort((a, b) => b.count - a.count);
  const old = addDays(today(), -14);
  const fresh = all.filter(x => (x.last || '') < old);
  return (fresh.length ? fresh : all.slice().sort((a, b) => String(a.last).localeCompare(b.last)).slice(0, Math.max(1, Math.ceil(all.length / 2))));
}
function doPick(d) {
  const pool = pickPool(d); if (!pool.length) { pickId = null; return; }
  let cand = pool.filter(x => !pickSeen.includes(norm(x.name))); if (!cand.length) { pickSeen = []; cand = pool; }
  // usual: lebih sering dimakan = peluang lebih besar
  const w = cand.map(x => pickMode === 'usual' ? x.count + (x.rating === 'good' ? 2 : 0) : 1), tot = w.reduce((a, b) => a + b, 0);
  let r = Math.random() * tot, i = 0; while (r > w[i]) { r -= w[i]; i++; }
  pickId = norm(cand[Math.min(i, cand.length - 1)].name); pickSeen.push(pickId);
}
function vPick() {
  const d = load(); if (!pickId || !d.dishes[pickId] || d.dishes[pickId].rating === 'never') doPick(d);
  let o = (ART.pick || '') + head(`<a class="circ" href="#home" aria-label="Close">${ico('close', 18)}</a>`, `<div class="mode" role="group" aria-label="Pick from"><button type="button" data-act="pmode" data-v="usual" aria-pressed="${pickMode === 'usual'}">Usual</button><button type="button" data-act="pmode" data-v="new" aria-pressed="${pickMode === 'new'}">Something new</button></div>`);
  const x = pickId && d.dishes[pickId];
  if (!x) return o + `<section class="card empty">${plate('empty', 96)}<p>${Object.keys(d.dishes).length ? 'Nothing fits this choice yet. Try the other option.' : 'Log a few meals first. Shell picks from dishes you have eaten.'}</p><a class="btn pri" href="#log">Log a meal</a></section>`;
  const pool = pickPool(d).length;
  o += `<div class="pick"><div class="who"><span class="lbl">Shell picked</span><h1>${italicLast(x.name)}</h1><span class="mut">${esc([x.place, 'last eaten ' + ago(x.last)].filter(Boolean).join(' · '))}</span></div>
    <div class="plate"><span>${plate(x.name, 180)}</span></div>
    <div class="pills">${x.price ? `<span>${rp(x.price)}</span>` : ''}<span>${ico('cal', 15)}${kc(x.kcal)}</span><span>Eaten ${x.count}×</span>${x.rating ? `<span>${esc(rateName(x.rating))}</span>` : ''}</div>
    <div class="col"><button type="button" class="btn pri" data-act="pick-log">Log this meal${ico('arrow', 18)}</button><button type="button" class="btn sec" data-act="pick-again" ${pool < 2 ? 'disabled' : ''}>Pick again${ico('shuffle', 18)}</button></div></div>`;
  return o;
}

function vPlaces() {
  const d = load(), pl = placesOf(d);
  let o = (ART.places || '') + `<div class="title"><span class="lbl">Places</span><h1>Where you <i>eat</i></h1><span class="sub">${pl.length} place${pl.length === 1 ? '' : 's'} · from your meals</span></div>`;
  if (!pl.length) return o + `<section class="card empty"><p>Add a place when you log a meal, or log a food purchase from Penny. Your places show up here.</p><a class="btn pri" href="#log">Log a meal</a></section>`;
  for (const p of pl) {
    const top = {}; p.meals.forEach(m => { top[m.name] = (top[m.name] || 0) + 1; });
    const names = Object.keys(top).sort((a, b) => top[b] - top[a]);
    o += `<button type="button" class="card place" data-act="place" data-v="${esc(p.key)}">${plate(names[0], 56)}<span class="t"><span class="lbl">${p.visits.size} visit${p.visits.size === 1 ? '' : 's'} · ${esc(ago(p.last))}</span><span class="n">${esc(p.name)}</span><small>${esc(names.slice(0, 3).join(', '))}${p.priced ? ' · avg ' + rp(p.spent / p.priced) : ''}</small></span><span class="go" aria-hidden="true">${ico('arrow', 18)}</span></button>`;
  }
  return o;
}

function vDishes() {
  const d = load(), all = Object.values(d.dishes).sort((a, b) => String(b.last).localeCompare(a.last)), nPl = placesOf(d).length;
  let o = (ART.dishes || '') + `<div class="title"><span class="lbl">Dishes</span><h1>What you've <i>tried</i></h1><span class="sub">${all.length} dish${all.length === 1 ? '' : 'es'} · ${nPl} place${nPl === 1 ? '' : 's'}</span></div>`;
  o += `<div class="fchips" role="group" aria-label="Filter">${[['all', 'All'], ['fav', 'Favorites'], ['place', 'By place']].map(([v, l]) => `<button type="button" data-act="dfilter" data-v="${v}" aria-pressed="${dishFilter === v}">${l}</button>`).join('')}</div>`;
  const card = x => `<button type="button" class="card dish" data-act="dish" data-v="${esc(norm(x.name))}">${plate(x.name, 64)}<span class="n">${esc(x.name)}</span><small>${esc([x.place, x.price ? rp(x.price) : kc(x.kcal)].filter(Boolean).join(' · '))}</small>${x.rating ? `<span class="tag${x.rating === 'good' ? ' good' : ''}">${esc(rateName(x.rating))}</span>` : `<span class="tag">${x.count}× eaten</span>`}</button>`;
  let list = all; if (dishFilter === 'fav') list = all.filter(x => x.rating === 'good');
  if (!list.length) return o + `<section class="card empty"><p>${dishFilter === 'fav' ? 'Rate a dish "So good" and it shows up here.' : 'Dishes you log show up here.'}</p><a class="btn pri" href="#log">Log a meal</a></section>`;
  if (dishFilter === 'place') {
    const g = {}; list.forEach(x => { const k = x.place || 'No place'; (g[k] = g[k] || []).push(x); });
    for (const k of Object.keys(g).sort((a, b) => a === 'No place' ? 1 : b === 'No place' ? -1 : a.localeCompare(b))) o += `<div class="grp">${esc(k)}<small>${g[k].length}</small></div><div class="grid2">${g[k].map(card).join('')}</div>`;
  } else o += `<div class="grid2">${list.map(card).join('')}</div>`;
  return o;
}

let L = null; // isi form Log a meal
function newLog(pre) {
  const n = new Date(), time = tstr(n);
  L = Object.assign({ id: null, name: '', place: '', price: 0, kcal: 0, prot: 0, portion: 1, rating: '', date: selDay > today() ? today() : selDay, time, slot: slotFor(time), txId: null, pendingId: null }, pre || {});
  if (L.date !== today() && !pre) L.time = '12.00';
}
function vLog() {
  if (!L) newLog();
  const d = load(), p = L.pendingId && d.pending.find(x => x.id === L.pendingId);
  let o = (ART.log || '') + head(`<a class="circ" href="#home" data-act="log-cancel" aria-label="Close">${ico('close', 18)}</a>`, `<span style="font-size:16px;font-weight:600">${L.id ? 'Edit meal' : 'Log a meal'}</span><span style="width:44px"></span>`);
  if (p) o += `<div class="for"><span>From Penny</span><b>${esc(p.merchant || 'Food purchase')} · ${rp(p.amount)}</b></div>`;
  o += `<section class="card form">
    <label class="fr" for="l-name"><span>Dish</span><input id="l-name" maxlength="50" autocomplete="off" placeholder="e.g. Ayam geprek" value="${esc(L.name)}"></label>
    <div class="sugg" id="l-dishes"></div>
    <label class="fr" for="l-place"><span>Place</span><input id="l-place" maxlength="50" autocomplete="off" placeholder="Optional" value="${esc(L.place)}"></label>
    <div class="sugg" id="l-places"></div>
    <label class="fr" for="l-price"><span>Price</span><input id="l-price" inputmode="numeric" autocomplete="off" placeholder="Optional" value="${L.price ? nf.format(L.price) : ''}"><span class="unit">Rp</span></label>
    <label class="fr" for="l-kcal"><span>Calories</span><input id="l-kcal" inputmode="numeric" autocomplete="off" placeholder="Whole dish" value="${L.kcal ? nf.format(L.kcal) : ''}"><span class="unit">kcal</span></label>
    <label class="fr" for="l-date"><span>Date</span><input type="date" id="l-date" value="${esc(L.date)}" max="${today()}"></label>
    <label class="fr" for="l-time"><span>Time</span><input type="time" id="l-time" value="${esc(String(L.time).replace('.', ':'))}"></label></section>`;
  o += `<div class="fl"><span class="lbl">How much did you eat?</span><div class="seg s4" role="group" aria-label="Portion">${[[0.5, '½'], [1, 'All'], [1.5, '1½'], [2, '2×']].map(([v, l]) => `<button type="button" data-act="l-por" data-v="${v}" aria-pressed="${L.portion === v}">${l}</button>`).join('')}</div><p class="eat" id="l-eat">${L.kcal ? 'You ate ' + kc(L.kcal * L.portion) : ''}</p></div>`;
  o += `<div class="fl"><span class="lbl">Protein · quick estimate</span><div class="sugg prot" role="group" aria-label="Add protein">${PROT.map(([n, g]) => `<button type="button" data-act="l-prot" data-v="${g}" aria-label="Add ${n}, ${g} grams">+ ${n}<small>${g} g</small></button>`).join('')}</div>
    <p class="eat">${L.prot ? `≈ ${nf.format(L.prot)} g in the whole dish${L.portion !== 1 ? ` · you ate ${nf.format(Math.round(L.prot * L.portion))} g` : ''} <button type="button" class="clr" data-act="l-prot0">Clear</button>` : '<span class="mut">Tap what was on the plate. Skip if unsure.</span>'}</p></div>`;
  o += `<div class="fl"><span class="lbl">Meal</span><div class="seg s4" role="group" aria-label="Meal">${SLOTS.map(([v, l]) => `<button type="button" data-act="l-slot" data-v="${v}" aria-pressed="${L.slot === v}">${l}</button>`).join('')}</div></div>`;
  o += `<div class="fl"><span class="lbl">How was it?</span><div class="seg s3" role="group" aria-label="Rating">${RATES.map(([v, l]) => `<button type="button" data-act="l-rate" data-v="${v}" aria-pressed="${L.rating === v}">${l}</button>`).join('')}</div></div>`;
  o += `<p class="err" id="l-err" role="alert"></p><button type="button" class="btn pri" data-act="l-save">${L.id ? 'Save changes' : 'Save meal'}</button>`;
  if (p && !L.id) o += `<button type="button" class="btn sec" data-act="l-more">Save & add another dish</button>`;
  if (L.id) o += `<button type="button" class="btn danger" data-act="l-del">Delete meal</button>`;
  return o;
}
function bindLog() {
  const nm = $('#l-name'), pl = $('#l-place'), k = $('#l-kcal'), pr = $('#l-price');
  const dishes = () => { const q = norm(nm.value), list = Object.values(load().dishes).filter(x => !q || norm(x.name).includes(q)).sort((a, b) => b.count - a.count).slice(0, 8);
    $('#l-dishes').innerHTML = (q && list.length === 1 && norm(list[0].name) === q) ? '' : list.map(x => `<button type="button" data-act="l-dish" data-v="${esc(norm(x.name))}">${esc(x.name)}<small>${nf.format(x.kcal)}</small></button>`).join(''); };
  const places = () => { const q = norm(pl.value), list = placesOf(load()).filter(x => !q || x.key.includes(q)).slice(0, 6);
    $('#l-places').innerHTML = document.activeElement === pl && !(list.length === 1 && list[0].key === q) ? list.map(x => `<button type="button" data-act="l-place" data-v="${esc(x.name)}">${esc(x.name)}</button>`).join('') : ''; };
  nm.addEventListener('input', dishes); pl.addEventListener('input', places); pl.addEventListener('focus', places);
  const amt = (el, f) => el.addEventListener('input', () => { const v = parseAmt(el.value); el.value = v ? nf.format(v) : ''; f(v); });
  amt(k, v => { L.kcal = v; $('#l-eat').textContent = v ? 'You ate ' + kc(v * L.portion) : ''; });
  amt(pr, v => { L.price = v; });
  dishes();
}
function readLog() {
  const g = id => { const e = document.getElementById(id); return e ? e.value : undefined; };
  if (g('l-name') !== undefined) L.name = g('l-name').trim();
  if (g('l-place') !== undefined) L.place = g('l-place').trim();
  if (g('l-price') !== undefined) L.price = parseAmt(g('l-price'));
  if (g('l-kcal') !== undefined) L.kcal = parseAmt(g('l-kcal'));
  if (g('l-date')) L.date = g('l-date'); if (g('l-time')) L.time = g('l-time').replace(':', '.');
}
function saveLog(more) {
  readLog(); const e = $('#l-err');
  if (!L.name) return e.textContent = 'What did you eat?';
  if (!(L.kcal > 0)) return e.textContent = 'Please enter the calories for the whole dish.';
  const meal = { id: L.id || uid(), date: L.date, time: L.time, slot: L.slot, name: L.name, place: L.place, price: L.price || 0, rating: L.rating, baseKcal: L.kcal, portion: L.portion, kcal: Math.round(L.kcal * L.portion), baseProtein: L.prot || 0, protein: Math.round((L.prot || 0) * L.portion), txId: L.txId || null, created: Date.now() };
  const ok = write(d => {
    const i = d.meals.findIndex(x => x.id === meal.id);
    if (i >= 0) { meal.created = d.meals[i].created; d.meals[i] = meal; } else d.meals.push(meal);
    const key = norm(meal.name), old = d.dishes[key] || {};
    d.dishes[key] = { name: meal.name, kcal: meal.baseKcal, protein: meal.baseProtein || old.protein || 0, place: meal.place || old.place || '', price: meal.price || old.price || 0, rating: meal.rating || old.rating || '', count: (old.count || 0) + (i >= 0 ? 0 : 1), last: meal.date > (old.last || '') ? meal.date : old.last };
    if (L.pendingId && !more) d.pending = d.pending.filter(x => x.id !== L.pendingId);
  });
  if (!ok) return;
  toast(`Saved ${meal.name} · ${kc(meal.kcal)}${meal.protein ? ' · ' + meal.protein + ' g protein' : ''}`);
  if (more) { const keep = { pendingId: L.pendingId, txId: L.txId, date: L.date, time: L.time, slot: L.slot, place: L.place }; newLog(keep); render(); return; }
  selDay = meal.date; L = null; location.hash = '#home';
}

function vCalories() {
  const d = load(), x = pdate(selDay);
  let o = `<div class="title"><span class="lbl">Calories · ${DAYS[x.getDay()]}</span><h1>${selDay === today() ? "Today's" : dayName(selDay) + "'s"} <i>intake</i></h1></div>`;
  o += heroCard(d, selDay, true);
  let rows = '';
  for (const [v, l] of SLOTS) {
    const ms = d.meals.filter(m => m.date === selDay && m.slot === v), k = ms.reduce((s, m) => s + m.kcal, 0);
    rows += `<div class="slotrow"><div class="l">${ms.length ? stack(ms.map(m => m.name), 36) : '<span class="dash"></span>'}<div><span class="lbl">${l}</span><b${ms.length ? '' : ' class="mut"'}>${ms.length ? esc(ms.map(m => m.name).join(' + ')) : 'Not logged yet'}</b></div></div>${ms.length ? `<button type="button" data-act="slot" data-v="${v}" style="font-size:14px">${kc(k)}</button>` : `<button type="button" class="mini" data-act="log-slot" data-v="${v}">+ Log</button>`}</div>`;
  }
  o += `<section class="card form">${rows}</section>`;
  // 7 hari sampai hari terpilih
  const t = +d.target || 0, vals = [];
  for (let i = 6; i >= 0; i--) { const ds = addDays(selDay, -i); vals.push([ds, eatenOn(d, ds)]); }
  const max = Math.max(t, ...vals.map(v => v[1]), 1) * 1.1, logged = vals.filter(v => v[1] > 0);
  let bars = '';
  vals.forEach(([ds, v], i) => { const hh = v / max * 110, xx = 14 + i * 46, lab = ds === today() ? 'Today' : DAYS[pdate(ds).getDay()].slice(0, 3);
    bars += `<rect x="${xx}" y="${(130 - hh).toFixed(1)}" width="22" height="${Math.max(hh, v ? 2 : 0).toFixed(1)}" rx="6" fill="${ds === selDay ? '#C23440' : 'rgba(243,239,231,.25)'}"><title>${lab}: ${kc(v)}</title></rect><text x="${xx + 11}" y="150" text-anchor="middle" font-size="10" fill="rgba(243,239,231,.66)" font-family="Geist, sans-serif">${lab}</text>`; });
  if (t > 0) { const ty = 130 - t / max * 110; bars += `<line x1="6" x2="324" y1="${ty.toFixed(1)}" y2="${ty.toFixed(1)}" stroke="#F3EFE7" stroke-width="1" stroke-dasharray="4 4" opacity=".6"/>`; }
  const avg = logged.length ? logged.reduce((s, v) => s + v[1], 0) / logged.length : 0;
  o += `<section class="card chart"><div class="h"><span class="lbl">Last 7 days</span><span class="mut" style="font-size:12px">${logged.length ? 'avg ±' + kc(avg) + ' on days logged' : 'no meals yet'}</span></div><svg viewBox="0 0 330 156" role="img" aria-label="Calories for the last 7 days${t ? ' against a ' + t + ' kcal target' : ''}">${bars}</svg></section>`;
  o += `<button type="button" class="card row-link" data-act="target"><span class="ic">${ico('cal')}</span><span class="t"><b>Daily target</b><small>${t ? kc(t) + ' a day' : 'Not set yet'}${ptOf(d) ? ' · ' + ptOf(d) + ' g protein' : ''}</small></span>${ico('arrow', 18)}</button>`;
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
  const v = view();
  if (v !== 'log') L = null;
  const pill = ['places', 'dishes', 'calories'].includes(v) ? `<button type="button" class="rapill" data-act="roundapp" aria-label="Back to roundapp">${ico('back', 16, 2)}<span>roundapp</span></button>` : '';
  $('#main').innerHTML = pill + { home: vHome, places: vPlaces, log: vLog, dishes: vDishes, calories: vCalories, pick: vPick }[v]();
  document.body.dataset.v = v;
  document.body.classList.toggle('plgrid', v === 'places');
  wide({ home: '.week,.meal', calories: '.chart,.row-link', log: '.fl,.err,.btn' }[v]);
  document.body.classList.toggle('nonav', v === 'pick' || v === 'log');
  document.querySelectorAll('#nav a').forEach(a => a.dataset.v === v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (v === 'log') bindLog();
}

/* ---------- sheet ---------- */
function openSheet(title, html) { const s = $('#sheet'); s.innerHTML = `<div class="sh"><h3 id="sheetTitle">${esc(title)}</h3><button type="button" class="pill" data-act="close">Close</button></div>` + html; s.classList.add('on'); $('#backdrop').classList.add('on'); s.scrollTop = 0; }
function closeSheet() { $('#sheet').classList.remove('on'); $('#backdrop').classList.remove('on'); }
const mealLi = m => `<button type="button" class="li" data-act="edit" data-v="${m.id}">${plate(m.name, 44)}<span><b>${esc(m.name)}</b><small>${esc([slotName(m.slot), m.place, m.portion !== 1 ? '×' + m.portion : '', String(m.time).replace('.', ':')].filter(Boolean).join(' · '))}</small></span><span class="v num">${kc(m.kcal)}</span></button>`;
function sheetSlot(slot) {
  const ms = load().meals.filter(m => m.date === selDay && m.slot === slot);
  openSheet(`${slotName(slot)} · ${dayName(selDay)}`, (ms.length ? `<div>${ms.map(mealLi).join('')}</div>` : '<p class="mut">Nothing logged yet.</p>') + `<button type="button" class="btn pri" data-act="log-slot" data-v="${slot}">Add to ${slotName(slot)}</button>`);
}
function sheetWaiting() {
  const d = load();
  if (!d.pending.length) return openSheet('From Penny', '<p class="mut">No food purchases waiting. Turn on "This is food" when you log a purchase and it shows up here.</p>');
  openSheet('From Penny', `<div>${d.pending.slice().sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time)).map(f => `<button type="button" class="li" data-act="fill" data-v="${f.id}"><span class="ic gold">${ico('wallet')}</span><span><b>${esc(f.merchant || 'Food purchase')}</b><small>${esc(dayName(f.date))} · ${esc(String(f.time).replace('.', ':'))} · ${rp(f.amount)}</small></span><span class="v" style="color:var(--rose)">Add meal</span></button>`).join('')}</div>`);
}
function sheetPlace(key) {
  const p = placesOf(load()).find(x => x.key === key); if (!p) return;
  const g = {}; p.meals.forEach(m => { const k = norm(m.name); (g[k] = g[k] || { name: m.name, n: 0, kcal: m.baseKcal || m.kcal }).n++; });
  openSheet(p.name, `<div class="stats"><span><b>${p.visits.size}</b> visit${p.visits.size === 1 ? '' : 's'}</span>·<span>last ${esc(ago(p.last))}</span>${p.priced ? `·<span>avg <b>${rp(p.spent / p.priced)}</b></span>` : ''}</div>
    <div>${Object.values(g).sort((a, b) => b.n - a.n).map(x => `<button type="button" class="li" data-act="dish" data-v="${esc(norm(x.name))}">${plate(x.name, 44)}<span><b>${esc(x.name)}</b><small>${x.n}× · ${kc(x.kcal)}</small></span><span class="v">›</span></button>`).join('')}</div>
    <button type="button" class="btn pri" data-act="log-place" data-v="${esc(p.name)}">Log a meal here</button>`);
}
function sheetDish(key) {
  const x = load().dishes[key]; if (!x) return;
  openSheet(x.name, `<div style="display:flex;gap:14px;align-items:center">${plate(x.name, 72)}<div class="stats" style="flex-direction:column;align-items:flex-start;gap:4px"><span><b>${kc(x.kcal)}</b> per dish</span><span>Eaten <b>${x.count}×</b> · last ${esc(ago(x.last))}</span>${x.place ? `<span>${esc(x.place)}${x.price ? ' · ' + rp(x.price) : ''}</span>` : ''}</div></div>
    <div class="fl"><span class="lbl">How is it?</span><div class="seg s3" role="group" aria-label="Rating">${RATES.map(([v, l]) => `<button type="button" data-act="d-rate" data-k="${esc(key)}" data-v="${v}" aria-pressed="${x.rating === v}">${l}</button>`).join('')}</div></div>
    <button type="button" class="btn pri" data-act="d-log" data-v="${esc(key)}">Log it again</button>`);
}
function sheetTarget() {
  const d = load();
  openSheet('Daily target', `<p class="mut" style="margin:0">How many calories you aim to eat in a day. roundapp's lobby uses the same number.</p>
    <section class="card form"><label class="fr" for="t-kcal"><span>Target</span><input id="t-kcal" inputmode="numeric" value="${d.target ? nf.format(d.target) : ''}" placeholder="e.g. 2,100"><span class="unit">kcal</span></label><label class="fr" for="t-prot"><span>Protein</span><input id="t-prot" inputmode="numeric" value="${ptOf(d) || ''}" placeholder="e.g. 130"><span class="unit">g</span></label></section>
    <button type="button" class="btn pri" data-act="t-save">Save</button>`);
  const k = $('#t-kcal'); k.addEventListener('input', () => { const v = parseAmt(k.value); k.value = v ? nf.format(v) : ''; }); setTimeout(() => k.focus(), 250);
}

/* ---------- interaksi ---------- */
let tt;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2200); }
function goLog(pre) { newLog(pre); if (location.hash === '#log') render(); else location.hash = '#log'; }
document.addEventListener('click', e => {
  const a = e.target.closest('[data-act]'); if (!a) return;
  const act = a.dataset.act, v = a.dataset.v;
  if (act !== 'log-cancel') e.preventDefault();
  switch (act) {
    case 'roundapp': toRoundapp(); break;
    case 'close': closeSheet(); break;
    case 'day': selDay = v; render(); break;
    case 'wk': { const n = addDays(selDay, +v); selDay = n > today() ? today() : n; render(); break; }
    case 'slot': sheetSlot(v); break;
    case 'log-slot': closeSheet(); goLog({ slot: v, date: selDay, time: selDay === today() ? tstr(new Date()) : ({ breakfast: '07.30', lunch: '12.30', dinner: '19.00', snack: '16.00' })[v] }); break;
    case 'log-place': closeSheet(); goLog({ place: v }); break;
    case 'log-cancel': L = null; break;
    case 'waiting': sheetWaiting(); break;
    case 'fill': { const f = load().pending.find(x => x.id === v); closeSheet(); if (f) goLog({ pendingId: f.id, txId: f.txId, date: f.date, time: f.time, slot: slotFor(f.time), place: f.merchant || '', price: f.amount }); break; }
    case 'edit': { const m = load().meals.find(x => x.id === v); closeSheet(); if (m) goLog({ id: m.id, name: m.name, place: m.place || '', price: m.price || 0, kcal: m.baseKcal || m.kcal, prot: m.baseProtein || 0, portion: m.portion || 1, rating: m.rating || '', date: m.date, time: m.time, slot: m.slot, txId: m.txId }); break; }
    case 'place': sheetPlace(v); break;
    case 'dish': sheetDish(v); break;
    case 'd-rate': write(d => { if (d.dishes[a.dataset.k]) d.dishes[a.dataset.k].rating = v; }); sheetDish(a.dataset.k); render(); break;
    case 'd-log': { const x = load().dishes[v]; closeSheet(); if (x) goLog({ name: x.name, kcal: x.kcal, prot: x.protein || 0, place: x.place || '', price: x.price || 0, rating: x.rating || '' }); break; }
    case 'dfilter': dishFilter = v; render(); break;
    case 'pmode': pickMode = v; pickId = null; pickSeen = []; render(); break;
    case 'pick-again': doPick(load()); render(); break;
    case 'pick-log': { const x = load().dishes[pickId]; if (x) goLog({ name: x.name, kcal: x.kcal, prot: x.protein || 0, place: x.place || '', price: x.price || 0, rating: x.rating || '' }); break; }
    case 'target': sheetTarget(); break;
    case 't-save': { const val = parseAmt($('#t-kcal').value), pv = parseAmt($('#t-prot').value); write(d => { d.target = val; d.ptarget = pv; }); closeSheet(); render(); toast(val ? `Daily target set to ${kc(val)}.` : 'Daily target cleared.'); break; }
    case 'l-dish': { readLog(); const x = load().dishes[v]; if (x) { L.name = x.name; L.kcal = x.kcal; L.prot = x.protein || 0; if (!L.place && x.place) L.place = x.place; if (!L.price && x.price) L.price = x.price; if (!L.rating) L.rating = x.rating || ''; } render(); break; }
    case 'l-place': readLog(); L.place = v; render(); break;
    case 'l-por': readLog(); L.portion = +v; render(); break;
    case 'l-prot': readLog(); L.prot = (L.prot || 0) + +v; render(); break;
    case 'l-prot0': readLog(); L.prot = 0; render(); break;
    case 'l-slot': readLog(); L.slot = v; render(); break;
    case 'l-rate': readLog(); L.rating = L.rating === v ? '' : v; render(); break;
    case 'l-save': saveLog(false); break;
    case 'l-more': saveLog(true); break;
    case 'l-del': { const id = L.id; write(d => { d.meals = d.meals.filter(x => x.id !== id); }); L = null; toast('Meal deleted.'); location.hash = '#home'; break; }
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });
window.addEventListener('hashchange', () => { closeSheet(); render(); window.scrollTo(0, 0); });
// data bisa berubah dari roundapp (catat makan dari lobi)
window.addEventListener('storage', e => { if ((e.key === KEY || e.key === null) && view() !== 'log' && !$('#sheet').classList.contains('on')) render(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && view() !== 'log' && !$('#sheet').classList.contains('on')) render(); });
if (EMBED) {
  let sx = null, sy = 0;
  document.addEventListener('touchstart', e => { const t = e.touches[0]; sx = t.clientX < 24 && !$('#sheet').classList.contains('on') && ['home', 'places', 'dishes', 'calories'].includes(view()) ? t.clientX : null; sy = t.clientY; }, { passive: true });
  document.addEventListener('touchend', e => { if (sx === null) return; const t = e.changedTouches[0]; if (t.clientX - sx > 70 && Math.abs(t.clientY - sy) < 60) toRoundapp(); sx = null; }, { passive: true });
}
render();
})();
