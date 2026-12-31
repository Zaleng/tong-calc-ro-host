/* equip-window.js - ปุ่ม Ctrl + Q เปิดหน้าต่าง Equipment แสดงอุปกรณ์ที่สวมอยู่ */
(() => {
  const TABS = {
    General: [['headUpper', 'Upper'], ['headMiddle', 'Middle'], ['headLower', 'Lower'], ['armor', 'Armor'],
      ['weapon', 'Weapon'], ['shield', 'Shield'], ['garment', 'Garment'], ['boot', 'Boot'],
      ['accRight', 'Acc. Right'], ['accLeft', 'Acc. Left'], ['ammo', 'Ammo'], ['pet', 'Pet']],
    Costume: [['costumeUpper', 'Upper'], ['costumeMiddle', 'Middle'], ['costumeLower', 'Lower'], ['costumeGarment', 'Garment']],
    Shadow: [['shadowWeapon', 'Weapon'], ['shadowShield', 'Shield'], ['shadowArmor', 'Armor'], ['shadowBoot', 'Boot'],
      ['shadowEarring', 'Earring'], ['shadowPendant', 'Pendant']],
  };
  let comp = null;
  let tab = 'General';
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
  const icon = (item) => {
    const img = el('img');
    img.alt = '';
    img.src = `assets/demo/images/items/${item.id}.png`;
    img.onerror = () => { img.style.visibility = 'hidden'; };
    return img;
  };

  // การ์ดและ enchant ของช่องนั้น
  function extras(map, slot) {
    const cap = slot.replace(/^costume/, '');
    const re = slot === 'weapon' || !slot.startsWith('costume')
      ? new RegExp(`^${slot}(Card|Enchant)\\d*$`)
      : new RegExp(`^costumeEnchant${cap}\\d*$`);
    return [...map].filter(([k, v]) => v && re.test(k)).map(([, v]) => v);
  }

  function cell(slot, label) {
    const calc = comp?.calculator;
    const map = calc?.equipItem || new Map();
    let item = map.get(slot);
    let slotName = label;
    // อาวุธมือซ้ายใช้ช่องเดียวกับโล่
    if (slot === 'shield' && !item && map.get('leftWeapon')) { slot = 'leftWeapon'; item = map.get(slot); slotName = 'Left Weapon'; }
    const box = el('div', 'eq-cell');
    const pic = el('div', 'eq-pic');
    if (item) pic.append(icon(item));
    const info = el('div', 'eq-info');
    const sub = extras(map, slot);
    if (item) {
      const refine = calc.mapRefine.get(slot);
      const grade = calc.mapGrade?.get(slot);
      const g = typeof grade === 'string' && grade ? `[${grade}] ` : '';
      info.append(el('div', 'eq-name', `${g}${refine ? `+${refine} ` : ''}${item.name}`));
    } else {
      info.append(el('div', 'eq-empty', slotName));
    }
    for (const s of sub) {
      const line = el('div', 'eq-sub');
      line.append(icon(s), el('span', '', s.name));
      info.append(line);
    }
    box.title = slotName;
    box.append(pic, info);
    return box;
  }

  function draw() {
    if (!win) return;
    const bar = el('div', 'eq-bar');
    bar.append(el('span', '', 'Equipment'), button('eq-close', '×', close));
    bar.onpointerdown = drag;
    const tabs = el('div', 'eq-tabs');
    for (const name of Object.keys(TABS)) {
      tabs.append(button(name === tab ? 'on' : '', name, () => { tab = name; draw(); }));
    }
    const grid = el('div', 'eq-grid');
    for (const [slot, label] of TABS[tab]) grid.append(cell(slot, label));
    win.replaceChildren(bar, tabs, grid);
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
    win.setAttribute('aria-label', 'Equipment');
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
    wrap.append(button('p-button p-button-sm p-button-outlined', 'Ctrl + Q', toggle));
    wrap.firstChild.title = 'เปิดหน้าต่าง Equipment';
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
#eq-window{position:fixed;z-index:2500;top:50%;left:50%;transform:translate(-50%,-50%);width:min(560px,96vw);max-height:90vh;overflow:auto;
  background:var(--surface-overlay,#1f2d40);color:var(--text-color,#e6edf3);border:1px solid var(--surface-border,#304562);border-radius:8px;box-shadow:0 10px 30px rgba(0,0,0,.55)}
#eq-window .eq-bar{display:flex;justify-content:space-between;align-items:center;padding:.3rem .7rem;font-weight:700;cursor:move;touch-action:none;border-bottom:1px solid var(--surface-border,#304562)}
#eq-window button{font:inherit;color:inherit;background:transparent;border:0;cursor:pointer}
#eq-window .eq-close{font-size:1.3rem;line-height:1}
#eq-window .eq-tabs{display:flex;gap:.25rem;padding:.3rem .5rem 0}
#eq-window .eq-tabs button{padding:.2rem .7rem;border-bottom:2px solid transparent}
#eq-window .eq-tabs button.on{border-color:var(--primary-color,#81c784);font-weight:700}
#eq-window .eq-grid{display:grid;grid-template-columns:1fr 1fr;gap:.35rem;padding:.5rem}
#eq-window .eq-cell{display:flex;gap:.4rem;min-height:44px;padding:.3rem;border:1px solid var(--surface-border,#304562);border-radius:4px;font-size:.8rem}
#eq-window .eq-pic{flex:none;width:32px}
#eq-window .eq-pic img{width:32px;height:32px;object-fit:contain}
#eq-window .eq-info{min-width:0;overflow-wrap:anywhere}
#eq-window .eq-name{font-weight:600}
#eq-window .eq-empty{opacity:.45}
#eq-window .eq-sub{display:flex;gap:.25rem;align-items:center;opacity:.85}
#eq-window .eq-sub img{width:16px;height:16px;object-fit:contain}`;
  document.head.append(style);

  setInterval(() => { if (comp) place(); }, 800);
})();
