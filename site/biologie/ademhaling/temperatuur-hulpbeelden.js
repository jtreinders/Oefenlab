/* Animaties onder de hulpknoppen van Temperatuurregeling. Bouwstenen: ../hulpbeeld.js. Getest in bronnen/tests/uitleghulp-ronde-13.test.mjs. */
(function () {
  const { INKT, VAK, ORANJE, WATER, klem, glad, meng, tekst, vak, bol, lijn, pijl, maak } = window.HulpBeeld;
  const HUID = '#f3d3b8', ROOD = '#c8453b', BLAUW = '#2f7fa8', graad = v => `${Math.round(v)} °C`;
  const druppel = (x, y, r = 6, v = 1) => lijn(`M${x} ${y - r * 1.8}Q${x + r * 1.4} ${y} ${x} ${y + r}Q${x - r * 1.4} ${y} ${x} ${y - r * 1.8}Z`, INKT, 1.3, { vul: WATER, v });
  const meter = (x, y, h, van, tot, v, k = ROOD) => { const top = y - h * (v - van) / (tot - van); return vak(x - 9, y - h - 8, 18, h + 12, '#fff', { r: 9 }) + vak(x - 5, top, 10, y - top + 6, k, { dik: 0, r: 3 }) + bol(x, y + 12, 14, k); };

  /* Haren rechtop: bij een kat een dikke luchtlaag, bij een mens niet. */
  maak('temp-vacht', { naam: 'De haren van een kat en van een mens gaan rechtop staan. Alleen bij de kat ontstaat een dikke luchtlaag', h: 210,
    teksten: ['Links de huid van een kat, rechts die van jou. De haren liggen schuin.', 'Bij kou trekt een spiertje elk haartje rechtop.', 'Bij de kat zit er nu een dikke laag lucht tussen de haren. Die houdt warmte vast. Jouw haartjes zijn daar te kort voor.'],
    teken: p => {
      const k = klem(p), hoek = meng(1.12, .06, k), laag = klem(p - 1); let s = '';
      for (const [x0, L, naam] of [[14, 74, 'kat'], [194, 15, 'jij']]) {
        const h = L * Math.cos(hoek); if (laag > .02) s += vak(x0, 146 - h, 152, h, '#fbe3b0', { dik: 0, r: 0, v: laag });
        s += vak(x0, 146, 152, 34, HUID, { r: 0 });
        for (let i = 0; i < 9; i++) { const x = x0 + 12 + i * 16; s += lijn(`M${x} 146l${(L * Math.sin(hoek) * (x0 < 100 ? .5 : 1)).toFixed(1)} ${(-h).toFixed(1)}`, '#6b4a2e', 3); }
        s += tekst(x0 + 76, 202, naam);
      }
      return s + (laag > .5 ? tekst(90, 34, 'laag warme lucht') + tekst(270, 112, 'bijna geen laag', { px: 16 }) : tekst(270, 112, 'korte haartjes', { px: 16 }));
    } });

  /* Een thermoskan maakt geen warmte, hij houdt warmte vast. */
  const THEE = { begin: 80, kop: 40, kan: 75 };
  maak('temp-thermos', { naam: 'Thee koelt in een kop snel af en in een thermoskan langzaam', h: 210, model: THEE,
    teksten: ['Een kop en een thermoskan met even hete thee.', 'Een tijd later. Uit de kop ging veel warmte weg, uit de kan maar een beetje.', 'De kan heeft de thee niet verwarmd. Hij hield de warmte alleen binnen.'],
    teken: p => {
      const k = klem(p); let s = vak(38, 98, 84, 66, '#fff', { r: 10, dik: 4 }) + vak(43, 106, 74, 53, '#c98a4a', { dik: 0, r: 7 }) + lijn('M122 114q28 0 24 22t-26 16', INKT, 4) + vak(222, 62, 74, 102, '#7d93b8', { r: 10, dik: 4 }) + vak(234, 40, 50, 24, '#5b6675', { r: 6 }) + vak(236, 76, 46, 80, '#c98a4a', { r: 6 });
      if (k > .05 && p < 1.5) { for (let i = 0; i < 4; i++) s += pijl(52 + i * 19, 92, 52 + i * 19, 92 - 34 * k, ORANJE, 5); s += pijl(300, 110, 300 + 20 * k, 110, ORANJE, 4); }
      return s + tekst(80, 40, graad(meng(THEE.begin, THEE.kop, k)), { px: 20 }) + tekst(259, 28, graad(meng(THEE.begin, THEE.kan, k)), { px: 20 }) + tekst(80, 196, 'kop') + tekst(259, 196, 'thermoskan');
    } });

  /* Verdampen neemt warmte uit de huid mee. */
  const NAT = { warmte: 8, druppels: 4 };
  maak('temp-nat', { naam: 'Vier druppels verdampen van de huid en nemen elk een stukje warmte mee', h: 210, model: NAT,
    teksten: ['Je komt uit het zwembad. Er ligt water op je huid. De oranje bolletjes zijn warmte in je huid.', 'Het water verdampt. Elke druppel neemt warmte uit je huid mee.', 'Er zit nu minder warmte in je huid. Daarom krijg je het koud.'],
    teken: p => {
      const k = klem(p); let s = vak(0, 124, 360, 60, HUID, { r: 0 }) + tekst(34, 174, 'huid', { px: 16 });
      for (let i = 0; i < NAT.warmte; i++) { const x = 34 + i * 42, weg = i % 2 === 1, u = weg ? klem(k * 1.5 - (i >> 1) * .16) : 0; const y = weg ? meng(146, 40, glad(u)) : 146; if (weg) s += u < .3 ? druppel(x, 114, 10) : ''; s += bol(x, y, 9, ORANJE); if (weg && u >= .3) for (let j = 0; j < 5; j++) s += bol(x - 14 + j * 7, y + 14 + (j % 2) * 7, 2.6, BLAUW, { dik: 0 }); }
      return s + tekst(180, 20, k > .9 ? 'waterdamp met warmte' : k < .1 ? 'druppels op je huid' : 'verdampen', { px: 16 }) + tekst(200, 203, `warmte in de huid: ${NAT.warmte - Math.round(k) * NAT.druppels}`);
    } });

  /* De thermostaat thuis. */
  const KAMER = { doel: 20, open: 18 };
  maak('temp-thermostaat', { naam: 'Een kamer koelt af. De thermostaat zet de verwarming aan tot het weer 20 graden is', h: 210, duur: 12000, model: KAMER,
    teksten: ['De thermostaat staat op 20 graden en het is 20 graden. De verwarming is uit.', 'Een raam gaat open. Het wordt 18 graden.', 'De thermostaat merkt dat het te koud is en zet de verwarming aan.', 'Het is weer 20 graden. De verwarming gaat uit.'],
    teken: p => {
      const T = p <= 1 ? meng(20, 18, p) : p <= 2 ? 18 : meng(18, 20, p - 2), aan = p > 1.4 && p < 2.9; let s = lijn('M20 74L130 22L240 74V188H20Z', INKT, 3, { vul: '#f3f6fa' }) + vak(150, 88, 62, 48, p > .2 && p < 1.4 ? '#a9d3e8' : '#e4f2f9') + (p > .2 && p < 1.4 ? pijl(250, 104, 192, 104, BLAUW, 4) : '');
      s += vak(40, 138, 92, 40, aan ? '#e8674f' : '#d8e0ea') + [58, 76, 94, 112].map(x => lijn(`M${x} 143V173`, INKT, 2)).join('') + (aan ? [56, 86, 116].map(x => lijn(`M${x} 130q-8 -9 0 -18t0 -18`, ROOD, 4)).join('') : '');
      return s + meter(292, 148, 110, 16, 21, T) + lijn('M276 60H326', VAK, 3) + tekst(342, 66, '20', { px: 16 }) + tekst(306, 202, graad(T), { px: 20 }) + tekst(86, 204, aan ? 'verwarming aan' : 'verwarming uit', { px: 16 });
    } });

  /* Fietsen over een streep: afwijken en terugsturen. */
  const uit = p => p <= 1 ? 46 * glad(p) : 46 * (1 - glad((p - 1) / 2)), X = p => 40 + p * 92;
  maak('temp-fiets', { naam: 'Een fietser wordt van de streep geduwd en stuurt terug', h: 190, duur: 11000, model: { uit },
    teksten: ['Je kijkt van boven. Je fietst precies over de streep.', 'Een windvlaag duwt je naar links.', 'Je stuurt de andere kant op, naar rechts. Dat werkt het afdrijven tegen.', 'Je rijdt weer op de streep. Nu stuur je recht.'],
    teken: p => {
      let pad = ''; for (let q = 0; q <= p + 1e-9; q += .05) pad += `${pad ? 'L' : 'M'}${X(q).toFixed(1)} ${(108 - uit(q)).toFixed(1)}`;
      const x = X(p), y = 108 - uit(p), a = Math.atan2(-(uit(Math.min(3, p + .02)) - uit(Math.max(0, p - .02))), 3.7) * 57.3; let s = vak(0, 24, 360, 142, '#e9edf2', { dik: 0, r: 0 }) + lijn('M0 108H360', '#fff', 7, { stippel: true }) + lijn(pad, VAK, 3);
      s += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)})">${lijn('M-22 0H24', INKT, 5) + lijn('M14 -11V11', INKT, 4) + bol(-2, 0, 9, ORANJE)}</g>`;
      if (p > .15 && p < 1.1) s += pijl(x + 6, 160, x + 6, y + 22, BLAUW, 5) + tekst(x + 40, 158, 'wind'); if (p > 1.2 && p < 2.8) s += pijl(x + 34, y - 26, x + 34, y + 6, ROOD, 5) + tekst(x + 24, y - 22, 'terug', { anker: 'end' });
      return s + tekst(34, 16, 'links', { px: 15 }) + tekst(38, 184, 'rechts', { px: 15 });
    } });

  /* Koorts: de streefwaarde schuift, de kern volgt. */
  const KOORTS = { streef: [37, 39, 39, 37], kern: [37, 37, 39, 39] }, stap = (r, p) => { const i = Math.min(2, Math.floor(p)); return meng(r[i], r[i + 1], p - i); };
  /* Het woord volgt uit de getallen in beeld: onder de streefwaarde is het koud, erboven te warm. */
  const gevoel = (p, verschil) => verschil < 0 ? (p <= 1 ? 'te koud' : 'rillen') : verschil > 0 ? 'zweten' : p < 1 ? 'prettig' : 'niet koud';
  maak('temp-koorts', { naam: 'Bij koorts gaat de streefwaarde omhoog naar 39 graden. De kern volgt later', h: 210, duur: 12000, model: KOORTS,
    teksten: ['Gezond: de streefwaarde is 37 °C en je kern is ook 37 °C.', 'Je wordt ziek. De hypothalamus zet de streefwaarde op 39 °C. Nu is 37 °C ineens te koud.', 'Je gaat rillen. Je kern warmt op tot 39 °C.', 'Je wordt beter. De streefwaarde gaat terug naar 37 °C. Nu ben je te warm en ga je zweten.'],
    teken: p => {
      const S = stap(KOORTS.streef, p), K = stap(KOORTS.kern, p), y = v => 150 - 110 * (v - 36) / 4; let s = meter(110, 150, 110, 36, 40, K);
      for (const v of [36, 37, 38, 39, 40]) s += lijn(`M88 ${y(v)}H98`, INKT, 2) + tekst(80, y(v) + 5, v, { anker: 'end', px: 15 });
      s += lijn(`M124 ${y(S).toFixed(1)}H216`, VAK, 4, { stippel: true }) + tekst(222, y(S) + 6, `streef ${Math.round(S)} °C`, { anker: 'start', kleur: VAK });
      return s + tekst(110, 200, `kern ${Math.round(K)} °C`, { kleur: ROOD }) + tekst(280, 176, gevoel(p, Math.round(K) - Math.round(S)), { px: 20 });
    } });

  /* Natte was in droge en in vochtige lucht. */
  const WAS = { begin: 6, droog: 0, vochtig: 4 };
  maak('temp-was', { naam: 'Natte was droogt in droge lucht en blijft nat in vochtige lucht', h: 210, model: WAS,
    teksten: ['Twee natte T-shirts. Links is de lucht droog, rechts zit er al veel waterdamp in.', 'Links kan het water makkelijk verdampen. Rechts lukt dat bijna niet.', 'Links is het shirt droog. Rechts is het nog nat.'],
    teken: p => {
      const k = klem(p / 1.6); let s = vak(0, 0, 178, 210, '#fdf8ea', { dik: 0, r: 0 }) + vak(182, 0, 178, 210, '#dbe8ee', { dik: 0, r: 0 }) + lijn('M8 48H172M188 48H352', INKT, 3);
      for (let i = 0; i < 26; i++) s += bol(190 + (i * 53) % 164, 14 + (i * 37) % 176, 2.6, BLAUW, { dik: 0 }); for (let i = 0; i < 3; i++) s += bol(24 + i * 62, 24 + i * 58, 2.6, BLAUW, { dik: 0 });
      for (const [x, rest] of [[90, WAS.droog], [270, WAS.vochtig]]) {
        const over = Math.round(meng(WAS.begin, rest, k)); s += lijn(`M${x - 26} 48L${x - 54} 78L${x - 36} 92L${x - 30} 86V146H${x + 30}V86L${x + 36} 92L${x + 54} 78L${x + 26} 48Q${x} 64 ${x - 26} 48Z`, INKT, 2.5, { vul: '#f7a8a0' });
        for (let i = 0; i < over; i++) s += druppel(x - 18 + (i % 3) * 18, 90 + (i >> 1) * 20, 5);
        if (p > .1 && p < 1.5) for (let i = 0; i < (rest ? 1 : 3); i++) s += pijl(x - 18 + i * 18, 40, x - 18 + i * 18, 16, BLAUW, 3);
      }
      return s + tekst(90, 176, 'droge lucht') + tekst(270, 176, 'vochtige lucht') + (p > 1.6 ? tekst(90, 200, 'droog', { px: 19 }) + tekst(270, 200, 'nog nat', { px: 19 }) : '');
    } });
})();
