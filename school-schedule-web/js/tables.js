window.Tables = {
  configs: {
    classes: ['id','name','grade','shift','profile_id'],
    teachers: ['id','name','subjects','max_load'],
    subjects: ['id','name','difficulty'],
    classrooms: ['id','name','type','capacity']
  },
  renderEditor(target, key, rows, onUpdate, modelFactory){
    const columns = this.configs[key];
    const wrap = document.getElementById('table-editor-template').content.firstElementChild.cloneNode(true);
    const table = wrap.querySelector('table');
    const thead = `<tr>${columns.map(c=>`<th>${c}</th>`).join('')}<th></th></tr>`;
    const tbody = rows.map((row,i)=>`<tr>${columns.map(c=>`<td><input data-row="${i}" data-col="${c}" value="${Array.isArray(row[c]) ? row[c].join(';') : row[c] ?? ''}"></td>`).join('')}<td><button class="row-delete" data-del="${i}">x</button></td></tr>`).join('');
    table.innerHTML = thead + tbody;
    table.addEventListener('input', e=>{
      const el=e.target.closest('input'); if(!el) return;
      const r=rows[Number(el.dataset.row)];
      let val=el.value;
      if (el.dataset.col==='subjects') val = val.split(';').map(x=>x.trim()).filter(Boolean);
      if (['grade','shift','max_load','difficulty','capacity'].includes(el.dataset.col)) val = Number(val||0);
      r[el.dataset.col]=val; onUpdate();
    });
    table.addEventListener('click', e=>{
      const b=e.target.closest('[data-del]'); if(!b) return;
      rows.splice(Number(b.dataset.del),1); this.renderEditor(target,key,rows,onUpdate,modelFactory);
    });
    wrap.querySelector('.add-row').addEventListener('click', ()=>{ rows.push(modelFactory()); this.renderEditor(target,key,rows,onUpdate,modelFactory); });
    target.innerHTML=''; target.appendChild(wrap);
  }
};
