/* Kwadratische vergelijkingen: hulpteksten bij de uitgewerkte voorbeelden in Uitleg (uitrol #2276, ronde 16; regels in LABSTIJL.md §7a), met negentien animaties.
   Elk voorbeeld in uitleg.js krijgt een blok; STAPPEN geeft de ID's per onderwerp, in de volgorde van de voorbeelden. `geen` = waarom er geen knop is.
   Gewoon script, na ../uitlegbeeld.js en ../uitlegrooster.js. De knoppen komen uit gedeeld/uitleghulp.js. Getest in bronnen/tests/uitleghulp-ronde-16.test.mjs */
(function () {
  const { maak, zet, T, L, R, C, V, lijnpad, pijl, draai, rij, nl, klem, VAK, INKT, BRUIN } = globalThis.WisBeeld, { stelsel } = globalThis.WisRooster;
  const M = {}, ROOD = '#c2410c', GRIJS = '#8a94a6';
  const stip = (S, x, y, k = ROOD, o) => C(S.X(x), S.Y(y), 6, { k, r: '#fff', o }), heel = v => nl(v, Math.abs(v - Math.round(v)) < .01 ? 0 : 1);
  const tus = (a, b, u) => a + (b - a) * u, som = (t, y = 0, o = {}) => T(180, y, t, { m: 19, k: ROOD, ...o });
  const kies = (lijst, i, u) => lijst[u < .5 && i ? i - 1 : i];

  /* x² + 4x + 3 = 2x + 11 op een weegschaal. */
  M.balans = { x: 2, l: x => x * x + 4 * x + 3, r: x => 2 * x + 11 };
  zet('kv-balans', maak({ naam: 'Een weegschaal: aan beide kanten gaat hetzelfde eraf en hij blijft in evenwicht', hoog: 206, scenes: [
    ['Zie een vergelijking als een weegschaal in evenwicht. Links ligt x² + 4x + 3, rechts 2x + 11.', { a: 0, b: 0 }],
    ['Haal aan beide kanten 2x weg. De weegschaal blijft in evenwicht.', { a: 1 }],
    ['Haal ook aan beide kanten 3 weg. Over blijft x² + 2x = 8. Dat is veel korter, maar x is hetzelfde gebleven.', { b: 1 }]],
    teken: (s, i, u) => { const blok = (x, b, t, k, w = 0) => R(x, 104 - 34 - 46 * w, b, 34, { k, o: 1 - w }) + T(x + b / 2, 104 - 12 - 46 * w, t, { m: 15, o: 1 - w });
      return L(180, 112, 180, 164, { d: 6, k: GRIJS }) + V([[150, 172], [210, 172], [180, 156]], { k: GRIJS }) + L(20, 112, 340, 112, { d: 5 }) + blok(16, 40, 'x²', 1) + [0, 1].map(j => blok(58 + j * 24, 22, 'x', 2)).join('') + [0, 1].map(j => blok(106 + j * 24, 22, 'x', 2, s.a)).join('') + blok(154, 18, '3', 3, s.b)
        + [0, 1].map(j => blok(196 + j * 24, 22, 'x', 2, s.a)).join('') + blok(246, 18, '3', 3, s.b) + blok(266, 60, '8', 3) + (s.b < .5 ? T(296, 128, '3 + 8 = 11', { m: 14 }) : '') + som(kies(['x² + 4x + 3 = 2x + 11', 'x² + 2x + 3 = 11', 'x² + 2x = 8'], i, u), 200); } }));

  /* 3(x − 1)² = 12 met een bordje. */
  M.bordje = { f: x => 3 * (x - 1) ** 2, op: [3, -1] };
  zet('kv-bordje', maak({ naam: 'Een bordje dekt een stuk van de vergelijking af; steeds wordt gevraagd wat eronder ligt', hoog: 176, scenes: [
    ['De vergelijking 3(x − 1)² = 12.', { n: 0 }],
    ['Leg een bordje op (x − 1)². Er staat nu: 3 keer iets is 12. Onder het bordje zit dus 4.', { n: 1 }],
    ['Maak het bordje kleiner: leg het op x − 1. Er staat: iets in het kwadraat is 4. Dat is 2, maar ook −2.', { n: 2 }],
    ['Haal het bordje weg. x − 1 = 2 geeft x = 3. x − 1 = −2 geeft x = −1.', { n: 3 }]],
    teken: s => { const a = 1 - klem(Math.abs(s.n - 1)), b = 1 - klem(Math.abs(s.n - 2)), bord = (x, w, t, o) => o <= 0 ? '' : R(x, 34 - 40 * (1 - o), w, 46, { k: 2, d: 3, o }) + T(x + w / 2, 65 - 40 * (1 - o), t, { m: 24, o });
      return (s.n < 1.5 ? T(98, 66, '3', { m: 28 }) + T(172, 66, '(x − 1)²', { m: 28 }) + T(272, 66, '= 12', { m: 28 }) : s.n < 2.5 ? T(150, 66, '(x − 1)²', { m: 28 }) + T(246, 66, '= 4', { m: 28 }) : T(180, 52, 'x − 1 = 2 of x − 1 = −2', { m: 20 }) + T(180, 92, 'x = 3 of x = −1', { m: 22, k: VAK })) + (s.n < 1.5 ? bord(114, 118, '?', a) : bord(100, 86, '?', b))
        + (a > .6 ? som('3 · ? = 12, dus ? = 4', 134) : b > .6 ? som('?² = 4, dus ? = 2 of ? = −2', 134) : ''); } }));

  /* x² − 16 knippen en plakken tot (x + 4)(x − 4). */
  M.verschil = { opp: x => x * x - 16, na: x => (x + 4) * (x - 4) };
  zet('kv-knip', maak({ naam: 'Uit een vierkant wordt een hoekje geknipt; de strook erboven draait en past ernaast', hoog: 218, scenes: [
    ['Een vierkant van x bij x. Knip er een hoekje van 4 bij 4 uit. Er blijft x² − 16 over.', { k: 0, u: 0, w: 0 }],
    ['Knip de bovenste strook los. Die is x − 4 lang en 4 hoog.', { k: 1 }],
    ['Draai de strook een kwartslag en leg hem ernaast. Hij past precies.', { u: 1 }],
    ['Nu is het een rechthoek van x + 4 bij x − 4. Dus x² − 16 = (x + 4)(x − 4).', { w: 1 }]],
    teken: s => { const x0 = 50, y0 = 194, X = 160, h = 44, l = X - h, mid = [tus(x0 + l / 2, x0 + X + h / 2, s.u), tus(y0 - l - h / 2 - 8 * s.k, y0 - l / 2, s.u)], p = draai([[mid[0] - l / 2, mid[1] - h / 2], [mid[0] + l / 2, mid[1] - h / 2], [mid[0] + l / 2, mid[1] + h / 2], [mid[0] - l / 2, mid[1] + h / 2]], mid, 90 * s.u);
      return R(x0, y0 - l, X, l, { k: 1 }) + (s.u < .98 ? R(x0 + l, y0 - X, h, h, { k: 'none', r: GRIJS }) + T(x0 + l + h / 2, y0 - X + 28, '16', { m: 16, k: GRIJS, o: 1 - s.u }) : '') + V(p, { k: 2 }) + T(x0 + X / 2, y0 + 19, 'x', { k: VAK }) + (s.w > .5 ? T(x0 + X + h / 2, y0 + 19, '4', { k: BRUIN }) + T(x0 - 22, y0 - l / 2, 'x − 4', { m: 15 }) + T(302, 60, 'x² − 16', { m: 16 }) + T(302, 84, '= (x+4)(x−4)', { m: 14, k: ROOD }) : (s.u > .5 ? T(x0 - 22, y0 - l / 2, 'x − 4', { m: 15 }) : T(x0 - 12, y0 - X / 2 + 12, 'x', { k: VAK }))); } }));

  /* x² + 7x + 10 als rechthoek van x + 5 bij x + 2. */
  M.rechthoek = { p: 5, q: 2, som: 7, product: 10 };
  zet('kv-rechthoek', maak({ naam: 'Een vierkant, zeven stroken en tien blokjes schuiven samen tot één rechthoek', hoog: 212, scenes: [
    ['Leg x² + 7x + 10 neer: één vierkant, 7 stroken van x en 10 blokjes. Kun je er een rechthoek van maken?', { u: 0, v: 0, w: 0 }],
    ['Verdeel de 7 stroken: 5 rechts en 2 eronder.', { u: 1 }],
    ['In de hoek is plek voor 5 keer 2 = 10 blokjes. Dat past precies.', { v: 1 }],
    ['De rechthoek is x + 5 bij x + 2. Je zocht dus twee getallen met som 7 en product 10.', { w: 1 }]],
    teken: s => { const x0 = 44, y0 = 24, X = 92, e = 18; return R(x0, y0, X, X, { k: 1 }) + T(x0 + X / 2, y0 + X / 2 + 6, 'x²')
      + rij(7, i => { const a = [170 + i * 25, y0], bij = i < 5; if (bij) return R(tus(a[0], x0 + X + i * e, s.u), y0, e, X, { k: 2 }); const c = [a[0] + e / 2, a[1] + X / 2], n = [x0 + X / 2, y0 + X + (i - 5 + .5) * e], m = [tus(c[0], n[0], s.u), tus(c[1], n[1], s.u)]; return V(draai([[m[0] - e / 2, m[1] - X / 2], [m[0] + e / 2, m[1] - X / 2], [m[0] + e / 2, m[1] + X / 2], [m[0] - e / 2, m[1] + X / 2]], m, 90 * s.u), { k: 2 }); })
      + rij(10, i => R(tus(120 + i * 22, x0 + X + (i % 5) * e, s.v), tus(182, y0 + X + Math.floor(i / 5) * e, s.v), e, e, { k: 3, d: 1.5 }))
      + (s.w > 0 ? L(x0, 168, x0 + X + 5 * e, 168, { k: VAK, d: 4, o: s.w }) + T(x0 + X, 190, 'x + 5', { k: VAK, o: s.w }) + L(x0 - 8, y0, x0 - 8, y0 + X + 2 * e, { k: ROOD, d: 4, o: s.w }) + T(20, 96, 'x+2', { m: 14, k: ROOD, o: s.w }) + T(294, 90, '5 + 2 = 7', { m: 16, o: s.w }) + T(294, 116, '5 · 2 = 10', { m: 16, o: s.w }) : ''); } }));

  /* 5x² − 10x = 0: delen door x maakt van twee oplossingen één. */
  M.kwijt = { f: x => 5 * x * x - 10 * x, g: x => 5 * x - 10 };
  zet('kv-kwijt', maak({ naam: 'De parabool heeft twee nulpunten; na delen door x blijft een lijn met één nulpunt over', hoog: 226, scenes: [
    ['5x² − 10x = 0. De parabool y = 5x² − 10x is op twee plekken 0: bij x = 0 en bij x = 2.', { u: 0 }],
    ['Deel je door x, dan houd je 5x − 10 = 0 over. Dat is een rechte lijn. Die is alleen nog 0 bij x = 2.', { u: 1 }],
    ['De oplossing x = 0 ben je kwijt. Door 0 mag je ook niet delen. Haal x daarom buiten haakjes: 5x(x − 2) = 0.', { v: 1 }]],
    teken: s => { const S = stelsel({ x: [-1, 3], y: [-10, 15], h: 176, ystap: 5 }); return S.raster({ xs: [1, 2, 3], ys: [-5, 5, 10] }) + S.graf(M.kwijt.f, { k: s.u > .5 ? GRIJS : VAK, s: s.u > .5 ? 1 : 0, o: 1 - s.u * .3 }) + (s.u > 0 ? S.graf(M.kwijt.g, { k: VAK, o: s.u }) : '') + stip(S, 2, 0) + stip(S, 0, 0, s.u > .5 ? '#fff' : ROOD) + (s.u > .5 ? C(S.X(0), S.Y(0), 9, { k: 'none', r: ROOD, d: 2.5 }) + T(S.X(0) + 14, S.Y(0) - 12, 'kwijt', { m: 15, k: ROOD, a: 'start' }) : '') + T(180, 220, s.v > .5 ? '5x(x − 2) = 0' : s.u > .5 ? '5x − 10 = 0' : '5x² − 10x = 0', { m: 18, k: ROOD }); } }));

  /* x² + 8x = 9: de strook in tweeën, het hoekje van 16 erbij. */
  M.vul = { half: 4, hoek: 16, rechts: 25, op: [1, -9] };
  zet('kv-aanvullen', maak({ naam: 'Een strook van 8 wordt in twee helften gelegd en het hoekje van 16 wordt aangevuld', hoog: 218, scenes: [
    ['x² + 8x = 9. Leg x² neer als vierkant en 8x als strook van 8 breed.', { h: 0, k: 0 }],
    ['Snijd de strook doormidden: twee stroken van 4. Leg er één onder het vierkant.', { h: 1 }],
    ['Bijna een vierkant! Er mist een hoekje van 4 bij 4. Leg er 16 bij, ook aan de rechterkant: 9 + 16 = 25.', { k: 1 }]],
    teken: (s, i, u) => { const x0 = 40, y0 = 16, X = 108, e = 44, m = [tus(x0 + X + e * 1.5, x0 + X / 2, s.h), tus(y0 + X / 2, y0 + X + e / 2, s.h)]; return R(x0, y0, X, X, { k: 1 }) + T(x0 + X / 2, y0 + X / 2 + 6, 'x²') + R(x0 + X, y0, e, X, { k: 2 }) + T(x0 + X + e / 2, y0 + X / 2 + 6, '4x') + V(draai([[m[0] - e / 2, m[1] - X / 2], [m[0] + e / 2, m[1] - X / 2], [m[0] + e / 2, m[1] + X / 2], [m[0] - e / 2, m[1] + X / 2]], m, -90 * s.h), { k: 2 }) + T(m[0], m[1] + 6, '4x')
      + (s.h > .9 ? R(x0 + X, y0 + X, e, e, { k: s.k > 0 ? 3 : 'none', s: s.k > 0 ? 0 : 1, o: s.k > 0 ? s.k : 1 }) + T(x0 + X + e / 2, y0 + X + e / 2 + 6, s.k > .5 ? '16' : '?') : '') + T(282, 70, kies(['x² + 8x = 9', 'x² + 4x + 4x = 9', '(x + 4)² = 25'], i, u), { m: 16, k: ROOD }) + (s.k > .5 ? T(282, 98, 'x + 4 = 5', { m: 15 }) + T(282, 120, 'of x + 4 = −5', { m: 15 }) : ''); } }));

  /* Al-Chwarizmi: x² + 10x = 39 met vier stroken van 2,5 rondom. */
  M.bagdad = { strook: 10 / 4, hoeken: 4 * 2.5 ** 2, samen: 39 + 25, x: Math.sqrt(64) - 5 };
  zet('kv-bagdad', maak({ naam: 'Vier stroken schuiven rond een vierkant; vier hoekjes maken het tot een groot vierkant', hoog: 222, scenes: [
    ['x² + 10x = 39. Snijd 10x in vier stroken van 2½ breed.', { u: 0, h: 0, z: 0 }],
    ['Leg aan elke kant van het vierkant één strook. Samen is dat 39.', { u: 1 }],
    ['Vul de vier hoekjes op. Elk hoekje is 2½ · 2½ = 6¼, samen 25. Het grote vierkant is nu 39 + 25 = 64.', { h: 1 }],
    ['64 is 8 keer 8. De zijde is dus 8. Haal er twee keer 2½ af: x = 3.', { z: 1 }]],
    teken: s => { const c = [112, 104], X = 92, e = 34, q = (X + e) / 2, doel = [[c[0] + q, c[1], 0], [c[0] - q, c[1], 0], [c[0], c[1] - q, 90], [c[0], c[1] + q, 90]]; return R(c[0] - X / 2, c[1] - X / 2, X, X, { k: 1 }) + T(c[0], c[1] + 6, s.z > .5 ? 'x = 3' : 'x²')
      + doel.map((d, i) => { const m = [tus(206 + i * 40, d[0], s.u), tus(c[1], d[1], s.u)]; return V(draai([[m[0] - e / 2, m[1] - X / 2], [m[0] + e / 2, m[1] - X / 2], [m[0] + e / 2, m[1] + X / 2], [m[0] - e / 2, m[1] + X / 2]], m, d[2] * s.u), { k: 2 }) + T(m[0], m[1] + 5, '2½x', { m: 14 }); }).join('')
      + (s.h > 0 ? [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => R(c[0] + a * q - e / 2, c[1] + b * q - e / 2, e, e, { k: 3, o: s.h }) + T(c[0] + a * q, c[1] + b * q + 5, '6¼', { m: 14, o: s.h })).join('') + T(286, 90, '39 + 25 = 64', { m: 17, k: ROOD, o: s.h }) : '') + (s.z > 0 ? L(c[0] - X / 2 - e, 204, c[0] + X / 2 + e, 204, { k: VAK, d: 4, o: s.z }) + T(286, 120, 'zijde = 8', { m: 17, k: VAK, o: s.z }) + T(286, 146, '8 − 5 = 3', { m: 17, o: s.z }) : ''); } }));

  /* (x − 3)² = 5: x ligt √5 van 3 af, naar twee kanten. */
  M.afstand = { m: 3, r: Math.sqrt(5) };
  zet('kv-afstand', maak({ naam: 'Vanaf 3 springt een punt even ver naar rechts en naar links op de getallenlijn', hoog: 176, scenes: [
    ['(x − 3)² = 5 vraagt: welke getallen liggen precies √5 van 3 af? √5 is ongeveer 2,24.', { a: 0, b: 0 }],
    ['Spring vanaf 3 naar rechts: x = 3 + √5 ≈ 5,24.', { a: 1 }],
    ['Je kunt ook naar links: x = 3 − √5 ≈ 0,76. Er zijn dus twee oplossingen.', { b: 1 }]],
    teken: s => { const X = v => 34 + 48 * v, y = 112, sprong = (u, r, k, t) => { if (u <= 0) return ''; const d = r * M.afstand.r, p = Array.from({ length: 21 }, (_, i) => { const w = i / 20 * u; return [X(3 + d * w), y - 60 * 4 * w * (1 - w)]; }); return lijnpad(p, { k, d: 3 }) + C(...p[20], 7, { k, r: '#fff' }) + (u > .9 ? T(X(3 + d / 2), 40, r > 0 ? '+ √5' : '− √5', { k }) + T(X(3 + d), y + 46, t, { m: 15, k }) : ''); };
      return L(X(0) - 10, y, X(6) + 14, y, { d: 3 }) + rij(7, i => L(X(i), y - 6, X(i), y + 6, { d: 2 }) + T(X(i), y + 24, i, { m: 15 })) + C(X(3), y, 7, { k: 2 }) + sprong(s.a, 1, ROOD, '3 + √5') + sprong(s.b, -1, VAK, '3 − √5'); } }));

  /* (x + 3)² + 1: ook in het laagste punt nog 1 boven de as. */
  M.boven = { f: x => (x + 3) ** 2 + 1 };
  zet('kv-boven', maak({ naam: 'Een punt loopt over de parabool y = (x + 3)² + 1 en komt nooit bij de x-as', hoog: 232, scenes: [
    ['Zoek een x waarbij (x + 3)² + 1 gelijk is aan 0. Begin bij x = −5: daar is de uitkomst 5.', { x: -5 }],
    ['Loop naar het laagste punt, x = −3. Het kwadraat is daar 0, maar de uitkomst is nog steeds 1.', { x: -3 }],
    ['Verder lopen helpt niet: bij x = −1 is het weer 5. De uitkomst wordt nooit 0. Er is geen oplossing.', { x: -1 }]],
    teken: s => { const S = stelsel({ x: [-7, 1], y: [-2, 10], h: 176, ystap: 2 }), y = M.boven.f(s.x); return S.raster({ xs: [-5, -3, -1], ys: [4] }) + S.graf(M.boven.f, { k: VAK }) + L(S.X(s.x), S.Y(0), S.X(s.x), S.Y(y), { k: ROOD, d: 3 }) + stip(S, s.x, y) + T(110, 224, 'x = ' + heel(s.x), { k: VAK }) + T(250, 224, 'uitkomst ' + heel(y), { k: ROOD }); } }));

  /* x² − 6x + 5: vanaf de as x = 3 aan beide kanten √D/(2a) = 2. */
  M.pm = { a: 1, b: -6, c: 5 }; M.pm.D = M.pm.b ** 2 - 4 * M.pm.a * M.pm.c; M.pm.as = -M.pm.b / 2; M.pm.stap = Math.sqrt(M.pm.D) / 2;
  zet('kv-pm', maak({ naam: 'Vanaf de symmetrieas van een parabool ga je even ver naar links en naar rechts naar de nulpunten', hoog: 226, scenes: [
    ['y = x² − 6x + 5. Het stuk −b/(2a) = 6/2 = 3 is de symmetrieas. Daar begin je.', { p: 0 }],
    ['D = 36 − 20 = 16. Het stuk √D/(2a) = 4/2 = 2 vertelt hoe ver je opzij moet.', { p: .5 }],
    ['Plus is naar rechts: 3 + 2 = 5. Min is naar links: 3 − 2 = 1. Dat zijn de twee oplossingen.', { p: 1 }]],
    teken: s => { const S = stelsel({ x: [-1, 7], y: [-5, 7], h: 176, ystap: 2 }), d = 2 * s.p; return S.raster({ xs: [1, 5], ys: [-4, 4] }) + S.graf(x => x * x - 6 * x + 5, { k: VAK }) + L(S.X(3), S.Y(-5), S.X(3), S.Y(7), { k: BRUIN, s: 1 }) + T(S.X(3), S.Y(-5) + 20, 'x = 3', { m: 15, k: BRUIN }) + (s.p > .05 ? pijl(S.X(3), S.Y(0), S.X(3 + d), S.Y(0), { k: ROOD, d: 4 }) + pijl(S.X(3), S.Y(0), S.X(3 - d), S.Y(0), { k: ROOD, d: 4 }) : '') + (s.p > .45 ? T(S.X(4.1), S.Y(0) - 12, '+ 2', { m: 15, k: ROOD }) + T(S.X(1.9), S.Y(0) - 12, '− 2', { m: 15, k: ROOD }) : '') + (s.p > .97 ? stip(S, 1, 0) + stip(S, 5, 0) : ''); } }));

  /* −3x + 2x² = 5: termen met hun teken op de goede plek leggen. */
  M.kaarten = { a: 2, b: -3, c: -5, was: x => -3 * x + 2 * x * x - 5 };
  zet('kv-kaarten', maak({ naam: 'Kaartjes met termen verhuizen: eerst alles naar links, dan elk kaartje in het vak a, b of c', hoog: 206, scenes: [
    ['−3x + 2x² = 5. Lees a, b en c nog niet af. De termen liggen door elkaar en rechts staat geen 0.', { u: 0, v: 0 }],
    ['Breng de 5 naar links. Aan de andere kant van het is-teken wordt hij −5.', { u: 1 }],
    ['Leg elk kaartje in zijn eigen vak: eerst x², dan x, dan het losse getal. Het teken verhuist mee. a = 2, b = −3 en c = −5.', { v: 1 }]],
    teken: s => { const kaart = (x, y, t, k) => R(x - 38, y - 20, 76, 40, { k }) + T(x, y + 7, t, { m: 20 }), p = (x, i) => [tus(x, 62 + 116 * i, s.v), tus(42, 124, s.v)], five = [tus(320, 212, s.u), 42 - 18 * Math.sin(Math.PI * s.u)], c = [tus(five[0], 294, s.v), tus(five[1], 124, s.v)]; return (s.v < .5 ? T(268, 49, '=', { m: 24, o: 1 - 2 * s.v }) + (s.u > .5 ? T(300, 49, '0', { m: 22, o: 1 - 2 * s.v }) : '') : '')
      + ['x²', 'x', 'getal'].map((t, i) => R(20 + 116 * i, 100, 84, 48, { k: 'licht', s: 1 }) + T(62 + 116 * i, 168, t, { m: 14, k: GRIJS })).join('') + kaart(...p(44, 1), '−3x', 2) + kaart(...p(128, 0), '+2x²', 1) + kaart(...c, s.u > .5 ? '−5' : '5', 3) + (s.v > .9 ? ['a = 2', 'b = −3', 'c = −5'].map((t, i) => T(62 + 116 * i, 194, t, { m: 17, k: ROOD })).join('') : ''); } }));

  /* x² − 6x + c met c = 5, 8, 9, 10: D = 36 − 4c. */
  M.d = { D: c => 36 - 4 * c };
  zet('kv-d', maak({ naam: 'Een parabool schuift omhoog; de nulpunten komen naar elkaar toe, vallen samen en verdwijnen', hoog: 232, scenes: [
    ['y = x² − 6x + 5 heeft D = 36 − 20 = 16. De nulpunten liggen ver uit elkaar.', { c: 5 }],
    ['Schuif de parabool omhoog tot + 8. D wordt 4. De nulpunten komen dichter bij elkaar.', { c: 8 }],
    ['Bij + 9 is D = 0. De twee nulpunten vallen samen: nog één oplossing, x = 3.', { c: 9 }],
    ['Nog verder omhoog, tot + 10: D = −4. De parabool haalt de x-as niet meer. Er is geen oplossing.', { c: 10 }]],
    teken: s => { const S = stelsel({ x: [-1, 7], y: [-5, 7], h: 176, ystap: 2 }), D = M.d.D(s.c), w = D > 0 ? Math.sqrt(D) / 2 : 0; return S.raster({ xs: [1, 3, 5], ys: [-4, 4] }) + S.graf(x => x * x - 6 * x + s.c, { k: VAK }) + (D > -.02 ? L(S.X(3 - w), S.Y(0), S.X(3 + w), S.Y(0), { k: 2, d: 6 }).replace('stroke="2"', 'stroke="#f4b03c"') + stip(S, 3 - w, 0) + stip(S, 3 + w, 0) : '') + T(110, 224, 'c = ' + heel(s.c), { k: VAK }) + T(250, 224, 'D = ' + heel(D), { k: ROOD }); } }));

  /* x² − 7: drie stoelen, de middelste is leeg. */
  zet('kv-stoelen', maak({ naam: 'Drie stoelen voor x², x en het losse getal; de middelste blijft leeg en krijgt een 0', hoog: 194, scenes: [
    ['Een kwadratische vergelijking heeft drie stoelen: voor x², voor x en voor het losse getal.', { u: 0, n: 0 }],
    ['x² − 7 = 0 komt binnen. x² en −7 gaan zitten. De middelste stoel blijft leeg.', { u: 1 }],
    ['Een lege stoel telt als 0. Dus a = 1, b = 0 en c = −7.', { n: 1 }]],
    teken: s => { const X = i => 70 + 110 * i, stoel = i => L(X(i) - 26, 70, X(i) - 26, 146, { d: 5, k: BRUIN }) + L(X(i) - 26, 110, X(i) + 26, 110, { d: 6, k: BRUIN }) + L(X(i) + 26, 110, X(i) + 26, 146, { d: 5, k: BRUIN }), gast = (i, t, k) => C(X(i) + 2, tus(-26, 84, s.u), 23, { k }) + T(X(i) + 2, tus(-26, 84, s.u) + 7, t, { m: 19 }); return rij(3, stoel) + gast(0, 'x²', 1) + gast(2, '−7', 3) + (s.n > 0 ? C(X(1) + 2, 84, 23, { k: 'licht', o: s.n }) + T(X(1) + 2, 91, '0', { m: 19, o: s.n }) : '') + ['x²', 'x', 'getal'].map((t, i) => T(X(i), 166, t, { m: 14, k: GRIJS })).join('') + (s.n > .5 ? ['a = 1', 'b = 0', 'c = −7'].map((t, i) => T(X(i), 188, t, { m: 17, k: ROOD })).join('') : ''); } }));

  /* Drie vergelijkingen kiezen hun deur. */
  M.deuren = { wortel: 6, ontbind: -9, D: 4 ** 2 + 4 * 3 };
  zet('kv-deuren', maak({ naam: 'Drie vergelijkingen lopen elk naar een andere deur: wortel, ontbinden of abc-formule', hoog: 206, scenes: [
    ['Elke methode is een deur. Kijk eerst naar de vorm van de vergelijking.', { n: 0 }],
    ['x² = 36: een los kwadraat. Ga door de eerste deur en trek de wortel.', { n: 1 }],
    ['x² + 9x = 0: in elke term zit x. Ontbinden gaat hier snel.', { n: 2 }],
    ['x² + 4x − 3 = 0: geen los kwadraat en geen mooie getallen. De abc-formule werkt altijd.', { n: 3 }]],
    teken: s => rij(3, i => { const x = 8 + 118 * i, u = klem(s.n - i), nu = s.n > i + .5; return R(x + 14, 22, 80, 104, { k: nu ? 2 : 'licht', d: 3 }) + C(x + 82, 78, 4, { k: INKT, r: false }) + T(x + 54, 146, ['los kwadraat?', 'overal een x?', 'iets anders?'][i], { m: 14 }) + T(x + 54, 16, ['wortel', 'ontbinden', 'abc-formule'][i], { m: 15, k: VAK }) + (u > 0 ? R(x, tus(210, 160, u), 110, 32, { k: 0, o: u }) + T(x + 55, tus(210, 160, u) + 21, ['x² = 36', 'x² + 9x = 0', 'x²+4x−3 = 0'][i], { m: 14, o: u }) + pijl(x + 54, 124, x + 54, 124 - 60 * u, { k: ROOD, d: 4, o: u }) : ''); }) }));

  /* Product 12 kan met veel rechthoeken, product 0 alleen als een zijde 0 is. */
  M.product = [[4, 3], [2, 6]];
  zet('kv-product', maak({ naam: 'Een rechthoek met oppervlakte 12 heeft veel vormen; oppervlakte 0 kan alleen als een zijde 0 is', hoog: 206, scenes: [
    ['Een product is een rechthoek. Is het product 12? Dan kan hij 4 bij 3 zijn.', { b: 4, h: 3 }],
    ['Maar ook 2 bij 6, of nog veel andere vormen. Aan product 12 heb je dus weinig.', { b: 2, h: 6 }],
    ['Is het product 0? Dan kan het maar op één manier: een zijde moet 0 zijn. Daarom wil je rechts een 0.', { b: 0 }]],
    teken: (s, i, u) => { const e = 26, h = i === 1 ? 12 / s.b : s.h, w = Math.max(.6, s.b * e); return R(70, 184 - h * e, w, h * e, { k: s.b < .05 ? 'none' : 1, r: s.b < .05 ? ROOD : INKT, d: 3 }) + T(70 + w / 2, 204, heel(s.b), { k: VAK }) + T(52, 184 - h * e / 2 + 6, heel(h), { k: BRUIN }) + T(256, 90, `${heel(s.b)} · ${heel(h)}`, { m: 22 }) + T(256, 122, `= ${heel(s.b * h)}`, { m: 24, k: ROOD }); } }));

  /* y = x² − 6x + 8: de hoogte is 0 bij 2 en 4. */
  M.hoogte = { f: x => x * x - 6 * x + 8 };
  zet('kv-hoogte', maak({ naam: 'Een punt loopt over de parabool; de hoogte wordt 0 bij x = 2 en x = 4', hoog: 232, scenes: [
    ['Loop over de grafiek y = x² − 6x + 8. Bij x = 0 is de hoogte 8.', { x: 0 }],
    ['De hoogte y daalt. Bij x = 2 is hij 0: je staat precies op de x-as.', { x: 2 }],
    ['Je duikt even onder de as: bij x = 3 is y = −1.', { x: 3 }],
    ['Bij x = 4 is de hoogte weer 0. De plekken met hoogte 0 zijn de oplossingen van x² − 6x + 8 = 0.', { x: 4 }]],
    teken: s => { const S = stelsel({ x: [-1, 7], y: [-2, 10], h: 176, ystap: 2 }), y = M.hoogte.f(s.x); return S.raster({ xs: [2, 4, 6], ys: [4, 8] }) + S.graf(M.hoogte.f, { k: VAK }) + (s.x > 1.99 ? C(S.X(2), S.Y(0), 9, { k: 'none', r: BRUIN, d: 3 }) : '') + (s.x > 3.99 ? C(S.X(4), S.Y(0), 9, { k: 'none', r: BRUIN, d: 3 }) : '') + L(S.X(s.x), S.Y(0), S.X(s.x), S.Y(y), { k: ROOD, d: 3 }) + stip(S, s.x, y) + T(110, 224, 'x = ' + heel(s.x), { k: VAK }) + T(250, 224, 'hoogte y = ' + heel(y), { k: ROOD }); } }));

  /* x² − 2x = 3: alles 3 laten zakken geeft x² − 2x − 3 = 0 met dezelfde x-waarden. */
  M.zak = { f: x => x * x - 2 * x, k: 3, op: [-1, 3] };
  zet('kv-zakken', maak({ naam: 'Een parabool en een lijn op hoogte 3 zakken samen 3; de snijpunten worden nulpunten', hoog: 226, scenes: [
    ['De parabool y = x² − 2x en de lijn y = 3. Ze snijden elkaar bij x = −1 en x = 3.', { z: 0 }],
    ['Laat alles 3 zakken. De lijn valt nu op de x-as. De parabool wordt y = x² − 2x − 3.', { z: 3 }],
    ['De snijpunten zijn nulpunten geworden, met dezelfde x-waarden. Daarom mag je x² − 2x − 3 = 0 oplossen.', { m: 1 }]],
    teken: s => { const S = stelsel({ x: [-3, 5], y: [-5, 7], h: 176, ystap: 2 }); return S.raster({ xs: [-1, 1, 3], ys: [-4, 4] }) + S.graf(x => M.zak.f(x) - s.z, { k: VAK }) + L(S.X(-3), S.Y(3 - s.z), S.X(5), S.Y(3 - s.z), { k: ROOD, d: 3 }) + [-1, 3].map(x => L(S.X(x), S.Y(3), S.X(x), S.Y(0), { k: GRIJS, s: 1, d: 2 }) + stip(S, x, 3 - s.z, BRUIN)).join('') + T(180, 220, s.z > 1.5 ? 'x² − 2x − 3 = 0' : 'x² − 2x = 3', { m: 18, k: ROOD }); } }));

  /* Terras x bij x + 2 groeit tot 35 m². */
  M.terras = { opp: x => x * (x + 2), op: [5, -7] };
  zet('kv-terras', maak({ naam: 'Een terras van x bij x + 2 groeit tot de oppervlakte 35 is', hoog: 214, scenes: [
    ['Een terras is 2 m langer dan breed. Bij breedte 1 is het 1 bij 3: 3 m².', { x: 1 }],
    ['Maak het breder. Bij 3 is het 3 bij 5: 15 m². Nog te klein voor 35 m².', { x: 3 }],
    ['Bij 5 is het 5 bij 7: 35 m². Dat klopt. De formule geeft ook −7, maar een terras van −7 m breed kun je niet leggen.', { x: 5 }]],
    teken: s => { const e = 31, b = (s.x + 2) * e, h = s.x * e; return R(24, 180 - h, b, h, { k: 'licht', d: 3 }) + rij(6, i => i + 1 < s.x + 2 ? L(24 + (i + 1) * e, 180, 24 + (i + 1) * e, 180 - h, { k: GRIJS, d: 1.2 }) : '') + rij(4, i => i + 1 < s.x ? L(24, 180 - (i + 1) * e, 24 + b, 180 - (i + 1) * e, { k: GRIJS, d: 1.2 }) : '') + T(24 + b / 2, 201, `x + 2 = ${heel(s.x + 2)} m`, { m: 15, k: VAK }) + T(24 + b + 10, 180 - h / 2 + 5, `x = ${heel(s.x)}`, { m: 15, k: BRUIN, a: 'start' }) + T(306, 40, `${nl(M.terras.opp(s.x))} m²`, { m: 22, k: ROOD }); } }));

  /* Bal: h = −5x² + 30x, hoogte 25 bij 1 s en 5 s. */
  M.bal = { h: x => -5 * x * x + 30 * x };
  zet('kv-bal', maak({ naam: 'Een bal gaat recht omhoog en weer omlaag; hij is twee keer op 25 meter hoogte', hoog: 222, scenes: [
    ['Je schiet een bal recht omhoog: h = −5x² + 30x. Na 1 seconde is hij op 25 meter.', { t: 1 }],
    ['Hij gaat door tot 45 meter, bij 3 seconden. Daar keert hij om.', { t: 3 }],
    ['Op de terugweg komt hij weer langs 25 meter, bij 5 seconden. Daarom heeft h = 25 twee geldige oplossingen.', { t: 5 }]],
    teken: s => { const S = stelsel({ x: [0, 6], y: [0, 50], l: 110, w: 214, b: 20, h: 160, ystap: 10 }), h = M.bal.h(s.t); return S.raster({ xs: [1, 3, 5], ys: [25, 45], xnaam: '', ynaam: '' }) + T(324, 212, 'tijd in s', { m: 14, a: 'end' }) + T(112, 14, 'hoogte in m', { m: 14, a: 'start' }) + L(S.X(0), S.Y(25), S.X(6), S.Y(25), { k: BRUIN, s: 1, d: 2 }) + S.graf(M.bal.h, { k: VAK }, 0, s.t) + L(14, S.Y(0), 78, S.Y(0), { d: 4 }) + L(S.X(0), S.Y(h), S.X(s.t), S.Y(h), { k: GRIJS, s: 1, d: 1.5 }) + L(58, S.Y(h) - 9, 84, S.Y(h) - 9, { k: GRIJS, s: 1, d: 1.5 }) + C(46, S.Y(h) - 9, 9, { k: 2 }) + stip(S, s.t, h) + (s.t > 4.99 ? stip(S, 1, 25) : ''); } }));

  const STAPPEN = {
    voorkennis: ['vk-herleiden', 'vk-bordjes', 'vk-product'], factoren: ['fa-haakjes', 'fa-buiten'], kwadraat: ['kw-volledig', 'kw-wortels', 'kw-geen'], abc: ['abc-twee', 'abc-herleiden'],
    discriminant: ['di-een', 'di-geen', 'di-twee'], methode: ['me-wortel', 'me-factor', 'me-afsplitsen'], gemengd: ['ge-vorm', 'ge-een-kant'], grafiek: ['gr-nulpunten', 'gr-lijn'], context: ['co-terras', 'co-tijd']
  };
  const HULP = {
    'vk-herleiden': {
      snap: '<p>Waarom mag je aan beide kanten iets weghalen? Zie de vergelijking als een <b>weegschaal</b> in evenwicht. Haal je links en rechts hetzelfde weg, dan blijft hij recht staan.</p><div data-uh-anim="kv-balans"></div><p>De oplossing verandert niet. De som wordt alleen korter.</p>',
      voorkennis: [{ naar: '../vergelijkingen/index.html', tekst: 'Vergelijkingen oplossen', waarom: 'Daar oefen je de balansmethode met makkelijkere vergelijkingen.' }]
    },
    'vk-bordjes': { snap: '<p>Dek een moeilijk stuk af en vraag je af: <b>welk getal ligt eronder?</b> Daarna maak je het bordje steeds kleiner.</p><div data-uh-anim="kv-bordje"></div><p>Let op bij het kwadraat: daar passen twee getallen onder het bordje.</p>' },
    'vk-product': { snap: '<p>Waarom is x² min een kwadraat een product van twee haakjes? Je kunt het <b>knippen en plakken</b>. Kijk mee met x² − 16.</p><div data-uh-anim="kv-knip"></div><p>Er gaat niets verloren: je verlegt alleen een strook.</p>' },
    'fa-haakjes': { snap: '<p>Twee haakjes keer elkaar is de oppervlakte van een <b>rechthoek</b>. Ontbinden is dus: van losse stukken één rechthoek leggen. Kijk mee met x² + 7x + 10.</p><div data-uh-anim="kv-rechthoek"></div><p>De stroken bepalen de som, de blokjes in de hoek bepalen het product.</p>' },
    'fa-buiten': { snap: '<p>Delen door x lijkt handig, maar x kan ook <b>0</b> zijn. Dan deel je door 0 en raak je een oplossing kwijt. In de grafiek zie je dat goed.</p><div data-uh-anim="kv-kwijt"></div><p>Door een gewoon getal, zoals 5, mag je wel altijd delen.</p>' },
    'kw-volledig': {
      snap: '<p>Kwadraat afsplitsen heet in het Engels <i>completing the square</i>: het vierkant <b>afmaken</b>. Dat is precies wat je doet. Kijk mee met x² + 8x = 9.</p><div data-uh-anim="kv-aanvullen"></div><p>Je halveert 8 omdat er twee stroken nodig zijn: een ernaast en een eronder.</p>',
      meer: '<p>Deze methode is ongeveer 1200 jaar oud. De geleerde <b>al-Chwarizmi</b> uit Bagdad legde stroken rond een vierkant. Hij gebruikte precies deze som.</p><div data-uh-anim="kv-bagdad"></div><p>Met een tekening vind je alleen de positieve oplossing, want een lengte is nooit negatief. Met de formule (x + 5)² = 64 vind je ook x = −13. Van zijn naam komt het woord <i>algoritme</i>.</p>'
    },
    'kw-wortels': { snap: '<p>Lees (x − 3)² = 5 als een vraag over <b>afstand</b> op de getallenlijn. Het haakje vertelt hoe ver x van 3 af ligt. Dat kan naar twee kanten.</p><div data-uh-anim="kv-afstand"></div><p>Laat √5 gewoon staan. Dat is precies, 2,24 is afgerond.</p>' },
    'kw-geen': { snap: '<p>Een getal keer zichzelf is nooit <b>negatief</b>: 4 · 4 = 16, maar −4 · −4 is ook 16. Een kwadraat is dus 0 of meer. Kijk wat dat doet met (x + 3)² + 1.</p><div data-uh-anim="kv-boven"></div><p>Je hebt niets fout gedaan als je geen oplossing vindt. Schrijf op: geen reële oplossing.</p>' },
    'abc-twee': { snap: '<p>De formule bestaat uit twee stukken. Het eerste stuk zegt <b>waar je begint</b>: op de symmetrieas. Het tweede stuk zegt <b>hoe ver je opzij gaat</b>. Kijk mee met x² − 6x + 5.</p><div data-uh-anim="kv-pm"></div><p>Daarom staat er ±: je gaat even ver naar rechts als naar links.</p>' },
    'abc-herleiden': { snap: '<p>De meeste fouten ontstaan nog voor het rekenen: bij het aflezen van a, b en c. Leg eerst alles op zijn <b>vaste plek</b>. Kijk mee met −3x + 2x² = 5.</p><div data-uh-anim="kv-kaarten"></div><p>Schrijf a, b en c altijd op, mét hun teken, voordat je de formule invult.</p>' },
    'di-een': { snap: '<p>D vertelt hoe ver de twee nulpunten <b>uit elkaar</b> liggen. Wordt D kleiner, dan komen ze naar elkaar toe. Bij D = 0 vallen ze samen.</p><div data-uh-anim="kv-d"></div><p>Je hoeft de grafiek niet te tekenen. Alleen het teken van D is al genoeg.</p>' },
    'di-geen': { geen: 'de animatie bij Eén oplossing loopt door tot D negatief is en er geen oplossing meer is' },
    'di-twee': { snap: '<p>Er staat geen x in de vergelijking. Wat is b dan? Zie a, b en c als <b>drie stoelen</b>. Is er niemand voor de middelste stoel, dan blijft hij leeg.</p><div data-uh-anim="kv-stoelen"></div><p>Ook a = 1 zie je niet staan: x² betekent 1 keer x².</p>' },
    'me-wortel': { snap: '<p>Kijk eerst, reken daarna. Aan de <b>vorm</b> zie je welke methode snel gaat. Stel jezelf steeds dezelfde drie vragen.</p><div data-uh-anim="kv-deuren"></div><p>Twijfel je? De laatste deur is altijd open. Het kost alleen wat meer schrijfwerk.</p>' },
    'me-factor': { geen: 'past een van de drie vragen toe die in de animatie bij het vorige voorbeeld staan' },
    'me-afsplitsen': { geen: 'past een van de drie vragen toe die in de animatie bij het eerste voorbeeld staan' },
    'ge-vorm': { geen: 'herhaalt worteltrekken; de vragen om te kiezen staan met een animatie bij Methode kiezen' },
    'ge-een-kant': { snap: '<p>Waarom moet er rechts eerst een <b>0</b> staan? Omdat 0 het enige getal is waarvan je zeker weet hoe je het als product krijgt.</p><div data-uh-anim="kv-product"></div><p>Uit (x + 1)(x − 2) = 12 kun je dus niets aflezen. Werk dan eerst de haakjes uit en breng 12 naar links.</p>' },
    'gr-nulpunten': { snap: '<p>In de grafiek is y de <b>hoogte</b>. De vergelijking "= 0" vraagt dus: waar is de hoogte 0? Loop maar mee over een andere parabool.</p><div data-uh-anim="kv-hoogte"></div><p>Let op: de oplossing is het x-getal, niet de hoogte.</p>' },
    'gr-lijn': { snap: '<p>Snijden met een lijn die niet op hoogte 0 ligt? Laat dan <b>alles zakken</b> tot de lijn op de x-as valt. Dat is wat je doet als je het getal naar links brengt.</p><div data-uh-anim="kv-zakken"></div><p>Voor het snijpunt zelf heb je ook de hoogte nodig: hier is y = 3.</p>' },
    'co-terras': { snap: '<p>De letter x is hier een echte maat: de <b>breedte</b> van het terras. Kijk hoe het terras groeit tot de oppervlakte klopt.</p><div data-uh-anim="kv-terras"></div><p>De formule weet niet dat het over een terras gaat. Jij moet dus zelf controleren of het antwoord kan.</p>' },
    'co-tijd': { snap: '<p>Twee tijden voor één hoogte, kan dat? Ja: de bal komt er <b>twee keer</b> langs. Eerst op de heenweg, daarna op de terugweg.</p><div data-uh-anim="kv-bal"></div><p>De grafiek is niet de baan van de bal. De bal gaat recht omhoog, de grafiek laat de tijd zien.</p>' },
    vervolg: [
      { naar: '../parabolenlab.html', tekst: 'Parabolen', waarom: 'Daar bereken je de top en stel je zelf een formule op.' },
      { naar: '../ongelijkhedenlab.html', tekst: 'Ongelijkheden', waarom: 'Daar gebruik je de nulpunten om te zien wanneer iets groter of kleiner is dan 0.' },
      { naar: '../complexe-vergelijkingen.html', tekst: 'Vergelijkingen met complexe oplossingen', waarom: 'Daar zie je wat er gebeurt als D negatief is en je tóch doorrekent.' }]
  };
  globalThis.HULP_KWADRATISCH = HULP; globalThis.HULP_KWADRATISCH_STAPPEN = STAPPEN; globalThis.HULP_KWADRATISCH_MODEL = M;
})();
