/* tour.js - ไกด์แนะนำการใช้งานทีละส่วน แสดงครั้งแรกครั้งเดียว เปิดดูซ้ำได้ที่ปุ่มฟันเฟือง */
(() => {
  const KEY = 'tourDone2'; // เปลี่ยนเลขเมื่ออยากให้ไกด์แสดงใหม่อีกครั้ง
  const $ = (s) => [...document.querySelectorAll(s)].find((e) => e.offsetWidth);
  const header = (name) => () => [...document.querySelectorAll('app-ro-calculator .p-accordion-header')]
    .find((e) => e.offsetWidth && e.textContent.trim().startsWith(name))?.closest('.p-accordion-tab');

  // หน้าของ Premi ในแต่ละขั้น (assets/premi/prm_N.png) ลำดับตรงกับ STEPS
  const FACES = { 'ตัวละคร': 1, 'บันทึกและโหลด': 2, 'ของสวมใส่': 1, 'เปรียบเทียบไอเทม': 4, 'Pet': 3, 'Shadow Equipment': 2,
    'Consumables': 1, 'Skills': 2, 'Battle Summary': 5, 'หลายสกิล': 4, 'ตั้งค่า': 3,
    'HP / SP': 2, 'Equipment Status': 5 };
  const face = (n) => `assets/premi/prm_${n}.png`;
  Object.values(FACES).forEach((n) => { new Image().src = face(n); });

  const STEPS = [
    ['ตัวละคร', 'สวัสดีเนี้ยว~ หนูชื่อ Premi จะพาเที่ยวรอบเว็บเองค่ะ เริ่มจากเลือกอาชีพ เลเวล Job แล้วก็ค่าสถานะนะคะ ตัวเลขข้างล่างจะคิดให้ทันทีเลยเนี้ยว', () => $('app-ro-calculator>div>div:first-child>div:first-child')],
    ['บันทึกและโหลด', 'จัดชุดเสร็จแล้ว ตั้งชื่อแล้วกด Save ไว้นะคะ อยากได้ชุดเดิมก็กด Load เรียกกลับมาได้เลย ถ้า Login ด้วย Google จะเก็บ preset ไว้บนคลาวด์ได้ด้วยเนี้ยว~', () => $('[inputid="character"]')?.closest('.col-4')],
    ['ของสวมใส่', 'ตรงนี้แต่งตัวกันค่ะ เลือกไอเทม ตีบวก ใส่การ์ด enchant แล้วก็ option ถ้าใช้คอม เอาเมาส์ชี้ดูคำอธิบายได้ด้วยนะคะเนี้ยว', () => $('.item_label_weapon_main')],
    ['เปรียบเทียบไอเทม', 'เลือกไม่ถูกเหรอคะ? เปิดช่องที่อยากเทียบ กดปุ่ม Copy equipped ก็อปของที่ใส่อยู่มาแก้ต่อได้ แล้วดูเลยว่าดาเมจต่างกันเท่าไหร่ ถ้าเท่ากันจะขึ้นเครื่องหมาย = เนี้ยว', () => $('app-ro-calculator p-multiselect')],
    ['Pet', 'อย่าลืมพาเพื่อนตัวน้อยไปด้วยนะคะ เลือกไข่สัตว์เลี้ยงตรงนี้เลย ถ้าใช้คอมก็ชี้ดูคำอธิบายได้เนี้ยว~', () => $('.item_label_pet')],
    ['Shadow Equipment', 'ชุด Shadow ก็สำคัญนะคะ เลือกใส่ทีละชิ้นได้ตรงนี้เนี้ยว', () => $('.item_label_shadow')],
    ['HP / SP', 'ตรงนี้ดู HP กับ SP ค่ะ ถ้าของที่ใส่มีดูด HP/SP จะมีอัตราดูดบอกด้วย ส่วนออปชันที่ต้องมีเงื่อนไขคู่ เซ็ต หรือ Grade ต้องติ๊กเองนะคะเนี้ยว', () => $('.hp-sp-section')],
    ['Equipment Status', 'อยากรู้ว่าอุปกรณ์ทั้งตัวให้โบนัสอะไรบ้าง กดปุ่มนี้หรือกด Ctrl + Q ได้เลยเนี้ยว~', () => $('#eq-open')],
    ['Consumables', 'หิวหรือยังคะ? ยา อาหาร แล้วก็บัฟเสริมอยู่ตรงนี้ กดที่หัวข้อเพื่อกางออกได้เลย อยากเริ่มใหม่ก็กด "ยกเลิกยาทั้งหมด" ได้เนี้ยว~', header('Consumables')],
    ['Skills', 'บัฟจากเพื่อนอาชีพอื่นกับสกิลติดตัวอยู่ตรงนี้ค่ะ ชี้หรือแตะชื่อบัฟเพื่อดูว่าบวกอะไร แล้วก็เลือก Skill Version ได้ด้วยนะคะเนี้ยว', header('Skills')],
    ['Battle Summary', 'ถึงเวลาเอาจริงแล้วค่ะ! เลือกมอนสเตอร์กับสกิล แล้วมาดูดาเมจกับ DPS กันเนี้ยว', header('Battle Summary')],
    ['หลายสกิล', 'สกิลเดียวไม่พอเหรอคะ? กด + Skill จะคิด Skill 2-4 เพิ่มให้ได้เนี้ยว!', () => $('#ms-toggle')],
    ['ตั้งค่า', 'สุดท้ายแล้วค่ะ เปลี่ยนดีไซน์ สีธีม ขนาดตัวอักษรได้ตรงนี้ อยากให้หนูพาเที่ยวอีกรอบก็กดจากตรงนี้นะคะ เนี้ยว~', () => $('.layout-config-button')],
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
#tour .t-premi{position:absolute;right:calc(100% + 16px);height:280px;pointer-events:none;filter:drop-shadow(0 4px 10px #000a)}
#tour .t-name{position:absolute;top:-.8rem;left:1rem;background:var(--primary-color);color:var(--primary-color-text,#fff);border-radius:999px;padding:.1rem .8rem;font-weight:700;font-size:.9rem}
#tour .t-card{transform:translateX(calc(-50% + 126px));min-height:230px;display:flex;flex-direction:column;padding-top:1.3rem}
#tour .t-card p{margin-bottom:auto;padding-bottom:.8rem}
#tour .t-card::before{content:'';position:absolute;left:-9px;width:16px;height:16px;background:var(--surface-card);border-left:1px solid var(--primary-color);border-bottom:1px solid var(--primary-color);transform:rotate(45deg)}
#tour .t-card.t-at-top::before{top:66px}
#tour .t-card.t-at-bottom::before{top:28px}
#tour .t-card.t-at-top .t-premi{top:0}
#tour .t-card.t-at-bottom .t-premi{bottom:0}
@media (max-width:860px){
  #tour .t-card{left:104px;right:8px;width:auto;transform:none;min-height:0;padding:1.3rem .8rem .8rem}
  #tour .t-premi{height:112px;right:calc(100% + 8px)}
  #tour .t-card::before,#tour .t-card.t-at-top::before,#tour .t-card.t-at-bottom::before{top:auto;bottom:48px}
  #tour .t-card.t-at-top .t-premi{top:auto;bottom:0}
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
      card.replaceChildren(close, el('span', 't-name', 'Premi'), premi, el('h4', '', title), el('p', '', text), row);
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
