window.Algorithm = {
  generate(state){
    const unscheduled = [];
    const schedule = [];
    const teacherBusy = new Set();
    const roomBusy = new Set();
    const classBusy = new Set();

    const lessonsToPlace = [];
    state.classes.forEach(cls => {
      Object.entries(state.federalPlan?.[cls.grade] || {}).forEach(([subject, hours]) => {
        for (let i=0;i<hours;i++) lessonsToPlace.push({ class: cls.name, grade: cls.grade, subject });
      });
    });

    lessonsToPlace.sort((a,b)=>{
      const sa = state.subjects.find(s=>s.name===a.subject)?.difficulty ?? 1;
      const sb = state.subjects.find(s=>s.name===b.subject)?.difficulty ?? 1;
      return sb - sa;
    });

    for (const item of lessonsToPlace) {
      let placed = false;
      const teacher = state.teachers.find(t => t.subjects.includes(item.subject));
      const classroom = state.classrooms.find(r => r.type === 'general') || state.classrooms[0];
      if (!teacher || !classroom) { unscheduled.push(item); continue; }
      for (let day=0; day<Utils.DAYS.length && !placed; day++) {
        for (let lesson=1; lesson<=8 && !placed; lesson++) {
          const ck=`${item.class}-${day}-${lesson}`;
          const tk=`${teacher.name}-${day}-${lesson}`;
          const rk=`${classroom.name}-${day}-${lesson}`;
          if (classBusy.has(ck)||teacherBusy.has(tk)||roomBusy.has(rk)) continue;
          if ((state.subjects.find(s=>s.name===item.subject)?.difficulty ?? 1) >= 4 && ![2,3,4].includes(lesson)) continue;
          classBusy.add(ck); teacherBusy.add(tk); roomBusy.add(rk);
          schedule.push({ id:Utils.uid('entry'), class:item.class, day, lesson, subject:item.subject, teacher:teacher.name, classroom:classroom.name, controlWork:false, homeworkMinutes:20 });
          placed = true;
        }
      }
      if (!placed) unscheduled.push(item);
    }

    return { schedule, unscheduled };
  }
};
