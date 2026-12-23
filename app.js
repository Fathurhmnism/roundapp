/* roundapp — lobi super app pribadi.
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
function renderHome() {
  const now = new Date();
  $('#date').textContent = `${DAYS[now.getDay()]}, ${MONTHS[now.getMonth()]} ${now.getDate()}`;
  const S = readPenny();
  const name = (S && S.name) || '';
  $('#greet').textContent = name ? `${greet()}, ${name}` : greet();
  if (!S) {
    $('#bal').textContent = 'Set up Penny';
    $('#spent').textContent = '—'; $('#spentsub').textContent = 'No Penny data on this device';
    $('#foryou').innerHTML = `<section class="card glass fy"><span class="t">No Penny data here yet</span><span class="sub">Open Penny to set it up, or restore your Penny backup there.</span><button class="btn" type="button" data-mod="penny" data-view="beranda">Open Penny</button></section>`;
    renderKcal(); renderTasksCard(); renderRep(); return;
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
  renderKcal();
  renderForYou(c.inbox);
  renderTasksCard();
  renderRep();
}


/* ---------- form Log (uang) — meniru form "New transaction" Penny 2.4.0 ---------- */
const SHELL_KEY = 'shell.v1';
const esc = x => String(x == null ? '' : x).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const parseAmt = x => { const n = parseInt(String(x).replace(/\D/g, ''), 10); return isNaN(n) ? 0 : n; };
const norm = x => String(x || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const tstr = d => pad(d.getHours()) + '.' + pad(d.getMinutes());
let F = null, P = null, M = null; // F = isi form, P = salinan data Penny untuk pilihan akun & kategori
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
function closeSheet() { $('#sheet').classList.remove('on'); $('#backdrop').classList.remove('on'); F = null; M = null; }
function chooser() {
  openSheet('Add', `<div class="choose">
    <button type="button" data-act="expense"><span class="ic" style="background:rgba(201,169,110,.2)">${ICON.wallet}</span><span><b>Money</b><small>Expense, income or transfer · Penny</small></span></button>
    <button type="button" data-act="meal"><span class="ic" style="background:rgba(232,54,30,.2)">${ICON.plate}</span><span><b>Meal</b><small>Dish & calories · Shell</small></span></button>
    <button type="button" data-mod="tasks" data-view="new?from=roundapp"><span class="ic" style="background:rgba(79,140,255,.2)">${ICON.check}</span><span><b>Task</b><small>To-do, reminder, repeat & subtasks · Tasks</small></span></button>
  </div>`);
}
function expenseForm(pre) {
  P = readPenny();
  if (!P) { closeSheet(); toast('Open Penny once on this phone first.'); return; }
  const n = new Date(), last = P.accounts.find(a => a.id === P.lastAccount && a.kind !== 'tunai');
  F = Object.assign({ type: 'expense', amount: 0, date: dstr(n), time: tstr(n), accountId: (last || liveAccs()[0] || {}).id, toId: null, categoryId: null, merchant: '', note: '', food: false }, pre || {});
  renderForm(!pre);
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
  const t = { id: uid(), date: F.date, time: F.time, type: F.type, amount: F.amount, accountId: F.accountId, note: F.note || '', source: F.fromInbox ? 'notif' : 'roundapp', created: Date.now() };
  if (F.rawKey) t.rawKey = F.rawKey;
  if (F.type === 'transfer') t.toId = F.toId; else { t.categoryId = F.categoryId; t.merchant = F.merchant || ''; }
  // tulis: baca ulang data terbaru, tambah satu transaksi, simpan
  let fresh; try { fresh = JSON.parse(localStorage.getItem(PENNY_KEY)); } catch (x) { fresh = null; }
  if (!fresh || !fresh.transactions) return e.textContent = 'Could not read Penny data. Nothing was saved.';
  fresh.transactions.push(t); fresh.lastAccount = t.accountId;
  if (F.fromInbox) fresh.inbox = (fresh.inbox || []).filter(x => x.id !== F.fromInbox && x.id !== F.pairId);
  const mk = norm(t.merchant); if (mk && t.categoryId) { fresh.merchantMap = fresh.merchantMap || {}; fresh.merchantMap[mk] = t.categoryId; }
  try { localStorage.setItem(PENNY_KEY, JSON.stringify(fresh)); } catch (x) { return e.textContent = 'Could not save. Is your phone storage full?'; }
  if (F.food && t.type === 'expense') {
    let sh; try { sh = JSON.parse(localStorage.getItem(SHELL_KEY)) || {}; } catch (x) { sh = {}; }
    sh.v = 1; sh.pending = sh.pending || []; sh.pending.push({ id: uid(), txId: t.id, date: t.date, time: t.time, merchant: t.merchant, amount: t.amount, created: Date.now() });
    try { localStorage.setItem(SHELL_KEY, JSON.stringify(sh)); } catch (x) { /* transaksi tetap tersimpan */ }
  }
  const what = t.type === 'transfer' ? 'Transfer' : (t.merchant || (catOf(t.categoryId) || {}).name || 'Transaction');
  const wasInbox = !!F.fromInbox;
  closeSheet(); render(); toast(wasInbox ? `Saved: ${what} · ${rp(t.amount)}` : `Saved to Penny: ${what} · ${rp(t.amount)}`);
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


/* ---------- Shell: data makan (shell.v1) ----------
   { v:1, pending:[pembelian makanan dari Penny], meals:[{id,date,time,slot,name,kcal,baseKcal,portion,txId,created}],
     dishes:{ kunci: {name,kcal,count,last} }, target: kcal per hari } */
function readShell() {
  let d; try { d = JSON.parse(localStorage.getItem(SHELL_KEY)) || {}; } catch (e) { d = {}; }
  d.v = 1; d.pending = d.pending || []; d.meals = d.meals || []; d.dishes = d.dishes || {}; return d;
}
function writeShell(fn) { const d = readShell(); fn(d); try { localStorage.setItem(SHELL_KEY, JSON.stringify(d)); return true; } catch (e) { toast('Could not save. Is your phone storage full?'); return false; } }
const kc = n => nf.format(Math.round(n)) + ' kcal';
const SLOTS = [['breakfast', 'Breakfast'], ['lunch', 'Lunch'], ['dinner', 'Dinner'], ['snack', 'Snack']];
const slotName = v => (SLOTS.find(x => x[0] === v) || [0, 'Meal'])[1];
const slotFor = time => { const h = +String(time).slice(0, 2); return h < 10 ? 'breakfast' : h < 15 ? 'lunch' : h >= 17 && h < 22 ? 'dinner' : 'snack'; };
const eatenOn = (sh, d) => sh.meals.filter(m => m.date === d).reduce((s, m) => s + (m.kcal || 0), 0);
const protOn = (sh, d) => sh.meals.filter(m => m.date === d).reduce((s, m) => s + (m.protein || 0), 0);
const ptOf = sh => sh.ptarget == null ? 0 : +sh.ptarget || 0;
// protein: perkiraan cepat per porsi lauk (sama dengan Shell)
const PROT = [['Egg', 6], ['Chicken 100 g', 31], ['Fish 100 g', 22], ['Tempeh 100 g', 19], ['Tofu 100 g', 8], ['Milk 250 ml', 8], ['Greek yogurt', 15], ['Whey scoop', 24]];

function renderKcal() {
  const sh = readShell(), eaten = eatenOn(sh, dstr(new Date())), target = +sh.target || 0, bar = $('#kcalbar');
  if (target > 0) {
    const left = target - eaten;
    $('#kcallbl').textContent = 'Calories left · Shell';
    $('#kcal').textContent = left >= 0 ? kc(left) : kc(-left) + ' over';
    bar.style.width = Math.min(100, Math.round(eaten / target * 100)) + '%'; bar.classList.toggle('over', eaten > target);
    const pt = ptOf(sh);
    $('#kcalsub').textContent = `${nf.format(eaten)} of ${nf.format(target)} eaten${pt ? ` · ${nf.format(protOn(sh, dstr(new Date())))}/${pt} g protein` : ''}`;
  } else {
    $('#kcallbl').textContent = 'Calories today · Shell';
    $('#kcal').textContent = kc(eaten); bar.style.width = '0';
    $('#kcalsub').textContent = 'Set a daily target in Profile';
  }
}
function pennyPending(S) { return S ? (S.inbox || []).filter(x => x.status === 'pending') : []; }
function counts() { const S = readPenny(), sh = readShell(); return { money: pennyPending(S).length, food: sh.pending.length }; }
function renderForYou() {
  const n = counts(); let h = '';
  if (n.money) h += `<section class="card glass fy"><div><span class="t">${n.money} transaction${n.money > 1 ? 's' : ''} to review</span><span class="sub">From your bank and e-wallet notifications</span></div><button class="btn" type="button" data-go="inbox">Review</button></section>`;
  if (n.food) h += `<section class="card glass fy"><div><span class="t">${n.food} food purchase${n.food > 1 ? 's' : ''} to fill in</span><span class="sub">Add what you ate so your calories stay right</span></div><button class="btn" type="button" data-go="inbox">Add meals</button></section>`;
  if (!h) h = `<section class="card glass row"><div><span class="t">You're all caught up</span><span class="sub">Nothing waiting in your inbox</span></div></section>`;
  $('#foryou').innerHTML = h;
}
function renderBadges() {
  const n = counts(), tot = n.money + n.food;
  const dk = $('.dk-inbox'); dk.dataset.n = tot > 99 ? '99+' : tot || ''; const sn = $('.s-inbox'); if (sn) sn.dataset.n = dk.dataset.n; dk.setAttribute('aria-label', tot ? `Inbox, ${tot} waiting` : 'Inbox');
  const b = $('#bell'); b.classList.toggle('dot', n.food > 0 || dueTasks().length > 0);
  const S = readPenny(); $('#avatar').textContent = ((S && S.name) || 'R').trim().charAt(0).toUpperCase();
}

/* ---------- Tasks (tasks.v1) — dibaca & dicentang dari lobi; detail di modul Tasks ---------- */
const TASKS_KEY = 'tasks.v1';
function readTasks() { let d; try { d = JSON.parse(localStorage.getItem(TASKS_KEY)) || {}; } catch (e) { d = {}; } d.tasks = d.tasks || []; d.lists = d.lists && d.lists.length ? d.lists : [{ id: 'inbox', name: 'Inbox', color: '#9DB9FF' }]; return d; }
const tSort = l => l.slice().sort((a, b) => (a.date || '9999').localeCompare(b.date || '9999') || (a.time || '99').localeCompare(b.time || '99') || (b.priority || 0) - (a.priority || 0));
function dueTasks() { const t = dstr(new Date()), d = readTasks(); return tSort(d.tasks.filter(x => !x.done && x.date && x.date <= t)); }
function nextRepeat(date, rule) {
  const add = (s, n) => { const x = new Date(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)); x.setDate(x.getDate() + n); return dstr(x); };
  if (rule === 'daily') return add(date, 1); if (rule === 'weekly') return add(date, 7);
  if (rule === 'weekdays') { let n = add(date, 1); while ([0, 6].includes(new Date(+n.slice(0, 4), +n.slice(5, 7) - 1, +n.slice(8, 10)).getDay())) n = add(n, 1); return n; }
  if (rule === 'monthly') { const x = new Date(+date.slice(0, 4), +date.slice(5, 7) - 1, +date.slice(8, 10)), day = x.getDate(), m = new Date(x.getFullYear(), x.getMonth() + 1, 1), last = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate(); m.setDate(Math.min(day, last)); return dstr(m); }
  return date;
}
function taskAlert(t) { if (t.remind == null || !t.date) return null; const [h, m] = (t.time || '09:00').split(':').map(Number), x = new Date(+t.date.slice(0, 4), +t.date.slice(5, 7) - 1, +t.date.slice(8, 10), h, m); return new Date(x.getTime() - t.remind * 60000); }
function completeTask(id) {
  let d = readTasks(), t = d.tasks.find(x => x.id === id), msg = 'Done.', resend = null; if (!t) return;
  const today = dstr(new Date());
  if (t.repeat && t.repeat !== 'none') {
    d.tasks.push(Object.assign(JSON.parse(JSON.stringify(t)), { id: uid(), done: true, doneAt: Date.now(), repeatOf: t.id, repeat: 'none', remind: null }));
    let n = nextRepeat(t.date || today, t.repeat); while (n < today) n = nextRepeat(n, t.repeat);
    t.date = n; t.subs = (t.subs || []).map(s => Object.assign({}, s, { done: false })); msg = `Done. Next one ${n === nextRepeat(today, 'daily') ? 'tomorrow' : 'on ' + n}.`;
    if (t.remind != null && d.reminders) resend = JSON.parse(JSON.stringify(t));
  } else { t.done = true; t.doneAt = Date.now(); }
  try { localStorage.setItem(TASKS_KEY, JSON.stringify(d)); } catch (e) { toast('Could not save.'); return; }
  render(); toast(msg);
  if (resend && taskAlert(resend) > new Date()) { const at = taskAlert(resend), list = (d.lists.find(l => l.id === resend.listId) || d.lists[0]).name;
    const txt = JSON.stringify({ title: resend.title, alert: `${dstr(at)} ${pad(at.getHours())}:${pad(at.getMinutes())}`, notes: list });
    setTimeout(() => { location.href = `shortcuts://run-shortcut?name=${encodeURIComponent('roundapp reminder')}&input=text&text=${encodeURIComponent(txt)}`; }, 600); }
}
function taskLine(t, d) {
  const late = t.date < dstr(new Date()), l = d.lists.find(x => x.id === t.listId) || d.lists[0], ns = (t.subs || []).length;
  const meta = [late ? 'Overdue' : t.time ? t.time : 'Today', l.name, ns ? `${(t.subs || []).filter(s => s.done).length}/${ns}` : ''].filter(Boolean).join(' · ');
  return `<div class="tk"><button type="button" class="tck p${t.priority || 0}" role="checkbox" aria-checked="false" aria-label="Complete: ${esc(t.title)}" data-act="tk-done" data-id="${t.id}"></button><button type="button" class="tkb" data-mod="${t.link ? esc(t.link.mod) : 'tasks'}" data-view="${t.link ? esc(t.link.view) : 'edit/' + t.id}"><b>${esc(t.title)}</b><small class="${late ? 'late' : ''}">${esc(meta)}</small></button></div>`;
}
function renderTasksCard() {
  const d = readTasks(), due = dueTasks(), el = $('#todaytasks');
  if (!el) return;
  if (!due.length) { el.innerHTML = `<section class="card glass row"><div><span class="t">Today's tasks</span><span class="sub">Nothing due today</span></div><button type="button" class="pill" data-mod="tasks" data-view="new?from=roundapp">+ Task</button></section>`; return; }
  el.innerHTML = `<section class="card glass tasks"><div class="tk-h"><span class="t">Today's tasks</span><button type="button" class="pill" data-mod="tasks" data-view="today">See all ${due.length}</button></div>${due.slice(0, 4).map(t => taskLine(t, d)).join('')}</section>`;
}

/* ---------- Rep (rep.v1) — kartu latihan hari ini; detail & centang set di modul Rep ---------- */
function renderRep() {
  const el = $('#todayrep'); if (!el) return;
  let d; try { d = JSON.parse(localStorage.getItem('rep.v1')) || {}; } catch (e) { d = {}; }
  const td = dstr(new Date()), L = (d.log || {})[td] || {}, P = window.REP_PROGRAM.of(d), dow = new Date().getDay(), k = P.sessions[L.s] ? L.s : P.dayplan[dow], REP = P.sessions[k];
  const wk = Math.min(4, Math.max(1, Math.floor((new Date(+td.slice(0, 4), +td.slice(5, 7) - 1, +td.slice(8, 10)) - new Date(+P.start.slice(0, 4), +P.start.slice(5, 7) - 1, +P.start.slice(8, 10))) / 6048e5) + 1));
  if (!REP) { el.innerHTML = `<button type="button" class="card glass row rep" data-mod="rep" data-view="today"><div><span class="t">Workout · Rep</span><span class="sub">${esc(P.restday[k].name)} today · week ${wk} of 4</span></div><span class="pill">Plan</span></button>`; return; }
  const name = REP.name + (REP.jog ? ' + jog' : ''), sets = REP.ex.map(x => x.sets), jog = REP.jog, at = (P.short || {})[dow] || (P.short || {}).d, total = sets.reduce((s, n, i) => s + (wk === 1 ? 2 : wk === 4 && i < 2 ? n + 1 : n), 0) + (jog ? 1 : 0);
  const done = Math.min(total, Object.keys(L.done || {}).length + (L.jog ? 1 : 0));
  el.innerHTML = `<button type="button" class="card glass row rep" data-mod="rep" data-view="today"><div><span class="t">Workout · Rep</span><span class="sub">${esc(name)} · ${done ? `${done}/${total} sets done` : `${total} sets${at ? ' · ' + esc(at) : ''}`} · week ${wk}</span></div><span class="pill">${done >= total ? 'Done ✓' : done ? 'Continue' : 'Start'}</span></button>`;
}

/* ---------- halaman roundapp ---------- */
const PAGES = ['home', 'history', 'inbox', 'profile', 'sync'];
/* menu samping (layar lebar) */
function markSide() {
  document.querySelectorAll('.side a').forEach(x => (curMod ? x.dataset.mod === curMod : x.dataset.go === (page === 'sync' ? 'profile' : page)) ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'));
}
let page = 'home';
function go(name, keepScroll) {
  if (!PAGES.includes(name)) name = 'home';
  if (curMod) closeMod(true);
  page = name;
  markSide();
  document.querySelectorAll('.page').forEach(m => { m.hidden = m.id !== 'pg-' + name; });
  document.querySelectorAll('.dock [data-go]').forEach(a => a.dataset.go === (name === 'sync' ? 'profile' : name) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  history.replaceState(null, '', location.pathname + location.search + (name === 'home' ? '' : '#' + name));
  render(); if (name === 'sync') window.RoundSync.open();
  if (!keepScroll) window.scrollTo(0, 0);
}
function render() {
  { const S0 = readPenny(); hidden = typeof own.hide === 'boolean' ? own.hide : !!(S0 && S0.hideWealth); }
  if (page === 'home') renderHome();
  else if (page === 'history') renderHistory();
  else if (page === 'inbox') renderInbox();
  else if (page === 'profile') renderProfile();
  else if (page === 'sync') window.RoundSync.paint();
  renderBadges();
}
const pageHead = (title, sub) => `<header class="ph"><span class="date">${esc(sub)}</span><h1>${esc(title)}</h1></header>`;

/* baris daftar (History & Search) */
function dayLabel(d) {
  const t = dstr(new Date()), y = dstr(new Date(Date.now() - 864e5));
  if (d === t) return 'Today'; if (d === y) return 'Yesterday';
  const x = new Date(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10));
  return `${DAYS[x.getDay()].slice(0, 3)}, ${MONTHS[x.getMonth()].slice(0, 3)} ${x.getDate()}`;
}
function moneyRow(t, S) {
  const a = S.accounts.find(x => x.id === t.accountId), c = S.categories && S.categories.find(x => x.id === t.categoryId);
  let title, sub, amt, cls = '';
  if (t.type === 'transfer') { const to = S.accounts.find(x => x.id === t.toId); title = 'Transfer'; sub = `${a ? a.name : '?'} → ${to ? to.name : '?'}`; amt = rp(t.amount); }
  else { title = t.merchant || (c ? c.name : t.type === 'income' ? 'Income' : 'Expense'); sub = [c && t.merchant ? c.name : '', a ? a.name : ''].filter(Boolean).join(' · '); amt = (t.type === 'income' ? '+' : '−') + rp(t.amount).replace('−', ''); cls = t.type === 'income' ? ' in' : ''; }
  const ic = t.type === 'transfer' ? '⇄' : esc((title || '?').trim().charAt(0).toUpperCase());
  return `<button type="button" class="it" data-mod="penny" data-view="riwayat"><span class="av money">${ic}</span><span class="m"><b>${esc(title)}</b><small>${esc([sub, String(t.time || '').replace('.', ':')].filter(Boolean).join(' · '))}</small></span><span class="v num${cls}">${amt}</span></button>`;
}
function mealRow(m) {
  return `<button type="button" class="it" data-act="meal-edit" data-id="${m.id}"><span class="av meal">${ICON.plate}</span><span class="m"><b>${esc(m.name)}</b><small>${esc([slotName(m.slot), m.portion && m.portion !== 1 ? '×' + m.portion : '', String(m.time || '').replace('.', ':')].filter(Boolean).join(' · '))}</small></span><span class="v num">${kc(m.kcal)}</span></button>`;
}
const taskDoneRow = (t, dt) => `<button type="button" class="it" data-mod="tasks" data-view="done"><span class="av task">${ICON.check}</span><span class="m"><b>${esc(t.title)}</b><small>Completed · ${pad(dt.getHours())}:${pad(dt.getMinutes())}</small></span><span class="v"></span></button>`;
const taskOpenRow = t => `<button type="button" class="it" data-mod="tasks" data-view="edit/${t.id}"><span class="av task">${ICON.check}</span><span class="m"><b>${esc(t.title)}</b><small>Task${t.date ? ' · due ' + dayLabel(t.date) : ''}</small></span><span class="v"></span></button>`;
function feed(kind, q) {
  const S = readPenny(), sh = readShell(), out = [];
  if (S && kind !== 'meals' && kind !== 'tasks') for (const t of S.transactions) {
    if (q) { const c = (S.categories || []).find(x => x.id === t.categoryId), a = S.accounts.find(x => x.id === t.accountId); if (!norm([t.merchant, t.note, c && c.name, a && a.name].join(' ')).includes(q)) continue; }
    out.push({ k: 'm', date: t.date, time: String(t.time || ''), html: moneyRow(t, S), spent: t.type === 'expense' && !t.debt ? t.amount : 0 });
  }
  if (kind === 'all' || kind === 'tasks') for (const t of readTasks().tasks) {
    if (!t.done || !t.doneAt) continue; if (q && !norm(t.title + ' ' + (t.note || '')).includes(q)) continue;
    const dt = new Date(t.doneAt); out.push({ k: 't', date: dstr(dt), time: pad(dt.getHours()) + '.' + pad(dt.getMinutes()), html: taskDoneRow(t, dt) });
  }
  if (q && kind === 'all') for (const t of readTasks().tasks) { if (t.done || !norm(t.title + ' ' + (t.note || '')).includes(q)) continue; out.push({ k: 't', date: t.date || dstr(new Date()), time: (t.time || '').replace(':', '.'), html: taskOpenRow(t) }); }
  if (kind !== 'money' && kind !== 'tasks') for (const m of sh.meals) {
    if (q && !norm(m.name).includes(q)) continue;
    out.push({ k: 'f', date: m.date, time: String(m.time || ''), html: mealRow(m), kcal: m.kcal || 0 });
  }
  out.sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));
  return out;
}
function groupHtml(items) {
  let h = '', cur = null, buf = [], sp = 0, kk = 0;
  const flush = () => { if (cur) h += `<div class="day"><span>${dayLabel(cur)}</span><small>${[sp ? rp(sp) : '', kk ? kc(kk) : ''].filter(Boolean).join(' · ')}</small></div><div class="card glass list">${buf.join('')}</div>`; };
  for (const x of items) { if (x.date !== cur) { flush(); cur = x.date; buf = []; sp = 0; kk = 0; } buf.push(x.html); sp += x.spent || 0; kk += x.kcal || 0; }
  flush(); return h;
}
let hFilter = 'all', hDays = 30;
function renderHistory() {
  const items = feed(hFilter);
  const since = dstr(new Date(Date.now() - hDays * 864e5)), shown = items.filter(x => x.date >= since);
  let h = pageHead('History', 'Money, meals and tasks, together');
  h += `<div class="fchips" role="group" aria-label="Filter">${[['all', 'All'], ['money', 'Money'], ['meals', 'Meals'], ['tasks', 'Tasks']].map(([v, l]) => `<button type="button" data-act="hfilter" data-v="${v}" aria-pressed="${hFilter === v}">${l}</button>`).join('')}</div>`;
  h += shown.length ? groupHtml(shown) : `<section class="card glass row"><div><span class="t">Nothing here yet</span><span class="sub">${hFilter === 'meals' ? 'Log a meal with the + button' : hFilter === 'tasks' ? 'Completed tasks show up here' : 'Log something with the + button'}</span></div></section>`;
  if (items.length > shown.length) h += `<button type="button" class="more" data-act="hmore">Show earlier</button>`;
  $('#pg-history').innerHTML = h;
}

/* Inbox gabungan */
function renderInbox() {
  const S = readPenny(), sh = readShell(), pend = pennyPending(S).sort((a, b) => b.at.localeCompare(a.at));
  const n = pend.length + sh.pending.length;
  let h = pageHead('Inbox', n ? `${n} waiting for you` : 'All clear');
  if (S) h += `<section class="card glass row"><div><span class="t">Sync notifications</span><span class="sub">Pick kotak-masuk.txt in Files (On My iPhone › Arus). Already-synced ones are skipped.</span></div><button class="btn" type="button" data-act="ib-sync">Sync</button></section>`;
  if (pend.length) {
    h += `<div class="day"><span>Money · from notifications</span><small>Penny</small></div><div class="card glass list">`;
    const done = new Set();
    for (const it of pend) {
      if (done.has(it.id)) continue; done.add(it.id);
      const mate = it.pairId && S.inbox.find(x => x.id === it.pairId && x.status === 'pending');
      const at = new Date(it.at), when = dayLabel(dstr(at)) + (it.noTime ? '' : ` · ${pad(at.getHours())}:${pad(at.getMinutes())}`);
      if (mate) { done.add(mate.id); const out = it.p.direction === 'out' ? it : mate, inn = out === it ? mate : it, A = id => (S.accounts.find(x => x.id === id) || {}).name;
        h += `<div class="ib"><span class="av money">⇄</span><span class="m"><b>Transfer between accounts</b><small>${esc((A(out.accountId) || out.app) + ' → ' + (A(inn.accountId) || inn.app))} · ${when}</small></span><span class="v num">${rp(out.p.amount || 0)}</span>
          <div class="ib-act"><button type="button" class="pill" data-act="ib-skip" data-id="${out.id}" data-pair="${inn.id}">Dismiss</button><button type="button" class="pill pri" data-act="ib-review" data-id="${out.id}" data-pair="${inn.id}">Review</button></div></div>`;
        continue; }
      const ty = it.ui && it.ui.type, A2 = id => (S.accounts.find(x => x.id === id) || {}).name, inn = it.p.direction === 'in',
        title = ty === 'transfer' && A2(it.ui.toId) ? (inn ? `${A2(it.ui.toId)} → ${A2(it.accountId) || it.app}` : `${A2(it.accountId) || it.app} → ${A2(it.ui.toId)}`) : it.p.merchant || it.app || 'Transaction';
      h += `<div class="ib"><span class="av money">${esc(title.charAt(0).toUpperCase())}</span><span class="m"><b>${esc(title)}</b><small>${esc(it.app || '')} · ${when}${it._dupOf ? ' · <span style="color:#E2C68E">looks already recorded</span>' : ''}</small></span><span class="v num">${it.p.amount ? rp(it.p.amount) : '—'}</span>
        <div class="ib-act"><button type="button" class="pill" data-act="ib-skip" data-id="${it.id}">Dismiss</button><button type="button" class="pill pri" data-act="ib-review" data-id="${it.id}">Review</button></div></div>`;
    }
    h += `</div>`;
  }
  if (sh.pending.length) {
    h += `<div class="day"><span>Meals · add what you ate</span><small>Shell</small></div><div class="card glass list">`;
    for (const f of sh.pending.slice().sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time)))
      h += `<div class="ib"><span class="av meal">${ICON.plate}</span><span class="m"><b>${esc(f.merchant || 'Food purchase')}</b><small>${dayLabel(f.date)} · ${esc(String(f.time).replace('.', ':'))} · ${rp(f.amount)}</small></span><span class="v"></span>
        <div class="ib-act"><button type="button" class="pill" data-act="fp-skip" data-id="${f.id}">Not a meal</button><button type="button" class="pill pri" data-act="fp-fill" data-id="${f.id}">Add meal</button></div></div>`;
    h += `</div>`;
  }
  if (!n) h += `<section class="card glass row"><div><span class="t">Nothing waiting</span><span class="sub">Transactions from notifications and food purchases to fill in show up here.</span></div></section>`;
  if (S) h += `<button type="button" class="more" data-mod="penny" data-view="kotak">Open Penny's inbox for auto-dismissed items</button>`;
  $('#pg-inbox').innerHTML = h;
}
function reviewInbox(id, pairId) {
  const S = readPenny(); if (!S) return;
  const it = S.inbox.find(x => x.id === id); if (!it) { toast('Already handled.'); render(); return; }
  const at = new Date(it.at), mate = pairId && S.inbox.find(x => x.id === pairId);
  const pre = { type: (it.ui && it.ui.type) || 'expense', amount: it.p.amount || 0, date: dstr(at), time: tstr(at), merchant: it.p.merchant || '', fromInbox: it.id, rawKey: it.app + '|' + it.title + '|' + it.body + '|' + dstr(at) };
  if (it.accountId) pre.accountId = it.accountId;
  if (it.ui && it.ui.catId) pre.categoryId = it.ui.catId;
  if (it.ui && it.ui.toId) pre.toId = it.ui.toId;
  if (pre.type === 'transfer' && !mate && it.p.direction === 'in') { pre.accountId = it.ui.toId; pre.toId = it.accountId; } // uang masuk: akun pilihan = asalnya
  if (mate) { pre.type = 'transfer'; pre.pairId = mate.id; pre.toId = mate.accountId; }
  expenseForm(pre);
  if (F) { const h = $('#sheetTitle'); if (h) h.textContent = 'Review transaction'; }
}
function skipInbox(id, pairId) {
  let fresh; try { fresh = JSON.parse(localStorage.getItem(PENNY_KEY)); } catch (x) { fresh = null; }
  if (!fresh) return;
  fresh.inbox = (fresh.inbox || []).filter(x => x.id !== id && x.id !== pairId);
  try { localStorage.setItem(PENNY_KEY, JSON.stringify(fresh)); } catch (x) { toast('Could not save.'); return; }
  render(); toast('Dismissed.');
}

/* ---------- form Meal ---------- */

function mealForm(pre) {
  const n = new Date(), time = tstr(n);
  M = Object.assign({ id: null, name: '', kcal: 0, prot: 0, portion: 1, date: dstr(n), time, slot: slotFor(time), txId: null, pendingId: null, place: '', price: 0, rating: '' }, pre || {});
  renderMeal(!pre);
}
function readMeal() {
  const g = id => { const e = document.getElementById(id); return e ? e.value : undefined; };
  if (g('m-name') !== undefined) M.name = g('m-name').trim();
  if (g('m-kcal') !== undefined) M.kcal = parseAmt(g('m-kcal'));
  if (g('m-date')) M.date = g('m-date'); if (g('m-time')) M.time = g('m-time').replace(':', '.');
}
function dishList(q) {
  const d = readShell().dishes, list = Object.values(d);
  const qq = norm(q);
  return list.filter(x => !qq || norm(x.name).includes(qq)).sort((a, b) => (b.count - a.count) || String(b.last).localeCompare(a.last)).slice(0, 8);
}
function renderMeal(focus) {
  const sh = readShell(), p = M.pendingId && sh.pending.find(x => x.id === M.pendingId);
  let h = '';
  if (p) h += `<div class="for"><span>For</span><b>${esc(p.merchant || 'Food purchase')} · ${rp(p.amount)}</b></div>`;
  h += `<label class="fld" for="m-name">Dish<input id="m-name" maxlength="50" autocomplete="off" value="${esc(M.name)}" placeholder="e.g. Nasi goreng"></label>
    <div class="chips dishes" id="m-dishes">${dishChips(M.name)}</div>
    <label class="fld" for="m-kcal">Calories for the whole dish<div class="kin"><input id="m-kcal" inputmode="numeric" autocomplete="off" value="${M.kcal ? nf.format(M.kcal) : ''}" placeholder="0"><span>kcal</span></div></label>
    <div class="flab">How much did you eat?</div><div class="chips">${[[0.5, '½'], [1, 'All'], [1.5, '1½'], [2, '2×']].map(([v, l]) => `<button type="button" data-act="m-por" data-v="${v}" aria-pressed="${M.portion === v}">${l}</button>`).join('')}</div>
    <p class="eat" id="m-eat">${M.kcal ? 'You ate ' + kc(M.kcal * M.portion) : ''}</p>
    <div class="flab">Protein · quick estimate</div><div class="chips prot" role="group" aria-label="Add protein">${PROT.map(([n, g]) => `<button type="button" data-act="m-prot" data-v="${g}" aria-label="Add ${n}, ${g} grams">+ ${n} <small>${g} g</small></button>`).join('')}</div>
    <p class="eat prot">${M.prot ? `≈ ${nf.format(M.prot)} g in the whole dish${M.portion !== 1 ? ` · you ate ${nf.format(Math.round(M.prot * M.portion))} g` : ''} <button type="button" class="clr" data-act="m-prot0">Clear</button>` : '<span style="color:rgba(255,255,255,.55)">Tap what was on the plate. Skip if unsure.</span>'}</p>
    <div class="flab">Meal</div><div class="seg seg4" role="group" aria-label="Meal">${SLOTS.map(([v, l]) => `<button type="button" data-act="m-slot" data-v="${v}" aria-pressed="${M.slot === v}">${l}</button>`).join('')}</div>
    <div class="row2"><label class="fld" for="m-date">Date<input type="date" id="m-date" value="${esc(M.date)}" max="${dstr(new Date())}"></label><label class="fld" for="m-time">Time<input type="time" id="m-time" value="${esc(String(M.time).replace('.', ':'))}"></label></div>
    <p class="ferr" id="m-err" role="alert"></p><button type="button" class="save" data-act="m-save">Save</button>`;
  if (p && !M.id) h += `<button type="button" class="save ghost" data-act="m-save-more">Save & add another dish</button>`;
  if (M.id) h += `<button type="button" class="save ghost danger" data-act="m-del">Delete meal</button>`;
  openSheet(M.id ? 'Edit meal' : 'Log a meal', h);
  const nm = $('#m-name'), k = $('#m-kcal');
  nm.addEventListener('input', () => { $('#m-dishes').innerHTML = dishChips(nm.value); });
  k.addEventListener('input', () => { const v = parseAmt(k.value); k.value = v ? nf.format(v) : ''; M.kcal = v; $('#m-eat').textContent = v ? 'You ate ' + kc(v * M.portion) : ''; });
  if (focus) setTimeout(() => nm.focus(), 250);
}
function dishChips(q) { return dishList(q).map(x => `<button type="button" data-act="m-dish" data-name="${esc(x.name)}" data-kcal="${x.kcal}">${esc(x.name)} <small>${nf.format(x.kcal)}</small></button>`).join(''); }
function saveMeal(more) {
  readMeal(); const e = $('#m-err');
  if (!M.name) return e.textContent = 'What did you eat?';
  if (!(M.kcal > 0)) return e.textContent = 'Please enter the calories.';
  const meal = { id: M.id || uid(), date: M.date, time: M.time, slot: M.slot, name: M.name, place: M.place || '', price: M.price || 0, rating: M.rating || '', baseKcal: M.kcal, portion: M.portion, kcal: Math.round(M.kcal * M.portion), baseProtein: M.prot || 0, protein: Math.round((M.prot || 0) * M.portion), txId: M.txId || null, created: Date.now() };
  const ok = writeShell(d => {
    const i = d.meals.findIndex(x => x.id === meal.id);
    if (i >= 0) { meal.created = d.meals[i].created; d.meals[i] = meal; } else d.meals.push(meal);
    const key = norm(meal.name), old = d.dishes[key];
    d.dishes[key] = Object.assign({}, old, { name: meal.name, kcal: meal.baseKcal, protein: meal.baseProtein || (old && old.protein) || 0, place: meal.place || (old && old.place) || '', price: meal.price || (old && old.price) || 0, count: (old ? old.count : 0) + (i >= 0 ? 0 : 1), last: !old || meal.date > (old.last || '') ? meal.date : old.last });
    if (M.pendingId && !more) d.pending = d.pending.filter(x => x.id !== M.pendingId);
  });
  if (!ok) return;
  if (more) { const keep = { pendingId: M.pendingId, txId: M.txId, date: M.date, time: M.time, slot: M.slot }; toast(`Saved ${meal.name} · ${kc(meal.kcal)}`); mealForm(keep); render(); return; }
  closeSheet(); render(); toast(`Saved ${meal.name} · ${kc(meal.kcal)}`);
}
function mealClick(el) {
  const act = el.dataset.act;
  if (act === 'm-dish') { readMeal(); M.name = el.dataset.name; M.kcal = +el.dataset.kcal; const dd = readShell().dishes[norm(M.name)]; M.prot = (dd && dd.protein) || 0; if (dd && !M.place && dd.place) M.place = dd.place; renderMeal(); }
  else if (act === 'm-por') { readMeal(); M.portion = +el.dataset.v; renderMeal(); }
  else if (act === 'm-prot' || act === 'm-prot0') { readMeal(); M.prot = act === 'm-prot' ? (M.prot || 0) + +el.dataset.v : 0; const y = $('#sheet').scrollTop; renderMeal(); $('#sheet').scrollTop = y; }
  else if (act === 'm-slot') { readMeal(); M.slot = el.dataset.v; renderMeal(); }
  else if (act === 'm-save') saveMeal(false);
  else if (act === 'm-save-more') saveMeal(true);
  else if (act === 'm-del') { const id = M.id; writeShell(d => { d.meals = d.meals.filter(x => x.id !== id); }); closeSheet(); render(); toast('Meal deleted.'); }
}

/* ---------- Search ---------- */
function openSearch() {
  openSheet('Search', `<label class="fld" for="q">Search money, meals and tasks<input id="q" type="search" autocomplete="off" placeholder="Merchant, dish, task…"></label><div id="qres" class="qres"></div>`);
  const q = $('#q'), res = $('#qres');
  const run = () => { const qq = norm(q.value); if (!qq) { res.innerHTML = '<p class="hint">Type to search everything in roundapp.</p>'; return; }
    const items = feed('all', qq).slice(0, 40); res.innerHTML = items.length ? groupHtml(items) : '<p class="hint">No results.</p>'; };
  q.addEventListener('input', run); run(); setTimeout(() => q.focus(), 250);
}

/* ---------- Notifications ---------- */
function openBell() {
  const sh = readShell(), td = readTasks(), now = dstr(new Date());
  let h = '';
  for (const t of dueTasks()) { const late = t.date < now; h += `<button type="button" class="nt" data-mod="tasks" data-view="edit/${t.id}"><span class="av task">${ICON.check}</span><span class="m"><b>${late ? 'Overdue' : 'Due today'}: ${esc(t.title)}</b><small>${late ? 'Was due ' + dayLabel(t.date) : t.time ? 'At ' + esc(t.time) : 'Today'} · ${esc((td.lists.find(l => l.id === t.listId) || td.lists[0]).name)}</small></span></button>`; }
  for (const f of sh.pending) h += `<button type="button" class="nt" data-act="fp-fill" data-id="${f.id}"><span class="av meal">${ICON.plate}</span><span class="m"><b>Add what you ate at ${esc(f.merchant || 'your food stop')}</b><small>${dayLabel(f.date)} · ${rp(f.amount)} · waiting for calories</small></span></button>`;
  openSheet('Notifications', h || `<p class="hint">You're all caught up.</p>`);
}

/* ---------- Profile ---------- */
function renderProfile() {
  const S = readPenny(), sh = readShell(), name = (S && S.name) || '';
  let h = `<header class="prof"><span class="avatar av-lg">${esc((name || 'R').charAt(0).toUpperCase())}</span><div><h1>${esc(name || 'Profile')}</h1><span class="sub">roundapp · Penny · Shell · Tasks</span></div></header>`;
  h += `<div class="day"><span>Sync</span></div><section class="card glass pf"><button type="button" class="pf-row" data-go="sync"><span><b>iPhone, Mac and iPad</b><small id="sy-sum">${esc(window.RoundSync.summary())}</small></span><span class="pill pri sy-go">${window.RoundSync.isOn() ? 'Open' : 'Turn on'}</span></button></section>`;
  h += `<div class="day"><span>Daily targets</span></div><section class="card glass pf">
    <label class="pf-row" for="p-kcal"><span><b>Calories</b><small>Your daily calorie target</small></span><span class="kin sm"><input id="p-kcal" inputmode="numeric" value="${sh.target ? nf.format(sh.target) : ''}" placeholder="0"><span>kcal</span></span></label>
    <button type="button" class="pf-row" data-mod="penny" data-view="budget"><span><b>Monthly budget</b><small>Set in Penny</small></span><span class="v num">${S && S.budget ? rp(S.budget) : 'Not set'}</span></button></section>`;
  h += `<div class="day"><span>Privacy</span></div><section class="card glass pf">
    <div class="pf-row"><span><b>Hide balances</b><small>Wallet balance shows as Rp •••</small></span><button type="button" class="sw" role="switch" aria-checked="${hidden}" aria-label="Hide balances" data-act="p-hide"></button></div></section>`;
  h += `<div class="day"><span>Backup</span></div><section class="card glass pf">
    <p class="pf-note">${window.RoundSync.isOn() ? 'Sync is not a backup: something deleted on one device is deleted on all of them. Save a backup now and then.' : 'Your data lives only on this device. Save a backup now and then so nothing is lost.'} Restore also imports your own Rep program file.</p>
    <div class="pf-btns"><button type="button" class="pill pri" data-act="p-backup">Save backup</button><button type="button" class="pill" data-act="p-restore">Restore</button></div></section>`;
  h += `<div class="day"><span>Modules</span></div><section class="card glass pf">
    <button type="button" class="pf-row" data-mod="penny" data-view="lainnya"><span><b>Penny settings</b><small>Accounts, categories, Shortcuts</small></span><span class="chev">›</span></button>
    <button type="button" class="pf-row" data-mod="tasks" data-view="setup"><span><b>iPhone reminders</b><small>Alerts for Tasks via a Shortcut</small></span><span class="chev">›</span></button></section>
    <p class="ver">roundapp 0.7.1</p>`;
  $('#pg-profile').innerHTML = h;
  const k = $('#p-kcal');
  k.addEventListener('input', () => { const v = parseAmt(k.value); k.value = v ? nf.format(v) : ''; });
  k.addEventListener('change', () => { const v = parseAmt(k.value); writeShell(d => { d.target = v || 0; }); toast(v ? `Daily target set to ${kc(v)}.` : 'Daily target cleared.'); });
}
const BACKUP_KEYS = [PENNY_KEY, SHELL_KEY, TASKS_KEY, 'rep.v1', OWN_KEY];
function backup() {
  const data = {}; for (const k of BACKUP_KEYS) { try { const v = localStorage.getItem(k); if (v) data[k] = JSON.parse(v); } catch (e) { /* abaikan */ } }
  const blob = new Blob([JSON.stringify({ app: 'roundapp', v: 1, exportedAt: new Date().toISOString(), data }, null, 1)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `roundapp-backup-${dstr(new Date())}.json`;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  toast('Backup saved.');
}
function confirmSheet(msg, yes, fn) {
  openSheet('Are you sure?', `<p class="pf-note">${esc(msg)}</p><button type="button" class="save" data-act="cf-yes">${esc(yes)}</button><button type="button" class="save ghost" data-act="close">Cancel</button>`);
  pendingConfirm = fn;
}
let pendingConfirm = null;
/* Sync: baca file kotak-masuk dari app File, lalu serahkan ke Penny lewat #inbox= (jalur yang sama dengan Shortcuts). */
$('#syncFile').addEventListener('change', e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    const bytes = new TextEncoder().encode(String(r.result || '')); let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    if (!bin.trim()) { toast('That file is empty.'); return; }
    openMod('penny', 'kotak', 'inbox=' + encodeURIComponent(btoa(bin)));
  };
  r.onerror = () => toast('Could not read that file.');
  r.readAsText(f);
});
$('#restoreFile').addEventListener('change', e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    let d; try { d = JSON.parse(r.result); } catch (x) { toast('This file is not a backup.'); return; }
    let writes = null, what = '';
    if (d && d.app === 'roundapp' && d.data) { writes = d.data; what = 'all roundapp data (Penny, Shell, Tasks, Rep and settings)'; }
    else if (d && Array.isArray(d.transactions) && Array.isArray(d.accounts)) { delete d.exportedAt; delete d.app; d.setupDone = true; writes = { [PENNY_KEY]: d }; what = `your Penny data (${d.transactions.length} transactions)`; }
    if (d && d.app === 'roundapp-personal') {
      const prog = d.program && window.REP_PROGRAM.clean(d.program);
      if (!window.REP_PROGRAM.valid(prog)) { toast('This program file is not complete.'); return; }
      confirmSheet('Import your own workout program? It is never added to the public app. Your ticked sets, check-ins and other data are kept.', 'Import', () => {
        try {
          let rp = {}; try { rp = JSON.parse(localStorage.getItem('rep.v1')) || {}; } catch (x) { rp = {}; }
          rp.program = prog; localStorage.setItem('rep.v1', JSON.stringify(rp));
          if (d.shell && +d.shell.ptarget) { const sh = readShell(); if (sh.ptarget == null) writeShell(x => { x.ptarget = +d.shell.ptarget; }); }
        } catch (x) { toast('Could not import. Is your phone storage full?'); return; }
        frame.removeAttribute('src'); frame.dataset.mod = '';
        closeSheet(); render(); toast('Your program is ready in Rep.');
      });
      return;
    }
    if (!writes) { toast('This file is not a roundapp or Penny backup.'); return; }
    confirmSheet(`Restore ${what}? What is on this phone now will be replaced.`, 'Restore', () => {
      window.RoundSync.allowMass();
      try { for (const k in writes) if (BACKUP_KEYS.includes(k)) localStorage.setItem(k, JSON.stringify(writes[k])); } catch (x) { toast('Could not restore. Is your phone storage full?'); return; }
      frame.removeAttribute('src'); frame.dataset.mod = '';
      Object.assign(own, readOwn()); closeSheet(); render(); toast('Backup restored.');
    });
  };
  r.readAsText(f);
});

/* ---------- modul di dalam roundapp (satu link) ----------
   Penny dimuat di iframe beralamat sama (../arus/), jadi datanya satu tempat dengan roundapp.
   Alamat roundapp mencatat modul yang terbuka (#penny/budget) supaya muat ulang tetap di tempat. */
const MODS = {
  penny: { src: '../arus/', title: 'Penny', home: 'beranda', color: '#E2C68E', sub: 'Money · in roundapp', bg: '#0C0D10' },
  shell: { src: 'shell/', title: 'Shell', home: 'home', color: '#E9727C', sub: 'Meals · in roundapp', bg: '#0C0D10' },
  tasks: { src: 'tasks/', title: 'Tasks', home: 'today', color: '#9DB9FF', sub: 'Tasks · in roundapp', bg: '#0C0D10' },
  rep: { src: 'rep/', title: 'Rep', home: 'today', color: '#3DDC97', sub: 'Workout · in roundapp', bg: '#0C0D10' }
};
const modEl = $('#mod'), frame = $('#modFrame');
let curMod = null, closeT = null;
function openMod(name, view, rawHash) {
  const m = MODS[name]; if (!m) return;
  clearTimeout(closeT); closeSheet();
  const target = rawHash || view || m.home;
  modEl.setAttribute('aria-label', m.title); $('#modIntro .mod-name').textContent = m.title; $('#modIntro .mod-name').style.color = m.color; $('#modIntro .mod-sub').textContent = m.sub;
  if (frame.dataset.mod !== name || !frame.src) {
    modEl.classList.remove('ready');
    frame.dataset.mod = name; frame.title = m.title;
    const t0 = Date.now();
    frame.onload = () => setTimeout(() => modEl.classList.add('ready'), Math.max(0, 450 - (Date.now() - t0)));
    frame.src = m.src + '#' + target;
  } else {
    try { const w = frame.contentWindow; if (w.location.hash !== '#' + target) w.location.hash = target; else w.dispatchEvent(new HashChangeEvent('hashchange')); } catch (e) { frame.src = m.src + '#' + target; }
  }
  curMod = name;
  markSide();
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
  markSide();
  history.replaceState(null, '', location.pathname + location.search + (page === 'home' ? '' : '#' + page));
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
  else if (e.data.type === 'roundapp:open' && MODS[e.data.mod]) openMod(e.data.mod, e.data.view);
});
function routeFromHash(hash) {
  const raw = (hash || '').slice(1), h = decodeURIComponent(raw);
  if (/^inbox=/.test(raw)) { openMod('penny', 'kotak', raw); history.replaceState(null, '', location.pathname + '#penny/kotak'); return; }
  const [name, view] = h.split('/');
  if (PAGES.includes(name)) go(name);
  else if (MODS[name]) openMod(name, view);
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
  const g = e.target.closest('[data-go]');
  if (g) { e.preventDefault(); closeSheet(); go(g.dataset.go); return; }
  const a = e.target.closest('[data-act]'); if (!a) return;
  const act = a.dataset.act, id = a.dataset.id;
  if (act === 'close') closeSheet();
  else if (act === 'cf-yes') { const fn = pendingConfirm; pendingConfirm = null; if (fn) fn(); }
  else if (act === 'bell') openBell();
  else if (act === 'search') openSearch();
  else if (act === 'meal') mealForm();
  else if (act === 'meal-edit') { const m = readShell().meals.find(x => x.id === id); if (m) mealForm({ id: m.id, name: m.name, kcal: m.baseKcal || m.kcal, prot: m.baseProtein || 0, portion: m.portion || 1, date: m.date, time: m.time, slot: m.slot, txId: m.txId, place: m.place || '', price: m.price || 0, rating: m.rating || '' }); }
  else if (act.startsWith('m-') && M) mealClick(a);
  else if (act === 'hfilter') { hFilter = a.dataset.v; render(); }
  else if (act === 'hmore') { hDays += 30; render(); }
  else if (act === 'ib-review') reviewInbox(id, a.dataset.pair);
  else if (act === 'ib-skip') skipInbox(id, a.dataset.pair);
  else if (act === 'fp-fill') { const f = readShell().pending.find(x => x.id === id); if (f) mealForm({ pendingId: f.id, txId: f.txId, date: f.date, time: f.time, slot: slotFor(f.time), place: f.merchant || '', price: f.amount || 0 }); }
  else if (act === 'fp-skip') { writeShell(d => { d.pending = d.pending.filter(x => x.id !== id); }); render(); toast('Removed from meals to fill in.'); }
  else if (act === 'p-hide') { own.hide = !hidden; saveOwn(own); render(); }
  else if (act.startsWith('sy-')) window.RoundSync.act(act);
  else if (act === 'p-backup') backup();
  else if (act === 'tk-done') { a.setAttribute('aria-checked', 'true'); setTimeout(() => completeTask(id), 250); }
  else if (act === 'p-restore') $('#restoreFile').click();
  else if (act === 'ib-sync') $('#syncFile').click();
  else if (act === 'add') chooser();
  else if (act === 'expense') expenseForm();
  else if (act.startsWith('f-') && F) formClick(a);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if ($('#sheet').classList.contains('on')) closeSheet(); else closeMod(); } });
document.addEventListener('visibilitychange', () => { if (!document.hidden && !curMod) render(); });
window.addEventListener('storage', e => { if (!curMod) render(); });
window.addEventListener('pageshow', render);

/* ---------- sync (mati sampai dinyalakan di Profile) ---------- */
const typing = d => { const a = d && d.activeElement; return !!a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName); };
window.RoundSync.init({
  toast, confirm: confirmSheet, close: closeSheet, page: () => curMod ? '' : page,
  // formulir Penny memegang data di memori: tunggu sampai ditutup supaya tidak saling menimpa
  busy: k => { if (k !== 'arus.v2' || frame.dataset.mod !== 'penny') return false; try { const d = frame.contentDocument, sh = d && d.querySelector('#sheet'); return !!(sh && sh.classList.contains('on')) || (curMod === 'penny' && typing(d)); } catch (e) { return false; } },
  applied: (keys, program) => {
    if (program && frame.dataset.mod === 'rep') { if (curMod === 'rep') frame.contentWindow.location.reload(); else { frame.removeAttribute('src'); frame.dataset.mod = ''; } }
    if (!curMod && page !== 'sync' && !typing(document)) render();
  }
});

/* ---------- splash: sekali per sesi ---------- */
const splash = $('#splash');
let seen = false; try { seen = sessionStorage.getItem('roundapp.splash') === '1'; sessionStorage.setItem('roundapp.splash', '1'); } catch (e) { /* abaikan */ }
if (seen || /^#(penny|shell|tasks|rep|inbox=|history|profile|inbox|sync)/.test(location.hash)) splash.remove();
else setTimeout(() => { splash.classList.add('out'); setTimeout(() => splash.remove(), 500); }, 1200);

const startHash = location.hash;
go('home', true);
routeFromHash(startHash);
})();
