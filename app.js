/* roundapp — lobi super app pribadi Fathur.
   Tahap 1: hanya MEMBACA data Penny (localStorage 'arus.v2', alamat dasar sama: fathurhmnism.github.io).
   Sejak Penny 2.4.0, roundapp boleh MENAMBAH transaksi ke data Penny (form Log). Penulisan selalu:
   baca ulang data terbaru -> tambah satu transaksi -> simpan, supaya tidak menimpa perubahan lain.
   Penny 2.4.0 membaca ulang data saat dibuka lagi dan menggabungkan tambahan dari luar sebelum menyimpan.
   Pengaturan roundapp sendiri disimpan di 'roundapp.v1'; antrean makanan untuk Shell di 'shell.v1'. */
(function () {
'use strict';
const PENNY_KEY = 'arus.v2';
const OWN_KEY = 'roundapp.v1';
const $ = s => document.querySelector(s);
const nf = new Intl.NumberFormat('en-US');
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const pad = n => String(n).padStart(2, '0');
const dstr = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const rp = n => (n < 0 ? '−' : '') + 'Rp' + nf.format(Math.round(Math.abs(n)));

const ICON = {
  wallet: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#E2C68E" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18"/></svg>',
  plate: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FF9B8A" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.5"/></svg>',
  check: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#9DB9FF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12l5 5 11-11"/></svg>'
};

/* ---------- data ---------- */
function readPenny() {
  try { const r = localStorage.getItem(PENNY_KEY); if (!r) return null; const d = JSON.parse(r); return d && d.accounts && d.transactions ? d : null; }
  catch (e) { return null; }
}
function readOwn() { try { return JSON.parse(localStorage.getItem(OWN_KEY)) || {}; } catch (e) { return {}; } }
function saveOwn(o) { try { localStorage.setItem(OWN_KEY, JSON.stringify(o)); } catch (e) { /* abaikan */ } }

/* Rumus disalin dari Penny v2.3.0 (app.js) supaya angkanya sama persis. */
function calc(S) {
  const addMonth = (m, d) => { let y = +m.slice(0, 4), mo = +m.slice(5) + d; while (mo > 12) { mo -= 12; y++; } while (mo < 1) { mo += 12; y--; } return y + '-' + pad(mo); };
  const cycleDay = Math.min(28, Math.max(1, +S.cycleDay || 1));
  const periodOf = s => +s.slice(8, 10) >= cycleDay ? s.slice(0, 7) : addMonth(s.slice(0, 7), -1);
  const periodStart = m => new Date(+m.slice(0, 4), +m.slice(5) - 1, cycleDay);
  const spent = f => { let s = 0; for (const t of S.transactions) if (t.type === 'expense' && !t.debt && f(t)) s += t.amount; return s; };
  const accountValue = a => {
    let b = a.initial || 0;
    for (const t of S.transactions) {
      if (t.accountId === a.id) b += t.type === 'income' ? t.amount : -t.amount;
      if (t.type === 'transfer' && t.toId === a.id) b += t.amount;
    }
    return b;
  };
  const wallet = S.accounts.filter(a => a.kind === 'bank' || a.kind === 'ewallet').reduce((s, a) => s + accountValue(a), 0);
  const td = dstr(new Date()), m = periodOf(td), now = new Date();
  const ps = periodStart(m), next = new Date(ps.getFullYear(), ps.getMonth() + 1, ps.getDate()), t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const left = Math.max(1, Math.round((next - t0) / 864e5));
  const before = spent(t => periodOf(t.date) === m && t.date < td), todaySpent = spent(t => t.date === td);
  const budget = +S.budget || 0;
  const allowance = budget > 0 ? Math.max(0, (budget - before) / left) : 0;
  const inbox = (S.inbox || []).filter(x => x.status === 'pending').length;
  return { wallet, todaySpent, allowance, budget, inbox };
}

/* ---------- render ---------- */
const own = readOwn();
let hidden = false;
function greet() {
  const h = new Date().getHours();
  return h < 11 ? 'Good morning' : h < 15 ? 'Good afternoon' : h < 19 ? 'Good evening' : 'Good night';
}
function render() {
  const now = new Date();
  $('#date').textContent = `${DAYS[now.getDay()]}, ${MONTHS[now.getMonth()]} ${now.getDate()}`;
  const S = readPenny();
  const name = (S && S.name) || 'Fathur';
  $('#greet').textContent = `${greet()}, ${name}`;
  if (!S) {
    $('#bal').textContent = 'Set up Penny';
    $('#spent').textContent = '—'; $('#spentsub').textContent = 'No Penny data on this device';
    $('#foryou').innerHTML = `<section class="card glass fy"><span class="t">No Penny data here yet</span><span class="sub">Open Penny to set it up, or restore your Penny backup there.</span><button class="btn" type="button" data-mod="penny" data-view="beranda">Open Penny</button></section>`;
    return;
  }
  hidden = typeof own.hide === 'boolean' ? own.hide : !!S.hideWealth;
  const c = calc(S);
  $('#bal').textContent = hidden ? 'Rp •••' : rp(c.wallet);
  const hb = $('#hide'); hb.setAttribute('aria-pressed', String(hidden)); hb.setAttribute('aria-label', hidden ? 'Show balance' : 'Hide balance');
  $('#spent').textContent = rp(c.todaySpent);
  const bar = $('#spentbar');
  if (c.budget > 0) {
    const p = c.allowance > 0 ? c.todaySpent / c.allowance : (c.todaySpent > 0 ? 1 : 0);
    bar.style.width = Math.min(100, Math.round(p * 100)) + '%'; bar.classList.toggle('over', p > 1);
    const rest = c.allowance - c.todaySpent;
    $('#spentsub').textContent = rest >= 0 ? `${rp(rest)} left today` : `${rp(-rest)} over today's allowance`;
  } else { bar.style.width = '0'; $('#spentsub').textContent = 'No budget set in Penny'; }
  $('#foryou').innerHTML = c.inbox > 0
    ? `<section class="card glass fy"><div><span class="t">${c.inbox} transaction${c.inbox > 1 ? 's' : ''} waiting in Penny</span><span class="sub">From your bank and e-wallet notifications</span></div><button class="btn" type="button" data-mod="penny" data-view="kotak">Review inbox</button></section>`
    : `<section class="card glass row"><div><span class="t">You're all caught up</span><span class="sub">Nothing waiting in Penny's inbox</span></div><span class="tag">Penny</span></section>`;
}


/* ---------- form Log (uang) — meniru form "New transaction" Penny 2.4.0 ---------- */
const SHELL_KEY = 'shell.v1';
const esc = x => String(x == null ? '' : x).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const parseAmt = x => { const n = parseInt(String(x).replace(/\D/g, ''), 10); return isNaN(n) ? 0 : n; };
const norm = x => String(x || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const tstr = d => pad(d.getHours()) + '.' + pad(d.getMinutes());
let F = null, P = null; // F = isi form, P = salinan data Penny untuk pilihan akun & kategori
const liveAccs = () => P.accounts.filter(a => a.kind !== 'tunai');
const catOf = id => P.categories.find(c => c.id === id);
function suggestCats(merchant, kind) {
  const list = P.categories.filter(c => c.kind === kind), out = [], m = norm(merchant), mm = P.merchantMap || {};
  if (m && mm[m] && catOf(mm[m]) && catOf(mm[m]).kind === kind) out.push(mm[m]);
  for (const c of list) for (const kw of (c.kw || [])) { const w = norm(kw); if (w && (' ' + m + ' ').includes(' ' + w)) { if (!out.includes(c.id)) out.push(c.id); break; } }
  const freq = {}; for (const tx of P.transactions.slice(-200)) if (tx.categoryId && catOf(tx.categoryId) && catOf(tx.categoryId).kind === kind) freq[tx.categoryId] = (freq[tx.categoryId] || 0) + 1;
  Object.keys(freq).sort((a, b) => freq[b] - freq[a]).forEach(id => { if (!out.includes(id)) out.push(id); });
  list.forEach(c => { if (!out.includes(c.id)) out.push(c.id); });
  return out;
}
function openSheet(title, html) {
  const sh = $('#sheet');
  sh.innerHTML = `<div class="hd"><h3 id="sheetTitle">${esc(title)}</h3><button class="pill" type="button" data-act="close">Close</button></div>` + html;
  sh.classList.add('on'); $('#backdrop').classList.add('on'); sh.scrollTop = 0;
}
function closeSheet() { $('#sheet').classList.remove('on'); $('#backdrop').classList.remove('on'); F = null; }
function chooser() {
  openSheet('Add', `<div class="choose">
    <button type="button" data-act="expense"><span class="ic" style="background:rgba(201,169,110,.2)">${ICON.wallet}</span><span><b>Money</b><small>Expense, income or transfer · Penny</small></span></button>
    <button type="button" data-soon="Logging a meal"><span class="ic" style="background:rgba(232,54,30,.2)">${ICON.plate}</span><span><b>Meal</b><small>Dish & calories · Shell · coming next</small></span></button>
    <button type="button" data-soon="Adding a task"><span class="ic" style="background:rgba(79,140,255,.2)">${ICON.check}</span><span><b>Task</b><small>To-do, reminder & repeat · Tasks · coming soon</small></span></button>
  </div>`);
}
function expenseForm() {
  P = readPenny();
  if (!P) { closeSheet(); toast('Open Penny once on this phone first.'); return; }
  const n = new Date(), last = P.accounts.find(a => a.id === P.lastAccount && a.kind !== 'tunai');
  F = { type: 'expense', amount: 0, date: dstr(n), time: tstr(n), accountId: (last || liveAccs()[0] || {}).id, toId: null, categoryId: null, merchant: '', note: '', food: false };
  renderForm(true);
}
function readForm() {
  const g = id => { const e = document.getElementById(id); return e ? e.value : undefined; };
  if (g('f-amt') !== undefined) F.amount = parseAmt(g('f-amt'));
  if (g('f-date')) F.date = g('f-date'); if (g('f-time')) F.time = g('f-time').replace(':', '.');
  if (g('f-merchant') !== undefined) F.merchant = g('f-merchant').trim(); if (g('f-note') !== undefined) F.note = g('f-note').trim();
}
function renderForm(focus) {
  const ty = F.type, accs = liveAccs().filter(a => ty === 'transfer' || a.kind !== 'investasi');
  let h = `<div class="seg" role="group" aria-label="Type">${[['expense', 'Expense'], ['income', 'Income'], ['transfer', 'Transfer']].map(([v, l]) => `<button type="button" data-act="f-type" data-v="${v}" aria-pressed="${ty === v}">${l}</button>`).join('')}</div>
    <div class="amtin"><span>Rp</span><input id="f-amt" inputmode="numeric" placeholder="0" autocomplete="off" aria-label="Amount" value="${F.amount ? nf.format(F.amount) : ''}"></div>
    <div class="flab">${ty === 'income' ? 'To' : 'From'}</div><div class="chips">${accs.map(a => `<button type="button" data-act="f-acc" data-v="${a.id}" aria-pressed="${F.accountId === a.id}">${esc(a.name)}</button>`).join('')}</div>`;
  if (ty === 'transfer') h += `<div class="flab">To</div><div class="chips">${liveAccs().filter(a => a.id !== F.accountId).map(a => `<button type="button" data-act="f-to" data-v="${a.id}" aria-pressed="${F.toId === a.id}">${esc(a.name)}</button>`).join('')}</div>`;
  else {
    if (F.categoryId && (!catOf(F.categoryId) || catOf(F.categoryId).kind !== ty)) F.categoryId = null;
    h += `<div class="flab">Category</div><div class="chips">${suggestCats(F.merchant, ty).map(id => `<button type="button" data-act="f-cat" data-v="${id}" aria-pressed="${F.categoryId === id}">${esc(catOf(id).name)}</button>`).join('')}</div>
      <label class="fld" for="f-merchant">${ty === 'income' ? 'From' : 'Merchant / place'} (optional)<input id="f-merchant" maxlength="40" value="${esc(F.merchant)}" placeholder="${ty === 'income' ? 'e.g. Office' : 'e.g. Kopi Kenangan'}"></label>`;
  }
  h += `<div class="row2"><label class="fld" for="f-date">Date<input type="date" id="f-date" value="${esc(F.date)}" max="${dstr(new Date())}"></label><label class="fld" for="f-time">Time<input type="time" id="f-time" value="${esc(F.time.replace('.', ':'))}"></label></div>
    <label class="fld" for="f-note">Note (optional)<input id="f-note" maxlength="80" value="${esc(F.note)}"></label>`;
  if (ty === 'expense') h += `<div class="toggle"><span><b>This is food</b><small>Waits in Shell so you can add what you ate</small></span><button type="button" class="sw" role="switch" aria-checked="${F.food}" aria-label="This is food" data-act="f-food"></button></div>`;
  h += `<p class="ferr" id="f-err" role="alert"></p><button type="button" class="save" data-act="f-save">Save</button>`;
  openSheet('New transaction', h);
  const a = $('#f-amt'); a.addEventListener('input', () => { const v = parseAmt(a.value); a.value = v ? nf.format(v) : ''; });
  const m = $('#f-merchant'); if (m) m.addEventListener('change', () => { readForm(); if (!F.categoryId && (P.merchantMap || {})[norm(F.merchant)]) { F.categoryId = suggestCats(F.merchant, F.type)[0]; renderForm(); } });
  if (focus) setTimeout(() => a.focus(), 250);
}
function saveForm() {
  readForm(); const e = $('#f-err');
  if (!(F.amount > 0)) return e.textContent = 'Please enter an amount.';
  if (!P.accounts.find(a => a.id === F.accountId)) return e.textContent = 'Please choose an account.';
  if (F.type === 'transfer' && (!F.toId || F.toId === F.accountId)) return e.textContent = 'Please choose a different destination account.';
  if (F.type !== 'transfer' && !F.categoryId) return e.textContent = 'Please choose a category.';
  const t = { id: uid(), date: F.date, time: F.time, type: F.type, amount: F.amount, accountId: F.accountId, note: F.note || '', source: 'roundapp', created: Date.now() };
  if (F.type === 'transfer') t.toId = F.toId; else { t.categoryId = F.categoryId; t.merchant = F.merchant || ''; }
  // tulis: baca ulang data terbaru, tambah satu transaksi, simpan
  let fresh; try { fresh = JSON.parse(localStorage.getItem(PENNY_KEY)); } catch (x) { fresh = null; }
  if (!fresh || !fresh.transactions) return e.textContent = 'Could not read Penny data. Nothing was saved.';
  fresh.transactions.push(t); fresh.lastAccount = t.accountId;
  const mk = norm(t.merchant); if (mk && t.categoryId) { fresh.merchantMap = fresh.merchantMap || {}; fresh.merchantMap[mk] = t.categoryId; }
  try { localStorage.setItem(PENNY_KEY, JSON.stringify(fresh)); } catch (x) { return e.textContent = 'Could not save. Is your phone storage full?'; }
  if (F.food && t.type === 'expense') {
    let sh; try { sh = JSON.parse(localStorage.getItem(SHELL_KEY)) || {}; } catch (x) { sh = {}; }
    sh.v = 1; sh.pending = sh.pending || []; sh.pending.push({ id: uid(), txId: t.id, date: t.date, time: t.time, merchant: t.merchant, amount: t.amount, created: Date.now() });
    try { localStorage.setItem(SHELL_KEY, JSON.stringify(sh)); } catch (x) { /* transaksi tetap tersimpan */ }
  }
  const what = t.type === 'transfer' ? 'Transfer' : (t.merchant || (catOf(t.categoryId) || {}).name || 'Transaction');
  closeSheet(); render(); toast(`Saved to Penny: ${what} · ${rp(t.amount)}`);
}
function formClick(el) {
  const act = el.dataset.act, v = el.dataset.v;
  if (act === 'f-type') { readForm(); F.type = v; if (v === 'transfer') F.food = false; renderForm(); }
  else if (act === 'f-acc') { readForm(); F.accountId = v; if (F.toId === v) F.toId = null; renderForm(); }
  else if (act === 'f-to') { readForm(); F.toId = v; renderForm(); }
  else if (act === 'f-cat') { readForm(); F.categoryId = v; renderForm(); }
  else if (act === 'f-food') { F.food = !F.food; el.setAttribute('aria-checked', String(F.food)); }
  else if (act === 'f-save') saveForm();
}


/* ---------- modul di dalam roundapp (satu link) ----------
   Penny dimuat di iframe beralamat sama (../arus/), jadi datanya satu tempat dengan roundapp.
   Alamat roundapp mencatat modul yang terbuka (#penny/budget) supaya muat ulang tetap di tempat. */
const MODS = { penny: { src: '../arus/', title: 'Penny' } };
const modEl = $('#mod'), frame = $('#modFrame');
let curMod = null, closeT = null;
function openMod(name, view, rawHash) {
  const m = MODS[name]; if (!m) return;
  clearTimeout(closeT); closeSheet();
  const target = rawHash || view || 'beranda';
  if (frame.dataset.mod !== name || !frame.src) {
    modEl.classList.remove('ready');
    frame.dataset.mod = name; frame.title = m.title;
    const t0 = Date.now();
    frame.onload = () => setTimeout(() => modEl.classList.add('ready'), Math.max(0, 450 - (Date.now() - t0)));
    frame.src = m.src + '#' + target;
  } else {
    try { if (frame.contentWindow.location.hash !== '#' + target) frame.contentWindow.location.hash = target; } catch (e) { frame.src = m.src + '#' + target; }
  }
  curMod = name;
  history.replaceState(null, '', location.pathname + location.search + '#' + name + (view ? '/' + view : ''));
  lobbyY = window.scrollY;
  modEl.classList.remove('closing'); modEl.setAttribute('aria-hidden', 'false');
  document.body.classList.add('in-mod');
  requestAnimationFrame(() => modEl.classList.add('on'));
  setTimeout(() => { if (curMod) document.body.classList.add('mod-done'); }, 400);
}
let lobbyY = 0;
function closeMod() {
  if (!curMod) return;
  curMod = null;
  history.replaceState(null, '', location.pathname + location.search);
  document.body.classList.remove('mod-done');
  window.scrollTo(0, lobbyY);
  render();
  modEl.classList.add('closing'); modEl.classList.remove('on'); modEl.setAttribute('aria-hidden', 'true');
  requestAnimationFrame(() => document.body.classList.remove('in-mod'));
  closeT = setTimeout(() => modEl.classList.remove('closing'), 420);
}
window.addEventListener('message', e => {
  if (e.origin !== location.origin || !e.data) return;
  if (e.data.type === 'roundapp:back') closeMod();
});
function routeFromHash() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (/^inbox=/.test(location.hash.slice(1))) { openMod('penny', 'kotak', location.hash.slice(1)); history.replaceState(null, '', location.pathname + '#penny/kotak'); return; }
  const [name, view] = h.split('/');
  if (MODS[name]) openMod(name, view);
}

/* ---------- interaksi ---------- */
let tt;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2200); }
document.addEventListener('click', e => {
  const s = e.target.closest('[data-soon]');
  if (s) { toast(`${s.dataset.soon} is coming soon.`); return; }
  const md = e.target.closest('[data-mod]');
  if (md) { e.preventDefault(); openMod(md.dataset.mod, md.dataset.view); return; }
  if (e.target.closest('#hide')) { own.hide = !hidden; saveOwn(own); render(); return; }
  const a = e.target.closest('[data-act]'); if (!a) return;
  const act = a.dataset.act;
  if (act === 'close') closeSheet();
  else if (act === 'add') chooser();
  else if (act === 'expense') expenseForm();
  else if (act.startsWith('f-') && F) formClick(a);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if ($('#sheet').classList.contains('on')) closeSheet(); else closeMod(); } });
document.addEventListener('visibilitychange', () => { if (!document.hidden && !curMod) render(); });
window.addEventListener('storage', e => { if (!curMod && (e.key === PENNY_KEY || e.key === null)) render(); });
window.addEventListener('pageshow', render);

/* ---------- splash: sekali per sesi ---------- */
const splash = $('#splash');
let seen = false; try { seen = sessionStorage.getItem('roundapp.splash') === '1'; sessionStorage.setItem('roundapp.splash', '1'); } catch (e) { /* abaikan */ }
if (seen || /^#(penny|inbox=)/.test(location.hash)) splash.remove();
else setTimeout(() => { splash.classList.add('out'); setTimeout(() => splash.remove(), 500); }, 1200);

render();
routeFromHash();
})();
