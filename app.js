/* roundapp — lobi super app pribadi Fathur.
   Tahap 1: hanya MEMBACA data Penny (localStorage 'arus.v2', alamat dasar sama: fathurhmnism.github.io).
   roundapp tidak pernah menulis ke data Penny. Pengaturan roundapp sendiri disimpan di 'roundapp.v1'. */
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

/* ---------- data (read-only) ---------- */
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
    $('#bal').textContent = 'Open Penny first';
    $('#spent').textContent = '—'; $('#spentsub').textContent = 'No Penny data on this device';
    $('#foryou').innerHTML = `<section class="card glass fy"><span class="t">Penny data not found here</span><span class="sub">roundapp reads Penny's data from this browser. Open roundapp in the same Safari you use for Penny.</span><a class="btn" href="../arus/">Open Penny</a></section>`;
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
    ? `<section class="card glass fy"><div><span class="t">${c.inbox} transaction${c.inbox > 1 ? 's' : ''} waiting in Penny</span><span class="sub">From your bank and e-wallet notifications</span></div><a class="btn" href="../arus/#kotak">Review inbox</a></section>`
    : `<section class="card glass row"><div><span class="t">You're all caught up</span><span class="sub">Nothing waiting in Penny's inbox</span></div><span class="tag">Penny</span></section>`;
}

/* ---------- interaksi ---------- */
let tt;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2200); }
document.addEventListener('click', e => {
  const s = e.target.closest('[data-soon]');
  if (s) { toast(`${s.dataset.soon} is coming soon.`); return; }
  if (e.target.closest('#hide')) { own.hide = !hidden; saveOwn(own); render(); }
});
document.addEventListener('visibilitychange', () => { if (!document.hidden) render(); });
window.addEventListener('pageshow', render);

/* ---------- splash: sekali per sesi ---------- */
const splash = $('#splash');
let seen = false; try { seen = sessionStorage.getItem('roundapp.splash') === '1'; sessionStorage.setItem('roundapp.splash', '1'); } catch (e) { /* abaikan */ }
if (seen) splash.remove();
else setTimeout(() => { splash.classList.add('out'); setTimeout(() => splash.remove(), 500); }, 1200);

render();
})();
