/* Animaties onder de hulpknoppen van Voortplanting. Bouwstenen: ../hulpbeeld.js. Getest in bronnen/tests/uitleghulp-ronde-6.test.mjs. */
(function () {
  const { INKT, VAK, ZACHT, ORANJE, ROZE, GRIJS, klem, meng, tekst, vak, bol, lijn, pijl, maak } = window.HulpBeeld;

  /* Een hormoon komt overal langs, maar past alleen op cellen met de goede ontvanger. */
  const VORM = ['driehoek', 'rond', 'vierkant'];
  const hap = (soort, x, y) => soort === 'rond' ? `<circle cx="${x}" cy="${y}" r="11"` : soort === 'driehoek' ? `<path d="M${x - 12} ${y - 9}H${x + 12}L${x} ${y + 12}Z"` : `<path d="M${x - 10} ${y - 10}H${x + 10}V${y + 10}H${x - 10}Z"`;
  maak('vp-ontvanger', { naam: 'Ronde hormoondeeltjes stromen langs drie organen. Ze passen alleen bij het middelste orgaan', h: 205, model: { vormen: VORM, past: 'rond' },
    teksten: ['Drie organen langs een bloedvat. Elk orgaan heeft ontvangers met een eigen vorm.', 'Het hormoon stroomt met het bloed langs alle drie de organen.', 'Het past maar op één ontvanger. Alleen dat orgaan reageert.'],
    teken: p => {
      const aan = p > 1.7; let s = vak(-10, 30, 380, 52, '#f3cdd2', { r: 0 }) + tekst(34, 22, 'bloed', { px: 16 });
      VORM.forEach((v, i) => { const x = 68 + i * 112; s += vak(x - 44, 98, 88, 74, v === 'rond' && aan ? ORANJE : ZACHT, { r: 14 }) + hap(v, x, 100) + ` fill="#fff" stroke="${INKT}" stroke-width="2"/>`; });
      for (let i = 0; i < 6; i++) { const x = meng(-20 - i * 30, 330 - i * 58, p), y = 48 + (i % 2) * 18, vast = i === 3; let X = x, Y = y; if (vast && p > 1) { X = meng(156, 180, p - 1); Y = meng(66, 100, p - 1); } else if (p > 1) X = x + 200 * (p - 1); s += bol(X, Y, 9, VAK); }
      return s + tekst(180, 196, aan ? 'dit orgaan reageert' : 'ontvangers op drie organen', { px: 16 });
    } });

  /* Terugtellen: de laatste 14 dagen liggen vast. */
  const CYCLI = [30, 26];
  maak('vp-terugtellen', { naam: 'Een rij vakjes, één per dag. Vanaf het eind worden 14 dagen teruggeteld', h: 190, duur: 12000, model: { cycli: CYCLI, dag: L => L - 14 },
    teksten: ['Een cyclus van 30 dagen: 30 vakjes.', 'Tel vanaf het eind 14 dagen terug. Je houdt 30 − 14 = 16 over: rond dag 16.', 'Een cyclus van 26 dagen is vooraan korter. Tel weer 14 terug.', '26 − 14 = 12: rond dag 12. Het laatste stuk is steeds even lang.'],
    teken: p => {
      const L = p < 1.5 ? 30 : 26, k = p < 1.5 ? klem(p) : klem(p - 2), n = Math.round(14 * k), e = L - 14; let s = tekst(180, 28, `${L} dagen`, { px: 20 });
      for (let i = 0; i < L; i++) { const d = 30 - L + i, telt = i >= L - n; s += vak(15 + d * 11, 60, 11, 44, telt ? ORANJE : i === e - 1 && n === 14 ? VAK : '#fff', { r: 1, dik: 1.2 }); }
      s += n ? tekst(15 + (30 - n / 2) * 11, 128, `${n} terug`) : '';
      return s + (n === 14 ? tekst(15 + (30 - L + e - .5) * 11, 52, `dag ${e}`, { px: 17 }) + tekst(120, 172, `${L} − 14 = ${e}`, { px: 20 }) : '');
    } });

  /* Theezakje: kleur en smaak gaan door de wand, de blaadjes niet. */
  const NAT = 'M80 56V150Q80 176 106 176H230Q256 176 256 150V56Z';   // water en thee: hetzelfde peil
  maak('vp-theezakje', { naam: 'Uit een theezakje komen kleur en smaak in het water, maar de blaadjes blijven in het zakje', h: 200,
    teksten: ['Een theezakje hangt in heet water.', 'Kleur en smaak gaan door het zakje heen. Het water wordt bruin.', 'De theeblaadjes zijn te groot. Die blijven in het zakje.'],
    teken: p => {
      const k = klem(p); let s = lijn(NAT, 'none', 0, { vul: '#dff0f7' }) + lijn(NAT, 'none', 0, { vul: '#c98a4a', v: .75 * k }) + lijn('M80 40V150Q80 176 106 176H230Q256 176 256 150V40', INKT, 4) + lijn('M256 70Q296 70 296 104T256 138', INKT, 4);
      s += lijn('M168 86V14H200', INKT, 2) + vak(200, 6, 30, 20, VAK) + vak(134, 86, 68, 70, '#fff', { stippel: true, v: .95 });
      for (let i = 0; i < 9; i++) s += `<ellipse cx="${148 + (i % 3) * 20}" cy="${102 + Math.floor(i / 3) * 18}" rx="7" ry="4.5" fill="#5a3a20" transform="rotate(${i * 40} ${148 + (i % 3) * 20} ${102 + Math.floor(i / 3) * 18})"/>`;
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + .3; if (k > .05) s += bol(168 + Math.cos(a) * meng(20, 62, k), 121 + Math.sin(a) * meng(20, 44, k), 3.5, '#8a5a34', { dik: .5 }); }
      return s + (p > 1.5 ? tekst(168, 194, 'blaadjes blijven binnen', { px: 16 }) : '');
    } });
})();
