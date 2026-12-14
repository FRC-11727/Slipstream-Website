/* Slipstream 11727 — interactions. No dependencies. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* intro plays once per browser session */
  if (root.classList.contains('intro')) {
    try { sessionStorage.setItem('ss-intro', '1'); } catch (e) {}
    setTimeout(() => root.classList.remove('intro'), 2400);
  }

  /* ── header, lap bar, menu ─────────────────────────────── */
  const header = $('[data-header]');
  let lastY = scrollY;
  function onScrollHeader() {
    const y = scrollY;
    header.classList.toggle('is-top', y < 40);
    if (!root.classList.contains('menu-open')) header.classList.toggle('is-hidden', y > lastY && y > 260);
    lastY = y;
    const max = document.documentElement.scrollHeight - innerHeight;
    root.style.setProperty('--lap', max > 0 ? (y / max).toFixed(4) : 0);
  }

  const burger = $('[data-burger]'), menu = $('[data-menu]');
  function setMenu(open) {
    root.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.setAttribute('aria-hidden', !open);
    if (open) header.classList.remove('is-hidden');
  }
  burger.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
  addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  matchMedia('(min-width: 1101px)').addEventListener('change', (e) => e.matches && setMenu(false));

  /* dropdowns: hover and focus are CSS; this keeps aria in sync and handles touch */
  $$('.nav__group').forEach((g) => {
    const link = $('.nav__link', g);
    const set = (v) => { g.classList.toggle('is-open', v); link.setAttribute('aria-expanded', v); };
    g.addEventListener('mouseenter', () => link.setAttribute('aria-expanded', true));
    g.addEventListener('mouseleave', () => set(false));
    link.addEventListener('touchend', (e) => { if (!g.classList.contains('is-open')) { e.preventDefault(); set(true); } });
    g.addEventListener('focusout', (e) => !g.contains(e.relatedTarget) && set(false));
  });

  /* ── split headings into words ─────────────────────────── */
  function split(el) {
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) return frag.appendChild(document.createTextNode(' '));
            const w = document.createElement('span'); w.className = 'w';
            const inner = document.createElement('span'); inner.className = 'w__in'; inner.style.setProperty('--i', i++);
            inner.textContent = part; w.appendChild(inner); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    el.setAttribute('aria-label', el.textContent.trim());
    walk(el);
  }
  if (!reduce) $$('[data-split]').forEach(split);

  /* ── reveal on scroll ──────────────────────────────────── */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    }),
    { rootMargin: '0px 0px -12% 0px', threshold: 0.08 }
  );
  $$('[data-reveal], [data-split]').forEach((el) => io.observe(el));

  /* ── counters ──────────────────────────────────────────── */
  const cio = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    cio.unobserve(e.target);
    const el = e.target, to = +el.dataset.count;
    if (reduce) return;
    const dur = 900 + Math.min(900, to * 60), t0 = performance.now();
    (function tick(t) {
      const p = clamp((t - t0) / dur), eased = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(to * eased);
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }), { threshold: 0.6 });
  $$('[data-count]').forEach((el) => { if (!reduce) el.textContent = '0'; cio.observe(el); });

  /* ── accordion (core values) ───────────────────────────── */
  $$('[data-accordion]').forEach((list) => {
    const items = $$('.value', list);
    items.forEach((item) => $('button', item).addEventListener('click', () => {
      const open = !item.classList.contains('is-open');
      items.forEach((o) => { o.classList.remove('is-open'); $('button', o).setAttribute('aria-expanded', false); });
      if (open) { item.classList.add('is-open'); $('button', item).setAttribute('aria-expanded', true); }
    }));
  });

  /* ── scroll-linked pieces ──────────────────────────────── */
  const shifts = $$('[data-shift]');
  const hero = $('[data-hero]');
  const scrub = $('[data-scrub]');
  let scrubWords = [];
  if (scrub && !reduce) {
    scrub.innerHTML = scrub.textContent.trim().split(/\s+/).map((w) => `<span class="sw">${w}</span>`).join(' ');
    scrubWords = $$('.sw', scrub);
  }
  const parallax = $$('[data-parallax]');

  /* calendar: mouse position across photos, nodes, keys and swipes; scrolling stays on the page */
  const track = $('[data-track]');
  const tl = track && $('[data-tl]', track);
  const slides = tl ? $$('.tl__slide', tl) : [];
  const texts = tl ? $$('.tl__text', tl) : [];
  const nodes = tl ? $$('.tl__node', tl) : [];
  const rail = tl && $('.tl__rail', tl);
  const N = slides.length;
  let cur = -1;
  function setActive(i) {
    i = Math.max(0, Math.min(N - 1, i));
    if (i === cur) return;
    if (cur >= 0) { tl.style.setProperty('--sk', i > cur ? -6 : 6); clearTimeout(setActive.t); setActive.t = setTimeout(() => tl.style.setProperty('--sk', 0), 320); }
    cur = i;
    slides.forEach((s, k) => {
      const o = k - i;
      s.style.setProperty('--o', o);
      s.style.setProperty('--a', Math.min(Math.abs(o), 1));
      s.classList.toggle('is-active', o === 0);
      s.classList.toggle('is-near', Math.abs(o) === 1);
      s.setAttribute('aria-hidden', Math.abs(o) > 1 ? 'true' : 'false');
    });
    texts.forEach((t, k) => t.classList.toggle('is-active', k === i));
    nodes.forEach((n, k) => { n.classList.toggle('is-active', k === i); n.classList.toggle('is-passed', k <= i); });
    tl.style.setProperty('--p', N > 1 ? i / (N - 1) : 0);
    if (rail.scrollWidth > rail.clientWidth) {
      const left = nodes[i].getBoundingClientRect().left - rail.getBoundingClientRect().left + rail.scrollLeft;
      rail.scrollTo({ left: left - (rail.clientWidth - nodes[i].offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
    }
  }
  function goTo(i) {
    setActive(i);
  }
  if (tl) {
    setActive(0);
    const stage = $('.tl__stage', tl);
    stage.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const { left, width } = stage.getBoundingClientRect();
      goTo(Math.floor(clamp((e.clientX - left) / width) * N));
    });
    nodes.forEach((n) => n.addEventListener('click', () => goTo(+n.dataset.i)));
    slides.forEach((s) => s.addEventListener('click', () => { if (!s.classList.contains('is-active')) goTo(+s.dataset.i); }));
    let touch = null;
    stage.addEventListener('touchstart', (e) => { touch = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }, { passive: true });
    stage.addEventListener('touchend', (e) => {
      if (!touch) return;
      const dx = e.changedTouches[0].clientX - touch.x, dy = e.changedTouches[0].clientY - touch.y; touch = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) goTo(cur + (dx < 0 ? 1 : -1));
    });
    stage.addEventListener('touchcancel', () => { touch = null; });
    tl.tabIndex = 0;
    tl.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(cur + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(cur - 1); }
    });
  }

  let ticking = false;
  function frame() {
    ticking = false;
    onScrollHeader();
    const y = scrollY, vh = innerHeight;
    if (hero && !reduce && y < vh * 1.2) {
      shifts.forEach((el) => (el.style.transform = `translate3d(${(+el.dataset.shift * y * 0.22).toFixed(1)}px,0,0)`));
    }
    if (scrubWords.length) {
      const r = scrub.getBoundingClientRect();
      const p = clamp((vh * 0.82 - r.top) / (r.height + vh * 0.32));
      const n = Math.round(p * scrubWords.length);
      scrubWords.forEach((w, i) => w.classList.toggle('is-lit', i < n));
    }
    if (!reduce) parallax.forEach((img) => {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const off = (r.top + r.height / 2 - vh / 2) * -(+img.dataset.parallax);
      img.style.transform = `translate3d(0,${off.toFixed(1)}px,0)`;
    });
  }
  const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  addEventListener('load', queue);
  frame();

  /* ── magnetic buttons ──────────────────────────────────── */
  if (matchMedia('(hover: hover)').matches && !reduce) {
    $$('[data-magnet]').forEach((b) => {
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${((e.clientX - r.left) / r.width - 0.5) * 10}px, ${((e.clientY - r.top) / r.height - 0.5) * 8}px)`;
      });
      b.addEventListener('pointerleave', () => (b.style.transform = ''));
    });
  }

  /* ── gallery lightbox ──────────────────────────────────── */
  const items = $$('[data-gallery] [data-full]');
  if (items.length && 'showModal' in HTMLDialogElement.prototype) {
    const dlg = document.createElement('dialog');
    dlg.className = 'lightbox';
    dlg.innerHTML = '<button type="button" autofocus>Close ✕</button><img alt="">';
    document.body.appendChild(dlg);
    const img = $('img', dlg);
    let idx = 0;
    const show = (i) => {
      idx = (i + items.length) % items.length;
      const clone = img.cloneNode(); // restart the wipe animation
      clone.src = items[idx].dataset.full; clone.alt = $('img', items[idx]).alt;
      img.replaceWith(clone);
    };
    items.forEach((b, i) => b.addEventListener('click', () => { show(i); dlg.showModal(); }));
    dlg.addEventListener('click', (e) => { if (e.target.tagName !== 'IMG') dlg.close(); });
    dlg.addEventListener('keydown', (e) => {
      const cur = items.findIndex((b) => b.dataset.full === $('img', dlg).getAttribute('src'));
      if (e.key === 'ArrowRight') show(cur + 1);
      if (e.key === 'ArrowLeft') show(cur - 1);
    });
  }

  /* ── copy hex (brand page) ─────────────────────────────── */
  $$('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); } catch (e) { return; }
    const em = $('em', b); em.textContent = 'Copied'; b.classList.add('is-copied');
    setTimeout(() => { em.textContent = 'Copy'; b.classList.remove('is-copied'); }, 1400);
  }));
})();
