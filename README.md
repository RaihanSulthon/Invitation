# Undangan Alya & Bayu

Website undangan satu halaman. Dibuat dengan React, Tailwind CSS v4, dan Vite.

## Menjalankan di VS Code

Perlu [Node.js](https://nodejs.org) versi 22.12 ke atas.

```
npm install
npm run dev
```

Buka alamat yang muncul di terminal (biasanya `http://localhost:5173`). Perubahan kode langsung terlihat.

Untuk memeriksa hasil akhirnya: `npm run build`, lalu `npm run preview`.

## Deploy ke Firebase Hosting

```
npm install -g firebase-tools
firebase login
firebase deploy --only hosting --project ID_PROYEK
```

`firebase deploy` menjalankan `npm run build` lebih dulu, lalu mengunggah isi folder `dist/`. Semua isi `dist/` bisa dibuka siapa pun, termasuk isi `public/` dan kode di `src/`. Jangan menaruh password atau kunci rahasia di sana.

`firebase.json` sudah tersedia, jadi `firebase init` tidak perlu dijalankan.

## Yang sering diubah

| Mau mengubah | Buka file |
| --- | --- |
| Nomor WhatsApp penerima RSVP dan ucapan | `src/pengaturan.js`, isi `WA`, contoh `'6281234567890'` |
| Tanggal hitung mundur | `src/pengaturan.js`, `DAY` |
| Nama di sampul | `src/bagian/Sampul.jsx` |
| Nama di pembuka dan penutup | `src/komponen/Panggung.jsx`, `NamaBerdua` |
| Nama lengkap dan orang tua | `src/bagian/Mempelai.jsx` |
| Jadwal, lokasi, dan link "Simpan tanggal" | `src/bagian/Acara.jsx`; jam di link Google Calendar ditulis dalam UTC (WIB dikurangi 7 jam) |
| Rekening dan alamat hadiah | `src/bagian/TandaKasih.jsx` |
| Judul tab dan deskripsi | `index.html` |
| Foto galeri | ganti `public/img/p01.webp` sampai `p15.webp`; keterangannya di `src/data/galeri.js` |
| Foto mempelai | ganti `public/img/groom.jpg` dan `public/img/bride.jpg` |
| Warna dan font | `src/index.css`, bagian `@theme` |
| Susunan bunga | `src/data/bunga.js` |
| Lagu | taruh filenya di `public/musik/`, lalu isi `LAGU` di `src/pengaturan.js`, contoh `'musik/lagu.mp3'`; bila kosong, dipakai melodi bawaan di `src/lib/musik.js` |

`posisi` pada tiap foto galeri mengatur bagian foto yang terlihat di dalam bingkai.

## Struktur

- `index.html`: kerangka halaman
- `src/App.jsx`: urutan semua bagian
- `src/bagian/`: satu file per bagian halaman
- `src/komponen/`: bagian kecil yang dipakai berulang (tombol, judul, bunga, isian)
- `src/lib/`: mesin gulir, kelopak, dan musik
- `src/data/`: data galeri dan susunan bunga
- `src/index.css`: warna, font, `@keyframes`, dan sedikit CSS manual
- `public/`: foto, font, dan `404.html`; disalin apa adanya ke `dist/`

Gaya ditulis sebagai kelas Tailwind di file `.jsx`. Preflight (reset bawaan Tailwind) sengaja tidak dipakai supaya tampilannya tidak berubah, dan satu satuan jarak Tailwind sama dengan 4px.

## Catatan

- RSVP dan ucapan dikirim sebagai pesan WhatsApp, belum disimpan ke database.
- Nomor rekening dan alamat rumah terlihat oleh siapa pun yang membuka situs.
- Font: Imperial Script, Italiana, dan Alegreya Sans (lisensi SIL Open Font License).
