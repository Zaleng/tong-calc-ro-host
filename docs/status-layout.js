/* status-layout.js - แบ่งช่อง Status เป็นกลุ่ม และเอากรอบดำหลังตัวเลขออก */
(() => {
  // [ข้อความขึ้นต้นของแถวแรกในกลุ่ม, หัวข้อ, คอลัมน์]
  const GROUPS = [
    ['Alt+Q Atk', 'Attack', 'left'], ['Def:', 'Defense', 'left'], ['EXP', 'Others', 'left'],
    ['Alt+Q Matk', 'Magic', 'right'], ['After Cast', 'Casting', 'right'],
  ];

  const find = (root, start) => [...root.querySelectorAll('div.col-12')]
    .find((d) => d.textContent.trim().startsWith(start) && !d.querySelector('div.col-12'));

  // กลุ่ม HP / SP ใช้หัวข้อแบบเดียวกันแทนกรอบเดิม
  function hpHead() {
    const box = document.querySelector('.hp-sp-section');
    if (!box || box.previousElementSibling?.dataset.st === 'HP / SP') return;
    const head = document.createElement('div');
    head.className = 'col-12 st-head';
    head.dataset.st = 'HP / SP';
    head.textContent = 'HP / SP';
    box.before(head);
  }

  // ฝั่งกรอกข้อมูลตัวละคร: ใส่หัวข้อให้ตรงกับช่อง Status
  function addTitle(box, title) {
    if (!box || box.querySelector(':scope > .st-title')) return;
    const head = document.createElement('div');
    head.className = 'col-12 st-title';
    head.textContent = title;
    box.prepend(head);
  }
  function leftSide() {
    const info = document.querySelector('.dropdown-joblist')?.closest('.col-4');
    const stats = info?.nextElementSibling?.querySelector(':scope > .grid');
    if (!stats) return;
    info.classList.add('st-char');
    addTitle(info.querySelector(':scope > .grid'), 'Character');
    const main = stats.children[0];
    const grid = main?.querySelector(':scope > .grid');
    if (!grid) return;
    main.classList.add('st-char');
    addTitle(grid, 'Status');
    // หัว Trait วางให้ตรงกับช่อง Pow
    const head = grid.querySelector(':scope > .st-title');
    const pow = [...grid.querySelectorAll('.p-inputgroup-addon, span, div')].find((n) => n.children.length === 0 && n.textContent.trim() === 'Pow');
    if (!pow || head.querySelector('span')) return;
    const left = pow.getBoundingClientRect().left - head.getBoundingClientRect().left;
    if (left <= 0) return;
    const trait = document.createElement('span');
    trait.textContent = 'Trait';
    trait.style.cssText = `position:absolute;left:${(left / head.offsetWidth) * 100}%`;
    head.style.position = 'relative';
    head.append(trait);
  }

  // อ่านสีธาตุของแต่ละ class ครั้งเดียว แล้วใช้เป็นจุดหน้าชื่อมอนสเตอร์
  const colors = new Map();
  function elementDots() {
    for (const td of document.querySelectorAll('.damage_table td[class*="property_"]')) {
      const cls = [...td.classList].find((c) => c.startsWith('property_'));
      if (!colors.has(cls)) {
        const probe = document.createElement('span');
        probe.className = cls;
        td.closest('app-ro-calculator').querySelector('.damage_table').append(probe);
        // span ลูกใหม่ไม่มี attribute ของ Angular จึงยืมจากช่องจริง
        for (const a of td.attributes) if (a.name.startsWith('_ng')) probe.setAttribute(a.name, '');
        colors.set(cls, getComputedStyle(probe).backgroundColor);
        probe.remove();
      }
      if (td.style.getPropertyValue('--el') !== colors.get(cls)) td.style.setProperty('--el', colors.get(cls));
    }
  }

  function apply() {
    const first = {
      left: find(document, 'Alt+Q Atk'),
      right: find(document, 'Alt+Q Matk'),
    };
    if (!first.left || !first.right) return;
    elementDots();
    leftSide();
    hpHead();
    for (const [start, title, side] of GROUPS) {
      // หาเฉพาะในคอลัมน์ของช่อง Status
      const column = first[side].parentElement;
      column.classList.add('st-col');
      if (column.querySelector(`:scope > [data-st="${title}"]`)) continue;
      const row = find(column, start);
      if (!row) continue;
      const head = document.createElement('div');
      head.className = 'col-12 st-head';
      head.dataset.st = title;
      head.textContent = title;
      row.before(head);
    }
  }

  const style = document.createElement('style');
  style.textContent = `
.st-char .st-title{font-size:.72rem;font-weight:700;letter-spacing:.04em;opacity:.65;border-bottom:1px solid rgba(255,255,255,.18);margin:0 0 .3rem;padding:0;text-align:left;width:100%;flex:0 0 100%}
.st-char .p-inputgroup{min-height:2.3rem}
.st-char .p-inputtext, .st-char .p-inputgroup-addon, .st-char .p-dropdown, .st-char .p-button{border-radius:8px!important}
.st-char .p-inputgroup-addon{font-weight:700;background:rgba(255,255,255,.07)!important;border:1px solid rgba(255,255,255,.14)!important;margin-right:.25rem;justify-content:center}
.st-char .p-dropdown{background:rgba(0,0,0,.18)}
.st-char input.p-inputtext{background:rgba(0,0,0,.18);margin-right:.25rem}
.st-char .p-button{background:transparent!important;border:1px solid currentColor!important;font-weight:700;margin-left:.25rem}
.st-char .p-button:hover{background:rgba(255,255,255,.1)!important}
.st-char .p-button-success{color:#7ee0a0!important}
.st-char .p-button-secondary{color:#7ec8ff!important}
.st-char .p-button-warning{color:#ffc36b!important}
.st-char .p-splitbutton .p-button{color:#c8b0ff!important}
.st-char .p-splitbutton .p-splitbutton-defaultbutton{margin-right:0}
/* ตารางมอนสเตอร์: สีธาตุเป็นจุดหน้าชื่อ แทนการระบายทั้งช่อง */
.damage_table td[class*="property_"]{background:transparent!important;color:var(--text-color,#e6edf3)!important}
.damage_table td[class*="property_"]::before{content:'';display:inline-block;width:.6rem;height:.6rem;margin-right:.45rem;border-radius:50%;background:var(--el,transparent);border:1px solid rgba(255,255,255,.45)}
.damage_table td[class*="battle_row_"]{background:transparent!important;text-align:right;font-variant-numeric:tabular-nums}
.damage_table th:not(:first-child){text-align:right}
.damage_table th:not(:first-child) *{justify-content:flex-end}
.damage_table td.battle_row_skillDmg, .damage_table td[class*="battle_row_skillM"]{color:#7ee0a0;font-weight:700}
.damage_table tbody tr:hover td{background:rgba(255,255,255,.07)!important}

/* หัวแผง Skills / Consumables และกลุ่มข้างใน */
.consumable .p-accordion-content, .select_skill .p-accordion-content{padding:.5rem!important}
.select_skill .p-tag{background:transparent!important;color:var(--text-color,#e6edf3)!important;padding:0;font-size:.8rem;letter-spacing:.03em;opacity:.8}
.select_skill .p-accordion-content > .grid > .col-4{padding:0 .35rem}
.select_skill .p-inputgroup{margin-bottom:.2rem;min-height:2.3rem}
.select_skill .p-inputgroup-addon{border:1px solid rgba(255,255,255,.12)!important;border-radius:8px 0 0 8px;background:rgba(255,255,255,.04)!important}
.select_skill .p-inputgroup .p-dropdown{border-color:rgba(255,255,255,.12);border-radius:0 8px 8px 0;background:rgba(0,0,0,.18)}
.select_skill .p-selectbutton{display:flex;height:100%}
.select_skill .p-selectbutton .p-button{justify-content:center;background:rgba(0,0,0,.18)!important;border-color:rgba(255,255,255,.12)!important}
.select_skill .p-selectbutton .p-button:last-child{border-radius:0 8px 8px 0}
.select_skill .p-selectbutton .p-button.p-highlight[aria-label="No"]{background:rgba(255,255,255,.1)!important;border-color:rgba(255,255,255,.12)!important;color:#aab4c2!important}
.select_skill .p-selectbutton .p-button.p-highlight[aria-label="Yes"]{background:rgba(126,224,160,.22)!important;border-color:#7ee0a0!important;color:#7ee0a0!important}
html .select_skill .p-inputgroup:has(>p-selectbutton .p-selectbutton:empty)>.p-inputgroup-addon{background:transparent!important;color:var(--primary-color,#81c784)!important;
  border:0!important;border-bottom:1px solid var(--primary-color,#81c784)!important;border-radius:0}

/* Consumables: กรอบมนและไฮไลต์ตัวที่เลือก */
.consumable .p-listbox{background:transparent;border:1px solid rgba(255,255,255,.12);border-radius:8px;margin:0 .2rem .35rem}
.consumable .p-listbox .p-listbox-item{border-radius:6px;margin:1px 3px;padding:.35rem .5rem;border:1px solid transparent}
.consumable .p-listbox .p-listbox-item.p-highlight{background:rgba(126,224,160,.18)!important;border-color:#7ee0a0;color:#7ee0a0!important}
.consumable .p-accordion-content > button{box-sizing:border-box;width:calc(100% - .4rem)!important;margin:0 .2rem .5rem!important}
.select_skill .p-selectbutton .p-button{flex:1 1 0;padding-left:.4rem;padding-right:.4rem}
.select_skill .p-inputgroup{flex-wrap:nowrap}
.select_skill .p-inputgroup-addon.text_group_ellips{flex:0 0 58%;width:58%!important}
.select_skill .p-inputgroup > p-selectbutton, .select_skill .p-inputgroup > p-dropdown{flex:1 1 0;min-width:0}
.select_skill .p-inputgroup > p-dropdown .p-dropdown{width:100%}
.select_skill .p-selectbutton .p-button{border-radius:0!important}
.select_skill .p-selectbutton .p-button:last-child{border-radius:0 8px 8px 0!important}
.st-col .st-head{font-size:.72rem;font-weight:700;letter-spacing:.04em;opacity:.65;border-bottom:1px solid rgba(255,255,255,.18);margin:.3rem 0 .1rem;padding:0;text-align:left}
.st-col .hp-sp-section{border:0!important;margin-left:0!important;margin-right:0!important;padding-left:0!important;padding-right:0!important}
.st-col *:not(button):not(input){background-color:transparent!important}`;
  document.head.append(style);

  setInterval(apply, 500);
})();
