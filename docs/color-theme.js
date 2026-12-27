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
    xmas: { name: 'Christmas', ground: '#122c3b', card: '#17374a', border: '#2d5a6b', main: '#f2a23a', light: '#ffc36b', dark: '#e08a20', mix: ['#e4572e', '#f2a23a', '#5f9e6e', '#fff1d6'], deco: 'snow' },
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
    snow: (c) => `<path stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none" d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 3l3 3 3-3M9 21l3-3 3 3"/>`,
    star: (c) => `<path fill="${c}" d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"/>`,
    heart: (c) => `<path fill="${c}" d="M12 21C-6 9 6-2 12 7c6-9 18 2 0 14z"/>`,
    dot: (c) => `<circle fill="${c}" cx="12" cy="12" r="5"/>`,
    ring: (c) => `<circle fill="none" stroke="${c}" stroke-width="2.5" cx="12" cy="12" r="9"/>`,
    petal: (c) => `<path fill="${c}" d="M12 2C20 8 19 18 13 22l-1-3-1 3C5 18 4 8 12 2z"/>`,
    grid: (c) => `<path stroke="${c}" stroke-width="1" d="M0 12h24M12 0v24"/>`,
  };

  // ของตกแต่งคริสต์มาส (วาดด้วย SVG ทั้งหมด)
  const svg = (w, h, body) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`)}")`;

  function christmas() {
    const R = '#e4572e', O = '#f2a23a', G = '#5f9e6e', D = '#3f7a5c', C = '#fff1d6';
    const at = (x, y, body, r = 0, k = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${body}</g>`;
    const leaf = `<path fill="${G}" d="M0 0C10-16 34-16 46 0C34 16 10 16 0 0Z"/><path stroke="${D}" stroke-width="2" d="M2 0H44"/>`;
    const berry = (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="${R}"/><circle cx="${x - 2}" cy="${y - 2}" r="2" fill="${C}"/>`;
    const holly = at(0, 0, leaf, -30) + at(0, 0, leaf, 200) + berry(-2, 4) + berry(10, 10) + berry(-10, 12);
    const needles = Array.from({ length: 11 }, (_, i) => `<path stroke="${G}" stroke-width="3" stroke-linecap="round" d="M${i * 14} ${i * 7}l26-10M${i * 14} ${i * 7}l2 28"/>`).join('');
    const pine = `<path stroke="#8a5a32" stroke-width="5" fill="none" d="M0 0L160 80"/>${needles}`;
    const bauble = (col) => `<rect x="-6" y="-26" width="12" height="8" rx="2" fill="${O}"/><circle r="20" fill="${col}"/><path d="M-19-5Q0 6 19-5M-18 8Q0 18 18 8" stroke="${C}" stroke-width="3" fill="none"/>`;
    const bell = `<path fill="${O}" d="M0-24C16-24 14 0 24 14H-24C-14 0-16-24 0-24Z"/><circle cy="20" r="6" fill="${O}"/><path d="M-15 2H15" stroke="${C}" stroke-width="3"/>`;
    const man = `<g fill="#c8752f"><circle cy="-22" r="13"/><rect x="-10" y="-12" width="20" height="30" rx="8"/><path stroke="#c8752f" stroke-width="11" stroke-linecap="round" d="M-8-4L-24 4M8-4L24 4M-6 14L-14 32M6 14L14 32"/></g><g fill="${C}"><circle cx="-4" cy="-24" r="2"/><circle cx="4" cy="-24" r="2"/><circle cy="0" r="2.5"/><circle cy="8" r="2.5"/></g><path d="M-5-18Q0-14 5-18" stroke="${C}" stroke-width="2" fill="none"/>`;
    const cane = `<path d="M0 34V-8a14 14 0 0 1 28 0" fill="none" stroke="${C}" stroke-width="10" stroke-linecap="round"/><path d="M0 34V-8a14 14 0 0 1 28 0" fill="none" stroke="${R}" stroke-width="10" stroke-dasharray="8 9"/>`;
    const gift = (a, b) => `<rect x="-20" y="-12" width="40" height="32" rx="2" fill="${a}"/><rect x="-23" y="-18" width="46" height="9" rx="2" fill="${a}"/><rect x="-4" y="-18" width="8" height="38" fill="${b}"/><path d="M0-18C-18-34-18-14 0-18C18-34 18-14 0-18" fill="none" stroke="${b}" stroke-width="4"/>`;
    const spark = `<path stroke="${C}" stroke-width="1.5" d="M-7 0H7M0-7V7"/>`;

    const flakes = (w, h, list) => svg(w, h, list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".6"/>`).join(''));
    const near = flakes(340, 340, [[30, 40, 2.6], [150, 100, 2.2], [270, 30, 3], [80, 220, 2], [220, 260, 2.6], [310, 170, 1.8]]);
    const far = flakes(220, 220, [[20, 30, 1.2], [95, 125, 1], [170, 60, 1.3], [50, 180, 1], [190, 190, 1.1]]);
    // คลื่นโค้งด้านหลังแบบภาพประกอบ
    const wave = svg(1600, 900, '<path fill="#1b3f52" d="M1600 130C1350 150 1330 380 1080 420S820 640 560 690 300 830 190 900H1600Z"/>' +
      at(1260, 300, spark) + at(900, 560, spark) + at(1450, 620, spark) + at(380, 180, spark) + at(700, 90, spark));

    // ฉากหัวข้อ: ชั้นหิมะหยดย้อย + ต้นสน กวาง ตุ๊กตาหิมะ (สูง 46 เท่ากันทั้งสองรูป)
    const ledge = svg(200, 46, '<path fill="#cdd9ee" d="M0 30Q25 26 50 29T100 28T150 30T200 30V37C194 37 193 46 188 46S183 37 172 37 166 42 160 42 154 36 140 36 135 45 128 45 122 37 108 37 101 40 96 40 90 36 76 36 72 46 65 46 59 37 46 37 40 42 34 42 28 36 16 36 12 44 7 44 3 37 0 37Z"/><path fill="#fff" d="M0 30Q25 26 50 29T100 28T150 30T200 30V34Q170 37 140 33T80 34T30 33T0 34Z"/>');
    const fir = (x, k) => at(x, 31 - 30 * k, '<path fill="#2e8b57" d="M12 0L19 10H16L22 19H18L24 28H0L6 19H2L8 10H5Z"/><path fill="#fff" d="M12 0l5 7-3-1-2 2-2-2-3 1zM6 17l4 1 2-2 3 3 3-2 2 3-4-1-3 2-3-2-3 1z"/>', 0, k);
    const deer = (x, flip) => `<g transform="translate(${x} 9) scale(${flip} 1)" fill="#b58a5a" stroke="#b58a5a" stroke-linecap="round"><ellipse cx="0" cy="12" rx="9" ry="4.5" stroke="none"/><path stroke-width="2" d="M-6 14V22M-2 15V22M4 15V22M7 14V22"/><path stroke-width="3.5" d="M7 10L11 3"/><ellipse cx="13" cy="2" rx="4" ry="2.6" stroke="none"/><path fill="none" stroke-width="1.2" d="M11 0Q8-5 10-8M10-4L7-6M13 0Q15-5 19-6M15-4V-8"/></g>`;
    const snowman = (x) => at(x, 0, '<circle cy="24" r="7.5" fill="#fff"/><circle cy="13" r="5.5" fill="#fff"/><rect x="-4" y="3" width="8" height="6" fill="#222"/><rect x="-6" y="8" width="12" height="2" fill="#222"/><path stroke="#e4572e" stroke-width="2.5" d="M-5 18H5"/><path stroke="#8a5a32" stroke-width="1.5" d="M-7 22L-14 17M7 22L14 17"/><circle cx="-2" cy="12" r="1" fill="#222"/><circle cx="2" cy="12" r="1" fill="#222"/><path fill="#f2a23a" d="M0 14l6 1.5-6 1z"/>');
    const scene = svg(290, 46, fir(4, 0.85) + fir(24, 0.65) + fir(42, 0.95) + deer(86, 1) + deer(122, -1) + snowman(146) + fir(166, 0.9) + fir(188, 0.7) + deer(230, -1) + fir(246, 0.95) + fir(266, 0.7));

    // ฉากเพิ่มเติม ให้แต่ละแถบต่างกัน
    const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
    const sleigh = svg(290, 46, dot(262, 13, 10, '#fff4c2') + dot(266, 10, 8, '#232d66') + deer(70, 1) + deer(108, 1) + deer(146, 1) +
      '<path stroke="#ffd45e" fill="none" d="M80 20Q140 27 190 19"/><path fill="#e4572e" d="M180 14H214Q214 28 200 28H188Q180 26 180 14Z"/><path stroke="#ffd45e" stroke-width="2" fill="none" d="M178 32H212q8 0 6-7"/>' +
      dot(202, 8, 5, '#f4c7a1') + '<path fill="#e4572e" d="M196 6L204-2 208 6Z"/><rect x="195" y="11" width="14" height="6" rx="3" fill="#e4572e"/><rect x="183" y="7" width="10" height="9" rx="2" fill="#5f9e6e"/>');
    const house = (x, w, wall) => `<rect x="${x}" y="17" width="${w}" height="15" fill="${wall}"/><path fill="#fff" d="M${x - 4} 18L${x + w / 2} 4L${x + w + 4} 18Z"/><rect x="${x + 4}" y="21" width="6" height="6" fill="#ffd45e"/><rect x="${x + w - 10}" y="22" width="6" height="10" fill="#6b4226"/>`;
    const village = svg(290, 46, fir(10, 0.8) + house(48, 30, '#b5452f') + house(94, 26, '#3f7a5c') + fir(130, 0.95) + house(168, 34, '#8a5a32') + house(218, 28, '#b5452f') + fir(258, 0.75));
    const bigTree = (x) => at(x, 0, '<path fill="#2e8b57" d="M14 2L24 14H19L28 25H0L9 14H4Z"/><path fill="#ffd45e" d="M14-1l2 4 4 0-3 3 1 4-4-2-4 2 1-4-3-3 4 0z"/>' + dot(10, 14, 2, '#ff4d55') + dot(19, 21, 2, '#4fc3ff') + dot(8, 22, 2, '#ffd45e') + '<rect x="11" y="25" width="6" height="7" fill="#6b4226"/>');
    const party = svg(290, 46, bigTree(100) + at(152, 24, gift(O, R), 0, 0.45) + at(176, 26, gift('#4fc3ff', C), 0, 0.35) + bigTree(194) + at(248, 24, gift(R, G), 0, 0.45));
    const penguin = (x, k) => at(x, 31 - 24 * k, '<ellipse cx="9" cy="13" rx="9" ry="12" fill="#1b2233"/><ellipse cx="9" cy="16" rx="6" ry="8" fill="#fff"/>' + dot(6, 7, 1.5, '#fff') + dot(12, 7, 1.5, '#fff') + '<path fill="#f2a23a" d="M7 9h4l-2 3zM3 24h5v2H3zM10 24h5v2h-5z"/><path stroke="#e4572e" stroke-width="2.5" d="M2 13q7 3 14 0"/>', 0, k);
    const penguins = svg(290, 46, fir(30, 0.7) + penguin(70, 1) + penguin(92, 0.7) + penguin(130, 0.9) + '<path fill="#cfe4ff" d="M160 31a26 20 0 0 1 52 0Z"/><path stroke="#8fb4dd" fill="none" d="M164 22h44M172 15h28M186 11v4M175 22v9M197 22v9"/><path fill="#1b2a55" d="M180 31v-6a6 6 0 0 1 12 0v6Z"/>' + penguin(222, 0.8) + fir(252, 0.95));
    const sweets = svg(290, 46, at(62, 14, cane, -8, 0.5) + at(92, 18, man, 0, 0.42) + at(124, 14, cane, 10, 0.5) + at(154, 18, man, 8, 0.42) + at(186, 14, cane, -6, 0.5) + at(218, 18, man, -8, 0.42) + at(246, 14, cane, 8, 0.5));

    const bulb = (x, c) => at(x, 9, `<rect x="-2" y="-2" width="4" height="4" fill="#8a5a32"/><ellipse cy="6" rx="3.5" ry="5" fill="${c}"/>`);
    const lights = svg(160, 22, `<path d="M0 3Q20 11 40 7T80 7T120 7T160 3" fill="none" stroke="${D}" stroke-width="1.5"/>` + bulb(20, R) + bulb(60, O) + bulb(100, G) + bulb(140, C));

    // มุมจอ
    const corner = svg(190, 200, at(30, 170, pine, -68, 0.8) + at(60, 150, holly, 0, 1.3) + at(120, 175, man, 12));
    const right = svg(220, 130, at(40, 85, gift(R, C), -10, 1.3) + at(110, 92, gift(G, O), 6) + at(165, 70, cane, 18) + at(190, 110, holly, 0, 0.7));
    const branch = svg(190, 130, at(190, 0, pine, 152) + at(120, 30, holly, 40, 0.8));
    const hang = svg(120, 150, `<path stroke="${C}" stroke-width="1" d="M30 0V70M85 0V100"/>` + at(30, 96, bauble(R)) + at(85, 124, bell));

    const root = 'app-ro-calculator>div';
    const heads = [`html.ui-new ${root}>div:first-child>div:first-child::before`, `html.ui-new ${root}>div:last-child::before`,
      'html.ui-new app-ro-calculator div:has(>.item_label_costume)::before', 'html.ui-new app-ro-calculator div:has(>.item_label_costume)::after',
      'html.ui-new app-ro-calculator div:has(>.item_label_shadow)::before', 'html .p-accordion .p-accordion-header .p-accordion-header-link',
      'html .p-accordion .p-accordion-header:not(.p-disabled).p-highlight .p-accordion-header-link'].join(',');
    const banner = (sel, img) => `${sel}{background-image:${img},${ledge},linear-gradient(180deg,#141b45,#2b3b7d) !important}`;
    return `
@import url('https://fonts.googleapis.com/css2?family=Lobster+Two:wght@700&display=swap');
html body{background:${wave} center bottom/cover,#122c3b !important;background-attachment:fixed !important}
${heads}{background:${scene} right 6px bottom/290px 46px no-repeat,${ledge} left bottom/200px 46px repeat-x,linear-gradient(180deg,#141b45,#2b3b7d) !important;color:#fff !important;font-family:'Lobster Two',var(--font-family) !important;font-size:1.3rem !important;padding-top:.55rem !important;padding-bottom:2.1rem !important;text-shadow:0 2px 4px #000a;animation:none !important}
html .p-accordion .p-accordion-header .p-accordion-header-link *,html .p-accordion .p-accordion-header.p-highlight .p-accordion-header-link,html .p-accordion .p-accordion-header.p-highlight .p-accordion-header-link *{color:#fff !important}
html.ui-new ${root}>div:first-child>div:first-child::before{content:'Character  ·  Merry Christmas' !important}
html.ui-new ${root}>div:first-child>[class*="item_label_"]{background:repeating-linear-gradient(135deg,${R} 0 8px,${C} 8px 16px) left/6px 100% no-repeat border-box,var(--surface-card) !important}
html .layout-topbar{background:${lights} left bottom/auto 15px repeat-x,#0f2431 !important;border:0 !important;border-image:none !important}
html .p-button:not(.p-button-outlined):not(.p-button-text):not(.p-dropdown-trigger){border-radius:999px !important}
html::before{content:'';position:fixed;inset:0;z-index:2;pointer-events:none;background:${corner} left bottom/150px no-repeat,${right} right bottom/175px no-repeat}
html::after{content:'';position:fixed;inset:0;z-index:999;pointer-events:none;background:${branch} right 40px/140px no-repeat,${hang} right 0 top 110px/46px no-repeat}
html body::after{content:'';position:fixed;inset:0;z-index:2000;pointer-events:none;background:${near},${far};animation:xmas-snow 16s linear infinite}
html .layout-main-container{padding-bottom:110px}
${[
      [2, sleigh], [3, village], [4, party], [5, penguins], [6, sweets], [7, village], [8, sleigh],
    ].map(([n, img]) => banner(`html .p-accordion>*:nth-of-type(${n}) .p-accordion-tab .p-accordion-header:not(.p-disabled) .p-accordion-header-link`, img)).join('\n')}
${banner(`html.ui-new ${root}>div:last-child::before`, sleigh)}
${banner('html.ui-new app-ro-calculator div:has(>.item_label_costume)::before', penguins)}
${banner('html.ui-new app-ro-calculator div:has(>.item_label_costume)::after', party)}
${banner('html.ui-new app-ro-calculator div:has(>.item_label_shadow)::before', village)}
@media (max-width:640px){html::before{background-size:80px,100px}html::after{display:none}}
@keyframes xmas-snow{to{background-position:0 680px,0 440px}}
`;
  }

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

  // ธีมเทศกาล: ใช้เป็นค่าเริ่มต้นชั่วคราว 1 ธ.ค. - 5 ม.ค. (แก้วันที่ตรงนี้ได้)
  const PICKED = 'colorThemeSeasonPick';
  function season() {
    const d = new Date();
    if (d.getMonth() === 11) return `${d.getFullYear()}`;
    if (d.getMonth() === 0 && d.getDate() <= 5) return `${d.getFullYear() - 1}`;
    return '';
  }

  async function apply(id, persist = true) {
    if (!THEMES[id]) id = 'default';
    wanted = id;
    if (persist) try { localStorage.setItem(KEY, id); } catch (e) {}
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
    style.textContent = recolor(baseCss, THEMES[id]) + decorate(THEMES[id]) + (id === 'xmas' ? christmas() : '');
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
      b.onclick = () => {
        try { localStorage.setItem(PICKED, season()); } catch (e) {} // เลือกเองแล้ว ไม่บังคับธีมเทศกาล
        apply(id);
      };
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
  let picked = '';
  try { picked = localStorage.getItem(PICKED) || ''; } catch (e) {}
  // เฉพาะคนที่ใช้สีเริ่มต้นและยังไม่ได้เลือกเองในเทศกาลนี้ และไม่บันทึกทับค่าเดิม
  if (saved === 'default' && season() && picked !== season()) apply('xmas', false);
  else apply(saved);
})();
