/* drain-rate.js - แสดงอัตราดูด HP/SP ในช่อง Status
 * อ่านจากคำอธิบายของอุปกรณ์/การ์ด/enchant ที่สวมอยู่ (item.json ยังไม่มี script สำหรับค่านี้)
 * รวมยอด: บวกโอกาสกับบวก % (แบบเดียวกับ rAthena)
 * บรรทัดที่มีเงื่อนไขคู่/เซ็ต/Grade จะไม่ถูกรวมจนกว่าผู้ใช้จะติ๊กเอง
 */
(() => {
  // ---------- อ่านคำอธิบาย ----------
  const clean = (l) => l.replace(/\^[0-9a-fA-F]{6}/g, '').replace(/\s+/g, ' ').trim();
  const RESET = /^$|^[-_=*]{3,}|^(ประเภท|ชนิด)\s*:/;
  const COND = /^(\[Grade|หากความสัมพันธ์|ถ้า|หาก|(เมื่อ|ถ้า)\s*(สวมใส่|ใส่|ใช้งานร่วม|ใช้กับ|ใช้ร่วม|เลี้ยง)|เมื่อ.{0,60}(Grade|อัพเกรด))/;
  const REFINE = /อัพเกรด[^,%]{0,20}?ถึงขั้น\s*(\d+)/;

  const DMG = /Damage|ดาเมจ|ความเสียหาย|พลังโจมตี/i;
  const isDrain = (s) => /HP|SP/.test(s) && DMG.test(s) && !/อัตรา(การ)?ฟื้นฟู/.test(s) &&
    /ดูด|ฟื้นฟู|มาเป็น|เปลี่ยน\s*Damage|ได้\s*HP/.test(s) && !/เมื่อได้รับความเสียหาย/.test(s);

  // คืน [{type:'HP'|'SP', chance:number|null, per:number}]
  function parseSegment(s) {
    if (!isDrain(s) || /หน่วย/.test(s)) return [];
    let m = s.match(/โอกาส[^\d(]{0,12}\(?(\d+(?:\.\d+)?)\s*%?\)?\s*ที่(?!\s*จะ\s*สร้าง)/);
    let chance = m ? +m[1] : null;
    const rest = m ? s.slice(m.index + m[0].length) : s;
    if (/ได้\s*HP\s*เป็น/.test(s)) chance = 100;
    const out = [];
    const add = (types, per) => types.forEach((type) => out.push({ type, chance, per: +per }));
    let x;
    if ((x = rest.match(/(HP|SP)\s*(\d+(?:\.\d+)?)\s*%\s*หรือ\s*(HP|SP)\s*(\d+(?:\.\d+)?)\s*%/))) { add([x[1]], x[2]); add([x[3]], x[4]); return out; }
    // "ฟื้นฟู HP 2%" / "SP จะฟื้นฟู 1%"
    if ((x = rest.match(/(?:ฟื้นฟู|ดูดซับ|ดูด)\s*(HP|SP)[^\d%]{0,10}(\d+(?:\.\d+)?)\s*%/) ||
             rest.match(/(HP|SP)\s*(?:จะ)?\s*(?:ฟื้นฟู|เป็น)\s*(\d+(?:\.\d+)?)\s*%/))) { add([x[1]], x[2]); return out; }
    // "นำ/ดูดซับ 5% ... มาเป็น HP และ SP"
    if ((x = rest.match(/(\d+(?:\.\d+)?)\s*%.*?(?:เป็น)\s*(HP|SP)(?:\s*(?:,|และ|\/)\s*(HP|SP))?/))) add([x[2], x[3]].filter(Boolean), x[1]);
    return out;
  }

  // "หากอัพเกรด..." แบ่งเป็นช่วงขั้นที่ใช้ได้ทีละช่วง (เช่น Vanargandr Helm)
  function tier(line) {
    let m;
    if ((m = line.match(/^หากอัพเกรดต่ำกว่าขั้น\s*(\d+)/))) return [0, m[1] - 1];
    if ((m = line.match(/^หากอัพเกรดตั้งแต่ขั้น\s*(\d+)/))) return [+m[1], 99];
    if ((m = line.match(/^หากอัพเกรดถึงขั้น\s*(\d+)(?:\s*และ\s*(\d+))?/))) return [+m[1], +(m[2] || m[1])];
    return null;
  }

  // แยกบรรทัดของไอเทมเดียว พร้อมเงื่อนไข
  function parseItem(item, refine) {
    const rows = [];
    let header = '';
    let range = null;
    for (const raw of String(item.description || '').split('\n')) {
      const line = clean(raw);
      if (RESET.test(line)) { header = ''; range = null; continue; }
      range = tier(line) || range;
      const drain = /HP|SP/.test(line) && /ดูด|ฟื้นฟู|มาเป็น|เปลี่ยน\s*Damage|ได้\s*HP/.test(line);
      if (!drain) { if (COND.test(line)) header = line; continue; }
      if (range && ((refine || 0) < range[0] || (refine || 0) > range[1])) continue;

      if (!/เพิ่มการดูด/.test(line) && !isDrain(line)) continue;
      const own = !tier(line) && COND.test(line) && !/^เมื่อ(ทำการ)?โจมตี/.test(line) ? line : '';
      const cond = own || header;
      const need = (cond.match(REFINE) || line.match(REFINE) || [])[1];
      if (need && (refine || 0) < +need) continue;
      // เงื่อนไขที่เป็นแค่ขั้นอัพเกรดและผ่านแล้ว ถือว่าทำงาน
      const onlyRefine = !cond || (REFINE.test(cond) && !/ร่วม|กับ|Grade|เลี้ยง|ความสัมพันธ์/.test(cond));

      if (/เพิ่มการดูด/.test(line)) { rows.push({ note: line, cond }); continue; }
      const parts = line.split(/(?:,\s*|\s+)(?:และ\s*)?(?=มีโอกาส|และเมื่อโจมตี)/);
      for (const p of parts) {
        const seg = DMG.test(p) ? p : p + ' ของ Damage';
        for (const r of parseSegment(seg)) rows.push({ ...r, cond: onlyRefine ? '' : cond });
      }
    }
    return rows;
  }

  // ---------- เช็กโบนัสคู่ ----------
  const base = (n) => String(n).replace(/\s*\[\d+\]\s*$/, '').replace(/\s+/g, ' ').trim().toLowerCase();

  // คืน { met, need } หรือ null ถ้าเช็กเองไม่ได้ (Grade, เซ็ตหลายเงื่อนไข ฯลฯ)
  function pair(cond, worn, known) {
    const m = cond.match(/^เมื่อ\s*(?:สวมใส่|ใส่|ใช้งาน|ใช้)(?:ร่วม|คู่)?กับ\s*(.+)$/);
    if (!m) return null;
    const need = m[1].split(/,?\s*(?=เมื่อ|มีโอกาส|และโจมตี)/)[0].replace(/[\s,:]+$/, '');
    const groups = need.split(/\s*หรือ\s*/).map((g) => g.split(/\s*(?:,|และ)\s*/).map(base));
    if (!groups.every((g) => g.every((n) => known.has(n)))) return null;
    return { met: groups.some((g) => g.every((n) => worn.has(n))), need };
  }

  // ---------- รวบรวมจากอุปกรณ์ที่สวม ----------
  let known = null;
  function collect(c) {
    const calc = c.calculator;
    const rows = [];
    if (!calc || !calc.equipItem) return rows;
    if (!known) known = new Set(Object.values(c.items || {}).map((i) => base(i.name)));
    const worn = new Set([...calc.equipItem.values()].filter(Boolean).map((i) => base(i.name)));
    for (const [slot, item] of calc.equipItem) {
      if (!item) continue;
      const refine = calc.mapRefine.get(slot.replace(/(Card|Enchant)\d*$/, ''));
      parseItem(item, refine).forEach((r, i) => {
        const p = r.cond && !r.note ? pair(r.cond, worn, known) : null;
        rows.push({
          ...r,
          cond: p?.met ? '' : r.cond,
          missing: p && !p.met ? p.need : '',
          name: item.name,
          key: `${slot}:${item.id}:${i}`,
        });
      });
    }
    return rows;
  }

  // ---------- แสดงผล ----------
  let rows = [];
  const picked = new Map(); // key -> true/false ที่ผู้ใช้ติ๊กเอง
  const isOn = (r) => (picked.has(r.key) ? picked.get(r.key) : !r.cond);
  const round = (n) => Math.round(n * 100) / 100;

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };
  // [type, โอกาส, % ของ Damage]
  function totals() {
    const out = [];
    for (const type of ['HP', 'SP']) {
      const on = rows.filter((r) => r.type === type && isOn(r));
      const known = on.filter((r) => r.chance !== null);
      if (known.length) {
        out.push([type, `${Math.min(round(known.reduce((a, r) => a + r.chance, 0)), 100)}%`,
          `${round(known.reduce((a, r) => a + r.per, 0))}%`]);
      }
      on.filter((r) => r.chance === null).forEach((r) => out.push([type, '?', `${r.per}%`]));
    }
    return out;
  }

  window.roDrainTotals = totals; // ใช้ในหน้าต่าง Equipment Status

  // ยืม span ของช่อง Status มา จะได้สีและกรอบเหมือนแถวอื่น
  function value(root, text) {
    const sample = root.parentElement?.querySelector('span.summary_stat_atk');
    const span = sample ? sample.cloneNode(false) : el('span', 'font-semibold px-1');
    span.textContent = text;
    return span;
  }

  function fill(root) {
    root.replaceChildren();
    root.hidden = !rows.length;
    if (!rows.length) return;
    const sum = totals();
    if (!sum.length) {
      const need = [...new Set(rows.map((r) => r.missing).filter(Boolean))];
      root.append(el('div', '', need.length
        ? `ดูด HP/SP: ยังไม่ทำงาน ต้องใส่คู่กับ ${need.join(' / ')}`
        : 'ดูด HP/SP: ยังไม่รวมยอด เปิด "ที่มา" แล้วติ๊กข้อที่เข้าเงื่อนไข'));
    }
    for (const [type, chance, per] of sum) {
      const line = el('div');
      line.append(`Drain ${type}: `, value(root, per), ' โอกาส: ', value(root, chance));
      root.append(line);
    }
    const box = el('details');
    box.open = open;
    box.ontoggle = () => { open = box.open; };
    box.append(el('summary', '', `ที่มา (${rows.length})`));
    for (const r of rows) {
      if (r.note) { box.append(el('div', 'dr-src', `${r.name}: ${r.note} (ไม่ได้รวมในยอด)`)); continue; }
      const line = el('label', 'dr-src');
      const check = el('input');
      check.type = 'checkbox';
      check.checked = isOn(r);
      check.onchange = () => { picked.set(r.key, check.checked); fill(root); };
      const text = `${r.name}: ${r.type} โอกาส ${r.chance === null ? 'ไม่ระบุ' : r.chance + '%'} ได้ ${r.per}%` +
        (r.cond ? ` — ${r.cond}` : '');
      line.append(check, el('span', '', text));
      box.append(line);
    }
    root.append(box);
  }

  let open = false;
  let dirty = true;
  function render() {
    // หาช่อง Status จากบรรทัด "HitPhysical:"
    let root = document.getElementById('drain-rate');
    if (!root) {
      const anchor = [...document.querySelectorAll('div.col-12')]
        .find((d) => [...d.childNodes].some((n) => n.nodeType === 3 && n.textContent.includes('HitPhysical:')));
      if (!anchor) return;
      root = el('div', 'col-12');
      root.id = 'drain-rate';
      anchor.parentElement.append(root);
      dirty = true;
    }
    if (dirty) { fill(root); dirty = false; }
  }

  // หน้าคำนวณเรียก roMultiSkill ทุกครั้งที่คำนวณใหม่ จึงต่อท้ายจากตรงนั้น
  const prev = window.roMultiSkill;
  window.roMultiSkill = (c) => {
    prev?.(c);
    setTimeout(() => {
      try { rows = collect(c); dirty = true; render(); } catch (e) { console.warn('drain-rate', e); }
    });
  };

  if (typeof document === 'undefined') return;
  const style = document.createElement('style');
  style.textContent = `
#drain-rate summary{cursor:pointer;font-size:.85rem;opacity:.8}
#drain-rate .dr-src{display:flex;gap:.4rem;align-items:flex-start;font-size:.8rem;margin-top:.2rem;text-align:left}
#drain-rate .dr-src input{flex:none}`;
  document.head.append(style);

  setInterval(() => { if (rows.length && !document.getElementById('drain-rate')) render(); }, 800);
})();
