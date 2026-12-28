/* Vergelijkingen oplossen — hulpteksten bij de uitleg van de tien onderdelen (uitrol #2276, regels in LABSTIJL.md §7a), met dertien animaties.
   Sleutel = de vaste ID van een stuk uitleg (data-hulp in build2.py) of van een stap in een voorbeeld (hid in p1.js t/m pl.js).
   `geen` = waarom er geen knop staat. Gewoon script: zet window.HULP_VERGELIJKINGEN. De knoppen komen uit gedeeld/uitleghulp.js,
   de tekenhulp uit wiskunde/uitlegbeeld.js. Pas alleen dit bestand in bronnen/vergelijkingen/ aan en bouw daarna met build2.py.
   Getest in bronnen/tests/uitleghulp-ronde-12.test.mjs */
(function () {
  const { maak, zet, T, L, V, R, C, lijnpad, pijl, mens, pk, rij, nl, klem, BRUIN, VAK, INKT } = window.WisBeeld;
  const ROOD = '#c2410c', D = window.VERGELIJKHULP = {};
  const knikkers = (x, y, n, per, o = {}) => rij(n, k => C(x + 15 * (k % per), y + 15 * Math.floor(k / per), 6.5, { k: 2, d: 1.5, ...o }));
  const zak = (x, y, o = {}) => V([[x - 14, y], [x - 17, y - 20], [x - 6, y - 32], [x + 6, y - 32], [x + 17, y - 20], [x + 14, y]], { k: 1, ...o }) + L(x - 7, y - 32, x + 7, y - 32, { d: 4, o: o.o });

  /* 4 doosjes met evenveel knikkers en 3 losse: 4d + 3. In elk doosje zitten er 5. */
  D.doosjes = { a: 4, b: 3, d: 5 };
  zet('ve-doosjes', maak({ naam: 'Vier gelijke doosjes en drie losse knikkers; de doosjes gaan open', hoog: 206, scenes: [
    ['Vier dezelfde doosjes en 3 losse knikkers. In elk doosje zitten er evenveel. Hoeveel, dat weet je nog niet: noem het d.', { v: 0 }],
    ['Samen is dat 4 keer d, plus 3. Kort opgeschreven: 4d + 3. De keer laat je weg.', { v: 0 }],
    ['Open de doosjes: in elk zitten er 5. Dus d = 5. Je hebt 4 × 5 + 3 = 23 knikkers.', { v: 1 }]],
  teken: (s, i) => rij(4, j => { const x = 22 + 66 * j; return R(x, 62, 54, 48, { k: '#fff' }) + (s.v > .3 ? knikkers(x + 12, 76, 5, 3, { o: s.v }) : '') + R(x, 62 - 44 * s.v, 54, 48 - 36 * s.v, { k: '#7795e8' }) + (s.v < .5 ? T(x + 27, 93, 'd', { m: 22 }) : ''); }) + knikkers(300, 84, 3, 3) + T(148, 146, i ? '4 × d' : '', { m: 18 }) + T(314, 146, i ? '+ 3' : '', { m: 18 }) + T(180, 184, i === 0 ? '' : i === 1 ? '4d + 3' : '4 × 5 + 3 = 23', { m: 22, k: VAK }) }));

  /* Inpakken en uitpakken: x, keer 5, plus 2 geeft 37. Terug: min 2, gedeeld door 5. */
  D.pakje = { a: 5, b: 2, x: 7, c: 37 };
  zet('ve-pakje', maak({ naam: 'Een getal wordt ingepakt in een doos en in papier en daarna weer uitgepakt', hoog: 226, scenes: [
    ['5x + 2 = 37. Zo is het gemaakt: x gaat eerst keer 5 (de doos).', { d: 1, p: 0 }],
    ['Daarna komt er 2 bij (het papier eromheen).', { p: 1 }],
    ['Uitpakken doe je andersom. Eerst het papier eraf: − 2. Er blijft 5x = 35 over.', { p: 0 }],
    ['Dan pas de doos open: gedeeld door 5. Er blijft x = 7 over.', { d: 0 }]],
  teken: (s, i) => (s.p > .01 ? R(112 - 14 * s.p, 48 - 14 * s.p, 136 + 28 * s.p, 100 + 28 * s.p, { k: '#e39bc4', o: s.p }) : '') + (s.d > .01 ? R(112, 48, 136, 100, { k: '#d9b48a', o: s.d }) : '') + C(180, 98, 27, { k: 2 }) + T(180, 106, i === 3 && s.d < .1 ? '7' : 'x', { m: 24 }) + (s.d > .9 ? T(136, 74, '× 5', { m: 16 }) : '') + (s.p > .9 ? T(292, 56, '+ 2', { m: 18, k: '#a33a78' }) : '') + (i === 2 ? T(300, 56, '− 2', { m: 18, k: ROOD }) : i === 3 ? T(300, 104, ': 5', { m: 18, k: ROOD }) : '') + T(180, 208, i === 0 ? '5x' : i === 1 ? '5x + 2 = 37' : i === 2 ? '5x = 35' : 'x = 7', { m: 22, k: VAK }) }));

  /* −12 : −3 is de vraag: hoeveel briefjes van 3 schuld zijn samen 12 schuld? */
  zet('ve-schuld', maak({ naam: 'Schuldbriefjes van 3 euro worden neergelegd tot er 12 euro schuld ligt', hoog: 190, scenes: [
    ['−12 : −3 = ? Dat is de vraag: hoeveel briefjes van − 3 zijn samen − 12?', { n: 0 }],
    ['Leg ze neer: − 3, − 6, − 9, − 12.', { n: 4 }],
    ['Het zijn 4 briefjes. Een aantal is gewoon positief. Dus −12 : −3 = 4.', { n: 4 }]],
  teken: (s, i) => rij(4, k => { const u = klem(s.n - k); return u ? R(26 + 80 * k, 56 - 30 * (1 - u), 68, 56, { k: '#f6d5d0', o: u }) + T(60 + 80 * k, 80 - 30 * (1 - u), 'schuld', { m: 14, o: u }) + T(60 + 80 * k, 101 - 30 * (1 - u), '− € 3', { m: 16, k: ROOD, o: u }) : ''; }) + T(180, 36, `samen: ${s.n < .99 ? '0' : '− ' + 3 * Math.floor(s.n + .01)}`, { m: 18, k: ROOD }) + (i === 2 ? T(180, 156, '4 briefjes', { m: 22, k: VAK }) : '') }));

  /* 2 liter limonade in glazen van 0,25 liter: 8 glazen. */
  D.glazen = { kan: 2, glas: .25 };
  zet('ve-glazen', maak({ naam: 'Een kan van 2 liter wordt leeggeschonken in glazen van 0,25 liter', hoog: 206, scenes: [
    ['Een kan met 2 liter. Elk glas is 0,25 liter. Hoeveel glazen kun je vullen?', { n: 0 }],
    ['Uit 1 liter haal je al 4 glazen.', { n: 4 }],
    ['Uit 2 liter haal je er 8. Dus 2 : 0,25 = 8. Dat is hetzelfde als 2 × 4.', { n: 8 }]],
  teken: s => { const h = 128 * (1 - s.n / 8); return R(24, 166 - h, 74, h, { k: '#f6b7a8', r: false }) + lijnpad([[24, 32], [24, 166], [98, 166], [98, 32]], { d: 3 }) + lijnpad([[98, 56], [120, 62], [120, 112], [98, 118]], { d: 3 }) + L(24, 102, 38, 102, { d: 2 }) + T(61, 190, `${nl(2 - s.n / 4, 2).replace(/,?0+$/, '') || 0} liter`, { m: 15 }) + rij(8, k => { const x = 146 + 52 * (k % 4), y = 86 + 78 * Math.floor(k / 4), u = klem(s.n - k); return V([[x + 3, y - 42 * u], [x + 33, y - 42 * u], [x + 32, y], [x + 4, y]], { k: '#f6b7a8', r: false }) + lijnpad([[x, y - 50], [x + 4, y], [x + 32, y], [x + 36, y - 50]], { d: 2 }); }) + T(242, 190, `${Math.floor(s.n + .01)} glazen`, { m: 17, k: VAK }); } }));

  /* 5x + 1 = 3x + 9: aan beide kanten drie zakjes weg. In elk zakje zitten 4 knikkers. */
  D.zakjes = { a: 5, b: 1, c: 3, d: 9, x: 4 };
  zet('ve-zakjes', maak({ naam: 'Van een balans worden aan beide kanten drie zakjes weggehaald', hoog: 216, scenes: [
    ['Links 5 zakjes en 1 knikker, rechts 3 zakjes en 9 knikkers. In alle zakjes zit evenveel. De balans staat recht.', { w: 0 }],
    ['Haal links én rechts 3 zakjes weg. Je weet niet wat erin zit, maar het is links en rechts even veel.', { w: 1 }],
    ['De balans blijft recht. Er staat nu 2x + 1 = 9. Rechts zijn alle zakjes weg.', { w: 1 }]],
  teken: (s, i) => { const Y = 150, weg = o => ({ o: 1 - s.w }), up = 60 * s.w; return L(24, Y, 336, Y, { d: 5 }) + V([[180, Y + 2], [160, 190], [200, 190]], { k: 'licht' }) + rij(5, k => zak(38 + 27 * k, Y - 3 - (k > 1 ? up : 0), k > 1 ? weg() : {})) + knikkers(170, Y - 11, 1, 1) + rij(3, k => zak(212 + 27 * k, Y - 3 - up, weg())) + knikkers(302, Y - 41, 9, 3) + T(92, 210, i ? '2x + 1' : '5x + 1', { m: 18, k: VAK }) + T(180, 210, '=', { m: 20 }) + T(268, 210, i ? '9' : '3x + 9', { m: 18, k: VAK }); } }));

  /* x − 3 = 8: de −3 verhuist niet, je doet links en rechts + 3. */
  zet('ve-verhuizen', maak({ naam: 'Aan beide kanten van een vergelijking komt plus 3 erbij; links valt het weg tegen min 3', hoog: 172, scenes: [
    ['x − 3 = 8. De − 3 moet links weg.', { p: 0, w: 0 }],
    ['Doe links én rechts + 3. Dat is de balansmethode.', { p: 1 }],
    ['Links is − 3 + 3 samen 0. Dat valt weg. Rechts blijft + 3 staan.', { w: 1 }],
    ['Laat je het tussenstuk weg, dan lijkt het of − 3 is verhuisd en + 3 is geworden.', { w: 1 }]],
  teken: (s, i) => { const y = 84, m = 26, o = 1 - .82 * s.w; return T(46, y, 'x', { m }) + T(98, y, '− 3', { m, k: ROOD, o }) + (s.p > .02 ? T(156, y - 50 * (1 - s.p), '+ 3', { m, k: VAK, o: s.p * o }) + T(302, y - 50 * (1 - s.p), '+ 3', { m, k: VAK, o: s.p }) : '') + T(206, y, '=', { m }) + T(246, y, '8', { m }) + (s.w > .02 ? L(74, y + 14, 74 + 106 * s.w, y + 14 - 32 * s.w, { k: ROOD, d: 3 }) + (s.w > .9 ? T(128, y + 40, 'samen 0', { m: 15, k: ROOD }) : '') : '') + (i === 3 ? T(180, 156, 'x = 8 + 3', { m: 24, k: VAK }) : ''); } }));

  /* 3(x + 4): drie tassen met elk 1 doosje en 4 knikkers. */
  D.tassen = { k: 3, b: 4 };
  zet('ve-tassen', maak({ naam: 'Drie dezelfde tassen worden leeggehaald: drie doosjes en twaalf knikkers', hoog: 226, scenes: [
    ['3(x + 4): drie dezelfde tassen. In elke tas zit 1 doosje (x) en 4 knikkers.', { v: 0 }],
    ['Haal alle tassen leeg. Leg de doosjes bij elkaar en de knikkers bij elkaar.', { v: 1 }],
    ['Je hebt 3 doosjes en 3 × 4 = 12 knikkers: 3x + 12. De 3 geldt dus ook voor de 4!', { v: 1 }]],
  teken: (s, i) => rij(3, j => { const x = 24 + 110 * j, a = [x + 12, 66], b = [40 + 46 * j, 122], p = a.map((v, k) => v + (b[k] - v) * s.v); return R(x, 40, 92, 70, { k: '#eef2fb', o: 1 - .75 * s.v }) + lijnpad([[x + 28, 40], [x + 30, 18], [x + 62, 18], [x + 64, 40]], { d: 3, o: 1 - .75 * s.v }) + R(p[0], p[1], 34, 32, { k: 1 }) + T(p[0] + 17, p[1] + 23, 'x', { m: 20 }) + rij(4, k => { const q = [x + 62 + 16 * (k % 2), 74 + 16 * Math.floor(k / 2)], r = [226 + 17 * k, 124 + 15 * j]; return C(q[0] + (r[0] - q[0]) * s.v, q[1] + (r[1] - q[1]) * s.v, 6.5, { k: 2, d: 1.5 }); }); }) + (s.v > .95 ? T(103, 186, '3x', { m: 18 }) + T(252, 186, '12', { m: 18 }) : '') + T(180, 214, i === 2 ? '3(x + 4) = 3x + 12' : '3(x + 4)', { m: 20, k: VAK }) }));

  /* Lot start 6 m voor en loopt 1 m/s. Mo start bij 0 en loopt 3 m/s. Na 3 s zijn ze allebei bij 9 m. */
  D.inhalen = { lot: t => 6 + t, mo: t => 3 * t, t: 3, m: 9 };
  zet('ve-inhalen', maak({ naam: 'Twee lopers op een baan met hun grafieken eronder; bij het snijpunt lopen ze naast elkaar', hoog: 268, scenes: [
    ['Lot (blauw) krijgt 6 m voorsprong. Mo (oranje) begint bij 0, maar loopt harder.', { t: 0 }],
    ['Boven zie je ze lopen, eronder ontstaan hun grafieken. Na 3 seconden lopen ze naast elkaar.', { t: 3 }],
    ['Precies daar snijden de grafieken elkaar: bij 3 s zijn ze allebei bij 9 m.', { t: 3 }],
    ['Daarna is Mo verder. Zijn grafiek ligt nu hoger.', { t: 4.4 }]],
  teken: (s, i) => { const x = m => 34 + 21 * m, X = t => 64 + 54 * t, Y = m => 244 - 10.4 * m, I = D.inhalen; return L(24, 72, 346, 72) + [0, 6, 9, 12].map(m => L(x(m), 68, x(m), 76) + T(x(m), 94, `${m} m`, { m: 14 })).join('') + mens(x(I.mo(s.t)), 70, 2) + mens(x(I.lot(s.t)), 35, 1) + L(24, 37, 346, 37, { k: '#d5dbe5', d: 1.5 }) + L(64, 244, 340, 244) + L(64, 244, 64, 106) + T(36, 122, 'meter', { m: 14 }) + T(312, 236, 'tijd (s)', { m: 14 }) + rij(5, k => L(X(k), 241, X(k), 247) + T(X(k), 263, k, { m: 14 })) + L(X(0), Y(6), X(s.t), Y(I.lot(s.t)), { k: VAK, d: 4 }) + L(X(0), Y(0), X(s.t), Y(I.mo(s.t)), { k: '#d9861a', d: 4 }) + (i > 1 ? L(X(3), 244, X(3), Y(9), { k: ROOD, d: 2, s: 1 }) + L(64, Y(9), X(3), Y(9), { k: ROOD, d: 2, s: 1 }) + C(X(3), Y(9), 6, { k: ROOD }) + T(46, Y(9) + 5, '9', { m: 16, k: ROOD }) : ''); } }));

  /* Hoger of lager: het geheime getal is 28. */
  D.raad = [[50, 'te hoog'], [20, 'te laag'], [35, 'te hoog'], [28, 'goed!']];
  zet('ve-raad', maak({ naam: 'Een geheim getal tussen 0 en 60 wordt geraden; het gebied waar het kan zitten wordt steeds kleiner', hoog: 168, scenes: [
    ['Raad mijn getal. Je gokt 50. Te hoog! Alles vanaf 50 valt af.', { a: 0, b: 50 }],
    ['Je gokt 20. Te laag! Nu weet je: het zit tussen 20 en 50. Het zit klem.', { a: 20 }],
    ['Je gokt 35, ergens in het midden. Te hoog. Het zit tussen 20 en 35.', { b: 35 }],
    ['Je gokt 28. Goed! Inklemmen is precies dit spel.', { b: 35 }]],
  teken: (s, i) => { const x = v => 30 + 5 * v, Y = 92; return R(x(s.a), Y - 16, x(s.b) - x(s.a), 32, { k: 2, r: false, o: .6 }) + L(24, Y, 336, Y, { d: 3 }) + rij(7, k => L(x(10 * k), Y - 6, x(10 * k), Y + 6) + T(x(10 * k), Y + 34, 10 * k, { m: 14 })) + D.raad.slice(0, i + 1).map(([v, t], k) => C(x(v), Y, k === i ? 8 : 5, { k: k === 3 ? '#8ccf9f' : k === i ? ROOD : '#8a94a6' })).join('') + T(180, 34, `${D.raad[i][0]}: ${D.raad[i][1]}`, { m: 20, k: i === 3 ? '#17703f' : ROOD }) + T(x((s.a + s.b) / 2), 156, i < 3 ? 'hier zit het' : '', { m: 15, k: BRUIN }); } }));

  /* Een kaars van 20 cm brandt 2 cm per uur. Wanneer is hij 8 cm? Na 6 uur. */
  D.kaars = { op: t => 20 - 2 * t, doel: 8, t: 6 };
  zet('ve-kaars', maak({ naam: 'Een kaars wordt korter; gezocht wordt het uur waarop hij 8 centimeter is', hoog: 230, scenes: [
    ['Een kaars van 20 cm wordt elk uur 2 cm korter. Na hoeveel uur is hij nog 8 cm?', { t: 0 }],
    ['Probeer 4 uur: hij is nog 12 cm. Te veel! Moet je tijd kleiner of groter worden?', { t: 4 }],
    ['Groter! De kaars moet langer branden om korter te worden. Na 6 uur is hij 8 cm.', { t: 6 }]],
  teken: (s, i) => { const y = c => 196 - 7.6 * c, h = D.kaars.op(s.t); return L(70, 196, 250, 196, { d: 4 }) + R(112, y(h), 44, 7.6 * h, { k: '#f3e3b0' }) + L(134, y(h), 134, y(h) - 8) + `<path d="M134 ${(y(h) - 27).toFixed(1)}q9 12 0 20q-9 -8 0 -20z" fill="#f4b03c" stroke="${ROOD}" stroke-width="1.5"/>` + L(92, y(8), 196, y(8), { k: ROOD, d: 2.5, s: 1 }) + T(202, y(8) + 5, 'doel: 8 cm', { m: 15, k: ROOD, a: 'start' }) + T(284, 62, `${nl(s.t, 0)} uur`, { m: 20, k: VAK }) + T(284, 88, `${nl(h, 0)} cm`, { m: 20 }) + (i === 1 ? T(284, 116, 'te veel', { m: 16, k: ROOD }) : i === 2 && s.t > 5.9 ? T(284, 116, '✓ klopt', { m: 16, k: '#17703f' }) : '') + T(134, 218, 'kaars', { m: 14 }); } }));

  /* Een taxi: 4 euro instappen, 2 euro per km. */
  D.taxi = { b: 4, a: 2 };
  zet('ve-taxi', maak({ naam: 'Een taxi rijdt 5 kilometer; de meter begint bij 4 euro en telt 2 euro per kilometer', hoog: 196, scenes: [
    ['Je stapt in een taxi. Je hebt nog niets gereden en de meter staat al op € 4. Dat is het begingetal.', { k: 0 }],
    ['Elke kilometer komt er € 2 bij. Dat is het stijggetal.', { k: 1 }],
    ['Na 5 km: 4 + 2 × 5 = € 14. Het begingetal tel je één keer, het stijggetal elke kilometer.', { k: 5 }]],
  teken: (s, i) => { const x = 30 + 50 * s.k, n = Math.floor(s.k + .01); return R(108, 14, 144, 48, { k: '#1b2436' }) + `<text x="180" y="47" font-size="26" font-weight="700" text-anchor="middle" fill="#ffd45e">€ ${4 + 2 * n},00</text>` + L(16, 142, 344, 142, { d: 4 }) + rij(6, k => L(30 + 50 * k, 138, 30 + 50 * k, 148) + T(30 + 50 * k, 168, k ? `${k} km` : '0', { m: 14 })) + rij(5, k => s.k >= k + .98 ? T(55 + 50 * k, 188, '+ 2', { m: 15, k: ROOD }) : '') + V([[x - 22, 134], [x - 22, 120], [x - 13, 118], [x - 7, 104], [x + 12, 104], [x + 20, 118], [x + 32, 121], [x + 32, 134]], { k: '#f4c542' }) + C(x - 10, 135, 6, { k: INKT }) + C(x + 20, 135, 6, { k: INKT }); } }));

  /* Van (1, 2) naar (4, 11): 3 naar rechts, 9 omhoog. Drie gelijke treden van 3. */
  D.trap = { p: [1, 2], q: [4, 11], a: 3, b: -1 };
  /* −(9 − 2): eerst 2 cadeau, dan alles omkeren. Op een getallenlijn. */
  D.spiegel = [9, -2, -9, 2];
  zet('ve-spiegel', maak({ naam: 'Een wandeling van 9 vooruit en 2 terug wordt gespiegeld in 0: 9 terug en 2 vooruit', hoog: 200, scenes: [
    ['9 − 2: loop vanaf 0 eerst 9 naar rechts en dan 2 terug. Je staat op 7.', { m: 1 }],
    ['De min keert de hele wandeling om. Rechts wordt links, en terug wordt vooruit.', { m: -1 }],
    ['Je loopt nu 9 naar links en 2 naar rechts: −9 + 2 = −7. Beide tekens zijn dus omgedraaid.', { t: 1 }]],
  teken: s => { const x = v => 180 + v * 16.5 * s.m, y = 116; return L(16, y, 344, y, { d: 3 }) + rij(5, i => { const v = -10 + i * 5; return L(180 + v * 16.5, y - 6, 180 + v * 16.5, y + 6) + T(180 + v * 16.5, y + 28, nl(v)); }) + (Math.abs(s.m) > .25 ? pijl(x(0), y - 34, x(9), y - 34, { k: VAK, d: 4 }) + pijl(x(9), y - 62, x(7), y - 62, { k: ROOD, d: 4 }) : '') + C(x(7), y, 7, { k: 2 }) + (s.m > .98 ? T(x(4.5), 70, '+ 9', { k: VAK, m: 18 }) + T(x(8), 42, '− 2', { k: ROOD, m: 18 }) : s.m < -.98 ? T(x(4.5), 70, '− 9', { k: VAK, m: 18 }) + T(x(8), 42, '+ 2', { k: ROOD, m: 18 }) : '') + (s.t > .5 ? T(180, 186, '−(9 − 2) = −9 + 2 = −7', { m: 18 }) : ''); } }));

  zet('ve-trap', maak({ naam: 'Tussen twee punten van een lijn worden drie gelijke traptreden getekend', hoog: 262, scenes: [
    ['Twee punten op een lijn: (1, 2) en (4, 11).', { h: 0, v: 0, t: 0 }],
    ['Van het ene naar het andere punt ga je 3 naar rechts en 9 omhoog.', { h: 1, v: 1 }],
    ['Verdeel het over 3 gelijke treden: 9 : 3 = 3. Per stap naar rechts ga je 3 omhoog. Dus a = 3.', { t: 3 }]],
  teken: s => { const x = v => 70 + 52 * v, y = v => 236 - 18.5 * v, tr = []; for (let k = 0; k < 3; k++) { const u = klem(s.t - k); if (u > 0) tr.push([x(1 + k), y(2 + 3 * k)], [x(1 + k + Math.min(1, 2 * u)), y(2 + 3 * k)], [x(1 + k + Math.min(1, 2 * u)), y(2 + 3 * k + 3 * Math.max(0, 2 * u - 1))]); } return rij(5, k => L(x(k), y(0), x(k), y(12), { k: '#e5e9f0', d: 1 })) + rij(7, k => L(x(0), y(2 * k), x(5), y(2 * k), { k: '#e5e9f0', d: 1 })) + L(x(0), y(0), x(5), y(0)) + L(x(0), y(0), x(0), y(12)) + rij(4, k => T(x(k + 1), y(0) + 20, k + 1, { m: 14 })) + [2, 5, 8, 11].map(v => T(x(0) - 14, y(v) + 5, v, { m: 14 })).join('') + L(x(.5), y(.5), x(4.3), y(11.9), { k: VAK, d: 3 }) + (s.t < .02 ? (s.h > .02 ? L(x(1), y(2), x(1 + 3 * s.h), y(2), { k: BRUIN, d: 4, s: 1 }) + L(x(4), y(2), x(4), y(2 + 9 * s.v), { k: ROOD, d: 4, s: 1 }) + (s.h > .9 ? T(x(2.6), y(2) + 20, '3 naar rechts', { m: 15, k: BRUIN }) + T(x(4) + 6, y(5.6), '9 omhoog', { m: 14, k: ROOD, a: 'start' }) : '') : '') : lijnpad(tr, { k: ROOD, d: 4 }) + [0, 1, 2].map(k => s.t > k + .95 ? T(x(2 + k) + 8, y(3.3 + 3 * k), '+ 3', { m: 15, k: ROOD, a: 'start' }) : '').join('')) + C(x(1), y(2), 6, { k: 2 }) + C(x(4), y(11), 6, { k: 2 }); } }));

  const doetVoor = 'het voorbeeld doet deze stap voor, met de uitleg ernaast';
  window.HULP_VERGELIJKINGEN = {
    /* 1 Wat is een vergelijking? */
    'begrippen': {
      snap: `<p>Rekenen met een letter voelt gek. Zie de letter als een <b>dicht doosje</b>. Er zit een getal in, maar je weet nog niet welk.</p><div data-uh-anim="ve-doosjes"></div>` },
    'bedekken': { geen: 'het voorbeeld eronder doet het bedekken voor' },
    'p1-verhaal': { geen: 'vertelt alleen het verhaal' }, 'p1-bedek': { geen: doetVoor }, 'p1-keer': { geen: doetVoor }, 'p1-oplossing': { geen: 'noemt de oplossing' }, 'p1-controle': { geen: 'invullen en uitrekenen' },
    /* Oplossen met grafieken */
    'grafiek-stappen': { geen: 'het voorbeeld eronder loopt dezelfde stappen langs' },
    'grafiek-assen': { geen: 'één duidelijke regel' },
    'grafiek-zelf': { geen: 'legt uit hoe je in Oefenen tekent' },
    'grafiek-hoogste': { geen: 'één duidelijke regel; je ziet het ook in de hulp bij het snijpunt' },
    'pg-vraag': { geen: 'stelt alleen de vraag' }, 'pg-tabel': { geen: doetVoor }, 'pg-lijn': { geen: doetVoor }, 'pg-tweede': { geen: 'zelfde werk als bij de eerste formule' },
    'pg-snijpunt': {
      snap: `<p>Wat <b>betekent</b> zo'n snijpunt? Denk aan twee lopers. De een krijgt voorsprong, de ander loopt harder. Op één moment lopen ze naast elkaar.</p><div data-uh-anim="ve-inhalen"></div><p>In een grafiek met geld is het net zo: daar zijn de twee bedragen even groot.</p>` },
    'pg-antwoord': { geen: 'leest het snijpunt af' },
    'pgs-gelijk': { geen: 'wat gelijk betekent, staat in de hulp bij het snijpunt' }, 'pgs-x': { geen: 'gewone balansmethode; de hulp staat bij De balansmethode' }, 'pgs-getal': { geen: 'gewone balansmethode' }, 'pgs-deel': { geen: 'gewone balansmethode' }, 'pgs-y': { geen: 'invullen en uitrekenen' },
    /* Inklemmen */
    'klem-vergelijking': { geen: 'het voorbeeld Van verhaal naar vergelijking doet dit voor' },
    'klem-uitproberen': {
      snap: `<p>Inklemmen is geen wild gokken. Ken je het spel <b>hoger of lager</b>? Na elke gok weet je meer.</p><div data-uh-anim="ve-raad"></div><p>Kies dus een getal tussen je twee grenzen.</p>` },
    'klem-schatten': { geen: 'één duidelijke tip' },
    'klem-grenzen': { geen: 'legt uit hoe het oefendeel Stap voor stap inklemmen werkt' },
    'klem-dalend': {
      snap: `<p>Komt er te veel uit, en moet je dan toch een <b>groter</b> getal proberen? Bij iets dat korter wordt wel. Denk aan een kaars.</p><div data-uh-anim="ve-kaars"></div><p>Kijk dus eerst: wordt de uitkomst groter of kleiner als het getal groeit?</p>` },
    'pk-vraag': { geen: 'stelt alleen de vraag' }, 'pk-20': { geen: doetVoor }, 'pk-15': { geen: doetVoor }, 'pk-18': { geen: doetVoor }, 'pk-17': { geen: 'noemt de oplossing' },
    'pkv-formule': { geen: 'vertelt alleen het verhaal' }, 'pkv-invullen': { geen: doetVoor }, 'pkv-omdraaien': { geen: 'één duidelijke regel' },
    /* De balansmethode */
    'balans-waarom': { geen: 'de balans verderop laat dit zien' },
    'balans-stappen': {
      snap: `<p>Waarom <b>eerst</b> het losse getal weg en dan pas delen? Een vergelijking is als een cadeau. Wat er als laatste omheen ging, gaat er als eerste af.</p><div data-uh-anim="ve-pakje"></div>` },
    'balans-schrift': { geen: 'gaat over opschrijven; Zo schrijf je het op staat eronder' },
    'balans-letter': { geen: 'één duidelijke regel' },
    'p2-start': { geen: 'legt alleen de balans klaar' }, 'p2-min': { geen: doetVoor }, 'p2-deel': { geen: doetVoor }, 'p2-controle': { geen: 'invullen en uitrekenen' },
    /* Minnen en kommagetallen */
    'min-weghalen': { geen: 'de vergelijking met een schuld staat er al' },
    'min-voor-x': { geen: 'de hulp staat bij het voorbeeld, waar je echt deelt door een min-getal' },
    'min-een-x': { geen: 'één duidelijke regel' },
    'kommagetal': {
      snap: `<p>Je deelt, en toch wordt het getal <b>groter</b>. Kan dat? Ja, als je deelt door een getal kleiner dan 1. Denk aan limonade.</p><div data-uh-anim="ve-glazen"></div><p>Bij 0,05 past er nog meer in: 20 keer in elke 1.</p>`,
      voorkennis: [{ naar: '../../rekenen/rekenen-met-kommagetallen.html', tekst: 'Rekenen met kommagetallen', waarom: 'Daar oefen je delen door een kommagetal.' }] },
    'min-regel': { geen: 'herhaalt de twee vaste stappen' },
    'p3-start': { geen: 'wijst het losse getal aan' }, 'p3-plus': { geen: doetVoor },
    'p3-deel': {
      snap: `<p>Waarom is min gedeeld door min <b>plus</b>? Delen is vragen: hoe vaak past het erin? Neem −12 : −3.</p><div data-uh-anim="ve-schuld"></div><p>Controleer met keer: −3 × 4 = −12.</p>`,
      voorkennis: [{ naar: '../../rekenen/negatieve-getallen.html', tekst: 'Negatieve getallen', waarom: 'Daar oefen je rekenen met min-getallen.' }] },
    'p3-controle': { geen: 'invullen en uitrekenen' },
    /* x aan beide kanten */
    'beide-leden': { geen: 'benoemt links en rechts' },
    'beide-stappen': {
      snap: `<p>Hoe kun je 3<i>x</i> weghalen als je niet weet wat <i>x</i> is? Dat hoeft ook niet. Als je links en rechts maar <b>evenveel zakjes</b> weghaalt.</p><div data-uh-anim="ve-zakjes"></div>` },
    'beide-komma': { geen: 'één duidelijke regel' },
    'p4-start': { geen: 'wijst de x rechts aan' }, 'p4-x': { geen: 'de hulp hierover staat boven, bij de stappen' }, 'p4-getal': { geen: doetVoor }, 'p4-deel': { geen: doetVoor },
    /* Termen overbrengen */
    'over-voorbeeld': {
      snap: `<p>Waarom verandert het <b>teken</b>? Er verhuist eigenlijk niets. Je doet nog steeds links en rechts hetzelfde, maar je schrijft één regel minder op.</p><div data-uh-anim="ve-verhuizen"></div><p>Bij een plus gaat het net zo, maar dan met min.</p>` },
    'over-regel': { geen: 'één duidelijke regel; waarom hij klopt, staat in de hulp erboven' },
    'over-stappen': { geen: 'het voorbeeld eronder loopt dezelfde stappen langs' },
    'over-lineair': { geen: 'zegt al wat er wel en niet in een lineaire vergelijking staat' },
    'p5-start': { geen: 'zegt alleen wat waarheen moet' }, 'p5-over': { geen: doetVoor }, 'p5-herleid': { geen: doetVoor }, 'p5-deel': { geen: doetVoor },
    'p5v-start': { geen: 'zegt alleen wat waarheen moet' }, 'p5v-getal': { geen: 'het beeld laat de term verhuizen' }, 'p5v-x': { geen: 'het beeld laat de term verhuizen' }, 'p5v-herleid': { geen: 'samen nemen; het beeld doet het voor' }, 'p5v-deel': { geen: 'noemt de oplossing' },
    /* Haakjes */
    'haakjes-keer': {
      snap: `<p>Vaak gaat het <b>tweede</b> stuk mis: 3(<i>x</i> + 4) is geen 3<i>x</i> + 4. Denk aan drie dezelfde tassen.</p><div data-uh-anim="ve-tassen"></div><p>Trek in gedachten een boogje naar elk stuk tussen de haakjes.</p>` },
    'haakjes-min': {
      snap: `<p>Een min voor de haakjes geldt voor <b>alles</b> tussen de haakjes. Elk teken draait dus om. Probeer het met gewone getallen.</p><p class="uh-som">−(9 − 2) = −7<br>−9 + 2 = −7: dat klopt<br>−9 − 2 = −11: dat klopt niet</p><div data-uh-anim="ve-spiegel"></div>` },
    'haakjes-schema': { geen: 'zelfde stappen als eerder, met de haakjes ervoor' },
    'p6-start': { geen: 'wijst de haakjes aan' }, 'p6-haakjes': { geen: doetVoor }, 'p6-herleid': { geen: doetVoor }, 'p6-over': { geen: doetVoor }, 'p6-samen': { geen: doetVoor }, 'p6-deel': { geen: doetVoor },
    /* Formules en lijnen */
    'lijn-schema': {
      snap: `<p>Welk getal is wat? Denk aan een <b>taxi</b>. Je betaalt iets om in te stappen, en daarna iets per kilometer.</p><div data-uh-anim="ve-taxi"></div><p class="uh-som">bedrag (€) = 4 + 2<i>k</i></p>` },
    'lijn-letter': { geen: 'gaat over opschrijven en over het aflezen van een tabel' },
    'lijn-lineair': { geen: 'drie losse regels; het voorbeeld eronder doet ze voor' },
    'lijn-rc': {
      snap: `<p>Hoe haal je <i>a</i> uit <b>twee punten</b>? Teken een trap tussen de punten. Alle treden zijn even hoog.</p><div data-uh-anim="ve-trap"></div><p>Gaat de lijn omlaag? Dan is <i>a</i> een min-getal.</p>` },
    'plk-vraag': { geen: 'stelt alleen de vraag' }, 'plk-as': { geen: doetVoor }, 'plk-begin': { geen: 'de hulp hierover staat boven, bij het schema' }, 'plk-stijg': { geen: 'de hulp hierover staat boven, bij het schema' }, 'plk-letter': { geen: doetVoor },
    'plt-vraag': { geen: 'legt alleen de formule klaar' }, 'plt-b': { geen: doetVoor }, 'plt-a': { geen: 'het beeld tekent de treden' }, 'plt-lijn': { geen: 'één handeling' }, 'plt-punt': { geen: 'invullen en uitrekenen' },
    /* Alles door elkaar */
    'elkaar-vragen': { geen: 'keuzelijst; elke stap is uitgelegd in een eerder onderdeel' },
    'elkaar-controle': { geen: 'één duidelijke regel' },
    'p7-start': { geen: 'wijst de haakjes aan' }, 'p7-haakjes': { geen: doetVoor }, 'p7-herleid': { geen: doetVoor }, 'p7-over': { geen: doetVoor }, 'p7-samen': { geen: doetVoor }, 'p7-deel': { geen: doetVoor },
    vervolg: [
      { naar: '../letterslab.html', tekst: 'Rekenen met letters', waarom: 'Daar oefen je herleiden en haakjes. Dit is stof voor havo en vwo.' },
      { naar: '../ongelijkhedenlab.html', tekst: 'Ongelijkheden', waarom: 'Daar los je op wanneer iets groter of kleiner is. Dit is stof voor havo en vwo.' }]
  };
})();
