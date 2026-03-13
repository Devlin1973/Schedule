window.Utils = {
  DAYS: ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'],
  LESSONS: [1,2,3,4,5,6,7,8],
  uid(prefix='id'){ return `${prefix}_${Math.random().toString(36).slice(2,9)}`; },
  deepClone(v){ return JSON.parse(JSON.stringify(v)); },
  download(filename, content, type='text/plain'){ const b = new Blob([content], { type }); const a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download=filename; a.click(); URL.revokeObjectURL(a.href); },
  parseCSV(text){ const lines=text.trim().split(/\r?\n/); const headers=lines.shift().split(',').map(h=>h.trim()); return lines.map(l=>{ const values=l.split(','); const o={}; headers.forEach((h,i)=>o[h]=values[i]?.trim() ?? ''); return o;}); },
  toCSV(rows){ if(!rows.length) return ''; const h=Object.keys(rows[0]); return [h.join(','), ...rows.map(r=>h.map(k=>String(r[k]??'')).join(','))].join('\n'); }
};
