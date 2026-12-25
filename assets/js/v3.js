/* jahwarhar.com v3: motion & effects in plain JavaScript (no animation library). */
(function () {
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const ease = t => 1 - Math.pow(1 - t, 4);
  const inView = (el, fn, amount) => {
    if (!('IntersectionObserver' in window)) { fn(); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.disconnect(); fn(); } }), { threshold: amount || 0.1 });
    io.observe(el);
  };
  const rise = (el, delay, dist, dur, blur) => {
    if (!el.animate) { el.style.opacity = 1; return; }
    const from = { opacity: 0, transform: `translateY(${dist}px)` }, to = { opacity: 1, transform: 'none' };
    if (blur) { from.filter = 'blur(8px)'; to.filter = 'blur(0px)'; }
    el.animate([from, to], { duration: dur, delay, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' })
      .finished.then(() => { el.style.opacity = ''; }).catch(() => { el.style.opacity = ''; });
  };

  // 1. Hero name: words rise in one after another.
  const h1 = document.querySelector('.r-hero h1');
  if (h1 && !reduce && !h1.querySelector('*')) {
    const words = h1.textContent.trim().split(/\s+/);
    h1.textContent = '';
    words.forEach((w, i) => { const s = document.createElement('span'); s.className = 'v3-word'; s.textContent = w; h1.append(s); if (i < words.length - 1) h1.append(' '); });
    $$('.v3-word', h1).forEach((s, i) => rise(s, i * 70, 18, 700, true));
  }

  // 2. Number ticker on the impact figures. The real figure stays until the stat is on screen.
  if (!reduce) {
    $$('.stat b').forEach(b => {
      const raw = b.textContent.trim();
      const m = raw.match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/);
      if (!m) return;
      const [, pre, num, post] = m, target = parseFloat(num.replace(/,/g, '')), dec = (num.split('.')[1] || '').length, comma = num.includes(',');
      const fmt = v => pre + (comma ? Math.round(v).toLocaleString('en-US') : v.toFixed(dec)) + post;
      inView(b, () => {
        b.style.minWidth = b.offsetWidth + 'px';
        const t0 = performance.now(), dur = 1400;
        const step = now => { const t = Math.min(1, (now - t0) / dur); b.textContent = t < 1 ? fmt(target * ease(t)) : raw; if (t < 1) requestAnimationFrame(step); };
        requestAnimationFrame(step);
        setTimeout(() => { b.textContent = raw; }, 1800);
      }, 0.3);
    });
  }

  // 3. Affiliations become a slow marquee.
  const list = document.querySelector('.affil-list');
  if (list && !reduce) {
    const wrap = document.createElement('div'); wrap.className = 'v3-marquee';
    list.parentNode.insertBefore(wrap, list); wrap.append(list);
    $$('span', list).forEach(s => { const c = s.cloneNode(true); c.setAttribute('aria-hidden', 'true'); list.append(c); });
  }

  // 4. Card spotlight follows the mouse.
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
  if (!reduce && 'IntersectionObserver' in window) {
    $$('.grid, .paths, .sectors, .bw-grid, .stats').forEach(g => {
      const kids = Array.from(g.children);
      kids.forEach(k => { k.style.opacity = 0; });
      inView(g, () => kids.forEach((k, i) => rise(k, i * 60, 16, 600, false)), 0.15);
    });
  }
})();
