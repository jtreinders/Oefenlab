/* Animaties onder de hulpknoppen van Energiebanden (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in ../hulpbouw.js.
   De hoogte van een gap is op schaal per animatie; het aantal elektronen in beeld is voor het beeld gekozen. */
import { film, rij, klok, krom, assen, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, WIT, GEEL, GROEN, f } from '../hulpbouw.js';
const TAU = 2 * Math.PI, B = '#2b6cb0', O = '#c2410c', { sin, cos, PI } = Math, reeks = (n, g) => Array.from({ length: Math.max(0, n) }, (_, i) => g(i)).join('');
const bol = (x, y, q, k) => `<circle cx="${f(x)}" cy="${f(y)}" r="${q}" fill="${k}" ${RAND}/>`;
const golfje = (x, y, l, w, k) => `<path d="M${Array.from({ length: Math.round(l / 3) + 1 }, (_, i) => `${f(x + i * 3)} ${f(y + 6 * sin((i * 3 - klok.s * 40) / w * TAU))}`).join('L')}" fill="none" stroke="${k}" stroke-width="3"/>`;
/* Volle band onder (hoogte vh), gap, lege band boven (hoogte gh). op = elektronen boven, gat = gaten onder, loop = ze bewegen mee met de spanning. */
const banden = r => { const vh = r.vh ?? 46, gh = r.gh ?? 40, b = r.b || 170, n = 7, d = b / n, loop = r.loop ? (klok.s * 26) % d : 0, op = Math.round(r.op || 0), y1 = -vh - r.gap;
  return `<rect x="0" y="${f(-vh)}" width="${b}" height="${f(vh)}" fill="${BLAUW}" ${RAND}/><rect x="0" y="${f(y1 - gh)}" width="${b}" height="${f(gh)}" fill="${WIT}" ${RAND}/>${reeks(n * 2, i => { const kol = i % n, rijn = Math.floor(i / n), gat = r.gat && rijn === 0 && kol % 2 === 1 && (kol - 1) / 2 < op; return bol(d * (kol + .5), -vh + 13 + rijn * 20, 6, gat ? WIT : GEEL); })}${reeks(op, i => bol((d * (i * 2 + 1.5) + loop) % b, y1 - 12, 6, GEEL))}${r.t ? `<text x="${b + 10}" y="${f(-vh - r.gap / 2 + 5)}" font-size="16" font-weight="700" fill="${INKT}">${r.t}</text>` : ''}`; };
/* Eén band met plaatsen; vol = deel van de rijen dat gevuld is; loop = de bovenste rij schuift. */
const eenband = r => { const n = 7, k = r.k || 4, d = r.b / n, vol = Math.round(r.vol * k); return `<rect width="${r.b}" height="${r.h}" fill="${WIT}" ${RAND}/><rect y="${f(r.h * (1 - vol / k))}" width="${r.b}" height="${f(r.h * vol / k)}" fill="${BLAUW}" ${RAND}/>${reeks(k * n, i => { const ry = Math.floor(i / n), kol = i % n, boven = ry === vol - 1; if (ry >= vol && !(r.loop && ry === vol)) return ''; if (r.loop && ry === vol && kol % 3 !== 0) return ''; const x = r.loop && ry === vol ? (d * (kol + .5) + klok.s * 26) % r.b : d * (kol + .5); return bol(x, r.h - (ry + .5) * r.h / k, 5.5, GEEL); })}`; };
/* Zaal met stoelen: rij van n, bezet = welke; loop = er schuift iemand op. */
const zaal = r => reeks(r.n * r.m, i => { const x = (i % r.n) * 34, y = Math.floor(i / r.n) * 38, z = r.leeg && (i * 7) % 5 < 2, schuif = r.leeg && !z && ((i + 1) * 7) % 5 < 2 && (i + 1) % r.n ? 15 * (1 + sin(klok.s * 2 + i)) / 2 : 0; return `<path d="M${x - 11} ${y - 14}V${y + 12}H${x + 11}V${y + 2}" fill="none" stroke="${INKT}" stroke-width="2.5"/>${z ? '' : bol(x + 1 + schuif, y - 4, 8, GEEL)}`; });
const put = r => `<path d="M${-r.b / 2 - 24} ${-r.h}H${-r.b / 2}V0H${r.b / 2}V${-r.h}H${r.b / 2 + 24}" fill="none" stroke="${INKT}" stroke-width="4"/>`;
const slingers = r => { const a = .36 * cos(klok.s * r.v), b = (r.gelijk ? a : -a), p = (x, w) => [x + 100 * sin(w), 100 * cos(w)], [ax, ay] = p(-36, a), [bx, by] = p(36, b); return `<path d="M-80 0H80" stroke="${INKT}" stroke-width="6"/><path d="M-36 0L${f(ax)} ${f(ay)}M36 0L${f(bx)} ${f(by)}" stroke="${INKT}" stroke-width="2"/><path d="M${f(ax)} ${f(ay)}${reeks(8, i => `L${f(ax + (bx - ax) * (i + .5) / 8)} ${f((ay + by) / 2 + (i % 2 ? 6 : -6))}`)}L${f(bx)} ${f(by)}" fill="none" stroke="#8d99ab" stroke-width="2"/>${bol(ax, ay, 13, VAK)}${bol(bx, by, 13, BLAUW)}`; };
const rooster2 = r => `${reeks(15, i => bol(20 + (i % 5) * 50 + r.tr * sin(klok.s * 13 + i * 2.4), 20 + Math.floor(i / 5) * 45 + r.tr * cos(klok.s * 11 + i * 1.7), 12, VAK))}${reeks(r.n, i => { const u = (klok.s * r.v + i / r.n) % 1; return bol(u * 250 - 5, 42 + (i % 2) * 45 + (r.tr > 3 ? 12 : 2) * sin(u * 24 + i), 5.5, GEEL); })}`;
const golfje2 = r => golfje(0, 0, r.l, r.w, r.k);
const X = { soorten: { krom, banden, eenband, zaal, put, slingers, metaal: rooster2, licht: golfje2 } };
const K = (x, y, b, g, m = {}) => ['krom', x, y, { b, g, ...m }], bl = (x, y, r, k, m = {}) => ['bol', x, y, { r, k, ...m }], e = (x, y) => bl(x, y, 8, GEEL), Li = (x, y, l, w, k = '#b87700') => ['licht', x, y, { l, w, k }];
const tr = (x, y, b, k = B) => L(x, y, b, 0, { d: 4, k }), pad = (d, m = {}) => ['pad', 0, 0, { d, b: 3, ...m }];

/* ---------- Van atoom naar band ---------- */
film('en-trap', 'Op een helling kun je overal staan, op een trap alleen op de treden. Een elektron in een atoom zit op een trede.', 215, {},
  ['Op een helling kun je op elke hoogte staan.', { h: pad('M60 190H300V60z', { k: GRIJS }), b: bl(190, 110, 10, VAK) }],
  ['Op een trap alleen op de treden, nooit ertussen.', { h: pad('M60 190H300V60H240V103H180V146H120V190z', { k: GRIJS }), b: bl(210, 92, 10, VAK) }],
  ['De kern trekt aan het elektron. Het zit vast in een energieput, op trede n = 1 of n = 2.', { p: ['put', 180, 190, { b: 170, h: 160 }], a: tr(97, 168, 166), c: tr(97, 100, 166), t1: T(290, 173, 'n = 1', { a: 'start', m: 16 }), t2: T(290, 105, 'n = 2', { a: 'start', m: 16 }), e: e(180, 158) }],
  ['Om het omhoog te krijgen moet je er energie in stoppen: precies het verschil tussen twee treden.', { p: ['put', 180, 190, { b: 170, h: 160 }], a: tr(97, 168, 166), c: tr(97, 100, 166), t1: T(290, 173, 'n = 1', { a: 'start', m: 16 }), t2: T(290, 105, 'n = 2', { a: 'start', m: 16 }), e: e(180, 90), q: P(214, 164, 0, -58) }], X);
const snaar = (n, x, b, y) => K(x, y, b, (u, t) => 26 * sin(n * PI * u) * cos(t * 2.4 * n ** .5));
film('en-snaar', 'Een gitaarsnaar trilt met één, twee of drie buiken. In een elektronput passen ook alleen zulke golven.', 210, {},
  ['Een gitaarsnaar zit aan twee kanten vast. Eén buik past.', { a: bl(60, 100, 5, INKT), b: bl(300, 100, 5, INKT), g: snaar(1, 60, 240, 100) }],
  ['Twee of drie buiken passen ook. Iets ertussenin kan niet.', { a: bl(60, 60, 5, INKT), b: bl(300, 60, 5, INKT), g: snaar(2, 60, 240, 60), a2: bl(60, 150, 5, INKT), b2: bl(300, 150, 5, INKT), g2: snaar(3, 60, 240, 150) }],
  ['Een elektron in een put is ook een golf die zit opgesloten. Elk patroon heeft zijn eigen energie.', { p: ['put', 180, 195, { b: 200, h: 180 }], g: snaar(1, 80, 200, 160), g2: snaar(2, 80, 200, 90), t1: T(312, 166, 'n = 1', { a: 'start', m: 15 }), t2: T(312, 96, 'n = 2', { a: 'start', m: 15 }) }], X);
film('en-slingers', 'Twee gekoppelde slingers kunnen op twee manieren bewegen: gelijk op of tegen elkaar in. Twee gekoppelde atomen krijgen twee niveaus.', 205, {},
  ['Twee putjes met een dunne wand ertussen. Het elektron tunnelt en zit een beetje in allebei.', { a: ['put', 110, 170, { b: 96, h: 120 }], b: ['put', 244, 170, { b: 96, h: 120 }], e1: ['bol', 110, 132, { r: 8, k: GEEL, tril: 2 }], e2: ['bol', 244, 132, { r: 8, k: GEEL, o: .5, tril: 2 }], q: P(150, 100, 56, 0) }],
  ['Vergelijk het met twee slingers aan een veertje. Ze kunnen gelijk op bewegen.', { z: ['slingers', 180, 30, { v: 2.2, gelijk: 1 }], t: T(180, 192, 'gelijk op', { m: 17 }) }],
  ['Of tegen elkaar in. Dat gaat iets sneller. Twee manieren, twee waarden.', { z2: ['slingers', 180, 30, { v: 2.8, gelijk: 0 }], t: T(180, 192, 'tegen elkaar in', { m: 17 }) }],
  ['Zo wordt één niveau er twee, net iets uit elkaar.', { a: tr(30, 100, 90), q: P(134, 100, 40, 0), b: tr(200, 80, 120), c: tr(200, 120, 120), t: T(180, 192, 'één niveau wordt twee', { m: 17 }) }], X);
film('en-binding', 'Twee waterstofatomen komen bij elkaar. Hun niveau splitst. Beide elektronen gaan in het laagste niveau zitten: een binding.', 210, {},
  ['Twee losse waterstofatomen. Elk heeft één elektron op n = 1.', { a: tr(30, 100, 80), b: tr(250, 100, 80), e1: e(70, 90), e2: e(290, 90) }],
  ['Dicht bij elkaar splitst het niveau: één iets lager, één iets hoger.', { a: tr(30, 100, 80, '#8d99ab'), b: tr(250, 100, 80, '#8d99ab'), c: tr(140, 60, 80), d: tr(140, 140, 80), e1: e(70, 90), e2: e(290, 90) }],
  ['In elk niveau passen er twee. Allebei gaan ze in het lage niveau zitten.', { a: tr(30, 100, 80, '#8d99ab'), b: tr(250, 100, 80, '#8d99ab'), c: tr(140, 60, 80), d: tr(140, 140, 80), e1: e(166, 130), e2: e(194, 130) }],
  ['Samen hebben ze minder energie dan los. Daarom blijven de atomen aan elkaar zitten.', { a: tr(30, 100, 80, '#8d99ab'), b: tr(250, 100, 80, '#8d99ab'), d: tr(140, 140, 80), e1: e(166, 130), e2: e(194, 130), p: P(236, 104, 0, 32), t: T(180, 190, 'atoombinding', { m: 18 }) }], X);
film('en-vol', 'In een band van N atomen passen 2N elektronen. Bij één elektron per atoom is hij half vol, bij twee per atoom vol.', 205, {},
  ['Een band van N atomen heeft N toestanden. In elke toestand passen twee elektronen: samen 2N.', { b: ['eenband', 80, 30, { b: 200, h: 120, vol: 0 }], t: T(180, 184, '2N plaatsen', { m: 18 }) }],
  ['Eén elektron per atoom: de band is half vol.', { b: ['eenband', 80, 30, { b: 200, h: 120, vol: .5 }], t: T(180, 184, 'half vol', { m: 18 }) }],
  ['Twee per atoom: de band is vol.', { b: ['eenband', 80, 30, { b: 200, h: 120, vol: 1 }], t: T(180, 184, 'vol', { m: 18 }) }], X);
const atomen = d => rij(5, i => ['a' + i, bl(100 + (i - 2) * d, 176, 11, VAK)]), tweeb = (h, gap) => ({ v: ['blok', 270, 130 - h / 2, { b: 110, h, k: BLAUW, rond: 0 }], c: ['blok', 270, 130 - h - gap - h / 2, { b: 110, h, k: WIT, rond: 0 }] });
film('en-breder', 'Komen de atomen dichter bij elkaar, dan worden de banden breder en wordt de gap ertussen kleiner.', 205, {},
  ['Atomen op afstand. De wand tussen de putjes is dik. De banden zijn smal.', { ...atomen(38), ...tweeb(18, 60), t: T(270, 86, 'gap', { m: 17 }) }],
  ['Dichter bij elkaar. Elektronen tunnelen makkelijker. De banden worden breder en de gap kleiner.', { ...atomen(29), ...tweeb(34, 28), t: T(270, 88, 'gap', { m: 17 }) }],
  ['Nog dichter: de banden raken elkaar. De gap is weg.', { ...atomen(23), ...tweeb(48, 0) }], X);
film('en-jupiter', 'Onder enorme druk komen atomen dichter bij elkaar. Diep in Jupiter gedraagt waterstof zich daardoor als een metaal.', 210, {},
  ['Op aarde is waterstof een gas. De atomen zijn ver uit elkaar. Het geleidt niet.', { ...rij(8, i => ['a' + i, bl(60 + ((i * .618) % 1) * 240, 36 + ((i * .755 + .2) % 1) * 130, 9, BLAUW, { tril: 3 })]) }],
  ['Druk er enorm hard op. De atomen komen dicht bij elkaar en de banden gaan overlappen.', { ...rij(8, i => ['a' + i, bl(150 + (i % 4) * 20, 90 + Math.floor(i / 4) * 20, 9, BLAUW)]), p: P(180, 20, 0, 46, { b: 7 }), q: P(180, 178, 0, -46, { b: 7 }), u: P(80, 100, 46, 0, { b: 7 }), v: P(280, 100, -46, 0, { b: 7 }) }],
  ['Dat gebeurt diep in Jupiter. Waterstof is daar een vloeibaar metaal en wekt een sterk magneetveld op.', { j: bl(180, 105, 72, '#f0c9a0'), k: bl(180, 105, 44, VAK), t: T(180, 110, 'metaal', { m: 16 }), a: pad('M180 30C90 -20 40 60 108 105M180 30C270 -20 320 60 252 105M180 180C90 230 40 150 108 105M180 180C270 230 320 150 252 105', { r: B, b: 2 }) }], X);
/* ---------- Geleider, halfgeleider, isolator ---------- */
film('en-stoelen', 'In een half gevulde zaal kan iedereen opschuiven, in een volle zaal niemand. Zo is het ook met elektronen in een band.', 205, {},
  ['Een half gevulde zaal. Er zijn lege stoelen, dus mensen kunnen opschuiven.', { z: ['zaal', 78, 50, { n: 7, m: 3, leeg: 1 }] }],
  ['Een volle zaal. Niemand kan opschuiven, hoe hard je ook duwt.', { z: ['zaal', 78, 50, { n: 7, m: 3, leeg: 0 }], p: P(14, 90, 34, 0, { b: 7 }) }],
  ['Natrium: de band is half vol. Vlak boven de elektronen zijn lege plaatsen. Een kleine spanning is genoeg.', { b: ['eenband', 80, 40, { b: 200, h: 120, vol: .5, loop: 1 }], p: P(120, 186, 120, 0) }], X);
film('en-trillen', 'In een warm metaal trillen de atomen heftiger. De elektronen botsen vaker en de weerstand stijgt.', 200, {},
  ['Een koud metaal. De atomen trillen weinig. De elektronen komen er goed langs.', { m: ['metaal', 60, 24, { tr: 1, n: 5, v: .22 }], t: T(180, 184, 'koud: kleine weerstand', { m: 17 }) }],
  ['Een warm metaal. De atomen trillen heftiger en de elektronen botsen vaker.', { m2: ['metaal', 60, 24, { tr: 5, n: 5, v: .09 }], t: T(180, 184, 'warm: grotere weerstand', { m: 17 }) }],
  ['Bij een halfgeleider gaat het andersom: warmte maakt veel elektronen vrij. De weerstand daalt.', { b: ['banden', 80, 158, { gap: 34, op: 3, gat: 1, loop: 1 }], t: T(180, 184, 'halfgeleider: weerstand daalt', { m: 17 }) }], X);
film('en-balkon', 'De zaal beneden is vol. Het lege balkon ligt veel te hoog: 5,3 elektronvolt. Warmte geeft maar 0,03.', 215, {},
  ['Diamant: de zaal beneden is helemaal vol. Niemand kan opschuiven.', { z: ['zaal', 78, 150, { n: 7, m: 2, leeg: 0 }] }],
  ['Er is een leeg balkon, maar dat ligt heel hoog. Dat is de geleidingsband.', { z: ['zaal', 78, 150, { n: 7, m: 2, leeg: 0 }], b: ['blok', 180, 30, { b: 250, h: 26, k: WIT, rond: 0, t: 'balkon' }], p: P(320, 128, 0, -88), t: T(300, 92, '5,3 eV', { a: 'end', m: 18 }) }],
  ['Warmte geeft gemiddeld maar 0,03 eV per elektron. De sprong moet in één keer. Dat lukt bijna nooit.', { z: ['zaal', 78, 150, { n: 7, m: 2, leeg: 0 }], b: ['blok', 180, 30, { b: 250, h: 26, k: WIT, rond: 0, t: 'balkon' }], q: P(150, 130, 0, -9), t: T(170, 118, '0,03 eV', { a: 'start', m: 18 }) }], X);
film('en-diamantlicht', 'Zichtbaar licht heeft te weinig energie voor de gap van diamant en gaat erdoorheen. Ultraviolet licht wordt opgenomen.', 200, { d: pad('M150 60H230L256 92L190 164L124 92z', { k: '#d9ecfb' }) },
  ['Zichtbaar licht: hoogstens 3,3 eV per foton. Te weinig voor de gap van 5,3 eV.', { a: Li(20, 100, 100, 30) }],
  ['Het licht wordt niet opgenomen en gaat er gewoon doorheen. Daarom is diamant doorzichtig.', { a: Li(20, 100, 100, 30), b: Li(258, 100, 90, 30) }],
  ['Ultraviolet met meer dan 5,3 eV wordt wel opgenomen. Daarvoor is diamant ondoorzichtig.', { u: Li(20, 100, 100, 12, '#6d28d9'), x: bl(150, 100, 8, GEEL), t: T(70, 70, 'uv', { m: 18 }) }], X);
film('en-driegaps', 'Dezelfde warmte. Bij silicium haalt af en toe een elektron de sprong van 1,1 elektronvolt. Bij diamant is de sprong van 5,3 te hoog.', 215, {},
  ['Silicium: de gap is 1,1 eV. Bijna geen elektron krijgt zo veel warmte, maar een enkele wel.', { a: ['banden', 20, 190, { b: 120, gap: 24, gh: 30, op: 1, gat: 1, loop: 1 }], ta: T(80, 208, 'silicium', { m: 16 }) }],
  ['Er zijn heel veel elektronen. Zo lukt het toch geregeld. Silicium geleidt een beetje.', { a: ['banden', 20, 190, { b: 120, gap: 24, gh: 30, op: 2, gat: 1, loop: 1 }], ta: T(80, 208, 'silicium', { m: 16 }) }],
  ['Diamant: de gap is 5,3 eV, bijna vijf keer zo hoog. Dat haalt geen elektron.', { a: ['banden', 20, 190, { b: 120, gap: 24, gh: 30, op: 2, gat: 1, loop: 1 }], ta: T(80, 208, 'silicium', { m: 16 }), b: ['banden', 210, 190, { b: 120, gap: 114, gh: 22, op: 0 }], tb: T(270, 208, 'diamant', { m: 16 }), t: T(270, 92, '5,3 eV', { m: 17 }) }], X);
const gat = (g, m = {}) => ({ v: ['blok', 180, 150, { b: 290, h: 44, k: BLAUW, rond: 0 }], ...rij(7, i => ['e' + i, i === g ? bl(60 + i * 40, 150, 10, WIT) : bl(60 + i * 40, 150, 10, GEEL)]), ...m });
film('en-gat', 'Een elektron springt omhoog en laat een gat achter. Buurelektronen schuiven erin. Het gat schuift de andere kant op.', 200, { c: ['blok', 180, 50, { b: 290, h: 36, k: WIT, rond: 0 }] },
  ['Een elektron springt naar de geleidingsband. In de valentieband blijft een lege plek: een gat.', gat(5, { u: bl(260, 50, 10, GEEL), p: P(280, 124, 0, -48) })],
  ['Een buurelektron schuift in het gat. Het gat zit nu een plaats verder.', gat(4, { u: bl(230, 50, 10, GEEL), p: P(220, 182, 40, 0, { k: B }) })],
  ['Zo schuift het gat tegen de elektronen in. Het gedraagt zich als een positieve lading.', gat(2, { u: bl(200, 50, 10, GEEL), p: P(230, 186, -80, 0), t: T(270, 192, 'gat', { m: 16 }) })], X);
film('en-magnesium', 'De volle band van magnesium overlapt met de volgende lege band. Samen vormen ze één brede band met lege plaatsen.', 210, {},
  ['Magnesium: 2N elektronen voor 2N plaatsen. De band is vol. Dan zou het niet geleiden.', { a: ['eenband', 90, 100, { b: 180, h: 80, k: 2, vol: 1 }], x: ['oordeel', 320, 140, { ja: 0 }] }],
  ['Maar de volgende band begint al onder de bovenkant van de volle band. Ze overlappen.', { a: ['eenband', 40, 100, { b: 130, h: 80, k: 2, vol: 1 }], c: ['blok', 255, 90, { b: 130, h: 100, k: WIT, rond: 0 }], l: L(30, 100, 300, 0, { streep: 1 }), m: L(30, 140, 300, 0, { streep: 1 }), t: T(180, 200, 'overlap', { m: 17 }) }],
  ['Samen is het één brede band met lege plaatsen. De elektronen kunnen opschuiven: een metaal.', { b: ['eenband', 80, 30, { b: 200, h: 150, k: 5, vol: .6, loop: 1 }], x: ['oordeel', 320, 100, { ja: 1 }] }], X);
film('en-tweemanieren', 'Er zijn twee manieren om te geleiden: een half volle band, of een volle band die overlapt met een lege.', 205, {},
  ['Manier 1: de bovenste band is half vol. Natrium en koper.', { a: ['eenband', 30, 30, { b: 130, h: 120, vol: .5, loop: 1 }], ta: T(95, 180, 'half vol', { m: 17 }) }],
  ['Manier 2: een volle band overlapt met een lege. Magnesium en calcium.', { a: ['eenband', 30, 30, { b: 130, h: 120, vol: .5, loop: 1 }], ta: T(95, 180, 'half vol', { m: 17 }), v: ['blok', 235, 115, { b: 60, h: 70, k: BLAUW, rond: 0 }], c: ['blok', 295, 70, { b: 60, h: 80, k: WIT, rond: 0 }], tb: T(265, 180, 'overlap', { m: 17 }) }],
  ['Is de overlap heel klein, zoals bij grafiet, dan geleidt de stof veel slechter dan een metaal.', { v: ['blok', 150, 120, { b: 60, h: 70, k: BLAUW, rond: 0 }], c: ['blok', 210, 58, { b: 60, h: 66, k: WIT, rond: 0 }], tb: T(180, 180, 'grafiet: kleine overlap', { m: 17 }) }], X);
/* ---------- NTC en LDR ---------- */
const kring = (op, v, k, t, w, b = {}) => ({ b: ['banden', 20, 172, { b: 150, gap: 40, gh: 36, op, gat: 1, loop: 1 }], m: ['meter', 280, 78, { v, t: 'A' }], t: T(280, 150, t, { m: 17 }), r: T(280, 176, w, { m: 17 }), ...b });
film('en-koud', 'Koud: bijna geen elektron komt over de gap. Er loopt weinig stroom, dus de weerstand is groot.', 195, {},
  ['Het is koud. Bijna geen elektron haalt de sprong over de gap.', kring(0, .06, 1, 'koud', '')],
  ['Er zijn weinig elektronen die kunnen bewegen. Er loopt een kleine stroom.', kring(1, .14, 1, 'kleine stroom', '')],
  ['Kleine stroom bij dezelfde spanning: een grote weerstand. R = U/I.', kring(1, .14, 1, 'kleine stroom', 'grote R')], X);
film('en-ntc', 'Wordt een NTC warmer, dan komen er veel meer elektronen over de gap. De weerstand daalt van 12 naar 1,6 kilo-ohm.', 210, {},
  ['Bij 20 °C is de weerstand ongeveer 12 kΩ.', { b: ['banden', 90, 160, { b: 130, gap: 36, gh: 34, op: 1, gat: 1, loop: 1 }], th: ['thermo', 40, 170, { v: .2 }], s: ['staaf', 300, 160, { h: 120, b: 44, t: '12 kΩ', k: VAK }], t: T(180, 196, '20 °C', { m: 18 }) }],
  ['Bij 80 °C nog maar 1,6 kΩ. Er zijn veel meer elektronen boven de gap.', { b: ['banden', 90, 160, { b: 130, gap: 36, gh: 34, op: 3, gat: 1, loop: 1 }], th: ['thermo', 40, 170, { v: .8 }], s: ['staaf', 300, 160, { h: 16, b: 44, t: '1,6 kΩ', k: VAK }], t: T(180, 196, '80 °C', { m: 18 }) }],
  ['Temperatuur omhoog, weerstand omlaag. Dat is de N van negatief.', { a: P(120, 160, 0, -110, { b: 7 }), b: P(240, 50, 0, 110, { b: 7 }), ta: T(120, 190, 'temperatuur', { m: 17 }), tb: T(240, 190, 'weerstand', { m: 17 }) }], X);
const deler = (n, t) => ({ l: pad('M110 30V180', { b: 3 }), a: ['blok', 110, 30 + n * 65, { b: 44, h: n * 130 - 6, k: VAK, t: 'NTC', m: 15 }], b: ['blok', 110, 30 + n * 130 + (1 - n) * 65 + 10, { b: 44, h: (1 - n) * 130 - 2, k: BLAUW, t: 'vast', m: 15 }], ua: T(150, 36 + n * 65, `${String(Math.round(n * 50) / 10).replace('.', ',')} V`, { a: 'start', m: 18 }), ub: T(150, 46 + n * 130 + (1 - n) * 65, `${String(Math.round((1 - n) * 50) / 10).replace('.', ',')} V`, { a: 'start', m: 18 }), t: T(270, 40, t, { m: 18 }) });
film('en-deler', 'Een NTC en een vaste weerstand verdelen 5 volt. Wordt het warmer, dan krijgt de vaste weerstand een groter deel.', 205, {},
  ['Een NTC in serie met een vaste weerstand. Samen verdelen ze 5 V.', deler(.7, 'koud')],
  ['Wordt het warmer, dan daalt de weerstand van de NTC. Hij krijgt een kleiner deel.', deler(.3, 'warm')],
  ['De spanning over de vaste weerstand stijgt dus met de temperatuur. Die kun je meten.', { ...deler(.3, 'warm'), m: ['meter', 290, 140, { v: .7, t: 'V' }] }], X);
film('en-donker', 'In het donker valt er geen licht op de LDR. Er komen geen elektronen boven, dus de weerstand is groot.', 200, {},
  ['Bij een NTC komt de energie van warmte, bij een LDR van licht.', { b: ['banden', 100, 172, { gap: 50, op: 2, gat: 1, loop: 1 }], a: Li(10, 60, 80, 22) }],
  ['In het donker vallen er geen fotonen op. Niets helpt de elektronen over de gap.', { n: ['blok', 180, 100, { b: 352, h: 194, k: '#aeb8c8', rond: 4 }], b: ['banden', 100, 172, { gap: 50, op: 0 }] }],
  ['De geleidingsband blijft bijna leeg. Dus is de weerstand groot.', { n: ['blok', 180, 100, { b: 352, h: 194, k: '#aeb8c8', rond: 4 }], b: ['banden', 40, 172, { gap: 50, op: 0 }], t: T(280, 105, 'grote R', { m: 19 }) }], X);
film('en-cds', 'De gap van cadmiumsulfide is 2,4 elektronvolt, ruim twee keer zo groot als bij silicium. Warmte helpt daar niet overheen.', 215, {},
  ['Silicium heeft een gap van 1,1 eV. Warmte helpt soms een elektron omhoog.', { a: ['banden', 30, 190, { b: 120, gap: 38, gh: 30, op: 1, gat: 1, loop: 1 }], ta: T(90, 208, 'silicium', { m: 16 }) }],
  ['Cadmiumsulfide heeft een gap van 2,4 eV. Bij kamertemperatuur lukt dat bijna nooit.', { a: ['banden', 30, 190, { b: 120, gap: 38, gh: 30, op: 1, gat: 1, loop: 1 }], ta: T(90, 208, 'silicium', { m: 16 }), b: ['banden', 210, 190, { b: 120, gap: 83, gh: 30, op: 0 }], tb: T(270, 208, 'cadmiumsulfide', { m: 16 }) }],
  ['Zo reageert de sensor op licht en niet op de temperatuur van de kamer.', { b: ['banden', 210, 190, { b: 120, gap: 83, gh: 30, op: 3, gat: 1, loop: 1 }], tb: T(270, 208, 'cadmiumsulfide', { m: 16 }), l: Li(60, 60, 130, 16) }], X);
film('en-evenwicht', 'Meer licht brengt meer elektronen omhoog. Ze vallen ook weer terug. De weerstand wordt kleiner.', 205, {},
  ['Elk foton kan één elektron over de gap helpen.', { b: ['banden', 120, 172, { b: 150, gap: 50, op: 1, gat: 1, loop: 1 }], a: Li(14, 70, 90, 20), t: T(320, 104, 'R groot', { m: 16 }) }],
  ['Meer licht: meer fotonen, dus meer elektronen boven. De stroom wordt groter en de weerstand kleiner.', { b: ['banden', 120, 172, { b: 150, gap: 50, op: 3, gat: 1, loop: 1 }], a: Li(14, 50, 90, 20), a2: Li(14, 80, 90, 20), a3: Li(14, 110, 90, 20), t: T(320, 104, 'R klein', { m: 16 }) }],
  ['Elektronen vallen ook terug. Bij constant licht gaan er evenveel omhoog als omlaag.', { b: ['banden', 120, 172, { b: 150, gap: 50, op: 3, gat: 1, loop: 1 }], u: P(172, 124, 0, -44, { k: O }), d: P(222, 78, 0, 44, { k: B }) }], X);
film('en-kleurkeuze', 'Groen licht heeft genoeg energie voor de LDR, infrarood niet, hoe sterk de lamp ook is.', 205, {},
  ['Groen of blauw licht: één foton heeft genoeg energie. Er gaat een elektron omhoog.', { b: ['banden', 150, 172, { b: 150, gap: 60, op: 1, gat: 1, loop: 1 }], a: Li(20, 70, 110, 20, '#17703f'), t: T(74, 48, 'groen', { m: 16 }) }],
  ['Infrarood: elk foton heeft te weinig. Er gebeurt niets.', { b: ['banden', 150, 172, { b: 150, gap: 60, op: 0 }], a: Li(20, 70, 110, 44, '#8a2b1c'), t: T(74, 48, 'infrarood', { m: 16 }) }],
  ['Meer van zulke fotonen helpt ook niet.', { b: ['banden', 150, 172, { b: 150, gap: 60, op: 0 }], a: Li(20, 70, 110, 44, '#8a2b1c'), a2: Li(20, 100, 110, 44, '#8a2b1c'), a3: Li(20, 130, 110, 44, '#8a2b1c'), t: T(74, 48, 'infrarood', { m: 16 }) }], X);
/* ---------- Zonnecel en led ---------- */
film('en-drempel', 'Een foton met te weinig energie krijgt het elektron niet over de gap. Het gaat door het materiaal heen.', 205, {},
  ['De gap is een drempel. Halverwege kan een elektron niet blijven hangen: daar zijn geen toestanden.', { b: ['banden', 90, 172, { b: 180, gap: 56, op: 0 }], x: ['oordeel', 180, 98, { ja: 0 }] }],
  ['Een foton van 1500 nm heeft 0,83 eV. De gap van silicium is 1,1 eV. Te weinig.', { b: ['banden', 90, 172, { b: 180, gap: 56, op: 0 }], a: Li(10, 98, 74, 36, '#8a2b1c'), t: T(50, 74, '0,83 eV', { m: 16 }), p: P(180, 122, 0, -40), u: T(190, 104, 'te kort', { a: 'start', m: 16 }) }],
  ['Het foton gaat erdoorheen alsof het glas is.', { b: ['banden', 90, 172, { b: 180, gap: 56, op: 0 }], a: Li(10, 98, 340, 36, '#8a2b1c') }], X);
film('en-1240', 'Deel 1240 door de golflengte in nanometer. Je krijgt de energie in elektronvolt. Lange golven hebben weinig energie.', 205, {},
  ['Een korte golf hoort bij veel energie, een lange golf bij weinig.', { a: Li(40, 50, 130, 14, '#6d28d9'), b: Li(40, 130, 130, 44, '#8a2b1c'), sa: ['staaf', 250, 90, { h: 70, b: 50, k: VAK }], sb: ['staaf', 250, 170, { h: 22, b: 50, k: VAK }] }],
  ['Oranjerood licht van 620 nm: 1240 : 620 = 2,0 eV.', { a: Li(70, 60, 220, 28, O), t: T(180, 130, '1240 : 620 = 2,0 eV', { m: 22 }) }],
  ['Een vijfde van de energie van zonlicht is infrarood dat silicium niet kan gebruiken (grijs).', { ...rij(5, i => ['z' + i, ['blok', 84 + i * 48, 90, { b: 44, h: 60, k: i === 4 ? GRIJS : GEEL }]]), t: T(180, 160, 'te weinig energie per foton', { m: 17 }) }], X);
film('en-zakken', 'Een blauw foton van 2,8 elektronvolt. Het elektron zakt naar de onderkant van de band. 1,7 wordt warmte, 1,1 blijft bruikbaar.', 215, { v: ['blok', 130, 185, { b: 160, h: 40, k: BLAUW, rond: 0 }], c: ['blok', 130, 75, { b: 160, h: 110, k: WIT, rond: 0 }] },
  ['Een blauw foton van 2,8 eV valt op silicium. De gap is 1,1 eV.', { a: Li(230, 60, 100, 14, B), t: T(284, 40, '2,8 eV', { m: 17 }), e: e(130, 178) }],
  ['Het elektron komt hoog in de geleidingsband.', { e: e(130, 40), p: P(156, 164, 0, -114), t: T(284, 40, '2,8 eV', { m: 17 }) }],
  ['Het botst tegen atomen en zakt naar de onderkant van de band. Dat deel wordt warmte.', { e: e(130, 120), q: P(156, 48, 0, 62, { k: O }), t: T(284, 80, '1,7 eV warmte', { m: 17 }) }],
  ['Bruikbaar blijft 1,1 eV: de gap. Meer levert een foton nooit op.', { e: e(130, 120), q: P(156, 48, 0, 62, { k: O }), t: T(284, 80, '1,7 eV warmte', { m: 17 }), g: L(226, 130, 0, 35, { d: 5 }), u: T(284, 154, '1,1 eV over', { m: 17 }) }], X);
const lagen = { n: ['blok', 180, 70, { b: 240, h: 60, k: BLAUW, rond: 0 }], p: ['blok', 180, 130, { b: 240, h: 60, k: VAK, rond: 0 }] };
film('en-tweelagen', 'Een zonnecel heeft twee lagen. Op de grens trekt een veld het elektron en het gat uit elkaar. Het elektron gaat door de lamp.', 215, {},
  ['Een los elektron kan gewoon terugvallen in het gat. Dan is de energie weg.', { b: ['banden', 90, 172, { b: 180, gap: 56, op: 1, gat: 1 }], p: P(140, 82, 0, 36) }],
  ['Daarom heeft een zonnecel twee lagen silicium. Op de grens ontstaat een elektrisch veld.', { ...lagen, g: L(60, 100, 240, 0, { d: 5 }), t: T(180, 190, 'veld op de grens', { m: 17 }) }],
  ['Het veld trekt het elektron de ene kant op en het gat de andere kant.', { ...lagen, g: L(60, 100, 240, 0, { d: 5 }), e: e(150, 62), h: bl(210, 140, 8, WIT), a: P(150, 92, 0, -18), c: P(210, 108, 0, 18) }],
  ['Het elektron kan alleen nog door de draad terug. Onderweg laat het een lamp branden.', { ...lagen, g: L(60, 100, 240, 0, { d: 5 }), d: pad('M180 40V16H334V184H180V160', { b: 3 }), l: ['lamp', 334, 100, { aan: 1, g: .8 }], q: P(220, 16, 60, 0) }], X);
const zeef = (y, k, t) => ['blok', 150, y, { b: 200, h: 34, k, rond: 0, t, m: 15 }];
film('en-zeven', 'Drie lagen boven elkaar, als zeven. De bovenste vangt fotonen met veel energie, de onderste die met weinig.', 215, { a: zeef(70, '#cfe0fb', 'grote gap'), b: zeef(120, '#d6efd8', 'middelste gap'), c: zeef(170, '#f9d5cd', 'kleine gap') },
  ['Leg lagen op elkaar als zeven. Bovenop de laag met de grootste gap.', { t: T(300, 74, '2,7 eV', { m: 16 }) }],
  ['Een foton van 3,0 eV wordt in de bovenste laag opgevangen. Er gaat maar 0,3 eV verloren.', { p: P(100, 8, 0, 46, { k: B, b: 6 }), t: T(300, 74, '0,3 eV weg', { m: 16 }) }],
  ['Een foton met minder energie valt door naar de volgende laag.', { p: P(100, 8, 0, 46, { k: B, b: 6 }), q: P(150, 8, 0, 96, { k: '#17703f', b: 6 }), r: P(200, 8, 0, 146, { k: O, b: 6 }) }],
  ['Elke laag vangt de fotonen die er net bij passen. Zo wordt er veel minder warmte.', { p: P(100, 8, 0, 46, { k: B, b: 6 }), q: P(150, 8, 0, 96, { k: '#17703f', b: 6 }), r: P(200, 8, 0, 146, { k: O, b: 6 }), t: T(304, 124, 'minder warmte', { m: 14 }) }], X);
film('en-tandem', 'Satellieten gebruiken gestapelde zonnecellen. Door alle lagen loopt dezelfde stroom. De zwakste laag bepaalt hoeveel.', 210, {},
  ['Satellieten hebben cellen met drie of meer lagen. Elk grammetje telt daar.', { n: ['blok', 180, 105, { b: 350, h: 200, k: '#1f2a44', rond: 4 }], a: ['blok', 90, 105, { b: 110, h: 46, k: BLAUW, rond: 0 }], c: ['blok', 270, 105, { b: 110, h: 46, k: BLAUW, rond: 0 }], m: ['blok', 180, 105, { b: 44, h: 60, k: GRIJS }], z: ['zon', 330, 30, { r: 12 }] }],
  ['Voor daken komt er een dunne laag perovskiet op gewoon silicium.', { a: ['blok', 180, 80, { b: 220, h: 18, k: VAK, rond: 0 }], b: ['blok', 180, 120, { b: 220, h: 60, k: BLAUW, rond: 0, t: 'silicium' }], t: T(180, 60, 'perovskiet', { m: 17 }) }],
  ['Door alle lagen loopt dezelfde stroom, als batterijen in serie. De zwakste laag beperkt de rest.', { b1: ['blok', 180, 50, { b: 120, h: 34, k: VAK, rond: 0 }], b2: ['blok', 180, 105, { b: 50, h: 34, k: GEEL, rond: 0 }], b3: ['blok', 180, 160, { b: 120, h: 34, k: BLAUW, rond: 0 }], p: P(180, 8, 0, 190, { b: 5 }), t: T(290, 110, 'zwakste laag', { m: 16 }) }], X);
film('en-grens', 'Een stof met een gap van 4,0 elektronvolt houdt alles tegen met een golflengte korter dan 310 nanometer.', 205, { b: ['blok', 180, 80, { b: 26, h: 130, k: GEEL, rond: 0 }] },
  ['Een gap van 4,0 eV. De grens ligt bij 1240 : 4,0 = 310 nm.', { t: T(180, 176, 'grens: 310 nm', { m: 18 }) }],
  ['Korter dan 310 nm: meer energie dan de gap. De stof houdt het tegen.', { a: Li(24, 60, 136, 13, '#6d28d9'), t: T(90, 176, 'uv: tegengehouden', { m: 16 }) }],
  ['Langer dan 310 nm: te weinig energie. Het gaat erdoorheen.', { a: Li(24, 60, 136, 13, '#6d28d9'), c: Li(24, 110, 310, 30, '#17703f'), t: T(240, 176, 'zichtbaar licht: erdoor', { m: 16 }) }], X);
film('en-korrels', 'Grote korrels verstrooien zichtbaar licht: de crème is wit. Heel kleine korrels niet. Uv houden ze allebei tegen.', 205, { h: ['blok', 180, 176, { b: 340, h: 30, k: '#f5d3bd', rond: 0 }] },
  ['Grote korrels verstrooien zichtbaar licht alle kanten op. Je ziet een witte laag.', { ...rij(6, i => ['k' + i, bl(50 + i * 52, 146, 14, WIT)]), a: P(180, 20, 0, 100, { k: '#b87700' }), b: P(170, 124, -70, -70, { k: '#b87700' }), c: P(190, 124, 70, -70, { k: '#b87700' }) }],
  ['Heel kleine korrels verstrooien het bijna niet. De crème is doorzichtig.', { ...rij(16, i => ['q' + i, bl(24 + i * 21, 154, 3, WIT)]), a: P(180, 20, 0, 136, { k: '#b87700' }) }],
  ['Het uv wordt nog steeds opgenomen. Dat hangt van de gap af, niet van de korrel.', { ...rij(16, i => ['q' + i, bl(24 + i * 21, 154, 3, WIT)]), a: P(180, 20, 0, 136, { k: '#b87700' }), u: P(90, 20, 0, 122, { k: '#6d28d9' }), t: T(66, 90, 'uv', { m: 18 }), x: ['oordeel', 120, 130, { ja: 0 }] }], X);
const vb = { v: ['blok', 180, 170, { b: 180, h: 40, k: BLAUW, rond: 0 }], c: ['blok', 180, 50, { b: 180, h: 40, k: WIT, rond: 0 }] };
film('en-andersom', 'In een zonnecel gaat een elektron door licht omhoog. In een led valt het omlaag en komt er licht uit.', 205, vb,
  ['Een zonnecel: licht erin, het elektron gaat omhoog.', { a: Li(10, 110, 74, 22), e: e(180, 60), p: P(180, 146, 0, -68), t: T(320, 114, 'zonnecel', { m: 16 }) }],
  ['Een led doet het andersom: het elektron valt over de gap omlaag.', { e: e(180, 160), p: P(180, 76, 0, 68), t: T(320, 60, 'led', { m: 16 }) }],
  ['De energie van de gap gaat mee met één foton. Een gap van 1,9 eV geeft rood licht.', { e: e(180, 160), a: Li(200, 110, 140, 34, '#b3261e'), t: T(320, 60, 'rood', { m: 16 }) }],
  ['Een grotere gap geeft fotonen met meer energie: de kleur schuift naar blauw.', { e: e(180, 160), c: ['blok', 180, 30, { b: 180, h: 30, k: WIT, rond: 0 }], a2: Li(200, 100, 140, 18, B), t: T(320, 60, 'blauw', { m: 16 }) }], X);
film('en-witteled', 'In een witte led zit een blauwe led met een laagje poeder. Blauw en geel samen zie je als wit.', 205, { l: ['blok', 90, 130, { b: 60, h: 40, k: B }] },
  ['Rode leds bestonden al lang. Een goede blauwe led kwam pas rond 1993.', { a: P(90, 100, 0, -70, { k: B, b: 6 }), t: T(250, 100, 'blauwe led', { m: 18 }) }],
  ['Leg er een laagje poeder overheen. Dat neemt een deel van het blauw op en zendt geel uit.', { p: ['blok', 90, 98, { b: 80, h: 16, k: GEEL }], a: P(76, 82, 0, -56, { k: B, b: 6 }), b: P(106, 82, 0, -56, { k: '#b87700', b: 6 }), t: T(250, 100, 'blauw + geel', { m: 18 }) }],
  ['Blauw en geel samen zie je als wit. Zo werkt de witte ledlamp.', { p: ['blok', 90, 98, { b: 80, h: 16, k: GEEL }], b1: bl(230, 90, 40, '#7fb0ee', { o: .8 }), b2: bl(286, 90, 40, '#ffe27a', { o: .8 }), w: bl(258, 90, 16, WIT), t: T(258, 164, 'samen wit', { m: 18 }) }], X);
/* ---------- Fotonen en de constante van Planck ---------- */
film('en-laser', 'Een groene laser van 5 milliwatt zendt 13 miljoen miljard fotonen per seconde uit.', 195, { l: ['blok', 60, 90, { b: 90, h: 34, k: GRIJS, t: 'laser' }] },
  ['Een groene laser van 532 nm. Eén foton heeft 3,73 × 10⁻¹⁹ J. Dat is heel weinig.', { a: Li(120, 90, 40, 18, '#17703f'), t: T(250, 96, 'één foton', { m: 18 }) }],
  ['De laser geeft 5,0 mW: elke seconde 0,0050 J.', { a: Li(120, 90, 220, 18, '#17703f'), t: T(230, 140, '0,0050 J per seconde', { m: 18 }) }],
  ['Deel de twee: 1,3 × 10¹⁶ fotonen per seconde. Dat is dertien miljoen miljard.', { a: Li(120, 74, 220, 18, '#17703f'), b: Li(120, 90, 220, 18, '#17703f'), c: Li(120, 106, 220, 18, '#17703f'), t: T(230, 150, '1,3 × 10¹⁶ per seconde', { m: 18 }) }], X);
const beeld = n => rij(48, i => { const x = Math.sin(i * 12.9 + 4) * 43758.5; const r = x - Math.floor(x), g = n === 2 ? .78 : r < .45 ? .2 : r < .8 ? .55 : .95, q = Math.round(60 + 180 * g).toString(16).padStart(2, '0'); return ['p' + i, ['blok', 100 + (i % 8) * 22, 30 + Math.floor(i / 8) * 22, { b: 22, h: 22, k: `#${q}${q}${q}`, rond: 0 }]]; });
film('en-ruis', 'Bij heel weinig licht vangt elke pixel maar een paar fotonen. De foto is korrelig. Bij veel licht is het beeld glad.', 205, {},
  ['Bij heel zwak licht geeft een gevoelige meter losse tikken: één per foton.', { ...rij(5, i => ['t' + i, L(60 + [0, 38, 120, 150, 236][i], 120, 0, -60, { d: 4, k: O })]), l: L(40, 120, 280, 0, { d: 3 }), t: T(180, 160, 'tik … tik tik … tik', { m: 18 }) }],
  ['Een foto met weinig licht is korrelig. Toevallig vangt de ene pixel meer dan de andere.', { ...beeld(1), t: T(188, 188, 'weinig licht: ruis', { m: 17 }) }],
  ['Bij veel licht vallen die verschillen weg. Je merkt niets van losse fotonen.', { ...beeld(2), t: T(188, 188, 'veel licht: glad', { m: 17 }) }], X);
const leds = (u, r, b) => ({ s: ['staaf', 60, 170, { h: u * 45, b: 40, t: `${String(u).replace('.', ',')} V`, k: GEEL }], lr: L(30, 170 - 85.5, 280, 0, { streep: 1, k: '#b3261e' }), lb: L(30, 170 - 126, 280, 0, { streep: 1, k: B }), rd: bl(220, 170 - 85.5, 16, r ? '#ff6b57' : GRIJS), bd: bl(280, 170 - 126, 16, b ? '#5aa0ff' : GRIJS), tr: T(220, 126, 'rood', { m: 16 }), tb: T(280, 20, 'blauw', { m: 16 }) });
film('en-knie', 'Een rode led gaat aan bij ongeveer 1,9 volt, een blauwe pas bij 2,8 volt.', 200, {},
  ['Bij 1,5 V krijgt elk elektron 1,5 eV. Dat is te weinig voor rood en voor blauw.', leds(1.5, 0, 0)],
  ['Bij 2,0 V krijgt het 2,0 eV. Genoeg voor een rood foton van 1,9 eV. Blauw blijft uit.', leds(2, 1, 0)],
  ['Pas vanaf 2,8 V is er genoeg energie voor een blauw foton.', leds(2.9, 1, 1)], X);
const kn = K(50, 170, 280, u => 130 * Math.exp((u - .92) * 9) / (1 + .35 * Math.exp((u - .92) * 9)) + (u > .7 ? (u - .7) * 60 : 0), { k: O, n: 120 });
film('en-zachteknie', 'De grafiek van een echte led buigt geleidelijk omhoog. Spreek af waar je de kniespanning afleest.', 210, { ...assen(50, 170, 290, 150, 'spanning', 'stroom') },
  ['Een echte led gaat niet plotseling aan. De stroom stijgt geleidelijk.', { g: kn }],
  ['Spreek een grens af, bijvoorbeeld 1 mA. Lees daar de spanning af.', { g: kn, l: L(50, 130, 230, 0, { streep: 1 }), t: T(100, 122, '1 mA', { m: 16 }), p: P(257, 130, 0, 36) }],
  ['Of trek het rechte stuk door tot de as. Doe het voor alle leds op dezelfde manier.', { g: kn, r: L(330, 34, -76, 136, { streep: 1, k: B }), p: bl(254, 170, 6, B) }], X);
const pl = { ...assen(50, 175, 290, 155, 'frequentie', 'kniespanning') }, punt = [[.46, 4], [.52, -5], [.6, 6], [.7, -4], [.78, 4], [.9, -3]], pk = rij(6, i => ['m' + i, bl(50 + 280 * punt[i][0], 175 - 140 * punt[i][0] + punt[i][1], 5, VAK)]);
film('en-lijn', 'De kniespanning tegen de frequentie geeft een rechte lijn door de oorsprong. De helling is h gedeeld door e.', 210, pl,
  ['Zet de kniespanning uit tegen de frequentie. De formule Uk = (h/e)·f is een rechte lijn door de oorsprong.', { ...pk }],
  ['Trek de lijn. Lees een punt af op de lijn, niet bij een los meetpunt.', { ...pk, l: L(50, 175, 280, -140, { k: B, d: 3 }), q: bl(274, 63, 7, GEEL) }],
  ['De helling is de kniespanning gedeeld door de frequentie. Dat is h/e. Keer e geeft h.', { ...pk, l: L(50, 175, 280, -140, { k: B, d: 3 }), q: bl(274, 63, 7, GEEL), h: L(274, 63, 0, 112, { streep: 1 }), v: L(50, 63, 224, 0, { streep: 1 }), t: T(130, 50, 'helling = h/e', { m: 17 }) }], X);
film('en-middelen', 'Eén meetpunt kan er flink naast zitten. Een lijn door zes punten middelt de fouten uit.', 210, pl,
  ['Eén led. De fout van die ene meting zit volledig in je antwoord.', { m: bl(218, 78, 6, VAK), l: L(50, 175, 280, -161.7, { k: O, d: 3 }) }],
  ['Zes leds. De ene meting zit te hoog, de andere te laag.', { ...pk }],
  ['De lijn middelt de fouten uit. En je ziet dat de punten echt op een rechte lijn liggen.', { ...pk, l: L(50, 175, 280, -140, { k: B, d: 3 }) }], X);
/* ---------- Doteren en de pn-overgang ---------- */
const kruis = (k, t, m = {}) => ({ h: L(100, 105, 160, 0, { d: 4 }), v: L(180, 40, 0, 130, { d: 4 }), z1: bl(100, 105, 14, BLAUW), z2: bl(260, 105, 14, BLAUW), z3: bl(180, 40, 14, BLAUW), z4: bl(180, 172, 14, BLAUW), c: bl(180, 105, 20, k), n: T(180, 111, t, { m: 17 }), e1: e(140, 105), e2: e(220, 105), e3: e(180, 73), ...m });
film('dt-vijfde', 'Fosfor heeft vijf elektronen voor vier bindingen: één komt los. Boor heeft er drie: in één binding blijft een plek leeg.', 215, {},
  ['Silicium heeft vier elektronen, een voor elke binding. Alles past.', kruis(WIT, 'Si', { e4: e(180, 138) })],
  ['Fosfor heeft er vijf. Vier passen er in de bindingen. Het vijfde blijft over.', kruis('#bcd0ff', 'P', { e4: e(180, 138), x: e(214, 72) })],
  ['Het vijfde elektron gaat ervandoor. Fosfor blijft achter met lading +.', kruis('#bcd0ff', 'P+', { e4: e(180, 138), x: e(310, 40), q: P(230, 66, 62, -20) })],
  ['Boor heeft er maar drie. Eén plek blijft leeg: een gat.', kruis('#ffc9c2', 'B', { x: bl(180, 138, 8, WIT) })]);
const berg = h => pad(`M20 ${190 - h}H130C165 ${190 - h} 175 190 210 190H345`, { k: INKT, b: 5 });
film('pn-heuvel', 'De grenslaag is een heuvel voor elektronen. In doorlaat wordt de heuvel laag, in sper wordt hij hoger.', 220, {},
  ['Voor een elektron uit de n-kant is de grenslaag een heuvel. Zonder spanning is die te hoog.', { b: berg(80), e1: e(250, 178), e2: e(280, 178), e3: e(310, 178), t: T(75, 98, 'p-kant', { m: 17 }), u: T(290, 212, 'n-kant', { m: 17 }) }],
  ['Doorlaat: de bron maakt de heuvel laag. Elektronen komen er steeds overheen.', { b: berg(14), e1: e(60, 164), e2: e(140, 165), e3: e(290, 178), q: P(260, 140, -90, 0), t: T(75, 98, 'p aan de plus', { m: 17 }) }],
  ['Sper: de bron maakt de heuvel nog hoger. Er komt geen elektron overheen.', { b: berg(150), e1: e(290, 178), e2: e(312, 178), e3: e(334, 178), t: T(240, 60, 'p aan de min', { m: 17 }) }]);
film('pn-kruiend', 'Bij de grens verdwijnen elektronen en gaten samen. De vaste ladingen blijven over en duwen nieuwe elektronen terug.', 215, { g: L(180, 20, 0, 150, { d: 3 }) },
  ['Links gaten, rechts elektronen. Bij elk deeltje hoort een vaste lading. Alles is neutraal.', { m1: T(140, 80, '−', { m: 26 }), m2: T(140, 140, '−', { m: 26 }), p1: T(220, 80, '+', { m: 26 }), p2: T(220, 140, '+', { m: 26 }), h1: bl(110, 72, 8, WIT), h2: bl(110, 132, 8, WIT), e1: e(250, 72), e2: e(250, 132) }],
  ['Een elektron steekt over en vult een gat. Samen verdwijnen ze als vrije deeltjes.', { m1: T(140, 80, '−', { m: 26 }), m2: T(140, 140, '−', { m: 26 }), p1: T(220, 80, '+', { m: 26 }), p2: T(220, 140, '+', { m: 26 }), h1: bl(172, 72, 8, WIT), h2: bl(172, 132, 8, WIT), e1: e(188, 72), e2: e(188, 132) }],
  ['De vaste ladingen blijven over: − links en + rechts. Dat geeft een elektrisch veld.', { m1: T(140, 80, '−', { m: 34 }), m2: T(140, 140, '−', { m: 34 }), p1: T(220, 80, '+', { m: 34 }), p2: T(220, 140, '+', { m: 34 }), q: P(212, 104, -64, 0), t: T(180, 196, 'elektrisch veld', { m: 17 }) }],
  ['Een nieuw elektron wordt teruggeduwd. Het oversteken stopt.', { m1: T(140, 80, '−', { m: 34 }), m2: T(140, 140, '−', { m: 34 }), p1: T(220, 80, '+', { m: 34 }), p2: T(220, 140, '+', { m: 34 }), e3: e(262, 105), q2: P(276, 105, 50, 0), t: T(290, 196, 'terug naar n', { m: 17 }) }]);
film('pn-scheiden', 'Licht maakt een elektron en een gat. Op vlak terrein vallen ze weer samen. Op de helling van de grenslaag gaan ze uit elkaar.', 215, {},
  ['Buiten de grenslaag is het vlak. Een elektron en een gat blijven bij elkaar en vallen weer samen.', { b: L(60, 160, 240, 0, { d: 5 }), a: e(172, 148), g: bl(188, 148, 8, WIT) }],
  ['In de grenslaag is een helling, door het elektrisch veld. Hier maakt het foton een elektron en een gat.', { b: pad('M20 70H110L250 170H340', { b: 5 }), a: e(180, 104), g: bl(180, 128, 8, WIT), l: Li(60, 40, 90, 24) }],
  ['Het elektron rolt naar de n-kant. Het gat gaat de andere kant op, naar de p-kant.', { b: pad('M20 70H110L250 170H340', { b: 5 }), a: e(300, 158), g: bl(60, 84, 8, WIT), q: P(200, 100, 62, 44) }],
  ['Door de helling kan het elektron niet terug. Het moet buitenom, door de draad.', { b: pad('M20 70H110L250 170H340', { b: 5 }), a: e(180, 26), g: bl(60, 84, 8, WIT), d: pad('M330 158V26H36V56', { k: GRIJS }) }], X);
