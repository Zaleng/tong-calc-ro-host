/* new-ui.js - ดีไซน์ใหม่ สลับกลับแบบเดิมได้ในแผงตั้งค่า (ปุ่มฟันเฟือง) */
(() => {
  const KEY = 'uiDesign';
  let mode = 'new';
  try { mode = localStorage.getItem(KEY) || 'new'; } catch (e) {}

  const N = 'html.ui-new ';
  const css = `
@import url('https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@400;500;700&display=swap');
${N}body{font-family:'Chakra Petch',var(--font-family)}
${N}.p-inputtext,${N}.p-dropdown,${N}.p-button,${N}.p-multiselect{border-radius:8px}
/* หน้าต่างตัวละคร */
${N}app-ro-calculator>div>div:first-child>div:first-child{background:var(--surface-card);border:1px solid var(--surface-border);border-radius:14px;padding:0 .75rem .75rem;margin-bottom:1rem;overflow:hidden}
${N}app-ro-calculator>div>div:first-child>div:first-child::before,${N}app-ro-calculator>div>div:last-child::before{display:block;width:calc(100% + 1.5rem);margin:0 -.75rem .7rem;padding:.55rem .9rem;background:linear-gradient(90deg,var(--primary-color),transparent 85%);color:var(--primary-color-text);font-weight:700;font-size:1.15rem}
${N}app-ro-calculator>div>div:first-child>div:first-child::before{content:'Character'}
/* การ์ดของสวมใส่ แถบสีบอกประเภท */
${N}app-ro-calculator>div>div:first-child>[class*="item_label_"]{--c:#8f86c9;background:var(--surface-card);border:1px solid var(--surface-border);border-left:6px solid var(--c);border-radius:12px;padding:.5rem .6rem;margin:0 0 .5rem}
${N}[class*="item_label_weapon"],${N}[class*="item_label_leftWeapon"]{--c:#ff6b6b!important}
${N}[class*="item_label_head"]{--c:#5ec8ff!important}
${N}[class*="item_label_def"],${N}[class*="item_label_shield"]{--c:#69db8c!important}
${N}[class*="item_label_acc"]{--c:#f2c14e!important}
${N}app-ro-calculator>div>div:first-child>[class*="item_label_"].ui-empty{display:none}
${N}.p-accordion-tab{margin-bottom:.6rem}
${N}.p-accordion .p-accordion-header .p-accordion-header-link{border-radius:10px;background:var(--surface-card);border:1px solid var(--surface-border);border-left:6px solid var(--primary-color);font-size:1.1rem}
${N}.p-accordion .p-accordion-content{background:var(--surface-card);border-color:var(--surface-border);border-radius:0 0 10px 10px}
/* จอกว้าง: สองฝั่ง ฝั่งขวาค้างบนจอ */
@media (min-width:1150px){
  ${N}app-ro-calculator>div{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:1rem;align-items:start}
  ${N}app-ro-calculator>div>div:first-child,${N}app-ro-calculator>div>div:last-child{width:auto;max-width:none}
  ${N}app-ro-calculator>div>div:last-child{position:sticky;top:3.3rem;max-height:calc(100vh - 4rem);overflow-y:auto;background:var(--surface-ground);border:1px solid var(--surface-border);border-radius:14px;padding:0 .75rem .75rem;display:block}
  ${N}app-ro-calculator>div>div:last-child::before{content:'Consumables, Skills & Summary';position:sticky;top:0;z-index:5;background:linear-gradient(90deg,var(--primary-color),var(--surface-card) 85%)}
}
/* แถบเลื่อนแบบบาง */
${N}::-webkit-scrollbar,html.ui-new::-webkit-scrollbar{width:6px;height:6px}
${N}::-webkit-scrollbar-track{background:transparent}
${N}::-webkit-scrollbar-thumb{background:var(--surface-border);border-radius:99px}
${N}::-webkit-scrollbar-thumb:hover{background:var(--primary-color)}
${N}::-webkit-scrollbar-button{display:none}
@supports not selector(::-webkit-scrollbar){html.ui-new,${N}*{scrollbar-width:thin;scrollbar-color:var(--surface-border) transparent}}
#ui-design{margin:1rem 0}
#ui-design button{margin-right:.5rem}
`;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  function button(text, onClick) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = text;
    b.onclick = onClick;
    return b;
  }

  function apply(next) {
    mode = next;
    try { localStorage.setItem(KEY, next); } catch (e) {}
    document.documentElement.classList.toggle('ui-new', next === 'new');
    document.querySelectorAll('#ui-design button').forEach((b) => {
      b.className = 'p-button p-button-sm' + (b.dataset.mode === mode ? '' : ' p-button-outlined');
    });
  }

  function addSetting() {
    const panel = document.querySelector('.layout-config-sidebar .p-sidebar-content');
    if (!panel || panel.querySelector('#ui-design')) return;
    const box = document.createElement('div');
    box.id = 'ui-design';
    box.innerHTML = '<h5>Design</h5>';
    [['new', 'แบบใหม่'], ['classic', 'แบบเดิม']].forEach(([m, text]) => {
      const b = button(text, () => apply(m));
      b.dataset.mode = m;
      box.appendChild(b);
    });
    panel.prepend(box);
    apply(mode);
  }

  apply(mode);
  const hideEmpty = () => document.querySelectorAll('app-ro-calculator>div>div:first-child>[class*="item_label_"]')
    .forEach((el) => el.classList.toggle('ui-empty', ![...el.querySelectorAll('.p-dropdown')].some((d) => d.offsetHeight > 0)));
  setInterval(() => { document.querySelectorAll('.ui-empty').forEach((el) => el.classList.remove('ui-empty')); hideEmpty(); addSetting(); }, 700);
})();
