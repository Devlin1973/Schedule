window.ControlWorks = {
  validate(entries){
    const total = entries.length;
    const controls = entries.filter(e=>e.controlWork).length;
    const perDay = new Map();
    for (const e of entries.filter(x=>x.controlWork)) perDay.set(e.day, (perDay.get(e.day)||0)+1);
    const tooManyByDay = [...perDay.values()].some(v=>v>1);
    const ratio = total ? controls / total : 0;
    const bad = ratio > 0.1 || tooManyByDay;
    return { level: bad ? 'bad':'ok', message: `Контрольные: ${controls}/${total} (${Math.round(ratio*100)}%)` };
  }
};
