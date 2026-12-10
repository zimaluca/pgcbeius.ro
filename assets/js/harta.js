(() => {
  if (!window.L) return;

  const BEIUS = [46.6667, 22.35];

  const pin = {
    radius: 7,
    color: '#7A1E2C',
    weight: 2,
    fillColor: '#B8913A',
    fillOpacity: 1,
  };

  const pinFiliala = { radius: 5, color: '#B8913A', weight: 2, fillColor: '#FAF6EE', fillOpacity: 1 };

  const straturi = () =>
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    });

  const parohii = fetch('data/parohii.json')
    .then((r) => (r.ok ? r.json() : Promise.reject()))
    .catch(() => []);

  const elTeaser = document.getElementById('harta-teaser');
  if (elTeaser) {
    const harta = L.map(elTeaser, {
      zoomControl: false,
      dragging: false,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      boxZoom: false,
      keyboard: false,
      touchZoom: false,
    });
    const peMobil = window.matchMedia('(max-width: 640px)').matches;
    harta.setView(peMobil ? BEIUS : [46.66, 22.2], 11);
    straturi().addTo(harta);

    Promise.all([
      fetch('data/institutii.json').then((r) => (r.ok ? r.json() : [])).catch(() => []),
      parohii,
    ]).then(([locuri, lista]) => {
      const biserici = lista.flatMap((p) => [p.coordonate, ...(p.filiale || []).map((f) => f.coordonate)])
        .filter((c) => Array.isArray(c) && c.length === 2)
        .map((c) => harta.latLngToLayerPoint(c));
      locuri.forEach((loc) => {
        const aici = harta.latLngToLayerPoint(loc.coordonate);
        const suprapus = biserici.some((b) => aici.distanceTo(b) < 16);
        const icon = L.divIcon({
          className: 'pin-romb',
          html: '<span></span>',
          iconSize: [12, 12],
          ...(suprapus ? { iconAnchor: [-8, 13] } : {}),
        });
        L.marker(loc.coordonate, { icon, keyboard: false }).addTo(harta).bindTooltip(loc.nume, { direction: 'top' });
      });
    });

    parohii.then((lista) => {
      if (!lista.length) {
        L.circleMarker(BEIUS, pin).addTo(harta).bindTooltip('Beiuș', { direction: 'top' });
        return;
      }
      lista.forEach((p) => {
        (p.filiale || [])
          .filter((f) => Array.isArray(f.coordonate) && f.coordonate.length === 2)
          .forEach((f) => {
            L.circleMarker(f.coordonate, pinFiliala).addTo(harta).bindTooltip(f.localitate || f.nume, { direction: 'top' });
          });
        L.circleMarker(p.coordonate, pin).addTo(harta).bindTooltip(p.localitate, { direction: 'top' });
      });
    });
  }

  const elContact = document.getElementById('harta-contact');
  if (elContact) {
    const harta = L.map(elContact, { scrollWheelZoom: false }).setView(BEIUS, 15);
    straturi().addTo(harta);

    parohii.then((lista) => {
      const biserica = lista.find((p) => p.programPrincipal);
      const loc = biserica ? biserica.coordonate : BEIUS;
      const eticheta = biserica ? biserica.nume : 'Protopopiatul Greco-Catolic Beiuș';
      harta.setView(loc, 16);
      L.circleMarker(loc, pin).addTo(harta).bindTooltip(eticheta);
    });
  }
})();
