window.ScheduleView = {
  render(container, classes, entries){
    const byClass = new Map(classes.map(c=>[c.name, entries.filter(e=>e.class===c.name)]));
    container.innerHTML = '';
    classes.forEach(cls => {
      const wrap = document.createElement('div');
      wrap.innerHTML = `<h3>${cls.name} (${cls.grade})</h3>`;
      const table = document.createElement('table');
      table.className = 'schedule-table';
      const head = `<tr><th>Урок</th>${Utils.DAYS.map(d=>`<th>${d}</th>`).join('')}</tr>`;
      const rows = Utils.LESSONS.map(lesson => {
        const tds = Utils.DAYS.map((_, day) => {
          const e = byClass.get(cls.name).find(x=>x.day===day && x.lesson===lesson);
          const c = e ? `<div draggable="true" data-id="${e.id}" class="schedule-cell ok"><b>${e.subject}</b><br><span class="small">${e.teacher} | ${e.classroom}</span></div>` : '<div class="schedule-cell warn"></div>';
          return `<td data-class="${cls.name}" data-day="${day}" data-lesson="${lesson}">${c}</td>`;
        }).join('');
        return `<tr><th>${lesson}</th>${tds}</tr>`;
      }).join('');
      table.innerHTML = head + rows;
      wrap.appendChild(table);
      container.appendChild(wrap);
    });
  },
  enableDragAndDrop(container, state, onChange){
    let draggedId = null;
    container.addEventListener('dragstart', e=>{ const n=e.target.closest('.schedule-cell'); if(n) draggedId=n.dataset.id; });
    container.addEventListener('dragover', e=>{ if(e.target.closest('td')) e.preventDefault(); });
    container.addEventListener('drop', e=>{
      const td = e.target.closest('td');
      if (!td || !draggedId) return;
      const entry = state.schedule_entries.find(x=>x.id===draggedId);
      if (!entry) return;
      entry.class = td.dataset.class; entry.day = Number(td.dataset.day); entry.lesson = Number(td.dataset.lesson);
      onChange();
    });
  }
};
