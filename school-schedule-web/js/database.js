window.Database = (() => {
  const DB_NAME = 'school_schedule_web';
  const DB_VERSION = 1;
  const STORES = ['school','classes','teachers','subjects','classrooms','schedule_entries','rules','federal_hours','control_works','homework_limits','profiles'];
  let db;

  function open(){
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => { db = req.result; STORES.forEach(s=>{ if(!db.objectStoreNames.contains(s)) db.createObjectStore(s,{keyPath:'id'}); }); };
      req.onsuccess = () => { db = req.result; resolve(db); };
      req.onerror = () => reject(req.error);
    });
  }

  function tx(store, mode='readonly'){ return db.transaction(store, mode).objectStore(store); }

  async function put(store, value){ return new Promise((res, rej)=>{ const r=tx(store,'readwrite').put(value); r.onsuccess=()=>res(value); r.onerror=()=>rej(r.error); }); }
  async function getAll(store){ return new Promise((res, rej)=>{ const r=tx(store).getAll(); r.onsuccess=()=>res(r.result); r.onerror=()=>rej(r.error); }); }
  async function clear(store){ return new Promise((res, rej)=>{ const r=tx(store,'readwrite').clear(); r.onsuccess=()=>res(); r.onerror=()=>rej(r.error); }); }

  return { open, put, getAll, clear, STORES };
})();
