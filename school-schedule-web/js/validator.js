window.Validator = {
  validateAll(state){
    const issues = [];
    const entries = state.schedule_entries;
    const bySlot = new Map();
    for (const e of entries) {
      const kClass = `C:${e.class}-${e.day}-${e.lesson}`;
      const kTeach = `T:${e.teacher}-${e.day}-${e.lesson}`;
      const kRoom = `R:${e.classroom}-${e.day}-${e.lesson}`;
      [kClass,kTeach,kRoom].forEach(k=>bySlot.set(k, (bySlot.get(k)||0)+1));
    }
    for (const [k,v] of bySlot.entries()) if (v>1) issues.push({ level:'bad', message:`Конфликт: ${k} x${v}` });
    for (const cl of state.classes) {
      const classEntries = entries.filter(e=>e.class===cl.name);
      const san = SanPin.validateDayLoad(classEntries, cl); issues.push(san);
      issues.push(SanPin.validateComplexPlacement(classEntries, state.subjects));
      issues.push(Homework.validate(classEntries, cl));
      issues.push(ControlWorks.validate(classEntries));
      for (const e of classEntries) {
        const ok = SubjectRules.isAllowed(state.subjectRules, e.subject, Number(cl.grade));
        if (!ok) issues.push({ level:'bad', message:`Предмет ${e.subject} не разрешен для ${cl.grade} класса`});
      }
    }
    return issues;
  }
};
