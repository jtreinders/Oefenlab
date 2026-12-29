/* Hulpteksten bij Uitleg van Oppervlakte (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a), met achttien animaties (uitlegbeeld.js).
   Stap-ID's: WALKS in oppervlaktelab.html. De maten in de voorbeelden liggen buiten de maten die Oefenen trekt.
   Getest in bronnen/tests/uitleghulp-wiskunde.test.mjs */
(function () {
  const { maak, zet, T, L, V, R, C, boog, punt, haak, pijl, lijnpad, draai, loop, pk, rij, nl, klem, BRUIN, VAK, INKT } = globalThis.WisBeeld;
  const anim = n => `<div data-uh-anim="${n}"></div>`, tussen = (a, b, u) => a + (b - a) * u;
  const BEELD = 'het beeld laat dit zien', SOM = 'alleen invullen en uitrekenen', WACHT = 'wacht op JT: twijfelpunt in de gewone uitleg (#2516)';

  /* Tuin van 10 bij 4 m: 28 m hek en 40 graszoden van 1 m². 26 px = 1 m. */
  zet('op-tuin', maak({ naam: 'Om een tuin van 10 bij 4 meter komt een hek; daarna komen er 40 graszoden in', hoog: 200, scenes: [
    ['Een tuin van 10 m bij 4 m.', { h: 0, z: 0 }],
    ['Het hek gaat om de rand: 10 + 4 + 10 + 4 = 28 m. Dat is de omtrek.', { h: 1 }],
    ['Het gras vult het vlak: 10 × 4 = 40 zoden van 1 m². Dat is de oppervlakte.', { z: 40 }]],
  teken: s => { const X = 50, Y = 42, m = 26, n = Math.floor(s.z + 1e-9), p = [[X, Y], [X + 260, Y], [X + 260, Y + 104], [X, Y + 104], [X, Y]]; return R(X, Y, 260, 104, { k: 'licht', r: '#8a94a6' }) + rij(n, i => R(X + i % 10 * m, Y + Math.floor(i / 10) * m, m, m, { k: 1, d: 1.2 })) + (s.h ? lijnpad(loop(p, s.h), { k: '#c2410c', d: 6 }) : '') + T(180, 30, '10 m') + T(26, 100, '4 m') + T(100, 186, `hek: ${Math.round(28 * s.h)} m`, { k: '#c2410c', m: 18 }) + T(260, 186, `gras: ${n} m²`, { k: VAK, m: 18 }); } }));

  /* 3 dm bij 20 cm: 60 strookjes van 1 dm bij 1 cm zijn geen vierkantjes; 600 hokjes van 1 cm wel. 8 px = 1 cm. */
  zet('op-strookjes', maak({ naam: 'Een rechthoek van 3 dm bij 20 cm, eerst verdeeld in strookjes en dan in vierkante centimeters', hoog: 206, scenes: [
    ['Een rechthoek van 3 dm bij 20 cm.', { a: 0, b: 0 }],
    ['3 × 20 = 60. Maar 60 wat? Dit zijn strookjes van 1 dm lang en 1 cm hoog. Dat zijn geen vierkantjes.', { a: 1 }],
    ['Reken eerst om: 3 dm = 30 cm. Nu zijn het echte hokjes van 1 cm²: 30 × 20 = 600.', { b: 1 }]],
  teken: (s, i) => { const X = 60, Y = 34; return R(X, Y, 240, 160, { k: 'licht' }) + rij(19, j => L(X, Y + 8 * (j + 1), X + 240, Y + 8 * (j + 1), { k: VAK, d: 1, o: s.a })) + rij(29, j => L(X + 8 * (j + 1), Y, X + 8 * (j + 1), Y + 160, { k: VAK, d: (j + 1) % 10 ? 1 : 2, o: (j + 1) % 10 ? s.b : s.a })) + (i === 1 ? R(X, Y + 64, 80, 8, { k: 2, o: s.a }) : i === 2 ? R(X, Y + 64, 8, 8, { k: 2 }) : '') + T(180, 24, i === 2 ? '3 dm = 30 cm' : '3 dm') + T(30, 118, '20 cm', { m: 15 }); } }));

  /* Driehoek met zijde 10 en hoogte 5: de twee lege hoeken zijn draaiingen van de twee helften. 24 px = 1 cm. */
  const DR = { A: [60, 184], B: [300, 184], C: [132, 64] }; globalThis.OP_DRIE = DR;
  zet('op-helft', maak({ naam: 'Een driehoek in een rechthoek; de twee stukken van de driehoek draaien naar de lege hoeken en passen precies', hoog: 214, scenes: [
    ['De top zit niet in het midden. Is de driehoek dan ook de helft?', { d: 0 }],
    ['Knip langs de hoogte. Je krijgt twee stukken.', { d: 0 }],
    ['Draai een kopie van elk stuk een halve slag. Ze vullen precies de lege hoeken.', { d: 180 }],
    ['Leeg en vol zijn dus even groot. De driehoek is de helft: 0,5 × 10 × 5 = 25 cm².', { d: 180 }]],
  teken: (s, i) => { const { A, B, C: Q } = DR, H = [Q[0], A[1]], m = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], l = [A, H, Q], r = [H, B, Q]; return R(60, 64, 240, 120, { k: 0, s: 1, r: '#4f5a6e' }) + (i > 1 ? V(draai(l, m(A, Q), s.d), { k: 1, o: .55 }) + V(draai(r, m(B, Q), s.d), { k: 2, o: .55 }) : '') + V(l, { k: i ? 1 : 'licht', r: i ? INKT : false }) + V(r, { k: i ? 2 : 'licht', r: i ? INKT : false }) + V([A, B, Q], { k: 'none' }) + T(180, 206, '10 cm') + T(326, 128, '5 cm', { m: 15 }); } }));

  /* Scheve toren: de hoogte meet je langs een touw met een steen, recht naar beneden. */
  zet('op-toren', maak({ naam: 'Een toren gaat steeds schever staan; een steen aan een touw meet de hoogte recht naar beneden', hoog: 214, scenes: [
    ['Een rechte toren. De hoogte loopt langs de muur.', { v: 0 }],
    ['Deze toren staat scheef. Laat vanaf de top een steen aan een touw zakken.', { v: 125 }],
    ['De steen komt náást de toren op de grond, loodrecht. Dat touw is de hoogte. De scheve muur is langer.', { v: 125 }]],
  teken: (s, i, u) => { const X = 80, Y = 186, H = 140, top = [X + 60 + s.v, Y - H], z = i === 0 ? 1 : i === 1 ? klem((u - .5) * 2) : 1; return L(20, Y, 340, Y, { d: 3 }) + V([[X, Y], [X + 60, Y], top, [X + s.v, Y - H]], { k: 1 }) + (i || 1 ? L(...top, top[0], top[1] + H * z, { k: BRUIN, d: 3.5, s: i === 0 }) + C(top[0], top[1] + H * z - 5, 6, { k: 2 }) : '') + (i === 2 ? L(X + 60, Y, top[0], Y, { k: BRUIN, s: 1 }) + haak([20, Y], [top[0], Y], top, 14, { k: BRUIN }) : '') + (z === 1 ? T(top[0] + 12, Y - H / 2, 'hoogte', { a: 'start', k: BRUIN }) : ''); } }));

  /* Stapel van 10 kaarten: opzij duwen verandert de oppervlakte van de zijkant niet. */
  zet('op-kaarten', maak({ naam: 'Een rechte stapel van tien kaarten wordt schuin geduwd tot een parallellogram', hoog: 200, scenes: [
    ['Tien kaarten op een nette stapel. De zijkant is een rechthoek.', { v: 0 }],
    ['Duw de stapel schuin. Nu lijkt de zijkant op een parallellogram.', { v: 12 }],
    ['Er is geen kaart bij of af. De kaarten zijn even breed en de stapel is even hoog. Dus is de oppervlakte gelijk.', { v: 12 }]],
  teken: s => { const X = 60, Y = 164, b = 130, d = 12; return L(20, Y, 340, Y, { d: 3 }) + rij(10, j => R(X + j * s.v, Y - (j + 1) * d, b, d - 1, { k: j % 2 ? 'licht' : 1, d: 1.5 })) + T(X + b / 2, 188, 'zijde') + pijl(36, Y - 60, 36, Y - 118, { d: 2 }) + pijl(36, Y - 60, 36, Y - 2, { d: 2 }) + T(36, 32, 'hoogte', { k: BRUIN, m: 15 }); } }));

  /* Vlieger in een rechthoek: elke lege hoek draait een halve slag en past op een stuk van de vlieger. */
  const VL = { x: 60, y: 24, b: 240, h: 150, k: 80 }; globalThis.OP_VLIEGER = VL;
  zet('op-hoekjes', maak({ naam: 'De vier lege hoeken rond een vlieger worden losgeknipt en passen samen precies op de vlieger', hoog: 206, scenes: [
    ['Een vlieger in een rechthoek. In de hoeken blijven vier driehoekjes leeg.', { d: 0 }],
    ['Knip die vier hoekjes los en draai ze een halve slag.', { d: 180 }],
    ['Ze bedekken precies de hele vlieger. De rechthoek is dus twee keer de vlieger.', { d: 180 }]],
  teken: s => { const { x, y, b, h, k } = VL, K = [x, y + h / 2], M = [x + b, y + h / 2], N = [x + k, y], O = [x + k, y + h], m = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], H = [[[x, y], K, N], [[x, y + h], K, O], [[x + b, y], M, N], [[x + b, y + h], M, O]]; return R(x, y, b, h, { k: 0, s: 1, r: '#4f5a6e' }) + V([K, N, M, O], { k: 1 }) + H.map(p => V(draai(p, m(p[1], p[2]), s.d), { k: 2, o: .8 })).join('') + L(...K, ...M, { d: 1.5, s: 1 }) + L(...N, ...O, { d: 1.5, s: 1 }) + T(180, 198, 'lengte en breedte = de twee diagonalen', { m: 15 }); } }));

  /* Een wiel van 70 cm rolt één keer rond: π keer de diameter. 80 px = 70 cm. */
  const WI = { d: 80, x: 52 }; globalThis.OP_WIEL = WI;
  zet('op-wiel', maak({ naam: 'Een fietswiel rolt één keer rond; het spoor is drie diameters en een stukje lang', hoog: 190, scenes: [
    ['Een fietswiel met een diameter van 70 cm. Er zit een stip verf op de band.', { v: 0 }],
    ['Rol het wiel één keer rond, tot de stip weer onder is. Het spoor is even lang als de omtrek.', { v: 1 }],
    ['Leg de diameter langs het spoor. Hij past er 3 keer in, en dan nog een klein stukje: samen π keer.', { v: 1 }]],
  teken: (s, i) => { const r = WI.d / 2, om = Math.PI * WI.d, x = WI.x + om * s.v, y = 80, g = -90 - 360 * s.v; return L(10, y + r, 350, y + r, { d: 2.5 }) + (s.v ? L(WI.x, y + r, x, y + r, { k: '#c2410c', d: 6 }) : '') + C(x, y, r, { k: 'licht', d: 5 }) + L(...pk(x, y, r, g), ...pk(x, y, r, g + 180), { k: VAK, d: 3 }) + C(...pk(x, y, r - 1, g), 6, { k: '#c2410c' }) + (i === 0 ? T(x + 62, y + 5, '70 cm', { k: VAK, a: 'start' }) : '') + (i === 2 ? rij(3, j => L(WI.x + j * 80 + 2, 142, WI.x + (j + 1) * 80 - 2, 142, { k: VAK, d: 5 }) + T(WI.x + j * 80 + 40, 164, j + 1, { k: VAK })) + L(WI.x + 242, 142, WI.x + om, 142, { k: BRUIN, d: 5 }) + T(180, 186, 'π × 70 ≈ 219,9 cm') : ''); } }));

  /* 16 pizzapunten om en om naast elkaar: bijna een rechthoek van een halve omtrek bij de straal. */
  zet('op-pizza', maak({ naam: 'Een pizza in zestien punten wordt om en om neergelegd tot bijna een rechthoek', hoog: 206, scenes: [
    ['Snijd een pizza in 16 punten.', { v: 0 }],
    ['Leg de punten om en om naast elkaar: punt omhoog, punt omlaag. Het wordt bijna een rechthoek.', { v: 1 }],
    ['De hoogte is de straal. De breedte is de halve omtrek: π × straal. Samen: π × straal × straal.', { v: 1 }]],
  teken: (s, i) => { const r = 76, n = 16, w = Math.PI * r / n, h = 180 / n; return rij(n, k => { const g = (k + .5) * 22.5, op = k % 2 === 0, doel = op ? 90 : 270, g0 = g > 270 && !op ? g : g, x1 = 180 + (k - 7.5) * w, y1 = op ? 100 + r / 2 : 100 - r / 2, x = 180 + (x1 - 180) * s.v, y = 92 + (y1 - 92) * s.v, a = g0 + (doel - g0) * s.v; return V([[x, y], ...Array.from({ length: 5 }, (_, j) => pk(x, y, r, a - h + j * h / 2))], { k: op ? 1 : 2, d: 1.2 }); }) + (i === 2 ? T(180, 172, 'halve omtrek = π × straal', { k: BRUIN }) + T(34, 104, 'straal', { k: BRUIN, m: 15 }) + T(180, 200, 'π × straal × straal') : ''); } }));

  /* Taart in punten van 45°: hoeveel punten maken de taart vol? */
  zet('op-taart', maak({ naam: 'Een taartpunt van 45 graden wordt steeds een plek verder gelegd tot de taart vol is', hoog: 210, scenes: [
    ['Eén taartpunt met een hoek van 45°.', { n: 1 }],
    ['Leg er steeds zo een punt naast. De hoeken tel je op: 45°, 90°, 135°, …', { n: 5 }],
    ['Na 8 punten is de taart rond: 8 × 45° = 360°. Eén punt is dus een achtste deel.', { n: 8 }]],
  teken: s => { const X = 120, Y = 104, r = 84, n = Math.max(1, Math.floor(s.n + 1e-6)); return C(X, Y, r, { k: '#fff', r: '#8a94a6' }) + rij(n, i => V([[X, Y], ...Array.from({ length: 10 }, (_, j) => pk(X, Y, r, 45 * i + 5 * j))], { k: i ? 1 : 2, d: 1.8 })) + T(284, 92, `${n} × 45°`, { m: 20 }) + T(284, 122, `= ${45 * n}°`, { m: 20, k: VAK }); } }));

  /* Pizza met diameter 30 cm in 6 punten: de korst wordt rechtgetrokken. 6,6 px = 1 cm rond, uitgerekt langs een lijn van 311 px. */
  zet('op-korst', maak({ naam: 'De korst van een pizza met zes punten wordt rechtgebogen; één punt heeft een zesde van de korst', hoog: 212, scenes: [
    ['Een pizza van 30 cm breed, in 6 punten van 60°. Kijk alleen naar de korst.', { u: 0 }],
    ['Buig de hele korst recht. Hij is even lang als de omtrek: π × 30 ≈ 94,2 cm.', { u: 1 }],
    ['Bij één punt hoort een zesde van de korst: 94,2 : 6 ≈ 15,7 cm. Dat is de cirkelboog.', { u: 1 }]],
  teken: (s, i) => { const r = 49.5, om = 2 * Math.PI * r, X = 180, Y = 78, kr = (1 - s.u) / r, plek = l => { const m = l - om / 2; return kr < 1e-4 ? [X + m, 168] : [X + Math.sin(m * kr) / kr, tussen(Y - r, 168, s.u) + (1 - Math.cos(m * kr)) / kr]; }; const stuk = (a, b, o) => lijnpad(Array.from({ length: 61 }, (_, j) => plek(om * (a + (b - a) * j / 60))), o); return (s.u < .02 || s.u > .98 ? C(X, Y, r, { k: 'licht', r: false }) + rij(6, j => L(X, Y, ...pk(X, Y, r, 90 + 60 * j), { k: '#8a94a6', d: 1.5 })) : '') + stuk(0, 1, { k: BRUIN, d: 7 }) + (i === 2 ? stuk(3 / 6, 4 / 6, { k: '#f4b03c', d: 11 }) + V([[X, Y], ...Array.from({ length: 13 }, (_, j) => pk(X, Y, r, 90 - 5 * j))], { k: 2 }) : '') + (i ? rij(7, j => L(X - om / 2 + om * j / 6, 158, X - om / 2 + om * j / 6, 178, { d: 1.5, o: klem(s.u * 10 - 9) })) + T(X, 204, i === 2 ? '15,7 cm is 1 van de 6 stukken' : 'hele korst ≈ 94,2 cm') : ''); } }));

  /* Een touwtje om een wiel: hoeveel graden loopt het rond? Omtrek 100 cm, touw 35 cm: 126°. */
  zet('op-touwtje', maak({ naam: 'Een touwtje van 35 centimeter wordt langs een wiel met een omtrek van 100 centimeter gelegd', hoog: 206, scenes: [
    ['Een wiel met een omtrek van 100 cm. Je hebt een touwtje van 35 cm.', { b: 0 }],
    ['Leg het touwtje langs de rand. Het bedekt 35 van de 100 cm: 35% van het rondje.', { b: 1 }],
    ['Een heel rondje is 360°. Neem ook daarvan 35%: 0,35 × 360 = 126°.', { b: 1 }]],
  teken: (s, i) => { const X = 110, Y = 104, r = 78, g = 126 * s.b; return C(X, Y, r, { k: 'licht', d: 3 }) + (i === 2 ? punt(X, Y, 34, 0, 126, { k: 1 }) + L(X, Y, X + r, Y) + L(X, Y, ...pk(X, Y, r, 126)) + T(...pk(X, Y, 50, 63), '126°', { m: 17 }) : '') + (s.b ? boog(X, Y, r, 0, g, { k: '#c2410c', d: 8 }) : '') + (s.b < .98 ? L(218, 180, 218 + 171 * .72 * (1 - s.b), 180, { k: '#c2410c', d: 8 }) : '') + T(280, 70, 'touwtje: 35 cm', { k: '#c2410c' }) + T(280, 100, 'rondje: 100 cm') + (i ? T(280, 130, '35 : 100 = 35%', { k: VAK }) : ''); } }));

  /* Piramide met grondvlak 10 m en hoogte 12 m: langs de schuine kant is het 13 m. 14 px = 1 m. */
  zet('op-klimmer', maak({ naam: 'In een piramide gaat een lift recht omhoog; buiten klimt iemand langs de schuine kant', hoog: 232, scenes: [
    ['Een piramide van 10 m breed. Binnen zit een lift. Buiten staat een klimmer, midden aan een zijkant.', { a: 0, b: 0 }],
    ['De lift gaat recht omhoog: 12 m. Dat is de hoogte van de piramide.', { a: 1 }],
    ['De klimmer gaat langs de schuine kant: 13 m. Dat is de hoogte van de driehoek. Die heb je nodig.', { b: 1 }]],
  teken: (s, i) => { const m = 14, Y = 196, top = [180, Y - 12 * m], r = [180 + 5 * m, Y], l = [180 - 5 * m, Y], q = [r[0] + (top[0] - r[0]) * s.b, r[1] + (top[1] - r[1]) * s.b]; return V([l, r, top], { k: 'licht' }) + L(180, Y, 180, Y - 12 * m, { k: '#8a94a6', s: 1 }) + L(180, Y, 180, Y - 12 * m * s.a, { k: VAK, d: 5 }) + L(...r, ...q, { k: '#c2410c', d: 6 }) + R(172, Y - 12 * m * s.a - 8, 16, 16, { k: 1 }) + C(...q, 8, { k: 2 }) + (i ? T(168, 128, '12 m', { k: VAK, a: 'end' }) : '') + (i === 2 ? T(232, 108, '13 m', { k: '#c2410c', a: 'start' }) : '') + T(180, 226, '10 m'); } }));

  /* Etiket van een blik (diameter 8 cm, hoogte 11 cm) uitgerold: π × 8 ≈ 25,1 cm. 9 px = 1 cm. */
  const ET = { d: 72, h: 99, x: 18, y: 44 }; globalThis.OP_ETIKET = ET;
  zet('op-etiket', maak({ naam: 'Het etiket van een blik soep wordt afgerold tot een rechthoek', hoog: 196, scenes: [
    ['Een blik soep: 8 cm breed en 11 cm hoog. Het etiket zit er helemaal omheen.', { v: 0 }],
    ['Trek het etiket los en rol het uit. Het is een rechthoek.', { v: 1 }],
    ['De lengte ging precies één keer rond. Dat is de omtrek: π × 8 ≈ 25,1 cm. De breedte is de hoogte van het blik.', { v: 1 }]],
  teken: (s, i) => { const { d, h, x, y } = ET, b = Math.PI * d * s.v, el = (cy, k) => `<ellipse cx="${x + d / 2}" cy="${cy}" rx="${d / 2}" ry="11" fill="${k}" stroke="${INKT}" stroke-width="2"/>`; return el(y + h, '#d5dbe5') + R(x, y, d, h, { k: s.v > .97 ? 'grijs' : 1, r: false }) + L(x, y, x, y + h) + L(x + d, y, x + d, y + h) + el(y, '#d5dbe5') + (s.v ? R(x + d, y, b, h, { k: 1 }) : T(x + d / 2, y + 62, 'soep', { m: 18 })) + (s.v > .5 ? T(x + d + b / 2, y + 56, 'soep', { m: 18 }) : '') + (i === 2 ? L(x + d, y + h + 14, x + d + b, y + h + 14, { k: BRUIN, d: 4 }) + T(x + d + b / 2, y + h + 38, 'omtrek ≈ 25,1 cm', { k: BRUIN }) + L(x + d + b, y, x + d + b, y + h, { k: BRUIN, d: 4 }) + T(x + d + b - 10, y + 56, '11 cm', { k: BRUIN, a: 'end' }) : ''); } }));

  /* De schil van een sinaasappel vult vier cirkels met dezelfde straal: 4 × π × r × r. */
  /* Een hectare (100 bij 100 m) met daarin voetbalvelden van 105 bij 68 m, als strook van even veel m². 1 m = 1,7 px. */
  zet('op-hectare', maak({ naam: 'In een vierkant van een hectare past een heel voetbalveld en nog bijna een half', hoog: 214, scenes: [
    ['Dit is één hectare: 100 bij 100 meter, dus 10 000 m².', { a: 0, b: 0 }],
    ['Een voetbalveld is 7140 m². Vorm het om tot een strook die precies past. Er blijft ruimte over.', { a: 1 }],
    ['In de rest gaat nog 2860 m². Dat is 0,4 veld. Samen bijna anderhalf voetbalveld.', { b: 1 }]],
  teken: s => { const X = 40, Y = 16, m = 1.7, h = 71.4 * m; return R(X, Y, 170, 170, { k: '#fff' }) + (s.a > 0 ? R(X, Y, 170 * s.a, h, { k: '#86c58c' }) + (s.a > .95 ? L(X + 85, Y, X + 85, Y + h, { k: '#fff', d: 2 }) + C(X + 85, Y + h / 2, 18, { k: '#86c58c', r: '#fff' }) : '') : '') + (s.b > 0 ? R(X, Y + h, 170 * s.b, 170 - h, { k: '#b9dfbd' }) : '') + T(X + 85, 204, '100 m', { m: 15 }) + T(282, 84, s.a > .5 ? '1 veld' : '1 hectare', { m: 19 }) + (s.b > .5 ? T(282, 166, '+ 0,4 veld', { m: 19 }) : ''); } }));

  /* Een trapezium wordt langs twee lijnen losgeknipt. */
  zet('op-knippen', maak({ naam: 'Een trapezium wordt langs twee rechte lijnen in twee driehoeken en een rechthoek geknipt', hoog: 200, scenes: [
    ['Een trapezium. De korte zijde ligt boven.', { l: 0, u: 0 }],
    ['Trek vanuit de twee bovenste hoekpunten een lijn recht naar beneden.', { l: 1 }],
    ['Knip los. Je hebt een rechthoek en twee rechthoekige driehoeken.', { u: 1 }]],
  teken: s => { const u = 26 * s.u, a = [[50 - u, 156], [110 - u, 156], [110 - u, 50]], c = [[230 + u, 50], [230 + u, 156], [310 + u, 156]]; return V(a, { k: 2, r: s.l > .9 ? INKT : false }) + V([[110, 50], [230, 50], [230, 156], [110, 156]], { k: 1, r: s.l > .9 ? INKT : false }) + V(c, { k: 2, r: s.l > .9 ? INKT : false }) + (s.u < .02 ? V([[50, 156], [110, 50], [230, 50], [310, 156]], { k: 'none' }) : '') + (s.l > 0 ? L(110, 50, 110, 50 + 106 * s.l, { k: BRUIN, s: 1 }) + L(230, 50, 230, 50 + 106 * s.l, { k: BRUIN, s: 1 }) : '') + (s.u > .9 ? haak(a[0], a[1], a[2]) + haak(c[0], c[1], c[2]) + T(170, 110, 'rechthoek') : ''); } }));

  /* De hoekdriehoek in een lijst van 7 bij 5 hokjes. */
  zet('op-lijst', maak({ naam: 'In de hoek van een lijst licht één driehoek op; de hokjes langs de twee rechte zijden worden geteld', hoog: 214, scenes: [
    ['Een vierhoek in een lijst. In elke hoek blijft een driehoek over. Kijk naar deze ene.', { b: 0, h: 0 }],
    ['De rechte hoek zit in de hoek van de lijst. Tel langs de onderkant: 3 hokjes.', { b: 3 }],
    ['Tel langs de zijkant: 2 hokjes. Dit zijn de basis en de hoogte. De schuine zijde heb je niet nodig.', { h: 2 }]],
  teken: s => { const g = 34, p = (x, y) => [60 + x * g, 184 - y * g]; return rij(8, i => L(...p(i, 0), ...p(i, 5), { k: '#c9d2e0', d: 1 })) + rij(6, i => L(...p(0, i), ...p(7, i), { k: '#c9d2e0', d: 1 })) + V([p(3, 0), p(7, 1), p(5, 5), p(0, 2)], { k: 'licht' }) + V([p(0, 0), p(3, 0), p(0, 2)], { k: 2 }) + R(...p(0, 5), 7 * g, 5 * g, { k: 'none', d: 3 }) + haak(p(3, 0), p(0, 0), p(0, 2)) + (s.b > 0 ? L(...p(0, 0), ...p(s.b, 0), { k: VAK, d: 6 }) + T(p(1.5, 0)[0], 206, Math.round(s.b), { k: VAK, m: 18 }) : '') + (s.h > 0 ? L(...p(0, 0), ...p(0, s.h), { k: VAK, d: 6 }) + T(42, p(0, .8)[1], Math.round(s.h), { k: VAK, m: 18 }) : ''); } }));

  /* Omtrek is een touwtje (cm), oppervlakte zijn vierkantjes (cm²). */
  zet('op-eenheid', maak({ naam: 'De rand van een cirkel wordt een recht touwtje; het binnenste wordt gevuld met vierkantjes', hoog: 224, scenes: [
    ['Een cirkel. Je kunt twee dingen meten: de rand en het binnenste.', { u: 0, v: 0 }],
    ['De rand is een touwtje. Een touwtje meet je in cm. Dat is de omtrek.', { u: 1 }],
    ['Het binnenste vul je met vierkantjes. Die tel je in cm². Dat is de oppervlakte.', { v: 1 }]],
  teken: s => { const r = 50, e = 12.5; return C(76, 84, r, { k: 2, r: s.u > .02 ? '#c9d2e0' : BRUIN, d: 4 }) + C(272, 84, r, { k: 'licht', d: 1.5 }) + rij(8, i => rij(8, j => { const x = -r + i * e, y = -r + j * e, q = Math.hypot(Math.max(Math.abs(x), Math.abs(x + e)), Math.max(Math.abs(y), Math.abs(y + e))) <= r + 1, o = klem(s.v * 9 - j); return q && o > 0 ? R(272 + x, 84 + y, e, e, { k: 1, d: 1, o }) : ''; })) + (s.u > .02 ? (() => { const lang = 2 * Math.PI * r, krom = (1 - s.u) / r, n = 60, p = Array.from({ length: n + 1 }, (_, i) => { const l = lang * i / n; return krom < 1e-4 ? [20 + l, 176] : [tussen(76, 20, s.u) + Math.sin(l * krom) / krom, tussen(134, 176, s.u) - (1 - Math.cos(l * krom)) / krom]; }); return lijnpad(p, { k: BRUIN, d: 5 }); })() : '') + (s.u > .95 ? T(180, 206, 'omtrek in cm', { k: BRUIN }) : '') + (s.v > .95 ? T(272, 156, 'oppervlakte in cm²', { k: VAK, m: 15 }) : ''); } }));

  zet('op-schil', maak({ naam: 'De schil van een sinaasappel vult vier cirkels die even breed zijn als de sinaasappel', hoog: 214, scenes: [
    ['Snijd een sinaasappel door en trek vier keer om de helft. Je hebt vier cirkels met dezelfde straal.', { v: 0 }],
    ['Pel hem. Leg de schil in stukjes in de cirkels. De helft van de schil vult er twee.', { v: 2 }],
    ['De hele schil vult ze alle vier. Oppervlakte bol = 4 × π × straal × straal.', { v: 4 }]],
  teken: s => { const r = 38, X = j => 54 + j * 84; return C(180, 48, r, { k: '#fff3dc' }) + (s.v < 3.98 ? V([[180, 48], ...Array.from({ length: 41 }, (_, j) => pk(180, 48, r, 90 + (360 * (1 - s.v / 4)) * j / 40))], { k: 2, r: false }) : '') + C(180, 48, r, { k: 'none' }) + rij(4, j => { const q = klem(s.v - j); return C(X(j), 150, r, { k: 0 }) + (q >= .995 ? C(X(j), 150, r, { k: 2 }) : q > .01 ? V([[X(j), 150], ...Array.from({ length: 41 }, (_, i) => pk(X(j), 150, r, 90 - 360 * q * i / 40))], { k: 2, r: false }) + C(X(j), 150, r, { k: 'none' }) : '') + T(X(j), 208, j + 1); }); } }));

  globalThis.HULP_OPPERVLAKTE = {
    'rechthoek-hokjes': { voorkennis: [{ naar: '../rekenen/omtrek-oppervlakte.html', tekst: 'Omtrek en oppervlakte', waarom: 'Daar oefen je het verschil tussen omtrek en oppervlakte.' }],
      snap: `<p>Haal je <b>omtrek</b> en <b>oppervlakte</b> door elkaar? Denk aan een tuin. De omtrek is het <b>hek</b> eromheen. De oppervlakte is het <b>gras</b> erin.</p>
<p>Een hek koop je per meter. Gras koop je per vierkante meter. Daarom horen er andere eenheden bij: m en m².</p>${anim('op-tuin')}`
    },
    'rechthoek-eenheden': {
      snap: `<p>Waarom mag je 3 dm en 20 cm niet meteen vermenigvuldigen? Er komt wel een getal uit, maar je telt dan <b>smalle strookjes</b> en geen vierkantjes.</p>${anim('op-strookjes')}`
    },
    'rechthoek-hectare': {
      meer: `<p>Een hectare klinkt klein, maar het is een flink stuk. Een voetbalveld van 105 bij 68 m is 7140 m². Dat is ongeveer 0,7 ha.</p>
<p>Op één hectare past dus bijna <b>anderhalf voetbalveld</b>. Boeren en boswachters rekenen in hectares, omdat het aantal m² al snel heel groot wordt.</p>${anim('op-hectare')}`
    },
    'driehoek-hoogte': { geen: 'het beeld toont het teken van de rechte hoek; het echte struikelpunt (hoogte buiten de figuur) staat bij Stomphoekige driehoek' },
    'driehoek-rechthoek': {
      snap: `<p>De top zit bijna nooit in het midden. Toch is de driehoek altijd precies de <b>helft</b>. Knip hem maar eens in tweeën, langs de hoogte.</p>${anim('op-helft')}`
    },
    'driehoek-uitrekenen': { geen: SOM },
    'stomp-buiten': {
      snap: `<p>Hoe kan de hoogte <b>buiten</b> de driehoek liggen? Denk aan een scheve toren. Hoe hoog hij is, meet je niet langs de muur. Je meet <b>recht naar beneden</b> vanaf de top.</p>${anim('op-toren')}`
    },
    'stomp-zijde': { geen: 'zegt precies welke zijde je neemt; het beeld wijst hem aan' }, 'stomp-uitrekenen': { geen: SOM },
    'par-hoogte': { geen: 'zelfde struikelpunt als bij de scheve toren (Stomphoekige driehoek)' }, 'par-rechthoek': { geen: BEELD },
    'par-uitrekenen': {
      meer: `<p>Maakt het uit hoe <b>schuin</b> een parallellogram is? Nee! Zolang de zijde en de hoogte gelijk blijven, blijft de oppervlakte gelijk.</p>
<p>Pak een stapel kaarten en duw hem scheef. De schuine kant wordt langer, maar er komt geen kaart bij.</p>${anim('op-kaarten')}`
    },
    'trapezium-twee': { geen: BEELD }, 'trapezium-formule': { geen: 'volgt direct uit de vorige stap; het beeld staat er nog' }, 'trapezium-uitrekenen': { geen: SOM },
    'ruit-diagonalen': { geen: 'legt één woord uit; het beeld wijst het aan' },
    'ruit-rechthoek': {
      snap: `<p>Hoe zie je dat het de <b>helft</b> is? Kijk naar de vier lege hoekjes. Knip ze los. Ze passen precies óp de vlieger.</p>
<p>De rechthoek bestaat dus uit de vlieger en nog eens evenveel lege ruimte. Daarom staat er 0,5 in de formule.</p>${anim('op-hoekjes')}`
    },
    'ruit-uitrekenen': { geen: SOM },
    'verdelen-figuur': { snap: `<p>Waar zet je de lijnen? Begin bij de <b>korte</b> evenwijdige zijde. Trek vanuit elk hoekpunt daarvan een lijn recht naar de overkant.</p><p>Zo krijg je alleen rechte hoeken. In het midden staat een rechthoek. Aan elke kant blijft een rechthoekige driehoek over, en daar ken je de formule van.</p>${anim('op-knippen')}` }, 'verdelen-delen': { geen: SOM }, 'verdelen-optellen': { geen: SOM },
    'lijst-rechthoek': { geen: BEELD },
    'lijst-hoeken': {
      snap: `<p>Welke maten hoor je te nemen? Kijk naar één driehoek tegelijk. De rechte hoek zit in de <b>hoek van de lijst</b>. Tel de hokjes langs de twee zijden die daar samenkomen.</p>
<p>De schuine zijde heb je niet nodig. Die is van de vierhoek zelf.</p>${anim('op-lijst')}`
    },
    'lijst-aftrekken': { geen: SOM },
    'cirkel-straal': { geen: 'legt twee woorden uit; het beeld wijst ze aan' },
    'cirkel-omtrek': {
      snap: `<p>Waar komt dat rare getal <b>π</b> vandaan? Rol een fietswiel één keer rond en meet het spoor. Het is altijd iets meer dan 3 keer zo lang als het wiel hoog is. Bij elk wiel, groot of klein.</p>${anim('op-wiel')}`
    },
    'cirkel-oppervlakte': {
      snap: `<p>Twee formules met π: welke hoort waarbij? Kijk naar de <b>eenheid</b>.</p>
<ul><li>Oppervlakte is in cm². Daarvoor heb je cm × cm nodig, dus twee keer de straal: π × straal × straal.</li><li>Omtrek is in cm. Daar komt maar één maat in voor: π × diameter.</li></ul>${anim('op-eenheid')}`,
      meer: `<p>Waarom is het π × straal × straal? Snijd een pizza in punten en leg ze om en om. Dan krijg je bijna een rechthoek. Hoe smaller de punten, hoe rechter hij wordt.</p>${anim('op-pizza')}`
    },
    'sector-deel': {
      snap: `<p>Waarom deel je door <b>360</b>? Omdat een heel rondje 360° is. Leg maar eens taartpunten naast elkaar tot de taart vol is.</p>
<p>De straal doet er hier niet toe. Bij een grote en een kleine taart is een punt van 45° altijd een achtste deel.</p>${anim('op-taart')}`
    },
    'sector-boog': {
      snap: `<p>Haal je de boog en de sector door elkaar? De boog is de <b>korst</b> van een pizzapunt. Dat is een lengte, in cm. De twee rechte snijkanten horen er niet bij.</p>${anim('op-korst')}`
    },
    'sector-oppervlakte': { geen: 'zelfde deel als in de vorige stappen; alleen invullen' },
    'sector-hoek': {
      snap: `<p>Terugrekenen gaat ook via het <b>deel</b>. Vraag je af: welk deel van het rondje bedekt de boog? De hoek is hetzelfde deel van 360°.</p>${anim('op-touwtje')}`
    },
    'balk-buitenkant': { geen: BEELD }, 'balk-uitslag': { geen: BEELD }, 'balk-optellen': { geen: SOM },
    'prisma-wat': { geen: BEELD }, 'prisma-uitslag': { geen: SOM },
    'piramide': {
      snap: `<p>Let op met het woord <b>hoogte</b>. Een piramide heeft er twee. Voor de driehoeken aan de buitenkant neem je de hoogte <b>langs de schuine kant</b>, niet die van binnen.</p>${anim('op-klimmer')}`
    },
    'cilinder-wat': { geen: BEELD },
    'cilinder-mantel': {
      snap: `<p>Hoe wordt iets ronds een rechthoek? Denk aan het <b>etiket</b> van een blik soep. Haal je het eraf, dan is het gewoon een recht stuk papier.</p>${anim('op-etiket')}`
    },
    'cilinder-uitrekenen': { geen: SOM }, 'kegel-wat': { geen: BEELD }, 'kegel-uitrekenen': { geen: SOM },
    'bol': {
      meer: `<p>Een bol kun je niet platleggen zoals een doos. Toch komt er precies <b>vier</b> cirkels uit. Je kunt het zelf proberen met een sinaasappel.</p>
<p>De Griek Archimedes bewees dit al meer dan 2200 jaar geleden.</p>${anim('op-schil')}`
    },
    'samen-verdelen': { geen: BEELD }, 'samen-delen': { geen: SOM }, 'samen-optellen': { geen: SOM },
    vervolg: [
      { naar: 'ruimtelab.html', tekst: 'Ruimtefiguren', waarom: 'Daar reken je met de inhoud van balk, prisma, piramide en cilinder.' },
      { naar: 'pythagoraslab.html', tekst: 'Stelling van Pythagoras', waarom: 'Daarmee bereken je een zijde of een hoogte die niet gegeven is.' }]
  };
})();
