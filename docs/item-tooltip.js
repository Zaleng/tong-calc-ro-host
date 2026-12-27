/* item-tooltip.js
 * ชี้ชื่อไอเทมในหน้า calculator แล้วแสดงรายละเอียดจาก assets/demo/data/item.json
 * วางไฟล์นี้ไว้ข้าง index.html แล้วเพิ่ม <script src="item-tooltip.js"></script> ก่อน </body>
 */
(() => {
  const DATA_URL = 'assets/demo/data/item.json';

  // ---------- style + element ----------
  const style = document.createElement('style');
  style.textContent = `
    #item-tip {
      position: fixed; z-index: 2147483000; display: none;
      max-width: 400px; padding: 12px 14px;
      background: #3b465a; color: #fff;
      border: 1px solid #5a6b88; border-radius: 6px;
      box-shadow: 0 6px 20px rgba(0,0,0,.45);
      font-size: 13px; line-height: 1.5;
      pointer-events: none; white-space: pre-line;
    }
    #item-tip .it-name { font-weight: 600; margin-bottom: 4px; }
    #item-tip .it-pet { display: block; margin: 6px auto; max-width: 160px; max-height: 160px; }
  `;
  document.head.appendChild(style);

  const tip = document.createElement('div');
  tip.id = 'item-tip';
  document.body.appendChild(tip);

  // ---------- data ----------
  let byName = null;
  let loading = null;

  function load() {
    if (byName) return Promise.resolve();
    if (!loading) {
      loading = fetch(DATA_URL)
        .then(r => r.json())
        .then(data => {
          byName = new Map();
          for (const it of Object.values(data)) {
            if (!it || !it.name) continue;
            const key = String(it.name).trim();
            if (!byName.has(key)) byName.set(key, it); // ชื่อซ้ำ: ใช้ตัวแรก
          }
        })
        .catch(err => {
          console.warn('[item-tooltip] load failed', err);
          loading = null;
        });
    }
    return loading;
  }

  // ---------- helpers ----------
  const clean = s => (s || '').replace(/\s+/g, ' ').trim().replace(/^\[LV\s*\d+\]\s*/i, '');
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  // แปลงรหัสสี RO: ^RRGGBB ... ^000000
  function roColor(s) {
    let open = false;
    const out = esc(s).replace(/\^([0-9a-fA-F]{6})/g, (_, c) => {
      const close = open ? '</span>' : '';
      open = false;
      if (c === '000000') return close;
      open = true;
      return close + `<span style="color:#${c}">`;
    });
    return out + (open ? '</span>' : '');
  }

  function render(it) {
    // ไข่สัตว์เลี้ยง: แสดง gif ตัวที่ฟักแล้ว (ถ้ามีไฟล์)
    const pet = it.itemSubTypeId === 518
      ? `<img class="it-pet" src="assets/demo/images/pets/${it.id}.gif" alt="" onerror="this.remove()">` : '';
    return `<div class="it-name">${esc(it.name)}</div>${pet}${roColor(it.description || '')}`;
  }

  // หา item จาก element ที่ชี้ (ไล่ขึ้นไปไม่เกิน 4 ชั้น)
  function findItem(el) {
    for (let i = 0, n = el; n && i < 4; i++, n = n.parentElement) {
      const t = clean(n.textContent);
      if (t && t.length < 80) {
        const it = byName.get(t);
        if (it) return it;
      }
    }
    return null;
  }

  function place(e) {
    const pad = 16, w = tip.offsetWidth, h = tip.offsetHeight;
    let x = e.clientX + pad, y = e.clientY + pad;
    if (x + w > innerWidth) x = e.clientX - w - pad;
    if (y + h > innerHeight) y = innerHeight - h - pad;
    tip.style.left = Math.max(pad, x) + 'px';
    tip.style.top = Math.max(pad, y) + 'px';
  }

  // ---------- events ----------
  let current = null;

  // หน้าจอสัมผัส: การแตะทำให้ browser ส่ง mouseover ปลอมตามมา ไม่ต้องแสดง tooltip
  let lastTouch = 0;
  const hide = () => { current = null; tip.style.display = 'none'; };
  const noHover = window.matchMedia('(hover: none)');
  document.addEventListener('touchstart', () => { lastTouch = Date.now(); hide(); }, true);
  document.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse') lastTouch = Date.now();
    hide();
  }, true);
  document.addEventListener('click', hide, true);

  async function show(e) {
    const target = e.target;
    if (!(target instanceof Element) || target.closest('#item-tip')) return;
    if (noHover.matches || Date.now() - lastTouch < 1500) return;
    current = target;

    await load();
    if (!byName || current !== target) return; // เมาส์ย้ายไปแล้วระหว่างรอโหลด

    const it = findItem(target);
    if (!it) { tip.style.display = 'none'; return; }

    tip.innerHTML = render(it);
    tip.style.display = 'block';
    place(e);
    const img = tip.querySelector('.it-pet');
    if (img) img.onload = () => place(e); // จัดตำแหน่งใหม่เมื่อรูปโหลดเสร็จ
  }
  document.addEventListener('mouseover', show);

  document.addEventListener('mousemove', e => {
    if (tip.style.display === 'block') place(e);
    else if (current === e.target) show(e); // ถูกซ่อนไปโดยที่เมาส์ยังอยู่ที่เดิม
  });

  document.addEventListener('mouseout', e => {
    if (!e.relatedTarget) tip.style.display = 'none';
  });

  // ซ่อนเฉพาะเมื่อส่วนที่เลื่อนมีไอเทมที่ชี้อยู่
  document.addEventListener('scroll', e => {
    if (current && e.target.contains(current)) tip.style.display = 'none';
  }, true);
})();
