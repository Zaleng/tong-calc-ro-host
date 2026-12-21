/* clear-consumables.js
 * ปุ่มยกเลิกยาทั้งหมดในหัวข้อ Consumables
 * ทำงานโดยกดรายการที่เลือกอยู่ซ้ำ เว็บจึงคำนวณใหม่เหมือนผู้ใช้กดเอง
 */
(() => {
  const SELECTED = '.consumable .p-listbox-item[aria-selected="true"]';

  function addButton() {
    const content = document.querySelector('.consumable .p-accordion-content');
    if (!content || content.querySelector('#clear-consumables')) return;
    const btn = document.createElement('button');
    btn.id = 'clear-consumables';
    btn.type = 'button';
    btn.className = 'p-button p-component p-button-outlined p-button-danger p-button-sm';
    btn.style.cssText = 'margin:8px;justify-content:center';
    btn.textContent = 'ยกเลิกยาทั้งหมด';
    btn.onclick = async () => {
      // กดทีละรายการ เพราะบางช่องใช้ค่าร่วมกัน ต้องรอให้หน้าอัปเดตก่อน
      for (const li of [...document.querySelectorAll(SELECTED)]) {
        li.click();
        await new Promise((done) => setTimeout(done, 30));
      }
    };
    content.prepend(btn);
  }

  new MutationObserver(addButton).observe(document.body, { childList: true, subtree: true });
  addButton();
})();
