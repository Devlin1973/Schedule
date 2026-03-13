window.addEventListener('DOMContentLoaded', async () => {
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./service_worker.js').catch(()=>{});
  const [defaultData, federalPlan, subjectRules] = await Promise.all([
    fetch('data/default_data.json').then(r=>r.json()),
    FederalPlan.load(),
    SubjectRules.load()
  ]);

  await Storage.bootstrap(defaultData);
  const state = await Storage.readAll();
  state.school = state.school[0] || Models.emptySchool();
  state.federalPlan = federalPlan;
  state.subjectRules = subjectRules;

  const tabContent = document.getElementById('tab-content');
  const scheduleContainer = document.getElementById('schedule-container');
  const report = document.getElementById('generation-report');
  UI.renderMenu(document.getElementById('main-menu'));
  UI.renderTabs(document.getElementById('tabs'), renderTab);

  function persist(){ Storage.overwrite({ ...state, school: [state.school], federal_hours:[{id:'federal', plan: state.federalPlan}] }); }
  function renderSchedule(){ ScheduleView.render(scheduleContainer, state.classes, state.schedule_entries); ScheduleView.enableDragAndDrop(scheduleContainer, state, ()=>{persist(); renderSchedule();}); }
  function validate(){ const issues = Validator.validateAll(state); UI.renderReport(report, issues, []); return issues; }

  function renderTab(tab){
    if (tab === 0) {
      tabContent.innerHTML = `<label>Название школы <input id="school-name" value="${state.school.name}"></label>`;
      tabContent.querySelector('#school-name').oninput = e => { state.school.name = e.target.value; persist(); };
      return;
    }
    if (tab === 1) return Tables.renderEditor(tabContent, 'classes', state.classes, persist, Models.classModel);
    if (tab === 2) return Tables.renderEditor(tabContent, 'teachers', state.teachers, persist, Models.teacherModel);
    if (tab === 3) return Tables.renderEditor(tabContent, 'subjects', state.subjects, persist, Models.subjectModel);
    if (tab === 4) return Tables.renderEditor(tabContent, 'classrooms', state.classrooms, persist, Models.classroomModel);
    tabContent.innerHTML = '<p>Вкладка содержит агрегированные отчеты и проверки.</p>';
  }

  document.getElementById('btn-generate').onclick = () => {
    const { schedule, unscheduled } = Algorithm.generate(state);
    state.schedule_entries = schedule;
    persist();
    renderSchedule();
    const issues = validate();
    UI.renderReport(report, issues, unscheduled);
  };
  document.getElementById('btn-validate').onclick = validate;
  document.getElementById('btn-export-json').onclick = () => Exporter.toJSON(state);
  document.getElementById('btn-export-csv').onclick = () => Exporter.toCSV(state);
  document.getElementById('btn-export-html').onclick = () => Exporter.toHTML(state);
  document.getElementById('file-import').onchange = async (e) => {
    const file = e.target.files[0]; if (!file) return;
    try {
      const data = await Importer.file(file);
      Object.assign(state, data);
      await Storage.overwrite({ ...state, school:[state.school] });
      renderSchedule();
      validate();
    } catch (err) { alert(err.message); }
  };

  renderTab(0);
  renderSchedule();
  validate();
});
