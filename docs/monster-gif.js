/* monster-gif.js - ถ้ามี assets/demo/images/monsters/<id>.gif ให้ใช้แทนรูป png ของ divine-pride */
(() => {
  const RE = /static\.divine-pride\.net\/images\/mobs\/png\/(\d+)\.png/;
  const found = new Map(); // id -> Promise<มี gif หรือไม่>

  function probe(id, url) {
    if (!found.has(id)) {
      found.set(id, new Promise((done) => {
        const img = new Image();
        img.onload = () => done(true);
        img.onerror = () => done(false);
        img.src = url;
      }));
    }
    return found.get(id);
  }

  async function swap(img) {
    const src = img.getAttribute('src') || '';
    const m = src.match(RE);
    if (!m || img.closest('.p-dropdown-panel')) return;
    const url = `assets/demo/images/monsters/${m[1]}.gif`;
    // เช็คซ้ำว่ายังเป็นมอนสเตอร์ตัวเดิม
    if ((await probe(m[1], url)) && img.getAttribute('src') === src) img.setAttribute('src', url);
  }

  new MutationObserver((list) => {
    for (const r of list) {
      if (r.type === 'attributes') { if (r.target.tagName === 'IMG') swap(r.target); continue; }
      r.addedNodes.forEach((n) => {
        if (n.nodeType !== 1) return;
        if (n.tagName === 'IMG') swap(n);
        else n.querySelectorAll('img').forEach(swap);
      });
    }
  }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['src'] });
})();
