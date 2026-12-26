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
${N}app-ro-calculator>div>div:first-child>div:first-child{background:var(--surface-card);border:1px solid var(--surface-border);border-radius:14px;padding:0 .75rem .75rem;margin-bottom:1rem}
${N}app-ro-calculator>div>div:first-child>div:first-child::before,${N}app-ro-calculator>div>div:last-child::before{display:block;width:calc(100% + 1.5rem);margin:0 -.75rem .7rem;padding:.55rem .9rem;background:linear-gradient(90deg,var(--primary-color),transparent 85%);color:var(--primary-color-text);font-weight:700;font-size:1.15rem;border-radius:13px 13px 0 0}
${N}app-ro-calculator>div>div:first-child>div:first-child::before{content:'Character'}
/* การ์ดของสวมใส่ แถบสีบอกประเภท */
${N}app-ro-calculator>div>div:first-child>[class*="item_label_"]{--c:#8f86c9;background:var(--surface-card);border:1px solid var(--surface-border);border-left:6px solid var(--c);border-radius:12px;padding:.5rem .6rem;margin:0 0 .5rem}
${N}[class*="item_label_weapon"],${N}[class*="item_label_leftWeapon"]{--c:#ff6b6b!important}
${N}[class*="item_label_head"]{--c:#5ec8ff!important}
${N}[class*="item_label_def"],${N}[class*="item_label_shield"]{--c:#69db8c!important}
${N}[class*="item_label_acc"]{--c:#f2c14e!important}
${N}app-ro-calculator>div>div:first-child>[class*="item_label_"]:has(>[hidden]:only-child){display:none}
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
  // ข้อความยาวในแถวบัฟ (เช่น Skill Version) ให้ขึ้นบรรทัดใหม่แบบเต็มความกว้าง ใช้ทั้งแบบใหม่และเดิม
  const G = '.p-inputgroup:has(>.p-inputgroup-addon.text_group_ellips)';
  style.textContent = css + `
${G}{flex-wrap:wrap}
${G}>.p-inputgroup-addon.text_group_ellips{flex:1 0 auto}
${G}>:not(.p-inputgroup-addon){flex:1000 0 auto;width:auto}
${G}>p-selectbutton .p-selectbutton{display:flex}
${G}>p-selectbutton .p-button{flex:1}
${G} .p-dropdown{width:100%}
${G} .p-dropdown-label{width:auto;overflow:visible;text-overflow:clip;white-space:nowrap}`;
  // จอมือถือ: เรียงช่องลงมาแทนการบีบในแถวเดียว (ใช้ทั้งแบบใหม่และเดิม)
  style.textContent += `
@media (max-width:640px){
html .layout-main-container{padding-left:.4rem;padding-right:.4rem}
html app-equipment>.grid>[class*="col-"]{width:100%!important}
html app-equipment [class*="col-"]:has(>p-dropdown),html app-equipment [class*="col-"]:has(>p-cascadeselect){width:50%!important;margin-left:0!important}
html app-equipment [class*="col-"]:has([inputid="baseItem"]){width:100%!important}
html app-equipment [class*="col-"]:not(:has(>p-dropdown)):not(:has(>p-cascadeselect)):has(p-dropdown){width:100%!important;margin-left:0!important}
html app-ro-calculator .battle_summary>.col-5,html app-ro-calculator .battle_summary>.col-7{width:100%!important}
html app-ro-calculator .grid:has(>*>p-listbox)>*,html app-ro-calculator .grid:has(>p-listbox)>*{width:100%!important}
html app-ro-calculator p-table{display:block;overflow-x:auto}
html app-ro-calculator .grid>.col-4:has([inputid="character"]){flex:0 0 100%!important;width:100%!important}
html app-ro-calculator .grid>.col-4:has([inputid="character"])~[class*="col-"]{flex:0 0 50%!important;width:50%!important}
html app-equipment-shadow>div>div>.col-3{width:75%!important}
html app-equipment-shadow>div>div>.refine-list{width:25%!important}
html app-equipment-shadow>div>div>.col-8{width:100%!important}
html app-equipment-shadow .col-8 [class*="col"]:has(>p-dropdown){flex:0 0 50%;width:50%!important;max-width:50%}
html app-ro-calculator [class*="col"]:has(>.grid>.col-4 [inputid="character"]){width:100%!important}
html app-ro-calculator .item_label_costume,html app-ro-calculator .item_label_pet{width:100%!important;margin-left:0!important}
html app-ro-calculator .item_label_costume>[class*="col-"]{width:50%!important}
}`;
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
    [['new', 'New'], ['classic', 'Classic']].forEach(([m, text]) => {
      const b = button(text, () => apply(m));
      b.dataset.mode = m;
      box.appendChild(b);
    });
    panel.prepend(box);
    apply(mode);
  }

  apply(mode);
  setInterval(() => { addSetting(); }, 700);
})();
