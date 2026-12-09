# De făcut înainte de publicare

## Conținut provizoriu de înlocuit
- [ ] Programul slujbelor: orele din `data/program.json` sunt exemple. Se înlocuiesc cu programul real și se pune `"test": false`.
- [ ] Numele protopopului și al parohului (tot în `data/program.json`, la `cler`).
- [ ] Adresa, telefonul și emailul de contact.
- [ ] Textele dintre `[paranteze]` din `index.html`.
- [ ] Imaginea Palatului din „Locuri din Beiuș” e generată cu AI (Higgsfield) și NU arată clădirea reală. Se înlocuiește cu o fotografie reală, iar eticheta „Imagine provizorie” se șterge. Biserica și Oratoriul au deja fotografii reale.
- [ ] Versetul din hero (acum: Ioan 1, 5).
- [x] Harta de la Contact arată biserica din Beiuș, cu coordonatele luate din `data/parohii.json` (parohia cu `programPrincipal`). Dacă adresa de contact va fi biroul parohial, nu biserica, se schimbă locul de pe hartă.
- [ ] Beiuș (`data/parohii.json`): datele vin din raportul de cercetare. De confirmat cu protopopiatul: anul sfințirii (2002, nu 2003), adresa exactă (Calea Bihorului nr. 28), coordonatele pe OpenStreetMap.
- [ ] Oratoriul „Colț de Rai” (`data/institutii.json`): numărul de pe Calea Bihorului („53-37” sau „35-37”?) și coordonatele pinului din Google Maps. Acum sunt provizoriu coordonatele bisericii. Fotografia clădirii (`assets/img/institutii/oratoriul-colt-de-rai.jpg`) are doar 680×510 px; ar fi bine una mai mare, făcută pe verticală. Pe plăcuța de lângă ușă pare să scrie numărul (poate „28 B”), de verificat la fața locului. Pozele cu copii doar cu acordul scris al părinților. Răspunsurile rămase deschise sunt în raportul de cercetare din proiect.
- [ ] Pagina Palatului Episcopal: probabil tot în `data/institutii.json`, după cercetare. Până atunci, cardul de pe prima pagină duce la `palatul-episcopal.html`, care nu există încă.
- [ ] Parohiile din `data/parohii.json`: cele două parohii de test se șterg, se adaugă lista reală, apoi `node scripts/genereaza.js`.
- [ ] Politica de confidențialitate (`scripts/pagini/politica-de-confidentialitate.html`): se completează câmpurile dintre `[paranteze]` (denumire, adresă, email, perioada de păstrare, data), se verifică și se aprobă de protopopiat, apoi se scoate nota „Ciornă” și se regenerează.

## Tehnic
- [ ] Formularul de contact: în `action` se pune ID-ul formularului din Formspree (acum `XXXX`). Până atunci, la trimitere apare mesajul „Formularul nu este încă activ”. După configurare se trimite un mesaj de test real și se verifică emailul primit.
- [x] Fonturile găzduite local în `assets/fonts` (Cormorant Garamond și Alegreya Sans, licență SIL Open Font License).
- [x] Leaflet și Three.js găzduite local în `assets/vendor` (Leaflet: licență BSD-2-Clause, Three.js: licență MIT).
- [ ] Video-ul din hero: când e gata filmarea, în `<div class="hero__fundal">` se pune:

```html
<video autoplay muted loop playsinline poster="assets/img/hero-poster.jpg">
  <source src="assets/video/hero.mp4" type="video/mp4">
</video>
```

- [ ] Se șterge paragraful `hero__nota` („Aici va rula video-ul...”).
