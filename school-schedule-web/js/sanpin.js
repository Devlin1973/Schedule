window.SanPin = {
  maxLessonsByGrade(grade){ if (grade <= 4) return 5; if (grade <= 6) return 6; if (grade <= 9) return 7; return 8; },
  validateDayLoad(entries, classInfo){
    const max = this.maxLessonsByGrade(Number(classInfo.grade));
    if (entries.length > max) return { level: 'bad', message: `Превышен лимит уроков (${entries.length}/${max})` };
    return { level: 'ok', message: 'Лимит уроков соблюден' };
  },
  validateComplexPlacement(entries, subjects){
    const bad = entries.filter(e => {
      const s = subjects.find(x => x.name === e.subject);
      return s && s.difficulty >= 4 && ![2,3,4].includes(e.lesson);
    });
    return bad.length ? { level:'warn', message:`Сложные предметы не на 2-4 уроках: ${bad.length}` } : { level:'ok', message:'Сложность размещена корректно' };
  }
};
