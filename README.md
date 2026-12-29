# Undangan Alya & Bayu

Website undangan satu halaman. HTML, CSS, dan JavaScript biasa, tanpa framework dan tanpa `npm install`.

## Menjalankan di VS Code

1. Ekstrak zip, lalu buka folder `undangan-alya-bayu` lewat **File > Open Folder**.
2. Pasang ekstensi **Live Server** (Ritwick Dey). VS Code akan menyarankannya.
3. Klik kanan `index.html` > **Open with Live Server**.

Tanpa ekstensi: klik dua kali `index.html`, atau jalankan `python -m http.server 5500` di folder ini lalu buka `http://localhost:5500`.

## Yang sering diubah

| Mau mengubah | Buka file |
| --- | --- |
| Nomor WhatsApp penerima RSVP dan ucapan | `js/pengaturan.js`, isi `WA`, contoh `'6281234567890'` |
| Tanggal hitung mundur | `js/pengaturan.js`, `DAY` |
| Nama, orang tua, jadwal, rekening, alamat | `index.html` |
| Link "Simpan tanggal" (Google Calendar) | `index.html`, bagian `ACARA`; jamnya ditulis dalam UTC (WIB dikurangi 7 jam) |
| Foto galeri | ganti `img/p01.webp` sampai `img/p15.webp` |
| Foto mempelai | ganti `img/groom.jpg` dan `img/bride.jpg` |
| Warna | `css/base.css`, bagian `:root` |
| Melodi musik | `js/musik.js` |

`object-position` pada tiap foto galeri mengatur bagian foto yang terlihat di dalam bingkai.

## Struktur

- `index.html`: isi semua bagian, berurutan dari atas ke bawah
- `css/`: satu file per bagian, `base.css` untuk gaya umum
- `js/`: satu file per fitur. **Urutan `<script>` di `index.html` jangan ditukar**, karena file di bawah memakai fungsi dari file di atasnya
- `img/`: foto, bunga, dan latar gapura
- `font/`: Imperial Script, Italiana, dan Alegreya Sans (lisensi SIL Open Font License)

## Catatan

- RSVP dan ucapan dikirim sebagai pesan WhatsApp, belum disimpan ke database.
- Nomor rekening dan alamat rumah terlihat oleh siapa pun yang membuka situs.
