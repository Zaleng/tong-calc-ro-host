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

  // ดาเมจเกิน 100 ล้าน: ย่อเป็นล้านไว้ในวงเล็บ เช่น (1,243M)
  function million(value) {
    const nums = (value.match(/\d[\d,]*/g) || []).map((v) => Number(v.replace(/,/g, '')));
    const big = nums.filter((n) => n > 1e8);
    return big.length ? `(${big.map((n) => `${Math.floor(n / 1e6).toLocaleString('en-US')}M`).join(' - ')})` : '';
  }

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
      const short = card.classList.contains('bt-dmg') && million(value);
      if (short) card.lastChild.append(el('span', 'bt-m', short));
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

  // Design แบบ Classic (ตั้งค่าใน new-ui.js) ใช้ Battle Summary แบบเดิม
  function restore() {
    style.disabled = true;
    document.querySelectorAll('app-battle-dmg-summary .bt-big, app-battle-dmg-summary .bt-head').forEach((n) => n.remove());
    document.querySelectorAll('.bt-moved').forEach((n) => n.classList.remove('bt-moved'));
  }

  function apply() {
    if (!document.documentElement.classList.contains('ui-new')) return restore();
    style.disabled = false;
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
.bt-card .bt-m{display:block;font-size:.6em;font-weight:600;opacity:.8;line-height:1.2}
${D} *:not(button):not(input), ${M} *:not(button){background-color:transparent!important}
${D} .divider{display:none}
${D} .bt-moved{display:none!important}
${D} .bt-head{font-size:.75rem;font-weight:700;letter-spacing:.04em;color:var(--primary-color,#81c784);border-bottom:1px solid color-mix(in srgb,var(--primary-color,#81c784) 45%,transparent);margin:.45rem 0 .15rem;padding:0;text-align:left}
${D} .bt-head[hidden]{display:none}
${D} .bt-big{display:flex;flex-wrap:wrap;gap:.4rem;padding:.2rem 0}
${D} .bt-big:empty{display:none}
${D} .bt-card{flex:1 1 6rem;border:1px solid rgba(255,255,255,.14);border-radius:8px;padding:.3rem .5rem;text-align:center;min-width:0}
${D} .bt-card small{display:block;font-size:.72rem;opacity:.7}
${D} .bt-card b{display:block;font-size:1.1rem;overflow-wrap:anywhere}
${D} .bt-dmg{flex-basis:100%;border-color:color-mix(in srgb,var(--primary-color,#81c784) 45%,transparent)}
${D} .bt-dmg b{font-size:2rem;line-height:1.2;color:var(--primary-color,#81c784)}
${D} .bt-dps b{color:#ffd666}
${D} .bt-rate b{color:#ff9f43}

/* แถบ Monster และ Skill ใช้หน้าตาเดียวกัน */
.battle_summary .p-inputgroup{height:2.5rem}
.battle_summary .p-inputgroup .p-inputgroup-addon{min-width:5.5rem;justify-content:center;font-weight:700;color:var(--text-color,#e6edf3)!important;
  background:rgba(255,255,255,.07)!important;border:1px solid rgba(255,255,255,.14)!important;border-radius:8px 0 0 8px}
.battle_summary .p-inputgroup .p-dropdown, .battle_summary .p-inputgroup .p-cascadeselect{border:1px solid rgba(255,255,255,.14);background:transparent}
.battle_summary .p-inputgroup > :last-child, .battle_summary .p-inputgroup > :last-child .p-dropdown{border-radius:0 8px 8px 0}
.battle_summary > .col-5{padding-right:.6rem;border-right:1px solid rgba(255,255,255,.14)}
.battle_summary > .col-7{padding-left:.6rem}

/* มอนสเตอร์: รูปอยู่บน ค่าเต็มความกว้างคอลัมน์ */
.battle_summary > .col-5 > .grid > .col-5{width:100%;min-height:9rem;padding:.4rem 0}
.battle_summary > .col-5 > .grid > .col-7{width:100%}
.battle_summary > .col-5 > .grid > .col-5 img{max-height:11rem!important;max-width:100%!important;width:auto!important;height:auto;object-fit:contain}
${M}{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:.8rem;row-gap:.15rem;text-align:left}
${M} > div{width:auto;padding:0;grid-column:span 12}
${M} > div:nth-child(-n+5){display:flex;justify-content:space-between;align-items:center}
${M} > div:nth-child(1){order:2;border-top:1px solid rgba(255,255,255,.18);margin-top:.35rem;padding-top:.35rem}
${M} > div:nth-child(2), ${M} > div:nth-child(3){order:3;grid-column:span 6}
${M} > div:nth-child(6){order:4;gap:.8rem}
${M} > div:nth-child(6) > div{flex:1;display:flex;justify-content:space-between}
${M} > div:nth-child(4), ${M} > div:nth-child(5){order:5;grid-column:span 6}
${M} > div:nth-child(n+7):nth-child(-n+10){order:1;grid-column:span 3;display:flex;justify-content:center;align-items:center;white-space:nowrap}
${M} > div:nth-child(n+7):nth-child(-n+10) > span:first-child{border:1px solid currentColor;border-radius:99px;font-size:.75rem}
${M} > div:nth-child(n+11){order:6;grid-column:span 4;display:flex;flex-direction:column;border-top:1px solid rgba(255,255,255,.18);margin-top:.35rem;padding-top:.35rem}
${M} > div:nth-child(n+11) > div{display:flex;justify-content:space-between}`;
  document.head.append(style);

  setInterval(apply, 400);
  // สลับ Design แล้วเปลี่ยนทันที
  new MutationObserver(apply).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
})();
