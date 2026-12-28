/* Hulpteksten bij Uitleg van Vlakke figuren (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a), met veertien animaties (../uitlegbeeld.js).
   Bron: bronnen/vlakke-figuren/uitleghulp.js; build_vf.py zet hem in site/wiskunde/vlakke-figuren/. Eén bestand voor alle zeven pagina's.
   Stap-ID's: data-hulp="vf-…" in de uitlegteksten van build_vf.py, en de ID's van de stappen in vf1.js t/m vf4.js.
   Getest in bronnen/tests/uitleghulp-wiskunde.test.mjs */
(function () {
  const { maak, zet, T, L, V, R, C, boog, punt, haak, pijl, lijnpad, loop, pk, rij, nl, klem, BRUIN, VAK, INKT } = globalThis.WisBeeld;
  const anim = n => `<div data-uh-anim="${n}"></div>`;
  const BEELD = 'het beeld laat dit zien', EEN = 'één duidelijke handeling', WACHT = 'wacht op JT: twijfelpunt in de gewone uitleg (#2516)';

  /* ---------- namen ---------- */
  const DOZEN = [[['dier', 'hond', 'labrador'], 95], [['vierhoek', 'rechthoek', 'vierkant'], 265]];
  zet('vf-dozen', maak({ naam: 'Drie dozen in elkaar: dier, hond, labrador. Daarnaast vierhoek, rechthoek, vierkant.', hoog: 200, scenes: [
    ['Een labrador is een hond. En een hond is een dier. Alle drie de namen kloppen.', { r: 0, n: 0 }],
    ['Zo ook bij figuren. Een vierkant is een rechthoek. En een rechthoek is een vierhoek.', { r: 1 }],
    ['Noem de naam van de binnenste doos. Die vertelt het meest.', { n: 1 }]],
  teken: s => DOZEN.map(([w, x], k) => { const o = k ? s.r : 1; return [0, 1, 2].map(i => R(x - 80 + i * 14, 12 + i * 40, 160 - i * 28, 172 - i * 52, { k: i === 2 ? (s.n > .5 ? 2 : 1) : i ? 'licht' : 0, o, d: i === 2 ? 2 + 2 * s.n : 2 }) + T(x, 36 + i * 40, w[i], { m: 17, o })).join(''); }).join('') }));

  /* Vier latjes van 4 cm met scharnieren: de omtrek blijft 16 cm, de oppervlakte wordt 4 × 4 × sin(hoek). */
  zet('vf-latjes', maak({ naam: 'Een vierkant van vier latjes van 4 cm wordt scheef geduwd tot een platte ruit', hoog: 220, scenes: [
    ['Vier latjes van 4 cm met scharnieren. Rechtop is het een vierkant.', { h: 90 }],
    ['Duw hem scheef. De latjes blijven even lang, dus de omtrek blijft 16 cm. Binnenin wordt het kleiner.', { h: 60 }],
    ['Duw verder. De omtrek is nog steeds 16 cm. De oppervlakte is nu nog maar de helft.', { h: 30 }]],
  teken: s => { const Z = 128, A = [70, 160], B = [70 + Z, 160], D = pk(...A, Z, s.h), E = pk(...B, Z, s.h), p = [A, B, E, D]; return V(p, { k: 'licht', d: 7, r: VAK }) + p.map(q => C(...q, 6, { k: 0 })).join('') + T(180, 192, 'omtrek: 16 cm') + T(180, 214, `oppervlakte: ${nl(16 * Math.sin(s.h * Math.PI / 180), 1)} cm²`, { k: BRUIN }); } }));

  /* ---------- hoeken in een driehoek ---------- */
  zet('vf-potlood', maak({ naam: 'Een potlood staat op een liggend potlood en kantelt; de twee hoeken zijn samen 180 graden', hoog: 200, scenes: [
    ['Leg een potlood plat. Zet er een tweede rechtop: links 90° en rechts 90°.', { h: 90 }],
    ['Kantel het naar rechts. Rechts gaat er 40° af. Die komen er links bij.', { h: 50 }],
    ['Nog verder. Samen blijft het 180°. Weet je de ene hoek, dan weet je de andere.', { h: 25 }]],
  teken: s => { const X = 180, Y = 160, h = Math.round(s.h); return punt(X, Y, 62, 0, s.h, { k: 2, r: false }) + punt(X, Y, 62, s.h, 180, { k: 1, r: false }) + L(30, Y, 330, Y, { d: 7 }) + L(X, Y, ...pk(X, Y, 140, s.h), { d: 7 }) + T(...pk(X, Y + 5, 92, s.h / 2), h + '°', { m: 18 }) + T(...pk(X, Y + 5, 92, 90 + s.h / 2), 180 - h + '°', { m: 18 }) + T(X, 192, `${180 - h}° + ${h}° = 180°`); } }));

  /* Vier bijzondere lijnen in dezelfde driehoek. De voetpunten worden berekend. */
  const DA = [40, 170], DB = [320, 170], DC = [240, 40], DM = [(DA[0] + DB[0]) / 2, 170], DH = [DC[0], 170];
  const ca = Math.hypot(DC[0] - DA[0], DC[1] - DA[1]), cb = Math.hypot(DC[0] - DB[0], DC[1] - DB[1]), DD = [DA[0] + (DB[0] - DA[0]) * ca / (ca + cb), 170];
  const richt = (p, q) => Math.atan2(p[1] - q[1], q[0] - p[0]) * 180 / Math.PI;
  const streepje = x => L(x, 163, x, 177, { d: 2.5, k: BRUIN });
  globalThis.VF_LIJNEN = { A: DA, B: DB, C: DC, M: DM, H: DH, D: DD };
  zet('vf-lijnen', maak({ naam: 'In dezelfde driehoek verschijnen na elkaar de hoogtelijn, de zwaartelijn, de deellijn en de middelloodlijn', hoog: 200, scenes: [
    ['Hoogtelijn: laat vanaf de top een steen aan een touw zakken. Hij komt loodrecht op de zijde.', {}],
    ['Zwaartelijn: ga vanaf de top naar het midden van de zijde. Links en rechts is het even lang.', {}],
    ['Deellijn: verdeel de hoek bij de top eerlijk in twee gelijke stukken.', {}],
    ['Middelloodlijn: begin in het midden van de zijde en ga loodrecht omhoog. Hij gaat hier niet door de top.', {}]],
  teken: (_, i, u) => { const doel = [DH, DM, DD, null][i], naar = (p, q) => L(...p, p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, { k: BRUIN, d: 4 }), h1 = richt(DC, DA), h2 = richt(DC, DB), hd = richt(DC, DD), pos = h => (h + 360) % 360;
    return V([DA, DB, DC], { k: 'licht' }) + (i === 2 ? punt(...DC, 40, pos(h1), pos(hd), { k: 1 }) + punt(...DC, 40, pos(hd), pos(h2), { k: 1 }) : '') + (doel ? naar(DC, doel) : naar([DM[0], 185], [DM[0], 25])) + (u > .9 ? (i === 0 ? haak(DA, DH, DC, 13, { k: BRUIN }) : '') + (i === 1 || i === 3 ? streepje((DA[0] + DM[0]) / 2) + streepje((DM[0] + DB[0]) / 2) : '') + (i === 3 ? haak(DB, DM, [DM[0], 20], 13, { k: BRUIN }) : '') : '') + T(20, 24, ['hoogtelijn', 'zwaartelijn', 'deellijn', 'middelloodlijn'][i], { m: 18, a: 'start' }); } }));

  /* Van de noordpool naar de evenaar, een kwart langs de evenaar en weer terug: drie rechte hoeken. */
  const BOL = { x: 180, y: 112, r: 92, kantel: 28 };
  const bol = (br, le) => { const g = Math.PI / 180, k = BOL.kantel * g; return [BOL.x + BOL.r * Math.cos(br * g) * Math.sin(le * g), BOL.y - BOL.r * (Math.sin(br * g) * Math.cos(k) - Math.cos(br * g) * Math.cos(le * g) * Math.sin(k))]; };
  const REIS = [...Array.from({ length: 19 }, (_, i) => bol(90 - i * 5, -45)), ...Array.from({ length: 18 }, (_, i) => bol(0, -40 + i * 5)), ...Array.from({ length: 18 }, (_, i) => bol(5 + i * 5, 45))];
  zet('vf-wereldbol', maak({ naam: 'Een reis over de aardbol: van de noordpool naar de evenaar, langs de evenaar en terug naar de noordpool', hoog: 232, scenes: [
    ['Je staat op de noordpool. Je gaat recht naar het zuiden.', { v: 0 }],
    ['Bij de evenaar sla je rechthoekig af. Na een kwart van de aarde sla je weer rechthoekig af, terug naar de pool.', { v: 1 }],
    ['Op de pool kom je haaks op je eerste weg uit. Drie hoeken van 90°: samen 270°.', { v: 1 }]],
  teken: (s, i) => { const p = loop(REIS, s.v), o = i === 2 ? 1 : 0; return C(BOL.x, BOL.y, BOL.r, { k: 'licht' }) + lijnpad(Array.from({ length: 37 }, (_, j) => bol(0, -90 + j * 5)), { k: '#8a94a6', d: 1.5 }) + lijnpad(p, { k: BRUIN, d: 4.5 }) + C(...p.at(-1), 7, { k: 2 }) + T(180, 16, 'noordpool', { m: 14 }) + T(BOL.x, bol(0, 0)[1] + 20, 'evenaar', { m: 14 }) + (o ? T(bol(68, 0)[0], bol(66, 0)[1] + 4, '90°', { m: 15 }) + T(bol(14, -31)[0], bol(12, -31)[1], '90°', { m: 15 }) + T(bol(14, 31)[0], bol(12, 31)[1], '90°', { m: 15 }) + T(180, 226, '90° + 90° + 90° = 270°') : ''); } }));

  /* ---------- driehoeken tekenen ---------- */
  zet('vf-klok', maak({ naam: 'De wijzer van een klok gaat met de klok mee van 12 naar 10, en daarna de korte weg terug', hoog: 236, scenes: [
    ['Je wilt van de 12 naar de 10. De korte weg is 60° terug, tegen de klok in.', {}],
    ['Maar de schaal loopt alleen met de klok mee. Dan ga je de lange weg: 300°.', {}],
    ['De korte en de lange weg zijn samen een heel rondje: 60° + 300° = 360°. Dus 360 − 60 = 300.', {}]],
  teken: (_, i, u) => { const X = 180, Y = 110, h = i === 0 ? 90 + 60 * u : i === 1 ? 90 - 300 * u : 150;
    return C(X, Y, 90, { k: 'licht' }) + rij(12, j => { const a = pk(X, Y, 90, 90 - 30 * j), b = pk(X, Y, 82, 90 - 30 * j); return L(...a, ...b, { d: 2 }); }) + [12, 3, 6, 9, 10].map(j => { const [x, y] = pk(X, Y, 70, 90 - 30 * j); return T(x, y + 5, j); }).join('')
      + (i !== 1 ? boog(X, Y, 100, 90, i ? 150 : h, { k: '#c2410c', d: 6 }) : '') + (i ? boog(X, Y, 100, 90, i === 1 ? h : -210, { k: VAK, d: 6 }) : '') + L(X, Y, ...pk(X, Y, 58, h), { d: 5 }) + C(X, Y, 5, { k: INKT })
      + (i !== 1 ? T(108, 14, '60°', { k: '#c2410c' }) : '') + (i ? T(308, 170, '300°', { k: VAK }) : ''); } }));

  /* Krijtje aan een touw: alle punten op 5 m van A, en alle punten op 4 m van B. 20 px = 1 m. */
  const KR = { A: [100, 160], B: [240, 160], a: 5, b: 4, ab: 7, m: 20 }; KR.cx = (KR.ab ** 2 + KR.a ** 2 - KR.b ** 2) / (2 * KR.ab); KR.cy = Math.sqrt(KR.a ** 2 - KR.cx ** 2); KR.C = [KR.A[0] + KR.cx * KR.m, KR.A[1] - KR.cy * KR.m];
  globalThis.VF_KRIJT = KR;
  zet('vf-krijtje', maak({ naam: 'Een krijtje aan een touw tekent een boog om paal A en daarna een boog om paal B', hoog: 196, scenes: [
    ['Twee palen op 7 m van elkaar. Aan paal A zit een touw van 5 m met een krijtje.', {}],
    ['Loop met een strak touw rond. Overal op deze boog ben je 5 m van A.', {}],
    ['Nu een touw van 4 m aan paal B. Overal op deze boog ben je 4 m van B.', {}],
    ['Waar de bogen elkaar snijden, klopt het allebei: 5 m van A én 4 m van B.', {}]],
  teken: (_, i, u) => { const { A, B, C: Q, a, b, m } = KR, hA = i === 1 ? 75 * u : 0, hB = i === 2 ? 180 - 85 * u : 180;
    return (i > 2 ? V([A, B, Q], { k: 'licht' }) : L(...A, ...B)) + (i ? boog(...A, a * m, 0, i === 1 ? hA : 75, { k: VAK, d: 3 }) : '') + (i > 1 ? boog(...B, b * m, 180, i === 2 ? hB : 95, { k: '#c2410c', d: 3 }) : '')
      + (i < 2 ? L(...A, ...pk(...A, a * m, hA), { k: BRUIN, d: 3 }) + C(...pk(...A, a * m, hA), 6, { k: 2 }) : i === 2 ? L(...B, ...pk(...B, b * m, hB), { k: BRUIN, d: 3 }) + C(...pk(...B, b * m, hB), 6, { k: 2 }) : C(...Q, 6, { k: 2 }) + T((A[0] + Q[0]) / 2 - 16, (A[1] + Q[1]) / 2 - 6, '5 m') + T((B[0] + Q[0]) / 2 + 20, (B[1] + Q[1]) / 2 - 4, '4 m') + T(Q[0], Q[1] - 12, 'C', { m: 18 }))
      + C(...A, 6, { k: INKT }) + C(...B, 6, { k: INKT }) + T(A[0], A[1] + 24, 'A', { m: 18 }) + T(B[0], B[1] + 24, 'B', { m: 18 }) + T(170, A[1] + 22, '7 m'); } }));

  /* Ophaalbrug over 10 m: kleppen van 4 en 3 m laten een gat van 3 m; kleppen van 6 en 5 m raken elkaar boven het water. 26 px = 1 m. */
  const BRUG = { b: 10, kort: [4, 3], lang: [6, 5], m: 26 }; { const [p, q] = BRUG.lang; BRUG.hl = Math.acos((p * p + BRUG.b ** 2 - q * q) / (2 * p * BRUG.b)) * 180 / Math.PI; BRUG.hr = Math.acos((q * q + BRUG.b ** 2 - p * p) / (2 * q * BRUG.b)) * 180 / Math.PI; }
  globalThis.VF_BRUG = BRUG;
  zet('vf-brug', maak({ naam: 'Een ophaalbrug met twee korte kleppen haalt de overkant niet; met langere kleppen raken ze elkaar', hoog: 206, scenes: [
    ['Een vaart van 10 m breed. De kleppen zijn 4 m en 3 m. Ze staan open.', { p: 4, q: 3, hl: 80, hr: 80 }],
    ['Laat ze zakken. 4 + 3 = 7 m. Er blijft een gat van 3 m. Dit wordt nooit een driehoek.', { hl: 0, hr: 0 }],
    ['Nu kleppen van 6 m en 5 m. 6 + 5 = 11 m, meer dan 10 m. Ze raken elkaar al boven het water.', { p: 6, q: 5, hl: BRUG.hl, hr: BRUG.hr }]],
  teken: (s, i, u) => { const l = [50, 140], r = [310, 140], m = BRUG.m, a = pk(...l, s.p * m, s.hl), b = pk(...r, s.q * m, 180 - s.hr);
    return R(50, 158, 260, 40, { k: '#cfe6f7', r: false }) + R(0, 140, 50, 60, { k: 'grijs' }) + R(310, 140, 50, 60, { k: 'grijs' }) + L(...l, ...a, { k: VAK, d: 8 }) + L(...r, ...b, { k: '#c2410c', d: 8 }) + C(...l, 6, { k: 0 }) + C(...r, 6, { k: 0 })
      + (i === 1 && u > .9 ? pijl(a[0] + 39, 122, a[0] + 6, 122) + pijl(b[0] - 39, 122, b[0] - 6, 122) + T((a[0] + b[0]) / 2, 108, '3 m', { k: BRUIN }) : '') + (i && u < .95 ? '' : T((l[0] + a[0]) / 2 - (s.hl > 40 ? -26 : 0), (l[1] + a[1]) / 2 - 12, `${nl(s.p)} m`, { m: 15 }) + T((r[0] + b[0]) / 2 - (s.hr > 40 ? 26 : 0), (r[1] + b[1]) / 2 - 12, `${nl(s.q)} m`, { m: 15 })) + T(180, 184, '10 m'); } }));

  /* ---------- parallellogram ---------- */
  const RO = { A: [1, 1], B: [5, 2], C: [6, 5] }; RO.D = [RO.A[0] + RO.C[0] - RO.B[0], RO.A[1] + RO.C[1] - RO.B[1]]; globalThis.VF_ROOSTER = RO;
  const op = ([x, y]) => [50 + 38 * x, 222 - 38 * y];
  zet('vf-ladder', maak({ naam: 'Een ladder van B naar C schuift naar A zonder te draaien. De bovenkant wijst punt D aan.', hoog: 226, scenes: [
    ['Zet in gedachten een ladder op zijde BC: de onderkant op B, de bovenkant op C.', { v: 0 }],
    ['Schuif de ladder naar A. Niet draaien! De onderkant staat nu op A.', { v: 1 }],
    ['De bovenkant wijst D aan. Dus vanaf A dezelfde stap als van B naar C.', { v: 1 }]],
  teken: (s, i) => { const [A, B, Q, D] = [RO.A, RO.B, RO.C, RO.D].map(op), van = B.map((v, k) => v + (A[k] - v) * s.v), tot = Q.map((v, k) => v + (D[k] - v) * s.v), l = Math.hypot(tot[0] - van[0], tot[1] - van[1]), n = [-(tot[1] - van[1]) / l * 7, (tot[0] - van[0]) / l * 7];
    return rij(8, x => L(...op([x, 0.2]), ...op([x, 5.6]), { k: '#d5dbe5', d: 1 })) + rij(5, y => L(...op([0, y + 1]), ...op([7, y + 1]), { k: '#d5dbe5', d: 1 })) + (i === 2 ? V([A, B, Q, D], { k: 'licht' }) : L(...A, ...B) + L(...B, ...Q))
      + L(van[0] + n[0], van[1] + n[1], tot[0] + n[0], tot[1] + n[1], { k: BRUIN, d: 3 }) + L(van[0] - n[0], van[1] - n[1], tot[0] - n[0], tot[1] - n[1], { k: BRUIN, d: 3 }) + rij(6, j => { const q = (j + .5) / 6, x = van[0] + (tot[0] - van[0]) * q, y = van[1] + (tot[1] - van[1]) * q; return L(x - n[0], y - n[1], x + n[0], y + n[1], { k: BRUIN, d: 2.5 }); })
      + [[A, 'A', -16, 8], [B, 'B', 18, 10], [Q, 'C', 18, 0]].map(([p, t, x, y]) => C(...p, 5, { k: INKT }) + T(p[0] + x, p[1] + y, t, { m: 18 })).join('') + (i === 2 ? C(...D, 6, { k: 2 }) + T(D[0] - 18, D[1], 'D', { m: 18 }) : ''); } }));

  /* ---------- hoekensom van een veelhoek: waaier vanuit één punt van een negenhoek ---------- */
  const NEGEN = Array.from({ length: 9 }, (_, i) => pk(180, 112, 98, -90 + 40 * i)); globalThis.VF_NEGEN = NEGEN;
  /* Twee rechte hoeken op één zijde: de benen blijven even ver van elkaar, als rails. */
  zet('vf-rails', maak({ naam: 'Twee benen op een lijn AB komen eerst samen in C, staan dan recht en wijken daarna uit elkaar', hoog: 226, scenes: [
    ['Hoek A en hoek B zijn 70°. De benen komen samen: daar ligt C.', { h: 70 }],
    ['Maak ze allebei 90°. De benen lopen als rails naast elkaar. Ze raken elkaar nooit.', { h: 90 }],
    ['Maak ze nog groter. De benen lopen uit elkaar. Er komt geen punt C.', { h: 105 }]],
  teken: s => { const A = [118, 196], B = [242, 196], l = s.h < 82 ? 62 / Math.cos(s.h * Math.PI / 180) : 400, r = Math.min(184, l), a = pk(...A, r, s.h), b = pk(...B, r, 180 - s.h); return L(...A, ...B, { d: 4 }) + L(...A, ...a, { d: 4, k: VAK }) + L(...B, ...b, { d: 4, k: VAK }) + boog(...A, 26, 0, s.h, { k: BRUIN }) + boog(...B, 26, 180 - s.h, 180, { k: BRUIN }) + T(98, 206, 'A') + T(262, 206, 'B') + (l < 190 ? C(...a, 6, { k: 2 }) + T(a[0] + 18, a[1] + 4, 'C') : '') + T(180, 220, Math.round(s.h) + '°', { k: BRUIN }); } }));

  /* Spiegelen in een schuine as over de hokjes. */
  zet('vf-schuin', maak({ naam: 'Van punt B loop je twee hokjes schuin naar de as en twee hokjes schuin verder', hoog: 236, scenes: [
    ['De as loopt schuin door de hokjes. Punt B ligt linksboven.', { u: 0 }],
    ['Loop loodrecht naar de as: twee hokjes schuin.', { u: .5 }],
    ['Loop in dezelfde richting even ver door: nog twee hokjes schuin. Daar ligt het spiegelbeeld.', { u: 1 }]],
  teken: s => { const g = 30, p = (x, y) => [75 + x * g, 218 - y * g], q = p(1 + 4 * s.u, 6 - 4 * s.u); return rij(8, i => L(...p(i, 0), ...p(i, 7), { k: '#c9d2e0', d: 1 }) + L(...p(0, i), ...p(7, i), { k: '#c9d2e0', d: 1 })) + L(...p(0, 1), ...p(6, 7), { k: BRUIN, s: 1, d: 3 }) + T(...[p(6, 7)[0] + 34, 20], 'as', { k: BRUIN }) + L(...p(1, 6), ...q, { k: VAK, d: 4 }) + rij(5, i => s.u * 4 >= i - .01 ? C(...p(1 + i, 6 - i), i === 0 || i === 4 ? 6 : 3.5, { k: i === 0 || i === 4 ? 2 : 1, d: 1.5 }) : '') + T(p(1, 6)[0] - 16, p(1, 6)[1] + 5, 'B') + (s.u > .48 ? haak(p(1, 6), p(3, 4), p(5, 6), 11) : ''); } }));

  /* Top van 24° eraf, de rest eerlijk verdelen. */
  zet('vf-verdeel', maak({ naam: 'Een strook van 180 graden: 24 graden gaat eraf en de rest wordt in twee gelijke stukken verdeeld', hoog: 220, scenes: [
    ['De drie hoeken zijn samen 180°. Zie dat als een strook. De tophoek is 24°.', { a: 0, b: 0 }],
    ['Haal 24° eraf. Er blijft 156° over voor de twee basishoeken samen.', { a: 1 }],
    ['Ze zijn even groot. Verdeel eerlijk: 156 : 2 = 78° per hoek.', { b: 1 }]],
  teken: s => { const w = 300, t = w * 24 / 180, y = 166; return V([[154.5, 134], [205.5, 134], [180, 14]], { k: 'licht' }) + punt(180, 14, 40, -102, -78, { k: 2, d: 1.5 }) + (s.b > .5 ? punt(154.5, 134, 20, 0, 78, { k: 1, d: 1.5 }) + punt(205.5, 134, 20, 102, 180, { k: 1, d: 1.5 }) : '') + R(30, y - 14 * s.a, t, 34, { k: 2 }) + T(30 + t / 2, y + 22 - 14 * s.a, '24°', { m: 15 }) + R(30 + t, y, w - t, 34, { k: 1 }) + (s.b > 0 ? L(30 + t + (w - t) / 2, y, 30 + t + (w - t) / 2, y + 34, { o: s.b }) + T(30 + t + (w - t) / 4, y + 23, '78°', { o: s.b }) + T(30 + t + (w - t) * .75, y + 23, '78°', { o: s.b }) : T(30 + t + (w - t) / 2, y + 23, s.a > .5 ? '156°' : '')) + (s.a < .5 ? T(180, 217, 'samen 180°') : ''); } }));

  /* Dezelfde vier latjes: eerst naast elkaar (vlieger), dan tegenover elkaar (parallellogram). */
  zet('vf-naast', maak({ naam: 'Vier latjes, twee lange en twee korte, vormen eerst een vlieger en daarna een parallellogram', hoog: 226, scenes: [
    ['Vier latjes: twee korte en twee lange.', { n: 0 }],
    ['Leg gelijke latjes naast elkaar, met een gezamenlijk hoekpunt. Je krijgt een vlieger.', { n: 1 }],
    ['Leg gelijke latjes tegenover elkaar. Nu is het een parallellogram.', { n: 2 }]],
  teken: s => { const los = [[[60, 60], [135, 60]], [[60, 90], [135, 90]], [[60, 130], [205, 130]], [[60, 160], [205, 160]]], P = [180, 18], Q = [60 + 60, 63], S = [240, 63], O = [180, 195], vl = [[P, Q], [P, S], [Q, O], [S, O]], par = [[[95, 150], [140, 90]], [[240, 150], [285, 90]], [[95, 150], [240, 150]], [[140, 90], [285, 90]]], van = s.n < 1 ? los : vl, naar = s.n < 1 ? vl : par, u = s.n < 1 ? s.n : s.n - 1; return rij(4, i => { const m = k => [0, 1].map(j => van[i][k][j] + (naar[i][k][j] - van[i][k][j]) * u); return L(...m(0), ...m(1), { k: i < 2 ? BRUIN : VAK, d: 8 }); }) + (s.n > .97 && s.n < 1.03 ? T(180, 222, 'vlieger') : s.n > 1.97 ? T(180, 200, 'parallellogram') : ''); } }));

  zet('vf-waaier', maak({ naam: 'Een negenhoek wordt vanuit één hoekpunt in zeven driehoeken verdeeld', hoog: 240, scenes: [
    ['Een negenhoek. Ga in gedachten op één hoekpunt staan.', {}],
    ['Twee zijden zitten aan jouw punt vast. Daar past geen driehoek tussen.', {}],
    ['Bij elke andere zijde hoort één driehoek. Dat zijn er 9 − 2 = 7.', {}],
    ['Elke driehoek is 180°. Samen: 7 × 180 = 1260°.', {}]],
  teken: (_, i, u) => { const P = NEGEN, n = i < 2 ? 0 : i === 2 ? Math.floor(7 * u + 1e-9) : 7; return V(P, { k: 'licht', d: 3 }) + rij(n, j => V([P[0], P[j + 1], P[j + 2]], { k: j % 2 ? 'licht' : 1 }) + T((P[0][0] + P[j + 1][0] + P[j + 2][0]) / 3 + (P[j + 1][0] + P[j + 2][0] - 360) / 9, (P[0][1] + P[j + 1][1] + P[j + 2][1]) / 3 - 2, j + 1, { m: 15 })) + (i ? L(...P[0], ...P[1], { k: '#c2410c', d: 6 }) + L(...P[0], ...P[8], { k: '#c2410c', d: 6 }) : '') + C(...P[0], 8, { k: 2 }) + (i === 3 ? T(180, 236, '7 × 180° = 1260°') : ''); } }));

  globalThis.HULP_VLAKKE_FIGUREN = {
    /* 1 · namen */
    'vf-beste-naam': {
      snap: `<p>Hoe kan een vierkant ook een rechthoek zijn? Denk aan een <b>labrador</b>. Dat is ook een hond, en ook een dier. Toch zeg je labrador, want die naam vertelt het meest.</p>
<p>Een vierkant heeft vier rechte hoeken. Dus is het een rechthoek. Maar het heeft nog iets extra's: vier gelijke zijden.</p>${anim('vf-dozen')}`
    },
    'vf-fam-gewoon': { geen: 'noemt alleen het begin' }, 'vf-fam-trapezium': { geen: BEELD }, 'vf-fam-gelijkbenig': { geen: BEELD }, 'vf-fam-rechthoekig': { geen: BEELD },
    'vf-fam-parallellogram': { geen: BEELD }, 'vf-fam-rechthoek': { geen: BEELD }, 'vf-fam-vierkant': { geen: 'waarom dit ook een rechthoek is, staat in de tekst erboven' },
    'vf-fam-ruit': {
      meer: `<p>Bij het scheef duwen gebeurt iets geks. De zijden blijven even lang, dus de <b>omtrek</b> verandert niet. Toch wordt de <b>oppervlakte</b> kleiner.</p>
<p>Duw je helemaal door, dan liggen de latjes plat op elkaar. De omtrek is dan nog gelijk, maar de oppervlakte is 0.</p>${anim('vf-latjes')}`
    },
    'vf-fam-vlieger': { geen: BEELD },
    /* 2 · hoeken in een driehoek */
    'vf-driehoek-bijzonder': {
      snap: `<p>Weet je van een gelijkbenige driehoek alleen de <b>tophoek</b>? Reken dan in twee stappen.</p>
<ol><li>Haal de tophoek van 180° af. Dat blijft over voor de twee basishoeken samen.</li><li>Ze zijn even groot, dus deel door 2.</li></ol>
<p class="uh-som">Tophoek 24°: 180 − 24 = 156, en 156 : 2 = <b>78°</b>.</p>${anim('vf-verdeel')}`
    },
    'vf-driehoek-gestrekt': {
      snap: `<p>Een <b>gestrekte hoek</b> ziet er niet uit als een hoek. Het is een rechte lijn: een halve draai, dus 180°.</p>
<p>Komt er op die lijn een tweede lijn uit? Dan verdeelt die de 180° in twee stukken.</p>${anim('vf-potlood')}`
    },
    'vf-driehoek-lijnen': {
      snap: `<p>De namen lijken op elkaar. Stel bij elke lijn twee vragen. <b>Begint hij in een hoekpunt?</b> Alleen de middelloodlijn hoeft dat niet. <b>Wat verdeelt hij, of staat hij loodrecht?</b></p>${anim('vf-lijnen')}`
    },
    'vf-scheur-knip': { geen: EEN }, 'vf-scheur-scheur': { geen: EEN }, 'vf-scheur-leg': { geen: BEELD },
    'vf-scheur-lijn': {
      meer: `<p>Dit klopt voor elke driehoek op <b>plat</b> papier. Op een bol gaat het anders.</p>
<p>Reis van de noordpool naar de evenaar, een kwart rond en weer terug. Je hebt een driehoek gelopen met drie rechte hoeken. Piloten en zeelui moeten daar echt rekening mee houden.</p>${anim('vf-wereldbol')}`
    },
    /* 3 · driehoeken tekenen */
    'vf-tekenen-koers': { geen: 'het struikelpunt (360 min het aantal graden) staat bij het voorbeeld eronder' }, 'vf-tekenen-passer': { geen: 'waarom je bogen tekent, staat bij het voorbeeld Drie zijden' },
    'vf-tekenen-bestaat': {
      snap: `<p>Stel: de hoek bij A en de hoek bij B zijn allebei 90°. Dan gaan de benen allebei recht omhoog, zoals twee rails. Ze komen elkaar <b>nooit</b> tegen.</p>
<p>Maak je de hoeken nog groter, dan lopen de benen zelfs uit elkaar. Er komt dus geen punt C.</p>${anim('vf-rails')}`,
      meer: `<p>Ook met drie <b>zijden</b> kan het misgaan. De twee kortste zijden moeten samen langer zijn dan de langste. Anders kun je ze niet aan elkaar vastmaken.</p>
<p>Kijk maar naar een ophaalbrug met twee kleppen.</p>${anim('vf-brug')}`
    },
    'vf-hzh-start': { geen: 'alleen de start' }, 'vf-hzh-zijde': { geen: EEN }, 'vf-hzh-koers-a': { geen: BEELD },
    'vf-hzh-lijn-a': {
      snap: `<p>Waarom reken je hier 360 min de hoek? De schaal loopt maar <b>één kant</b> op, net als de wijzer van een klok.</p>
<p>Moet je been de andere kant op? Dan draai je bijna een heel rondje. Alleen het laatste stukje, jouw hoek, sla je over.</p>${anim('vf-klok')}`
    },
    'vf-hzh-koers-b': { geen: BEELD }, 'vf-hzh-lijn-b': { geen: EEN }, 'vf-hzh-snijpunt': { geen: EEN }, 'vf-hzh-controle': { geen: 'de hoekensom staat bij Hoeken in een driehoek' },
    'vf-zhz-start': { geen: 'alleen de start' }, 'vf-zhz-zijde': { geen: EEN }, 'vf-zhz-koers': { geen: BEELD }, 'vf-zhz-lijn': { geen: 'zelfde struikelpunt als bij Twee hoeken en de zijde ertussen; daar staat de hulp' }, 'vf-zhz-afzetten': { geen: EEN }, 'vf-zhz-klaar': { geen: EEN },
    'vf-zzz-start': { geen: 'alleen de start' }, 'vf-zzz-zijde': { geen: EEN }, 'vf-zzz-opening-a': { geen: EEN },
    'vf-zzz-boog-a': {
      snap: `<p>Waarom een <b>boog</b> en niet gewoon een lijn? Je weet hoe <b>ver</b> C van A ligt, maar niet welke <b>kant</b> op.</p>
<p>Denk aan een krijtje aan een touw. Met een strak touw kun je op veel plekken staan. Al die plekken samen zijn de boog.</p>${anim('vf-krijtje')}`
    },
    'vf-zzz-opening-b': { geen: EEN }, 'vf-zzz-boog-b': { geen: 'zelfde idee als bij de eerste boog' }, 'vf-zzz-snijpunt': { geen: 'staat in de animatie bij de eerste boog' },
    /* 4 · parallellogram en ruit */
    'vf-par-eigenschappen': { geen: 'eigenschappen op een rij; het voorbeeld eronder toont ze' }, 'vf-ruit-eigenschappen': { geen: 'eigenschappen op een rij; het voorbeeld eronder toont ze' }, 'vf-par-vierde': { geen: 'staat bij het voorbeeld eronder' },
    'vf-par-vraag': { geen: 'alleen de vraag' }, 'vf-par-hokjes': { geen: EEN },
    'vf-par-stap': {
      snap: `<p>Begin je bij A of bij C? Schuif zijde BC in gedachten opzij, alsof het een <b>ladder</b> is. De onderkant gaat van B naar A. Kijk dan waar de bovenkant uitkomt.</p>${anim('vf-ladder')}`
    },
    'vf-par-zijden': { geen: BEELD }, 'vf-par-diagonalen': { geen: BEELD }, 'vf-par-ruit': { geen: BEELD },
    /* 5 · vlieger en trapezium */
    'vf-vlieger-eigenschappen': { geen: 'eigenschappen op een rij; het voorbeeld eronder toont ze' }, 'vf-trapezium-eigenschappen': { geen: 'eigenschappen op een rij; het voorbeeld eronder toont ze' },
    'vf-vlieger-gegeven': { geen: 'alleen de vraag' },
    'vf-vlieger-spiegel': {
      snap: `<p>Loopt de symmetrieas schuin? Dan werkt <i>recht omhoog tellen</i> niet meer. Doe het zo:</p>
<ol><li>Loop van B naar de as, <b>loodrecht</b> op de as.</li><li>Loop in dezelfde richting even ver door.</li></ol>
<p>Bij een as die schuin door de hokjes loopt, ga je dus ook schuin: twee hokjes schuin ernaartoe, dan nog twee hokjes schuin verder.</p>${anim('vf-schuin')}`
    },
    'vf-vlieger-zijden': { geen: BEELD }, 'vf-vlieger-diagonalen': { geen: BEELD }, 'vf-vlieger-gbt': { geen: BEELD }, 'vf-vlieger-rht': { geen: BEELD },
    /* 6 · hoeken in vierhoeken */
    'vf-vierhoek-som': { geen: 'het voorbeeld eronder laat het zien' }, 'vf-vierhoek-eigenschappen': { geen: 'verwijst naar eigenschappen die bij Parallellogram en ruit en bij Vlieger en trapezium staan' },
    'vf-vier-vraag': { geen: 'alleen de vraag' }, 'vf-vier-diagonaal': { geen: BEELD }, 'vf-vier-180': { geen: 'bekend uit Hoeken in een driehoek' }, 'vf-vier-samen': { geen: BEELD },
    'vf-vier-veelhoek': {
      snap: `<p>Waarom haal je er <b>2</b> af? Kijk vanuit één hoekpunt. Bij bijna elke zijde kun je een driehoek maken. Alleen niet bij de twee zijden die aan jouw punt vastzitten.</p>${anim('vf-waaier')}`
    },
    /* 7 · alles door elkaar */
    'vf-herken-vragen': { geen: 'drie duidelijke vragen; het voorbeeld eronder doet ze voor' }, 'vf-herken-start': { geen: 'alleen de vraag' },
    ...Object.fromEntries(['ruit', 'trapezium', 'vlieger'].flatMap(n => ['paren', 'recht', 'lang', 'naam'].map(s => [`vf-herken-${n}-${s}`, `${n}-${s}` === 'vlieger-lang' ? { snap: `<p>Twee paar even lange zijden: dat heeft een parallellogram ook. Kijk daarom <b>waar</b> ze liggen.</p><p>Bij een vlieger liggen de even lange zijden <b>naast</b> elkaar: ze komen samen in één hoekpunt. Bij een parallellogram liggen ze <b>tegenover</b> elkaar.</p>${anim('vf-naast')}` } : { geen: BEELD }]))),
    'vf-herken-nieuw-1': { geen: 'alleen een overgang' }, 'vf-herken-nieuw-2': { geen: 'alleen een overgang' },
    vervolg: [
      { naar: '../oppervlaktelab.html', tekst: 'Oppervlakte', waarom: 'Daar bereken je hoe groot deze figuren zijn.' },
      { naar: '../construeren/index.html', tekst: 'Meetkundig construeren', waarom: 'Daar teken je bijzondere lijnen met passer en liniaal (havo/vwo).' }]
  };
})();
