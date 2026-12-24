/* buff-tooltip.js
 * ชี้เมาส์ (หรือแตะบนจอสัมผัส) ที่ชื่อบัฟในหัวข้อ Skills เพื่อดูว่าบวกอะไรบ้าง
 * ข้อมูลมาจาก globalThis.__jobBuffInfo ซึ่งสร้างตอนจัดรายการบัฟ
 */
(() => {
  const tip = document.createElement('div');
  tip.id = 'buff-tip';
  tip.style.cssText =
    'position:fixed;z-index:3000;display:none;max-width:340px;padding:8px 10px;border-radius:6px;font-size:12px;line-height:1.45;' +
    'background:var(--surface-overlay,#1f2d40);color:var(--text-color,#e6edf3);border:1px solid var(--surface-border,#304562);' +
    'box-shadow:0 4px 14px rgba(0,0,0,.45);pointer-events:none;white-space:normal';
  document.body.appendChild(tip);

  let current = null;
  let lastTouch = 0;
  const noHover = window.matchMedia('(hover: none)');

  const esc = (t) => String(t).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);

  function infoOf(span) {
    const label = span.textContent.trim();
    const info = globalThis.__jobBuffInfo && globalThis.__jobBuffInfo[label];
    return info ? { label, info } : null;
  }

  function show(span) {
    const data = infoOf(span);
    if (!data) return hide();
    current = span;
    const color = data.info.debuff ? 'var(--red-300,#f48a82)' : 'var(--primary-color,#81c784)';
    tip.innerHTML =
      `<div style="font-weight:700;margin-bottom:3px;color:${color}">${esc(data.label)}</div>` +
      data.info.lines.map((l) => `<div>${esc(l)}</div>`).join('');
    tip.style.display = 'block';
    const r = span.getBoundingClientRect();
    const w = tip.offsetWidth;
    const h = tip.offsetHeight;
    let left = Math.min(Math.max(r.left, 8), window.innerWidth - w - 8);
    let top = r.bottom + 6;
    if (top + h > window.innerHeight - 8) top = Math.max(8, r.top - h - 6);
    tip.style.left = left + 'px';
    tip.style.top = top + 'px';
  }

  function hide() {
    current = null;
    tip.style.display = 'none';
  }

  const labelOf = (target) =>
    target instanceof Element ? target.closest('.select_skill .p-inputgroup-addon.text_group_ellips') : null;

  document.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') lastTouch = Date.now();
  }, true);

  document.addEventListener('mouseover', (e) => {
    if (noHover.matches || Date.now() - lastTouch < 1500) return;
    const span = labelOf(e.target);
    if (span) show(span);
    else if (current) hide();
  });

  // จอสัมผัส: แตะที่ชื่อเพื่อเปิด/ปิด แตะที่อื่นเพื่อปิด
  document.addEventListener('click', (e) => {
    if (!(noHover.matches || Date.now() - lastTouch < 1500)) return;
    const span = labelOf(e.target);
    if (span && span !== current) show(span);
    else hide();
  }, true);

  window.addEventListener('scroll', hide, true);
})();
