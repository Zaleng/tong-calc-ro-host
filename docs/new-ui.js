/* new-ui.js - ดีไซน์ใหม่ สลับกลับแบบเดิมได้ในแผงตั้งค่า (ปุ่มฟันเฟือง) */
(() => {
  const KEY = 'uiDesign';
  let mode = 'new';
  try { mode = localStorage.getItem(KEY) || 'new'; } catch (e) {}

  const N = 'html.ui-new ';
  const css = `
${N}body{line-height:1.45}
${N}.p-panel,${N}.p-fieldset,${N}.p-card{border-radius:10px;margin-bottom:.75rem}
${N}.p-fieldset{border:1px solid var(--surface-border);background:var(--surface-card)}
${N}.p-panel .p-panel-header,${N}.p-accordion .p-accordion-header .p-accordion-header-link{
  border-left:4px solid var(--primary-color);font-size:1.08rem}
${N}.p-fieldset .p-fieldset-legend{color:var(--primary-color);border-radius:8px}
${N}.p-inputtext,${N}.p-dropdown,${N}.p-multiselect,${N}.p-cascadeselect,${N}.p-button,${N}.p-inputgroup-addon{border-radius:7px}
${N}.p-dropdown:not(.p-disabled):hover,${N}.p-inputtext:enabled:hover{border-color:var(--primary-color)}
${N}:focus-visible{outline:2px solid var(--primary-color);outline-offset:1px}
${N}.p-dropdown-items .p-dropdown-item{padding-top:.65rem;padding-bottom:.65rem}
${N}.p-datatable .p-datatable-tbody>tr:hover{background:var(--surface-hover)}
${N}.summary_stat_atk,${N}.summary_stat_matk,${N}.summary_stat_def{font-weight:700}
${N}body{padding-bottom:4rem}
#ui-jump{display:none}
${N}#ui-jump{display:flex;gap:.25rem;position:fixed;left:50%;bottom:.6rem;transform:translateX(-50%);
  z-index:990;max-width:calc(100vw - 1rem);overflow-x:auto;padding:.3rem;border-radius:12px;
  background:var(--surface-card);border:1px solid var(--surface-border);box-shadow:0 4px 16px #0008}
#ui-jump button{white-space:nowrap;border:0;border-radius:8px;padding:.55rem .8rem;cursor:pointer;
  background:transparent;color:var(--text-color);font:inherit}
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
  setInterval(() => { addSetting(); refreshNav(); }, 700);
})();
