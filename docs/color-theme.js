/* color-theme.js
 * Adds a "Color Theme" section to the settings panel. Default is the original theme (vela-green).
 * สีอื่นสร้างจาก vela-green โดยแทนค่าสีแล้ววางทับ
 */
(() => {
  const KEY = 'colorTheme';
  const DIR = 'assets/layout/styles/theme/vela-green/';

  // ground = พื้นหลัง, card = กล่อง, border = เส้นขอบ, main = สีเน้น
  const THEMES = {
    default: { name: 'Default', ground: '#17212f', card: '#1f2d40', border: '#304562', main: '#81c784' },
    candy: { name: 'Unicorn', ground: '#251d42', card: '#31275a', border: '#5b4a96', main: '#ff9ed8', light: '#ffc2e6', dark: '#f472c0', mix: ['#ff9ed8', '#c3a6ff', '#8fd8ff', '#9ff5d0'], deco: 'star' },
    strawberry: { name: 'Berry', ground: '#361b27', card: '#492433', border: '#7c3b55', main: '#ff7a93', light: '#ffa9ba', dark: '#f0506f', mix: ['#ff5c7a', '#ff9bb0', '#ffe3c2', '#9be08a'], deco: 'heart' },
    peach: { name: 'Sunset', ground: '#2c1b35', card: '#3d2447', border: '#6e3f70', main: '#ffa45c', light: '#ffc491', dark: '#f5853a', mix: ['#ffe066', '#ff9f5a', '#ff6b9d', '#a06bff'], deco: 'dot' },
    lemon: { name: 'Fruit Soda', ground: '#1d2b23', card: '#28392f', border: '#466b52', main: '#d8f34e', light: '#e8fa8f', dark: '#bedc28', mix: ['#fff05a', '#b6f04a', '#4fe0b0', '#ffa63d'], deco: 'ring' },
    mint: { name: 'Aurora', ground: '#0e2233', card: '#153048', border: '#27567a', main: '#6ff5c8', light: '#a6fadc', dark: '#3cdcaa', mix: ['#6ff5c8', '#4fc3ff', '#8f7bff', '#d77bff'], deco: 'dot' },
    sky: { name: 'Starry', ground: '#131a3f', card: '#1c2556', border: '#34448f', main: '#ffe27a', light: '#ffedad', dark: '#f2cc45', mix: ['#ffe27a', '#ff9ecb', '#9d8cff', '#5cc2f5'], deco: 'star' },
    lavender: { name: 'Sakura', ground: '#2d2038', card: '#3d2b4b', border: '#69497e', main: '#ffb3d1', light: '#ffd0e3', dark: '#f58cb8', mix: ['#ffb3d1', '#ffe4ef', '#d9b8ff', '#ff8fbd'], deco: 'petal' },
    bubble: { name: 'Arcade', ground: '#140f2e', card: '#1f1844', border: '#46348c', main: '#ff5fe0', light: '#ff9aec', dark: '#e52fc2', mix: ['#ff3fd2', '#ffe93d', '#2ff3ff', '#8b5bff'], deco: 'grid' },
    nebula: { name: 'Nebula', ground: '#17142f', card: '#242044', border: '#50467c', main: '#b7a0ff', light: '#d4c8ff', dark: '#9279e8', mix: ['#7c5cff', '#32d6ff', '#ff75c8', '#ffdd72'], deco: 'star' },
    tropical: { name: 'Tropical', ground: '#102d32', card: '#174148', border: '#2c6b6f', main: '#55e6c1', light: '#98f2d9', dark: '#2bc89f', mix: ['#55e6c1', '#31a8ff', '#b8f26b', '#ffb454'], deco: 'dot' },
    ember: { name: 'Ember', ground: '#321929', card: '#482238', border: '#7c405b', main: '#ff9b57', light: '#ffc391', dark: '#f2753b', mix: ['#ffcc4d', '#ff703d', '#f4376c', '#a25cff'], deco: 'ring' },
    jade: { name: 'Jade Bloom', ground: '#112d26', card: '#183f35', border: '#2d6d5d', main: '#6ee7a8', light: '#a8f4c9', dark: '#42c987', mix: ['#6ee7a8', '#c8f46c', '#3fd6c2', '#ffc56e'], deco: 'petal' },
    cyber: { name: 'Cyberwave', ground: '#11162e', card: '#192044', border: '#354177', main: '#57dbff', light: '#9ce9ff', dark: '#30bfe8', mix: ['#00e5ff', '#a855f7', '#ff4fb8', '#f8e84b'], deco: 'grid' },
    coral: { name: 'Coral Reef', ground: '#17283a', card: '#20394d', border: '#3a6074', main: '#ff9987', light: '#ffc2b6', dark: '#eb766a', mix: ['#ff7f73', '#ffbf69', '#74e0c0', '#6ea8ff'], deco: 'dot' },
    autumn: { name: 'Autumn Glow', ground: '#302317', card: '#433122', border: '#715139', main: '#ffc857', light: '#ffe09a', dark: '#e7a938', mix: ['#ffc857', '#f78645', '#d95763', '#9bbd63'], deco: 'ring' },
    dimgray: { name: 'Soft Gray', ground: '#33373e', card: '#3d424a', border: '#565c66', main: '#9fc2e8', light: '#c0d8f0', dark: '#7faad6' },
    sepia: { name: 'Sepia', ground: '#38322b', card: '#433c33', border: '#5f564a', main: '#e3c08d', light: '#eed6b2', dark: '#cfa76e' },
    sage: { name: 'Sage', ground: '#2f3833', card: '#39433d', border: '#526058', main: '#a9d1ac', light: '#c8e2ca', dark: '#88ba8c' },
    dusk: { name: 'Dusk Blue', ground: '#2e3545', card: '#384054', border: '#505b75', main: '#a9bdf0', light: '#c8d5f6', dark: '#889fde' },
    mocha: { name: 'Mocha', ground: '#383033', card: '#443a3e', border: '#625459', main: '#e6b3a8', light: '#efd0c9', dark: '#d29587' },
    royal:   { name: 'Royal Gold',   ground: '#0e0c1d', card: '#1a1733', border: '#3b3566', main: '#f2c14e', light: '#f7d27e', dark: '#e0a92f' },
    ocean:   { name: 'Ocean Blue',   ground: '#0f1e2b', card: '#162a3b', border: '#28475f', main: '#4fc3f7', light: '#8ad8fa', dark: '#29b0ea' },
    violet:  { name: 'Violet',       ground: '#1b1828', card: '#252138', border: '#3f385c', main: '#b39ddb', light: '#cdbfe8', dark: '#9c80d0' },
    sakura:  { name: 'Sakura Pink',    ground: '#261a22', card: '#33222d', border: '#57394b', main: '#f48fb1', light: '#f8b6cc', dark: '#ee6c98' },
    gold:    { name: 'Gold',        ground: '#1f1b14', card: '#2b251b', border: '#4a402d', main: '#ffd54f', light: '#ffe38a', dark: '#f5c518' },
    crimson: { name: 'Crimson Red',        ground: '#231718', card: '#301f21', border: '#533437', main: '#ef8a80', light: '#f5b1aa', dark: '#e76a5e' },
    black:   { name: 'Pure Black',    ground: '#000000', card: '#111315', border: '#2c3035', main: '#81c784', light: '#a7d8a9', dark: '#6abd6e' },
    mono:    { name: 'Monochrome', ground: '#0a0a0a', card: '#151515', border: '#3a3a3a', main: '#f5f5f5', light: '#ffffff', dark: '#d4d4d4' },
    carbon:  { name: 'Carbon Blue', ground: '#0d1117', card: '#161b22', border: '#30363d', main: '#58a6ff', light: '#79c0ff', dark: '#388bfd' },
    slate:   { name: 'Slate Gray', ground: '#22272e', card: '#2d333b', border: '#444c56', main: '#539bf5', light: '#6cb6ff', dark: '#4184e4' },
    carbongreen: { name: 'Carbon Green', ground: '#0d1117', card: '#161b22', border: '#30363d', main: '#3fb950', light: '#56d364', dark: '#2ea043' },
  };

  let baseCss = null;
  let wanted = 'default';

  const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(', ');

  function recolor(css, t) {
    const hex = {
      '#17212f': t.ground, '#1f2d40': t.card, '#304562': t.border,
      '#81c784': t.main, '#a7d8a9': t.light, '#6abd6e': t.dark, '#54b358': t.dark,
    };
    return css
      .replace(/#(17212f|1f2d40|304562|81c784|a7d8a9|6abd6e|54b358)\b/gi, (m) => hex[m.toLowerCase()])
      .replace(/rgba\(129, 199, 132,/g, `rgba(${rgb(t.main)},`)
      .replace(/rgba\(48, 69, 98,/g, `rgba(${rgb(t.border)},`)
      .replace(/rgba\(31, 45, 64,/g, `rgba(${rgb(t.card)},`)
      .replace(/url\((["']?)(\.\/)?(?!data:|https?:|\/)/g, `url($1${DIR}`);
  }

  // ลวดลายพื้นหลังของธีมหลายสี
  const SHAPES = {
    star: (c) => `<path fill="${c}" d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"/>`,
    heart: (c) => `<path fill="${c}" d="M12 21C-6 9 6-2 12 7c6-9 18 2 0 14z"/>`,
    dot: (c) => `<circle fill="${c}" cx="12" cy="12" r="5"/>`,
    ring: (c) => `<circle fill="none" stroke="${c}" stroke-width="2.5" cx="12" cy="12" r="9"/>`,
    petal: (c) => `<path fill="${c}" d="M12 2C20 8 19 18 13 22l-1-3-1 3C5 18 4 8 12 2z"/>`,
    grid: (c) => `<path stroke="${c}" stroke-width="1" d="M0 12h24M12 0v24"/>`,
  };

  function decorate(t) {
    if (!t.mix) return '';
    const [a, b, c, d] = t.mix;
    const rainbow = `linear-gradient(100deg,${a},${b},${c},${d},${a})`;
    const tile = [[20, 30, 1, a], [130, 70, 0.6, b], [70, 140, 0.8, c], [165, 165, 0.5, d]]
      .map(([x, y, k, col]) => `<g transform="translate(${x} ${y}) scale(${k})" opacity=".45">${SHAPES[t.deco](col)}</g>`).join('');
    const pattern = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">${tile}</svg>`)}")`;
    const root = 'app-ro-calculator>div';
    const head = `${root}>div:first-child>div:first-child::before,${root}>div:last-child::before`;
    const slot = `${root}>div:first-child>[class*="item_label_"]`;
    return `
html body{background:${pattern},radial-gradient(900px 500px at 0% 0%,${a}40,transparent),radial-gradient(900px 600px at 100% 20%,${c}38,transparent),radial-gradient(800px 500px at 50% 100%,${b}30,transparent),${t.ground} !important;background-attachment:fixed !important}
html .layout-wrapper,html .layout-main-container,html .layout-main{background:transparent !important}
html .layout-topbar{border-bottom:3px solid transparent !important;border-image:${rainbow} 1 !important}
html.ui-new ${head.split(',').join(',html.ui-new ')},html .p-accordion .p-accordion-header:not(.p-disabled).p-highlight .p-accordion-header-link{background:${rainbow} !important;background-size:300% 100% !important;color:#1d1230 !important;animation:fx-flow 12s linear infinite}
html .p-accordion .p-accordion-header.p-highlight .p-accordion-header-link *{color:#1d1230 !important}
html.ui-new ${slot}{border-left-color:transparent !important;background:linear-gradient(180deg,var(--c),${d}) left/6px 100% no-repeat border-box,linear-gradient(100deg,${a}14,transparent 55%),var(--surface-card) !important}
html.ui-new ${slot}:nth-child(4n+1){--c:${a} !important}
html.ui-new ${slot}:nth-child(4n+2){--c:${b} !important}
html.ui-new ${slot}:nth-child(4n+3){--c:${c} !important}
html.ui-new ${slot}:nth-child(4n){--c:${d} !important}
html ::-webkit-scrollbar-thumb{background:linear-gradient(${a},${b},${c}) !important}
@keyframes fx-flow{to{background-position:300% 0}}
@media (prefers-reduced-motion:reduce){html *{animation:none !important}}
`;
  }

  async function apply(id) {
    if (!THEMES[id]) id = 'default';
    wanted = id;
    try { localStorage.setItem(KEY, id); } catch (e) {}
    mark();
    if (id === 'default') {
      document.getElementById('color-theme-css')?.remove();
      return;
    }
    if (!baseCss) {
      const res = await fetch(DIR + 'theme.css');
      if (!res.ok) return;
      baseCss = await res.text();
    }
    if (wanted !== id) return; // มีการกดสีอื่นระหว่างรอโหลด
    let style = document.getElementById('color-theme-css');
    if (!style) {
      style = document.createElement('style');
      style.id = 'color-theme-css';
      document.getElementById('theme-css').insertAdjacentElement('afterend', style);
    }
    style.textContent = recolor(baseCss, THEMES[id]) + decorate(THEMES[id]);
  }

  function mark() {
    document.querySelectorAll('[data-color-theme]').forEach((b) => {
      const on = b.dataset.colorTheme === wanted;
      b.setAttribute('aria-pressed', on);
      b.style.outline = on ? '2px solid var(--text-color)' : 'none';
    });
  }

  function addSection() {
    if (document.getElementById('color-theme-box')) return;
    const scale = [...document.querySelectorAll('.p-sidebar h5')].find((h) => h.textContent.trim() === 'Scale');
    if (!scale) return;
    const box = document.createElement('div');
    box.id = 'color-theme-box';
    box.innerHTML = '<h5>Color Theme</h5><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:1fr;gap:12px 8px;margin-bottom:1.5rem"></div>';
    for (const [id, t] of Object.entries(THEMES)) {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.colorTheme = id;
      b.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:4px;width:100%;min-width:0;min-height:68px;background:none;border:0;border-radius:6px;padding:4px 0;cursor:pointer;color:inherit;font:inherit;font-size:12px;line-height:1.25;text-align:center;outline-offset:2px';
      b.innerHTML = `<svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" style="flex:none"><circle cx="16" cy="16" r="15" fill="${t.card}"/><path d="M26.6 5.4A15 15 0 0 0 5.4 26.6Z" fill="${t.main}"/><circle cx="16" cy="16" r="15" fill="none" stroke="${t.border}" stroke-width="2"/></svg><span>${t.name}</span>`;
      if (t.mix) { // วงกลมหลายสี
        b.querySelector('svg').outerHTML = `<span aria-hidden="true" style="width:32px;height:32px;flex:none;border-radius:50%;background:conic-gradient(${t.mix.concat(t.mix[0]).join(',')})"></span>`;
      }
      b.onclick = () => apply(id);
      box.lastChild.appendChild(b);
    }
    scale.parentNode.insertBefore(box, scale);
    // ซ่อนธีมชุดเก่า (Bootstrap, Material, PrimeOne)
    scale.parentNode.querySelectorAll('h5').forEach((h) => {
      if (!/^(Bootstrap|Material Design|PrimeOne)/.test(h.textContent.trim())) return;
      h.style.display = 'none';
      if (h.nextElementSibling) h.nextElementSibling.style.display = 'none';
    });
    mark();
  }

  // กดธีมเดิม (Bootstrap, Material ฯลฯ) ให้ยกเลิกสีที่วางทับ
  document.addEventListener('click', (e) => {
    const btn = e.target.closest?.('.p-sidebar button');
    if (btn && btn.querySelector('img')) apply('default');
  }, true);

  new MutationObserver(addSection).observe(document.body, { childList: true, subtree: true });

  let saved = 'default';
  try { saved = localStorage.getItem(KEY) || 'default'; } catch (e) {}
  apply(saved);
})();
