/* battle-layout.js - จัดหน้าตาช่อง Battle Summary (ค่าทั้งหมดยังมาจากแถวเดิมของเว็บ) */
(() => {
  let comp = null;

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };
  const text = (n) => (n?.textContent || '').replace(/\s+/g, ' ').trim();

  // อ่านเฉพาะข้อความที่เห็นจริง (ค่าที่ซ่อนของโหมดเปรียบเทียบจะไม่ติดมา)
  const seen = (n) => (n.innerText || '').replace(/\s+/g, ' ').trim();

  // แถวบนตัวใหญ่: Skill damage / DPS / Skill/s
  function summary(root) {
    const rows = [...root.querySelectorAll('app-calc-value')].map((v) => v.parentElement);
    for (const r of rows) r.classList.remove('bt-moved');
    const label = String(comp?.totalSummary?.dmg?.skillDamageLabel || '').trim();
    const visible = (r) => r && !r.hidden && !r.closest('[hidden]');
    const pick = (start) => start && rows.find((r) => visible(r) && seen(r).startsWith(start) && seen(r)[start.length] !== '/');
    const comparing = !!(comp?.isEnableCompare && comp?.totalSummary2?.dmg);
    const found = comparing ? [] : [[label, pick(label)], ['DPS:', pick('DPS:')], ['Skill/s:', pick('Skill/s:')]];

    let big = root.querySelector(':scope > .bt-big');
    if (!big) {
      big = el('div', 'col-12 bt-big');
      root.prepend(big);
    }
    const data = found.filter(([, r]) => r)
      .map(([name, r]) => [name === 'DPS:' || name === 'Skill/s:' ? name.replace(/:$/, '') : name.replace(/:$/, '').replace(/^Skill$/, 'Skill Dmg'), seen(r).slice(name.length).trim(), r]);
    for (const r of rows) r.classList.toggle('bt-moved', data.some((d) => d[2] === r));

    const sign = JSON.stringify(data.map((d) => [d[0], d[1]]));
    if (big.dataset.sign === sign) return;
    big.dataset.sign = sign;
    big.replaceChildren(...data.map(([name, value]) => {
      const card = el('div', name === 'DPS' ? 'bt-card bt-dps' : name === 'Skill/s' ? 'bt-card bt-rate' : 'bt-card bt-dmg');
      card.append(el('small', '', name), el('b', '', value));
      return card;
    }));
  }

  // หัวข้อแต่ละกลุ่ม วางหน้าแถวแรกของกลุ่ม
  function head(row, title) {
    if (!row) return;
    let h = row.previousElementSibling;
    if (!h || h.dataset.bt !== title) {
      h = el('div', 'col-12 bt-head', title);
      h.dataset.bt = title;
      row.before(h);
    }
    h.hidden = row.hidden;
  }

  function apply() {
    const root = document.querySelector('app-battle-dmg-summary > .grid');
    if (!root) return;
    const rows = [...root.children].filter((n) => !n.classList.contains('bt-head') && !n.classList.contains('bt-big'));
    head(rows.find((r) => text(r).startsWith('Type')), 'Damage');
    head(rows.find((r) => text(r).startsWith('VCT:')), 'Timing');
    head(rows.find((r) => text(r).startsWith('CriRate:')), 'Critical');
    head(rows.find((r) => text(r).startsWith('Element:') && r.querySelector('app-calc-value')), 'Basic Attack');
    summary(root);
  }

  const prev = window.roMultiSkill;
  window.roMultiSkill = (c) => {
    prev?.(c);
    comp = c;
    setTimeout(apply);
  };

  const D = 'app-battle-dmg-summary';
  const M = 'app-battle-monster-summary > .grid';
  const style = document.createElement('style');
  style.textContent = `
${D} *:not(button):not(input), ${M} *:not(button){background-color:transparent!important}
${D} .divider{display:none}
${D} .bt-moved{display:none!important}
${D} .bt-head{font-size:.75rem;font-weight:700;letter-spacing:.04em;opacity:.65;border-bottom:1px solid rgba(255,255,255,.18);margin:.45rem 0 .15rem;padding:0;text-align:left}
${D} .bt-head[hidden]{display:none}
${D} .bt-big{display:flex;flex-wrap:wrap;gap:.4rem;padding:.2rem 0}
${D} .bt-big:empty{display:none}
${D} .bt-card{flex:1 1 6rem;border:1px solid rgba(255,255,255,.14);border-radius:8px;padding:.3rem .5rem;text-align:center;min-width:0}
${D} .bt-card small{display:block;font-size:.72rem;opacity:.7}
${D} .bt-card b{display:block;font-size:1.1rem;overflow-wrap:anywhere}
${D} .bt-dmg{flex-basis:9rem}${D} .bt-dmg b{color:#7ee0a0}
${D} .bt-dps{flex-basis:9rem}${D} .bt-dps b{font-size:1.45rem;color:#ffd666}
${D} .bt-rate b{color:#ff9f43}

/* มอนสเตอร์: ป้ายอยู่บนสุด ค่าป้องกันสองคอลัมน์ ค่าสถานะสามคอลัมน์ */
${M}{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));column-gap:.4rem;align-content:start;text-align:left}
${M} > div{width:auto;padding:0;grid-column:span 6}
${M} > div:nth-child(1){order:1}
${M} > div:nth-child(2), ${M} > div:nth-child(3){order:2;grid-column:span 3}
${M} > div:nth-child(6){order:3;justify-content:flex-start!important;gap:.9rem}
${M} > div:nth-child(4), ${M} > div:nth-child(5){order:4}
${M} > div:nth-child(n+7):nth-child(-n+10){order:0;grid-column:span 3;margin-bottom:.2rem}
${M} > div:nth-child(n+7):nth-child(-n+10) > span:first-child{border:1px solid currentColor;border-radius:99px;font-size:.75rem}
${M} > div:nth-child(n+11){order:5;grid-column:span 2;flex-direction:column;justify-content:flex-start!important;border-top:1px solid rgba(255,255,255,.18);margin-top:.3rem;padding-top:.2rem}`;
  document.head.append(style);

  setInterval(apply, 400);
})();
