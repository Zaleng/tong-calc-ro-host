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

  function apply() {
    const first = {
      left: find(document, 'Alt+Q Atk'),
      right: find(document, 'Alt+Q Matk'),
    };
    if (!first.left || !first.right) return;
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
.st-col .st-head{font-size:.72rem;font-weight:700;letter-spacing:.04em;opacity:.65;border-bottom:1px solid rgba(255,255,255,.18);margin:.3rem 0 .1rem;padding:0;text-align:left}
.st-col .hp-sp-section{border:0!important;margin-left:0!important;margin-right:0!important;padding-left:0!important;padding-right:0!important}
.st-col *:not(button):not(input){background-color:transparent!important}`;
  document.head.append(style);

  setInterval(apply, 500);
})();
