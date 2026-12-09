(() => {
  const nav = document.querySelector('.nav');
  const hero = document.querySelector('.hero');
  const comutator = document.querySelector('.nav__comutator');
  const meniu = document.getElementById('meniu');

  if (hero) {
    const actualizeazaNav = () => {
      nav.classList.toggle('nav--solid', window.scrollY > hero.offsetHeight - nav.offsetHeight);
    };
    actualizeazaNav();
    window.addEventListener('scroll', actualizeazaNav, { passive: true });
    window.addEventListener('resize', actualizeazaNav);
  } else {
    nav.classList.add('nav--solid');
  }

  const seteazaMeniu = (deschis) => {
    nav.classList.toggle('nav--deschis', deschis);
    comutator.setAttribute('aria-expanded', String(deschis));
    comutator.setAttribute('aria-label', deschis ? 'Închide meniul' : 'Deschide meniul');
  };

  comutator.addEventListener('click', () => {
    seteazaMeniu(!nav.classList.contains('nav--deschis'));
  });
  meniu.addEventListener('click', (e) => {
    if (e.target.closest('a')) seteazaMeniu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') seteazaMeniu(false);
  });

  const linkuri = [...document.querySelectorAll('.nav__linkuri a')];

  linkuri.forEach((a) => {
    const tinta = new URL(a.href);
    if (!tinta.hash && tinta.pathname.endsWith('/') && location.pathname.startsWith(tinta.pathname)) {
      a.setAttribute('aria-current', 'page');
    }
  });

  const urmarite = [...linkuri, ...document.querySelectorAll('.cuprins a')]
    .map((a) => {
      const tinta = new URL(a.href);
      const sectiune = tinta.pathname === location.pathname && tinta.hash
        ? document.getElementById(tinta.hash.slice(1))
        : null;
      return sectiune ? { a, sectiune } : null;
    })
    .filter(Boolean);

  if (urmarite.length) {
    const contact = document.getElementById('contact');
    const zone = contact ? [...urmarite, { a: null, sectiune: contact }] : urmarite;
    let programat = false;

    const actualizeazaActiv = () => {
      programat = false;
      const linie = window.innerHeight * 0.35;
      const activa = zone.find(({ sectiune }) => {
        const r = sectiune.getBoundingClientRect();
        return r.top <= linie && r.bottom > linie;
      });
      urmarite.forEach(({ a }) => {
        if (activa && activa.a === a) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    };

    actualizeazaActiv();
    window.addEventListener('scroll', () => {
      if (!programat) {
        programat = true;
        requestAnimationFrame(actualizeazaActiv);
      }
    }, { passive: true });
    window.addEventListener('resize', actualizeazaActiv);
  }

  if (document.querySelector('base')) {
    const aici = location.pathname + location.search;
    document.querySelectorAll('a[href^="#"], use[href^="#"]').forEach((el) => {
      el.setAttribute('href', aici + el.getAttribute('href'));
    });
  }

  window.addEventListener('beforeprint', () => {
    document.querySelectorAll('details:not([open])').forEach((d) => {
      d.dataset.deschisLaPrint = '';
      d.open = true;
    });
  });
  window.addEventListener('afterprint', () => {
    document.querySelectorAll('details[data-deschis-la-print]').forEach((d) => {
      d.open = false;
      delete d.dataset.deschisLaPrint;
    });
  });

  document.querySelectorAll('[data-an]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
})();
