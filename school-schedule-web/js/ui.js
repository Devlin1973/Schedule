window.UI = {
  tabs: ['Школа','Классы','Учителя','Предметы','Кабинеты','Учебный план','Расписание','СанПиН'],
  menu: ['Данные','Расписание','Генерация','Отчеты','Экспорт','Настройки'],
  renderMenu(target){ target.innerHTML = this.menu.map(m=>`<button>${m}</button>`).join(''); },
  renderTabs(target, onTab){ target.innerHTML = this.tabs.map((t,i)=>`<button data-tab="${i}">${t}</button>`).join(''); target.onclick=e=>{const b=e.target.closest('[data-tab]'); if(b) onTab(Number(b.dataset.tab));}; },
  renderReport(target, issues, unscheduled){
    const c = { ok:0,warn:0,bad:0 }; issues.forEach(i=>c[i.level] = (c[i.level]||0)+1);
    target.innerHTML = `
<span class="badge-ok">OK: ${c.ok||0}</span> | <span class="badge-warn">Warn: ${c.warn||0}</span> | <span class="badge-bad">Bad: ${c.bad||0}</span>
Нерасписанных часов: ${unscheduled.length}
${issues.slice(0,20).map(i=>`- [${i.level}] ${i.message}`).join('\n')}`;
  }
};
