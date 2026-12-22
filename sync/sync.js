/* roundapp sync — alur dan layar. Mati sampai dinyalakan di Profile → Sync; teman yang membuka link tidak terpengaruh.
   Urutan tiap sinkron: ambil dari server → gabung per catatan → tulis ke localStorage → kirim yang berubah di sini. */
(function () {
'use strict';
const C = window.RoundSyncCore, $ = s => document.querySelector(s);
const esc = x => String(x == null ? '' : x).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let H = null, st = null, sh = null, B = null, lib = null, status = 'off', err = '', running = false, again = false, timer = null, devices = [], raws = {};
let ui = { step: 'intro', busy: false, msg: '', uid: null, meta: null, phrase: '', saved: false };
const toB64 = u => C.b64u(u), fromB64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const rid = () => toB64(crypto.getRandomValues(new Uint8Array(12)));
const deviceName = () => { const u = navigator.userAgent; return /iPhone/.test(u) ? 'iPhone' : /iPad/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1) ? 'iPad' : /Macintosh/.test(u) ? 'Mac' : /Windows/.test(u) ? 'Windows PC' : /Android/.test(u) ? 'Android' : 'Browser'; };

function loadLib() {
  if (B) return Promise.resolve(B);
  return lib || (lib = new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'sync/firebase.js?v=070'; s.onload = () => { B = window.RoundSyncBackend; ok(B); }; s.onerror = () => { lib = null; s.remove(); no(new Error('offline')); }; document.head.append(s); }));
}
const saveSt = () => C.put('st', st);
function why(e) {
  const c = String((e && (e.code || e.message)) || e);
  if (/permission-denied/.test(c)) return 'This sync belongs to someone else, so this Google account cannot use it. Your data stays on this device.';
  if (/popup-blocked/.test(c)) return 'The sign-in window was blocked. Allow pop-ups for this site, then try again.';
  if (/popup-closed|cancelled-popup/.test(c)) return '';
  if (/unauthorized-domain/.test(c)) return 'Sign-in is not allowed from this address.';
  if (/resource-exhausted/.test(c)) return 'The free daily limit is reached. Sync continues tomorrow; your data is safe here.';
  if (/offline|network|unavailable|fetch/i.test(c) || !navigator.onLine) return 'You are offline. Changes are sent when you are back online.';
  return 'Sync did not work this time. It will try again.';
}

/* ---------- sinkron ---------- */
async function run() {
  if (!st || !st.on || status === 'mass') return;
  if (running) { again = true; return; }
  running = true; status = 'busy'; err = ''; paint();
  try {
    const once = async () => { let r = 'again', n = 0; while (r === 'again' && n++ < 3) r = await cycle(); return r; };
    const r = navigator.locks ? await navigator.locks.request('roundapp-sync', once) : await once();
    status = r || 'ok';
  } catch (e) { status = 'error'; err = why(e) || 'Sync did not work this time.'; if (window.console) console.warn('sync', e); }
  running = false; paint();
  if (again || status === 'wait') { const w = status === 'wait' ? 10000 : 1500; again = false; schedule(w); }
}
async function cycle() {
  await loadLib();
  const uid = await B.user(); if (!uid || uid !== st.uid) return 'signin';
  const meta = await B.getMeta(uid);
  if (!meta || meta.epoch !== st.epoch) { await stop(); H.toast('The online copy was deleted, so sync is off.'); return 'off'; }
  // tab lain di perangkat ini bisa saja sudah menyinkron
  const saved = await C.get('sync'); if (saved) { sh = saved.sh; st.cursor = saved.cursor; }
  const got = await B.pull(uid, st.cursor), byStore = {};
  for (const it of got.items) { let r; try { r = await C.unlock(st.keys, it.c, it.id); } catch (e) { continue; } if (C.STORES[r.k]) (byStore[r.k] = byStore[r.k] || []).push(r); }
  if (Object.keys(byStore).some(k => H.busy(k))) return 'wait';

  /* bagian ini berjalan tanpa jeda, jadi tidak ada yang bisa mengubah data di tengahnya */
  const next = JSON.parse(JSON.stringify(sh)), t = st.join ? 1 : Date.now(), writes = {}, now = {};
  for (const k of C.KEYS) {
    const cfg = C.STORES[k]; let d = C.readStore(k); if (d && cfg.ready && !cfg.ready(d)) d = null;
    const known = Object.keys(next).some(id => id.startsWith(k + C.SEP) && !next[id].d);
    if (!d && known) { for (const id in sh) if (id.startsWith(k + C.SEP)) delete sh[id]; st.cursor = null; await C.put('sync', { sh, cursor: null }); return 'again'; } // data di perangkat hilang: ambil ulang, jangan menghapus di tempat lain
    if (d) { const a = C.absorb(k, d, next, t); if (a.gone >= 20 && a.gone > a.live * .3 && !st.massOk) { st.mass = a.gone; return 'mass'; } }
    const ch = C.merge(k, next, byStore[k] || []);
    if (ch.length) { d = d || { v: k === 'arus.v2' ? 2 : 1 }; cfg.arr.forEach(f => { d[f] = d[f] || []; }); cfg.dict.forEach(f => { d[f] = d[f] || {}; }); C.patch(k, d, ch); writes[k] = JSON.stringify(d); }
    now[k] = d ? C.flatten(k, d) : new Map();
  }
  for (const k in writes) localStorage.setItem(k, writes[k]);
  sh = next; st.cursor = got.cursor; st.massOk = false; delete st.join; C.KEYS.forEach(k => { raws[k] = localStorage.getItem(k); });
  const dirty = Object.keys(sh).filter(id => sh[id].y).map(id => { const k = id.slice(0, id.indexOf(C.SEP)), p = id.slice(k.length + 1), s = sh[id]; return { id, t: s.t, rec: s.d ? { k, p, t: s.t, d: 1 } : { k, p, t: s.t, v: now[k].get(p) } }; }).filter(x => x.rec.d || x.rec.v !== undefined);
  if (Object.keys(writes).length) H.applied(Object.keys(writes), (byStore['rep.v1'] || []).some(r => r.p === 'program'));
  await C.put('sync', { sh, cursor: st.cursor }); await saveSt();

  if (dirty.length) {
    const list = []; for (const x of dirty) { const id = await C.recId(st.keys, x.id); list.push({ id, c: await C.lock(st.keys, x.rec, id) }); }
    await B.push(uid, list);
    for (const x of dirty) if (sh[x.id] && sh[x.id].t === x.t) delete sh[x.id].y;
    await C.put('sync', { sh, cursor: st.cursor });
  }
  if (dirty.length || Date.now() - (st.seen || 0) > 18e5) { st.seen = Date.now(); await B.setDevice(uid, st.dev, toB64(await C.lock(st.keys, { n: deviceName(), at: st.seen }, 'dev:' + st.dev))); }
  st.last = Date.now(); await saveSt();
  if (H.page() === 'sync') await loadDevices();
  return 'ok';
}
async function loadDevices() { try { const m = await B.getDevices(st.uid), out = []; for (const id in m) { try { out.push(Object.assign({ id }, await C.unlock(st.keys, fromB64(m[id]), 'dev:' + id))); } catch (e) { /* abaikan */ } } devices = out.sort((a, b) => (b.id === st.dev) - (a.id === st.dev) || b.at - a.at); } catch (e) { /* abaikan */ } }
function schedule(ms) { clearTimeout(timer); timer = setTimeout(run, ms); }
function changed() { return C.KEYS.some(k => localStorage.getItem(k) !== raws[k]); }

async function begin(phrase, meta, join) {
  const keys = await C.makeKeys(phrase, ui.uid);
  if (join) { try { await C.unlock(keys, fromB64(meta.check), 'check'); } catch (e) { return false; } }
  else { if (await B.getMeta(ui.uid)) { ui.step = 'join'; ui.meta = await B.getMeta(ui.uid); throw new Error('exists'); } meta = { v: 1, epoch: rid(), check: toB64(await C.lock(keys, 'roundapp', 'check')) }; }
  const data = {}; C.KEYS.forEach(k => { data[k] = localStorage.getItem(k); });
  await C.put('snap', { at: Date.now(), data });   // salinan sebelum sinkron pertama
  if (!join) await B.setMeta(ui.uid, meta);
  st = { on: true, uid: ui.uid, epoch: meta.epoch, phrase, keys, dev: rid(), cursor: null }; if (join) st.join = 1; sh = {};
  await C.put('sync', { sh, cursor: null }); await saveSt();
  ui = { step: 'intro', busy: false, msg: '' }; status = 'busy';
  run(); return true;
}
async function stop() { clearTimeout(timer); st = null; sh = {}; status = 'off'; devices = []; await C.put('st', null); await C.put('sync', null); try { if (B) await B.signOut(); } catch (e) { /* abaikan */ } }

/* ---------- layar ---------- */
const ago = t => { const m = Math.round((Date.now() - t) / 60000); return m < 1 ? 'just now' : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} d ago`; };
const I = { save: '<path d="M12 4v11"/><path d="M7 11l5 5 5-5"/><path d="M5 20h14"/>', lock: '<rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', sync: '<path d="M4 12a8 8 0 0 1 14-5.3L20 9"/><path d="M20 4v5h-5"/><path d="M20 12a8 8 0 0 1-14 5.3L4 15"/><path d="M4 20v-5h5"/>', me: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6"/>', back: '<path d="M15 5l-7 7 7 7"/>', check: '<path d="M5 12l4.5 4.5L19 7"/>', warn: '<path d="M12 6v7"/><path d="M12 17h.01"/>', iPhone: '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>', iPad: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M11 18h2"/>', Mac: '<rect x="5" y="5" width="14" height="10" rx="2"/><path d="M3 19h18"/>' };
const ic = (k, s) => `<svg width="${s || 20}" height="${s || 20}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k] || I.Mac}</svg>`;
const head = (t, s) => `<header class="sy-h"><button type="button" class="sy-back" data-go="profile" aria-label="Back to Profile">${ic('back')}</button><h1>${t}</h1><p>${s}</p></header>`;
const row = (k, t, s) => `<div class="sy-row"><span class="sy-ic">${ic(k)}</span><span><b>${t}</b><small>${s}</small></span></div>`;
const msg = () => ui.msg ? `<p class="sy-msg" role="alert">${esc(ui.msg)}</p>` : '';
const words = p => `<div class="sy-words">${p.split(' ').map((w, i) => `<span><small>${i + 1}</small>${esc(w)}</span>`).join('')}</div><button type="button" class="pill sy-copy" data-act="sy-copy">Copy</button>`;
function html() {
  if (st && st.on) {
    const L = { ok: ['check', 'Everything is up to date', `Synced ${ago(st.last || Date.now())} · encrypted`], busy: ['sync', 'Syncing…', 'Encrypted on this device first'], wait: ['sync', 'Waiting for you to finish', 'New changes are added after you close the form in Penny'], signin: ['warn', 'Sign in again', 'Your data here is safe. Sign in to continue syncing.'], error: ['warn', 'Not synced yet', err], mass: ['warn', 'Sync is paused', `${st.mass || 'Many'} entries were deleted on this device.`] }[status] || ['sync', 'Starting…', ''];
    let h = head('Sync', 'Signed in with Google') + `<section class="card glass sy-stat ${status}"><div class="sy-row"><span class="sy-ic big">${ic(L[0], 24)}</span><span><b>${L[1]}</b><small>${esc(L[2])}</small></span></div>`;
    if (status === 'mass') h += `<button type="button" class="save" data-act="sy-bring">Bring them back</button><button type="button" class="save ghost" data-act="sy-mass">Delete everywhere</button>`;
    else if (status === 'signin') h += `<button type="button" class="save" data-act="sy-again">Sign in with Google</button>`;
    else h += `<button type="button" class="save ghost" data-act="sy-now"${status === 'busy' ? ' disabled' : ''}>Sync now</button>`;
    h += `</section>${msg()}`;
    if (devices.length) h += `<div class="day"><span>Your devices</span></div><section class="card glass pf">${devices.map(d => row(d.n, esc(d.n), d.id === st.dev ? 'This device' : 'Last sent changes ' + ago(d.at))).join('')}</section>`;
    if (ui.show) h += `<section class="card glass sy-key">${words(st.phrase)}</section>`;
    return h + `<button type="button" class="save ghost" data-act="sy-show">${ui.show ? 'Hide key phrase' : 'Show key phrase'}</button><div class="sy-end"><button type="button" data-act="sy-off">Turn off sync</button><button type="button" data-act="sy-undo">Undo first sync</button><button type="button" class="red" data-act="sy-wipe">Delete online copy</button></div>`;
  }
  if (ui.step === 'key') return head('Save your key phrase', 'You need these 12 words once on each new device.') + `<section class="card glass sy-key">${words(ui.phrase)}</section><p class="sy-warn">Nobody can reset this phrase, not even roundapp. If you lose it, the data on your devices is safe, but the online copy cannot be opened.</p><label class="sy-ck"><input type="checkbox" id="sy-saved"${ui.saved ? ' checked' : ''}>I saved it in the Passwords app</label>${msg()}<button type="button" class="save" data-act="sy-start"${ui.busy || !ui.saved ? ' disabled' : ''}>${ui.busy ? 'Starting…' : 'Start syncing'}</button>`;
  if (ui.step === 'join') return head('Join your sync', 'You signed in on a new device. Enter the key phrase from your first device.') + `<label class="sy-lab" for="sy-phrase">Key phrase</label><textarea id="sy-phrase" rows="4" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" placeholder="12 words, separated by spaces"></textarea><section class="card glass pf">${row('save', 'A copy is kept first', 'What is on this device now is kept safe.')}${row('sync', 'Combined, not replaced', 'Entries already on this device are added to the rest.')}</section>${msg()}<button type="button" class="save" data-act="sy-join"${ui.busy ? ' disabled' : ''}>${ui.busy ? 'Checking…' : 'Join'}</button>`;
  return head('Turn on sync', 'Keep Penny, Shell, Tasks and Rep the same on all your devices.') + `<section class="card glass pf">${row('save', 'A copy is kept first', 'You can undo the first sync if anything looks wrong.')}${row('lock', 'Locked before it leaves', 'Your data is encrypted on this device. The server only stores scrambled text.')}${row('sync', 'Works offline', 'Changes are sent when you are online again.')}${row('me', 'Only yours', 'Friends using this link never see your data.')}</section>${msg()}<button type="button" class="save" data-act="sy-google"${ui.busy || !B ? ' disabled' : ''}>${ui.busy ? 'Signing in…' : 'Sign in with Google'}</button><button type="button" class="save ghost" data-go="profile">Not now</button>`;
}
function paint() {
  const p = H && H.page();
  if (p === 'sync') { const ta = $('#sy-phrase'), v = ta && ta.value, f = ta && document.activeElement === ta; $('#pg-sync').innerHTML = html(); const n = $('#sy-phrase'); if (n && v) n.value = v; if (n && f) n.focus(); }
  const r = $('#sy-sum'); if (r) r.textContent = summary();
}
const summary = () => !st || !st.on ? 'Off · data stays on this device only' : { ok: 'On · synced ' + ago(st.last || Date.now()), busy: 'Syncing…', wait: 'On · waiting', signin: 'Sign in again to continue', error: 'On · not synced yet', mass: 'Paused · needs your answer' }[status] || 'On';
function open() {
  if (!(st && st.on)) { if (!B) loadLib().then(paint, e => { ui.msg = why(e); paint(); }); }   // dimuat dulu supaya jendela Google tidak diblokir
  else { if (B) loadDevices().then(paint); schedule(200); }
}
async function google() {
  ui.busy = true; ui.msg = ''; const p = B.signIn(); paint();
  try {
    ui.uid = await p; ui.meta = await B.getMeta(ui.uid);
    if (ui.meta) ui.step = 'join'; else { ui.step = 'key'; ui.phrase = B.newPhrase(); ui.saved = false; }
  } catch (e) { ui.msg = why(e); if (/permission-denied/.test(String(e && e.code))) B.signOut(); }
  ui.busy = false; paint();
}
async function act(a) {
  if (a === 'sy-google') return google();
  if (a === 'sy-copy') { try { await navigator.clipboard.writeText(st && st.on ? st.phrase : ui.phrase); H.toast('Copied. Paste it into Passwords, then copy something else.'); } catch (e) { H.toast('Could not copy. Write it down instead.'); } return; }
  if (a === 'sy-start') { if (!ui.saved || ui.busy) return; ui.busy = true; ui.msg = ''; paint(); try { await begin(ui.phrase, null, false); } catch (e) { ui.busy = false; ui.msg = e.message === 'exists' ? 'Sync was just turned on from another device. Enter its key phrase.' : why(e); } return paint(); }
  if (a === 'sy-join') {
    const p = $('#sy-phrase').value.toLowerCase().replace(/[^a-z]+/g, ' ').trim();
    if (!B.validPhrase(p)) { ui.msg = p.split(' ').length !== 12 ? 'The key phrase has 12 words.' : 'One of the words is not right. Check the spelling and the order.'; return paint(); }
    ui.busy = true; ui.msg = ''; paint();
    try { if (!await begin(p, ui.meta, true)) { ui.busy = false; ui.msg = 'This is not the key phrase for your sync.'; } } catch (e) { ui.busy = false; ui.msg = why(e); }
    return paint();
  }
  if (a === 'sy-now') return run();
  if (a === 'sy-again') { ui.msg = ''; if (!B) { await loadLib().catch(() => {}); return paint(); } try { const u = await B.signIn(); if (u !== st.uid) { ui.msg = 'That is a different Google account. Use the one you started with.'; await B.signOut(); return paint(); } run(); } catch (e) { ui.msg = why(e); paint(); } return; }
  if (a === 'sy-show') { ui.show = !ui.show; return paint(); }
  if (a === 'sy-mass') { st.massOk = true; status = 'ok'; return run(); }
  if (a === 'sy-bring') { sh = {}; st.cursor = null; st.join = 1; await C.put('sync', { sh, cursor: null }); await saveSt(); status = 'ok'; return run(); }
  if (a === 'sy-off') return H.confirm('Turn off sync on this device? Your data stays here, and your other devices keep syncing.', 'Turn off', async () => { H.close(); await stop(); ui = { step: 'intro' }; paint(); H.toast('Sync is off on this device.'); });
  if (a === 'sy-undo') { const s = await C.get('snap'); if (!s) return H.toast('There is no copy from before the first sync.'); return H.confirm(`Put this device back to how it was before the first sync (${new Date(s.at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })})? Anything added here since then is lost on this device. Sync is turned off here; the online copy stays.`, 'Undo', async () => { H.close(); await stop(); for (const k of C.KEYS) { if (s.data[k] == null) localStorage.removeItem(k); else localStorage.setItem(k, s.data[k]); } ui = { step: 'intro' }; H.applied(C.KEYS, true); paint(); H.toast('This device is back to how it was.'); }); }
  if (a === 'sy-wipe') return H.confirm('Delete the online copy? Sync stops on all your devices. The data on each device stays.', 'Delete online copy', async () => { H.close(); try { await loadLib(); await B.wipe(st.uid); await stop(); ui = { step: 'intro' }; H.toast('The online copy is deleted.'); } catch (e) { ui.msg = why(e); } paint(); });
}
document.addEventListener('change', e => { if (e.target.id === 'sy-saved') { ui.saved = e.target.checked; paint(); } });

async function init(h) {
  H = h;
  try { st = await C.get('st') || null; const s = await C.get('sync'); sh = (s && s.sh) || {}; } catch (e) { st = null; }
  if (st && st.on) { status = 'ok'; run(); }
  paint();
  window.addEventListener('online', () => schedule(500));
  document.addEventListener('visibilitychange', () => { if (!st || !st.on) return; if (!document.hidden) schedule(300); else if (changed()) run(); });
  setInterval(() => { if (st && st.on && !document.hidden && !running && status !== 'mass' && changed()) { C.KEYS.forEach(k => { raws[k] = localStorage.getItem(k); }); schedule(2500); } }, 3000);
  setInterval(() => { if (st && st.on && !document.hidden && !running) run(); }, 60000);
}
window.RoundSync = { init, act, open, paint, summary, isOn: () => !!(st && st.on), allowMass: () => { if (st) st.massOk = true; } };
})();
