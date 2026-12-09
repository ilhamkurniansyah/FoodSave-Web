// ==========================================
// DATA 30 MENU KANTIN (5 KATEGORI x 6 ITEM)
// ==========================================
let menus = [
    // --- 1. MAKANAN BERAT (6 Item) ---
    {
        id: 1,
        name: "Nasi Goreng Spesial Kantin",
        category: "Makanan Berat",
        price: 15000,
        stock: 3,
        isBundle: false,
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 2,
        name: "Ayam Penyet Sambal Ijo",
        category: "Makanan Berat",
        price: 18000,
        stock: 14,
        isBundle: false,
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 3,
        name: "Paket Kenyang (Nasi + Telur Balado + Es Teh)",
        category: "Makanan Berat",
        price: 14000,
        stock: 11,
        isBundle: true,
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 4,
        name: "Mie Ayam Bakso Komplit",
        category: "Makanan Berat",
        price: 15000,
        stock: 9,
        isBundle: false,
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 5,
        name: "Nasi Ayam Teriyaki Bowl",
        category: "Makanan Berat",
        price: 17000,
        stock: 4,
        isBundle: false,
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 6,
        name: "Soto Ayam Lamongan + Nasi",
        category: "Makanan Berat",
        price: 14000,
        stock: 12,
        isBundle: false,
        image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=500&q=80"
    },

    // --- 2. MAKANAN RINGAN (6 Item) ---
    {
        id: 7,
        name: "Risol Mayo Smoked Beef (Isi 3)",
        category: "Makanan Ringan",
        price: 10000,
        stock: 15,
        isBundle: false,
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 8,
        name: "Dimsum Ayam Mentai (4 Pcs)",
        category: "Makanan Ringan",
        price: 13000,
        stock: 3,
        isBundle: false,
        image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 9,
        name: "Kentang Goreng Bumbu Balado",
        category: "Makanan Ringan",
        price: 10000,
        stock: 10,
        isBundle: false,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 10,
        name: "Tahu Crispy Cabai Garam",
        category: "Makanan Ringan",
        price: 9000,
        stock: 13,
        isBundle: false,
        image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 11,
        name: "Cireng Bumbu Rujak",
        category: "Makanan Ringan",
        price: 8000,
        stock: 7,
        isBundle: false,
        image: "https://images.unsplash.com/photo-1625938144755-652e08e359b7?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 12,
        name: "Sosis Bakar Lada Hitam",
        category: "Makanan Ringan",
        price: 11000,
        stock: 2,
        isBundle: false,
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=500&q=80"
    },

    // --- 3. KUE (6 Item) ---
    {
        id: 13,
        name: "Fudgy Brownies Cokelat",
        category: "Kue",
        price: 12000,
        stock: 11,
        isBundle: false,
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 14,
        name: "Bolu Pandan Keju Lembut",
        category: "Kue",
        price: 9000,
        stock: 14,
        isBundle: false,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 15,
        name: "Donat Kentang Gula Halus (Isi 2)",
        category: "Kue",
        price: 8000,
        stock: 16,
        isBundle: true,
        image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 16,
        name: "Cheesecake Lumer Cup",
        category: "Kue",
        price: 15000,
        stock: 4,
        isBundle: false,
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 17,
        name: "Kue Sus Vla Vanilla (Isi 3)",
        category: "Kue",
        price: 10000,
        stock: 9,
        isBundle: false,
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 18,
        name: "Dadar Gulung Unti Kelapa (Isi 3)",
        category: "Kue",
        price: 7500,
        stock: 12,
        isBundle: false,
        image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=500&q=80"
    },

    // --- 4. PASTRY (6 Item) ---
    {
        id: 19,
        name: "Butter Croissant Original",
        category: "Pastry",
        price: 14000,
        stock: 13,
        isBundle: false,
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 20,
        name: "Pain au Chocolat",
        category: "Pastry",
        price: 16000,
        stock: 10,
        isBundle: false,
        image: "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 21,
        name: "Cinnamon Roll Glaze",
        category: "Pastry",
        price: 13000,
        stock: 3,
        isBundle: false,
        image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 22,
        name: "Chicken Puff Pastry",
        category: "Pastry",
        price: 12000,
        stock: 15,
        isBundle: false,
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 23,
        name: "Danish Blueberry Custard",
        category: "Pastry",
        price: 15000,
        stock: 8,
        isBundle: false,
        image: "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 24,
        name: "Portuguese Egg Tart (Isi 2)",
        category: "Pastry",
        price: 14000,
        stock: 11,
        isBundle: false,
        image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=500&q=80"
    },

    // --- 5. MINUMAN (6 Item) ---
    {
        id: 25,
        name: "Es Kopi Susu Gula Aren",
        category: "Minuman",
        price: 12000,
        stock: 14,
        isBundle: false,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 26,
        name: "Matcha Latte Dingin",
        category: "Minuman",
        price: 14000,
        stock: 9,
        isBundle: false,
        image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 27,
        name: "Es Teh Leci Segar",
        category: "Minuman",
        price: 8000,
        stock: 4,
        isBundle: false,
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 28,
        name: "Jus Alpukat Cokelat",
        category: "Minuman",
        price: 13000,
        stock: 11,
        isBundle: false,
        image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 29,
        name: "Thai Tea Original Cup",
        category: "Minuman",
        price: 10000,
        stock: 15,
        isBundle: false,
        image: "https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 30,
        name: "Lemonade Mint Squash",
        category: "Minuman",
        price: 9000,
        stock: 10,
        isBundle: false,
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=500&q=80"
    }
];

// Data Analitik Mingguan (Senin - Sabtu)
let weeklyStats = {
    labels: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu (Hari Ini)'],
    normalSales: [42, 45, 38, 44, 50, 35],
    discountSaved: [10, 8, 14, 9, 11, 12],
    foodWaste: [2, 1, 3, 2, 1, 2]
};

let activeCategory = "Semua";
let cartItems = [];
let wasteChartInstance = null;

// ==========================================
// 1. FUNGSI FUZZY LOGIC (METODE SUGENO)
// ==========================================
function calculateFuzzyDiscount(stock, timeLeft, demand) {
    // Aturan Utama: Diskon HANYA aktif untuk menu dengan stok masih banyak (>= 8 porsi)
    // Jika stok < 8 porsi, peluang habis normal masih aman -> diskon 0%
    if (stock < 8) {
        return {
            discount: 0,
            muStock: "0.00",
            muTime: "0.00",
            risk: stock <= 4 ? "Aman (Stok Menipis)" : "Aman (Stok Terkendali)",
            badgeColor: "bg-slate-100 text-slate-700"
        };
    }

    // A. FUZZIFIKASI (Derajat Keanggotaan 0.0 - 1.0)
    // 1. Stok Masih Banyak: mulai naik dari 8 porsi, mencapai penuh (1.0) di >= 14 porsi
    const muStockExcess = Math.min(1, Math.max(0, (stock - 7) / (14 - 7)));

    // 2. Waktu Mendekati Tutup: penuh (1.0) jika <= 30 menit, turun hingga 0 di 110 menit
    const muTimeUrgent = Math.min(1, Math.max(0, (110 - timeLeft) / (110 - 30)));
    // 3. Waktu Sedang: puncak di 70 menit
    const muTimeMedium = timeLeft <= 70
        ? Math.max(0, (timeLeft - 20) / 50)
        : Math.max(0, (130 - timeLeft) / 60);

    // 4. Derajat Permintaan
    const muDemandLow = demand === "rendah" ? 1.0 : (demand === "sedang" ? 0.3 : 0.0);
    const muDemandMed = demand === "sedang" ? 1.0 : (demand === "rendah" ? 0.4 : 0.1);
    const muDemandHigh = demand === "tinggi" ? 1.0 : 0.0;

    // B. INFERENSI RULE-BASED (Operator MIN)
    // Rule 1: Stok Banyak AND Waktu Mepet AND Permintaan Rendah -> Diskon Maksimal (35%)
    const alpha1 = Math.min(muStockExcess, muTimeUrgent, muDemandLow);
    const z1 = 35;

    // Rule 2: Stok Banyak AND Waktu Mepet AND Permintaan Sedang -> Diskon Menengah (25%)
    const alpha2 = Math.min(muStockExcess, muTimeUrgent, muDemandMed);
    const z2 = 25;

    // Rule 3: Stok Banyak AND Waktu Sedang AND Permintaan Sedang/Rendah -> Diskon Ringan (15%)
    const alpha3 = Math.min(muStockExcess, muTimeMedium, Math.max(muDemandMed, muDemandLow));
    const z3 = 15;

    // Rule 4: Permintaan Tinggi OR Waktu Masih Lama -> Harga Normal (0%)
    const alpha4 = Math.max(muDemandHigh, 1 - Math.max(muTimeUrgent, muTimeMedium));
    const z4 = 0;

    // C. DEFUZZIFIKASI (Weighted Average Sugeno)
    const totalAlpha = alpha1 + alpha2 + alpha3 + alpha4;
    let crispDiscount = totalAlpha === 0 
        ? 0 
        : Math.round((alpha1 * z1 + alpha2 * z2 + alpha3 * z3 + alpha4 * z4) / totalAlpha);

    if (crispDiscount < 5) crispDiscount = 0;

    let risk = "Aman";
    let badgeColor = "bg-emerald-100 text-emerald-800";

    if (crispDiscount >= 25) {
        risk = "Sangat Tinggi (Stok Berlebih)";
        badgeColor = "bg-rose-100 text-rose-700";
    } else if (crispDiscount >= 15) {
        risk = "Tinggi (Stok Berlebih)";
        badgeColor = "bg-amber-100 text-amber-800";
    } else if (crispDiscount >= 5) {
        risk = "Sedang (Stok Banyak)";
        badgeColor = "bg-yellow-100 text-yellow-800";
    } else {
        risk = "Pantau (Stok Banyak)";
        badgeColor = "bg-blue-50 text-blue-700";
    }

    return {
        discount: crispDiscount,
        muStock: muStockExcess.toFixed(2),
        muTime: muTimeUrgent.toFixed(2),
        risk,
        badgeColor
    };
}

// ==========================================
// 2. FILTER KATEGORI & RENDER TAMPILAN
// ==========================================
function setCategory(category) {
    activeCategory = category;
    document.querySelectorAll(".cat-btn").forEach(btn => {
        if (btn.getAttribute("data-cat") === category) {
            btn.className = "cat-btn px-3.5 py-1.5 rounded-xl text-xs font-bold bg-emerald-800 text-white transition";
        } else {
            btn.className = "cat-btn px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition";
        }
    });
    updateSimulation();
}

function updateSimulation() {
    const timeLeft = parseInt(document.getElementById("input-time").value);
    const demand = document.getElementById("input-demand").value;
    const searchQuery = (document.getElementById("search-menu")?.value || "").toLowerCase();
    const sellerCatFilter = document.getElementById("seller-cat-filter")?.value || "Semua";

    document.getElementById("val-time").innerText = timeLeft + " menit";
    document.getElementById("display-time").innerText = timeLeft + " Menit";
    document.getElementById("display-demand").innerText = demand.charAt(0).toUpperCase() + demand.slice(1);

    const menuGrid = document.getElementById("menu-grid");
    const sellerTable = document.getElementById("seller-table-body");
    
    menuGrid.innerHTML = "";
    sellerTable.innerHTML = "";

    let hasActiveDiscount = false;

    menus.forEach((item) => {
        const fuzzy = calculateFuzzyDiscount(item.stock, timeLeft, demand);
        if (fuzzy.discount > 0) hasActiveDiscount = true;

        const finalPrice = item.price - (item.price * fuzzy.discount / 100);

        // Filter tampilan mahasiswa berdasarkan kategori & kata kunci
        const matchCategoryMhs = activeCategory === "Semua" || item.category === activeCategory;
        const matchSearchMhs = item.name.toLowerCase().includes(searchQuery);

        if (matchCategoryMhs && matchSearchMhs) {
            const stockBadge = item.stock <= 4 
            ? `<span class="bg-rose-600 text-white text-xs font-bold px-2.5 py-1 rounded-md shadow-sm">Tersisa ${item.stock} porsi!</span>`
            : (fuzzy.discount > 0 
                ? `<span class="bg-emerald-900/90 text-amber-300 text-xs font-bold px-2.5 py-1 rounded-md shadow-sm">Stok Melimpah: ${item.stock} porsi</span>`
                : `<span class="bg-slate-900/80 text-white text-xs font-medium px-2.5 py-1 rounded-md">Stok: ${item.stock} porsi</span>`);

            const discountBadge = fuzzy.discount > 0
                ? `<span class="bg-amber-400 text-emerald-950 text-xs font-extrabold px-2.5 py-1 rounded-md shadow-sm">Hemat ${fuzzy.discount}%</span>`
                : (item.isBundle ? `<span class="bg-teal-600 text-white text-xs font-bold px-2.5 py-1 rounded-md">Paket Bundling</span>` : ``);

            const priceHTML = fuzzy.discount > 0
                ? `<div>
                     <span class="text-xs text-slate-400 line-through">${formatRupiah(item.price)}</span>
                     <p class="text-base font-bold text-emerald-700">${formatRupiah(finalPrice)}</p>
                   </div>`
                : `<p class="text-base font-bold text-slate-900">${formatRupiah(item.price)}</p>`;

            menuGrid.innerHTML += `
                <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between">
                    <div>
                        <div class="relative h-40 bg-slate-200">
                            <img src="${item.image}" alt="${item.name}" onerror="this.src='https://placehold.co/500x350/065f46/ffffff?text=FoodSave+Menu'" class="w-full h-full object-cover">
                            <div class="absolute top-2.5 left-2.5 flex gap-1.5">${stockBadge}</div>
                            <div class="absolute top-2.5 right-2.5">${discountBadge}</div>
                        </div>
                        <div class="p-3.5">
                            <span class="inline-block text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">${item.category}</span>
                            <h3 class="font-bold text-sm text-slate-900 mt-1 line-clamp-1">${item.name}</h3>
                        </div>
                    </div>
                    <div class="px-3.5 pb-3.5 pt-2 border-t border-slate-100 flex justify-between items-center">
                        ${priceHTML}
                        <button onclick="addToCart(${item.id})" ${item.stock === 0 ? 'disabled' : ''} 
                            class="px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${item.stock === 0 ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-emerald-800 hover:bg-emerald-700 text-white'}">
                            ${item.stock === 0 ? 'Habis' : '+ Beli'}
                        </button>
                    </div>
                </div>
            `;
        }

        // Filter tabel penjual berdasarkan kategori
        if (sellerCatFilter === "Semua" || item.category === sellerCatFilter) {
            sellerTable.innerHTML += `
                <tr>
                    <td class="py-3 px-2 font-semibold text-slate-800">${item.name}</td>
                    <td class="py-3 px-2 text-xs text-slate-500">${item.category}</td>
                    <td class="py-3 px-2 text-slate-600">${formatRupiah(item.price)}</td>
                    <td class="py-3 px-2">
                        <div class="flex items-center gap-1.5">
                            <button onclick="changeStock(${item.id}, -1)" class="w-6 h-6 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold">-</button>
                            <span class="w-7 text-center font-bold">${item.stock}</span>
                            <button onclick="changeStock(${item.id}, 1)" class="w-6 h-6 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold">+</button>
                        </div>
                    </td>
                    <td class="py-3 px-2 text-xs text-slate-500 font-mono">
                        &mu;S: <strong>${fuzzy.muStock}</strong> | &mu;W: <strong>${fuzzy.muTime}</strong>
                    </td>
                    <td class="py-3 px-2">
                        <span class="px-2 py-0.5 rounded-full text-xs font-semibold ${fuzzy.badgeColor}">${fuzzy.risk}</span>
                    </td>
                    <td class="py-3 px-2 font-bold ${fuzzy.discount > 0 ? 'text-emerald-700' : 'text-slate-500'}">
                        ${fuzzy.discount}% (${formatRupiah(finalPrice)})
                    </td>
                </tr>
            `;
        }
    });

    const globalStage = document.getElementById("global-stage");
    if (hasActiveDiscount) {
        globalStage.innerText = "Tahap 2 - Smart Discount Aktif (Penyelamatan Stok)";
        globalStage.className = "font-bold text-amber-600";
    } else {
        globalStage.innerText = "Tahap 1 - Penjualan Normal";
        globalStage.className = "font-bold text-emerald-800";
    }
}

// ==========================================
// 3. INTERAKSI STOK, KERANJANG & GRAFIK
// ==========================================
function changeStock(id, delta) {
    const menu = menus.find(m => m.id === id);
    if (menu && menu.stock + delta >= 0) {
        menu.stock += delta;
        updateSimulation();
    }
}

function addToCart(id) {
    const menu = menus.find(m => m.id === id);
    if (menu && menu.stock > 0) {
        const timeLeft = parseInt(document.getElementById("input-time").value);
        const demand = document.getElementById("input-demand").value;
        const fuzzy = calculateFuzzyDiscount(menu.stock, timeLeft, demand);

        cartItems.push({
            id: menu.id,
            name: menu.name,
            isDiscounted: fuzzy.discount > 0
        });

        menu.stock -= 1;
        document.getElementById("cart-count").innerText = cartItems.length;
        updateSimulation();
    }
}

function checkout() {
    if (cartItems.length === 0) {
        alert("Keranjang masih kosong. Pilih menu terlebih dahulu!");
        return;
    }

    let normalCount = 0;
    let savedCount = 0;

    cartItems.forEach(item => {
        if (item.isDiscounted) {
            savedCount += 1;
        } else {
            normalCount += 1;
        }
    });

    const todayIndex = weeklyStats.labels.length - 1;
    weeklyStats.normalSales[todayIndex] += normalCount;
    weeklyStats.discountSaved[todayIndex] += savedCount;

    alert(
        `Pesanan ${cartItems.length} item berhasil!\n` +
        `• Terjual Harga Normal: ${normalCount} porsi\n` +
        `• Terselamatkan Smart Discount: ${savedCount} porsi\n\n` +
        `Data grafik analitik penjual telah diperbarui otomatis.`
    );

    cartItems = [];
    document.getElementById("cart-count").innerText = 0;
    updateAnalyticsBadges();
}

function updateAnalyticsBadges() {
    const sumNormal = weeklyStats.normalSales.reduce((a, b) => a + b, 0);
    const sumSaved = weeklyStats.discountSaved.reduce((a, b) => a + b, 0);
    const sumWaste = weeklyStats.foodWaste.reduce((a, b) => a + b, 0);
    const total = sumNormal + sumSaved + sumWaste;

    const pctNormal = ((sumNormal / total) * 100).toFixed(1);
    const pctSaved = ((sumSaved / total) * 100).toFixed(1);
    const pctWaste = ((sumWaste / total) * 100).toFixed(1);

    document.getElementById("stat-normal").innerText = `Penjualan Normal: ${pctNormal}% (${sumNormal} porsi)`;
    document.getElementById("stat-discount").innerText = `Terselamatkan Diskon: ${pctSaved}% (${sumSaved} porsi)`;
    document.getElementById("stat-waste").innerText = `Food Waste: ${pctWaste}% (${sumWaste} porsi)`;
}

function switchTab(tab) {
    const viewMhs = document.getElementById("view-mahasiswa");
    const viewPjl = document.getElementById("view-penjual");
    const btnMhs = document.getElementById("btn-mahasiswa");
    const btnPjl = document.getElementById("btn-penjual");

    if (tab === 'mahasiswa') {
        viewMhs.classList.remove("hidden");
        viewPjl.classList.add("hidden");
        btnMhs.className = "tab-btn active-tab";
        btnPjl.className = "tab-btn inactive-tab";
    } else {
        viewMhs.classList.add("hidden");
        viewPjl.classList.remove("hidden");
        btnPjl.className = "tab-btn active-tab";
        btnMhs.className = "tab-btn inactive-tab";
        updateAnalyticsBadges();
        renderAnalyticsChart();
    }
}

function renderAnalyticsChart() {
    const ctx = document.getElementById('wasteChart').getContext('2d');
    
    if (wasteChartInstance) {
        wasteChartInstance.destroy();
    }

    wasteChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: weeklyStats.labels,
            datasets: [
                {
                    label: 'Terjual Harga Normal (Tahap 1)',
                    data: weeklyStats.normalSales,
                    backgroundColor: '#065f46',
                    borderRadius: 4
                },
                {
                    label: 'Terselamatkan Smart Discount (Tahap 2)',
                    data: weeklyStats.discountSaved,
                    backgroundColor: '#fbbf24',
                    borderRadius: 4
                },
                {
                    label: 'Sisa Makanan Terbuang (Food Waste)',
                    data: weeklyStats.foodWaste,
                    backgroundColor: '#e11d48',
                    borderRadius: 4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: { stacked: true },
                y: { 
                    stacked: true,
                    title: { display: true, text: 'Jumlah Porsi Makanan' }
                }
            },
            plugins: {
                legend: { position: 'bottom' }
            }
        }
    });
}

// ==========================================
// 2. FILTER KATEGORI & RENDER TAMPILAN
// ==========================================
function setCategory(category) {
    activeCategory = category;
    document.querySelectorAll(".cat-btn").forEach(btn => {
        if (btn.getAttribute("data-cat") === category) {
            btn.className = "cat-btn px-3.5 py-1.5 rounded-xl text-xs font-bold bg-emerald-800 text-white transition";
        } else {
            btn.className = "cat-btn px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition";
        }
    });
    updateSimulation();
}

function updateSimulation() {
    const timeLeft = parseInt(document.getElementById("input-time").value);
    const demand = document.getElementById("input-demand").value;
    const searchQuery = (document.getElementById("search-menu")?.value || "").toLowerCase();
    const sellerCatFilter = document.getElementById("seller-cat-filter")?.value || "Semua";

    document.getElementById("val-time").innerText = timeLeft + " menit";
    document.getElementById("display-time").innerText = timeLeft + " Menit";
    document.getElementById("display-demand").innerText = demand.charAt(0).toUpperCase() + demand.slice(1);

    const menuGrid = document.getElementById("menu-grid");
    const sellerTable = document.getElementById("seller-table-body");
    
    menuGrid.innerHTML = "";
    sellerTable.innerHTML = "";

    let hasActiveDiscount = false;

    // 1. Hitung fuzzy untuk semua menu terlebih dahulu
    const evaluatedMenus = menus.map((item) => {
        const fuzzy = calculateFuzzyDiscount(item.stock, timeLeft, demand);
        if (fuzzy.discount > 0) hasActiveDiscount = true;
        return { ...item, fuzzy };
    });

    // 2. Urutkan: menu dengan diskon terbesar naik ke paling atas
    evaluatedMenus.sort((a, b) => {
        if (b.fuzzy.discount !== a.fuzzy.discount) {
            return b.fuzzy.discount - a.fuzzy.discount;
        }
        return a.id - b.id;
    });

    // 3. Render hasil yang sudah terurut
    evaluatedMenus.forEach((item) => {
        const { fuzzy } = item;
        const savedAmount = Math.round(item.price * fuzzy.discount / 100);
        const finalPrice = item.price - savedAmount;

        // Filter tampilan mahasiswa berdasarkan kategori & kata kunci
        const matchCategoryMhs = activeCategory === "Semua" || item.category === activeCategory;
        const matchSearchMhs = item.name.toLowerCase().includes(searchQuery);

        if (matchCategoryMhs && matchSearchMhs) {
            const stockBadge = item.stock <= 4 
                ? `<span class="bg-rose-600 text-white text-xs font-bold px-2.5 py-1 rounded-md shadow-sm">Tersisa ${item.stock} porsi!</span>`
                : `<span class="bg-slate-900/80 text-white text-xs font-medium px-2.5 py-1 rounded-md">Stok: ${item.stock} porsi</span>`;

            const discountBadge = fuzzy.discount > 0
                ? `<span class="bg-amber-400 text-emerald-950 text-xs font-extrabold px-2.5 py-1 rounded-md shadow-sm animate-pulse">DISKON ${fuzzy.discount}%</span>`
                : (item.isBundle ? `<span class="bg-teal-600 text-white text-xs font-bold px-2.5 py-1 rounded-md">Paket Bundling</span>` : ``);

            // Tampilan Harga dengan Coretan Harga Awal & Keterangan Diskon
            const priceHTML = fuzzy.discount > 0
                ? `<div class="space-y-0.5">
                     <div class="flex items-center gap-1.5">
                         <span class="text-xs text-slate-400 line-through decoration-rose-500 decoration-2">${formatRupiah(item.price)}</span>
                         <span class="text-[10px] font-extrabold bg-rose-100 text-rose-700 px-1.5 py-0.5 rounded">Diskon ${fuzzy.discount}%</span>
                     </div>
                     <p class="text-base font-extrabold text-emerald-700">${formatRupiah(finalPrice)}</p>
                     <p class="text-[11px] font-medium text-amber-700">Hemat ${formatRupiah(savedAmount)}</p>
                   </div>`
                : `<div>
                     <span class="text-[10px] font-medium text-slate-400 block">Harga Normal</span>
                     <p class="text-base font-bold text-slate-900">${formatRupiah(item.price)}</p>
                   </div>`;

            menuGrid.innerHTML += `
                <div class="bg-white rounded-2xl border ${fuzzy.discount > 0 ? 'border-amber-300 ring-1 ring-amber-200' : 'border-slate-200'} overflow-hidden shadow-sm flex flex-col justify-between">
                    <div>
                        <div class="relative h-40 bg-slate-200">
                            <img src="${item.image}" alt="${item.name}" onerror="this.src='https://placehold.co/500x350/065f46/ffffff?text=FoodSave+Menu'" class="w-full h-full object-cover">
                            <div class="absolute top-2.5 left-2.5 flex gap-1.5">${stockBadge}</div>
                            <div class="absolute top-2.5 right-2.5">${discountBadge}</div>
                        </div>
                        <div class="p-3.5">
                            <span class="inline-block text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">${item.category}</span>
                            <h3 class="font-bold text-sm text-slate-900 mt-1 line-clamp-1">${item.name}</h3>
                        </div>
                    </div>
                    <div class="px-3.5 pb-3.5 pt-2.5 border-t border-slate-100 flex justify-between items-end gap-2">
                        ${priceHTML}
                        <button onclick="addToCart(${item.id})" ${item.stock === 0 ? 'disabled' : ''} 
                            class="px-3.5 py-2 rounded-xl text-xs font-bold transition shrink-0 ${item.stock === 0 ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-emerald-800 hover:bg-emerald-700 text-white'}">
                            ${item.stock === 0 ? 'Habis' : '+ Beli'}
                        </button>
                    </div>
                </div>
            `;
        }

        // Filter tabel penjual berdasarkan kategori
        if (sellerCatFilter === "Semua" || item.category === sellerCatFilter) {
            const sellerPriceOutput = fuzzy.discount > 0
                ? `<div class="leading-tight">
                     <span class="text-xs text-slate-400 line-through">${formatRupiah(item.price)}</span>
                     <span class="ml-1 text-[10px] font-bold bg-rose-100 text-rose-700 px-1.5 py-0.5 rounded">-${fuzzy.discount}%</span>
                     <div class="font-bold text-emerald-700">${formatRupiah(finalPrice)}</div>
                   </div>`
                : `<span class="text-slate-500 font-medium">Normal (${formatRupiah(item.price)})</span>`;

            sellerTable.innerHTML += `
                <tr class="${fuzzy.discount > 0 ? 'bg-amber-50/40' : ''}">
                    <td class="py-3 px-2 font-semibold text-slate-800">${item.name}</td>
                    <td class="py-3 px-2 text-xs text-slate-500">${item.category}</td>
                    <td class="py-3 px-2 text-slate-600">${formatRupiah(item.price)}</td>
                    <td class="py-3 px-2">
                        <div class="flex items-center gap-1.5">
                            <button onclick="changeStock(${item.id}, -1)" class="w-6 h-6 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold">-</button>
                            <span class="w-7 text-center font-bold">${item.stock}</span>
                            <button onclick="changeStock(${item.id}, 1)" class="w-6 h-6 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold">+</button>
                        </div>
                    </td>
                    <td class="py-3 px-2 text-xs text-slate-500 font-mono">
                        &mu;S: <strong>${fuzzy.muStock}</strong> | &mu;W: <strong>${fuzzy.muTime}</strong>
                    </td>
                    <td class="py-3 px-2">
                        <span class="px-2 py-0.5 rounded-full text-xs font-semibold ${fuzzy.badgeColor}">${fuzzy.risk}</span>
                    </td>
                    <td class="py-3 px-2">
                        ${sellerPriceOutput}
                    </td>
                </tr>
            `;
        }
    });

    const globalStage = document.getElementById("global-stage");
    if (hasActiveDiscount) {
        globalStage.innerText = "Tahap 2 - Smart Discount Aktif (Penyelamatan Stok)";
        globalStage.className = "font-bold text-amber-600";
    } else {
        globalStage.innerText = "Tahap 1 - Penjualan Normal";
        globalStage.className = "font-bold text-emerald-800";
    }
}

// Inisialisasi awal
updateSimulation();
updateAnalyticsBadges();