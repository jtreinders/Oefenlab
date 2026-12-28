/* Animaties onder de hulpknoppen van Impuls en botsingen (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in ../hulpbouw.js.
   De snelheden na elke botsing kloppen met impulsbehoud en, waar dat hoort, met behoud van bewegingsenergie. */
import { film, rij, klok, krom, assen, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, WIT, GEEL, GROEN, f } from '../hulpbouw.js';
const B = '#2b6cb0', O = '#c2410c', { sin, cos, abs, sqrt } = Math, rijtje = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
const breed = m => 34 + 12 * Math.min(m, 6);
const kar = (x, m, k, t = '', v = 0) => `<g transform="translate(${f(x)} 0)"><rect x="${f(-breed(m) / 2)}" y="-46" width="${breed(m)}" height="34" rx="4" fill="${k}" ${RAND}/><circle cx="${f(-breed(m) / 2 + 11)}" cy="-8" r="8" fill="${INKT}"/><circle cx="${f(breed(m) / 2 - 11)}" cy="-8" r="8" fill="${INKT}"/>${t ? `<text y="-23" text-anchor="middle" font-size="16" font-weight="700" fill="${INKT}">${t}</text>` : ''}${v ? `<path d="M0 -58h${f(v)}m${f(-8 * Math.sign(v))} -6l${8 * Math.sign(v)} 6l${-8 * Math.sign(v)} 6" fill="none" stroke="${B}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` : ''}</g>`;
/* Twee karretjes: rijden met va en vb, botsen in het midden (cx) en gaan verder met ua en ub. Fase vast met u (0..1) of doorlopend. */
const botsing = r => { const D = 4.4, bots = 1.7, t = (r.u ?? (klok.s / D) % 1) * D - bots, sch = r.sch || 18, na = t > 0, wa = breed(r.ma) / 2, wb = breed(r.mb) / 2, veer = r.veer ? 16 : 0, cx = r.cx || 0;
  const xa = cx - wa - veer / 2 + sch * t * (na ? r.ua : r.va), xb = cx + wb + veer / 2 + sch * t * (na ? r.ub : r.vb), p = r.pijl ?? 15, st = Math.max(0, xb - wb - xa - wa);
  return `<path d="M-170 0H170" stroke="${INKT}" stroke-width="3"/>${kar(xa, r.ma, VAK, r.ta, p * (na ? r.ua : r.va))}${kar(xb, r.mb, BLAUW, r.tb, p * (na ? r.ub : r.vb))}${r.veer ? `<path d="M${f(xa + wa)} -29${rijtje(6, i => `l${f(Math.min(st, veer) / 6)} ${i % 2 ? 9 : -9}`)}" fill="none" stroke="${INKT}" stroke-width="2.5"/>` : ''}${r.zp ? `<path d="M${f((r.ma * xa + r.mb * xb) / (r.ma + r.mb))} 14l-8 14h16z" fill="${GEEL}" ${RAND}/>` : ''}${abs(t) < .16 && !r.veer ? `<path d="M${cx} -62l0 -14M${cx - 12} -58l-9 -10M${cx + 12} -58l9 -10" stroke="${O}" stroke-width="3"/>` : ''}`; };
const wagen = r => `${kar(0, r.m, r.k || VAK, r.t, r.v)}`;
const wieg = r => { const T0 = 1.6, u = (klok.s / T0) % 2, n = r.n, a = (u < .5 ? cos(u * Math.PI) : u < 1.5 ? 0 : -cos(u * Math.PI)) * 38, b = (u >= .5 && u < 1.5 ? sin((u - .5) * Math.PI) : 0) * 38; return `<path d="M-90 -120H90" stroke="${INKT}" stroke-width="6"/>${rijtje(5, i => { const h = (r.vast != null ? (i < n ? 38 : 0) : i < n ? Math.max(0, a) : i >= 5 - n ? -b : 0); return `<g transform="translate(${(i - 2) * 26} -120) rotate(${f(h)})"><path d="M0 0V110" stroke="${INKT}" stroke-width="1.8"/><circle cy="122" r="13" fill="${GRIJS}" ${RAND}/></g>`; })}`; };
const gas = r => `<path d="M-90 -70H90V70H-90z" fill="${WIT}" stroke="${INKT}" stroke-width="4"/>${rijtje(r.n, i => { const z = (v, m) => { const q = ((v % (4 * m)) + 4 * m) % (4 * m); return q < 2 * m ? q - m : 3 * m - q; }; return `<circle cx="${f(z(i * 47 + klok.s * (50 + (i * 23) % 50), 82))}" cy="${f(z(i * 71 + klok.s * (36 + (i * 31) % 50), 62))}" r="5" fill="${BLAUW}" ${RAND}/>`; })}`;
const stuiter = r => { const t = klok.s % 6; let h = 120, x = 0, q = t, y = 0; const g = 260; let d = sqrt(2 * h / g); if (q < d) y = h - g * q * q / 2; else { q -= d; for (let i = 0; i < 9; i++) { h *= r.e; d = 2 * sqrt(2 * h / g); if (q < d) { y = sqrt(2 * g * h) * q - g * q * q / 2; break; } q -= d; } } x = t * 48; return `<path d="M-20 12H310" stroke="${INKT}" stroke-width="4"/><circle cx="${f(x)}" cy="${f(-y)}" r="11" fill="${VAK}" ${RAND}/>`; };
const kanon = () => `<path d="M-40 -34L36 -40V-18L-40 -12z" fill="${GRIJS}" ${RAND}/><circle cx="-14" cy="-8" r="15" fill="${WIT}" ${RAND}/><path d="M-14 -22V6M-28 -8H0" ${RAND}/>`;
const raket = r => `<g transform="rotate(90)">${r.aan ? `<path d="M-7 18L0 ${f(44 + 5 * sin(klok.s * 20))}L7 18z" fill="${GEEL}" ${RAND}/>` : ''}<path d="M0 -28C12 -12 11 8 8 20H-8C-11 8 -12 -12 0 -28zM-8 8L-17 24H-8zM8 8L17 24H8z" fill="${WIT}" ${RAND}/></g>`;
const X = { soorten: { krom, botsing, wagen, wieg, gas, stuiter, kanon, raket } };
const bots = (m) => ['botsing', 180, 140, m], pad = (d, m = {}) => ['pad', 0, 0, { d, b: 3, ...m }], K = (x, y, b, g, m = {}) => ['krom', x, y, { b, g, ...m }], bl = (x, y, r, k, m = {}) => ['bol', x, y, { r, k, ...m }], st = (x, h, t, k = VAK, y = 165, b = 48) => ['staaf', x, y, { h, b, t, k }];

film('im-winkelwagen', 'Een winkelwagen gaat langzaam maar is zwaar. Een kogeltje gaat snel maar is heel licht. De winkelwagen heeft de meeste impuls.', 205, {},
  ['Een volle winkelwagen: 20 kg, 1,5 m/s.', { g: L(10, 130, 340, 0, { d: 3 }), w: ['wagen', 80, 130, { m: 4, t: '20 kg', v: 24 }], t: T(80, 170, 'p = 30', { m: 19 }) }],
  ['Een kogeltje: 0,0005 kg, maar wel 200 m/s.', { g: L(10, 130, 340, 0, { d: 3 }), w: ['wagen', 80, 130, { m: 4, t: '20 kg', v: 24 }], t: T(80, 170, 'p = 30', { m: 19 }), k: bl(220, 100, 4, INKT), q: P(230, 100, 110, 0, { k: B }), u: T(260, 170, 'p = 0,10', { m: 19 }) }],
  ['De winkelwagen heeft driehonderd keer zoveel impuls. Die houd je dus veel moeilijker tegen.', { a: st(110, 140, 'wagen'), b: st(250, 1, 'kogeltje') }], X);
film('im-zelfdeimpuls', 'Twee karretjes met dezelfde impuls. Het lichte, snelle karretje heeft drie keer zoveel bewegingsenergie.', 215, { g: L(10, 90, 340, 0, { d: 3 }) },
  ['Een karretje van 2 kg met 3 m/s en een van 6 kg met 1 m/s.', { a: ['wagen', 70, 90, { m: 2, t: '2 kg', v: 60 }], b: ['wagen', 250, 90, { m: 6, t: '6 kg', k: BLAUW, v: 20 }] }],
  ['De impuls is gelijk: 2 × 3 = 6 en 6 × 1 = 6 kg m/s.', { a: ['wagen', 70, 90, { m: 2, t: '2 kg', v: 60 }], b: ['wagen', 250, 90, { m: 6, t: '6 kg', k: BLAUW, v: 20 }], ta: T(70, 140, 'p = 6', { m: 20 }), tb: T(250, 140, 'p = 6', { m: 20 }) }],
  ['De energie niet: 9 J tegen 3 J. Het lichte, snelle karretje wint, door het kwadraat van de snelheid.', { a: ['wagen', 70, 90, { m: 2, t: '2 kg', v: 60 }], b: ['wagen', 250, 90, { m: 6, t: '6 kg', k: BLAUW, v: 20 }], ea: st(70, 90, '', VAK, 192), eb: st(250, 30, '', BLAUW, 192), ta: T(70, 209, '9 J', { m: 17 }), tb: T(250, 209, '3 J', { m: 17 }) }], X);
const as = { l: L(20, 150, 320, 0, { d: 3 }), ...rij(7, i => ['s' + i, L(60 + i * 40, 144, 0, 12, { d: 2 })]), ...rij(7, i => ['t' + i, T(60 + i * 40, 176, ['−6', '−4', '−2', '0', '+2', '+4', '+6'][i], { m: 16 })]) };
film('im-getallenlijn', 'Een getallenlijn langs de baan. Naar rechts is plus, naar links is min. De min betekent: de andere kant op.', 195, as,
  ['Leg een getallenlijn langs de baan. Rechts van nul is plus, links is min.', { n: bl(180, 150, 6, VAK) }],
  ['2 kg met 3 m/s naar rechts: p = +6.', { w: ['wagen', 180, 110, { m: 2, t: '2 kg' }], p: P(180, 130, 120, 0) }],
  ['2 kg met 3 m/s naar links: p = −6. Even grote impuls, de andere kant op.', { w: ['wagen', 180, 110, { m: 2, t: '2 kg' }], p: P(180, 130, -120, 0) }], X);
film('im-touwtrekken', 'Twee karretjes rijden naar elkaar toe. De impulspijlen werken elkaar tegen, zoals bij touwtrekken. Er blijft +2 over.', 215, { g: L(10, 90, 340, 0, { d: 3 }) },
  ['A: 3 kg, 2 m/s naar rechts. B: 1 kg, 4 m/s naar links.', { a: ['wagen', 90, 90, { m: 3, t: 'A', v: 30 }], b: ['wagen', 270, 90, { m: 1, t: 'B', k: BLAUW, v: -60 }] }],
  ['A heeft +6, B heeft −4. Zet de pijlen achter elkaar.', { a: ['wagen', 90, 90, { m: 3, t: 'A', v: 30 }], b: ['wagen', 270, 90, { m: 1, t: 'B', k: BLAUW, v: -60 }], p: P(100, 130, 150, 0, { b: 6, k: O }), q: P(250, 154, -100, 0, { b: 6, k: B }), tp: T(290, 136, '+6', { m: 18 }), tq: T(290, 160, '−4', { m: 18 }) }],
  ['Samen blijft er +2 over: een beetje impuls naar rechts.', { a: ['wagen', 90, 90, { m: 3, t: 'A', v: 30 }], b: ['wagen', 270, 90, { m: 1, t: 'B', k: BLAUW, v: -60 }], p: P(100, 130, 150, 0, { b: 6, k: O }), q: P(250, 154, -100, 0, { b: 6, k: B }), tp: T(290, 136, '+6', { m: 18 }), tq: T(290, 160, '−4', { m: 18 }), r: P(100, 184, 50, 0, { b: 6 }), tr: T(290, 190, '+2', { m: 18 }) }], X);
film('im-zwaartepunt', 'Het zwaartepunt van twee karretjes beweegt vóór en na de botsing met dezelfde snelheid.', 205, {},
  ['Het zwaartepunt (geel) is het punt waar de twee samen in evenwicht zijn.', { b: bots({ ma: 3, va: 2, mb: 1, vb: -4, ua: -1, ub: 5, u: .12, zp: 1, sch: 12 }) }],
  ['De karretjes botsen en kaatsen terug. Let op het gele driehoekje.', { b: bots({ ma: 3, va: 2, mb: 1, vb: -4, ua: -1, ub: 5, zp: 1, sch: 12 }) }],
  ['Het zwaartepunt schuift rustig door met 0,5 m/s. Vóór en na de botsing even snel.', { b: bots({ ma: 3, va: 2, mb: 1, vb: -4, ua: -1, ub: 5, zp: 1, sch: 12 }), p: P(170, 190, 30, 0, { b: 5 }) }], X);
film('im-wrijving', 'Door wrijving met de tafel gaan karretjes langzamer. De impuls is doorgegeven aan de tafel en de aarde.', 205, {},
  ['Een botsing duurt heel kort. In die tijd kan de wrijving bijna niets doen. Impulsbehoud klopt dus goed.', { b: bots({ ma: 2, va: 3, mb: 2, vb: 0, ua: 0, ub: 3 }) }],
  ['Daarna remt de wrijving de karretjes langzaam af.', { g: L(10, 140, 340, 0, { d: 3 }), a: ['wagen', 220, 140, { m: 2, t: 'B', k: BLAUW, v: 30 }], w: P(214, 156, -60, 0), t: T(180, 188, 'wrijving', { m: 17 }) }],
  ['De impuls is niet weg. Hij is doorgegeven aan de tafel en de aarde. Die zijn zo zwaar dat je er niets van ziet.', { g: L(10, 140, 340, 0, { d: 3 }), a: ['wagen', 250, 140, { m: 2, t: 'B', k: BLAUW }], p: ['planeet', 180, 320, { r: 170 }], q: P(150, 176, 60, 0) }], X);
const samen = { ma: 3, va: 4, mb: 1, vb: 0, ua: 3, ub: 3, ta: 'A', tb: 'B', sch: 14 };
film('im-samen', 'Karretje A van 3 kilo met 4 m/s botst op een stilstaand karretje van 1 kilo. Samen rijden ze verder met 3 m/s.', 205, {},
  ['A is 3 kg en rijdt 4 m/s. B is 1 kg en staat stil. Impuls: 12.', { b: bots({ ...samen, u: .16 }), t: T(180, 184, '3 × 4 = 12', { m: 19 }) }],
  ['Ze blijven aan elkaar zitten. Er is nu één voorwerp van 4 kg.', { b: bots(samen) }],
  ['De impuls is nog steeds 12. Dus 12 : 4 = 3 m/s. Meer massa, minder snelheid.', { b: bots({ ...samen, u: .6 }), t: T(180, 184, '4 × 3 = 12', { m: 19 }) }], X);
film('im-frontaal', 'Twee voorwerpen met een tegengestelde impuls botsen frontaal en staan daarna stil. Tegen een stilstaande auto rijden de wrakken nog door.', 205, {},
  ['A: 2 kg, 3 m/s naar rechts. B: 1 kg, 6 m/s naar links. Samen is de impuls 0.', { b: bots({ ma: 2, va: 3, mb: 1, vb: -6, ua: 0, ub: 0, u: .2, sch: 15, pijl: 10 }), t: T(180, 184, '+6 en −6', { m: 19 }) }],
  ['Na de botsing staan ze stil. Alle bewegingsenergie is warmte en vervorming geworden.', { b: bots({ ma: 2, va: 3, mb: 1, vb: -6, ua: 0, ub: 0, sch: 15, pijl: 10 }) }],
  ['Botst A op een stilstaand karretje, dan rijden ze samen nog door. Er gaat minder energie verloren.', { b: bots({ ma: 2, va: 3, mb: 1, vb: 0, ua: 2, ub: 2, sch: 18 }) }], X);
const ruil = { ma: 2, va: 3, mb: 2, vb: 0, ua: 0, ub: 3, ta: 'A', tb: 'B', veer: 1 };
film('im-ruilen', 'Twee gelijke karretjes met een veer ertussen. A staat na de botsing stil, B rijdt verder met de snelheid van A.', 205, {},
  ['Er zit een veer tussen. Die wordt ingedrukt en veert helemaal terug.', { b: bots({ ...ruil, u: .2 }) }],
  ['A en B zijn even zwaar. Ze ruilen van snelheid. A geeft alles door aan B.', { b: bots(ruil) }],
  ['Impuls én bewegingsenergie zijn gelijk gebleven.', { b: bots(ruil), t: T(180, 184, 'A stil, B rijdt', { m: 18 }) }], X);
film('im-naderen', 'De snelheid waarmee karretjes elkaar naderen is even groot als de snelheid waarmee ze uit elkaar gaan.', 205, {},
  ['Vóór de botsing komt A met 3 m/s dichterbij.', { b: bots({ ...ruil, u: .12 }), t: T(180, 184, 'naderen: 3 m/s', { m: 18 }) }],
  ['Na de botsing gaat B met 3 m/s bij A weg. Even snel.', { b: bots({ ...ruil, u: .7 }), t: T(180, 184, 'uit elkaar: 3 m/s', { m: 18 }) }],
  ['Ook bij ongelijke massa’s: eerst komt A met 2 m/s dichterbij, daarna gaan ze met 1 + 1 = 2 m/s uit elkaar.', { b: bots({ ma: 1, va: 2, mb: 3, vb: 0, ua: -1, ub: 1, veer: 1, sch: 28 }) }], X);
const lz = { ma: 1, va: 2, mb: 3, vb: 0, ua: -1, ub: 1, ta: 'A', tb: 'B', veer: 1, sch: 28, pijl: 22 };
film('im-rood', 'Karretje A van 1 kilo kaatst terug tegen karretje B van 3 kilo. A gaat van +2 naar −1, B van 0 naar +3. Samen blijft het +2.', 205, {},
  ['Vóór: A heeft impuls +2, B heeft 0. Samen +2.', { b: bots({ ...lz, u: .14 }), t: T(180, 184, '+2 en 0', { m: 19 }) }],
  ['A kaatst terug. Na: A heeft −1, B heeft +3. Samen nog steeds +2.', { b: bots(lz), t: T(180, 184, '−1 en +3', { m: 19 }) }],
  ['Net als met geld: A gaat van 2 euro naar 1 euro rood. Hij gaf dus 3 euro aan B.', { a: st(80, 40, '', VAK, 100), a0: L(30, 100, 300, 0, { d: 2 }), p: P(116, 80, 24, 0), a2: ['blok', 180, 110, { b: 48, h: 20, k: VAK, rond: 0 }], b: st(280, 60, '', BLAUW, 100), ta: T(80, 150, 'A: +2', { m: 17 }), tb: T(180, 150, 'A: −1', { m: 17 }), tc: T(280, 150, 'B: +3', { m: 17 }) }], X);
film('im-uitersten', 'Een stuiterbal kaatst terug van een muur. Een golfbal schiet weg met bijna twee keer de snelheid van de club.', 205, {},
  ['Heel licht tegen heel zwaar: een bal komt op een muur af.', { m: ['blok', 310, 100, { b: 40, h: 160, k: GRIJS, rond: 0 }], b: bl(120, 100, 12, VAK), p: P(138, 100, 90, 0, { k: B }) }],
  ['De bal komt terug met bijna dezelfde snelheid. De muur zit vast aan de aarde en beweegt niet merkbaar.', { m: ['blok', 310, 100, { b: 40, h: 160, k: GRIJS, rond: 0 }], b: bl(230, 100, 12, VAK), p: P(212, 100, -86, 0, { k: B }) }],
  ['Heel zwaar tegen heel licht: een golfclub tegen een bal.', { s: L(110, 10, 50, 140, { d: 5 }), c: ['blok', 166, 152, { b: 34, h: 22, k: GRIJS }], b: bl(196, 154, 8, WIT), p: P(120, 180, 50, 0, { k: B }) }],
  ['De club gaat bijna even snel door. De bal schiet weg met bijna twee keer die snelheid.', { s: L(150, 10, 50, 140, { d: 5 }), c: ['blok', 206, 152, { b: 34, h: 22, k: GRIJS }], b: bl(256, 154, 8, WIT), p: P(160, 180, 48, 0, { k: B }), q: P(256, 180, 92, 0, { k: B }) }], X);
const uit = { ma: 2, va: 0, mb: 2, vb: 0, ua: -2, ub: 2, ta: 'A', tb: 'B', veer: 1, sch: 18 };
film('im-achteruit', 'Een botsing achteruit afgespeeld. Twee karretjes staan stil en worden door een veer uit elkaar geduwd. De totale impuls blijft nul.', 205, {},
  ['Alles staat stil. De totale impuls is 0.', { b: bots({ ...uit, u: .1 }), t: T(180, 184, 'samen 0', { m: 19 }) }],
  ['De veer springt los. Het lijkt een botsing die achteruit wordt afgespeeld.', { b: bots(uit) }],
  ['A en B hebben even veel impuls, elk een andere kant op. Samen is dat nog steeds 0.', { b: bots(uit), t: T(180, 184, '−4 en +4: samen 0', { m: 19 }) }], X);
film('im-veerenergie', 'De energie zat in de ingedrukte veer en wordt bewegingsenergie. De impuls blijft nul, de energie telt op.', 215, {},
  ['Vóór: geen beweging. De energie zit in de ingedrukte veer.', { b: bots({ ...uit, u: .1 }), s: ['staaf', 60, 210, { h: 44, b: 60, k: GEEL }], t: T(100, 200, 'veer', { a: 'start', m: 17 }) }],
  ['Na: de energie is bewegingsenergie geworden, verdeeld over A en B.', { b: bots(uit), s: ['staaf', 60, 210, { h: 22, b: 60, k: VAK }], s2: ['staaf', 300, 210, { h: 22, b: 60, k: BLAUW }], t: T(180, 200, 'beweging', { m: 17 }) }],
  ['Impuls heeft een richting en telt op tot 0. Energie heeft geen richting en telt gewoon op.', { a: P(170, 60, -90, 0, { b: 6, k: O }), b: P(190, 60, 90, 0, { b: 6, k: B }), t: T(180, 34, 'impuls: samen 0', { m: 18 }), s: ['staaf', 150, 170, { h: 40, b: 60, k: VAK }], s2: ['staaf', 210, 170, { h: 40, b: 60, k: BLAUW }], u: T(180, 196, 'energie: samen meer', { m: 18 }) }], X);
const skate = (x, m, k, v) => ({ ['p' + m]: ['persoon', x, 128, { g: m === 120 ? 1.9 : 1.5, k }], ['b' + m]: ['blok', x, 133, { b: 60, h: 7, k: GRIJS }], ['w' + m]: bl(x - 18, 142, 6, INKT), ['v' + m]: bl(x + 18, 142, 6, INKT), ...(v ? { ['s' + m]: P(x + Math.sign(v) * 34, 100, v, 0, { k: B }) } : {}) });
film('im-skateboards', 'Twee mensen op skateboards zetten zich af. De lichte gaat twee keer zo snel als de zware.', 210, { g: L(10, 150, 340, 0, { d: 3 }) },
  ['A is 60 kg, B is 120 kg. Ze staan stil en zetten zich tegen elkaar af.', { ...skate(150, 60, VAK), ...skate(212, 120, BLAUW), ta: T(142, 180, '60 kg', { m: 16 }), tb: T(220, 180, '120 kg', { m: 16 }) }],
  ['A rijdt weg met 2,0 m/s, B met 1,0 m/s. Twee keer zo zwaar is half zo snel.', { ...skate(90, 60, VAK, -50), ...skate(250, 120, BLAUW, 25), ta: T(90, 180, '2,0 m/s', { m: 16 }), tb: T(250, 180, '1,0 m/s', { m: 16 }) }],
  ['De impuls is even groot: 60 × 2,0 = 120 en 120 × 1,0 = 120.', { w: ['wip', 180, 110, { l: 130, scheef: 0 }], a: T(90, 92, '60 × 2,0', { m: 20 }), b: T(270, 92, '120 × 1,0', { m: 20 }) }], X);
film('im-verdeling', 'De impuls wordt eerlijk verdeeld, de energie niet. De lichtste krijgt de meeste energie.', 205, {},
  ['De impuls: allebei 120 kg m/s. Eerlijk verdeeld.', { a: st(110, 90, 'A (60 kg)'), b: st(250, 90, 'B (120 kg)', BLAUW), t: T(180, 34, 'impuls', { m: 18 }) }],
  ['De energie: A krijgt 120 J, B krijgt 60 J. De lichtste krijgt het meest.', { a: st(110, 120, 'A (60 kg)'), b: st(250, 60, 'B (120 kg)', BLAUW), t: T(180, 34, 'energie', { m: 18 }) }],
  ['Bij een kanon is de kogel honderden keren lichter. Die krijgt bijna alle energie.', { k: ['kanon', 100, 150, {}], b: bl(220, 121, 7, INKT), p: P(232, 121, 100, 0, { k: B }), q: P(54, 121, -14, 0, { k: B }), g: L(10, 160, 340, 0, { d: 3 }) }], X);
film('im-bootje', 'Een kogel naar voren, het kanon naar achteren. Stap je uit een bootje, dan schuift het bootje weg.', 205, {},
  ['Eerst staat alles stil. De totale impuls is 0.', { g: L(10, 160, 340, 0, { d: 3 }), k: ['kanon', 130, 150, {}], b: bl(160, 121, 7, INKT) }],
  ['De kogel gaat snel naar voren. Het zware kanon rolt langzaam een stukje terug.', { g: L(10, 160, 340, 0, { d: 3 }), k: ['kanon', 100, 150, {}], b: bl(280, 121, 7, INKT), p: P(292, 121, 56, 0, { k: B }), q: P(54, 121, -14, 0, { k: B }) }],
  ['Zo gaat het ook als je uit een bootje stapt. Jij gaat naar voren, het bootje naar achteren.', { w: ['blok', 130, 176, { b: 250, h: 34, k: '#cfe7f7', rond: 0 }], s: ['blok', 306, 166, { b: 100, h: 54, k: '#d8c39a', rond: 0 }], o: ['pad', 110, 160, { d: 'M-60 -14H60L46 10H-46z', k: VAK }], m: ['persoon', 232, 138, { g: 2, k: BLAUW }], p: P(256, 100, 40, 0, { k: B }), q: P(60, 130, -36, 0, { k: B }) }], X);
film('im-raket', 'Een raket gooit gas naar achteren en gaat zelf naar voren. Dat werkt ook in de lege ruimte.', 200, { n: ['blok', 180, 100, { b: 350, h: 190, k: '#1f2a44', rond: 4 }], ...rij(14, i => ['s' + i, bl(20 + (i * 83) % 320, 14 + (i * 47) % 172, 1.5, WIT)]) },
  ['Een raket in de lege ruimte. Er is niets om tegen af te zetten.', { r: ['raket', 120, 100, {}] }],
  ['Hij gooit gas naar achteren. Het gas krijgt impuls naar links, de raket evenveel naar rechts.', { r: ['raket', 180, 100, { aan: 1 }], g: P(120, 100, -80, 0, { k: '#ffd27a' }), p: P(216, 100, 60, 0, { k: '#bcdcf5' }) }],
  ['Dat gaat steeds door. De raket wordt lichter en gaat daardoor steeds sneller.', { r: ['raket', 230, 100, { aan: 1 }], g: P(170, 100, -80, 0, { k: '#ffd27a' }), p: P(264, 100, 80, 0, { k: '#bcdcf5' }) }], X);
const racket = (x) => ({ r: ['pad', x, 90, { d: 'M0 -40A16 40 0 0 1 0 40A16 40 0 0 1 0 -40z', k: WIT }], h: L(x, 130, 0, 50, { d: 7 }) });
film('im-racket', 'Een racket duwt heel kort tegen een tennisbal. De kracht verandert de impuls van de bal.', 205, {},
  ['Een tennisbal ligt stil. Het racket komt eraan.', { ...racket(90), p: P(110, 40, 50, 0, { k: B }), b: bl(200, 90, 12, GEEL) }],
  ['Het racket duwt 0,0050 seconde lang tegen de bal.', { ...racket(182), b: bl(210, 90, 12, GEEL), kr: P(226, 90, 100, 0, { b: 6 }), t: T(280, 74, 'kracht', { m: 17 }) }],
  ['De bal vliegt weg met 50 m/s. Kracht × tijd = verandering van impuls.', { ...racket(200), b: bl(286, 90, 12, GEEL), p: P(300, 90, 50, 0, { k: B }), t: T(100, 40, 'F · Δt = Δp', { m: 20 }) }], X);
const Ft = (b, h, k, t) => ['blok', 60 + b / 2, 165 - h / 2, { b, h, k, rond: 0, t, m: 16 }];
film('im-doorzwaaien', 'Een grote kracht kort of een kleine kracht lang. De oppervlakte is hetzelfde, dus de verandering van impuls ook.', 210, { ...assen(60, 165, 270, 145, 'tijd', 'kracht') },
  ['Een grote kracht die kort duurt.', { a: Ft(50, 120, VAK, 'Δp') }], ['Een kleine kracht die lang duurt. De oppervlakte is hetzelfde: evenveel impuls.', { a: Ft(200, 30, VAK, 'Δp') }],
  ['Doorzwaaien: dezelfde kracht, maar langer contact. Zo krijgt de bal meer impuls.', { a: Ft(200, 60, VAK, 'meer Δp') }], X);
film('im-oppervlakte', 'In een v,t-diagram is de oppervlakte de afstand. In een F,t-diagram is de oppervlakte de verandering van impuls.', 210, {},
  ['Snelheid maal tijd is afstand. In een (v,t)-diagram is de oppervlakte dus de afstand.', { ...assen(60, 165, 270, 145, 'tijd', 'snelheid'), a: Ft(200, 80, BLAUW, 'afstand') }],
  ['Kracht maal tijd is verandering van impuls. Hier is de oppervlakte dus Δp.', { ...assen(60, 165, 270, 145, 'tijd', 'kracht'), a: Ft(200, 80, VAK, 'Δp') }],
  ['In het echt is de kracht niet steeds even groot. Een sensor meet duizenden smalle strookjes en telt ze op.', { ...assen(60, 165, 270, 145, 'tijd', 'kracht'), ...rij(16, i => { const q = 110 * sin((i + .5) / 16 * Math.PI) ** 2; return ['s' + i, ['blok', 66 + i * 14, 165 - q / 2, { b: 14, h: q, k: VAK, rond: 0 }]]; }) }], X);
const muur = { m: ['blok', 330, 80, { b: 36, h: 140, k: GRIJS, rond: 0 }] };
film('im-stoppen-terug', 'Een bal gaat van plus zes naar min vier meter per seconde. De verandering is tien, niet twee.', 205, muur,
  ['De bal komt met 6 m/s op de muur af. Naar de muur toe is plus.', { b: bl(110, 80, 13, VAK), p: P(130, 80, 90, 0, { k: B }), t: T(110, 44, '+6', { m: 20 }) }],
  ['De muur moet de bal eerst stoppen. Dat is een verandering van 6.', { b: bl(298, 80, 13, VAK), a: P(300, 176, -120, 0, { b: 6 }), t: T(330, 182, '6', { m: 20 }) }],
  ['Daarna krijgt de bal nog 4 m/s terug. Samen is de verandering 10.', { b: bl(200, 80, 13, VAK), p: P(182, 80, -60, 0, { k: B }), t0: T(200, 44, '−4', { m: 20 }), a: P(300, 176, -120, 0, { b: 6 }), c: P(180, 176, -80, 0, { b: 6, k: O }), t: T(330, 182, '10', { m: 20 }) }], X);
film('im-gasdruk', 'Moleculen kaatsen steeds tegen de wand. Al die stootjes samen geven druk.', 205, {},
  ['Eén molecuul kaatst tegen de wand en geeft een klein stootje.', { g: ['gas', 180, 90, { n: 1 }] }],
  ['Er botsen heel veel moleculen, de hele tijd door.', { g: ['gas', 180, 90, { n: 36 }] }],
  ['Al die stootjes samen voelen als één gelijkmatige kracht op de wand: druk.', { g: ['gas', 180, 90, { n: 36 }], a: P(274, 60, 44, 0), b: P(274, 120, 44, 0), c: P(86, 60, -44, 0), d: P(86, 120, -44, 0), t: T(180, 196, 'druk', { m: 19 }) }], X);
film('im-meertijd', 'Een kreukelzone, een helm en gebogen knieën geven meer tijd om te stoppen. De kracht is dan kleiner.', 210, {},
  ['Spring met stijve benen van een muurtje. Je stopt heel snel: een grote kracht.', { g: L(20, 180, 150, 0, { d: 4 }), m: ['persoon', 90, 178, { g: 2.2, k: VAK }], f: P(90, 206, 0, -24, { b: 7 }), a: ['staaf', 270, 180, { h: 140, b: 24, t: 'kracht', k: VAK }] }],
  ['Buig je je knieën, dan duurt het stoppen langer. De kracht is kleiner.', { g: L(20, 180, 150, 0, { d: 4 }), h: bl(90, 88, 13, '#f5d3bd'), r: ['blok', 86, 122, { b: 26, h: 42, k: VAK, rond: 8 }], k1: L(86, 142, 24, 14, { d: 7 }), k2: L(110, 156, -20, 22, { d: 7 }), a: ['staaf', 270, 180, { h: 50, b: 70, t: 'kracht', k: VAK }] }],
  ['Een kreukelzone, een helm en een valmat werken net zo: meer tijd, minder kracht.', { a: ['auto', 90, 176, { g: 1.6 }], m: ['blok', 158, 130, { b: 14, h: 100, k: GRIJS, rond: 0 }], g: L(10, 180, 340, 0, { d: 4 }), b: ['staaf', 270, 176, { h: 50, b: 70, k: VAK }], t: T(270, 112, 'kracht', { m: 16 }) }], X);
const deukbal = (x, w, h, k = VAK) => ['pad', x, 90, { d: `M0 ${-h}A${w} ${h} 0 0 1 0 ${h}A${w} ${h} 0 0 1 0 ${-h}z`, k }];
film('im-indrukken', 'Twee ballen worden bij de botsing ingedrukt. Veren ze helemaal terug, dan is de botsing elastisch. Blijft er een deuk, dan niet.', 205, {},
  ['Twee ballen gaan naar elkaar toe.', { a: deukbal(90, 32, 32), b: deukbal(270, 32, 32, BLAUW), p: P(128, 90, 34, 0, { k: B }), q: P(232, 90, -34, 0, { k: B }) }],
  ['Ze worden even ingedrukt. Bewegingsenergie wordt veerenergie.', { a: deukbal(157, 22, 38), b: deukbal(203, 22, 38, BLAUW), t: T(180, 170, 'veerenergie', { m: 18 }) }],
  ['Veren ze helemaal terug, dan is alles weer beweging: volkomen elastisch.', { a: deukbal(90, 32, 32), b: deukbal(270, 32, 32, BLAUW), p: P(54, 90, -34, 0, { k: B }), q: P(306, 90, 34, 0, { k: B }), t: T(180, 170, 'elastisch', { m: 18 }) }],
  ['Blijft er een deuk, dan is een deel van de energie niet teruggekomen.', { a: deukbal(120, 24, 37), b: deukbal(240, 24, 37, BLAUW), p: P(92, 90, -14, 0, { k: B }), q: P(268, 90, 14, 0, { k: B }), t: T(180, 170, 'niet elastisch', { m: 18 }) }], X);
film('im-stuiterbal', 'Een stuiterbal komt elke keer minder hoog. Bij moleculen gaat geen energie verloren.', 205, {},
  ['Laat een stuiterbal vallen. Hij komt elke keer iets minder hoog.', { b: ['stuiter', 36, 160, { e: .8 }] }],
  ['Bij elke stuit gaat wat energie weg, als warmte en geluid.', { b: ['stuiter', 36, 160, { e: .8 }], t: T(240, 40, 'warmte en geluid', { m: 17 }) }],
  ['Moleculen botsen wel volkomen elastisch. Ze blijven altijd bewegen.', { g: ['gas', 180, 90, { n: 24 }] }], X);
const ne = { ma: 2, va: 3, mb: 1, vb: 0, ua: 2, ub: 2, ta: 'A', tb: 'B', sch: 18 };
film('im-lekken', 'Bij samen verder blijft de impuls 6. De bewegingsenergie daalt van 9 naar 6 joule. De rest is warmte, vervorming en geluid.', 215, {},
  ['A (2 kg, 3 m/s) botst op B (1 kg). Ze rijden samen verder met 2 m/s.', { b: bots(ne) }],
  ['De impuls blijft 6: 2 × 3 = 6 en 3 × 2 = 6. Wat A verliest, krijgt B.', { v: st(110, 90, 'voor: 6', VAK, 170, 70), n: st(250, 90, 'na: 6', VAK, 170, 70), t: T(180, 34, 'impuls', { m: 18 }) }],
  ['De bewegingsenergie daalt van 9 J naar 6 J. De rest (geel) is warmte, een deuk en geluid.', { v: st(110, 108, 'voor: 9 J', VAK, 170, 70), n: st(250, 72, 'na: 6 J', VAK, 170, 70), r: ['blok', 250, 80, { b: 70, h: 36, k: GEEL, rond: 0, t: 'warmte', m: 15 }], t: T(180, 34, 'energie', { m: 18 }) }], X);
film('im-verbod', 'Na de botsing moet er nog impuls zijn. Dus moeten de karretjes nog bewegen en blijft er bewegingsenergie over.', 205, {},
  ['Stel dat alles stil zou staan na de botsing. Dan was de impuls 0. Dat mag niet.', { b: bots({ ...ne, ua: 0, ub: 0, u: .6 }), x: ['oordeel', 330, 40, { ja: 0 }] }],
  ['De impuls was niet nul. Dus moeten ze samen verder rijden.', { b: bots(ne), x: ['oordeel', 330, 40, { ja: 1 }] }],
  ['Alleen bij impuls 0 kan alles stil komen te staan.', { b: bots({ ma: 2, va: 2, mb: 2, vb: -2, ua: 0, ub: 0 }), x: ['oordeel', 330, 40, { ja: 1 }] }], X);
const slinger = (h, m = {}) => { const a = h, x = 230 + 120 * sin(a), y = 10 + 120 * cos(a); return { d1: L(200, 10, x - 230, y - 10, { d: 2 }), d2: L(260, 10, x - 230, y - 10, { d: 2 }), p: L(160, 10, 140, 0, { d: 6 }), bk: ['blok', x, y + 20, { b: 76, h: 40, k: '#d8c39a' }], ...m }; };
film('im-ballistisch', 'Een kogel schiet in een hangend blok. Eerst de inslag met impulsbehoud, dan het zwaaien met energiebehoud.', 215, {},
  ['Een kogel vliegt naar een hangend blok.', slinger(0, { k: bl(50, 150, 5, INKT), q: P(60, 150, 90, 0, { k: B }) })],
  ['Deel 1, de inslag. De kogel blijft in het blok zitten. Hier geldt impulsbehoud.', slinger(0, { k: bl(214, 150, 5, INKT), t: T(80, 200, '1. impulsbehoud', { m: 17 }) })],
  ['Deel 2, het zwaaien. Beweging wordt hoogte. Hier geldt energiebehoud.', slinger(.62, { h: P(344, 170, 0, -32), l: L(180, 172, 170, 0, { streep: 1 }), t: T(80, 200, '2. energiebehoud', { m: 17 }) })],
  ['Je rekent terug: uit de hoogte de snelheid van het blok, en daaruit de snelheid van de kogel.', slinger(.62, { h: P(344, 170, 0, -32), l: L(180, 172, 170, 0, { streep: 1 }), t: T(80, 60, 'reken terug', { m: 17 }), a: P(140, 90, -100, 0) })], X);
film('im-negenennegentig', 'Van de 200 joule van de kogel blijft maar 2 joule over als beweging van het blok. 99 procent wordt warmte en vervorming.', 205, {},
  ['De kogel heeft vóór de inslag 200 J bewegingsenergie.', { a: st(110, 140, 'kogel: 200 J', VAK, 170, 70) }],
  ['Het blok met de kogel heeft daarna maar 2,0 J.', { a: st(110, 140, 'kogel: 200 J', VAK, 170, 70), b: st(250, 1.4, 'blok: 2,0 J', VAK, 170, 70) }],
  ['De andere 99% is warmte en vervorming (geel).', { a: st(110, 140, 'kogel: 200 J', VAK, 170, 70), b: st(250, 1.4, 'blok: 2,0 J', VAK, 170, 70), c: ['blok', 250, 99.3, { b: 70, h: 138.6, k: GEEL, rond: 0, t: '99%', m: 18 }] }], X);
film('im-tweekogels', 'Laat twee kogels los en er schieten er twee weg. Eén kogel met dubbele snelheid zou te veel energie hebben.', 205, {},
  ['Laat twee kogels los. Er schieten er ook twee weg.', { w: ['wieg', 180, 150, { n: 2 }] }],
  ['Kan er ook één wegschieten met twee keer de snelheid? De impuls zou kloppen.', { a: st(90, 60, 'twee met v'), b: st(230, 60, 'één met 2v', BLAUW), t: T(160, 40, 'impuls', { m: 18 }), x: ['oordeel', 320, 40, { ja: 1 }] }],
  ['Maar de energie zou dan verdubbelen. Er komt nergens energie bij, dus dit kan niet.', { a: st(90, 60, 'twee met v'), b: st(230, 120, 'één met 2v', BLAUW), t: T(130, 30, 'energie', { m: 18 }), x: ['oordeel', 320, 40, { ja: 0 }] }], X);
film('im-doorgeven', 'De klap gaat als een reeks losse botsingen door de rij. Steeds ruilen twee gelijke kogels van snelheid.', 200, {},
  ['Laat één kogel los. Aan de andere kant schiet er één weg.', { w: ['wieg', 180, 150, { n: 1 }] }],
  ['Van dichtbij: de kogels raken elkaar net niet. De eerste botst op de tweede en ze ruilen van snelheid.', { ...rij(5, i => ['k' + i, bl(60 + i * 60 + (i === 0 ? 8 : 0), 100, 26, i < 1 ? VAK : GRIJS)]), p: P(40, 56, 50, 0, { k: B }) }],
  ['De tweede geeft het door aan de derde, enzovoort.', { ...rij(5, i => ['k' + i, bl(60 + i * 60 + (i < 2 ? 8 : 0), 100, 26, i === 2 ? VAK : GRIJS)]), p: P(156, 56, 50, 0, { k: B }) }],
  ['De laatste heeft niemand om het aan door te geven. Die schiet weg.', { ...rij(5, i => ['k' + i, bl(60 + i * 60 + (i < 4 ? 8 : 22), 100, 26, i === 4 ? VAK : GRIJS)]), p: P(276, 56, 50, 0, { k: B }) }], X);
const wit = (x, y) => bl(x, y, 20, WIT), geel = (x, y) => bl(x, y, 20, GEEL);
film('im-vol', 'De witte bal raakt de gele precies in het midden. De witte stopt, de gele gaat met dezelfde snelheid verder.', 190, {},
  ['De witte bal rolt precies naar het midden van de gele bal.', { w: wit(60, 90), g: geel(220, 90), p: P(84, 90, 80, 0, { k: B }), l: L(30, 90, 310, 0, { streep: 1, d: 1.5 }) }],
  ['De kracht werkt langs de lijn door de twee middelpunten. Dat is dezelfde richting.', { w: wit(180, 90), g: geel(220, 90), l: L(30, 90, 310, 0, { streep: 1, d: 1.5 }), k: P(220, 60, 60, 0) }],
  ['De witte bal staat stil. De gele gaat weg met de snelheid van de witte.', { w: wit(180, 90), g: geel(270, 90), p: P(294, 90, 56, 0, { k: B }), l: L(30, 90, 310, 0, { streep: 1, d: 1.5 }) }], X);
/* Schuin raakpunt: verbindingslijn 36,87° (3-4-5): gele bal krijgt 4/5, witte houdt 3/5 van de snelheid. */
const gx = 200, gy = 112, wx = gx - 32, wy = gy - 24;
film('im-schuin', 'De witte bal raakt de gele schuin. De gele rolt weg langs de lijn door de middelpunten, de witte de andere kant op.', 210, {},
  ['De witte bal raakt de gele niet in het midden.', { w: wit(60, wy), g: geel(gx, gy), p: P(84, wy, 60, 0, { k: B }) }],
  ['Ze duwen alleen langs de lijn door de twee middelpunten.', { w: wit(wx, wy), g: geel(gx, gy), l: L(wx - 64, wy - 48, 200, 150, { streep: 1, d: 1.5 }), k: P(gx + 16, gy + 12, 48, 36) }],
  ['De gele bal rolt dus precies in die richting weg.', { w: wit(wx, wy), g: geel(gx + 64, gy + 48), l: L(wx - 64, wy - 48, 200, 150, { streep: 1, d: 1.5 }), p: P(gx + 80, gy + 60, 38, 29, { k: B }) }],
  ['De witte wordt de andere kant op geduwd en gaat schuin omhoog.', { w: wit(wx + 27, wy - 36), g: geel(gx + 64, gy + 48), p: P(gx + 80, gy + 60, 38, 29, { k: B }), q: P(wx + 39, wy - 52, 18, -24, { k: B }) }], X);
film('im-mikken', 'Mikken bij biljart: leg in gedachten een bal achter de gele, op de lijn vanuit de pocket. Speel de witte precies daarheen.', 210, { pk: bl(320, 180, 16, INKT) },
  ['De gele bal moet in de pocket (zwart). Trek een lijn van de pocket door de gele bal.', { g: geel(200, 90), l: L(320, 180, -160, -120, { streep: 1, d: 2 }) }],
  ['Leg op die lijn, achter de gele bal, een denkbeeldige bal.', { g: geel(200, 90), l: L(320, 180, -160, -120, { streep: 1, d: 2 }), d: ['bol', 168, 66, { r: 20, k: 'none' }] }],
  ['Speel de witte bal precies naar die plek.', { g: geel(200, 90), l: L(320, 180, -160, -120, { streep: 1, d: 2 }), d: ['bol', 168, 66, { r: 20, k: 'none' }], w: wit(50, 120), p: P(70, 111, 66, -30, { k: B }) }],
  ['De gele rolt langs de lijn, zo de pocket in.', { g: geel(290, 157.5), l: L(320, 180, -160, -120, { streep: 1, d: 2 }), w: wit(168, 66) }], X);
film('im-negentig', 'De impulspijlen na de botsing vormen met de pijl ervoor een rechthoekige driehoek. De hoek is 90 graden.', 215, {},
  ['Vóór de botsing: één impulspijl.', { p: P(60, 150, 250, 0, { b: 6, k: INKT }), t: T(190, 176, 'voor', { m: 18 }) }],
  ['Na de botsing: twee pijlen. Achter elkaar gelegd komen ze op hetzelfde punt uit. Dat is impulsbehoud.', { p: P(60, 150, 250, 0, { b: 6, k: INKT }), a: P(60, 150, 160, -120, { b: 6, k: O }), b: P(220, 30, 90, 120, { b: 6, k: B }), t: T(190, 176, 'voor', { m: 18 }) }],
  ['Energiebehoud geeft p² = p₁² + p₂². Dat is de stelling van Pythagoras.', { p: P(60, 150, 250, 0, { b: 6, k: INKT }), a: P(60, 150, 160, -120, { b: 6, k: O }), b: P(220, 30, 90, 120, { b: 6, k: B }), t: T(180, 198, 'p² = p₁² + p₂²', { m: 20 }) }],
  ['Die geldt alleen bij een rechte hoek. De ballen gaan dus onder 90° uit elkaar.', { p: P(60, 150, 250, 0, { b: 6, k: INKT }), a: P(60, 150, 160, -120, { b: 6, k: O }), b: P(220, 30, 90, 120, { b: 6, k: B }), h: pad('M204 42L216 58L232 46', { b: 3 }), t: T(290, 40, '90°', { m: 22 }) }], X);
