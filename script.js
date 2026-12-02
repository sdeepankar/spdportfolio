(() => {
  'use strict';
  const root = document.documentElement;
  root.classList.replace('no-js', 'js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const theme = document.querySelector('#theme');
  let saved;
  try { saved = localStorage.getItem('spd-theme'); } catch (_) {}
  const setTheme = value => {
    root.dataset.theme = value;
    if (theme) {
      const label = `Switch to ${value === 'light' ? 'dark' : 'light'} theme`;
      theme.setAttribute('aria-label', label); theme.title = label;
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', value === 'light' ? '#f8f8f8' : '#000000');
  };
  setTheme(saved === 'light' ? 'light' : 'dark');
  theme?.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    setTheme(next); try { localStorage.setItem('spd-theme', next); } catch (_) {}
  });
  const menu = document.querySelector('#menu-toggle');
  const nav = document.querySelector('#nav-links');
  function closeMenu() { menu?.setAttribute('aria-expanded', 'false'); menu?.setAttribute('aria-label', 'Open menu'); nav?.classList.remove('open'); }
  menu?.addEventListener('click', () => {
    if (menu.getAttribute('aria-expanded') === 'true') closeMenu();
    else { menu.setAttribute('aria-expanded', 'true'); menu.setAttribute('aria-label', 'Close menu'); nav.classList.add('open'); }
  });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); } });
  matchMedia('(min-width: 761px)').addEventListener('change', closeMenu);
  const reveal = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce.matches) {
    const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }); }, {threshold: .08});
    reveal.forEach(el => observer.observe(el));
  } else reveal.forEach(el => el.classList.add('visible'));
  const tagline = document.querySelector('#tagline');
  let words = [];
  if (tagline && !reduce.matches) {
    [...tagline.childNodes].forEach(node => {
      if (node.nodeType !== Node.TEXT_NODE) return;
      const frag = document.createDocumentFragment();
      node.textContent.trim().split(/\s+/).forEach((word, i) => {
        if (i) frag.append(' ');
        const span = document.createElement('span'); span.className = 'word'; span.textContent = word; frag.append(span); words.push(span);
      });
      node.replaceWith(frag);
    });
  }
  const progress = document.querySelector('#progress');
  const links = [...document.querySelectorAll('#nav-links a')];
  const sections = links.map(link => document.querySelector(link.hash)).filter(Boolean);
  let queued = false;
  function onFrame() {
    queued = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0})`;
    let active = sections[0]?.id;
    sections.forEach(s => { if (s.getBoundingClientRect().top <= innerHeight * .36) active = s.id; });
    if (max > 0 && scrollY >= max - 4) active = sections.at(-1)?.id;
    links.forEach(link => { if (link.hash === '#' + active) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); });
    if (tagline && words.length) {
      const y = tagline.getBoundingClientRect().top;
      const fraction = Math.max(0, Math.min(1, (innerHeight * .88 - y) / (innerHeight * .43)));
      words.forEach((word, i) => { if (fraction >= (i + 1) / words.length || reduce.matches) word.classList.add('lit'); });
    }
  }
  function scheduleFrame() { if (!queued) { queued = true; requestAnimationFrame(onFrame); } }
  addEventListener('scroll', scheduleFrame, {passive:true}); addEventListener('resize', scheduleFrame, {passive:true}); scheduleFrame();
  const filters = [...document.querySelectorAll('.filter')];
  const cards = [...document.querySelectorAll('.skill-card')];
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(b => { const active = b === button; b.classList.toggle('active', active); b.setAttribute('aria-pressed', String(active)); });
    cards.forEach(card => { const show = button.dataset.filter === 'all' || card.dataset.category.split(' ').includes(button.dataset.filter); card.hidden = !show; if (show) card.classList.add('visible'); });
    scheduleFrame();
  }));
  document.querySelector('#copy-email')?.addEventListener('click', async () => {
    const status = document.querySelector('#copy-status');
    try { await navigator.clipboard.writeText('swaimprabhadwivedi168@gmail.com'); status.textContent = 'Email copied.'; }
    catch (_) { status.textContent = 'Copy manually: swaimprabhadwivedi168@gmail.com'; }
  });
  const year = document.querySelector('#year'); if (year) year.textContent = new Date().getFullYear();
})();
