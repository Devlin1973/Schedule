window.FederalPlan = {
  async load(){ const r = await fetch('data/federal_hours_2026.json'); return r.json(); },
  getHours(plan, grade, subject){ return plan?.[grade]?.[subject] ?? 0; }
};
