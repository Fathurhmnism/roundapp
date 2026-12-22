/* roundapp sync — inti: memecah data jadi catatan kecil, mengunci (AES-GCM), dan menggabungkan per catatan.
   Tanpa tampilan. Tiap catatan punya waktu ubah t; yang terbaru menang. Yang dihapus meninggalkan penanda (d:1).
   Data asli tetap di localStorage; status sync (kunci, sidik, cursor) di IndexedDB perangkat ini. */
(function () {
'use strict';
/* arr: daftar ber-id · dict: kamus · ord: urutan daftar ikut disimpan · skip: khusus perangkat ini */
const STORES = {
  'arus.v2': { arr: ['accounts', 'categories', 'transactions', 'inbox'], dict: ['merchantMap', 'catBudget'], ord: ['accounts', 'categories'], skip: ['v', 'seen', 'lastBackup', 'hideWealth'], ready: d => !!d.setupDone },
  'shell.v1': { arr: ['pending', 'meals'], dict: ['dishes'], ord: [], skip: ['v'] },
  'tasks.v1': { arr: ['lists', 'tasks'], dict: [], ord: ['lists'], skip: ['v', 'reminders'] },
  'rep.v1': { arr: ['checkins'], dict: ['log'], ord: [], skip: ['v'] }
};
const KEYS = Object.keys(STORES), SEP = '\u0001';
const isObj = x => x && typeof x === 'object' && !Array.isArray(x);
const canon = v => Array.isArray(v) ? '[' + v.map(x => canon(x === undefined ? null : x)).join(',') + ']' : isObj(v) ? '{' + Object.keys(v).filter(k => v[k] !== undefined).sort().map(k => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}' : JSON.stringify(v);
function hash(v) { const s = canon(v); let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909); return (b >>> 0).toString(36) + (a >>> 0).toString(36) + s.length.toString(36); }
function readStore(k) { try { const d = JSON.parse(localStorage.getItem(k)); return isObj(d) ? d : null; } catch (e) { return null; } }

function flatten(k, d) {
  const c = STORES[k], out = new Map();
  for (const f of Object.keys(d)) {
    if (c.skip.includes(f) || d[f] === undefined) continue;
    if (c.arr.includes(f) && Array.isArray(d[f])) { d[f].forEach(x => { if (x && x.id != null) out.set(f + SEP + x.id, x); }); if (c.ord.includes(f)) out.set('#' + SEP + f, d[f].map(x => x.id)); }
    else if (c.dict.includes(f) && isObj(d[f])) for (const q of Object.keys(d[f])) out.set(f + SEP + q, d[f][q]);
    else out.set(f, d[f]);
  }
  return out;
}
/* pasang perubahan [{p,v,d}] ke objek data */
function patch(k, d, list) {
  const c = STORES[k], orders = {};
  for (const r of list) {
    const i = r.p.indexOf(SEP), f = i < 0 ? r.p : r.p.slice(0, i), q = i < 0 ? null : r.p.slice(i + 1);
    if (['__proto__', 'constructor', 'prototype'].includes(f) || q === '__proto__') continue;
    if (f === '#') { if (!r.d && c.ord.includes(q)) orders[q] = r.v; continue; }
    if (q === null) { if (c.skip.includes(f)) continue; if (r.d) delete d[f]; else d[f] = r.v; continue; }
    if (c.arr.includes(f)) { const a = d[f] = Array.isArray(d[f]) ? d[f] : [], at = a.findIndex(x => x && String(x.id) === q); if (r.d) { if (at >= 0) a.splice(at, 1); } else if (at >= 0) a[at] = r.v; else a.push(r.v); }
    else if (c.dict.includes(f)) { const o = d[f] = isObj(d[f]) ? d[f] : {}; if (r.d) delete o[q]; else o[q] = r.v; }
  }
  for (const f in orders) if (Array.isArray(d[f])) { const pos = new Map(orders[f].map((id, i) => [id, i])); d[f] = d[f].map((x, i) => [x, pos.has(x.id) ? pos.get(x.id) : 1e6 + i]).sort((a, b) => a[1] - b[1]).map(x => x[0]); }
  return d;
}
/* bandingkan data sekarang dengan sidik terakhir; yang berubah ditandai kotor. Mengembalikan jumlah yang dihapus. */
function absorb(k, d, sh, t) {
  const cur = flatten(k, d), pre = k + SEP; let gone = 0, live = 0;
  for (const [p, v] of cur) { const h = hash(v), s = sh[pre + p]; if (!s || s.d || s.h !== h) sh[pre + p] = { h, t: s ? Math.max(t, s.t + 1) : t, y: 1 }; }
  for (const id in sh) if (id.startsWith(pre) && !sh[id].d) { live++; if (!cur.has(id.slice(pre.length))) { gone++; sh[id] = { h: '', t: Math.max(t, sh[id].t + 1), y: 1, d: 1 }; } }
  return { gone, live };
}
/* catatan dari server lawan sidik lokal: kembalikan yang harus dipasang */
function merge(k, sh, remote) {
  const out = [];
  for (const r of remote) {
    const id = k + SEP + r.p, s = sh[id], h = r.d ? '' : hash(r.v);
    if (s && s.h === h && !!s.d === !!r.d) { if (r.t >= s.t) sh[id] = Object.assign({ h, t: r.t }, r.d ? { d: 1 } : {}); continue; }
    if (!s || r.t > s.t || (r.t === s.t && h > s.h)) { sh[id] = Object.assign({ h, t: r.t }, r.d ? { d: 1 } : {}); out.push(r); }
    else s.y = 1; // milik kita lebih baru: kirim (lagi)
  }
  return out;
}

/* ---------- kunci ---------- */
const te = new TextEncoder(), td = new TextDecoder();
const b64u = u8 => btoa(String.fromCharCode(...u8)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
async function makeKeys(phrase, uid) {
  const base = await crypto.subtle.importKey('raw', te.encode(phrase.normalize('NFKD')), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: te.encode('roundapp-sync-v1:' + uid), iterations: 600000 }, base, 512);
  return { enc: await crypto.subtle.importKey('raw', bits.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']), mac: await crypto.subtle.importKey('raw', bits.slice(32), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']) };
}
async function lock(keys, obj, tag) { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: te.encode(tag) }, keys.enc, te.encode(JSON.stringify(obj)))), o = new Uint8Array(12 + c.length); o.set(iv); o.set(c, 12); return o; }
async function unlock(keys, u8, tag) { return JSON.parse(td.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u8.slice(0, 12), additionalData: te.encode(tag) }, keys.enc, u8.slice(12)))); }
const recId = async (keys, id) => b64u(new Uint8Array(await crypto.subtle.sign('HMAC', keys.mac, te.encode(id))).slice(0, 20));

/* ---------- IndexedDB ---------- */
let dbp = null;
const idb = () => dbp || (dbp = new Promise((ok, no) => { const r = indexedDB.open('roundapp-sync', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => ok(r.result); r.onerror = () => { dbp = null; no(r.error); }; }));
const kv = (mode, fn) => idb().then(d => new Promise((ok, no) => { const t = d.transaction('kv', mode), q = fn(t.objectStore('kv')); t.oncomplete = () => ok(q && q.result); t.onerror = t.onabort = () => no(t.error); }));
const get = k => kv('readonly', s => s.get(k)), put = (k, v) => kv('readwrite', s => s.put(v, k)), clear = () => kv('readwrite', s => s.clear());

window.RoundSyncCore = { STORES, KEYS, SEP, flatten, patch, absorb, merge, hash, readStore, makeKeys, lock, unlock, recId, get, put, clear, b64u };
})();
