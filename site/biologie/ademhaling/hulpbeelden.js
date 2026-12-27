/* Animaties onder de hulpknoppen van Ademhaling. Bouwstenen: ../hulpbeeld.js. Getest in bronnen/tests/uitleghulp-ronde-6.test.mjs. */
(function () {
  const { INKT, VAK, ZACHT, ORANJE, ROZE, GRIJS, WATER, klem, meng, tekst, vak, bol, lijn, pijl, mens, maak } = window.HulpBeeld;

  /* Een spuit zonder naald: eerst wordt de ruimte groter, daarna stroomt er lucht in. */
  const PLEK = Array.from({ length: 12 }, (_, i) => [(i * .381 + .13) % 1, (i * .618 + .2) % 1]);
  maak('adem-spuit', { naam: 'De zuiger van een spuit gaat naar achteren. De ruimte wordt groter en lucht stroomt naar binnen', h: 190, model: { voor: 6, na: 12 },
    teksten: ['In de spuit zit een beetje lucht. De luchtdruk is binnen en buiten gelijk.', 'Je trekt de zuiger terug. De ruimte wordt groter. Dezelfde lucht heeft nu meer plaats: de druk is lager.', 'Buiten is de druk hoger. Lucht stroomt naar binnen, tot de druk weer gelijk is.'],
    teken: p => {
      const eind = meng(170, 270, p); let s = vak(70, 50, 220, 80, '#fff', { r: 6 }) + vak(48, 80, 22, 20, '#fff') + vak(50, 82, 26, 16, '#fff', { dik: 0 }) + vak(eind, 51, 14, 78, '#7b8798') + vak(eind + 14, 82, 345 - eind - 14, 16, GRIJS);
      PLEK.forEach(([a, b], i) => { let x = 80 + a * (eind - 92), y = 60 + b * 60; if (i >= 6) { const d = klem((p - 1) * 1.6 - (i - 6) * .1); x = d < .5 ? meng(12, 70, d * 2) : meng(70, x, d * 2 - 1); y = d < .5 ? meng(70 + (i - 6) * 8, 90, d * 2) : meng(90, y, d * 2 - 1); } s += bol(x, y, 6, '#6fb1d4'); });
      return s + (p > .1 && p < .9 ? pijl(290, 34, 335, 34, INKT, 4) : '') + (p > 1.1 && p < 1.9 ? pijl(8, 40, 44, 40, INKT, 4) : '') + tekst(180, 165, p < .5 ? 'druk binnen = druk buiten' : p < 1.5 ? 'druk binnen is lager' : 'druk binnen = druk buiten');
    } });

  /* Het middenrif als touw tussen twee vaste punten: korter touw = plattere boog. De boog is een cirkelstuk met echte lengte. */
  const BREED = 220, booghoogte = L => { let a = 0, b = Math.PI; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (m / Math.sin(m) < L / BREED) a = m; else b = m; } return BREED / 2 * Math.tan(a / 2); };
  maak('adem-touw', { naam: 'Een touw tussen twee vaste punten wordt korter en daardoor platter', h: 200, model: { BREED, booghoogte, lang: 310, kort: 230 },
    teksten: ['Het ontspannen middenrif lijkt op een touw dat bol omhoog staat, tussen twee vaste punten.', 'Een spier die samentrekt, wordt korter. Een korter touw tussen dezelfde punten moet platter worden.', 'Ontspant de spier, dan wordt hij weer langer en bol.'],
    teken: p => {
      const k = p <= 1 ? klem(p) : 1 - klem(p - 1), h = booghoogte(meng(310, 230, k)), r = (BREED * BREED / 4 + h * h) / (2 * h);
      return vak(56, 20, 10, 140, GRIJS) + vak(294, 20, 10, 140, GRIJS) + lijn(`M70 150A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 290 150`, VAK, 10) + bol(70, 150, 8, INKT) + bol(290, 150, 8, INKT)
        + tekst(180, 186, k > .5 ? 'samengetrokken: kort en plat' : 'ontspannen: lang en bol');
    } });

  /* Van vol naar leeg: wie zomaar rondloopt, komt vanzelf vaker in het lege lokaal terecht. */
  const KAMER = [[10, 2], [8, 4], [6, 6]];
  maak('adem-lokalen', { naam: 'Leerlingen lopen van een vol lokaal naar een leeg lokaal tot het in beide even druk is', h: 200, model: { stand: KAMER },
    teksten: ['Links is een vol lokaal, rechts een bijna leeg lokaal.', 'De deur gaat open. Iedereen loopt zomaar wat rond. Er gaan meer leerlingen naar rechts dan naar links.', 'Nu is het in beide lokalen even druk. Er lopen nog steeds leerlingen heen en weer, maar evenveel naar elke kant.'],
    teken: p => {
      const L = i => [40 + (i % 4) * 34, 62 + Math.floor(i / 4) * 40], R = i => [214 + (i % 4) * 34, 62 + Math.floor(i / 4) * 40]; let s = vak(16, 36, 158, 130, '#f3f6fa') + vak(186, 36, 158, 130, '#f3f6fa');
      s += p > .15 ? vak(172, 84, 16, 34, '#fff', { dik: 0 }) : vak(172, 84, 16, 34, '#c9a27a');
      for (let i = 0; i < 12; i++) { let [x, y] = i < 10 ? L(i) : R(i - 10); const reis = i === 9 || i === 8 ? klem(p * 1.3 - .3) : i === 7 || i === 6 ? klem((p - 1) * 1.3) : 0;
        if (reis > 0) { const [x2, y2] = R(2 + 9 - i); [x, y] = reis < .5 ? [meng(x, 180, reis * 2), meng(y, 101, reis * 2)] : [meng(180, x2, reis * 2 - 1), meng(101, y2, reis * 2 - 1)]; }
        s += bol(x + 3 * Math.sin(p * 9 + i), y + 3 * Math.cos(p * 8 + i * 2), 10, ORANJE); }
      const n = KAMER[Math.round(p)]; return s + tekst(95, 26, `${n[0]} leerlingen`) + tekst(265, 26, `${n[1]} leerlingen`) + tekst(95, 190, p > 1.5 ? 'even druk' : 'veel') + tekst(265, 190, p > 1.5 ? 'even druk' : 'weinig');
    } });

  /* De bus: een koolmonoxidedeeltje blijft zitten, zuurstof stapt in en weer uit. */
  const BUS = { stoelen: 4, bezet: 2 };
  maak('adem-bus', { naam: 'Een bus met vier stoelen. Twee passagiers blijven altijd zitten, zodat er nog maar twee anderen mee kunnen', h: 190, model: BUS,
    teksten: ['Een bus met vier stoelen. Er zitten vier passagiers in: zuurstof.', 'Bij de spieren stappen ze alle vier uit. De bus is weer leeg.', 'Nu stappen er twee in die niet meer opstaan: koolmonoxide (CO).', 'Er is nog plaats voor twee keer zuurstof. De bus vervoert minder.'],
    teken: p => {
      const stoel = i => [94 + i * 58, 84]; let s = vak(52, 30, 256, 100, '#f3f6fa', { r: 14 }) + bol(104, 134, 15, '#7b8798') + bol(256, 134, 15, '#7b8798');
      for (let i = 0; i < 4; i++) { const [x, y] = stoel(i); s += vak(x - 20, y + 20, 40, 9, GRIJS); }
      const zet = (i, d, k, n) => { const [x, y] = stoel(i); return bol(x, meng(-22, y, d), 18, k) + tekst(x, meng(-22, y, d) + 5, n, { px: 15 }); };
      if (p < 1) for (let i = 0; i < 4; i++) s += zet(i, 1 - klem(p), '#9cc7e6', 'O₂');
      if (p > 1) for (let i = 1; i < 3; i++) s += zet(i, klem(p - 1), ORANJE, 'CO');
      if (p > 2) for (const i of [0, 3]) s += zet(i, klem(p - 2), '#9cc7e6', 'O₂');
      const n = p < .5 ? 4 : p < 2.5 ? 0 : 2; return s + tekst(180, 178, `zuurstof in de bus: ${n}`);
    } });

  /* Kieuwplaatjes: los van elkaar in water, tegen elkaar geplakt in lucht. */
  maak('adem-kieuw', { naam: 'Dunne plaatjes staan in water los van elkaar en plakken in de lucht tegen elkaar', h: 200,
    teksten: ['In het water zweven de dunne kieuwplaatjes los van elkaar. Het water komt overal langs.', 'Uit het water vallen ze op elkaar en plakken ze vast, net als natte haren.', 'Zuurstof komt alleen nog bij de buitenkant. De vis stikt, terwijl er genoeg zuurstof in de lucht zit.'],
    teken: p => {
      const k = klem(p); let s = vak(20, 20, 320, 150, '#fff') + (k < 1 ? vak(21, 21 + 148 * k, 318, 148 * (1 - k), WATER, { dik: 0 }) : '') + vak(60, 30, 14, 130, '#a7495a');
      for (let i = 0; i < 7; i++) { const y = 40 + i * 18, y2 = meng(y, 92 + (i - 3) * 6, k); s += lijn(`M74 ${y}C130 ${y} 150 ${y2} 230 ${y2}`, '#d8606f', 5); }
      for (let i = 0; i < 6; i++) if (k < .4) s += bol(104 + i * 22, 49 + i * 18, 5, '#fff'); if (p > 1) for (const [x, y] of [[250, 60], [262, 92], [250, 124], [205, 62], [205, 124]]) s += bol(meng(320, x, p - 1), y, 5, '#9cc7e6', { v: klem(p - 1) });
      return s + tekst(288, 154, k < .5 ? 'water' : 'lucht');
    } });

  /* Doodlopende straat (longen van de mens) naast een straat met eenrichtingsverkeer (longen van een vogel). */
  maak('adem-straat', { naam: 'Boven een doodlopende straat met verkeer heen en weer, onder een straat met eenrichtingsverkeer', h: 215, duur: 9000,
    teksten: ['Jouw longen lijken op een doodlopende straat. De lucht moet erin en langs dezelfde weg eruit.', 'De longen van een vogel lijken op een straat met eenrichtingsverkeer. De lucht stroomt steeds dezelfde kant op.', 'In de doodlopende straat blijft altijd wat oude lucht staan. In de andere straat komt er steeds verse lucht langs.'],
    teken: (p, t) => {
      const auto = (x, y, k) => vak(x - 14, y - 8, 28, 16, k, { r: 5 }); let s = tekst(20, 24, 'mens', { anker: 'start' }) + vak(20, 34, 280, 46, GRIJS) + vak(292, 30, 12, 54, INKT) + vak(14, 35, 12, 44, GRIJS, { dik: 0 });
      s += tekst(20, 126, 'vogel', { anker: 'start' }) + vak(-10, 136, 380, 46, GRIJS) + pijl(120, 124, 170, 124);
      const w = .5 - .5 * Math.cos(t * Math.PI * 8); [0, 1, 2].forEach(i => { s += auto(30 + i * 44 + 120 * w, 57, ZACHT); }); s += auto(272, 57, '#b7a58c');
      for (let i = 0; i < 6; i++) s += auto((t * 900 + i * 70) % 420 - 30, 159, ZACHT);
      return s + (p > 1.5 ? tekst(262, 24, 'oude lucht', { px: 16 }) + tekst(262, 204, 'steeds verse lucht', { px: 16 }) : '');
    } });
})();
