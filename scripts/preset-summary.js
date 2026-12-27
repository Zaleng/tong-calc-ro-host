// สรุปสถิติจาก preset ใน Firestore เป็นไฟล์ที่หน้า Preset Summary ใช้ (เขียนเฉพาะยอดรวม ไม่มีข้อมูลระบุตัวผู้ใช้)
const fs = require('fs');
const DIR = 'docs/assets/demo/data';
const SLOTS = ['weapon','leftWeapon','shield','headUpper','headMiddle','headLower','armor','garment','boot','accRight','accLeft',
  'shadowWeapon','shadowShield','shadowArmor','shadowBoot','shadowEarring','shadowPendant',
  'costumeEnchantUpper','costumeEnchantMiddle','costumeEnchantLower','costumeEnchantGarment'];
const CARDS = ['weapon','leftWeapon','shield','headUpper','headMiddle','armor','garment','boot','accRight','accLeft'];
const cap = s => s[0].toUpperCase() + s.slice(1);
const POSITIONS = [...SLOTS.map(cap), ...CARDS.map(s => cap(s) + 'Card')];

// อุปกรณ์ใน preset หนึ่งชุด: [ตำแหน่ง, ไอเทม, เอนแชนต์ หรือ null]
function entries(m) {
  const out = new Map();
  for (const s of SLOTS) {
    const id = Number(m[s]);
    if (!id) continue;
    const e = [1, 2, 3].map(i => Number(m[`${s}Enchant${i}`]) || 0).sort((a, b) => a - b);
    const hasEnchantSlot = !s.startsWith('shadow') && !s.startsWith('costume');
    out.set(`${cap(s)}|${id}`, [cap(s), id, hasEnchantSlot ? e.join('-') : null]);
  }
  for (const s of CARDS) {
    for (const k of [`${s}Card`, `${s}Card1`, `${s}Card2`, `${s}Card3`, `${s}Card4`]) {
      const id = Number(m[k]);
      if (id) out.set(`${cap(s)}Card|${id}`, [`${cap(s)}Card`, id, null]);
    }
  }
  return [...out.values()];
}

function aggregate(presets, jobIds) {
  const groups = {}; // job > skill > uid > [model]
  for (const { uid, model } of presets) {
    const job = Number(model?.class);
    const skill = String(model?.selectedAtkSkill || '').split('==')[0];
    if (!job || !skill) continue;
    (((groups[job] ??= {})[skill] ??= {})[uid] ??= []).push(model);
  }
  const total = {}, accounts = {}, counts = {}, jobTotal = { 0: new Set() };
  for (const j of new Set([...jobIds.filter(j => j !== '0'), ...Object.keys(groups)])) {
    total[j] = {}; accounts[j] = {}; counts[j] = {};
    const jobUsers = new Set();
    for (const [skill, users] of Object.entries(groups[j] || {})) {
      accounts[j][skill] = Object.keys(users).length;
      counts[j][skill] = 0;
      const stats = new Map();
      for (const [uid, models] of Object.entries(users)) {
        jobUsers.add(uid); jobTotal[0].add(uid);
        counts[j][skill] += models.length;
        const share = 1 / models.length; // 1 บัญชีมีน้ำหนักรวม 1 ไม่ว่าจะมีกี่ preset
        for (const m of models) for (const [pos, id, ench] of entries(m)) {
          const key = `${pos}|${id}`;
          if (!stats.has(key)) stats.set(key, { pos, ItemId: id, UsingRate: 0, TotalPreset: 0, users: new Set(), TotalEnchant: 0, Enchants: {} });
          const s = stats.get(key);
          s.UsingRate += share; s.TotalPreset++; s.users.add(uid);
          if (ench !== null) { s.TotalEnchant++; s.Enchants[ench] = (s.Enchants[ench] || 0) + share; }
        }
      }
      const slotMap = Object.fromEntries(POSITIONS.map(p => [p, []]));
      for (const { pos, users: u, ...s } of stats.values()) {
        slotMap[pos].push({ ...s, UsingRate: Math.round(s.UsingRate * 1e6) / 1e6, TotalAccount: u.size });
      }
      for (const p of POSITIONS) slotMap[p] = slotMap[p].sort((a, b) => b.UsingRate - a.UsingRate).slice(0, 10);
      total[j][skill] = slotMap;
    }
    jobTotal[j] = jobUsers;
  }
  return {
    'x.json': total,
    'x_summaryClassSkillMap.json': accounts,
    'x_presetSummaryMap.json': counts,
    'x_totalSelectedJobMap.json': Object.fromEntries(Object.entries(jobTotal).map(([k, v]) => [k, v.size])),
  };
}

async function main() {
  const admin = require('firebase-admin');
  admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
  const snap = await admin.firestore().collectionGroup('presets').get();
  const presets = [];
  snap.forEach(d => {
    try { presets.push({ uid: d.ref.parent.parent.id, model: JSON.parse(d.data().modelJson) }); } catch { /* ข้าม preset ที่เสีย */ }
  });
  const jobIds = Object.keys(JSON.parse(fs.readFileSync(`${DIR}/x_totalSelectedJobMap.json`)));
  const files = aggregate(presets, jobIds);
  if (!files['x_totalSelectedJobMap.json'][0]) throw new Error('ไม่พบ preset ที่ใช้ได้ จึงไม่เขียนทับไฟล์เดิม');
  for (const [name, data] of Object.entries(files)) fs.writeFileSync(`${DIR}/${name}`, JSON.stringify(data));
  const [y, mo, day] = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Bangkok' }).split('-');
  fs.writeFileSync(`${DIR}/x_summaryInfo.json`, JSON.stringify({ date: `${day}-${mo}-${Number(y) + 543}` }));
  console.log(`presets: ${presets.length}, accounts: ${files['x_totalSelectedJobMap.json'][0]}`);
}

module.exports = { aggregate };
if (require.main === module) main().catch(e => { console.error(e.message); process.exit(1); });
