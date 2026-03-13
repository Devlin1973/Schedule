window.Storage = {
  async bootstrap(defaultData){
    await Database.open();
    const existing = await Database.getAll('school');
    if (existing.length) return;
    for (const [store, values] of Object.entries(defaultData)) {
      const rows = Array.isArray(values) ? values : [values];
      for (const row of rows) await Database.put(store, row);
    }
  },
  async readAll(){
    const out = {};
    for (const store of Database.STORES) out[store] = await Database.getAll(store);
    return out;
  },
  async overwrite(data){
    for (const store of Database.STORES) {
      await Database.clear(store);
      const values = data[store] ?? [];
      for (const row of (Array.isArray(values) ? values : [values])) await Database.put(store, row);
    }
  }
};
