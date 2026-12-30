# Proyeksi Nilai Properti

Aplikasi untuk menghitung proyeksi nilai properti selama 5 tahun beserta total kenaikannya. Dibuat dengan React, TypeScript, dan Vite.

## Fitur
- Isian harga awal, tahun awal, dan kenaikan per tahun (%)
- Tabel nilai properti tiap tahun selama 5 tahun (kenaikan majemuk)
- Ringkasan total kenaikan
- Validasi: harga lebih dari 0, kenaikan antara 0-100%, tahun merupakan bilangan bulat positif
- Isian terakhir disimpan di localStorage

## Cara menjalankan
Butuh Node.js 20.19+ atau 22.12+

```bash
git clone https://github.com/Fhpeople/proyeksi-properti.git
cd proyeksi-properti
npm install
npm run dev
```

Lalu buka http://localhost:5173

## Aplikasi online
https://fe-proyeksi-properti.vercel.app/
