/* Membaca .env lalu menulis config.js yang bisa dibaca browser.
   Jalankan ulang setiap kali password di .env berubah:
     node scripts/env-to-config.cjs
   Browser tidak bisa membaca .env sendiri saat halaman dibuka lewat file://. */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const envPath = path.join(root, '.env');
const outPath = path.join(root, 'config.js');

if (!fs.existsSync(envPath)) {
  console.error('.env tidak ditemukan. Buat file .env berisi ADMIN_PASSWORD=...');
  process.exit(1);
}

const env = {};
fs.readFileSync(envPath, 'utf8').split(/\r?\n/).forEach((line) => {
  const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
  if (!m) return;
  env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
});

const password = env.ADMIN_PASSWORD;
if (!password) {
  console.error('.env harus berisi ADMIN_PASSWORD=...');
  process.exit(1);
}

const content = `/* Dibuat otomatis oleh scripts/env-to-config.cjs — jangan diedit manual. */
window.ADMIN_PASSWORD = ${JSON.stringify(password)};
`;

fs.writeFileSync(outPath, content);
console.log('config.js dibuat dari .env');
