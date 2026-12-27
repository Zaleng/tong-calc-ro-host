/* tour.js - ไกด์แนะนำการใช้งานทีละส่วน แสดงครั้งแรกครั้งเดียว เปิดดูซ้ำได้ที่ปุ่มฟันเฟือง */
(() => {
  const KEY = 'tourDone';
  const $ = (s) => [...document.querySelectorAll(s)].find((e) => e.offsetWidth);
  const header = (name) => () => [...document.querySelectorAll('app-ro-calculator .p-accordion-header')]
    .find((e) => e.offsetWidth && e.textContent.trim().startsWith(name))?.closest('.p-accordion-tab');

  // หน้าของ Premi ในแต่ละขั้น (assets/premi/prm_N.png) ลำดับตรงกับ STEPS
  const FACES = { 'ตัวละคร': 1, 'บันทึกและโหลด': 2, 'ของสวมใส่': 1, 'เปรียบเทียบไอเทม': 4, 'Pet': 3, 'Shadow Equipment': 2,
    'Consumables': 1, 'Skills': 2, 'Battle Summary': 5, 'หลายสกิล': 4, 'ตั้งค่า': 3 };
  const face = (n) => `assets/premi/prm_${n}.png`;
  Object.values(FACES).forEach((n) => { new Image().src = face(n); });

  const STEPS = [
    ['ตัวละคร', 'เลือกอาชีพ เลเวล Job และค่าสถานะ ตัวเลขด้านล่างจะคำนวณให้ทันที', () => $('app-ro-calculator>div>div:first-child>div:first-child')],
    ['บันทึกและโหลด', 'ตั้งชื่อแล้วกด Save เพื่อเก็บชุดที่จัดไว้ กด Load เพื่อเรียกกลับมา', () => $('[inputid="character"]')?.closest('.col-4')],
    ['ของสวมใส่', 'เลือกไอเทม ตีบวก การ์ด enchant และ option (บนคอมเอาเมาส์ชี้เพื่อดูคำอธิบาย)', () => $('.item_label_weapon_main')],
    ['เปรียบเทียบไอเทม', 'เปิดช่องที่อยากเปรียบเทียบ แล้วดูผลต่างของดาเมจ', () => $('app-ro-calculator p-multiselect')],
    ['Pet', 'เลือกไข่สัตว์เลี้ยง (บนคอมชี้เพื่อดูคำอธิบาย)', () => $('.item_label_pet')],
    ['Shadow Equipment', 'เลือกอุปกรณ์ Shadow แต่ละชิ้น', () => $('.item_label_shadow')],
    ['Consumables', 'ยา อาหาร และบัฟเสริม กดหัวข้อเพื่อกางออก', header('Consumables')],
    ['Skills', 'บัฟจากอาชีพอื่น สกิลติดตัว และเลือก Skill Version', header('Skills')],
    ['Battle Summary', 'เลือกมอนสเตอร์และสกิล แล้วดูดาเมจกับ DPS', header('Battle Summary')],
    ['หลายสกิล', 'กด + Skill เพื่อคำนวณ Skill 2-4 เพิ่ม', () => $('#ms-toggle')],
    ['ตั้งค่า', 'เปลี่ยนดีไซน์ สีธีม ขนาดตัวอักษร และเปิดไกด์นี้อีกครั้ง', () => $('.layout-config-button')],
  ];

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };

  const style = document.createElement('style');
  style.textContent = `
#tour{position:fixed;inset:0;z-index:2147483100}
#tour .t-spot{position:fixed;border:2px solid var(--primary-color);border-radius:10px;box-shadow:0 0 0 9999px rgba(0,0,0,.68);pointer-events:none}
#tour .t-card{position:fixed;left:50%;transform:translateX(-50%);width:min(420px,calc(100vw - 24px));
  background:var(--surface-card);color:var(--text-color);border:1px solid var(--primary-color);border-radius:12px;padding:1rem;box-shadow:0 8px 30px #000a}
#tour h4{margin:0 2rem .5rem 0;color:var(--primary-color);font-size:1.15rem}
#tour p{margin:0 0 .8rem;line-height:1.55}
#tour .t-close{position:absolute;top:.5rem;right:.5rem;border:0;background:none;color:inherit;font-size:1.4rem;cursor:pointer;padding:.2rem .5rem}
#tour .t-row{display:flex;gap:.5rem;align-items:center}
#tour .t-row span{margin-right:auto;opacity:.7;font-size:.9rem}
#tour .t-premi{position:absolute;right:calc(100% - 24px);height:280px;pointer-events:none;filter:drop-shadow(0 4px 10px #000a)}
#tour .t-card.t-at-top .t-premi{top:0}
#tour .t-card.t-at-bottom .t-premi{bottom:0}
@media (max-width:860px){
  #tour .t-premi,#tour .t-card.t-at-top .t-premi,#tour .t-card.t-at-bottom .t-premi{position:static;float:left;height:110px;margin:0 .6rem .4rem -.4rem;filter:none}
  #tour .t-row{clear:both}
}
#ui-tour{margin:1rem 0}`;
  document.head.append(style);

  let timer = null;

  function start() {
    if (document.getElementById('tour')) return;
    const steps = STEPS.filter((s) => s[2]());
    if (!steps.length) return;
    let i = 0;

    const root = el('div');
    root.id = 'tour';
    const spot = el('div', 't-spot');
    const card = el('div', 't-card');
    root.append(spot, card);
    document.body.append(root);

    const end = () => {
      try { localStorage.setItem(KEY, '1'); } catch (e) {}
      clearInterval(timer);
      document.removeEventListener('keydown', onKey);
      root.remove();
    };
    const onKey = (e) => { if (e.key === 'Escape') end(); };
    document.addEventListener('keydown', onKey);

    const button = (text, outlined, onClick) => {
      const b = el('button', 'p-button p-button-sm' + (outlined ? ' p-button-outlined' : ''), text);
      b.type = 'button';
      b.onclick = onClick;
      return b;
    };

    // วางกรอบไฮไลต์ และวางการ์ดฝั่งที่ไม่บังเป้าหมาย
    function place() {
      const target = steps[i][2]();
      if (!target) return;
      const r = target.getBoundingClientRect();
      const top = Math.max(4, r.top - 4);
      const height = Math.max(0, Math.min(innerHeight - 4, r.bottom + 4) - top);
      Object.assign(spot.style, { left: `${r.left - 4}px`, top: `${top}px`, width: `${r.width + 8}px`, height: `${height}px` });
      const low = top + height / 2 > innerHeight / 2;
      card.style.top = low ? '12px' : 'auto';
      card.style.bottom = low ? 'auto' : '12px';
      card.classList.toggle('t-at-top', low);
      card.classList.toggle('t-at-bottom', !low);
    }

    function show() {
      const [title, text, find] = steps[i];
      const close = el('button', 't-close', '×');
      close.type = 'button';
      close.title = 'ปิด';
      close.onclick = end;
      const row = el('div', 't-row');
      row.append(el('span', '', `${i + 1} / ${steps.length}`));
      if (i < steps.length - 1) row.append(button('ข้าม', true, end));
      if (i > 0) row.append(button('ย้อนกลับ', true, () => { i--; show(); }));
      row.append(button(i < steps.length - 1 ? 'ถัดไป' : 'เสร็จสิ้น', false, () => {
        if (i < steps.length - 1) { i++; show(); } else end();
      }));
      const premi = el('img', 't-premi');
      premi.src = face(FACES[title] || 1);
      premi.alt = 'Premi';
      premi.onerror = () => premi.remove();
      card.replaceChildren(close, premi, el('h4', '', title), el('p', '', text), row);
      const target = find();
      if (target) target.scrollIntoView({ block: target.offsetHeight > innerHeight * 0.6 ? 'start' : 'center' });
      place();
    }

    show();
    timer = setInterval(place, 200);
  }

  function addSetting() {
    const panel = document.querySelector('.layout-config-sidebar .p-sidebar-content');
    if (!panel || panel.querySelector('#ui-tour')) return;
    const box = el('div');
    box.id = 'ui-tour';
    const b = el('button', 'p-button p-button-sm p-button-outlined', 'ดูไกด์การใช้งาน');
    b.type = 'button';
    b.onclick = () => {
      panel.closest('.p-sidebar')?.querySelector('.p-sidebar-close')?.click();
      setTimeout(start, 500);
    };
    box.append(b);
    panel.append(box);
  }

  let done = false;
  try { done = localStorage.getItem(KEY) === '1'; } catch (e) { done = true; }

  setInterval(() => {
    addSetting();
    // เริ่มเมื่อหน้าคำนวณโหลดเสร็จ
    if (!done && document.querySelector('.item_label_weapon_main') && document.querySelector('.layout-config-button')) {
      done = true;
      setTimeout(start, 1200);
    }
  }, 700);
})();
