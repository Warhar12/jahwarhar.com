# jahwarhar.com

Laman peribadi Dr. Jahwarhar Izuan Abdul Rashid (Dr J). Laman statik, dihoskan percuma di GitHub Pages, domain di Cloudflare.

## Struktur

| Fail / folder | Isi |
|---|---|
| `index.html` | Laman utama profesional (English): kolaborasi, konsultasi, penyeliaan |
| `dr-j/index.html` | Hub Dr J (BM): TikTok, penulisan, alat |
| `research/index.html` | Lencongan ke laman utama (pautan lama) |
| `catatan/` | Catatan / artikel. Setiap catatan satu folder |
| `data/videos.json` | Senarai video TikTok yang dipaparkan |
| `data/posts.json` | Senarai catatan (juga menjana RSS & sitemap) |
| `data/metrics.json` | Angka impak (sitasi, geran, TikTok) |
| `data/publications.json` | Senarai publikasi (dikemas kini automatik) |
| `assets/` | CSS, JavaScript, gambar |
| `scripts/` | Skrip automasi (jangan edit kecuali perlu) |

## Kerja harian (semuanya boleh dibuat terus di github.com)

### Tambah video TikTok
1. Buka `data/videos.json`, tekan ikon pensel (Edit).
2. Salin satu blok `{ "url": ..., "title": ..., "views": ... }`, tampal di bahagian atas senarai, tukar pautan dan tajuk.
3. Tekan **Commit changes**. Laman dikemas kini dalam 1–2 minit. Laman memaparkan 4 video pertama.

### Tambah catatan baru
1. Salin folder `catatan/wolbachia-nyamuk-denggi/` dan beri nama baru (huruf kecil, guna sempang), contoh `catatan/tajuk-baru/`.
2. Edit `index.html` dalam folder itu: tukar tajuk, tarikh dan isi.
3. Tambah satu blok di ATAS senarai dalam `data/posts.json`.
4. Commit. Senarai catatan, RSS dan sitemap dijana semula secara automatik.

### Tukar gambar slideshow
Muat naik gambar (lebar ±1600 piksel, format JPG/WebP) ke `assets/img/`, kemudian dalam `dr-j/index.html` tukar `../assets/img/slide-1.svg` kepada nama fail gambar baru. Tukar juga teks dalam `<figcaption>`.

### Gambar profil (laman research)
Muat naik `assets/img/profile.jpg`, kemudian dalam `index.html` gantikan
`<span class="monogram" aria-hidden="true">JI</span>` dengan
`<img src="../assets/img/profile.jpg" alt="Dr. Jahwarhar Izuan Abdul Rashid">`.

### Kemas kini angka
- **Sitasi, h-index, publikasi**: automatik setiap Isnin dari OpenAlex.
- Laman memaparkan angka Google Scholar secara lalai (`METRICS_DISPLAY: 'scholar'` dalam `assets/js/site.js`). Kemas kini `scholar_citations` dll. dalam `data/metrics.json` tiga bulan sekali, atau tukar kepada `'openalex'` untuk angka automatik sepenuhnya.
- **TikTok, geran, penyeliaan**: edit `data/metrics.json` (dan teks dalam `index.html` untuk carta geran) bila berubah.

## Automasi (GitHub Actions)
Fail `.github/workflows/kemaskini-data.yml`:
- Setiap Isnin 9:17 pagi: ambil publikasi & sitasi terkini dari OpenAlex.
- Setiap kali `data/posts.json` diedit: jana semula `catatan/index.html`, `feed.xml`, `sitemap.xml`.
- Boleh dijalankan manual: tab **Actions** → *Kemas kini data laman* → **Run workflow**.

## Sambungan luar (isi bila sudah daftar)
- **Kit (newsletter)**: dalam `assets/js/site.js`, isi `KIT_FORM_ID`. Di Kit, sambungkan RSS `https://jahwarhar.com/feed.xml` untuk e-mel automatik bila ada catatan baru.
- **Cloudflare Web Analytics**: tampal skrip di tempat bertanda `<!-- Cloudflare Web Analytics -->` dalam setiap fail HTML.
- **Google Search Console**: tambah domain `jahwarhar.com`, sahkan melalui DNS di Cloudflare, kemudian hantar `https://jahwarhar.com/sitemap.xml`.

## Tukar warna tema
Edit pemboleh ubah di atas `assets/css/site.css` (bahagian `:root`).
