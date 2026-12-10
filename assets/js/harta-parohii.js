(() => {
  const sursa = document.getElementById('date-parohii');
  if (!window.L || !sursa) return;

  const parohii = JSON.parse(sursa.textContent);
  const parametru = sursa.dataset.parametru || 'parohie';
  const textLink = sursa.dataset.link || 'Pagina parohiei';
  const romb = sursa.dataset.forma === 'romb';
  const sursaLocuri = document.getElementById('date-locuri');
  const locuri = sursaLocuri ? JSON.parse(sursaLocuri.textContent) : [];

  const esc = (text) =>
    String(text).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const stil = { radius: 7, color: '#7A1E2C', weight: 2, fillColor: '#B8913A', fillOpacity: 1 };
  const stilActiv = { ...stil, radius: 11, weight: 3 };
  const stilFiliala = { radius: 5, color: '#B8913A', weight: 2, fillColor: '#FAF6EE', fillOpacity: 1 };
  const stilFilialaActiva = { ...stilFiliala, radius: 7, color: '#7A1E2C' };
  const filialeDe = (p) => p.filiale || [];

  const iconRomb = (activ, deplasat) =>
    L.divIcon({
      className: `pin-romb${activ ? ' pin-romb--activ' : ''}`,
      html: '<span></span>',
      iconSize: activ ? [20, 20] : [14, 14],
      ...(deplasat ? { iconAnchor: [-9, 15], popupAnchor: [16, -14] } : {}),
    });

  const PRAG_SUPRAPUNERE = 18;

  const departeDe = (harta, pin, puncte) => {
    const aici = harta.latLngToLayerPoint(pin.getLatLng());
    return puncte.every((c) => aici.distanceTo(harta.latLngToLayerPoint(c)) >= PRAG_SUPRAPUNERE);
  };

  const pinPrincipal = (coordonate, activ) =>
    romb
      ? L.marker(coordonate, { icon: iconRomb(activ), keyboard: false })
      : L.circleMarker(coordonate, activ ? stilActiv : stil);

  const marcheaza = (pin, activ) => {
    if (romb) pin.setIcon(iconRomb(activ));
    else pin.setStyle(activ ? stilActiv : stil);
  };

  const straturi = () =>
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    });

  const elMare = document.getElementById('harta-parohii');
  if (elMare) {
    const harta = L.map(elMare, { scrollWheelZoom: false });
    straturi().addTo(harta);

    const pini = new Map();
    const piniFiliale = new Map();
    const elemente = document.querySelectorAll('.lista-parohii [data-slug]');
    let deschisa = null;

    const evidentiaza = (slug) => {
      pini.forEach((pin, s) => marcheaza(pin, s === slug));
      piniFiliale.forEach((lista, s) => lista.forEach((pin) => pin.setStyle(s === slug ? stilFilialaActiva : stilFiliala)));
      elemente.forEach((el) => el.classList.toggle('activ', el.dataset.slug === slug));
    };

    parohii.forEach((p) => {
      piniFiliale.set(p.slug, filialeDe(p).map((f) => {
        const pinF = L.circleMarker(f.coordonate, stilFiliala).addTo(harta);
        pinF.bindPopup(
          `<strong>${esc(f.nume)}</strong>` +
          `<br>Filială a parohiei ${esc(p.eticheta)}` +
          `<br><a href="${esc(p.slug)}.html#${esc(f.ancora)}">Despre filială</a>`
        );
        pinF.on('popupopen', () => { deschisa = p.slug; evidentiaza(p.slug); });
        pinF.on('popupclose', () => { deschisa = null; evidentiaza(null); });
        return pinF;
      }));

      const pin = pinPrincipal(p.coordonate, false).addTo(harta);
      pin.bindPopup(
        `<strong>${esc(p.nume)}</strong>` +
        (p.detaliu ? `<br>${esc(p.detaliu)}` : '') +
        `<br><a href="${esc(p.slug)}.html">${esc(textLink)}</a>`
      );
      pin.on('popupopen', () => { deschisa = p.slug; evidentiaza(p.slug); });
      pin.on('popupclose', () => { deschisa = null; evidentiaza(null); });
      pini.set(p.slug, pin);
    });

    const piniLocuri = locuri.map((loc) =>
      L.marker(loc.coordonate, { icon: iconRomb(false), keyboard: false })
        .addTo(harta)
        .bindPopup(
          `<strong>${esc(loc.nume)}</strong>` +
          (loc.detaliu ? `<br>${esc(loc.detaliu)}` : '') +
          `<br><a href="${esc(loc.url)}">${esc(loc.textLink)}</a>`
        )
    );
    const puncteBiserici = parohii.flatMap((p) => [p.coordonate, ...filialeDe(p).map((f) => f.coordonate)]);
    const aseazaLocuri = () => {
      piniLocuri.forEach((pin) => pin.setIcon(iconRomb(false, !departeDe(harta, pin, puncteBiserici))));
    };
    harta.on('zoomend', aseazaLocuri);

    if (parohii.length) {
      const toate = parohii.flatMap((p) => [p.coordonate, ...filialeDe(p).map((f) => f.coordonate)]);
      harta.fitBounds(L.latLngBounds(toate), { padding: [48, 48], maxZoom: 12 });
    }
    aseazaLocuri();

    elemente.forEach((el) => {
      const intra = () => evidentiaza(el.dataset.slug);
      const iese = () => evidentiaza(deschisa);
      el.addEventListener('mouseenter', intra);
      el.addEventListener('focus', intra);
      el.addEventListener('mouseleave', iese);
      el.addEventListener('blur', iese);
    });

    const ceruta = new URLSearchParams(window.location.search).get(parametru);
    const pin = ceruta && pini.get(ceruta);
    if (pin) {
      harta.setView(pin.getLatLng(), 13);
      pin.openPopup();
      elMare.scrollIntoView({ block: 'center' });
    }
  }

  const elMic = document.getElementById('harta-parohie');
  if (elMic) {
    const p = parohii.find((x) => x.slug === elMic.dataset.slug);
    if (p) {
      const harta = L.map(elMic, { scrollWheelZoom: false }).setView(p.coordonate, 13);
      straturi().addTo(harta);
      filialeDe(p).forEach((f) => {
        L.circleMarker(f.coordonate, stilFiliala)
          .addTo(harta)
          .bindTooltip(f.localitate || f.nume)
          .on('click', () => {
            const tinta = document.getElementById(f.ancora);
            if (tinta) tinta.scrollIntoView({ behavior: 'smooth' });
          });
      });
      pinPrincipal(p.coordonate, true).addTo(harta).bindTooltip(p.eticheta);
      if (filialeDe(p).length) {
        harta.fitBounds(L.latLngBounds([p.coordonate, ...filialeDe(p).map((f) => f.coordonate)]), { padding: [32, 32], maxZoom: 13 });
      }
    }
  }
})();
