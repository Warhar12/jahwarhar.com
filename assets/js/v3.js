/* jahwarhar.com v3 — motion & effects, built on Motion (motion.dev, MIT, vendored). */
(function () {
  const M = window.Motion;
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  // 1. Hero name: words rise in with a spring (Magic UI "text animate").
  const h1 = document.querySelector('.r-hero h1');
  if (h1 && M && !reduce && !h1.querySelector('*')) {
    const words = h1.textContent.trim().split(/\s+/);
    h1.textContent = '';
    words.forEach((w, i) => { const s = document.createElement('span'); s.className = 'v3-word'; s.textContent = w; h1.append(s); if (i < words.length - 1) h1.append(' '); });
    M.animate($$('.v3-word', h1), { opacity: [0, 1], y: [18, 0], filter: ['blur(8px)', 'blur(0px)'] },
      { delay: M.stagger(0.07), type: 'spring', stiffness: 140, damping: 18 });
  }

  // 2. Number ticker on the impact figures (Magic UI "number ticker").
  if (M && !reduce) {
    $$('.stat b').forEach(b => {
      const raw = b.textContent.trim();
      const m = raw.match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/);
      if (!m) return;
      const [, pre, num, post] = m, target = parseFloat(num.replace(/,/g, '')), dec = (num.split('.')[1] || '').length, comma = num.includes(',');
      const fmt = v => pre + (comma ? Math.round(v).toLocaleString('en-US') : v.toFixed(dec)) + post;
      // The real figure stays until the stat is on screen, so nobody ever reads a 0.
      M.inView(b, () => {
        b.style.minWidth = b.offsetWidth + 'px';
        try { M.animate(0, target, { duration: 1.4, ease: [0.16, 1, 0.3, 1], onUpdate: v => { b.textContent = fmt(Math.min(target, Math.max(0, v))); }, onComplete: () => { b.textContent = raw; } }); }
        catch (e) { b.textContent = raw; }
        setTimeout(() => { b.textContent = raw; }, 1800);
      }, { amount: 0.3 });
    });
  }

  // 3. Affiliations become a slow marquee.
  const list = document.querySelector('.affil-list');
  if (list && !reduce) {
    const wrap = document.createElement('div'); wrap.className = 'v3-marquee';
    list.parentNode.insertBefore(wrap, list); wrap.append(list);
    $$('span', list).forEach(s => { const c = s.cloneNode(true); c.setAttribute('aria-hidden', 'true'); list.append(c); });
  }

  // 4. Card spotlight follows the mouse (Magic UI "magic card").
  if (matchMedia('(hover: hover)').matches) {
    document.addEventListener('pointermove', e => {
      const card = e.target.closest && e.target.closest('.card, .path, .svc');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }

  // 5. Grid children rise in one after another when they scroll into view.
  if (M && !reduce) {
    $$('.grid, .paths, .sectors, .bw-grid, .stats').forEach(g => {
      const kids = Array.from(g.children);
      kids.forEach(k => { k.style.opacity = 0; });
      M.inView(g, () => { M.animate(kids, { opacity: [0, 1], y: [16, 0] }, { delay: M.stagger(0.06), duration: 0.6, ease: [0.16, 1, 0.3, 1] }); }, { amount: 0.15 });
    });
  }
})();
