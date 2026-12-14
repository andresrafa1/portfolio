// Entrance + scroll reveals, and the live Santa Cruz clock in the nav.
(() => {
  const root = document.documentElement;

  // Hero entrance waits for the boot intro (or runs at once if it was skipped).
  const start = () => requestAnimationFrame(() => root.classList.add('is-ready'));
  const boot = document.getElementById('boot');
  if (!boot) start();
  else new MutationObserver((_, obs) => {
    if (!document.getElementById('boot') || boot.classList.contains('hidden')) { obs.disconnect(); start(); }
  }).observe(document.body, { childList: true, subtree: true, attributes: true });
  setTimeout(start, 4000); // safety net

  // Reveal on scroll.
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const sibs = [...e.target.parentElement.children].filter((n) => n.classList.contains('reveal'));
        e.target.style.transitionDelay = `${Math.min(sibs.indexOf(e.target), 5) * 80}ms`;
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, { threshold: 0.01 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('in'));
  }

  // Live local time (America/La_Paz).
  const clock = document.getElementById('clock');
  if (clock) {
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'America/La_Paz' });
    const tick = () => { clock.textContent = fmt.format(new Date()); };
    tick();
    setInterval(tick, 15000);
  }
})();

// Drag-to-scroll for the photo gallery (mouse); touch scrolls natively.
(() => {
  const track = document.querySelector('.field-track');
  if (!track) return;
  let down = false, startX = 0, startLeft = 0;
  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
    down = true; startX = e.clientX; startLeft = track.scrollLeft;
    track.classList.add('dragging');
  });
  window.addEventListener('pointermove', (e) => { if (down) track.scrollLeft = startLeft - (e.clientX - startX); });
  window.addEventListener('pointerup', () => { down = false; track.classList.remove('dragging'); });
})();
