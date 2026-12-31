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

  function apply() {
    const first = {
      left: find(document, 'Alt+Q Atk'),
      right: find(document, 'Alt+Q Matk'),
    };
    if (!first.left || !first.right) return;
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
.st-col .st-head{font-size:.72rem;font-weight:700;letter-spacing:.04em;opacity:.65;border-bottom:1px solid rgba(255,255,255,.18);margin:.3rem 0 .1rem;padding:0;text-align:left}
.st-col .hp-sp-section{border:0!important;margin-left:0!important;margin-right:0!important;padding-left:0!important;padding-right:0!important}
.st-col *:not(button):not(input){background-color:transparent!important}`;
  document.head.append(style);

  setInterval(apply, 500);
})();
