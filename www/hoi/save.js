// hoi/save.js
// Saved games in IndexedDB (kept inside the app on the phone). Slots: 'auto' (autosave on the first
// of every month), 'ironman' (the only save of an ironman game) and numbered manual slots.

const DB = 'hearts67';
const STORE = 'saves';

function open() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => { req.result.createObjectStore(STORE, { keyPath: 'slot' }); };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
async function tx(mode, fn) {
  const db = await open();
  return new Promise((resolve, reject) => {
    const t = db.transaction(STORE, mode);
    const st = t.objectStore(STORE);
    const out = fn(st);
    t.oncomplete = () => { db.close(); resolve(out && out.result !== undefined ? out.result : out); };
    t.onerror = () => { db.close(); reject(t.error); };
  });
}

export async function saveGame(slot, data, meta) {
  const rec = { slot: String(slot), time: Date.now(), meta, data: JSON.stringify(data) };
  await tx('readwrite', (st) => st.put(rec));
  return rec;
}
export async function loadSave(slot) {
  try {
    const rec = await tx('readonly', (st) => st.get(String(slot)));
    return rec ? JSON.parse(rec.data) : null;
  } catch (_) { return null; }
}
export async function listSaves() {
  try {
    const all = await tx('readonly', (st) => st.getAll());
    return (all || []).map((r) => ({ slot: r.slot, time: r.time, meta: r.meta })).sort((a, b) => b.time - a.time);
  } catch (_) { return []; }
}
export async function deleteSave(slot) {
  try { await tx('readwrite', (st) => st.delete(String(slot))); } catch (_) { /* nothing to delete */ }
}
