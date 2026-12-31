/* equip-window.js - ปุ่ม Ctrl + Q เปิดหน้าต่าง Equipment Status (โบนัสรวมจากอุปกรณ์) */
(() => {
  const TABS = ['View All', 'Status', 'Ability', 'Combat', 'Race', 'Skill', 'Special'];
  const RACE = { all: 'ทุกเผ่า', formless: 'Formless', undead: 'Undead', brute: 'Brute', plant: 'Plant', insect: 'Insect',
    fish: 'Fish', demon: 'Demon', demihuman: 'Demi-Human', angel: 'Angel', dragon: 'Dragon' };
  const ELEMENT = { all: 'ทุกธาตุ', neutral: 'Neutral', water: 'Water', earth: 'Earth', fire: 'Fire', wind: 'Wind',
    poison: 'Poison', holy: 'Holy', dark: 'Dark', ghost: 'Ghost', undead: 'Undead' };
  const SIZE = { all: 'ทุกขนาด', s: 'ขนาดเล็ก', m: 'ขนาดกลาง', l: 'ขนาดใหญ่' };
  const CLASS = { all: 'ทุกประเภท', normal: 'ประเภททั่วไป', boss: 'ประเภท Boss' };

  // [key, ชื่อที่แสดง, หน่วย] เรียงตามลำดับในเกม
  const FIXED = { Status: [], Ability: [], Combat: [], Race: [], Special: [] };
  const add = (tab, list) => list.forEach(([key, label, unit = '']) => FIXED[tab].push([key, label, unit]));
  add('Status', ['str', 'agi', 'vit', 'int', 'dex', 'luk'].map((k) => [k, k.toUpperCase()]));
  add('Status', [['pAtk', 'P.ATK'], ['sMatk', 'S.MATK'], ['res', 'RES'], ['mres', 'MRES'], ['cRate', 'C.Rate'], ['hplus', 'H.Plus']]);
  add('Status', ['pow', 'sta', 'wis', 'spl', 'con', 'crt'].map((k) => [k, k.toUpperCase()]));
  add('Ability', [['hp', 'MAXHP'], ['sp', 'MAXSP'], ['hpPercent', 'MAXHP', '%'], ['spPercent', 'MAXSP', '%'], ['hit', 'HIT'],
    ['flee', 'FLEE'], ['perfectDodge', 'Perfect Dodge'], ['cri', 'CRI'], ['aspd', 'ASPD'], ['aspdPercent', 'ASPD', '%'],
    ['atkPercent', 'ATK', '%'], ['atk', 'ATK'], ['matkPercent', 'MATK', '%'], ['matk', 'MATK'], ['def', 'DEF'],
    ['defPercent', 'DEF', '%'], ['softDef', 'Soft DEF'], ['softDefPercent', 'Soft DEF', '%'], ['mdef', 'MDEF'],
    ['mdefPercent', 'MDEF', '%'], ['softMdef', 'Soft MDEF'], ['softMdefPercent', 'Soft MDEF', '%'],
    ['vct', 'ลดระยะเวลาร่ายแบบแปรผัน', '%'], ['vct_inc', 'เพิ่มระยะเวลาร่ายแบบแปรผัน', '%'],
    ['acd', 'ลด Global Cooldown', '%'], ['fct', 'ลดระยะเวลาร่ายแบบคงที่', 'วิ'], ['fctPercent', 'ลดระยะเวลาร่ายแบบคงที่', '%']]);
  add('Combat', [['range', 'Damage ทางกายภาพระยะไกล', '%'], ['melee', 'Damage ทางกายภาพระยะใกล้', '%'],
    ['criDmg', 'Critical Damage', '%'], ['dmg', 'Damage', '%'], ['p_final', 'Damage ทางกายภาพสุดท้าย', '%'],
    ['m_final', 'Damage ทางเวทมนตร์สุดท้าย', '%'], ['flatDmg', 'Damage เพิ่มเติม'], ['hitDmg', 'Damage ต่อ Hit']]);
  for (const [k, n] of Object.entries(SIZE)) add('Combat', [[`p_size_${k}`, `Damage ทางกายภาพต่อศัตรู${n}`, '%']]);
  for (const [k, n] of Object.entries(SIZE)) add('Combat', [[`m_size_${k}`, `Damage ทางเวทมนตร์ต่อศัตรู${n}`, '%']]);
  for (const [k, n] of Object.entries(CLASS)) add('Combat', [[`p_class_${k}`, `Damage ทางกายภาพต่อศัตรู${n}`, '%'],
    [`m_class_${k}`, `Damage ทางเวทมนตร์ต่อศัตรู${n}`, '%']]);
  for (const [k, n] of Object.entries(ELEMENT)) add('Race', [[`p_element_${k}`, `Damage ทางกายภาพต่อศัตรูธาตุ ${n}`, '%'],
    [`m_element_${k}`, `Damage ทางเวทมนตร์ต่อศัตรูธาตุ ${n}`, '%'], [`m_my_element_${k}`, `Damage ทางเวทมนตร์ธาตุ ${n}`, '%']]);
  for (const [k, n] of Object.entries(RACE)) add('Race', [[`p_race_${k}`, `Damage ทางกายภาพต่อศัตรูเผ่า ${n}`, '%'],
    [`m_race_${k}`, `Damage ทางเวทมนตร์ต่อศัตรูเผ่า ${n}`, '%']]);
  for (const [prefix, text] of [['p_pene', 'เพิกเฉยต่อพลังป้องกันทางกายภาพ'], ['m_pene', 'เพิกเฉยต่อพลังป้องกันทางเวทมนตร์']]) {
    for (const [k, n] of Object.entries(RACE)) add('Race', [[`${prefix}_race_${k}`, `${text}ของเผ่า ${n}`, '%']]);
    for (const [k, n] of Object.entries(CLASS)) add('Race', [[`${prefix}_class_${k}`, `${text}ของศัตรู${n}`, '%']]);
  }
  for (const [prefix, text] of [['pene_res', 'เพิกเฉยต่อความต้านทานทางกายภาพ'], ['pene_mres', 'เพิกเฉยต่อความต้านทานทางเวทมนตร์']]) {
    add('Race', [[prefix, text, '%']]);
    for (const [k, n] of Object.entries(RACE)) add('Race', [[`${prefix}_race_${k}`, `${text}ของเผ่า ${n}`, '%']]);
  }
  add('Special', [['exp', 'EXP ที่ได้รับจากมอนสเตอร์', '%'], ['drop', 'อัตรา Drop', '%'], ['perfectHit', 'Perfect Hit', '%'],
    ['ignore_size_penalty', 'ไม่สนใจ Size Penalty']]);

  // key ที่ไม่ต้องแสดง (allStatus/allTrait ถูกรวมเข้าแต่ละค่าแล้ว)
  const HIDE = new Set(['refine', 'weight', 'allStatus', 'allTrait', ...Object.values(FIXED).flat().map((r) => r[0])]);
  // ชื่อสกิลขึ้นต้นด้วยตัวพิมพ์ใหญ่ ส่วน key ภายในของตัวคำนวณไม่ใช่
  const isSkill = (k) => /^((cd|vct|fct|acd|fix_vct)__)?[A-Z]/.test(k);

  const num = (v) => Math.round(v * 100) / 100;
  const show = (v, unit) => (unit === 'วิ' ? `${num(v).toFixed(2)}วิ` : `${v > 0 ? '+' : ''}${num(v)}${unit}`);

  function rows(name) {
    const total = comp?.calculator?.totalEquipStatus || {};
    if (name === 'View All') return TABS.slice(1).flatMap(rows);
    if (name === 'Skill') {
      return Object.entries(total).filter(([k, v]) => !HIDE.has(k) && isSkill(k) && typeof v === 'number' && v)
        .map(([k, v]) => {
          const [type, skill] = k.includes('__') ? k.split('__') : ['', k];
          if (!type) return [show(v, '%'), `เพิ่ม Damage สกิล ${skill}`];
          const what = { cd: 'Cooldown', vct: 'ร่ายแปรผัน', fct: 'ร่ายคงที่', acd: 'Delay', fix_vct: 'ร่ายแปรผัน' }[type];
          return [`${num(v)}${type === 'vct' ? '%' : 'วิ'}`, `ลด ${what} สกิล ${skill}`];
        });
    }
    const out = FIXED[name].filter(([k]) => total[k]).map(([k, label, unit]) => [show(total[k], unit), label]);
    if (name === 'Special') {
      for (const [type, chance, per] of window.roDrainTotals?.() || []) {
        out.push([chance, `อัตราที่จะนำ ${per} ของ Damage ทางกายภาพ มาเป็น ${type}`]);
      }
    }
    return out;
  }

  let comp = null;
  let tab = 'View All';
  let win = null;

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };
  const button = (cls, text, onclick) => {
    const b = el('button', cls, text);
    b.type = 'button';
    b.onclick = onclick;
    return b;
  };
  function draw() {
    if (!win) return;
    const scroll = win.querySelector('.eq-list')?.scrollTop || 0;
    const bar = el('div', 'eq-bar');
    bar.append(el('span', '', 'Equipment Status'), button('eq-close', '×', close));
    bar.onpointerdown = drag;
    const tabs = el('div', 'eq-tabs');
    for (const name of TABS) {
      tabs.append(button(name === tab ? 'on' : '', name, () => { tab = name; win.querySelector('.eq-list').scrollTop = 0; draw(); }));
    }
    const list = el('div', 'eq-list');
    for (const [value, label] of rows(tab)) {
      const line = el('div', 'eq-row');
      line.append(el('b', '', value), el('span', '', label));
      list.append(line);
    }
    if (!list.childNodes.length) list.append(el('div', 'eq-none', 'ไม่มีโบนัสในหมวดนี้'));
    const main = el('div', 'eq-main');
    main.append(tabs, list);
    win.replaceChildren(bar, main);
    list.scrollTop = scroll;
  }

  function drag(e) {
    if (e.target.tagName === 'BUTTON') return;
    const r = win.getBoundingClientRect();
    const dx = e.clientX - r.left;
    const dy = e.clientY - r.top;
    const move = (m) => {
      win.style.transform = 'none';
      win.style.left = `${Math.min(Math.max(m.clientX - dx, 0), innerWidth - 80)}px`;
      win.style.top = `${Math.min(Math.max(m.clientY - dy, 0), innerHeight - 40)}px`;
    };
    const up = () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); };
    addEventListener('pointermove', move);
    addEventListener('pointerup', up);
  }

  function close() { win?.remove(); win = null; }
  function toggle() {
    if (win) return close();
    win = el('div');
    win.id = 'eq-window';
    win.setAttribute('role', 'dialog');
    win.setAttribute('aria-label', 'Equipment Status');
    document.body.append(win);
    draw();
  }

  addEventListener('keydown', (e) => {
    if (e.ctrlKey && !e.altKey && !e.shiftKey && e.code === 'KeyQ') { e.preventDefault(); toggle(); }
    else if (e.key === 'Escape' && win) close();
  });

  // ปุ่มอยู่ใต้กรอบ HP/SP ฝั่งขวาของ Status
  function place() {
    if (document.getElementById('eq-open')) return;
    const hp = [...document.querySelectorAll('div.col-12')]
      .find((d) => [...d.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim() === 'HP:'));
    const box = hp?.parentElement?.parentElement;
    if (!box) return;
    const wrap = el('div', 'col-12');
    wrap.id = 'eq-open';
    wrap.append(button('p-button p-button-sm p-button-outlined', 'Equipment Status', toggle));
    wrap.firstChild.title = 'เปิดหน้าต่าง Equipment Status (Ctrl+Q)';
    box.after(wrap);
  }

  const prev = window.roMultiSkill;
  window.roMultiSkill = (c) => {
    prev?.(c);
    comp = c;
    setTimeout(() => { place(); draw(); });
  };

  const style = document.createElement('style');
  style.textContent = `
#eq-open{display:flex;justify-content:center}
#eq-open button{width:auto}
#eq-window{position:fixed;z-index:2500;top:50%;left:50%;transform:translate(-50%,-50%);width:min(420px,96vw);height:min(640px,85vh);display:flex;flex-direction:column;
  background:var(--surface-overlay,#1f2d40);color:var(--text-color,#e6edf3);border:1px solid var(--surface-border,#304562);border-radius:8px;box-shadow:0 10px 30px rgba(0,0,0,.55)}
#eq-window .eq-bar{display:flex;justify-content:space-between;align-items:center;padding:.3rem .7rem;font-weight:700;cursor:move;touch-action:none;border-bottom:1px solid var(--surface-border,#304562)}
#eq-window button{font:inherit;color:inherit;background:transparent;border:0;cursor:pointer}
#eq-window .eq-close{font-size:1.3rem;line-height:1}
#eq-window .eq-main{display:flex;flex:1;min-height:0}
#eq-window .eq-tabs{flex:none;display:flex;flex-direction:column;border-right:1px solid var(--surface-border,#304562);overflow:auto}
#eq-window .eq-tabs button{padding:.55rem .5rem;font-size:.8rem;text-align:left;border-left:3px solid transparent}
#eq-window .eq-tabs button.on{border-left-color:var(--primary-color,#81c784);font-weight:700;background:rgba(127,127,127,.18)}
#eq-window .eq-list{flex:1;overflow:auto;font-size:.85rem}
#eq-window .eq-row{display:flex;gap:.6rem;padding:.12rem .5rem}
#eq-window .eq-row:nth-child(odd){background:rgba(127,127,127,.12)}
#eq-window .eq-row b{flex:none;width:4rem;text-align:right;color:#6cb6ff}
#eq-window .eq-none{padding:.6rem;opacity:.6}`;
  document.head.append(style);

  setInterval(() => { if (comp) place(); }, 800);
})();
