/* Animaties onder de hulpknoppen van Spectrum van waterstof (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in ../hulpbouw.js.
   De spectraallijnen en hun kleuren komen uit model.js. Het voorbeeldatoom met niveaus bij −8,0 en −5,5 eV is verzonnen, zodat er geen antwoord in staat. */
import { film, rij, klok, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, WIT, GEEL, f } from '../hulpbouw.js';
import { GEMETEN, bohrZichtbaar, css, niveauEV } from './model.js';
const TAU = 2 * Math.PI, B = '#2b6cb0', { sin, cos, floor } = Math, reeks = (n, g) => Array.from({ length: Math.max(0, n) }, (_, i) => g(i)).join('');
const mod = (x, m) => (x % m + m) % m, bol = (x, y, q, k) => `<circle cx="${f(x)}" cy="${f(y)}" r="${q}" fill="${k}" ${RAND}/>`;
/* Foton: golfje van 40 px met een punt, w = golflengte in px. */
const foton = r => `<g transform="rotate(${r.draai || 0})"><path d="M${Array.from({ length: 41 }, (_, i) => `${i - 20} ${f(-7 * sin((i - klok.s * 40) / r.w * TAU))}`).join('L')}" fill="none" stroke="${r.k}" stroke-width="3" stroke-linejoin="round"/><path d="M21 -6L31 0L21 6z" fill="${r.k}"/></g>`;
/* n fotonen achter elkaar die naar rechts vliegen over lengte l. */
const regen = r => reeks(Math.round(r.n), i => { const x = mod(i * (r.l / r.n) + klok.s * 50, r.l), y = (i % r.rijen - (r.rijen - 1) / 2) * 24; return `<g transform="translate(${f(x)} ${f(y)}) scale(${r.g || 1})">${foton({ w: r.w, k: r.k })}</g>`; });
/* Spectrum van 380 tot 750 nm: lijnen = [nm], donker = 1 tekent donkere lijnen in een doorlopend spectrum; dx schuift alles naar rood. */
const X0 = 380, X1 = 750, naarX = (nm, b) => (nm - X0) / (X1 - X0) * b;
const spec = r => `<rect width="${r.b}" height="${r.h}" fill="${r.donker ? '#fff' : '#111827'}" ${RAND}/>${r.donker || r.vol ? reeks(75, i => `<rect x="${f(i * r.b / 75)}" width="${f(r.b / 75 + .6)}" height="${r.h}" fill="${css(X0 + (i + .5) * (X1 - X0) / 75)}"/>`) : ''}${r.lijnen.split('|').filter(Boolean).map(q => { const nm = +q; return `<rect x="${f(naarX(nm, r.b) - 1.6 + (r.dx || 0))}" width="3.2" height="${r.h}" fill="${r.donker ? '#111827' : css(nm)}"/>`; }).join('')}`;
/* Baan met een golf erop: n golven op de omtrek; past = 0 laat de golf niet sluiten. */
const baan = r => `<circle r="${r.r}" fill="none" stroke="#8d99ab" stroke-width="1.6" stroke-dasharray="4 4"/>${bol(0, 0, 9, VAK)}<path d="M${Array.from({ length: 181 }, (_, i) => { const a = i / 180 * TAU, q = r.r + 11 * sin(+r.n * a + .0001) * cos(klok.s * 3); return `${f(q * sin(a))} ${f(-q * cos(a))}`; }).join('L')}" fill="none" stroke="${r.k || B}" stroke-width="3.4" stroke-linejoin="round"/>`;
/* Orbitaal als wolk van stippen, dicht bij de kern het dichtst. */
const wolk = r => `${reeks(190, i => { const u = mod(sin(i * 91.7 + floor(klok.s * 2 + i / 190) * 3.1) * 4375.5, 1), a = i * 2.39996, q = r.r * u ** 1.4; return `<circle cx="${f(q * cos(a))}" cy="${f(q * sin(a))}" r="2.2" fill="${B}" fill-opacity=".6"/>`; })}${bol(0, 0, 7, VAK)}`;
const rond = r => { const a = klok.s * 1.6; return `<circle r="${r.r}" fill="none" stroke="#8d99ab" stroke-width="2"/>${bol(0, 0, 9, VAK)}${bol(r.r * cos(a), r.r * sin(a), 7, GEEL)}`; };
const atoom = r => `${bol(0, 0, 22, r.k || BLAUW)}${r.t ? `<text y="6" text-anchor="middle" font-size="16" font-weight="700" fill="${INKT}">${r.t}</text>` : ''}`;
const X = { soorten: { foton, regen, spec, baan, wolk, rond, atoom } };
const F = (x, y, w, k, draai = 0) => ['foton', x, y, { w, k, draai }], e = (x, y) => ['bol', x, y, { r: 8, k: GEEL }], niv = (x, y, b, k = B) => L(x, y, b, 0, { d: 4, k }), S = (y, lijnen, m = {}) => ['spec', 30, y, { b: 300, h: 34, lijnen: lijnen.join('|'), ...m }];
const ROOD = '#c81e1e', BL = '#2457d6', UV = '#7c3aed', ORANJE = '#d9730d', IR = '#7f3b2b';
const H2 = bohrZichtbaar(), sterk = k => GEMETEN[k].lijnen.filter(q => q[1] >= 5).map(q => q[0]), NA_ = sterk('Na'), NE_ = sterk('Ne'), HE_ = sterk('He');

film('sp-steiger', 'Bij een steiger tel je de golftoppen. Korte golven komen vaker langs. Bij licht is dat net zo.', 210, {},
  ['De golflengte λ is de afstand van top tot top.', { g: ['golf', 30, 110, { l: 300, a: 24, w: 100, v: 30, k: B }], m: P(105, 60, 100, 0, { k: INKT, b: 4 }), t: T(155, 48, 'λ', { m: 22 }) }],
  ['De frequentie f is het aantal toppen dat per seconde langs de paal komt.', { g: ['golf', 30, 110, { l: 300, a: 24, w: 100, v: 60, k: B }], p: ['blok', 260, 130, { b: 12, h: 130, k: '#a57a4c' }], t: T(260, 48, 'tel hier', { m: 17 }) }],
  ['Alle kleuren gaan even snel. Korte golf: er komen er meer per seconde langs.', { g: ['golf', 30, 70, { l: 300, a: 18, w: 100, v: 60, k: ROOD }], h: ['golf', 30, 145, { l: 300, a: 18, w: 60, v: 60, k: BL }], p: ['blok', 260, 110, { b: 12, h: 160, k: '#a57a4c' }] }], X);
const band = [['radio', 48, '#e4e8f0'], ['micro', 100, '#d5dbe8'], ['infrarood', 164, '#e9c6b8'], ['', 214, WIT], ['uv', 246, '#d9ccf5'], ['röntgen', 304, '#c3cbdc']], br = [52, 52, 76, 24, 40, 76];
film('sp-spectrum', 'Zichtbaar licht is een smal stukje van het elektromagnetisch spectrum. Van radiogolven tot gammastraling is het dezelfde soort golf.', 210, {},
  ['Het elektromagnetisch spectrum: links lange golven, rechts heel korte.', { ...rij(6, i => ['b' + i, ['blok', band[i][1], 80, { b: br[i], h: 50, k: band[i][2], rond: 0 }]]), ...rij(6, i => ['t' + i, T(band[i][1], 126, band[i][0], { m: 14 })]), g: ['golf', 24, 170, { l: 90, a: 14, w: 60, v: 30, k: INKT }], h: ['golf', 250, 170, { l: 90, a: 14, w: 10, v: 30, k: INKT }] }],
  ['Zichtbaar licht is maar dat smalle strookje: 380 tot 750 nm.', { ...rij(6, i => ['b' + i, ['blok', band[i][1], 80, { b: br[i], h: 50, k: band[i][2], rond: 0 }]]), p: P(214, 24, 0, 28, { b: 6 }), s1: ['spec', 60, 140, { b: 240, h: 40, vol: 1, lijnen: '' }], l1: L(202, 106, -142, 32, { d: 1.6 }), l2: L(226, 106, 74, 32, { d: 1.6 }) }],
  ['Alles gaat met de lichtsnelheid. Alleen de golflengte verschilt.', { a: ['golf', 40, 60, { l: 240, a: 16, w: 110, v: 50, k: INKT }], b: ['golf', 40, 110, { l: 240, a: 16, w: 40, v: 50, k: ROOD }], c: ['golf', 40, 160, { l: 240, a: 16, w: 14, v: 50, k: UV }], t: T(320, 116, 'c', { m: 26 }) }], X);
film('sp-eieren', 'Licht komt in hele pakketjes, zoals eieren. Fel rood licht is veel kleine pakketjes, zwak blauw licht weinig grote.', 210, {},
  ['Eieren koop je per stuk. Een half ei bestaat niet. Een half foton ook niet.', { ...rij(6, i => ['e' + i, ['pad', 80 + i * 40, 100, { d: 'M0 -20C12 -20 16 -2 16 6A16 15 0 0 1 -16 6C-16 -2 -12 -20 0 -20z', k: '#f3dcc0' }]]), d: ['pad', 60, 112, { d: 'M0 0H240L230 26H10z', k: GRIJS }] }],
  ['Fel rood licht: heel veel kleine pakketjes.', { l: ['lamp', 40, 100, { aan: 1 }], r: ['regen', 90, 100, { n: 20, l: 230, rijen: 5, w: 22, k: ROOD, g: .7 }], t: T(200, 192, 'veel, maar klein', { m: 17 }) }],
  ['Zwak blauw licht: weinig pakketjes, maar in elk zit meer energie.', { l: ['lamp', 40, 100, { aan: .25 }], q: ['regen', 90, 100, { n: 4, l: 230, rijen: 2, w: 11, k: BL, g: 1.3 }], t: T(200, 192, 'weinig, maar groot', { m: 17 }) }], X);
film('sp-huid', 'Een binding breekt alleen als één foton genoeg energie heeft. Rode fotonen kunnen het niet, uv-fotonen wel.', 210, {},
  ['Rood licht: elk foton heeft ongeveer 1,8 eV. Dat is te weinig. De binding blijft heel, hoeveel je er ook stuurt.', { v: L(180, 100, 28, 0, { d: 6 }), a: ['bol', 172, 100, { r: 20, k: BLAUW, tril: 1 }], b: ['bol', 218, 100, { r: 20, k: BLAUW, tril: 1 }], r: ['regen', 20, 100, { n: 6, l: 110, rijen: 3, w: 22, k: ROOD }], t: T(195, 170, 'blijft heel', { m: 17 }) }],
  ['Eén uv-foton heeft meer dan 3,3 eV. Dat is in één keer genoeg.', { v: L(180, 100, 28, 0, { d: 6 }), a: ['bol', 172, 100, { r: 20, k: BLAUW, tril: 1 }], b: ['bol', 218, 100, { r: 20, k: BLAUW, tril: 1 }], u: F(100, 100, 9, UV) }],
  ['De binding breekt. Zo beschadigt uv-licht moleculen in je huid.', { a: ['bol', 140, 116, { r: 20, k: BLAUW, tril: 2 }], b: ['bol', 262, 84, { r: 20, k: BLAUW, tril: 2 }], t: T(195, 170, 'gebroken', { m: 17 }) }],
  ['Onder een rode warmtelamp verbrand je huid dus niet door de kleur van het licht. In de zon wel.', { z: ['zon', 90, 80, { r: 26 }], u: F(150, 110, 9, UV, 28), m: ['persoon', 230, 190, { g: 1.6, k: VAK }], g: L(0, 190, 360, 0) }], X);
/* Kuil: hoogte = 0 bij y = 40; op schaal 10 px per eV */
const yE = n => 40 - niveauEV(n) * 10.5;
film('sp-kuil', 'Een elektron in een atoom zit in een kuil. De rand is nul, de bodem ligt op min 13,6 elektronvolt.', 215, {},
  ['Vergelijk het met een kuil. De rand is hoogte 0.', { p: ['pad', 0, 0, { d: 'M20 40H90V190H250V40H340', b: 4 }], t: T(304, 30, '0', { m: 20 }), e: e(274, 31) }],
  ['Een elektron dat vastzit, ligt onder de rand. Minder dan nul is negatief.', { p: ['pad', 0, 0, { d: 'M20 40H90V190H250V40H340', b: 4 }], t: T(304, 30, '0', { m: 20 }), e: e(170, yE(1) - 9), n: niv(94, yE(1), 152), u: T(256, yE(1), '−13,6 eV', { a: 'start', m: 16 }) }],
  ['De niveaus liggen steeds dichter op elkaar, vlak onder de rand.', { p: ['pad', 0, 0, { d: 'M20 40H90V190H250V40H340', b: 4 }], t: T(304, 30, '0', { m: 20 }), e: e(170, yE(1) - 9), ...rij(6, i => ['n' + i, niv(94, yE(i + 1), 152)]) }],
  ['Hoe dieper het elektron zit, hoe meer energie je nodig hebt om het eruit te krijgen.', { p: ['pad', 0, 0, { d: 'M20 40H90V190H250V40H340', b: 4 }], t: T(304, 30, '0', { m: 20 }), e: e(140, yE(1) - 9), ...rij(6, i => ['n' + i, niv(94, yE(i + 1), 152)]), q: P(200, 180, 0, -142, { b: 7 }), q2: P(228, 76, 0, -38, { b: 7 }) }], X);
film('sp-debroglie', 'Een elektron is ook een golf. Op een baan past alleen een heel aantal golflengten. Dat aantal is n.', 215, {},
  ['Een elektron gedraagt zich ook als een golf. Op deze baan passen precies drie golven. De golf sluit aan.', { b: ['baan', 180, 108, { r: 72, n: '3' }], t: T(320, 30, 'n = 3', { m: 18 }) }],
  ['Drie en een halve golf past niet. Begin en eind sluiten niet aan. Zo’n baan bestaat niet.', { c: ['baan', 180, 108, { r: 72, n: '3.5', k: '#c2410c' }], x: ['oordeel', 320, 40, { ja: 0 }] }],
  ['Vier golven past wel weer, op een grotere baan. Het hele aantal is n.', { d: ['baan', 180, 108, { r: 88, n: '4' }], t: T(320, 30, 'n = 4', { m: 18 }) }], X);
const verz = { a: niv(60, 160, 150), b: niv(60, 60, 150), ta: T(50, 166, '−8,0', { a: 'end', m: 16 }), tb: T(50, 66, '−5,5', { a: 'end', m: 16 }) };
film('sp-sprong', 'Een elektron valt van een hoog naar een laag niveau. De energie die het verliest, gaat mee met een foton.', 210, verz,
  ['Een verzonnen atoom met niveaus bij −8,0 en −5,5 eV. Het elektron zit boven.', { e: e(130, 51) }],
  ['Het valt terug. Het verschil is −5,5 − (−8,0) = 2,5 eV.', { e: e(130, 151), p: P(170, 66, 0, 88, { b: 6 }), t: T(184, 116, '2,5 eV', { a: 'start', m: 17 }) }],
  ['Precies die energie krijgt het foton mee. Hier hoort 500 nm bij: groenblauw licht.', { e: e(130, 151), f: F(290, 110, 14, css(500)), t: T(290, 160, '500 nm', { m: 17 }) }],
  ['Een grotere sprong geeft meer energie, dus een kortere golflengte.', { e: e(130, 151), c: niv(60, 24, 150), p: P(170, 30, 0, 124, { b: 6 }), f: F(290, 90, 9, UV) }], X);
const lad = { n1: niv(110, 180, 140), n2: niv(110, 90, 140), n3: niv(110, 60, 140) };
film('sp-cascade', 'Door een botsing springt het elektron omhoog. Even later valt het terug, in één keer of in stappen, met bij elke stap een foton.', 210, {},
  ['In een gasontladingsbuis botst een snel elektron tegen het atoom.', { ...lad, e: e(180, 171), q: ['bol', 60, 150, { r: 6, k: B }], p: P(70, 152, 70, 12, { k: B }) }],
  ['Het elektron in het atoom krijgt energie en springt omhoog.', { ...lad, e: e(180, 51), p2: P(220, 172, 0, -108, { b: 6 }) }],
  ['Heel kort daarna valt het terug. Dat kan in stappen: eerst één trede, met een foton …', { ...lad, e: e(180, 81), f: F(300, 74, 26, ROOD) }],
  ['… en dan de volgende, met een ander foton.', { ...lad, e: e(180, 171), f2: F(300, 134, 9, UV) }],
  ['Elk foton vliegt een willekeurige kant op. Een lamp met gloeiend gas straalt naar alle kanten.', { l: ['atoom', 180, 105, {}], ...rij(6, i => ['f' + i, F(180 + 75 * cos(i * TAU / 6 + .4), 105 + 75 * sin(i * TAU / 6 + .4), 14, i % 2 ? ROOD : BL, Math.round((i * TAU / 6 + .4) * 180 / Math.PI))]) }], X);
const trap = { ...rij(6, i => ['n' + i, niv(50, yE(i + 1), 180)]), t1: T(42, 5 + yE(1), 'n = 1', { a: 'end', m: 14 }), t2: T(42, 5 + yE(2), 'n = 2', { a: 'end', m: 14 }), t3: T(42, 8 + yE(3), 'n = 3', { a: 'end', m: 14 }) };
film('sp-reeksen', 'Tussen n is 1 en n is 2 zit een groot gat. Sprongen naar n is 1 zijn groot en geven uv. Naar n is 2 zichtbaar, naar n is 3 infrarood.', 210, trap,
  ['De niveaus liggen niet op gelijke afstanden. Onderin zit een groot gat.', {}],
  ['Elke sprong naar n = 1 is groot. Dat geeft uv.', { a: P(90, yE(2), 0, yE(1) - yE(2) - 4), b: P(120, yE(3), 0, yE(1) - yE(3) - 4), f: F(280, 130, 9, UV), t: T(280, 165, 'uv', { m: 18 }) }],
  ['Een sprong naar n = 2 is kleiner. Dat geeft zichtbaar licht.', { c: P(90, yE(4), 0, yE(2) - yE(4) - 2), d: P(120, yE(5), 0, yE(2) - yE(5) - 2), f2: F(280, 70, 16, css(500)), t: T(280, 105, 'zichtbaar', { m: 18 }) }],
  ['Een sprong naar n = 3 is heel klein. Dat geeft infrarood.', { g: P(90, yE(6) - 3, 0, yE(3) - yE(6) + 3, { b: 4 }), f3: F(280, 46, 28, IR), t: T(280, 82, 'infrarood', { m: 18 }) }], X);
film('sp-balmer', 'Balmer vond een formule voor vier gemeten lijnen. Die voorspelde nieuwe lijnen, en die werden later gevonden.', 205, {},
  ['1885. Johann Balmer kent vier lijnen van waterstof.', { s1: S(60, H2.slice(0, 4)), m: ['persoon', 60, 190, { g: 1.2, arm: 120 }] }],
  ['Hij vindt een formule die ze alle vier goed voorspelt. Waarom, weet hij niet.', { s1: S(60, H2.slice(0, 4)), m: ['persoon', 60, 190, { g: 1.2, arm: 120 }], b: ['boek', 220, 150, { t: 'formule' }] }],
  ['Pas 28 jaar later geeft Bohr de verklaring: de energieniveaus.', { ...rij(5, i => ['n' + i, niv(110, yE(i + 1), 140)]), p: P(150, yE(4), 0, yE(2) - yE(4) - 2), q: P(200, yE(3), 0, yE(2) - yE(3) - 2) }], X);
const drie = { a: niv(140, 175, 140), b: niv(140, 95, 140), c: niv(140, 55, 140), ta: T(290, 181, '0 eV', { a: 'start', m: 16 }), tb: T(290, 101, '2,0', { a: 'start', m: 16 }), tc: T(290, 61, '3,0', { a: 'start', m: 16 }) };
film('sp-gepast', 'Een atoom neemt alleen een foton op dat precies past, zoals een automaat die alleen gepast geld aanneemt.', 215, drie,
  ['Een verzonnen atoom. Het elektron zit onderaan. Er komt een foton van 2,0 eV aan.', { e: e(210, 166), f: F(60, 130, 16, ORANJE), t: T(60, 162, '2,0 eV', { m: 16 }) }],
  ['Het past precies. Het foton is weg en het elektron springt omhoog.', { e: e(210, 86), p: P(240, 170, 0, -70), x: ['oordeel', 60, 130, { ja: 1 }] }],
  ['Een foton van 2,5 eV past niet. Het vliegt er gewoon doorheen.', { e: e(210, 166), g: F(330, 130, 13, css(496)), t2: T(60, 162, '2,5 eV', { m: 16 }), x2: ['oordeel', 60, 130, { ja: 0 }] }],
  ['Een foton van 3,0 eV past wel weer: helemaal naar boven.', { e: e(210, 46), p2: P(240, 170, 0, -110), t3: T(60, 162, '3,0 eV', { m: 16 }), x3: ['oordeel', 60, 130, { ja: 1 }] }], X);
film('sp-opzij', 'Het atoom zendt het opgenomen foton weer uit, maar een andere kant op. In jouw richting ontbreekt de kleur.', 215, {},
  ['Wit licht gaat door een gas naar jouw oog.', { a: ['atoom', 180, 90, {}], f1: F(70, 60, 26, ROOD), f2: F(70, 90, 16, '#1a8f7a'), f3: F(70, 120, 11, BL), o: ['oog', 325, 90, {}] }],
  ['Het atoom neemt alleen het passende foton op. De rest vliegt door.', { a: ['atoom', 180, 90, { k: GEEL }], f1: F(260, 60, 26, ROOD), f3: F(260, 120, 11, BL), o: ['oog', 325, 90, {}] }],
  ['Het zendt het foton weer uit, maar bijna altijd een andere kant op.', { a: ['atoom', 180, 90, {}], f4: F(150, 165, 16, '#1a8f7a', 115), o: ['oog', 325, 90, {}] }],
  ['In jouw richting ontbreekt die kleur. Je ziet daar een donkere lijn.', { s1: S(80, [H2.find(q => q > 480 && q < 492) || 486], { donker: 1 }), p: P(116, 160, 0, -36), t: T(116, 184, 'donkere lijn', { m: 16 }) }], X);
film('sp-wolk', 'In het model van Bohr draait het elektron als een planeet. Beter is een wolk: waar hij dicht is, vind je het elektron vaker.', 215, {},
  ['Het model van Bohr: het elektron draait als een planeet om de kern.', { r: ['rond', 180, 105, { r: 70 }] }],
  ['Dat voorspelt de lijnen van waterstof goed. Maar het beeld van een baan klopt niet.', { r: ['rond', 180, 105, { r: 70 }], s1: ['spec', 20, 176, { b: 320, h: 26, lijnen: H2.join('|') }], x: ['oordeel', 300, 60, { ja: 0 }] }],
  ['Een orbitaal is een gebied. Waar de wolk dicht is, tref je het elektron vaak aan.', { w: ['wolk', 180, 105, { r: 95 }] }],
  ['Dit blijft kloppen: vaste energieniveaus, en een foton bij elke sprong.', { a: niv(90, 160, 130), b: niv(90, 70, 130), e: e(140, 151), p: P(180, 76, 0, 78), f: F(290, 115, 14, css(500)), x2: ['oordeel', 310, 40, { ja: 1 }] }], X);
film('sp-vaag', 'Van een planeet weet je plaats en snelheid. Van een elektron nooit allebei precies. Daarom is een orbitaal een kans.', 210, {},
  ['Van een planeet weet je precies waar hij is en hoe snel hij gaat.', { z: ['zon', 120, 105, { r: 24 }], b: ['pad', 120, 105, { d: 'M130 0A130 90 0 0 1 -100 58M130 0A130 90 0 0 0 -100 -58', streep: 1 }], p: ['planeet', 250, 105, { r: 13 }], q: P(250, 86, 0, -50, { b: 6 }) }],
  ['Weet je van een elektron de plaats goed, dan is de snelheid vaag.', { e: e(110, 100), t: T(110, 150, 'plaats: goed', { m: 16 }), ...rij(5, i => ['v' + i, P(250, 100, 60 * cos(i * 1.257 - 1.2), 46 * sin(i * 1.257 - 1.2), { o: .55 })]), u: T(250, 180, 'snelheid: vaag', { m: 16 }) }],
  ['En andersom.', { ...rij(7, i => ['v' + i, ['bol', 60 + i * 17, 100 + 14 * sin(i * 2.2), { r: 8, k: GEEL, o: .3, tril: 3 }]]), t: T(110, 150, 'plaats: vaag', { m: 16 }), q: P(210, 100, 80, 0, { b: 6 }), u: T(250, 180, 'snelheid: goed', { m: 16 }) }],
  ['In een atoom is die vaagheid zo groot als het atoom zelf. Wat overblijft, is een kans: de orbitaal.', { w: ['wolk', 180, 105, { r: 95 }] }], X);
film('sp-streepjescode', 'Elk element heeft zijn eigen lijnen, als een streepjescode. Door te vergelijken herken je een onbekend gas.', 215, {},
  ['Een streepjescode hoort bij één product. Zo hoort een set lijnen bij één element.', { c: ['pad', 70, 40, { d: 'M0 0V90M8 0V90M20 0V90M26 0V90M40 0V90M46 0V90M52 0V90M70 0V90M80 0V90M86 0V90M104 0V90M112 0V90M130 0V90M136 0V90M150 0V90M168 0V90M176 0V90M190 0V90M200 0V90M208 0V90M220 0V90', b: 4 }] }],
  ['Natrium geeft geel licht. Neon geeft veel oranjerode lijnen.', { t: T(30, 34, 'natrium', { a: 'start', m: 16 }), a: S(42, NA_), u: T(30, 114, 'neon', { a: 'start', m: 16 }), b: S(122, NE_) }],
  ['Een onbekend gas. Welke set lijnen is precies gelijk?', { t: T(30, 34, 'onbekend', { a: 'start', m: 16 }), a: S(42, NE_), u: T(30, 114, 'neon', { a: 'start', m: 16 }), b: S(122, NE_), x: ['oordeel', 330, 100, { ja: 1 }] }], X);
film('sp-zon', 'In 1868 zat er een onbekende gele lijn in het licht van de zon: helium. Schuiven de lijnen naar rood, dan gaat een ster van ons af.', 215, {},
  ['1868. In het licht van de zon zit een gele lijn die bij geen bekend element past.', { z: ['zon', 60, 60, { r: 24 }], f: F(130, 60, 16, '#d99a00'), a: S(130, [588]), p: P(30 + 300 * (588 - 380) / 370, 112, 0, 14, { b: 4 }) }],
  ['Het moet een nieuw element zijn: helium. Pas 27 jaar later vindt men het op aarde.', { z: ['zon', 60, 60, { r: 24 }], h: ['atoom', 200, 60, { t: 'He', k: GEEL }], a: S(130, HE_) }],
  ['Beweegt een ster van ons af, dan schuiven al zijn lijnen een beetje naar rood.', { t: T(30, 34, 'op aarde', { a: 'start', m: 16 }), a: S(42, H2), u: T(30, 124, 'ster', { a: 'start', m: 16 }), b: S(132, H2, { dx: 14 }), p: P(140, 104, 60, 0) }], X);
