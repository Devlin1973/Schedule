window.Homework = {
  limitByGrade(grade){ if (grade === 1) return 60; if (grade <= 3) return 90; if (grade === 4) return 120; return 210; },
  validate(entries, classInfo){
    const total = entries.reduce((s,e)=>s+Number(e.homeworkMinutes||0),0);
    const lim = this.limitByGrade(Number(classInfo.grade));
    return { level: total > lim ? 'warn':'ok', message: `Домашнее задание: ${total}/${lim} мин.` };
  }
};
