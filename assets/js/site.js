/* jahwarhar.com — skrip laman. Tetapan yang boleh ditukar ada di CONFIG. */
const CONFIG = {
  // Kit (ConvertKit): tampal ID borang anda di sini selepas daftar di kit.com
  // Contoh: '1234567'. Selagi kosong, borang hanya memaparkan mesej "akan datang".
  KIT_FORM_ID: '',
  // Paparan angka sitasi: 'scholar' (angka Google Scholar, kemas kini manual)
  // atau 'openalex' (dikemas kini automatik setiap minggu).
  METRICS_DISPLAY: 'scholar'
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const reduceMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const base = document.documentElement.dataset.base || '';
const EN = (document.documentElement.lang || '').startsWith('en');
async function getJSON(path) {
  try { const r = await fetch(base + path, { cache: 'no-cache' }); if (!r.ok) throw 0; return await r.json(); }
  catch (e) { return null; }
}

/* ---------- pratonton reka bentuk v3: buka dengan ?design=v3, kembali dengan ?design=old ---------- */
(() => {
  try {
    const q = new URLSearchParams(location.search).get('design');
    if (q === 'v3') sessionStorage.setItem('jw-design', 'v3');
    if (q === 'old') sessionStorage.removeItem('jw-design');
    if (sessionStorage.getItem('jw-design') !== 'v3') return;
  } catch (e) { return; }
  const me = document.currentScript || document.querySelector('script[src*="js/site.js"]');
  const root = me.src.replace(/js\/site\.js.*$/, '');
  const add = (tag, attrs) => { const el = document.createElement(tag); Object.assign(el, attrs); (tag === 'script' ? document.body : document.head).appendChild(el); return el; };
  add('link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300..600&family=IBM+Plex+Mono:wght@400;500&display=swap' });
  add('link', { rel: 'stylesheet', href: root + 'css/v3.css?v=4' });
  const mot = add('script', { src: root + 'vendor/motion-15.0.3.js' });
  mot.onload = () => add('script', { src: root + 'js/v3.js?v=3' });
  document.documentElement.classList.add('v3');
  const tag = document.createElement('a');
  tag.href = '?design=old'; tag.textContent = 'Preview: new design · back to current';
  tag.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:80;background:#1F2328;color:#F7F4EE;font:500 12px/1 "IBM Plex Mono",monospace;padding:9px 12px;border-radius:999px;text-decoration:none';
  document.body.appendChild(tag);
})();

/* ---------- menu telefon ---------- */
(() => {
  const btn = $('.menu-btn'), links = $('.nav-links');
  if (!btn || !links) return;
  btn.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  $$('a', links).forEach((a) => a.addEventListener('click', () => { links.classList.remove('open'); btn.setAttribute('aria-expanded', false); }));
})();

/* ---------- slideshow ---------- */
(() => {
  const slider = $('.slider');
  if (!slider) return;
  const track = $('.slides', slider), slides = $$('.slide', slider), dots = $$('.dot');
  let i = 0, timer = null;
  const go = (n) => {
    i = (n + slides.length) % slides.length;
    track.style.transform = `translateX(-${i * 100}%)`;
    slides.forEach((s, k) => s.setAttribute('aria-hidden', k !== i));
    dots.forEach((d, k) => d.setAttribute('aria-current', k === i));
  };
  const start = () => { stop(); if (!reduceMotion()) timer = setInterval(() => go(i + 1), 5000); };
  const stop = () => { if (timer) clearInterval(timer); timer = null; };
  $('.slider-btn.prev')?.addEventListener('click', () => { go(i - 1); start(); });
  $('.slider-btn.next')?.addEventListener('click', () => { go(i + 1); start(); });
  dots.forEach((d, k) => d.addEventListener('click', () => { go(k); start(); }));
  slider.addEventListener('mouseenter', stop);
  slider.addEventListener('mouseleave', start);
  slider.addEventListener('focusin', stop);
  try { window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', start); } catch (e) {}
  go(0); start();
})();

/* ---------- angka impak ---------- */
window.__metrics = (async () => {
  const els = $$('[data-metric]');
  if (!els.length) return;
  const m = await getJSON('/data/metrics.json');
  if (!m) return;
  const useScholar = CONFIG.METRICS_DISPLAY === 'scholar';
  const val = {
    citations: (useScholar ? m.scholar_citations : m.citations),
    h_index: (useScholar ? m.scholar_h_index : m.h_index),
    i10_index: (useScholar ? m.scholar_i10_index : m.i10_index),
    tiktok_followers: m.tiktok_followers, tiktok_likes: m.tiktok_likes,
    grants_count: m.grants_count, grants_active: m.grants_active,
    grants_rm_m: 'RM' + (m.grants_total_rm / 1e6).toFixed(2) + 'M',
    grants_rm_j: 'RM' + (m.grants_total_rm / 1e6).toFixed(2) + 'J',
    citations_source: useScholar ? 'Google Scholar' : 'OpenAlex',
    updated: (() => { try { return new Date(m.updated + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return m.updated; } })()
  };
  els.forEach((el) => {
    const k = el.dataset.metric, v = val[k];
    if (v === undefined || v === null) return;
    el.textContent = typeof v === 'number' ? v.toLocaleString('en-US') : v;
  });
})();

/* ---------- video TikTok (klik untuk main) ---------- */
(async () => {
  const box = $('#video-list');
  if (!box) return;
  const data = await getJSON('/data/videos.json');
  if (!data) return;
  const n = parseInt(box.dataset.count || '4', 10);
  const play = '<svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="27" fill="rgba(255,255,255,.14)" stroke="rgba(255,255,255,.5)"/><path d="M23 18v20l16-10z" fill="#fff"/></svg>';
  box.innerHTML = data.videos.slice(0, n).map((v) => {
    const id = (v.url.match(/video\/(\d+)/) || [])[1];
    return `<article class="video lift">
      <div class="video-frame" data-id="${esc(id)}">
        <button class="video-play" type="button" aria-label="${EN ? 'Play video' : 'Main video'}: ${esc(v.title)}">${play}<span>${EN ? 'Play here' : 'Main di sini'}</span></button>
      </div>
      <div class="video-meta"><b>${esc(v.title)}</b><span>${esc(v.views)} ${EN ? 'views' : 'tontonan'} · <a href="${esc(v.url)}" style="color:#C9D6D9" target="_blank" rel="noopener">${EN ? 'open on TikTok' : 'buka di TikTok'}</a></span></div>
    </article>`;
  }).join('');
  $$('.video-frame', box).forEach((f) => {
    $('.video-play', f).addEventListener('click', () => {
      if (!f.dataset.id) return;
      f.innerHTML = `<iframe src="https://www.tiktok.com/embed/v2/${f.dataset.id}" title="Video TikTok Dr J" allow="encrypted-media; fullscreen" loading="lazy"></iframe>`;
    });
  });
})();

/* ---------- senarai catatan ---------- */
(async () => {
  const box = $('#post-list');
  if (!box) return;
  const data = await getJSON('/data/posts.json');
  if (!data) return;
  const n = parseInt(box.dataset.count || '99', 10);
  const fmt = (d) => { try { return new Date(d + 'T00:00:00').toLocaleDateString(EN ? 'en-GB' : 'ms-MY', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return d; } };
  box.innerHTML = data.posts.slice(0, n).map((p) => `<a class="post-row" href="${base}${esc(p.url)}">
      <span class="tag">${esc(p.tag)}</span><span class="title">${esc(p.title)}</span><span class="date">${esc(fmt(p.date))}</span></a>`).join('');
})();

/* ---------- senarai penuh publikasi (laman research) ---------- */
(async () => {
  const box = $('#pub-list');
  if (!box) return;
  const data = await getJSON('/data/publications.json');
  if (!data) return;
  const works = data.works.slice().sort((a, b) => (b.year - a.year) || ((b.cites || 0) - (a.cites || 0)));
  const count = $('#pub-count');
  let topic = 'all', showAll = false;
  const render = () => {
    const list = works.filter((w) => topic === 'all' || topic.split(' ').includes(w.topic));
    const shown = showAll ? list : list.slice(0, 8);
    box.innerHTML = shown.map((w) => {
      const link = w.doi ? `https://doi.org/${w.doi}` : `https://scholar.google.com/scholar?q=${encodeURIComponent(w.title)}`;
      const cites = w.cites ? ` · ${w.cites} citation${w.cites === 1 ? '' : 's'}` : '';
      return `<div class="pub"><span class="pub-year">${w.year}</span><div class="pub-body"><b>${esc(w.title)}</b>
        <span><em>${esc(w.venue || '')}</em>${cites} · <a href="${link}" target="_blank" rel="noopener">${w.doi ? 'DOI' : 'Find'}</a></span></div></div>`;
    }).join('');
    if (count) count.textContent = `${list.length} listed here`;
    const more = $('#pub-more');
    if (more) { more.hidden = list.length <= 8; more.textContent = showAll ? 'Show fewer' : `Show all ${list.length}`; }
  };
  $$('.filter').forEach((b) => b.addEventListener('click', () => {
    topic = b.dataset.topic; showAll = false;
    $$('.filter').forEach((x) => x.setAttribute('aria-pressed', x === b));
    render();
  }));
  $('#pub-more')?.addEventListener('click', () => { showAll = !showAll; render(); });
  render();
})();

/* ---------- borang langganan (Kit) ---------- */
(() => {
  $$('form[data-newsletter]').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = $('.form-msg', form), email = $('input[type=email]', form).value.trim();
      const say = (t) => { if (msg) { msg.textContent = t; msg.hidden = false; } };
      if (!CONFIG.KIT_FORM_ID) {
        // Belum ada akaun Kit: hantar permintaan langganan terus ke e-mel Dr J supaya tiada yang hilang.
        const subj = encodeURIComponent(EN ? 'Subscribe to Surat Dr J' : 'Langgan Surat Dr J');
        const body = encodeURIComponent((EN ? 'Please add this address to Surat Dr J: ' : 'Sila masukkan e-mel ini ke senarai Surat Dr J: ') + email);
        window.location.href = `mailto:jahwarhar@upnm.edu.my?cc=jahwarharizuan%40gmail.com&subject=${subj}&body=${body}`;
        say(EN ? 'Your email app will open. Press Send to finish subscribing.' : 'Aplikasi e-mel anda akan dibuka. Tekan Hantar untuk melengkapkan langganan.');
        return;
      }
      try {
        const r = await fetch(`https://app.kit.com/forms/${CONFIG.KIT_FORM_ID}/subscriptions`, {
          method: 'POST', headers: { 'Accept': 'application/json' }, body: new URLSearchParams({ email_address: email })
        });
        say(r.ok ? (EN ? 'Thank you! Please check your email to confirm.' : 'Terima kasih! Sila semak e-mel anda untuk mengesahkan langganan.') : (EN ? 'Sorry, something went wrong. Please try again.' : 'Maaf, ada masalah. Cuba lagi sebentar.'));
        if (r.ok) form.reset();
      } catch (err) { say(EN ? 'Sorry, connection problem. Please try again.' : 'Maaf, ada masalah sambungan. Cuba lagi sebentar.'); }
    });
  });
})();

/* tahun semasa di footer */
$$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

/* ---------- animasi: muncul semasa skrol ---------- */
(() => {
  if (reduceMotion() || !('IntersectionObserver' in window)) return;
  const sel = '.card, .path, .svc, .stat, .pub, .step, .tl, .kp, .hl-item, .flow-step, .video, .gallery figure, .evo figure, .section .h2, .platform, .newsletter, .cta-box';
  const vh = window.innerHeight;
  const els = $$(sel).filter((el) => !el.closest('.r-hero, .hero') && el.getBoundingClientRect().top > vh * 0.92);
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  els.forEach((el) => {
    const sibs = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.matches(sel)) : [];
    const k = Math.max(0, sibs.indexOf(el));
    el.style.transitionDelay = `${Math.min(k, 4) * 80}ms`;
    el.classList.add('reveal');
    io.observe(el);
  });
})();

/* ---------- animasi: angka mengira naik ---------- */
(async () => {
  if (reduceMotion() || !('IntersectionObserver' in window)) return;
  try { await window.__metrics; } catch (e) {}
  const nums = $$('.stats .stat > b');
  const run = (el) => {
    const txt = el.textContent.trim();
    const m = txt.match(/^([^0-9]*)([0-9][0-9,]*\.?[0-9]*)(.*)$/);
    if (!m) return;
    const pre = m[1], raw = m[2], post = m[3];
    const target = parseFloat(raw.replace(/,/g, ''));
    const dec = (raw.split('.')[1] || '').length, comma = raw.includes(',');
    const fmt = (v) => { const s = v.toFixed(dec); return comma ? Number(s).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) : s; };
    const t0 = performance.now(), dur = 1200;
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + fmt(target * e) + post;
      if (p < 1) requestAnimationFrame(step); else el.textContent = txt;
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
  }, { threshold: 0.4 });
  nums.forEach((el) => io.observe(el));
})();

/* ---- Ask Dr J: soal jawab yang diluluskan ---- */
(function () {
  const list = document.getElementById('qa-list');
  const btn = document.getElementById('ask-btn');
  if (btn && btn.dataset.form) btn.href = btn.dataset.form;
  if (!list) return;
  function parseCSV(text) {
    const rows = []; let row = [], cell = '', q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
      else if (c === '"') q = true;
      else if (c === ',') { row.push(cell); cell = ''; }
      else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
      else if (c !== '\r') cell += c;
    }
    if (cell || row.length) { row.push(cell); rows.push(row); }
    return rows;
  }
  function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function render(items) {
    items = items.filter(x => x.question && x.answer);
    if (!items.length) return;
    list.textContent = '';
    items.forEach(x => {
      const card = el('article', 'qa-item');
      const qn = (x.name || '').trim() || 'Anonymous student';
      const q = el('div', 'qa-q');
      q.append(el('span', 'qa-av', (x.name || '').trim() ? qn[0].toUpperCase() : '?'));
      const qb = el('div'); const meta = el('div', 'qa-meta'); meta.append(el('b', '', qn));
      if (x.topic) meta.append(el('span', 'chip', x.topic));
      if (x.date) meta.append(el('span', '', x.date));
      qb.append(meta, el('p', 'qa-text', x.question)); q.append(qb);
      const a = el('div', 'qa-a');
      a.append(el('span', 'qa-av', 'J'));
      const ab = el('div'); const am = el('div', 'qa-meta'); am.append(el('b', '', 'Dr J'));
      ab.append(am, el('p', 'qa-text', x.answer)); a.append(ab);
      card.append(q, a); list.append(card);
    });
  }
  function fmtDate(s) {
    const m = String(s || '').match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
    if (!m) return String(s || '').split(' ')[0];
    const mon = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return m[1] + ' ' + (mon[+m[2] - 1] || m[2]) + ' ' + m[3];
  }
  const csv = list.dataset.csv, json = list.dataset.json;
  if (csv) {
    fetch(csv).then(r => r.text()).then(t => {
      const rows = parseCSV(t).slice(1);
      render(rows.map(r => ({ date: fmtDate(r[0]), topic: r[1], question: r[2], name: r[3], answer: r[4] })));
    }).catch(() => {});
  } else if (json) {
    fetch(json).then(r => r.json()).then(render).catch(() => {});
  }
})();

/* ---- Galeri hitam putih: berwarna bila ditatal di telefon ---- */
(function () {
  if (!('IntersectionObserver' in window) || !matchMedia('(hover: none)').matches) return;
  const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('in', e.isIntersecting)), { rootMargin: '-35% 0px -35% 0px' });
  document.querySelectorAll('.bw-item').forEach(el => io.observe(el));
})();
