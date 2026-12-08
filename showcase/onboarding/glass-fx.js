// Aladin liquid glass effects for the setup guide and the settings panel (styles in glass.css):
// - an aurora behind the glass (the panel's frame, or the guide's page),
// - a soft light on glass that follows the pointer (--mx, --my),
// - a ripple from where a button is pressed,
// - one lit pill in the panel's sidebar that glides to the current page.
// Purely visual: it never changes what the pages do, and it stays still when the system asks for reduced motion.
(() => {
  'use strict';
  const REDUCED = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const still = () => !!REDUCED?.matches;

  // ---------- aurora ----------
  function aurora(host) {
    if (!host || host.querySelector(':scope > .aurora')) return;
    const a = document.createElement('div');
    a.className = 'aurora';
    a.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 4; i++) a.appendChild(document.createElement('i'));
    host.prepend(a);
  }

  // ---------- pointer sheen ----------
  const GLASS = '.px, .btn, .navi';
  let pending = null, raf = 0;
  function sheen() {
    raf = 0;
    const e = pending;
    if (!e) return;
    const t = e.target instanceof Element ? e.target.closest(GLASS) : null;
    if (!t) return;
    const r = t.getBoundingClientRect();
    t.style.setProperty('--mx', `${Math.round(e.clientX - r.left)}px`);
    t.style.setProperty('--my', `${Math.round(e.clientY - r.top)}px`);
  }
  document.addEventListener('pointermove', (e) => { pending = e; if (!raf) raf = requestAnimationFrame(sheen); }, { passive: true });

  // ---------- press ripple ----------
  const PRESS = '.btn, .chord, .prov, .looktile, .navi, .switch';
  document.addEventListener('pointerdown', (e) => {
    if (still() || e.button !== 0) return;
    const t = e.target instanceof Element ? e.target.closest(PRESS) : null;
    if (!t || t.disabled) return;
    const r = t.getBoundingClientRect();
    const dot = document.createElement('i');
    dot.className = 'gfx-ripple';
    dot.setAttribute('aria-hidden', 'true');
    dot.style.left = `${e.clientX - r.left}px`;
    dot.style.top = `${e.clientY - r.top}px`;
    // Big enough to reach the far corner from where it was pressed (the dot starts 12 px wide).
    dot.style.setProperty('--rs', String(Math.ceil((Math.hypot(r.width, r.height) * 2) / 12)));
    t.appendChild(dot);
    dot.addEventListener('animationend', () => dot.remove(), { once: true });
    setTimeout(() => dot.remove(), 1200);
  }, { passive: true });

  // ---------- the sidebar's gliding pill ----------
  function pill(nav) {
    if (!nav || nav.querySelector(':scope > .nav-pill')) return;
    const p = document.createElement('li');
    p.className = 'nav-pill';
    p.setAttribute('aria-hidden', 'true');
    p.setAttribute('role', 'presentation');
    nav.prepend(p);
    nav.classList.add('has-pill');
    let first = true;
    const place = () => {
      const cur = nav.querySelector('.navi[aria-current="page"]');
      if (!cur) { p.style.opacity = '0'; return; }
      // Layout positions, not screen ones, so a scaled or zoomed panel still lines up.
      let top = 0, n = cur;
      while (n && n !== nav && nav.contains(n)) { top += n.offsetTop; n = n.offsetParent; }
      const h = cur.offsetHeight;
      if (!h) return; // hidden (the panel is shut): place it when it shows
      if (first || still()) { p.style.transition = 'none'; first = false; requestAnimationFrame(() => { p.style.transition = ''; }); }
      p.style.opacity = '1';
      p.style.height = `${h}px`;
      p.style.transform = `translateY(${top}px)`;
    };
    new MutationObserver(place).observe(nav, { subtree: true, attributes: true, attributeFilter: ['aria-current'] });
    window.addEventListener('resize', place);
    // The panel opens hidden and shows later: place the pill once it has a size.
    new ResizeObserver(place).observe(nav);
    place();
  }

  function boot() {
    const frame = document.getElementById('frame');
    if (frame) { aurora(frame); pill(frame.querySelector('.nav')); }
    else if (document.querySelector('body > .shell')) aurora(document.body);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
