/* multi-skill.js - คำนวณ Skill 2, 3, 4 เพิ่ม (ปิดเป็นค่าเริ่มต้น) */
(() => {
  const KEY = 'multiSkill';
  let state = { on: false, skills: ['', '', ''] };
  try { state = Object.assign(state, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };
  let comp = null;
  let options = [];
  let results = [null, null, null];

  const fmt = (n) => Math.floor(n || 0).toLocaleString('en-US');

  function listSkills(c) {
    return (c.atkSkills || []).flatMap((s) =>
      (s.levelList && s.levelList.length ? s.levelList : [s]).map((x) => ({ label: x.label || s.label, value: x.value })));
  }

  // หน้าคำนวณเรียกฟังก์ชันนี้ทุกครั้งที่คำนวณใหม่
  window.roMultiSkill = (c) => {
    comp = c;
    options = listSkills(c);
    results = [null, null, null];
    if (state.on) {
      const main = c.model.selectedAtkSkill;
      state.skills.forEach((value, i) => {
        if (!options.some((o) => o.value === value)) return;
        try {
          c.model.selectedAtkSkill = value;
          const t = c.prepare(c.calculator2).getTotalSummary();
          results[i] = { dmg: t.dmg, skill: t.calcSkill };
        } catch (e) {
          console.warn('multi-skill', value, e);
        } finally {
          c.model.selectedAtkSkill = main;
        }
      });
    }
    setTimeout(render);
  };

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };

  function recalc() {
    save();
    if (comp) comp.onAtkSkillChange();
    render();
  }

  function row(i) {
    const box = el('div', 'ms-row');
    const label = el('label', 'ms-label', `Skill ${i + 2}`);
    const select = el('select', 'p-inputtext');
    select.append(new Option('-', ''), ...options.map((o) => new Option(o.label, o.value)));
    select.value = options.some((o) => o.value === state.skills[i]) ? state.skills[i] : '';
    select.onchange = () => { state.skills[i] = select.value; recalc(); };
    label.append(select);
    box.append(label);
    const r = results[i];
    if (r && r.dmg) {
      const d = r.dmg;
      const s = r.skill || {};
      const info = el('div', 'ms-info');
      const add = (name, value) => {
        const item = el('span', '', `${name}: `);
        item.append(el('b', '', value));
        info.append(item);
      };
      add('BaseSkill', `${fmt(s.baseSkillDamage)}%`);
      add(d.skillCanCri ? 'SkillCri' : 'Skill', `${fmt(d.skillMinDamage)} - ${fmt(d.skillMaxDamage)}`);
      if (d.skillCanCri) add('NoCri', fmt(d.skillMaxDamageNoCri));
      if (d.skillMaxDamage2) add(d.skillPart2Label || 'Part 2', fmt(d.skillMaxDamage2));
      add('Skill/s', `${s.totalHitPerSec ?? '-'}`);
      add('DPS', fmt(d.skillDps));
      box.append(info);
    }
    return box;
  }

  function render() {
    const tab = [...document.querySelectorAll('app-ro-calculator .p-accordion-tab')]
      .find((t) => t.querySelector('.p-accordion-header')?.textContent.includes('Battle Summary'));
    const content = tab && tab.querySelector('.p-accordion-content');
    if (!content) return;
    let root = content.querySelector('#multi-skill');
    if (root && root.contains(document.activeElement) && document.activeElement.tagName === 'SELECT') return;
    if (!root) {
      root = el('div');
      root.id = 'multi-skill';
      content.append(root);
    }
    const toggle = el('button', 'p-button p-button-sm' + (state.on ? '' : ' p-button-outlined'), `Multi Skill: ${state.on ? 'ON' : 'OFF'}`);
    toggle.type = 'button';
    toggle.onclick = () => { state.on = !state.on; recalc(); };
    root.replaceChildren(toggle, ...(state.on ? [0, 1, 2].map(row) : []));
  }

  const style = document.createElement('style');
  style.textContent = `
#multi-skill{margin-top:.75rem;border-top:1px solid var(--surface-border);padding-top:.75rem}
.ms-row{margin-top:.6rem}
.ms-label{display:flex;align-items:center;gap:.5rem;color:#fac146;white-space:nowrap}
.ms-label select{flex:1;min-width:0;padding:.4rem}
.ms-info{display:flex;flex-wrap:wrap;gap:.25rem 1rem;margin-top:.3rem}
.ms-info b{color:#ff9138}`;
  document.head.append(style);

  // แผง Battle Summary ถูกสร้างใหม่ได้เมื่อพับ/กาง
  setInterval(() => { if (comp && !document.getElementById('multi-skill')) render(); }, 800);
})();
