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
    const group = el('div', 'p-inputgroup');
    const select = el('select', 'p-inputtext');
    select.append(new Option('-', ''), ...options.map((o) => new Option(o.label, o.value)));
    select.value = options.some((o) => o.value === state.skills[i]) ? state.skills[i] : '';
    select.onchange = () => { state.skills[i] = select.value; select.blur(); recalc(); };
    group.append(el('span', 'p-inputgroup-addon skill_hilight_label', `Skill ${i + 2}`), select);
    box.append(group);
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
    // แถว Skill แรกที่มองเห็นอยู่ (มี 2 แบบ ซ่อนอยู่ 1)
    const first = [...document.querySelectorAll('app-ro-calculator .skill-selection')].find((n) => n.offsetParent);
    if (!first) return;
    const group = first.querySelector('.p-inputgroup');
    const grid = first.parentElement;

    let toggle = group.querySelector('#ms-toggle');
    if (!toggle) {
      document.getElementById('ms-toggle')?.remove();
      toggle = el('button');
      toggle.id = 'ms-toggle';
      toggle.type = 'button';
      toggle.onclick = () => { state.on = !state.on; recalc(); };
      group.append(toggle);
    }
    toggle.className = 'p-button p-button-sm' + (state.on ? '' : ' p-button-outlined');
    toggle.textContent = state.on ? '− Skill' : '+ Skill';
    toggle.title = state.on ? 'ซ่อน Skill 2-4' : 'แสดง Skill 2-4';

    let root = document.getElementById('multi-skill');
    if (root && root.contains(document.activeElement)) return;
    if (!root) {
      root = el('div', 'col-12');
      root.id = 'multi-skill';
    }
    const selections = grid.querySelectorAll(':scope > .skill-selection');
    const last = selections[selections.length - 1];
    if (last.nextElementSibling !== root) last.after(root);
    root.hidden = !state.on;
    root.replaceChildren(...(state.on ? [0, 1, 2].map(row) : []));
  }

  const style = document.createElement('style');
  style.textContent = `
#ms-toggle{flex:none;width:auto;white-space:nowrap}
#multi-skill{padding:0}
.ms-row{margin-top:.25rem}
#multi-skill .p-inputgroup-addon{color:#fac146;background:#121212;min-width:60px}
.ms-row select{flex:1;min-width:0;padding:.4rem}
.ms-info{display:flex;flex-wrap:wrap;gap:.15rem .75rem;margin:.25rem 0 .4rem;font-size:.9rem}
.ms-info b{color:#ff9138}`;
  document.head.append(style);

  // แผง Battle Summary ถูกสร้างใหม่ได้เมื่อพับ/กาง
  setInterval(() => { if (comp && (!document.getElementById('multi-skill') || !document.getElementById('ms-toggle'))) render(); }, 800);
})();
