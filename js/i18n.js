// Bilingual copy (EN / ES). Elements opt in with data-i18n="key"
// (innerHTML) or data-i18n-alt="key" (alt attribute).
(() => {
  const STRINGS = {
    en: {
      title: 'Andrés Rafael — Growth Manager',
      description: 'Portfolio of Andrés Rafael: Growth Manager focused on fintech, automation, and AI.',
      'nav.about': 'About',
      'nav.projects': 'Projects',
      'nav.contact': 'Contact',
      'nav.cta': 'Talk →',
      'lang.switch': 'Cambiar a español',
      'hero.alt': 'Portrait of Andrés Rafael',
      'hero.sub': 'As Growth Manager at Wallbit (YC W23), I contribute to analyzing support metrics, resolving customer issues, and enhancing product features.',
      'hero.cta': 'Projects ↓',
      'hero.index': 'Portfolio 2026',
      'hero.role': 'Growth Manager · Fintech, automation &amp; AI',
      'hero.city': 'Santa Cruz',
      'hero.local': 'Local time',
      'about.heading': 'Growth hacking<br><span class="grad">as a way</span>',
      'field.label': 'In the field',
      'field.hint': 'Drag →',
      'field.heading': 'Talks, workshops <span class="grad">&amp; community</span>',
      'field.c2': 'Product demo<br>On stage',
      'field.c3': 'Talk<br>Fintech for remote workers',
      'field.c4': 'Workshop<br>Hands-on with builders',
      'field.c5': 'Remote<br>Working from Bolivia',
      'field.a1': 'Speaking to a full auditorium at AWS Community Day',
      'field.a2': 'Live product demo on stage',
      'field.a3': 'Giving a talk about global accounts',
      'field.a4': 'Helping a team during a hands-on workshop',
      'field.a5': 'Laptop and coffee at a coworking space',
      'field.c6': 'On stage<br>Product keynote',
      'field.c7': 'Community<br>AWS Community Day Bolivia',
      'field.c8': 'Mentoring<br>Side by side with devs',
      'field.c9': 'Team<br>The crew',
      'field.a6': 'On stage at the podium',
      'field.a7': 'Team photo at AWS Community Day Bolivia',
      'field.a8': 'Mentoring developers at their laptops',
      'field.a9': 'Team photo in matching jerseys',
      'field.c10': 'Reading<br>Coffee &amp; strategy',
      'field.a10': 'Book, coffee and laptop on a work morning',
      'projects.label': 'Selected work',
      'about.body': 'I analyze support metrics, resolving customer issues, enhancing product features, collaborating with influencers, and improving user onboarding. I leverage my skills in growth marketing and product ownership.',
      'stat.role': 'Role',
      'stat.stack': 'Stack',
      'stat.location': 'Location',
      'stat.locationValue': 'Bolivia · Remote',
      'stat.availability': 'Availability',
      'stat.availabilityValue': 'Full-time',
      'stat.sector': 'Sector',
      'stat.sectorValue': 'Fintech · Banking',
      'stat.from': 'From',
      'projects.heading': 'Projects',
      'card1.tag': 'FINTECH · GROWTH',
      'card1.desc': 'Growth at Wallbit YC W23 for remote workers in Latam: influencer campaigns, ads, B2B workshops, and video content.',
      'card1.l1': 'Influencers Marketing',
      'card1.l2': 'CRM Management',
      'card1.l3': 'Media Content',
      'card2.tag': 'BANKING · AUTOMATION',
      'card2.desc': 'Automated processes with Excel (-14% time), data with Python (+7.5% decisions), PowerBI dashboards (25 ops), and 5 institutional offers.',
      'card2.l1': 'Excel Automation',
      'card2.l2': 'Tracking trades in Python',
      'card2.l3': 'PowerBI dashboards',
      'card3.tag': 'BANKING · DATA SCIENCE',
      'card3.desc': 'Coordinated Scrum for data science teams, redesigned PowerBI (-5% inquiries), and analyzed Python models (+21% client segmentation).',
      'card3.l1': 'CRISP-DM methodology',
      'card3.l2': 'PowerBI Dashboards',
      'card3.l3': 'Credit scoring model automation',
      'contact.heading': 'Let’s start',
      'contact.body': 'Send me an email, or DM me on social media.',
      'contact.cta': 'Send an email →',
    },
    es: {
      title: 'Andrés Rafael — Growth Manager',
      description: 'Portafolio de Andrés Rafael: Growth Manager enfocado en fintech, automatización e IA.',
      'nav.about': 'Sobre mí',
      'nav.projects': 'Proyectos',
      'nav.contact': 'Contacto',
      'nav.cta': 'Hablemos →',
      'lang.switch': 'Switch to English',
      'hero.alt': 'Retrato de Andrés Rafael',
      'hero.sub': 'Como Growth Manager en Wallbit (YC W23), analizo métricas de soporte, resuelvo problemas de clientes y mejoro funcionalidades del producto.',
      'hero.cta': 'Proyectos ↓',
      'hero.index': 'Portafolio 2026',
      'hero.role': 'Growth Manager · Fintech, automatización e IA',
      'hero.city': 'Santa Cruz',
      'hero.local': 'Hora local',
      'about.heading': 'Growth hacking<br><span class="grad">como método</span>',
      'field.label': 'En acción',
      'field.hint': 'Desliza →',
      'field.heading': 'Charlas, workshops <span class="grad">y comunidad</span>',
      'field.c2': 'Demo de producto<br>En escenario',
      'field.c3': 'Charla<br>Fintech para remotos',
      'field.c4': 'Workshop<br>Manos a la obra',
      'field.c5': 'Remoto<br>Trabajando desde Bolivia',
      'field.a1': 'Hablando ante un auditorio lleno en el AWS Community Day',
      'field.a2': 'Demo de producto en vivo en el escenario',
      'field.a3': 'Dando una charla sobre cuentas globales',
      'field.a4': 'Ayudando a un equipo durante un workshop práctico',
      'field.a5': 'Laptop y café en un coworking',
      'field.c6': 'En escenario<br>Keynote de producto',
      'field.c7': 'Comunidad<br>AWS Community Day Bolivia',
      'field.c8': 'Mentoría<br>Codo a codo con devs',
      'field.c9': 'Equipo<br>La banda',
      'field.a6': 'En el escenario junto al atril',
      'field.a7': 'Foto de grupo en el AWS Community Day Bolivia',
      'field.a8': 'Mentoreando a desarrolladores en sus laptops',
      'field.a9': 'Foto del equipo con camisetas iguales',
      'field.c10': 'Lectura<br>Café y estrategia',
      'field.a10': 'Libro, café y laptop en una mañana de trabajo',
      'projects.label': 'Trabajo seleccionado',
      'about.body': 'Analizo métricas de soporte, resuelvo problemas de clientes, mejoro funcionalidades del producto, colaboro con influencers y optimizo el onboarding de usuarios. Aprovecho mis habilidades en growth marketing y product ownership.',
      'stat.role': 'Rol',
      'stat.stack': 'Stack',
      'stat.location': 'Ubicación',
      'stat.locationValue': 'Bolivia · Remoto',
      'stat.availability': 'Disponibilidad',
      'stat.availabilityValue': 'Tiempo completo',
      'stat.sector': 'Sector',
      'stat.sectorValue': 'Fintech · Banca',
      'stat.from': 'Desde',
      'projects.heading': 'Proyectos',
      'card1.tag': 'FINTECH · GROWTH',
      'card1.desc': 'Growth en Wallbit YC W23 para trabajadores remotos en Latam: campañas con influencers, ads, workshops B2B y contenido en video.',
      'card1.l1': 'Marketing con influencers',
      'card1.l2': 'Gestión de CRM',
      'card1.l3': 'Contenido multimedia',
      'card2.tag': 'BANCA · AUTOMATIZACIÓN',
      'card2.desc': 'Automaticé procesos con Excel (-14% de tiempo), análisis de datos con Python (+7,5% en decisiones), dashboards en PowerBI (25 operaciones) y 5 ofertas institucionales.',
      'card2.l1': 'Automatización en Excel',
      'card2.l2': 'Seguimiento de operaciones con Python',
      'card2.l3': 'Dashboards en PowerBI',
      'card3.tag': 'BANCA · CIENCIA DE DATOS',
      'card3.desc': 'Coordiné Scrum para equipos de ciencia de datos, rediseñé dashboards en PowerBI (-5% de consultas) y analicé modelos en Python (+21% en segmentación de clientes).',
      'card3.l1': 'Metodología CRISP-DM',
      'card3.l2': 'Dashboards en PowerBI',
      'card3.l3': 'Automatización del modelo de credit scoring',
      'contact.heading': 'Empecemos',
      'contact.body': 'Escríbeme un correo o mándame un DM en redes.',
      'contact.cta': 'Enviar un email →',
    },
  };

  const KEY = 'lang';
  const read = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const save = (v) => { try { localStorage.setItem(KEY, v); } catch (e) { /* private mode */ } };

  // English by default; Spanish only once a visitor picks it with the toggle.
  const initial = read() === 'es' ? 'es' : 'en';

  function apply(lang) {
    const t = STRINGS[lang];
    document.documentElement.lang = lang;
    document.title = t.title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', t.description);
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const v = t[el.dataset.i18n];
      if (v != null) el.innerHTML = v;
    });
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const v = t[el.dataset.i18nAlt];
      if (v != null) el.setAttribute('alt', v);
    });
    const btn = document.getElementById('lang-toggle');
    if (btn) {
      btn.setAttribute('aria-label', t['lang.switch']);
      btn.setAttribute('title', t['lang.switch']);
      btn.querySelectorAll('[data-lang]').forEach((s) => s.classList.toggle('is-active', s.dataset.lang === lang));
    }
  }

  apply(initial);

  const btn = document.getElementById('lang-toggle');
  if (btn) {
    btn.addEventListener('click', () => {
      const next = document.documentElement.lang === 'es' ? 'en' : 'es';
      save(next);
      apply(next);
    });
  }
})();
