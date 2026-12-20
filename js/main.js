{
  const C = window.CONTENT;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ES = {};
  let lang = 'es';
  try { if (localStorage.getItem('lang') === 'en') lang = 'en'; } catch (e) {}

  // Guarda el español original de los textos fijos
  document.querySelectorAll('[data-i18n]').forEach((el) => { ES[el.dataset.i18n] = el.innerHTML; });
  document.querySelectorAll('[data-i18n-alt]').forEach((el) => { ES[el.dataset.i18nAlt] = el.alt; });

  const icon = (p) => `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  $('#social').innerHTML = C.social.map((s) => {
    const ext = s.url.startsWith('http') ? ' target="_blank" rel="noopener"' : '';
    return `<a href="${esc(s.url)}" aria-label="${esc(s.name)}" title="${esc(s.name)}"${ext}>${icon(s.icon)}</a>`;
  }).join('');

  const renderLists = () => {
    $('#how').innerHTML = C.how.map((h) => `<div><h4>${esc(h[lang][0])}</h4><p>${esc(h[lang][1])}</p></div>`).join('');

    $('#evs').innerHTML = C.events.map((e) => {
      const t = e[lang];
      return `<article class="ev rv in">
        <figure class="fig"><img src="assets/photos/${esc(e.img)}" alt="${esc(t.alt)}" loading="lazy"></figure>
        <div><p class="date">${esc(t.date)}</p><h3>${esc(t.title)}</h3><p>${esc(t.body)}</p>
        <ul class="chips">${t.tags.map((g) => `<li>${esc(g)}</li>`).join('')}</ul></div>
      </article>`;
    }).join('');

    $('#gal').innerHTML = C.gallery.map((g) => `<figure><img src="assets/photos/${esc(g.img)}" alt="${esc(g[lang][0] + ': ' + g[lang][1])}" loading="lazy"><figcaption><b>${esc(g[lang][0])}</b>${esc(g[lang][1])}</figcaption></figure>`).join('');

    $('#xp').innerHTML = C.jobs.map((j) => {
      const t = j[lang];
      return `<div class="job">
        ${j.url ? `<a class="logo${j.wb ? ' wb' : ''}" href="${esc(j.url)}" target="_blank" rel="noopener" aria-label="${esc(t.co)}">` : '<span class="logo">'}<img src="assets/logos/${esc(j.logo)}" alt="">${j.url ? '</a>' : '</span>'}
        <div><h3>${esc(t.co)}</h3><p class="meta">${esc(t.role)}</p></div>
        <span class="yr">${esc(t.yr)}</span>
      </div>`;
    }).join('');

  };

  const setLang = (l) => {
    lang = l;
    try { localStorage.setItem('lang', l); } catch (e) {}
    document.documentElement.lang = l;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      el.innerHTML = l === 'en' && C.en[k] ? C.en[k] : ES[k];
    });
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const k = el.dataset.i18nAlt;
      el.alt = l === 'en' && C.en[k] ? C.en[k] : ES[k];
    });
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === l));
    renderLists();
  };
  document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));

  // Galería
  const gal = $('#gal');
  const slide = (dir) => {
    const f = gal.querySelector('figure');
    gal.scrollBy({ left: dir * ((f ? f.offsetWidth : 280) + 16), behavior: 'smooth' });
  };
  $('#prev').addEventListener('click', () => slide(-1));
  $('#next').addEventListener('click', () => slide(1));
  gal.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); slide(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); slide(-1); }
  });

  // Menú móvil
  const nav = $('#nav'), menu = $('#menu');
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', open);
  });
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }
  });

  // Header con borde al hacer scroll + sección activa
  const hd = $('#hd');
  addEventListener('scroll', () => hd.classList.toggle('on', scrollY > 8), { passive: true });
  const links = [...nav.querySelectorAll('a')];
  const secIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) links.forEach((a) => a.classList.toggle('act', a.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((a) => { const s = document.querySelector(a.getAttribute('href')); if (s) secIO.observe(s); });

  // Aparición suave
  const rvIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); rvIO.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.rv').forEach((el) => rvIO.observe(el));

  setLang(lang);
}
