/* I4SAFE site behaviour. No dependencies. */
(() => {
  const d = document;
  const $ = (s, el = d) => el.querySelector(s);
  const $$ = (s, el = d) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  d.documentElement.classList.add('js');
  d.body.classList.add('js');

  /* sticky header state */
  const header = $('[data-header]');
  const onScroll = () => header && header.classList.toggle('scrolled', scrollY > 12);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* dropdowns: click + keyboard, hover handled by CSS */
  $$('.dd-toggle').forEach((btn) => {
    const li = btn.parentElement;
    btn.addEventListener('click', () => {
      const open = !li.classList.contains('open');
      $$('.has-dd.open').forEach((o) => { o.classList.remove('open'); $('.dd-toggle', o).setAttribute('aria-expanded', 'false'); });
      li.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
  });
  d.addEventListener('click', (e) => {
    if (!e.target.closest('.has-dd')) $$('.has-dd.open').forEach((o) => { o.classList.remove('open'); $('.dd-toggle', o).setAttribute('aria-expanded', 'false'); });
  });
  d.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    $$('.has-dd.open').forEach((o) => { o.classList.remove('open'); const b = $('.dd-toggle', o); b.setAttribute('aria-expanded', 'false'); b.focus(); });
    closeMenu(); closeSearch(); closeLightbox();
  });

  /* focus trap helper for overlays */
  const trap = (el) => (e) => {
    if (e.key !== 'Tab') return;
    const f = $$('a[href], button:not([disabled]), input, summary, select, textarea', el).filter((x) => x.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && d.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); }
  };

  /* mobile menu */
  const menu = $('#mobile-menu');
  const openBtn = $('[data-menu-open]');
  const menuTrap = menu && trap(menu);
  function openMenu() {
    if (!menu) return;
    menu.hidden = false; menu.classList.add('open'); d.body.style.overflow = 'hidden';
    openBtn.setAttribute('aria-expanded', 'true');
    menu.addEventListener('keydown', menuTrap);
    $('[data-menu-close]', menu).focus();
  }
  function closeMenu() {
    if (!menu || menu.hidden) return;
    menu.hidden = true; menu.classList.remove('open'); d.body.style.overflow = '';
    openBtn.setAttribute('aria-expanded', 'false');
    menu.removeEventListener('keydown', menuTrap);
    openBtn.focus();
  }
  openBtn && openBtn.addEventListener('click', openMenu);
  menu && $('[data-menu-close]', menu).addEventListener('click', closeMenu);
  addEventListener('resize', () => { if (innerWidth > 1100) closeMenu(); });

  /* search */
  const so = $('[data-search]');
  const sInput = so && $('[data-search-input]', so);
  const sResults = so && $('[data-search-results]', so);
  let index = null;
  const searchTrap = so && trap(so);
  async function openSearch() {
    so.hidden = false; d.body.style.overflow = 'hidden'; sInput.focus();
    so.addEventListener('keydown', searchTrap);
    if (!index) {
      try { index = await (await fetch('/search-index.json')).json(); } catch { index = []; }
      render('');
    }
  }
  function closeSearch() { if (!so || so.hidden) return; so.hidden = true; d.body.style.overflow = ''; so.removeEventListener('keydown', searchTrap); }
  function render(q) {
    q = q.trim().toLowerCase();
    const terms = q.split(/\s+/).filter(Boolean);
    const hits = (index || []).map((it) => {
      const hay = (it.title + ' ' + it.text).toLowerCase();
      let score = 0;
      for (const t of terms) { if (!hay.includes(t)) return null; score += it.title.toLowerCase().includes(t) ? 3 : 1; }
      return { it, score };
    }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 8);
    sResults.innerHTML = hits.length
      ? hits.map(({ it }) => `<li><a href="${it.url}"><strong>${it.title}</strong><small>${it.type} · ${it.text.slice(0, 90)}…</small></a></li>`).join('')
      : `<li class="empty">${q ? 'No results for “' + q.replace(/</g, '&lt;') + '”. Try “trafficking”, “youth” or “Osogbo”.' : 'Start typing to search.'}</li>`;
  }
  if (so) {
    $$('[data-search-open]').forEach((b) => b.addEventListener('click', openSearch));
    $('[data-search-close]', so).addEventListener('click', closeSearch);
    so.addEventListener('click', (e) => { if (e.target === so) closeSearch(); });
    sInput.addEventListener('input', () => render(sInput.value));
  }

  /* scroll reveal */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else reveals.forEach((el) => el.classList.add('in'));

  /* counters */
  const counters = $$('[data-count]');
  const runCount = (el) => {
    const end = +el.dataset.count; const plain = el.dataset.plain === '1';
    const fmt = (n) => (plain ? String(n) : n.toLocaleString('en-GB'));
    if (reduce) { el.textContent = fmt(end); return; }
    const start = plain ? Math.max(0, end - 30) : 0; const t0 = performance.now(); const dur = 1600;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur); const e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(start + (end - start) * e));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window) {
    const cio = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { runCount(en.target); cio.unobserve(en.target); } }), { threshold: 0.6 });
    counters.forEach((c) => cio.observe(c));
  }

  /* FAQ accordion with smooth height transition */
  $$('.faq-q').forEach((q) => {
    const panel = d.getElementById(q.getAttribute('aria-controls'));
    q.addEventListener('click', () => {
      const open = q.getAttribute('aria-expanded') === 'true';
      q.setAttribute('aria-expanded', String(!open));
      if (open) {
        panel.classList.add('closing');
        setTimeout(() => { panel.hidden = true; panel.classList.remove('closing'); }, reduce ? 0 : 420);
      } else {
        panel.classList.add('opening'); panel.hidden = false;
        requestAnimationFrame(() => requestAnimationFrame(() => panel.classList.remove('opening')));
      }
    });
  });

  /* carousel (scroll-snap with buttons + dots) */
  $$('[data-carousel]').forEach((car) => {
    const track = $('.car-track', car);
    const slides = $$('.car-track > *', car);
    const root = car.closest('section');
    const prev = $('[data-car-prev]', root), next = $('[data-car-next]', root), dotsWrap = $('[data-car-dots]', root);
    const dots = slides.map((_, i) => {
      const b = d.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', `Go to story ${i + 1}`);
      b.addEventListener('click', () => go(i)); dotsWrap && dotsWrap.appendChild(b); return b;
    });
    const current = () => { const x = track.scrollLeft; let best = 0, bd = Infinity; slides.forEach((s, i) => { const dd = Math.abs(s.offsetLeft - track.offsetLeft - x); if (dd < bd) { bd = dd; best = i; } }); return best; };
    const go = (i) => track.scrollTo({ left: slides[Math.max(0, Math.min(slides.length - 1, i))].offsetLeft - track.offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
    const sync = () => {
      const c = current();
      dots.forEach((b, i) => b.setAttribute('aria-current', String(i === c)));
      if (prev) prev.disabled = track.scrollLeft < 8;
      if (next) next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
    };
    prev && prev.addEventListener('click', () => go(current() - 1));
    next && next.addEventListener('click', () => go(current() + 1));
    track.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
    track.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') go(current() + 1); if (e.key === 'ArrowLeft') go(current() - 1); });
    track.tabIndex = 0;
    sync();
  });

  /* gallery lightbox */
  const lb = $('[data-lightbox]');
  let lbItems = [], lbIndex = 0, lbReturn = null;
  const lbTrap = lb && trap(lb);
  function showLb(i) {
    lbIndex = (i + lbItems.length) % lbItems.length;
    const a = lbItems[lbIndex];
    const img = $('img', lb);
    img.src = a.getAttribute('href'); img.alt = a.dataset.alt || '';
    $('figcaption', lb).textContent = `${a.dataset.alt || ''} (${lbIndex + 1} of ${lbItems.length})`;
  }
  function closeLightbox() { if (!lb || lb.hidden) return; lb.hidden = true; d.body.style.overflow = ''; lb.removeEventListener('keydown', lbTrap); lbReturn && lbReturn.focus(); }
  if (lb) {
    lbItems = $$('[data-lb]');
    lbItems.forEach((a, i) => a.addEventListener('click', (e) => {
      e.preventDefault(); lbReturn = a; lb.hidden = false; d.body.style.overflow = 'hidden'; showLb(i);
      lb.addEventListener('keydown', lbTrap); $('.lb-close', lb).focus();
    }));
    $('.lb-close', lb).addEventListener('click', closeLightbox);
    $('.lb-prev', lb).addEventListener('click', () => showLb(lbIndex - 1));
    $('.lb-next', lb).addEventListener('click', () => showLb(lbIndex + 1));
    lb.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') showLb(lbIndex - 1); if (e.key === 'ArrowRight') showLb(lbIndex + 1); });
    lb.addEventListener('click', (e) => { if (e.target === lb || e.target.tagName === 'FIGURE') closeLightbox(); });
  }

  /* project filter */
  const fb = $('[data-filter]');
  if (fb) {
    const cards = $$('[data-cat]');
    fb.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      $$('button', fb).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const f = b.dataset.f;
      cards.forEach((c) => { c.hidden = f !== 'all' && !c.dataset.cat.split(' ').includes(f); });
      const live = $('[data-filter-count]'); if (live) live.textContent = `${cards.filter((c) => !c.hidden).length} projects shown`;
    });
  }

  /* share: copy link */
  $$('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(location.href); b.setAttribute('aria-label', 'Link copied'); b.title = 'Link copied'; } catch {}
  }));

  /* prefill selects from query string (?reason=donate, ?interest=youth, ?focus=slug) */
  const qs = new URLSearchParams(location.search);
  [['reason', 'reason'], ['interest', 'interest'], ['focus', 'focus']].forEach(([param, name]) => {
    const v = qs.get(param); if (!v) return;
    $$(`select[name="${name}"]`).forEach((s) => { if ([...s.options].some((o) => o.value === v)) s.value = v; });
  });

  /* forms: validate, submit to /api/submit, show real result */
  const messages = {
    valueMissing: 'This field is required.',
    typeMismatch: 'Please enter a valid email address.',
    patternMismatch: 'Please check the format.',
    tooShort: 'Please add a little more detail.',
  };
  function validate(form) {
    let ok = true, firstBad = null;
    $$('input, select, textarea', form).forEach((f) => {
      if (f.classList.contains('hp') || f.type === 'hidden') return;
      const field = f.closest('.field'); const err = field && $('.err', field);
      let msg = '';
      if (!f.checkValidity()) { const v = f.validity; msg = Object.keys(messages).find((k) => v[k]) ? messages[Object.keys(messages).find((k) => v[k])] : 'Please check this field.'; }
      if (f.type === 'date' && f.value && f.min && f.value < f.min) msg = 'Please choose a future date.';
      if (field) field.classList.toggle('invalid', !!msg);
      if (err) err.textContent = msg;
      f.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (msg) { ok = false; firstBad = firstBad || f; }
    });
    if (firstBad) firstBad.focus();
    return ok;
  }
  $$('form[data-form]').forEach((form) => {
    form.setAttribute('novalidate', '');
    $$('input, select, textarea', form).forEach((f) => f.addEventListener('blur', () => {
      if (!f.value) return; const field = f.closest('.field'); if (!field) return;
      const bad = !f.checkValidity(); field.classList.toggle('invalid', bad);
      const err = $('.err', field); if (err) err.textContent = bad ? 'Please check this field.' : '';
    }));
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const status = $('.form-status', form);
      status.textContent = ''; status.className = 'form-status';
      if (!validate(form)) { status.textContent = 'Please correct the highlighted fields.'; status.classList.add('bad'); return; }
      const btn = $('button[type="submit"]', form);
      btn.disabled = true; btn.classList.add('loading');
      if (!$('.spinner', btn)) { const sp = d.createElement('span'); sp.className = 'spinner'; $('.btn-ic', btn)?.appendChild(sp); }
      const data = Object.fromEntries(new FormData(form).entries());
      data.formType = form.dataset.form; data.page = location.pathname;
      try {
        const res = await fetch('/api/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
        const out = await res.json().catch(() => ({}));
        if (!res.ok || !out.ok) throw new Error(out.error || 'We could not send your message right now.');
        const success = form.nextElementSibling && form.nextElementSibling.matches('.form-success') ? form.nextElementSibling : null;
        if (success) { form.hidden = true; success.hidden = false; success.focus(); }
        else { status.textContent = out.message || 'Thank you. You are subscribed.'; status.classList.add('ok'); form.reset(); }
      } catch (err) {
        status.innerHTML = `${err.message} Please email <a href="mailto:contact@i4safemsj.net">contact@i4safemsj.net</a> or call <a href="tel:+2348034413230">+234 803 441 3230</a>.`;
        status.classList.add('bad');
      } finally { btn.disabled = false; btn.classList.remove('loading'); }
    });
  });
  /* earliest date for appointment = tomorrow */
  $$('input[type="date"][data-min-tomorrow]').forEach((i) => { const t = new Date(Date.now() + 864e5); i.min = t.toISOString().slice(0, 10); });

  /* back to top + year */
  $$('[data-to-top]').forEach((b) => b.addEventListener('click', () => { scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); $('#main')?.focus?.(); }));
  $$('[data-year]').forEach((y) => (y.textContent = new Date().getFullYear()));
})();
