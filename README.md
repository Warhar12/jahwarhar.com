# jahwarhar.com

Laman peribadi Dr. Jahwarhar Izuan Abdul Rashid (Dr J), dibina dengan [Astro](https://astro.build) dan dihoskan di GitHub Pages.

**Edit hanya dalam folder `site/`.** Fail di luar folder itu (index.html, assets/, research/ dan lain-lain) ialah hasil binaan, dan ditulis semula secara automatik setiap kali anda simpan perubahan dalam `site/`. Laman dikemas kini dalam kira-kira 2 hingga 3 minit.

## Di mana nak edit apa

| Nak ubah | Edit fail ini |
|---|---|
| Menu (nama tab, susunan) | `site/src/components/Header.astro` |
| Footer (e-mel, alamat, pautan) | `site/src/components/Footer.astro` |
| Tag `<head>`, fon, skrip | `site/src/layouts/Layout.astro` |
| Teks sesuatu halaman | `site/src/pages/<nama-halaman>/index.astro` (Home: `site/src/pages/index.astro`) |
| Berita terkini di Home | `site/public/data/news.json` |
| Projek MSc/PhD | `site/public/data/projects.json` |
| Soal jawab Ask Dr J | `site/public/data/ask-dr-j.json` |
| Catatan (senarai, RSS, sitemap) | `site/public/data/posts.json` |
| Angka impak (geran, TikTok) | `site/public/data/metrics.json` |
| Senarai publikasi | `site/public/data/publications.json` (dikemas kini automatik setiap Isnin) |
| Gambar, CSS, skrip | `site/public/assets/` |
| Reka bentuk | `site/public/assets/css/site.css` dan `site/public/assets/css/v3.css` |

## Cuba di komputer sendiri (pilihan)

```
cd site
npm install
npm run dev
```

Buka http://localhost:4321.

## Laman lama

Versi statik sebelum Astro (22 Disember 2026) disimpan dalam cabang `static-site`, jika perlu dipulihkan.
