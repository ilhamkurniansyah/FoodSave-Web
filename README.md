# Rumah Makan Bu Sari — Website Jualan + Diskon Otomatis (Fuzzy Logic)

Website jualan rumah makan yang memberi **diskon otomatis menjelang jam tutup** untuk menu yang stoknya masih menumpuk. Besaran diskon ditentukan dengan **fuzzy logic metode Sugeno**, bukan aturan kaku "jam segini diskon segini".

## Cara menjalankan

Cukup buka `index.html` di browser (klik dua kali). Semua library (Tailwind & Chart.js) sudah disimpan di folder `vendor/`, jadi **tetap jalan tanpa internet**. Gambar menu diambil dari Unsplash — kalau offline, otomatis diganti placeholder.

## Login panel penjual (demo)

Panel Penjual dibuka lewat gerbang login sederhana:

- Password dibaca dari `.env` (key `ADMIN_PASSWORD`), lalu di-generate ke `config.js`:

  ```bash
  # ubah password di .env, lalu:
  node scripts/env-to-config.cjs
  ```

  `.env` dan `config.js` sudah masuk `.gitignore`, jadi password tidak ikut ter-commit. Kalau `config.js` belum ada, halaman login menampilkan pesan untuk menjalankan skrip tersebut.
- Sesi disimpan di `sessionStorage` — bertahan saat halaman di-refresh (Panel Penjual bisa dibuka tanpa login ulang), otomatis hilang saat tab ditutup. Tombol **Keluar** tersedia di header Panel Penjual.
- Tombol **← Kembali ke toko** di halaman login mengembalikan ke toko tanpa masuk.
- Ini **bukan pengamanan**: password terlihat di source, data admin tetap ada di `localStorage`, dan `showAdmin()` masih bisa dipanggil dari console. Gerbang ini hanya untuk alur demo.

## Skenario demo (±3 menit)

Panel jam ada di **bar cokelat gelap di bawah navbar** — selalu terlihat saat halaman digulir. Slider-nya dibatasi pada jam operasional (08.00–21.00), jadi toko selalu tampil **Buka**.

1. **Kondisi awal — 17.00, tutup 21.00 (sisa 240 menit)**
   Semua harga normal, kartu di hero menunjukkan *"0 menu"* sedang diskon.
2. Klik **"3 jam sblm"** → 18.00 (sisa 180 menit). Masih **0% diskon**, karena waktu belum mendekati tutup.
3. Geser slider ke **19.00–19.30** → mulai muncul diskon kecil (sekitar 4–16%) pada menu berstok banyak.
4. Klik **"1 jam"** → 20.00. Menu stok banyak didiskon ±20%, kartu diskon naik ke urutan atas.
5. Klik **"30 mnt"** → 20.30. Diskon naik jadi ±28% (bisa sampai 40% jika permintaan di-set **Rendah**).
6. Klik **"10 mnt"** → 20.50, diskon hampir maksimal.
7. Ubah **Permintaan → Tinggi** → diskon turun (menjadi ±16%), karena pembeli masih ramai.
8. Buka **Panel Penjual** (password demo dari `.env`) → lihat tabel μ (derajat keanggotaan), KPI, grafik, dan **klik salah satu baris** untuk detail aturan fuzzy.
9. **Uji penjualan:** di kartu *Simulasi penjualan hari ini*, pilih **Ayam Penyet** → angkanya sudah 42 dari 56 porsi (laris) → diskon **0%**. Pilih **Donat** → 4 dari 20 porsi (sepi) → diskon **28%**. Tekan **Set laris** pada Donat → Donat langsung keluar dari daftar diskon dan harga kembali normal.
10. Klik **"Menu Hari Ini"** di navbar (atau tombol **← Menu Hari Ini**) untuk kembali ke toko.

Jam tutup juga bisa diubah: **Panel Penjual → Jam tutup rumah makan** (misal 21.00 → 22.00), dan seluruh perhitungan ikut menyesuaikan.

## Mengatur penjualan per menu

Menu punya dua angka yang saling terhubung:

- **Total porsi siap jual** (`initialStock`) — tetap sepanjang hari.
- **Terjual hari ini** (`soldToday`) — bisa diubah dari Panel Penjual; **stok tersisa otomatis menyesuaikan** (`stok = total − terjual`).

Tiga cara mengubahnya:

1. **Kolom "Terjual"** di tabel — tombol `−` / `+` (kelipatan 5).
2. **Kartu "Simulasi penjualan hari ini"** — pilih menu, geser slider, atau pakai tombol **Set sepi / Set sedang / Set laris**.
3. **Transaksi toko** — setiap pembelian menambah "terjual" dan mengurangi stok.

Menu yang laris (≥ ±72% porsinya sudah terjual) mendapat faktor penjualan **×0**, sehingga **otomatis keluar dari daftar diskon** berapa pun jamnya.

## Riwayat pesanan & kelola menu

Panel Penjual punya dua kartu tambahan:

- **Riwayat pesanan hari ini** — setiap klik **Pesan Sekarang** tercatat: jam demo, rincian item, total, dan hemat pembeli. Di atas tabel ada rekap jumlah pesanan, omzet, hemat, dan porsi terjual.
- **Kelola menu** — tambah menu baru (nama, kategori, harga, total porsi, deskripsi, URL gambar), edit menu yang ada, atau nonaktifkan/aktifkan. Menu nonaktif hilang dari toko, KPI, filter kategori, dan simulator penjualan, tetapi riwayat pesanannya tetap.
- Menu, stok, penjualan, dan riwayat disimpan otomatis di `localStorage` browser, jadi tidak hilang saat halaman di-refresh. **Reset data demo** mengembalikan menu default dan mengosongkan riwayat.
- Mengubah **total porsi** ikut menyesuaikan stok; angka terjual dipotong bila total baru lebih kecil.

## Ekspor & impor data

Di kartu **Derajat keanggotaan waktu** (Panel Penjual) ada dua tombol tambahan:

- **Eksport Data** — mengunduh seluruh data demo sebagai satu file JSON (`foodsave-backup-TTTT-BB-HH.json`).
- **Import Data** — memilih file JSON hasil ekspor untuk menimpa data yang sedang aktif. Muncul konfirmasi lebih dulu, dan file yang tidak punya `menus`/`store` ditolak dengan peringatan.

Isi file backup: daftar menu (termasuk `initialStock`, `soldToday`, status aktif), riwayat pesanan, keranjang, pengaturan jam dan permintaan, statistik mingguan, serta kategori filter yang aktif. Berguna untuk memindahkan kondisi demo ke komputer lain atau menyimpan kondisi sebelum presentasi. Data tetap hidup di `localStorage` — file ini hanya salinannya.

## Tema terang & gelap

Tombol bulat di kanan bawah layar mengganti tampilan antara tema terang dan gelap. Pilihan disimpan di `localStorage` (key `theme`), jadi tetap berlaku setelah halaman di-refresh; saat pertama dibuka, tema mengikuti pengaturan sistem. Perubahan tema hanya menyentuh tampilan — diskon, stok, dan data demo tidak ikut berubah.

## Variabel fuzzy

| Variabel | Himpunan | Rentang |
|---|---|---|
| Sisa waktu (menit) | Lama / Sedang / Mepet | Lama ≥ 150, Sedang puncak 80, Mepet ≤ 40 |
| Stok tersisa (porsi) | Sedikit / Sedang / Banyak | Sedikit ≤ 4, Sedang puncak 9, Banyak ≥ 14 |
| Permintaan (keramaian) | Rendah / Sedang / Tinggi | crisp 0.2 / 0.5 / 0.85 |
| Penjualan menu | Sepi / Sedang / Laris | rasio terjual: Sepi ≤ 22%, Sedang puncak 45%, Laris ≥ 72% |

Fungsi keanggotaan memakai kurva segitiga dan trapesium (`tri()` dan `trap()` di `script.js`).

## Basis aturan (Sugeno orde-nol)

Output `z` (%) untuk kombinasi **stok × waktu**, lalu dikalikan dua faktor:

| Stok \ Waktu | Lama | Sedang | Mepet |
|---|---|---|---|
| Banyak | 0% | 18% | 40% |
| Sedang | 0% | 10% | 28% |
| Sedikit | 0% | 0% | 0% |

- **Faktor permintaan:** Rendah ×1.0, Sedang ×0.7, Tinggi ×0.4
- **Faktor penjualan:** Sepi ×1.0, Sedang ×0.55, **Laris ×0**
- **Inferensi:** `α = min(μ_stok, μ_waktu, μ_permintaan, μ_penjualan)`
- **Defuzzifikasi:** weighted average → `diskon = Σ(α·z) / Σα`
- Diskon < 4% dibulatkan jadi 0, dan dibatasi maksimal 40%.

Karena faktor *laris* bernilai 0, aturan untuk menu laris menarik rata-rata ke bawah — menu yang sudah banyak terjual tidak mendapat diskon.

Contoh 1: stok 16 porsi, sisa 30 menit, terjual 4 dari 20, permintaan sedang →
μ(banyak)=1, μ(mepet)=1, μ(sepi)=1 → z = 40 × 0.7 × 1.0 = 28 → **diskon 28%**, Rp 8.000 → Rp 6.000.

Contoh 2: stok 14 porsi, sisa 30 menit, terjual 42 dari 56 (laris), permintaan sedang →
μ(banyak)=1, μ(mepet)=1, μ(laris)=1 → z = 40 × 0.7 × **0** = 0 → **diskon 0%**, tetap Rp 18.000.

## Struktur file

```
FoodSave-Web/
├─ index.html   # halaman toko + panel penjual + modal fuzzy
├─ script.js    # data menu, engine fuzzy, jam demo, keranjang, grafik
├─ config.js    # dibuat dari .env (password login demo), tidak di-commit
├─ .env         # ADMIN_PASSWORD=..., tidak di-commit
├─ scripts/     # env-to-config.cjs: generate config.js dari .env
├─ style.css    # font, kartu menu, slider, bar μ, toast, tema gelap
└─ vendor/      # Tailwind + Chart.js (offline-ready)
```

## Catatan

- Keranjang menghitung harga **secara langsung** mengikuti diskon yang sedang aktif, jadi saat jam demo digeser, total ikut berubah.
- Setiap pembelian di toko menambah **terjual** dan mengurangi **stok** — persis seperti transaksi nyata.
- Tombol **Reset data demo** (Panel Penjual) mengembalikan stok, penjualan, jam, dan statistik ke kondisi awal — berguna sebelum presentasi.
- Menu dengan penjualan tinggi ditandai badge **Laris** di halaman toko dan tidak pernah masuk daftar diskon.
- Backup JSON dari tombol **Eksport Data** hanya berisi data demo di browser; password login tidak ikut karena disimpan terpisah di `config.js`.
