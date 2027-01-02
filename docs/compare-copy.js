/* compare-copy.js - ปุ่มคัดลอกของที่ใส่อยู่ไปช่อง Compare */
(() => {
  let comp = null;
  let zone = null; // โซนของ Angular: ต้องรันในนี้ หน้าจอถึงจะอัปเดต

  // ช่อง option ของอุปกรณ์แต่ละชนิด (ตรงกับ ItemOptionTable ในตัวคำนวณ)
  const OPTIONS = { weapon: [0, 1, 2], leftWeapon: [3, 4, 5], shield: [6, 7], headUpper: [8, 9],
    headMiddle: [10, 11, 29], armor: [12, 13, 28], garment: [14, 15], accRight: [16, 17], accLeft: [18, 19],
    shadowWeapon: [20], shadowArmor: [21], shadowShield: [22], shadowBoot: [23], shadowEarring: [24],
    shadowPendant: [25] };
  const SUFFIX = ['', 'Refine', 'Grade', 'Card', 'Card1', 'Card2', 'Card3', 'Card4',
    'Enchant0', 'Enchant1', 'Enchant2', 'Enchant3'];

  function copy(slot) {
    const next = { ...comp.model2 };
    for (const s of SUFFIX) next[slot + s] = comp.model[slot + s] ?? null;
    next.rawOptionTxts = [...(comp.model2.rawOptionTxts || [])];
    for (const i of OPTIONS[slot] || []) next.rawOptionTxts[i] = comp.model.rawOptionTxts?.[i] ?? null;
    comp.model2 = next;
    comp.onCompareItemChange();
  }

  function place() {
    // กล่อง compare เรียงตามลำดับเดียวกับรายการ slot ที่เลือกไว้
    const order = comp.compareItemList.filter((s) => comp.showCompareItemMap?.[s]);
    const boxes = [...document.querySelectorAll('app-ro-calculator .item_label_compare')]
      .filter((b) => b.querySelector('app-equipment'));
    if (boxes.length !== order.length) return;
    boxes.forEach((box, i) => {
      const slot = order[i];
      let btn = box.querySelector('.cmp-copy');
      if (!btn) {
        btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cmp-copy';
        btn.innerHTML = '<i class="pi pi-copy"></i> คัดลอกของที่ใส่อยู่';
        box.querySelector('app-equipment').parentElement.style.position = 'relative';
        box.querySelector('app-equipment').after(btn);
        btn.addEventListener('click', () => (zone || window.Zone.current).run(() => copy(btn.dataset.slot)));
      }
      btn.dataset.slot = slot;
      const disabled = !comp.model[slot];
      if (btn.disabled !== disabled) btn.disabled = disabled;
    });
  }

  const prev = window.roMultiSkill;
  window.roMultiSkill = (c) => {
    prev?.(c);
    comp = c;
    if (window.Zone.current.name !== '<root>') zone = window.Zone.current;
    setTimeout(place, 400);
  };

  const style = document.createElement('style');
  style.textContent = `
.cmp-copy{position:absolute;top:0;right:.5rem;display:inline-flex;align-items:center;gap:.35rem;height:1.3rem;padding:0 .6rem;
  font:inherit;font-size:.75rem;line-height:1;cursor:pointer;color:var(--text-color,#e6edf3);background:rgba(127,127,127,.16);
  border:1px solid var(--surface-border,#304562);border-radius:999px}
.cmp-copy i{font-size:.7rem}
.cmp-copy:hover:enabled{border-color:var(--primary-color,#81c784);color:var(--primary-color,#81c784)}
.cmp-copy:focus-visible{outline:2px solid var(--primary-color,#81c784);outline-offset:1px}
.cmp-copy:disabled{opacity:.4;cursor:default}`;
  document.head.append(style);
  setInterval(() => { if (comp) place(); }, 500);
})();
