window.SubjectRules = {
  async load(){ const r = await fetch('data/federal_subject_rules_2026.json'); return r.json(); },
  isAllowed(rules, subjectName, grade){
    const rule = rules[subjectName];
    if (!rule) return true;
    return grade >= rule.min_grade && grade <= rule.max_grade;
  }
};
