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
    candy: { name: 'Cotton Candy', ground: '#2a1f3d', card: '#372a50', border: '#5a4680', main: '#ff9ed8', light: '#ffc2e6', dark: '#f472c0' },
    strawberry: { name: 'Berry', ground: '#341a28', card: '#452336', border: '#713a58', main: '#ff7aa2', light: '#ffaac4', dark: '#f0517f' },
    peach: { name: 'Peach', ground: '#33221f', card: '#442e2a', border: '#6e4a41', main: '#ffb08a', light: '#ffcdb3', dark: '#f58f60' },
    lemon: { name: 'Lemon Pop', ground: '#2b2a1c', card: '#3a3926', border: '#625f3c', main: '#fff07a', light: '#fff7b0', dark: '#f2dc3d' },
    mint: { name: 'Mint Cream', ground: '#14302e', card: '#1d403d', border: '#316661', main: '#7ff5d0', light: '#b0fae3', dark: '#46e0b4' },
    sky: { name: 'Baby Sky', ground: '#172a42', card: '#213957', border: '#365b87', main: '#8fd8ff', light: '#bce8ff', dark: '#5cc2f5' },
    lavender: { name: 'Lilac', ground: '#26213f', card: '#332d54', border: '#544a87', main: '#c3a6ff', light: '#dbc9ff', dark: '#a983fa' },
    bubble: { name: 'Bubblegum', ground: '#1f1d3a', card: '#2b2850', border: '#4a4585', main: '#ff6ee7', light: '#ff9ff0', dark: '#e845cf' },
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
    style.textContent = recolor(baseCss, THEMES[id]);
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
    box.innerHTML = '<h5>Color Theme</h5><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px 8px;align-items:start;margin-bottom:1.5rem"></div>';
    for (const [id, t] of Object.entries(THEMES)) {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.colorTheme = id;
      b.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:4px;width:100%;min-height:68px;background:none;border:0;border-radius:6px;padding:4px 0;cursor:pointer;color:inherit;font:inherit;font-size:12px;line-height:1.25;text-align:center;outline-offset:2px';
      b.innerHTML = `<svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" style="flex:none"><circle cx="16" cy="16" r="15" fill="${t.card}"/><path d="M26.6 5.4A15 15 0 0 0 5.4 26.6Z" fill="${t.main}"/><circle cx="16" cy="16" r="15" fill="none" stroke="${t.border}" stroke-width="2"/></svg><span>${t.name}</span>`;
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
