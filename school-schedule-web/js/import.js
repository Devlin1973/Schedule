window.Importer = {
  async file(file){
    const text = await file.text();
    if (file.name.endsWith('.json')) return JSON.parse(text);
    if (file.name.endsWith('.csv')) return { schedule_entries: Utils.parseCSV(text) };
    throw new Error('Неподдерживаемый формат');
  }
};
