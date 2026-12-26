/* monster-image.js
 * ตัดพื้นหลังสีขาวของรูปมอนสเตอร์ให้โปร่งใส
 * ลบเฉพาะสีขาวที่ติดขอบรูปเข้าไปด้านใน (สีขาวในตัวมอนไม่ถูกลบ)
 * ลำดับการหารูป:
 *   1) ไฟล์ของเราเอง assets/demo/images/monsters/<รหัสมอน>.png (วางรูปที่ตัดพื้นหลังแล้วไว้ที่นี่ได้)
 *   2) โหลดรูปจาก divine-pride แล้วลบพื้นขาว (ถ้าเซิร์ฟเวอร์อนุญาต)
 *   3) โหลดผ่าน images.weserv.nl (บริการ proxy รูปที่ส่ง CORS header) แล้วลบพื้นขาว
 *   4) ถ้าทำไม่ได้ทั้งหมด แสดงรูปเดิมตามปกติ
 */
(() => {
  const WHITE = 238; // ค่า R,G,B ตั้งแต่เท่านี้ขึ้นไปถือว่าเป็นสีขาว
  const SOFT = 205; // ขอบที่ใกล้ขาวจะโปร่งแสงบางส่วนเพื่อไม่ให้เป็นรอยหยัก
  const cache = new Map();

  function removeWhiteFrom(url) {
    return new Promise((resolve) => {
      const im = new Image();
      im.crossOrigin = 'anonymous';
      im.onerror = () => resolve(null);
      im.onload = () => {
        try {
          const w = im.naturalWidth;
          const h = im.naturalHeight;
          if (!w || !h) return resolve(null);
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(im, 0, 0);
          const img = ctx.getImageData(0, 0, w, h);
          const d = img.data;
          const isBg = (p) => d[p + 3] > 0 && d[p] >= WHITE && d[p + 1] >= WHITE && d[p + 2] >= WHITE;
          const seen = new Uint8Array(w * h);
          const stack = [];
          const push = (x, y) => {
            if (x < 0 || y < 0 || x >= w || y >= h) return;
            const i = y * w + x;
            if (seen[i] || !isBg(i * 4)) return;
            seen[i] = 1;
            stack.push(i);
          };
          for (let x = 0; x < w; x++) { push(x, 0); push(x, h - 1); }
          for (let y = 0; y < h; y++) { push(0, y); push(w - 1, y); }
          if (!stack.length) return resolve(null); // รูปนี้ไม่มีพื้นขาว
          while (stack.length) {
            const i = stack.pop();
            const x = i % w;
            const y = (i - x) / w;
            d[i * 4 + 3] = 0;
            push(x + 1, y); push(x - 1, y); push(x, y + 1); push(x, y - 1);
          }
          // ทำขอบให้เนียน: พิกเซลที่ติดพื้นที่ถูกลบและเกือบขาวให้โปร่งแสงบางส่วน
          for (let y = 0; y < h; y++) {
            for (let x = 0; x < w; x++) {
              const i = y * w + x;
              if (seen[i]) continue;
              const near = (x > 0 && seen[i - 1]) || (x < w - 1 && seen[i + 1]) || (y > 0 && seen[i - w]) || (y < h - 1 && seen[i + w]);
              if (!near) continue;
              const p = i * 4;
              const m = Math.min(d[p], d[p + 1], d[p + 2]);
              if (m > SOFT) d[p + 3] = Math.round((d[p + 3] * (WHITE - m)) / (WHITE - SOFT));
            }
          }
          ctx.putImageData(img, 0, 0);
          resolve(canvas.toDataURL('image/png'));
        } catch (e) {
          resolve(null); // อ่านพิกเซลไม่ได้ (CORS) ใช้รูปเดิม
        }
      };
      im.src = url;
    });
  }

  function exists(url) {
    return new Promise((resolve) => {
      const im = new Image();
      im.onload = () => resolve(true);
      im.onerror = () => resolve(false);
      im.src = url;
    });
  }

  function resolveImage(src) {
    if (cache.has(src)) return cache.get(src);
    const job = (async () => {
      const id = (src.match(/\/mobs\/png\/(\d+)\.png/) || [])[1];
      if (!id) return null;
      const gif = `assets/demo/images/monsters/${id}.gif`; // มี gif ให้ใช้ก่อน
      if (await exists(gif)) return gif;
      const local = `assets/demo/images/monsters/${id}.png`;
      if (await exists(local)) return local;
      const direct = await removeWhiteFrom(src);
      if (direct) return direct;
      return removeWhiteFrom(`https://images.weserv.nl/?output=png&url=${encodeURIComponent(src.replace(/^https?:\/\//, ''))}`);
    })();
    cache.set(src, job);
    return job;
  }

  async function handle(img) {
    const src = img.getAttribute('src') || '';
    if (!src.includes('/images/mobs/') || img.dataset.noWhite === src) return;
    img.dataset.noWhite = src;
    const out = await resolveImage(src);
    if (out && img.getAttribute('src') === src) {
      img.dataset.noWhite = out;
      img.src = out;
    }
  }

  function scan(root) {
    (root.querySelectorAll ? root.querySelectorAll('img.img_monster') : []).forEach(handle);
    if (root.matches && root.matches('img.img_monster')) handle(root);
  }

  new MutationObserver((list) => {
    for (const m of list) {
      if (m.type === 'attributes') handle(m.target);
      else m.addedNodes.forEach((n) => n.nodeType === 1 && scan(n));
    }
  }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
  scan(document.body);
})();
