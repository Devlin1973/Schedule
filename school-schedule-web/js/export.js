window.Exporter = {
  toJSON(state){ Utils.download('schedule.json', JSON.stringify(state,null,2), 'application/json'); },
  toCSV(state){ Utils.download('schedule.csv', Utils.toCSV(state.schedule_entries), 'text/csv'); },
  toHTML(state){
    const html = `<!doctype html><html><head><meta charset='utf-8'><title>Schedule</title></head><body><pre>${JSON.stringify(state.schedule_entries,null,2)}</pre></body></html>`;
    Utils.download('schedule.html', html, 'text/html');
  }
};
