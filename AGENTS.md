# Guide for AI assistants (ChatGPT, Codex, Claude, etc.)

This repository is the personal website of Dr. Jahwarhar Izuan Abdul Rashid ("Dr J"), served at https://jahwarhar.com by GitHub Pages from the `main` branch, root folder. Any commit to `main` goes live in about one minute. The owner writes in Bahasa Melayu; reply to him in Bahasa Melayu unless he writes in English.

## Purpose of the site

The home page is a professional profile for research collaboration, research consultation and MSc/PhD recruitment. Professional content comes first; science communication ("Dr J" on TikTok, essays) comes after it.

## Structure

| Path | What it is | Language |
|---|---|---|
| `index.html` | Home: hero, metrics, Work with me summary, research overview, MindaDx teaser, About, Beyond the lab | English |
| `research/` | Research 01 biosensors, 02 gut microbiome & mental health, defence applications, publications, grants | English |
| `innovation/` | MindaDx, smartphone sensors, PseudoSens, TropicShield, docking training | English |
| `industry/` | What Dr J offers industry: sectors (illustrations in `assets/img/industry/`), engagement models, process | English |
| `ventures/` | Opportunities (nav label): MindaDx flagship venture page for clinical, funding and industry partners | English |
| `leadership/` | Career journey (nav label: Career Journey): long biodata, career timeline, Deputy Dean role, MIF fellowship Japan, service | English |
| `work-with-me/` | For industry & academia (nav label: Industry & Academia): collaboration, microbiology and digital-biology ideas, instruments, consultation, talks | English |
| `students/` | Student opportunities (nav label: Students): open MSc/PhD projects and how to apply | English |
| `dr-j/index.html` | Dr J hub: TikTok videos, books, essays, tools, newsletter | Malay |
| `dr-j/en/index.html` | English version of the Dr J hub (same layout; keep both in step; `lang` switch in the nav) | English |
| `catatan/` | Essays, one folder per essay; `catatan/index.html` is generated | Malay |
| `assets/css/site.css` | All styles. Colour tokens in `:root` only | — |
| `assets/js/site.js` | Menu, slider, metrics, videos, posts, publication filter, newsletter | — |
| `assets/img/` | Images. `bs-*.svg` are biosensor illustrations | — |
| `data/*.json` | Data read by `site.js` | — |
| `scripts/` | `build.py` (essay index, RSS, sitemap), `update_data.py` (OpenAlex) | — |
| `.github/workflows/kemaskini-data.yml` | Weekly OpenAlex update and build on push | — |

## Rules

1. Do not delete or rename `CNAME`, `.nojekyll`, `data/*.json` keys, element ids used by `site.js` (`video-list`, `post-list`, `pub-list`, `pub-more`, `pub-count`) or `data-metric` attributes.
2. Keep paths relative. Pages set `data-base` on `<html>` (`.` at root, `..` one level down); keep it correct if you move a page.
3. No build step, no frameworks, no external JavaScript libraries. Plain HTML, CSS and JS only.
4. Facts must come from the owner or his publications. Do not invent figures, awards, job titles, equipment or results.
5. New essay: copy an existing folder in `catatan/`, edit it, add an entry to `data/posts.json`, then run `python3 scripts/build.py`.
6. Keep the teal theme and existing components (`.card`, `.svc`, `.path`, `.chip`, `.btn`, `.ticks`, `.apps`, `.evo`) instead of new ad-hoc styles.
7. Check pages at phone width (390 px) as well as desktop before committing.
8. Prefer a pull request or a separate branch for large changes; small text fixes can go straight to `main`.
9. Before editing, pull the latest `main`: more than one assistant edits this repository.
10. After changing `site.css` or `site.js`, bump the `?v=` tag on their links in every HTML file and in `scripts/_head.html` / `_foot.html`, so visitors get the new version.

## Key facts (verified by the owner)

- Senior Lecturer, Department of Chemistry & Biology, and Deputy Dean (Academic & Undergraduate), Centre for Defence Foundation Studies, UPNM.
- Acting Deputy Director (Postgraduate & Research), Mar–Aug 2023. Head of Department, Jan 2025–Apr 2026. CENTROP Research Fellow since Nov 2023. 18th Malaysian MIF Fellow, Kyutech, Jul–Dec 2025.
- 20 grants, 5 active, RM2,477,962. Supervision: 1 PhD and 3 MSc graduated; 1 PhD and 2 MSc ongoing.
- UPNM Rising Star Award (lecturers, 2007–2017); Promising Academician Award, UKM 2018; 21+ expo awards; 2 patents, 3 copyrights, 3 book chapters; 57 verified peer reviews and 26 editor records (Web of Science).
- Contact: jahwarhar@upnm.edu.my. ORCID 0000-0002-2071-4954.

- Pen name on social media: warhar. Do not mention Warhar Lab on the site (owner asked to remove it, 22 Dec 2026).
- MSc/PhD supervision fields: microbiology, biology, biosensors, gut–brain biomarkers and related sciences.
- Digital biology is the owner's newest field (AI on biological data, in silico design, smartphone health tools); MindaDx Wellness is its flagship. See Home research area 04 and work-with-me #digital-bio.
- CV PDF: assets/docs/Jahwarhar-Izuan-CV.pdf, built by `python3 scripts/make_cv.py assets/docs/Jahwarhar-Izuan-CV.pdf` (needs reportlab). Update the script, not the PDF, and keep it in step with the site. No mobile number in the CV.
- Brand (22 Dec 2026): header logo assets/img/brand/jahwarhar-logo.png (exact crop of the approved master PNG; do not redraw), favicon = JI monogram isolated from it (favicon.ico, assets/img/brand/icon-*.png). Palette: teal #087E83, ivory #F2EDE3, charcoal #292929; use sparingly, no gold accents.

- Nav order (owner's flow, 22 Dec 2026): Home, My Research, Industry & Academia, Opportunities, Students, Innovation, Career Journey, Social Media, Contact. Every mailto to jahwarhar@upnm.edu.my carries cc=jahwarharizuan@gmail.com (owner asked).

## Ask Dr J (students/#ask-dr-j)
- Tabs renamed 22 Dec 2026: "Opportunities" -> "Joint Ventures" (ventures/), "Students" -> "Student Opportunities" (students/; short label "Students" at 861-1180px).
- Moderated Q&A. Students submit via J's own Google Form (button #ask-btn, data-form = form URL; mailto fallback until set).
- Public list reads a published CSV (data-csv on #qa-list) from a separate public Google Sheet with columns: Date, Topic, Question, Display name, Answer — only rows J marked "Ya". Never expose the private response sheet (it may hold emails).
- Fallback data/ask-dr-j.json ([] = empty state). Render uses textContent only.

## Home hero & gallery (22 Dec 2026, J approved)
- Hero right side is a colour studio portrait (.hero-portrait, portrait-studio.jpg); the old photo slideshow was removed (site.js slider code is guarded, harmless).
- #moments: "Moments from my work" grayscale gallery (.bw-grid/.bw-item), colour on hover or on scroll on touch screens. Every other Home section unchanged.

## Astro (sejak 22 Dis 2026)
- Sumber laman dalam `site/` (Astro 7.5). Akar repo = hasil binaan, ditulis semula oleh `.github/workflows/bina-laman.yml` (push ke site/**, Isnin 01:17 UTC dengan kemas kini OpenAlex, atau manual). Jangan edit fail di akar terus.
- Pautan dalaman guna `u()` dari `site/src/lib/url.js`. Menu: Header.astro; footer: Footer.astro (pro, drj-ms, drj-en, simple); data: site/public/data/*.json (news.json, projects.json baharu).
- Reka bentuk v3 (Fraunces, IBM Plex Mono, teal, Motion) sentiasa aktif; tiada lagi ?design=v3.
- Laman statik lama: cabang `static-site` (aeb1ff16). Cabang `astro` ialah sejarah pembinaan; tidak digunakan lagi.
- Pratonton: `PREVIEW=1 npm run build` membina ke base /astro-preview/ dengan noindex.

## Widget dan tetapan

Isi `site/public/data/config.json` untuk menghidupkan ciri berikut. Biarkan kosong untuk mematikannya; laman tetap berfungsi tanpa ralat.

| Kunci | Fungsi | Cara dapat |
|---|---|---|
| `web3forms_key` | Borang hubungi di halaman Industry & Academia dan Students. Tanpa kunci, butang e-mel biasa dipaparkan. | Daftar e-mel di web3forms.com, kunci dihantar ke inbox |
| `cal_link` | Blok "Book a call". Tanpa pautan, blok ini tidak muncul. | Pautan tempahan dari cal.com atau Calendly |
| `cloudflare_analytics_token` | Statistik pelawat. Tanpa token, tiada skrip dimuatkan. | Cloudflare dashboard, Web Analytics |

Acara akan datang: `site/public/data/events.json`. Acara yang sudah lepas hilang sendiri.
Carian laman dibina oleh Pagefind selepas `npm run build`, dalam workflow.
