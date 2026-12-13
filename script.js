/* =========================================================================
   RUMAH MAKAN BU SARI
   Storefront + sistem diskon penyelamatan makanan berbasis Fuzzy Sugeno
   ========================================================================= */

/* -------------------------------------------------------------------------
   1. DATA MENU
   ------------------------------------------------------------------------- */
const DEFAULT_MENUS = [
  // ---------- MAKANAN BERAT ----------
  { id: 1, name: 'Nasi Goreng Spesial Bu Sari', category: 'Makanan Berat', desc: 'Nasi goreng kampung, telur mata sapi, suwiran ayam, kerupuk.', price: 15000, stock: 3, rating: 4.9, isBundle: false, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80' },
  { id: 2, name: 'Ayam Penyet Sambal Ijo', category: 'Makanan Berat', desc: 'Ayam kampung digeprek, sambal ijo pedas, lalapan segar.', price: 18000, stock: 14, rating: 4.8, isBundle: false, image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80' },
  { id: 3, name: 'Paket Kenyang (Nasi + Telur Balado + Es Teh)', category: 'Makanan Berat', desc: 'Paket hemat favorit, porsi penuh, pas untuk makan siang.', price: 14000, stock: 11, rating: 4.7, isBundle: true, image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80' },
  { id: 4, name: 'Mie Ayam Bakso Komplit', category: 'Makanan Berat', desc: 'Mie ayam homemade, bakso sapi, pangsit goreng.', price: 15000, stock: 9, rating: 4.8, isBundle: false, image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80' },
  { id: 5, name: 'Nasi Ayam Teriyaki Bowl', category: 'Makanan Berat', desc: 'Ayam teriyaki manis gurih, nasi hangat, wijen.', price: 17000, stock: 4, rating: 4.6, isBundle: false, image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80' },
  { id: 6, name: 'Soto Ayam Lamongan + Nasi', category: 'Makanan Berat', desc: 'Kuah kuning gurih, koya, telur, dan nasi hangat.', price: 14000, stock: 12, rating: 4.9, isBundle: false, image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80' },

  // ---------- MAKANAN RINGAN ----------
  { id: 7, name: 'Risol Mayo Smoked Beef (Isi 3)', category: 'Makanan Ringan', desc: 'Risol garing dengan isian mayo dan smoked beef.', price: 10000, stock: 15, rating: 4.7, isBundle: false, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80' },
  { id: 8, name: 'Dimsum Ayam Mentai (4 Pcs)', category: 'Makanan Ringan', desc: 'Dimsum ayam kukus, saus mentai creamy.', price: 13000, stock: 3, rating: 4.8, isBundle: false, image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=600&q=80' },
  { id: 9, name: 'Kentang Goreng Bumbu Balado', category: 'Makanan Ringan', desc: 'Kentang potong tebal, bumbu balado kering.', price: 10000, stock: 10, rating: 4.5, isBundle: false, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80' },
  { id: 10, name: 'Tahu Crispy Cabai Garam', category: 'Makanan Ringan', desc: 'Tahu goreng crispy, taburan cabai garam.', price: 9000, stock: 13, rating: 4.6, isBundle: false, image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=600&q=80' },
  { id: 11, name: 'Cireng Bumbu Rujak', category: 'Makanan Ringan', desc: 'Cireng kenyal dengan saus rujak asam manis.', price: 8000, stock: 7, rating: 4.5, isBundle: false, image: 'https://images.unsplash.com/photo-1625938144755-652e08e359b7?auto=format&fit=crop&w=600&q=80' },
  { id: 12, name: 'Sosis Bakar Lada Hitam', category: 'Makanan Ringan', desc: 'Sosis sapi bakar, saus lada hitam pekat.', price: 11000, stock: 2, rating: 4.4, isBundle: false, image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80' },

  // ---------- KUE ----------
  { id: 13, name: 'Fudgy Brownies Cokelat', category: 'Kue', desc: 'Brownies fudgy, cokelat pekat, potongan tebal.', price: 12000, stock: 11, rating: 4.8, isBundle: false, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80' },
  { id: 14, name: 'Bolu Pandan Keju Lembut', category: 'Kue', desc: 'Bolu pandan wangi dengan topping keju.', price: 9000, stock: 14, rating: 4.6, isBundle: false, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80' },
  { id: 15, name: 'Donat Kentang Gula Halus (Isi 2)', category: 'Kue', desc: 'Donat kentang empuk, taburan gula halus.', price: 8000, stock: 16, rating: 4.7, isBundle: true, image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80' },
  { id: 16, name: 'Cheesecake Lumer Cup', category: 'Kue', desc: 'Cheesecake lembut dalam cup, saus stroberi.', price: 15000, stock: 4, rating: 4.9, isBundle: false, image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80' },
  { id: 17, name: 'Kue Sus Vla Vanilla (Isi 3)', category: 'Kue', desc: 'Kue sus renyah, vla vanilla dingin.', price: 10000, stock: 9, rating: 4.5, isBundle: false, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80' },
  { id: 18, name: 'Dadar Gulung Unti Kelapa (Isi 3)', category: 'Kue', desc: 'Kue tradisional, isian kelapa gula merah.', price: 7500, stock: 12, rating: 4.6, isBundle: false, image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=600&q=80' },

  // ---------- PASTRY ----------
  { id: 19, name: 'Butter Croissant Original', category: 'Pastry', desc: 'Croissant berlapis, mentega wangi, renyah.', price: 14000, stock: 13, rating: 4.8, isBundle: false, image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80' },
  { id: 20, name: 'Pain au Chocolat', category: 'Pastry', desc: 'Pastry Prancis dengan isian cokelat batang.', price: 16000, stock: 10, rating: 4.7, isBundle: false, image: 'https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&w=600&q=80' },
  { id: 21, name: 'Cinnamon Roll Glaze', category: 'Pastry', desc: 'Gulungan kayu manis, glaze gula manis.', price: 13000, stock: 3, rating: 4.6, isBundle: false, image: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=600&q=80' },
  { id: 22, name: 'Chicken Puff Pastry', category: 'Pastry', desc: 'Pastry berlapis isian ayam bumbu creamy.', price: 12000, stock: 15, rating: 4.7, isBundle: false, image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=600&q=80' },
  { id: 23, name: 'Danish Blueberry Custard', category: 'Pastry', desc: 'Danish pastry, vla custard, blueberry segar.', price: 15000, stock: 8, rating: 4.8, isBundle: false, image: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=600&q=80' },
  { id: 24, name: 'Portuguese Egg Tart (Isi 2)', category: 'Pastry', desc: 'Egg tart karamel, kulit flaky renyah.', price: 14000, stock: 11, rating: 4.9, isBundle: false, image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80' },

  // ---------- MINUMAN ----------
  { id: 25, name: 'Es Kopi Susu Gula Aren', category: 'Minuman', desc: 'Espresso, susu segar, gula aren cair.', price: 12000, stock: 14, rating: 4.9, isBundle: false, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80' },
  { id: 26, name: 'Matcha Latte Dingin', category: 'Minuman', desc: 'Matcha Jepang, susu dingin, sedikit manis.', price: 14000, stock: 9, rating: 4.7, isBundle: false, image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=600&q=80' },
  { id: 27, name: 'Es Teh Leci Segar', category: 'Minuman', desc: 'Teh seduh, leci, es batu, sirup ringan.', price: 8000, stock: 4, rating: 4.5, isBundle: false, image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80' },
  { id: 28, name: 'Jus Alpukat Cokelat', category: 'Minuman', desc: 'Alpukat mentega, susu cokelat, kental manis.', price: 13000, stock: 11, rating: 4.8, isBundle: false, image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=600&q=80' },
  { id: 29, name: 'Thai Tea Original Cup', category: 'Minuman', desc: 'Thai tea pekat, susu evaporasi, es serut.', price: 10000, stock: 15, rating: 4.6, isBundle: false, image: 'https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=600&q=80' },
  { id: 30, name: 'Lemonade Mint Squash', category: 'Minuman', desc: 'Lemon segar, daun mint, soda dingin.', price: 9000, stock: 10, rating: 4.5, isBundle: false, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80' }
];

const CATEGORIES = ['Semua', 'Makanan Berat', 'Makanan Ringan', 'Kue', 'Pastry', 'Minuman'];

/* Porsi yang sudah terjual hari ini (sebelum jam demo berjalan).
   Angka besar = menu laris, sehingga tidak perlu didiskon. */
const DEFAULT_SOLD = {
  1: 27, 2: 42, 3: 9, 4: 21, 5: 6, 6: 11,
  7: 6, 8: 17, 9: 8, 10: 7, 11: 5, 12: 12,
  13: 7, 14: 5, 15: 4, 16: 9, 17: 6, 18: 4,
  19: 6, 20: 7, 21: 8, 22: 5, 23: 6, 24: 9,
  25: 26, 26: 11, 27: 14, 28: 7, 29: 10, 30: 6
};

/* -------------------------------------------------------------------------
   2. STATE
   ------------------------------------------------------------------------- */
const STORE = {
  open: 8 * 60,          // 08:00
  close: 21 * 60,        // 21:00
  mode: 'demo',          // 'demo' | 'real'
  demoNow: 17 * 60,      // 17:00
  demand: 'sedang'
};

let menus = [];
let cart = [];
let activeCategory = 'Semua';
let chartInstance = null;
let lastMinuteStamp = null;

const weeklyStats = {
  labels: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu (hari ini)'],
  normalSales: [42, 45, 38, 44, 50, 35, 0],
  discountSaved: [10, 8, 14, 9, 11, 12, 0],
  foodWaste: [2, 1, 3, 2, 1, 2, 0]
};

let orders = [];
let orderSeq = 1;
const LS_KEY = 'foodsave.state.v1';

/* -------------------------------------------------------------------------
   3. FUZZY LOGIC — SUGENO
   ------------------------------------------------------------------------- */
const MAX_DISCOUNT = 40;

/* Salin data menu + set total porsi siap jual & penjualan awal hari ini.
   Total disiapkan (initialStock) tetap; stok tersisa = total - terjual. */
function buildMenus() {
  return DEFAULT_MENUS.map((m) => {
    const sold = DEFAULT_SOLD[m.id] ?? 0;
    return {
      ...m,
      soldToday: sold,
      initialStock: m.stock + sold,
      active: true
    };
  });
}

// Nilai crisp permintaan
const DEMAND_CRISP = { rendah: 0.2, sedang: 0.5, tinggi: 0.85 };
const DEMAND_LABEL = { rendah: 'Rendah', sedang: 'Sedang', tinggi: 'Tinggi' };

// Basis aturan: output konstan z (dalam %) per kombinasi [stok][waktu]
// Stok yang hampir habis tidak perlu didiskon karena pasti terjual.
const RULE_BASE = {
  banyak:  { lama: 0, sedang: 18, mepet: 40 },
  sedang:  { lama: 0, sedang: 10, mepet: 28 },
  sedikit: { lama: 0, sedang: 0,  mepet: 0  }
};

// Permintaan tinggi menahan diskon agar margin tidak habis
const DEMAND_MOD = { rendah: 1.0, sedang: 0.7, tinggi: 0.4 };

// Menu yang sudah laris tidak perlu didiskon sama sekali (faktor 0)
const SALES_MOD = { sepi: 1.0, sedang: 0.55, laris: 0 };

const SALES_LABEL = { sepi: 'Sepi', sedang: 'Sedang', laris: 'Laris' };

/* --- fungsi keanggotaan --- */
function trap(x, a, b, c, d) {
  if (x <= a || x >= d) return 0;
  if (x >= b && x <= c) return 1;
  if (x < b) return (x - a) / (b - a);
  return (d - x) / (d - c);
}

function tri(x, a, b, c) {
  return trap(x, a, b, b, c);
}

/* Sisa waktu (menit): Lama >= 150, Sedang puncak 80, Mepet <= 40 */
function fuzzifyTime(t) {
  return {
    lama: trap(t, 100, 150, 1000, 1000),
    sedang: tri(t, 40, 80, 130),
    mepet: trap(t, -120, 0, 40, 80)
  };
}

/* Sisa porsi di etalase: Sedikit <= 4, Sedang puncak 9, Banyak >= 14 */
function fuzzifyStock(units) {
  return {
    sedikit: trap(units, -5, 0, 4, 8),
    sedang: tri(units, 4, 9, 14),
    banyak: trap(units, 10, 14, 80, 80)
  };
}

function fuzzifyDemand(d) {
  return {
    rendah: trap(d, -0.5, 0, 0.2, 0.45),
    sedang: tri(d, 0.2, 0.5, 0.8),
    tinggi: trap(d, 0.55, 0.8, 1.5, 1.5)
  };
}

/* Porsi terjual hari ini dibanding total porsi yang disiapkan.
   0 = belum ada yang laku, 1 = semua habis terjual. */
function salesRatio(menu) {
  return menu.initialStock > 0 ? menu.soldToday / menu.initialStock : 0;
}

function fuzzifySales(ratio) {
  return {
    sepi: trap(ratio, -0.5, 0, 0.22, 0.45),
    sedang: tri(ratio, 0.22, 0.45, 0.68),
    laris: trap(ratio, 0.55, 0.72, 1.5, 1.5)
  };
}

/**
 * Hitung diskon untuk satu menu.
 * Anteseden: stok tersisa, sisa waktu, permintaan (global), penjualan menu.
 * @returns {{discount:number, mu:object, rules:array, finalPrice:number, saved:number}}
 */
function evaluateMenu(menu, timeLeft, demandKey) {
  const ratio = salesRatio(menu);
  const t = Math.max(0, timeLeft);

  const mu = {
    time: fuzzifyTime(t),
    stock: fuzzifyStock(menu.stock),
    demand: fuzzifyDemand(DEMAND_CRISP[demandKey] ?? 0.5),
    sales: fuzzifySales(ratio)
  };

  const rules = [];
  for (const s of ['banyak', 'sedang', 'sedikit']) {
    for (const w of ['lama', 'sedang', 'mepet']) {
      for (const sa of ['sepi', 'sedang', 'laris']) {
        // z = 0 tetap disertakan agar ikut menurunkan rata-rata (menu laris / stok sedikit)
        const zBase = RULE_BASE[s][w] * SALES_MOD[sa];
        for (const d of ['rendah', 'sedang', 'tinggi']) {
          const alpha = Math.min(mu.stock[s], mu.time[w], mu.demand[d], mu.sales[sa]);
          if (alpha <= 0.0001) continue;
          rules.push({ stock: s, time: w, demand: d, sales: sa, alpha, z: zBase * DEMAND_MOD[d] });
        }
      }
    }
  }

  const sumAlpha = rules.reduce((acc, r) => acc + r.alpha, 0);
  const sumAlphaZ = rules.reduce((acc, r) => acc + r.alpha * r.z, 0);

  let crisp = sumAlpha > 0 ? sumAlphaZ / sumAlpha : 0;
  if (crisp < 4) crisp = 0;                       // ambang batas noise
  crisp = Math.min(MAX_DISCOUNT, Math.round(crisp));

  const finalPrice = roundPrice(menu.price * (1 - crisp / 100));

  return {
    discount: crisp,
    mu,
    ratio,
    rules: rules.sort((a, b) => b.alpha - a.alpha),
    sumAlpha,
    sumAlphaZ,
    finalPrice,
    saved: menu.price - finalPrice
  };
}

/* -------------------------------------------------------------------------
   4. UTILITAS
   ------------------------------------------------------------------------- */
function roundPrice(n) {
  return Math.round(n / 500) * 500;
}

function rupiah(n) {
  return 'Rp ' + new Intl.NumberFormat('id-ID').format(Math.round(n));
}

/* Nama & deskripsi menu bisa diisi penjual, jadi selalu di-escape sebelum innerHTML. */
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

function placeholderUrl(name) {
  const text = String(name || 'Menu').replace(/['"\\]/g, '');
  return 'https://placehold.co/600x400/f5f5f4/78716c?text=' + encodeURIComponent(text);
}

function pad(n) {
  return String(n).padStart(2, '0');
}

function fmtClock(minutes) {
  const m = ((Math.round(minutes) % 1440) + 1440) % 1440;
  return pad(Math.floor(m / 60)) + ':' + pad(m % 60);
}

function fmtClockDot(minutes) {
  return fmtClock(minutes).replace(':', '.');
}

function nowMinutes() {
  if (STORE.mode === 'real') {
    const d = new Date();
    return d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60;
  }
  return STORE.demoNow;
}

function closeAbsolute() {
  return STORE.close > STORE.open ? STORE.close : STORE.close + 1440;
}

function nowAbsolute() {
  const n = nowMinutes();
  return n < STORE.open ? n + 1440 : n;
}

function minutesToClose() {
  return Math.max(0, closeAbsolute() - nowAbsolute());
}

/* Toko selalu dalam kondisi buka — jam demo dibatasi pada jam operasional. */
function getStatus() {
  return { code: 'open', label: 'Buka', color: 'text-leaf-600', dot: 'bg-emerald-400' };
}

function riskOf(discount) {
  if (discount >= 30) return { label: 'Kritis', cls: 'bg-rose-100 text-rose-700' };
  if (discount >= 20) return { label: 'Tinggi', cls: 'bg-orange-100 text-orange-700' };
  if (discount >= 10) return { label: 'Sedang', cls: 'bg-amber-100 text-amber-800' };
  if (discount > 0)   return { label: 'Rendah', cls: 'bg-yellow-50 text-yellow-700' };
  return { label: 'Aman', cls: 'bg-emerald-50 text-emerald-700' };
}

function toast(message, type = 'info') {
  const wrap = document.getElementById('toast-wrap');
  if (!wrap) return;
  const el = document.createElement('div');
  el.className = 'toast';
  const icon = type === 'success'
    ? '<span class="w-5 h-5 rounded-full bg-emerald-500 grid place-items-center text-[11px]">✓</span>'
    : type === 'warn'
      ? '<span class="w-5 h-5 rounded-full bg-amber-400 grid place-items-center text-[11px] text-brand-950">!</span>'
      : '<span class="w-5 h-5 rounded-full bg-white/20 grid place-items-center text-[11px]">i</span>';
  el.innerHTML = icon;
  const text = document.createElement('span');
  text.className = 'flex-1';
  text.textContent = message;
  el.appendChild(text);
  wrap.appendChild(el);
  setTimeout(() => {
    el.classList.add('out');
    setTimeout(() => el.remove(), 250);
  }, 2600);
}

/* -------------------------------------------------------------------------
   5. RENDER: STATUS & PANEL WAKTU
   ------------------------------------------------------------------------- */
function syncTimeUI(status, timeLeft) {
  const clock = fmtClock(nowMinutes());
  const closeTxt = fmtClock(STORE.close);

  document.getElementById('demo-clock').textContent = clock;
  document.getElementById('demo-close').textContent = closeTxt;
  document.getElementById('demo-left').textContent = Math.round(timeLeft) + ' menit';

  const slider = document.getElementById('demo-slider');
  if (STORE.mode === 'demo') slider.value = STORE.demoNow;

  document.getElementById('mode-demo').classList.toggle('active', STORE.mode === 'demo');
  document.getElementById('mode-real').classList.toggle('active', STORE.mode === 'real');

  document.getElementById('topbar-hours').textContent = fmtClockDot(STORE.open) + ' – ' + fmtClockDot(STORE.close);
  document.getElementById('hero-hours').textContent = fmtClockDot(STORE.open) + ' – ' + fmtClockDot(STORE.close);
  document.getElementById('footer-hours').textContent = fmtClockDot(STORE.open) + ' – ' + fmtClockDot(STORE.close) + ' WIB';

  const topbar = document.getElementById('topbar-status');
  topbar.className = 'flex items-center gap-1.5 font-bold text-emerald-300';
  topbar.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Buka';

  document.getElementById('hero-status').textContent = 'Buka';
  document.getElementById('hero-status-dot').className = 'w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse';
  document.getElementById('hero-countdown').textContent = Math.round(timeLeft) + ' menit';
}

/* -------------------------------------------------------------------------
   6. RENDER: KATEGORI & MENU
   ------------------------------------------------------------------------- */
function renderCategories() {
  const wrap = document.getElementById('category-filters');
  const active = activeMenus();
  wrap.innerHTML = CATEGORIES.map((cat) => {
    const count = cat === 'Semua' ? active.length : active.filter((m) => m.category === cat).length;
    const isActive = cat === activeCategory;
    return `<button onclick="setCategory('${cat}')" data-cat="${cat}"
      class="px-4 py-2 rounded-xl text-xs font-bold transition border ${
        isActive
          ? 'bg-brand-800 text-white border-brand-800 shadow-sm'
          : 'bg-white text-stone-600 border-stone-200 hover:border-brand-300 hover:text-brand-800'
      }">${cat} <span class="opacity-60">${count}</span></button>`;
  }).join('');
}

function setCategory(cat) {
  activeCategory = cat;
  renderCategories();
  updateSimulation();
}

function menuCard(item) {
  const f = item.fuzzy;
  const d = item.discount;
  const safeName = escapeHtml(item.name);
  const safeDesc = escapeHtml(item.desc);
  const safeImage = escapeHtml(item.image || placeholderUrl(item.name));
  const soldOut = item.stock <= 0;
  const disabled = soldOut;

  const badge = soldOut
    ? '<span class="bg-stone-900/85 text-white text-[10px] font-bold px-2 py-1 rounded-md">Habis</span>'
    : item.stock <= 4
      ? `<span class="bg-rose-600 text-white text-[10px] font-bold px-2 py-1 rounded-md shadow-sm">Sisa ${item.stock} porsi</span>`
      : `<span class="bg-stone-900/70 text-white text-[10px] font-semibold px-2 py-1 rounded-md">Stok ${item.stock}</span>`;

  const discountBadge = d > 0
    ? `<span class="badge-discount bg-amber-400 text-brand-950 text-[10px] font-extrabold px-2 py-1 rounded-md shadow-sm">-${d}%</span>`
    : (item.fuzzy.mu.sales.laris >= 0.5
        ? '<span class="bg-brand-700 text-white text-[10px] font-bold px-2 py-1 rounded-md shadow-sm">Laris</span>'
        : (item.isBundle ? '<span class="bg-teal-600 text-white text-[10px] font-bold px-2 py-1 rounded-md">Paket</span>' : ''));

  const priceHTML = d > 0
    ? `<div>
         <div class="flex items-center gap-1.5">
           <span class="text-[11px] text-stone-400 line-through">${rupiah(item.price)}</span>
           <span class="text-[10px] font-extrabold text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded">hemat ${rupiah(f.saved)}</span>
         </div>
         <p class="font-display text-lg text-brand-800 leading-tight">${rupiah(f.finalPrice)}</p>
       </div>`
    : `<div>
         <p class="text-[10px] text-stone-400">Harga normal</p>
         <p class="font-display text-lg text-stone-900 leading-tight">${rupiah(item.price)}</p>
       </div>`;

  const buttonLabel = soldOut ? 'Habis' : 'Tambah';
  const buttonCls = disabled
    ? 'bg-stone-100 text-stone-400 cursor-not-allowed'
    : 'bg-brand-600 hover:bg-brand-700 text-white shadow-sm';

  return `<article class="menu-card bg-white rounded-2xl border ${d > 0 ? 'border-amber-300 ring-1 ring-amber-100' : 'border-stone-200'} overflow-hidden flex flex-col">
    <div class="relative h-40 overflow-hidden bg-stone-100">
      <img src="${safeImage}" alt="${safeName}" loading="lazy"
           onerror="this.onerror=null;this.src='${escapeHtml(placeholderUrl(item.name))}'"
           class="w-full h-full object-cover" />
      <div class="absolute inset-x-0 top-0 p-2.5 flex items-start justify-between gap-2">
        <div class="flex gap-1.5">${badge}</div>
        <div>${discountBadge}</div>
      </div>
      ${soldOut ? '<div class="absolute inset-0 bg-white/60 backdrop-grayscale"></div>' : ''}
    </div>
    <div class="p-4 flex-1 flex flex-col">
      <div class="flex items-center justify-between gap-2">
        <span class="text-[10px] font-bold text-brand-700 bg-brand-50 px-2 py-0.5 rounded-md uppercase tracking-wide">${escapeHtml(item.category)}</span>
        <span class="text-[11px] font-bold text-amber-600">★ ${Number(item.rating || 0).toFixed(1)}</span>
      </div>
      <h3 class="font-bold text-sm text-stone-900 mt-2 leading-snug">${safeName}</h3>
      <p class="text-[11px] text-stone-500 mt-1 leading-relaxed line-clamp-2">${safeDesc}</p>
      <p class="text-[10px] text-stone-400 mt-1.5">Terjual <strong class="text-stone-600">${item.soldToday}</strong> porsi hari ini</p>
      <div class="mt-auto pt-3 flex items-end justify-between gap-2 border-t border-stone-100">
        ${priceHTML}
        <button onclick="addToCart(${item.id})" ${disabled ? 'disabled' : ''}
                class="px-3.5 py-2 rounded-xl text-xs font-bold transition shrink-0 ${buttonCls}">
          ${buttonLabel}
        </button>
      </div>
    </div>
  </article>`;
}

/* -------------------------------------------------------------------------
   7. RENDER: PANEL PENJUAL
   ------------------------------------------------------------------------- */
function renderAdminTable(evaluated, status) {
  const filter = document.getElementById('seller-cat-filter')?.value || 'Semua';
  const body = document.getElementById('seller-table-body');

  const rows = evaluated
    .filter((m) => filter === 'Semua' || m.category === filter)
    .map((m) => {
      const risk = riskOf(m.discount);
      const muStock = Math.max(m.fuzzy.mu.stock.banyak, m.fuzzy.mu.stock.sedang, m.fuzzy.mu.stock.sedikit);
      const muTime = Math.max(m.fuzzy.mu.time.lama, m.fuzzy.mu.time.sedang, m.fuzzy.mu.time.mepet);
      const muSales = Math.max(m.fuzzy.mu.sales.sepi, m.fuzzy.mu.sales.sedang, m.fuzzy.mu.sales.laris);
      const laris = m.fuzzy.mu.sales.laris >= 0.5;
      return `<tr onclick="openFuzzy(${m.id})" class="cursor-pointer transition ${m.discount > 0 ? 'bg-amber-50/50 hover:bg-amber-50' : 'hover:bg-stone-50'}">
        <td class="py-2.5 px-2.5">
          <p class="font-semibold text-stone-800 text-[13px] leading-tight">${escapeHtml(m.name)}</p>
          <p class="text-[10px] text-stone-400 mt-0.5">${escapeHtml(m.category)}</p>
        </td>
        <td class="py-2.5 px-2">
          <div class="flex items-center gap-1" onclick="event.stopPropagation()">
            <button onclick="changeSold(${m.id}, -5)" title="Kurangi 5" class="w-6 h-6 rounded-md bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold leading-none">−</button>
            <span class="w-7 text-center font-bold text-[13px] tabular-nums ${laris ? 'text-brand-700' : ''}">${m.soldToday}</span>
            <button onclick="changeSold(${m.id}, 5)" title="Tambah 5" class="w-6 h-6 rounded-md bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold leading-none">+</button>
          </div>
        </td>
        <td class="py-2.5 px-2">
          <div class="flex items-center gap-1" onclick="event.stopPropagation()">
            <button onclick="changeStock(${m.id}, -1)" class="w-6 h-6 rounded-md bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold leading-none">−</button>
            <span class="w-7 text-center font-bold text-[13px] tabular-nums">${m.stock}</span>
            <button onclick="changeStock(${m.id}, 1)" class="w-6 h-6 rounded-md bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold leading-none">+</button>
          </div>
        </td>
        <td class="py-2.5 px-2 text-[11px] font-mono text-stone-500">${muStock.toFixed(2)}</td>
        <td class="py-2.5 px-2 text-[11px] font-mono text-stone-500">${muTime.toFixed(2)}</td>
        <td class="py-2.5 px-2 text-[11px] font-mono ${laris ? 'text-brand-700 font-bold' : 'text-stone-500'}">${muSales.toFixed(2)}</td>
        <td class="py-2.5 px-2">
          ${m.discount > 0
            ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${risk.cls}">${m.discount}%</span>`
            : `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${laris ? 'bg-brand-100 text-brand-800' : risk.cls}">${laris ? 'Laris' : '0%'}</span>`}
        </td>
        <td class="py-2.5 px-2 whitespace-nowrap">
          ${m.discount > 0
            ? `<span class="text-[10px] text-stone-400 line-through">${rupiah(m.price)}</span>
               <span class="block font-bold text-leaf-600 text-[13px]">${rupiah(m.fuzzy.finalPrice)}</span>`
            : `<span class="text-[13px] font-semibold text-stone-500">${rupiah(m.price)}</span>`}
        </td>
      </tr>`;
    });

  body.innerHTML = rows.join('') || '<tr><td colspan="8" class="py-10 text-center text-sm text-stone-400">Tidak ada menu di kategori ini.</td></tr>';
}

function renderKPI(evaluated, status) {
  const active = activeMenus();
  const totalStock = active.reduce((a, m) => a + m.stock, 0);
  const totalInitial = active.reduce((a, m) => a + m.initialStock, 0);
  const discounted = evaluated.filter((m) => m.discount > 0);
  const avg = evaluated.length ? evaluated.reduce((a, m) => a + m.discount, 0) / evaluated.length : 0;
  const potential = evaluated.reduce((a, m) => a + m.fuzzy.saved * m.stock, 0);

  document.getElementById('kpi-stock').textContent = totalStock;
  document.getElementById('kpi-stock-max').textContent = totalInitial;
  document.getElementById('kpi-discount').textContent = discounted.length;
  document.getElementById('kpi-menu-total').textContent = active.length;
  document.getElementById('kpi-avg').textContent = avg.toFixed(1);
  document.getElementById('kpi-save').textContent = rupiah(potential);

  const mu = fuzzifyTime(Math.max(0, minutesToClose()));
  const muPairs = [
    ['lama', mu.lama], ['sedang', mu.sedang], ['mepet', mu.mepet]
  ];
  muPairs.forEach(([key, val]) => {
    document.getElementById('mu-' + key).style.width = (val * 100).toFixed(1) + '%';
    document.getElementById('mu-' + key + '-val').textContent = val.toFixed(2);
  });

  document.getElementById('admin-left').textContent = Math.round(minutesToClose()) + ' menit';
  document.getElementById('admin-demand').textContent = DEMAND_LABEL[STORE.demand];
  const adminStatus = document.getElementById('admin-status');
  adminStatus.textContent = status.label;
  adminStatus.className = 'font-bold ' + status.color;

  const closeInput = document.getElementById('close-time-input');
  if (closeInput && document.activeElement !== closeInput) closeInput.value = fmtClock(STORE.close);
}

/* -------------------------------------------------------------------------
   8. RENDER: HERO
   ------------------------------------------------------------------------- */
function renderHero(evaluated) {
  const active = evaluated.filter((m) => m.discount > 0);
  document.getElementById('hero-promo-count').textContent = active.length;
}

/* Menu nonaktif tetap tersimpan, tapi tidak ikut toko, KPI, filter, dan simulator. */
function activeMenus() {
  return menus.filter((m) => m.active !== false);
}

/* -------------------------------------------------------------------------
   9. MASTER RENDER
   ------------------------------------------------------------------------- */
function updateSimulation() {
  const status = getStatus();
  const timeLeft = minutesToClose();
  const demandKey = STORE.demand;

  const evaluated = activeMenus().map((m) => {
    const f = evaluateMenu(m, timeLeft, demandKey);
    return { ...m, fuzzy: f, discount: f.discount };
  });

  syncTimeUI(status, timeLeft);
  renderHero(evaluated);
  renderKPI(evaluated, status);
  renderAdminTable(evaluated, status);
  syncSaleSimulator(evaluated);
  renderOrders();
  renderMenuManager();

  // Grid toko: diskon terbesar naik ke atas
  const query = (document.getElementById('search-menu')?.value || '').toLowerCase().trim();
  const sorted = [...evaluated].sort((a, b) => {
    if (b.discount !== a.discount) return b.discount - a.discount;
    return a.id - b.id;
  });

  const visible = sorted.filter((m) => {
    const okCat = activeCategory === 'Semua' || m.category === activeCategory;
    const okSearch = !query || m.name.toLowerCase().includes(query) || m.category.toLowerCase().includes(query);
    return okCat && okSearch;
  });

  document.getElementById('menu-grid').innerHTML = visible.map((m) => menuCard(m)).join('');
  document.getElementById('menu-count').textContent = visible.length;
  document.getElementById('menu-empty').classList.toggle('hidden', visible.length > 0);

  renderCart();
  saveState();
}

/* -------------------------------------------------------------------------
   10. KERANJANG
   ------------------------------------------------------------------------- */
function cartLines() {
  const timeLeft = minutesToClose();
  return cart
    .map((line) => {
      const menu = menus.find((m) => m.id === line.id);
      if (!menu) return null;
      const f = evaluateMenu(menu, timeLeft, STORE.demand);
      const discount = f.discount;
      const finalPrice = roundPrice(menu.price * (1 - discount / 100));
      return { ...line, menu, discount, finalPrice, saved: menu.price - finalPrice };
    })
    .filter(Boolean);
}

function renderCart() {
  const lines = cartLines();
  const count = lines.reduce((a, l) => a + l.qty, 0);
  document.getElementById('cart-count').textContent = count;
  document.getElementById('hero-cart').textContent = count;

  const empty = document.getElementById('cart-empty');
  const items = document.getElementById('cart-items');

  if (lines.length === 0) {
    empty.classList.remove('hidden');
    items.classList.add('hidden');
    items.innerHTML = '';
  } else {
    empty.classList.add('hidden');
    items.classList.remove('hidden');
    items.innerHTML = lines.map((l) => `<div class="flex gap-3">
      <img src="${escapeHtml(l.menu.image || placeholderUrl(l.menu.name))}" alt="" class="w-16 h-16 rounded-xl object-cover bg-stone-100 shrink-0"
           onerror="this.onerror=null;this.src='https://placehold.co/120x120/f5f5f4/78716c?text=%20'" />
      <div class="flex-1 min-w-0">
        <div class="flex items-start justify-between gap-2">
          <p class="font-bold text-[13px] text-stone-900 leading-snug">${escapeHtml(l.menu.name)}</p>
          <button onclick="removeLine(${l.menu.id})" class="text-stone-400 hover:text-rose-600 shrink-0">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/></svg>
          </button>
        </div>
        <p class="text-[11px] text-stone-500 mt-0.5">
          ${l.discount > 0
            ? `<span class="line-through text-stone-400">${rupiah(l.menu.price)}</span>
               <span class="font-bold text-leaf-600">${rupiah(l.finalPrice)}</span>
               <span class="text-[10px] font-bold bg-amber-100 text-amber-800 px-1 rounded">−${l.discount}%</span>`
            : rupiah(l.finalPrice)}
        </p>
        <div class="flex items-center justify-between mt-2">
          <div class="flex items-center gap-1">
            <button onclick="changeQty(${l.menu.id}, -1)" class="w-6 h-6 rounded-md bg-stone-100 hover:bg-stone-200 font-bold leading-none">−</button>
            <span class="w-6 text-center text-xs font-bold">${l.qty}</span>
            <button onclick="changeQty(${l.menu.id}, 1)" class="w-6 h-6 rounded-md bg-stone-100 hover:bg-stone-200 font-bold leading-none">+</button>
          </div>
          <span class="text-[13px] font-bold text-stone-900">${rupiah(l.finalPrice * l.qty)}</span>
        </div>
      </div>
    </div>`).join('');
  }

  const subtotal = lines.reduce((a, l) => a + l.menu.price * l.qty, 0);
  const total = lines.reduce((a, l) => a + l.finalPrice * l.qty, 0);
  const saved = subtotal - total;

  document.getElementById('cart-subtotal').textContent = rupiah(subtotal);
  document.getElementById('cart-discount').textContent = '− ' + rupiah(saved);
  document.getElementById('cart-total').textContent = rupiah(total);

  const savingsEl = document.getElementById('cart-savings');
  if (saved > 0) {
    savingsEl.classList.remove('hidden');
    savingsEl.textContent = 'Kamu hemat ' + rupiah(saved) + ' dari ' + count + ' porsi.';
  } else {
    savingsEl.classList.add('hidden');
  }
}

function addToCart(id) {
  const menu = menus.find((m) => m.id === id);
  if (!menu || menu.active === false) {
    toast('Menu ini sedang tidak tersedia.', 'warn');
    return;
  }
  if (menu.stock <= 0) {
    toast('Stok menu ini sudah habis.', 'warn');
    return;
  }
  const line = cart.find((l) => l.id === id);
  if (line) line.qty += 1;
  else cart.push({ id, qty: 1 });
  menu.stock -= 1;
  menu.soldToday += 1;

  updateSimulation();
  const f = evaluateMenu(menu, Math.max(0, minutesToClose()), STORE.demand);
  toast(f.discount > 0
    ? menu.name + ' masuk keranjang · hemat ' + f.discount + '%'
    : menu.name + ' masuk keranjang.', 'success');
}

function changeQty(id, delta) {
  const line = cart.find((l) => l.id === id);
  const menu = menus.find((m) => m.id === id);
  if (!line || !menu) return;

  if (delta > 0) {
    if (menu.stock <= 0) { toast('Stok sudah habis.', 'warn'); return; }
    line.qty += 1;
    menu.stock -= 1;
    menu.soldToday += 1;
  } else {
    line.qty -= 1;
    menu.stock += 1;
    menu.soldToday = Math.max(0, menu.soldToday - 1);
    if (line.qty <= 0) cart = cart.filter((l) => l.id !== id);
  }
  updateSimulation();
}

function removeLine(id) {
  const line = cart.find((l) => l.id === id);
  const menu = menus.find((m) => m.id === id);
  if (line && menu) {
    menu.stock += line.qty;
    menu.soldToday = Math.max(0, menu.soldToday - line.qty);
  }
  cart = cart.filter((l) => l.id !== id);
  updateSimulation();
}

function changeStock(id, delta) {
  const menu = menus.find((m) => m.id === id);
  if (!menu) return;
  const next = Math.min(menu.initialStock, Math.max(0, menu.stock + delta));
  menu.stock = next;
  menu.soldToday = menu.initialStock - next;
  updateSimulation();
}

/* Ubah jumlah porsi yang terjual hari ini (variabel fuzzy "penjualan").
   Stok tersisa otomatis menyesuaikan karena total porsi siap jual tetap. */
function changeSold(id, delta) {
  const menu = menus.find((m) => m.id === id);
  if (!menu) return;
  const next = Math.min(menu.initialStock, Math.max(0, menu.soldToday + delta));
  menu.soldToday = next;
  menu.stock = menu.initialStock - next;
  updateSimulation();
}

/* -------------------------------------------------------------------------
   11. SIMULASI PENJUALAN (menu laris -> keluar dari daftar diskon)
   ------------------------------------------------------------------------- */
function saleMenuId() {
  const sel = document.getElementById('sale-menu-select');
  return Number(sel?.value) || activeMenus()[0]?.id || 0;
}

function onSaleMenuChange() {
  updateSimulation();
}

function onSaleSlider(value) {
  const menu = menus.find((m) => m.id === saleMenuId());
  if (!menu) return;
  const sold = Math.min(menu.initialStock, Math.max(0, Number(value)));
  menu.soldToday = sold;
  menu.stock = menu.initialStock - sold;
  updateSimulation();
}

/* Set cepat: sepi / sedang / laris berdasarkan total porsi yang disiapkan. */
function presetSale(level) {
  const menu = menus.find((m) => m.id === saleMenuId());
  if (!menu) return;
  const share = level === 'laris' ? 0.85 : level === 'sedang' ? 0.45 : 0.1;
  menu.soldToday = Math.round(menu.initialStock * share);
  menu.stock = menu.initialStock - menu.soldToday;
  updateSimulation();
}

function syncSaleSimulator(evaluated) {
  const sel = document.getElementById('sale-menu-select');
  if (!sel) return;

  const active = activeMenus();
  // Bangun ulang dropdown saat menu ditambah/diedit/dinonaktifkan.
  const signature = active.map((m) => m.id + ':' + m.name).join('|');
  if (sel.dataset.sig !== signature) {
    sel.innerHTML = active
      .map((m) => `<option value="${m.id}">${escapeHtml(m.name)}</option>`)
      .join('');
    sel.dataset.sig = signature;
  }

  if (active.length === 0) {
    sel.value = '';
    document.getElementById('sale-sold-val').textContent = '0 porsi';
    document.getElementById('sale-result').textContent = 'Tidak ada menu aktif. Aktifkan menu dari daftar kelola.';
    ['sepi', 'sedang', 'laris'].forEach((key) => {
      document.getElementById('sale-mu-' + key).textContent = '0.00';
    });
    return;
  }

  if (!active.some((m) => String(m.id) === sel.value)) sel.value = active[0].id;

  const menu = active.find((m) => m.id === Number(sel.value)) || active[0];
  const row = evaluated.find((m) => m.id === menu.id) || menu;
  const total = menu.initialStock;

  const slider = document.getElementById('sale-slider');
  if (slider && document.activeElement !== slider) {
    slider.max = total;
    slider.value = menu.soldToday;
  }

  document.getElementById('sale-sold-val').textContent = menu.soldToday + ' porsi';
  ['sepi', 'sedang', 'laris'].forEach((key) => {
    document.getElementById('sale-mu-' + key).textContent = (row.fuzzy?.mu.sales[key] ?? 0).toFixed(2);
  });

  const d = row.discount ?? 0;
  const ratioPct = total > 0 ? Math.round((menu.soldToday / total) * 100) : 0;
  document.getElementById('sale-result').innerHTML = d > 0
    ? `Terjual ${menu.soldToday} dari ${total} porsi (${ratioPct}%) → masih didiskon <strong class="text-leaf-600">${d}%</strong>`
    : `Terjual ${menu.soldToday} dari ${total} porsi (${ratioPct}%) → <strong class="text-brand-700">tidak didiskon</strong>`;
}

/* -------------------------------------------------------------------------
   11. CHECKOUT
   ------------------------------------------------------------------------- */
function checkout() {
  if (cart.length === 0) { toast('Keranjang masih kosong.', 'warn'); return; }

  const lines = cartLines();
  let normal = 0, saved = 0, subtotal = 0, total = 0;

  lines.forEach((l) => {
    if (l.discount > 0) saved += l.qty; else normal += l.qty;
    subtotal += l.menu.price * l.qty;
    total += l.finalPrice * l.qty;
  });

  const idx = weeklyStats.labels.length - 1;
  weeklyStats.normalSales[idx] += normal;
  weeklyStats.discountSaved[idx] += saved;

  recordOrder(lines, subtotal, total);

  document.getElementById('receipt-body').innerHTML = lines.map((l) => `<div class="flex justify-between gap-3">
      <span class="text-stone-600"><span class="font-bold text-stone-900">${l.qty}×</span> ${escapeHtml(l.menu.name)}</span>
      <span class="font-semibold text-stone-900 whitespace-nowrap">${rupiah(l.finalPrice * l.qty)}</span>
    </div>`).join('');
  document.getElementById('receipt-total').textContent = rupiah(total);
  document.getElementById('receipt-save').textContent = rupiah(subtotal - total);
  document.getElementById('receipt-note').textContent = saved > 0
    ? saved + ' porsi diselamatkan lewat diskon otomatis.'
    : 'Terima kasih sudah makan di tempat kami.';

  cart = [];
  closeCart();
  updateSimulation();
  updateAnalyticsBadges();
  if (chartInstance) renderChart();
  openReceipt();
}

/* -------------------------------------------------------------------------
   12. MODAL
   ------------------------------------------------------------------------- */
function openCart() {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-overlay');
  overlay.classList.remove('hidden');
  requestAnimationFrame(() => {
    overlay.classList.remove('opacity-0');
    drawer.classList.remove('translate-x-full');
  });
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-overlay');
  drawer.classList.add('translate-x-full');
  overlay.classList.add('opacity-0');
  setTimeout(() => {
    overlay.classList.add('hidden');
    if (document.getElementById('receipt-modal').classList.contains('hidden') &&
        document.getElementById('fuzzy-modal').classList.contains('hidden')) {
      document.body.style.overflow = '';
    }
  }, 300);
}

function openReceipt() {
  document.getElementById('receipt-modal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeReceipt() {
  document.getElementById('receipt-modal').classList.add('hidden');
  document.body.style.overflow = '';
}

function openFuzzy(id) {
  const menu = menus.find((m) => m.id === id);
  if (!menu) return;
  const timeLeft = minutesToClose();
  const f = evaluateMenu(menu, timeLeft, STORE.demand);
  const discount = f.discount;
  const finalPrice = roundPrice(menu.price * (1 - discount / 100));

  document.getElementById('fuzzy-title').textContent = menu.name;
  document.getElementById('fuzzy-sub').textContent =
    menu.stock + ' porsi tersisa · terjual ' + menu.soldToday + ' dari ' + menu.initialStock + ' porsi siap jual · ' +
    Math.round(timeLeft) + ' menit menuju tutup · permintaan ' + DEMAND_LABEL[STORE.demand].toLowerCase();

  const bar = (label, val, color) => `<div>
      <div class="flex justify-between text-[11px] font-semibold mb-1">
        <span class="text-stone-600">${label}</span><span class="text-stone-900 font-mono">${val.toFixed(2)}</span>
      </div>
      <div class="mu-track"><div class="mu-fill ${color}" style="width:${(val * 100).toFixed(1)}%"></div></div>
    </div>`;

  const topRules = f.rules.slice(0, 6).map((r) => `<tr class="border-b border-stone-100 last:border-0">
      <td class="py-1.5 px-2 text-[11px] text-stone-600">Stok ${r.stock} · waktu ${r.time} · jual ${r.sales} · minta ${r.demand}</td>
      <td class="py-1.5 px-2 text-[11px] font-mono text-stone-900 text-right">${r.alpha.toFixed(2)}</td>
      <td class="py-1.5 px-2 text-[11px] font-mono text-stone-900 text-right">${r.z.toFixed(1)}%</td>
      <td class="py-1.5 px-2 text-[11px] font-mono text-stone-900 text-right">${(r.alpha * r.z).toFixed(2)}</td>
    </tr>`).join('');

  document.getElementById('fuzzy-body').innerHTML = `
    <div class="grid sm:grid-cols-2 gap-5">
      <div class="space-y-3">
        <p class="text-[10px] font-extrabold uppercase tracking-[0.15em] text-brand-600">Fuzzifikasi waktu</p>
        ${bar('Lama', f.mu.time.lama, 'bg-stone-400')}
        ${bar('Sedang', f.mu.time.sedang, 'bg-amber-400')}
        ${bar('Mepet', f.mu.time.mepet, 'bg-rose-500')}
      </div>
      <div class="space-y-3">
        <p class="text-[10px] font-extrabold uppercase tracking-[0.15em] text-brand-600">Fuzzifikasi stok (${menu.stock} porsi tersisa)</p>
        ${bar('Sedikit', f.mu.stock.sedikit, 'bg-stone-400')}
        ${bar('Sedang', f.mu.stock.sedang, 'bg-amber-400')}
        ${bar('Banyak', f.mu.stock.banyak, 'bg-leaf-500')}
      </div>
    </div>

    <div>
      <p class="text-[10px] font-extrabold uppercase tracking-[0.15em] text-brand-600 mb-2">Fuzzifikasi permintaan</p>
      <div class="grid sm:grid-cols-3 gap-3">
        ${bar('Rendah', f.mu.demand.rendah, 'bg-stone-400')}
        ${bar('Sedang', f.mu.demand.sedang, 'bg-amber-400')}
        ${bar('Tinggi', f.mu.demand.tinggi, 'bg-rose-500')}
      </div>
    </div>

    <div>
      <p class="text-[10px] font-extrabold uppercase tracking-[0.15em] text-brand-600 mb-2">
        Fuzzifikasi penjualan (terjual ${menu.soldToday} dari ${menu.initialStock} porsi siap jual)
      </p>
      <div class="grid sm:grid-cols-3 gap-3">
        ${bar('Sepi', f.mu.sales.sepi, 'bg-stone-400')}
        ${bar('Sedang', f.mu.sales.sedang, 'bg-amber-400')}
        ${bar('Laris', f.mu.sales.laris, 'bg-leaf-500')}
      </div>
    </div>

    <div>
      <p class="text-[10px] font-extrabold uppercase tracking-[0.15em] text-brand-600 mb-2">Aturan aktif (α = min &middot; z = output)</p>
      <div class="overflow-hidden rounded-xl border border-stone-200">
        <table class="w-full text-left">
          <thead class="bg-stone-50 text-[10px] uppercase text-stone-500">
            <tr>
              <th class="py-2 px-2 font-bold">Aturan IF</th>
              <th class="py-2 px-2 font-bold text-right">α</th>
              <th class="py-2 px-2 font-bold text-right">z</th>
              <th class="py-2 px-2 font-bold text-right">α·z</th>
            </tr>
          </thead>
          <tbody>${topRules || '<tr><td colspan="4" class="py-4 text-center text-xs text-stone-400">Tidak ada aturan aktif.</td></tr>'}</tbody>
        </table>
      </div>
    </div>

    <div class="rounded-2xl bg-brand-950 text-white p-4 flex flex-wrap items-center justify-between gap-3">
      <div>
        <p class="text-[10px] uppercase tracking-widest text-brand-300 font-bold">Defuzzifikasi (weighted average)</p>
        <p class="text-[11px] font-mono text-brand-200 mt-1">Σ(α·z) / Σα = ${f.sumAlphaZ.toFixed(2)} / ${f.sumAlpha.toFixed(2)}</p>
      </div>
      <div class="text-right">
        <p class="font-display text-3xl text-amber-300 leading-none">${discount}%</p>
        <p class="text-[11px] text-brand-200 mt-1">${rupiah(menu.price)} → <strong class="text-white">${rupiah(finalPrice)}</strong></p>
      </div>
    </div>

    <p class="text-[11px] text-stone-500 leading-relaxed">
      Catatan: nilai di bawah 4% dibulatkan menjadi 0 agar tidak menimbulkan diskon yang tidak berarti.
      Diskon dibatasi maksimal ${MAX_DISCOUNT}%.
    </p>
  `;

  document.getElementById('fuzzy-modal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeFuzzy() {
  document.getElementById('fuzzy-modal').classList.add('hidden');
  document.body.style.overflow = '';
}

/* -------------------------------------------------------------------------
   13. NAVIGASI VIEW
   ------------------------------------------------------------------------- */
function showAdmin() {
  if (!isAdminLoggedIn()) {
    showLogin();
    return;
  }
  document.getElementById('view-login').classList.add('hidden');
  document.getElementById('view-store').classList.add('hidden');
  document.getElementById('view-admin').classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  updateSimulation();
  updateAnalyticsBadges();
  renderChart();
}

function showStore() {
  document.getElementById('view-login').classList.add('hidden');
  document.getElementById('view-admin').classList.add('hidden');
  document.getElementById('view-store').classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  updateSimulation();
}

/* Kembali ke halaman toko lalu gulir ke bagian tertentu.
   Dipakai oleh menu navbar supaya tetap berfungsi dari Panel Penjual. */
function gotoSection(id) {
  document.getElementById('view-login').classList.add('hidden');
  document.getElementById('view-admin').classList.add('hidden');
  document.getElementById('view-store').classList.remove('hidden');
  updateSimulation();

  const target = document.getElementById(id);
  if (!target) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  // Tunggu satu frame agar layout setelah view berganti sudah terhitung.
  requestAnimationFrame(() => {
    const headerH = document.querySelector('header')?.offsetHeight || 64;
    const barH = document.querySelector('.demo-bar')?.offsetHeight || 80;
    const y = target.getBoundingClientRect().top + window.scrollY - headerH - barH - 12;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  });
}

/* -------------------------------------------------------------------------
   14. KONTROL WAKTU DEMO
   ------------------------------------------------------------------------- */
/* Slider selalu dibatasi pada jam operasional, jadi toko selalu tampil buka. */
function syncSliderBounds() {
  const slider = document.getElementById('demo-slider');
  if (!slider) return;
  slider.min = STORE.open;
  slider.max = STORE.close;
  if (STORE.demoNow < STORE.open) STORE.demoNow = STORE.open;
  if (STORE.demoNow > STORE.close) STORE.demoNow = STORE.close;
  slider.value = STORE.demoNow;
}

function onDemoSlider(value) {
  STORE.mode = 'demo';
  STORE.demoNow = Math.min(STORE.close, Math.max(STORE.open, Number(value)));
  updateSimulation();
}

function setMode(mode) {
  if (mode === 'demo' && STORE.mode === 'real') {
    // mulai dari jam nyata saat ini agar transisi masuk akal
    const now = new Date();
    const current = now.getHours() * 60 + now.getMinutes();
    STORE.demoNow = Math.min(STORE.close, Math.max(STORE.open, current));
  }
  STORE.mode = mode;
  updateSimulation();
}

function jumpToCloseOffset(minutesBeforeClose) {
  STORE.mode = 'demo';
  const target = STORE.close - minutesBeforeClose;
  STORE.demoNow = Math.min(STORE.close, Math.max(STORE.open, target));
  updateSimulation();
}

function onDemandChange(value) {
  STORE.demand = value;
  updateSimulation();
}

function onCloseTimeChange(value) {
  const [h, m] = value.split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return;
  STORE.close = h * 60 + m;
  if (STORE.close <= STORE.open) STORE.close = STORE.open + 60;
  syncSliderBounds();
  updateSimulation();
  toast('Jam tutup diubah ke ' + fmtClockDot(STORE.close) + ' WIB.', 'info');
}

function resetDemo() {
  menus = buildMenus();
  orders = [];
  orderSeq = 1;
  cart = [];
  try { localStorage.removeItem(LS_KEY); } catch (err) { /* penyimpanan diblokir */ }
  STORE.close = 21 * 60;
  STORE.open = 8 * 60;
  STORE.demand = 'sedang';
  STORE.mode = 'demo';
  STORE.demoNow = 17 * 60;

  weeklyStats.normalSales[6] = 0;
  weeklyStats.discountSaved[6] = 0;
  weeklyStats.foodWaste[6] = 0;

  document.getElementById('demand-select').value = 'sedang';
  const closeInput = document.getElementById('close-time-input');
  if (closeInput) closeInput.value = '21:00';

  resetMenuForm();
  syncSliderBounds();
  renderCategories();
  updateSimulation();
  updateAnalyticsBadges();
  if (chartInstance) renderChart();
  toast('Data demo direset ke kondisi awal.', 'info');
}

/* -------------------------------------------------------------------------
   15. ANALITIK
   ------------------------------------------------------------------------- */
function updateAnalyticsBadges() {
  const sN = weeklyStats.normalSales.reduce((a, b) => a + b, 0);
  const sS = weeklyStats.discountSaved.reduce((a, b) => a + b, 0);
  const sW = weeklyStats.foodWaste.reduce((a, b) => a + b, 0);
  const total = sN + sS + sW || 1;

  document.getElementById('stat-normal').textContent =
    'Normal: ' + ((sN / total) * 100).toFixed(0) + '% (' + sN + ' porsi)';
  document.getElementById('stat-discount').textContent =
    'Terselamatkan: ' + ((sS / total) * 100).toFixed(0) + '% (' + sS + ' porsi)';
  document.getElementById('stat-waste').textContent =
    'Terbuang: ' + ((sW / total) * 100).toFixed(0) + '% (' + sW + ' porsi)';
}

function renderChart() {
  const canvas = document.getElementById('wasteChart');
  if (!canvas || typeof Chart === 'undefined') return;
  if (chartInstance) chartInstance.destroy();

  chartInstance = new Chart(canvas.getContext('2d'), {
    type: 'bar',
    data: {
      labels: weeklyStats.labels,
      datasets: [
        { label: 'Terjual harga normal', data: weeklyStats.normalSales, backgroundColor: '#15803d', borderRadius: 4, stack: 'a' },
        { label: 'Terselamatkan diskon', data: weeklyStats.discountSaved, backgroundColor: '#fbbf24', borderRadius: 4, stack: 'a' },
        { label: 'Terbuang (waste)', data: weeklyStats.foodWaste, backgroundColor: '#e11d48', borderRadius: 4, stack: 'a' }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { stacked: true, grid: { display: false }, ticks: { font: { size: 10 } } },
        y: { stacked: true, title: { display: true, text: 'Jumlah porsi', font: { size: 10 } }, ticks: { font: { size: 10 } } }
      },
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 11 }, usePointStyle: true } }
      }
    }
  });
}

/* -------------------------------------------------------------------------
   16. PENYIMPANAN (localStorage)
   ------------------------------------------------------------------------- */
function normalizeMenu(m) {
  const sold = Math.max(0, Number(m.soldToday) || 0);
  const initial = Math.max(0, Number(m.initialStock) || (Number(m.stock) || 0) + sold);
  const soldClamped = Math.min(sold, initial);
  return {
    ...m,
    price: Math.max(0, Number(m.price) || 0),
    rating: Number(m.rating) || 4.5,
    initialStock: initial,
    soldToday: soldClamped,
    stock: initial - soldClamped,
    active: m.active !== false
  };
}

function saveState() {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify({
      menus, orders, cart,
      store: STORE,
      weeklyStats,
      activeCategory
    }));
  } catch (err) {
    // Penyimpanan penuh/diblokir: aplikasi tetap jalan di memori.
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return false;
    const saved = JSON.parse(raw);
    if (!Array.isArray(saved.menus) || saved.menus.length === 0) return false;
    menus = saved.menus.map(normalizeMenu);
    orders = Array.isArray(saved.orders)
      ? saved.orders.filter((o) => o && Array.isArray(o.items))
      : [];
    orderSeq = orders.reduce((a, o) => Math.max(a, Number(o.id) || 0), 0) + 1;
    if (Array.isArray(saved.cart)) cart = saved.cart;
    if (saved.store) Object.assign(STORE, saved.store);
    if (saved.weeklyStats) Object.assign(weeklyStats, saved.weeklyStats);
    if (saved.activeCategory) activeCategory = saved.activeCategory;
    return true;
  } catch (err) {
    return false;
  }
}

/* -------------------------------------------------------------------------
   17. RIWAYAT PESANAN & REKAP OMZET
   ------------------------------------------------------------------------- */
function summarizeOrders(list) {
  return list.reduce((acc, o) => {
    acc.count += 1;
    acc.revenue += Number(o.total) || 0;
    acc.saved += Number(o.saved) || 0;
    acc.portions += (o.items || []).reduce((n, i) => n + (Number(i.qty) || 0), 0);
    return acc;
  }, { count: 0, revenue: 0, saved: 0, portions: 0 });
}

function recordOrder(lines, subtotal, total) {
  orders.unshift({
    id: orderSeq++,
    time: Math.round(nowMinutes()),
    items: lines.map((l) => ({
      id: l.menu.id,
      name: l.menu.name,
      qty: l.qty,
      unitPrice: l.finalPrice,
      normalPrice: l.menu.price,
      discount: l.discount
    })),
    total,
    saved: subtotal - total
  });
  // shortcut: simpan 100 pesanan terakhir saja; angkat batas ini saat data pindah ke backend.
  orders = orders.slice(0, 100);
}

function renderOrders() {
  const sum = summarizeOrders(orders);
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };
  setText('recap-count', sum.count);
  setText('recap-revenue', rupiah(sum.revenue));
  setText('recap-saved', rupiah(sum.saved));
  setText('recap-portions', sum.portions);

  const body = document.getElementById('order-history-body');
  if (!body) return;
  if (orders.length === 0) {
    body.innerHTML = '<tr><td colspan="4" class="py-8 text-center text-xs text-stone-400">Belum ada pesanan. Lakukan pemesanan dari halaman toko.</td></tr>';
    return;
  }

  body.innerHTML = orders.map((o) => {
    const items = o.items.map((i) => i.qty + '× ' + escapeHtml(i.name)).join(', ');
    return `<tr>
      <td class="py-2.5 px-3 whitespace-nowrap font-mono text-[11px] text-stone-500">${fmtClockDot(o.time)}</td>
      <td class="py-2.5 px-3 text-[12px] text-stone-700">${items}</td>
      <td class="py-2.5 px-3 text-right font-semibold text-stone-900 whitespace-nowrap">${rupiah(o.total)}</td>
      <td class="py-2.5 px-3 text-right whitespace-nowrap ${o.saved > 0 ? 'font-bold text-leaf-600' : 'text-stone-400'}">${o.saved > 0 ? rupiah(o.saved) : '—'}</td>
    </tr>`;
  }).join('');
}

/* -------------------------------------------------------------------------
   18. KELOLA MENU
   ------------------------------------------------------------------------- */
function nextMenuId() {
  return menus.reduce((a, m) => Math.max(a, Number(m.id) || 0), 0) + 1;
}

function setMenuTotal(menu, total) {
  menu.initialStock = Math.max(0, Math.round(total));
  menu.soldToday = Math.min(menu.soldToday, menu.initialStock);
  menu.stock = menu.initialStock - menu.soldToday;
}

function submitMenuForm(event) {
  event.preventDefault();
  const id = Number(document.getElementById('mm-id').value) || null;
  const name = document.getElementById('mm-name').value.trim();
  const category = document.getElementById('mm-category').value;
  const price = Math.max(0, Math.round(Number(document.getElementById('mm-price').value) || 0));
  const total = Math.max(0, Math.round(Number(document.getElementById('mm-total').value) || 0));
  const desc = document.getElementById('mm-desc').value.trim();
  const image = document.getElementById('mm-image').value.trim();

  if (!name || price <= 0) {
    toast('Nama dan harga menu wajib diisi.', 'warn');
    return;
  }

  if (id) {
    const menu = menus.find((m) => m.id === id);
    if (!menu) return;
    menu.name = name;
    menu.category = category;
    menu.price = price;
    if (desc) menu.desc = desc;
    if (image) menu.image = image;
    setMenuTotal(menu, total);
    toast('Menu diperbarui: ' + name, 'success');
  } else {
    menus.push({
      id: nextMenuId(),
      name,
      category,
      desc: desc || 'Menu baru dari dapur Bu Sari.',
      price,
      stock: total,
      soldToday: 0,
      initialStock: total,
      rating: 4.5,
      isBundle: false,
      active: true,
      image: image || placeholderUrl(name)
    });
    toast('Menu ditambahkan: ' + name, 'success');
  }

  resetMenuForm();
  renderCategories();
  updateSimulation();
}

function startEditMenu(id) {
  const menu = menus.find((m) => m.id === id);
  if (!menu) return;
  document.getElementById('mm-id').value = menu.id;
  document.getElementById('mm-name').value = menu.name;
  document.getElementById('mm-category').value = menu.category;
  document.getElementById('mm-price').value = menu.price;
  document.getElementById('mm-total').value = menu.initialStock;
  document.getElementById('mm-desc').value = menu.desc || '';
  document.getElementById('mm-image').value = /^https?:/i.test(menu.image || '') ? menu.image : '';
  document.getElementById('mm-submit').textContent = 'Simpan perubahan';
  document.getElementById('mm-cancel').classList.remove('hidden');
  document.getElementById('menu-form').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function resetMenuForm() {
  const form = document.getElementById('menu-form');
  if (!form) return;
  form.reset();
  document.getElementById('mm-id').value = '';
  document.getElementById('mm-submit').textContent = 'Tambah menu';
  document.getElementById('mm-cancel').classList.add('hidden');
}

function toggleMenuActive(id) {
  const menu = menus.find((m) => m.id === id);
  if (!menu) return;
  menu.active = menu.active === false;

  // Kalau menu dinonaktifkan, keluarkan dari keranjang dan kembalikan stoknya.
  if (!menu.active) {
    const line = cart.find((l) => l.id === id);
    if (line) {
      menu.stock += line.qty;
      menu.soldToday = Math.max(0, menu.soldToday - line.qty);
      cart = cart.filter((l) => l.id !== id);
    }
  }

  toast((menu.active ? 'Menu diaktifkan: ' : 'Menu dinonaktifkan: ') + menu.name, 'info');
  renderCategories();
  updateSimulation();
}

function renderMenuManager() {
  const body = document.getElementById('menu-manage-body');
  if (!body) return;

  body.innerHTML = menus.map((m) => {
    const active = m.active !== false;
    return `<tr class="${active ? '' : 'opacity-60'}">
      <td class="py-2.5 px-3">
        <p class="font-semibold text-stone-800 text-[13px] leading-tight">${escapeHtml(m.name)}</p>
        <p class="text-[10px] text-stone-400 mt-0.5">${escapeHtml(m.category)}</p>
      </td>
      <td class="py-2.5 px-3 text-[13px] text-stone-700 whitespace-nowrap">${rupiah(m.price)}</td>
      <td class="py-2.5 px-3 text-[13px] text-stone-700 whitespace-nowrap">${m.stock} / ${m.initialStock}</td>
      <td class="py-2.5 px-3">
        ${active
          ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700">Aktif</span>'
          : '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-stone-100 text-stone-500">Nonaktif</span>'}
      </td>
      <td class="py-2.5 px-3 text-right whitespace-nowrap">
        <button onclick="startEditMenu(${m.id})" class="text-[11px] font-bold text-brand-700 hover:text-brand-800 px-1.5">Edit</button>
        <button onclick="toggleMenuActive(${m.id})" class="text-[11px] font-bold ${active ? 'text-rose-600 hover:text-rose-700' : 'text-leaf-600 hover:text-leaf-700'} px-1.5">${active ? 'Nonaktifkan' : 'Aktifkan'}</button>
      </td>
    </tr>`;
  }).join('') || '<tr><td colspan="5" class="py-8 text-center text-xs text-stone-400">Belum ada menu.</td></tr>';
}

/* -------------------------------------------------------------------------
   19. LOGIN DEMO PANEL PENJUAL
   ------------------------------------------------------------------------- */
const ADMIN_PASSWORD = (typeof window !== 'undefined' && window.ADMIN_PASSWORD) || '';
// Demo: password berasal dari .env → config.js (lihat scripts/env-to-config.cjs).

const ADMIN_SESSION_KEY = 'foodsave.admin';
let adminSessionMemory = false;

function isAdminLoggedIn() {
  if (adminSessionMemory) return true;
  try {
    return sessionStorage.getItem(ADMIN_SESSION_KEY) === '1';
  } catch (err) {
    return false;
  }
}

function rememberAdminSession(on) {
  adminSessionMemory = on;
  try {
    if (on) sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
    else sessionStorage.removeItem(ADMIN_SESSION_KEY);
  } catch (err) {
    // Storage diblokir: sesi tetap jalan di memori selama tab ini hidup.
  }
}

function showLogin() {
  document.getElementById('view-store').classList.add('hidden');
  document.getElementById('view-admin').classList.add('hidden');
  document.getElementById('view-login').classList.remove('hidden');
  document.getElementById('login-error').classList.add('hidden');

  const input = document.getElementById('login-password');
  input.value = '';
  window.scrollTo({ top: 0, behavior: 'smooth' });
  requestAnimationFrame(() => input.focus());
}

function submitLogin(event) {
  event.preventDefault();
  const input = document.getElementById('login-password');
  const error = document.getElementById('login-error');

  if (!ADMIN_PASSWORD) {
    error.textContent = 'Password belum dikonfigurasi. Jalankan: node scripts/env-to-config.cjs';
    error.classList.remove('hidden');
    return;
  }

  if (input.value === ADMIN_PASSWORD) {
    rememberAdminSession(true);
    error.classList.add('hidden');
    input.value = '';
    toast('Masuk sebagai penjual.', 'success');
    showAdmin();
    return;
  }

  error.textContent = 'Password salah. Coba lagi.';
  error.classList.remove('hidden');
  input.value = '';
  input.focus();
}

function logoutAdmin() {
  rememberAdminSession(false);
  toast('Kamu sudah keluar dari panel penjual.', 'info');
  showStore();
}

/* -------------------------------------------------------------------------
   20. EKSPORT / IMPOR
   ------------------------------------------------------------------------- */
function exportData() {
  const data = {
    menus: menus.map((m) => ({
      id: m.id, name: m.name, category: m.category,
      price: m.price, stock: m.stock, soldToday: m.soldToday,
      initialStock: m.initialStock, rating: m.rating, active: m.active !== false,
      isBundle: m.isBundle, image: m.image, desc: m.desc
    })),
    orders,
    cart,
    store: { ...STORE },
    weeklyStats: { ...weeklyStats },
    activeCategory
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'foodsave-backup-' + new Date().toISOString().slice(0, 10) + '.json';
  a.click();
  URL.revokeObjectURL(url);
  toast('Data diekspor berhasil.', 'success');
}

function importData() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json';
  input.onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (f) => {
      try {
        const data = JSON.parse(f.target.result);
        if (!Array.isArray(data.menus) || !data.store) {
          toast('File backup tidak valid (menus/store hilang).', 'warn');
          return;
        }
        if (!confirm('Timpa data saat ini dengan isi file backup?')) return;

        menus = data.menus.map(normalizeMenu);
        orders = Array.isArray(data.orders)
          ? data.orders.filter((o) => o && Array.isArray(o.items))
          : [];
        orderSeq = orders.reduce((a, o) => Math.max(a, Number(o.id) || 0), 0) + 1;
        cart = Array.isArray(data.cart) ? data.cart : [];
        Object.assign(STORE, data.store);
        if (data.weeklyStats) Object.assign(weeklyStats, data.weeklyStats);
        activeCategory = data.activeCategory || 'Semua';

        renderCategories();
        updateSimulation();
        updateAnalyticsBadges();
        toast('Data berhasil diimpor.', 'success');
      } catch (err) {
        toast('Gagal membaca file: ' + err.message, 'warn');
      }
    };
    reader.readAsText(file);
  };
  input.click();
}

/* -------------------------------------------------------------------------
   21. INIT
   ------------------------------------------------------------------------- */
function init() {
  if (!loadState()) menus = buildMenus();
  renderCategories();
  syncSliderBounds();
  updateSimulation();
  updateAnalyticsBadges();

  document.getElementById('demand-select').value = STORE.demand;

  // Tinggi header bisa berubah (navigasi mobile), dipakai untuk offset bar demo.
  const setHeaderHeight = () => {
    const h = document.querySelector('header')?.offsetHeight || 64;
    document.documentElement.style.setProperty('--hdr-h', h + 'px');
  };
  setHeaderHeight();
  window.addEventListener('resize', setHeaderHeight);

  // Ticker: memperbarui jam setiap detik; render penuh hanya saat menit berubah
  setInterval(() => {
    const now = nowMinutes();
    document.getElementById('demo-clock').textContent = fmtClock(now);

    const stamp = Math.floor(now);
    if (stamp !== lastMinuteStamp) {
      lastMinuteStamp = stamp;
      updateSimulation();
    }
  }, 1000);

  // Tutup drawer / modal dengan tombol Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCart();
      closeFuzzy();
      closeReceipt();
    }
  });
}

document.addEventListener('DOMContentLoaded', init);
