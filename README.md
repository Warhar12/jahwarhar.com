# jahwarhar.com (versi Astro)

Laman ini dibina dengan [Astro](https://astro.build). Hasilnya tetap HTML biasa yang ringan, tetapi bahagian yang berulang ditulis sekali sahaja.

## Di mana nak edit apa

| Nak ubah | Edit fail ini |
|---|---|
| Menu (nama tab, susunan) | `src/components/Header.astro` |
| Footer (e-mel, alamat, pautan) | `src/components/Footer.astro` |
| Tag `<head>`, fon, skrip | `src/layouts/Layout.astro` |
| Teks sesuatu halaman | `src/pages/<nama-halaman>/index.astro` (Home: `src/pages/index.astro`) |
| Berita terkini di Home | `public/data/news.json` |
| Projek MSc/PhD | `public/data/projects.json` |
| Soal jawab Ask Dr J | `public/data/ask-dr-j.json` |
| Catatan (senarai, RSS, sitemap) | `public/data/posts.json` |
| Angka impak (geran, TikTok) | `public/data/metrics.json` |
| Senarai publikasi | `public/data/publications.json` (dikemas kini automatik setiap Isnin) |
| Gambar, CSS, skrip | `public/assets/` |
| Reka bentuk | `public/assets/css/site.css` dan `public/assets/css/v3.css` |

Selepas anda simpan perubahan di GitHub, laman dibina semula dan diterbitkan sendiri dalam 1 hingga 2 minit.

## Cuba di komputer sendiri (pilihan)

```
npm install
npm run dev
```

Buka http://localhost:4321.
