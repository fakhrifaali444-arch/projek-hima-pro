# Projek HIMA PRO — HIMA Teknik Logistik USTI

Website profil organisasi mahasiswa HIMA Teknik Logistik Universitas Sains dan Teknologi Indonesia.

## Menjalankan di komputer / GitHub Codespaces

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite.

## Build untuk publikasi

```bash
npm run build
npm run preview
```

Hasil build berada di folder `dist`.

## Deploy GitHub Pages

Atur GitHub Pages menggunakan GitHub Actions. Workflow tersedia di `.github/workflows/deploy.yml`.

Jika nama repository bukan `username.github.io`, sesuaikan `base` di `vite.config.ts` dengan nama repository, misalnya `base: '/projek-hima-pro/'`.

## Bagian yang perlu disesuaikan

- Alamat email dan akun Instagram HIMA pada bagian Kontak.
- Visi, misi, nama divisi, dan program kerja sesuai keputusan organisasi.
- Tambahkan foto kegiatan asli pada bagian kegiatan bila sudah tersedia.

Website menggunakan data contoh untuk profil dan kegiatan; sesuaikan sebelum dipublikasikan.
