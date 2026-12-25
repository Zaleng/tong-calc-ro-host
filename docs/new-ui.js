/* new-ui.js - ดีไซน์ใหม่ สลับกลับแบบเดิมได้ในแผงตั้งค่า (ปุ่มฟันเฟือง) */
(() => {
  const KEY = 'uiDesign';
  let mode = 'new';
  try { mode = localStorage.getItem(KEY) || 'new'; } catch (e) {}

  const N = 'html.ui-new ';
  const css = `
@import url('https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@400;500;700&display=swap');
html.ui-palette.ui-new{--surface-ground:#0e0c1d;--surface-card:#1a1733;--surface-border:#3b3566;--primary-color:#f2c14e;--primary-color-text:#1a1306;--surface-hover:#2a2550}
${N}body{font-family:'Chakra Petch',var(--font-family);background:radial-gradient(1200px 600px at 20% -10%,#2b2560,transparent),var(--surface-ground);background-attachment:fixed;padding-bottom:4rem}
html.ui-palette.ui-new .p-inputtext,html.ui-palette.ui-new .p-dropdown,html.ui-palette.ui-new .p-inputgroup-addon,html.ui-palette.ui-new .p-cascadeselect,html.ui-palette.ui-new .p-multiselect{background:#100e24;border-color:#3b3566}
html.ui-palette.ui-new .layout-topbar{background:#14112a;border-bottom:2px solid var(--primary-color)}
${N}.p-inputtext,${N}.p-dropdown,${N}.p-button,${N}.p-multiselect{border-radius:8px}
/* หน้าต่างตัวละคร */
${N}app-ro-calculator>div>div:first-child>div:first-child{background:var(--surface-card);border:1px solid var(--surface-border);border-radius:14px;padding:0 .75rem .75rem;margin-bottom:1rem;overflow:hidden}
${N}app-ro-calculator>div>div:first-child>div:first-child::before,${N}app-ro-calculator>div>div:last-child::before{display:block;width:calc(100% + 1.5rem);margin:0 -.75rem .7rem;padding:.55rem .9rem;background:linear-gradient(90deg,var(--primary-color),transparent 85%);color:var(--primary-color-text);font-weight:700;font-size:1.15rem}
${N}app-ro-calculator>div>div:first-child>div:first-child::before{content:'ตัวละคร'}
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
  ${N}app-ro-calculator>div>div:last-child{position:sticky;top:4.2rem;max-height:calc(100vh - 8.5rem);overflow-y:auto;background:var(--surface-ground);border:1px solid var(--surface-border);border-radius:14px;padding:0 .75rem .75rem;display:block}
  ${N}app-ro-calculator>div>div:last-child::before{content:'ยา สกิล และผลคำนวณ';position:sticky;top:0;z-index:5;background:linear-gradient(90deg,var(--primary-color),var(--surface-card) 85%)}
}
#ui-jump{display:none}
${N}#ui-jump{display:flex;gap:.25rem;position:fixed;left:50%;bottom:.6rem;transform:translateX(-50%);z-index:990;max-width:calc(100vw - 1rem);overflow-x:auto;padding:.3rem;border-radius:12px;background:var(--surface-card);border:1px solid var(--surface-border)}
#ui-jump button{white-space:nowrap;border:0;border-radius:8px;padding:.55rem .8rem;cursor:pointer;background:transparent;color:var(--text-color);font:inherit}
#ui-jump button:hover{background:var(--primary-color);color:var(--primary-color-text)}
#ui-design{margin:1rem 0}
#ui-design button{margin-right:.5rem}
`;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  // [ข้อความบนปุ่ม, ชื่อหัวข้อในหน้าเว็บ]
  const SECTIONS = [
    ['สกิล', 'Skills'], ['ผลคำนวณ', 'Battle Summary'], ['ของสวมใส่', 'Equipments Summary'],
    ['ของใช้', 'Consumables'], ['รายละเอียดไอเทม', 'Item Descriptions'],
  ];
  const HEADS = '.p-panel-header, .p-fieldset-legend, .p-accordion-header, .p-card-title';
  const find = (name) => [...document.querySelectorAll(HEADS)]
    .find((el) => el.offsetParent && el.textContent.trim().startsWith(name));

  const nav = document.createElement('nav');
  nav.id = 'ui-jump';
  document.body.appendChild(nav);

  function button(text, onClick) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = text;
    b.onclick = onClick;
    return b;
  }

  let shown = '';
  function refreshNav() {
    const list = SECTIONS.filter(([, name]) => find(name));
    const sig = list.map(([t]) => t).join();
    if (sig === shown) return;
    shown = sig;
    nav.replaceChildren(button('บนสุด', () => window.scrollTo({ top: 0, behavior: 'smooth' })),
      ...list.map(([text, name]) => button(text, () => {
        const el = find(name);
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 80, behavior: 'smooth' });
        if (el) el.scrollIntoView({ block: 'nearest' });
      })));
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
  const palette = () => {
    let c = 'default';
    try { c = localStorage.getItem('colorTheme') || 'default'; } catch (e) {}
    document.documentElement.classList.toggle('ui-palette', c === 'default');
  };
  palette();
  const hideEmpty = () => document.querySelectorAll('app-ro-calculator>div>div:first-child>[class*="item_label_"]')
    .forEach((el) => el.classList.toggle('ui-empty', ![...el.querySelectorAll('.p-dropdown')].some((d) => d.offsetHeight > 0)));
  setInterval(() => { document.querySelectorAll('.ui-empty').forEach((el) => el.classList.remove('ui-empty')); hideEmpty(); palette(); addSetting(); refreshNav(); }, 700);
})();
