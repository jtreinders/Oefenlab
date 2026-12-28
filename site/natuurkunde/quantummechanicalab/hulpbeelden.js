/* Animaties onder de hulpknoppen van Quantummechanica (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in ../hulpbouw.js.
   De krommen zijn echte sommen van golven, gausskrommen en sinussen; alleen de schaal is voor het beeld gekozen. */
import { film, rij, klok, krom, assen, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, WIT, GEEL, GROEN, f } from '../hulpbouw.js';
const TAU = 2 * Math.PI, B = '#2b6cb0', D = '#1f2a44', gauss = (u, m, s) => Math.exp(-((u - m) ** 2) / (2 * s * s)), sin = Math.sin, cos = Math.cos, pi = Math.PI;
/* Vast toeval: h(i) is altijd hetzelfde getal tussen 0 en 1. */
const h = i => { const x = sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
/* Kans op het scherm bij twee spleten: strepen (cos²) binnen de vlek van één spleet; z = hoe zichtbaar de strepen zijn. */
const vlek = u => { const a = (u - .5) * 5.2; return Math.abs(a) < .001 ? 1 : (sin(a) / a) ** 2; }, twee = (u, z = 1) => vlek(u) * (1 + z * cos((u - .5) * 34)) / 2;
const TREFFERS = (() => { const uit = []; for (let i = 0; uit.length < 900; i++) if (h(i * 2) < twee(h(i * 2 + 1))) uit.push(h(i * 2 + 1)); return uit; })();
const scherm = r => `<rect x="-6" y="-6" width="${r.b + 12}" height="${r.h + 12}" fill="${D}" rx="3"/>${TREFFERS.slice(0, Math.round(r.n)).map((u, i) => `<circle cx="${f(u * r.b)}" cy="${f(h(i * 3 + 7) * r.h)}" r="${r.n > 200 ? 1.7 : 3}" fill="#ffd27a"/>`).join('')}`;
const dobbel = r => { const o = [[0, 0]], p = { 5: [[0, 0], [-9, -9], [9, 9], [-9, 9], [9, -9]], 3: [[0, 0], [-9, -9], [9, 9]], 1: o }; return `<rect x="-20" y="-20" width="40" height="40" rx="6" fill="${WIT}" ${RAND}/>${p[r.n].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${INKT}"/>`).join('')}`; };
const heuvel = r => { const u = (klok.s * .28) % 1, q = r.haal ? u : (u < .5 ? u * 2 : 2 - 2 * u) * .36, x = q * 300, y = 90 * gauss(q, .5, .13); return `<path d="M0 0${Array.from({ length: 61 }, (_, i) => `L${i * 5} ${f(-90 * gauss(i / 60, .5, .13))}`).join('')}V0z" fill="${GRIJS}" ${RAND}/><circle cx="${f(x)}" cy="${f(-y - 11)}" r="10" fill="${VAK}" ${RAND}/>`; };
const wijzer = () => { const a = klok.s * 1.2; return `<circle r="46" fill="${WIT}" ${RAND}/><path d="M-54 0H54M0 -54V54" stroke="#b9c2cf" stroke-width="1.5"/><path d="M0 0L${f(46 * cos(a))} ${f(-46 * sin(a))}" stroke="${INKT}" stroke-width="4"/><path d="M0 0H${f(46 * cos(a))}" stroke="${VAK}" stroke-width="5"/><path d="M${f(46 * cos(a))} 0V${f(-46 * sin(a))}" stroke="${B}" stroke-width="5"/>`; };
const atoomwolk = r => Array.from({ length: Math.round(r.n) }, (_, i) => { const q = -r.a * Math.log(Math.max(.02, h(i * 2) * h(i * 2 + 5) + .02)) / 1.6, a = h(i * 5 + 3) * TAU; return `<circle cx="${f(q * cos(a))}" cy="${f(q * sin(a))}" r="${r.g || 1.8}" fill="${B}" opacity=".7"/>`; }).join('') + `<circle r="4" fill="${VAK}" ${RAND}/>`;
const dart = r => `${[74, 54, 34, 13].map((q, i) => `<circle r="${q}" fill="${i % 2 ? WIT : BLAUW}" ${RAND}/>`).join('')}${Array.from({ length: Math.round(r.n) }, (_, i) => { const q = 30 * Math.sqrt(-2 * Math.log(h(i * 2) * .98 + .02)) * .8, a = h(i * 2 + 1) * TAU; return `<circle cx="${f(q * cos(a))}" cy="${f(q * sin(a))}" r="2.4" fill="${INKT}"/>`; }).join('')}`;
const halter = r => { const t = r.teken; return `<path d="M0 0C-24 -26 -34 -74 0 -78C34 -74 24 -26 0 0z" fill="${t ? VAK : BLAUW}" ${RAND}/><path d="M0 0C-24 26 -34 74 0 78C34 74 24 26 0 0z" fill="${BLAUW}" ${RAND}/>${t ? `<text y="-42" text-anchor="middle" font-size="24" font-weight="700" fill="${INKT}">+</text><text y="56" text-anchor="middle" font-size="24" font-weight="700" fill="${INKT}">−</text>` : ''}<circle r="4" fill="${INKT}"/>`; };
const ring = r => `<circle r="${r.r}" fill="${r.vul || 'none'}" stroke="${r.k || INKT}" stroke-width="${r.d || 2}" ${r.streep ? 'stroke-dasharray="5 4"' : ''}/>`;
const bal = () => `<circle r="26" fill="${WIT}" ${RAND}/><path d="M0 -10L10 -3L6 9H-6L-10 -3z" fill="${INKT}"/><path d="M0 -10V-26M10 -3L25 -8M6 9L15 21M-6 9L-15 21M-10 -3L-25 -8" ${RAND}/>`;
const draai = r => { const a = klok.s * r.v; return `<circle r="${r.r}" fill="none" ${RAND}/><circle r="8" fill="${VAK}" ${RAND}/><circle cx="${f(r.r * cos(a))}" cy="${f(r.r * sin(a))}" r="6" fill="${BLAUW}" ${RAND}/>`; };
const S = { soorten: { krom, scherm, dobbel, heuvel, wijzer, atoomwolk, dart, halter, ring, bal, draai } };
const K = (x, y, b, g, m = {}) => ['krom', x, y, { b, g, ...m }];

/* ---------- Dubbele spleet ---------- */
film('qu-stippen', 'Een dobbelsteen en een scherm met stippen. Eén worp of één stip kun je niet voorspellen, het patroon van veel stippen wel.', 210, {},
  ['Eén worp met een dobbelsteen kun je niet voorspellen. Eén stip op het scherm ook niet.', { d: ['dobbel', 60, 90, { n: '5' }], s: ['scherm', 120, 30, { b: 215, h: 130, n: 1 }] }],
  ['Na 20 deeltjes zie je nog weinig.', { d: ['dobbel', 60, 90, { n: '3' }], s: ['scherm', 120, 30, { b: 215, h: 130, n: 20 }], t: T(228, 196, '20 deeltjes', { m: 16 }) }],
  ['Na 900 deeltjes zie je strepen. Op sommige plekken is de kans groot, op andere bijna nul.', { d: ['dobbel', 60, 90, { n: '1' }], s: ['scherm', 120, 30, { b: 215, h: 130, n: 900 }], t: T(228, 196, '900 deeltjes', { m: 16 }) }], S);
const opst = { bron: ['blok', 30, 100, { b: 26, h: 40, k: GRIJS }], w1: L(130, 20, 0, 56, { d: 6 }), w2: L(130, 92, 0, 16, { d: 6 }), w3: L(130, 124, 0, 56, { d: 6 }), sch: L(310, 20, 0, 160, { d: 6 }) };
film('qu-een', 'Elektronen gaan één voor één door een opstelling met twee spleten. Toch ontstaan er strepen.', 205, opst,
  ['Er is steeds maar één elektron onderweg. Het komt nooit een ander tegen.', { e: ['bol', 80, 100, { r: 7, k: VAK }] }],
  ['Elk elektron geeft één stip op het scherm.', { e: ['bol', 302, 70, { r: 5, k: VAK }] }],
  ['Na tienduizenden elektronen staan er toch strepen. Elk deeltje lijkt het patroon al te kennen.', { g: ['pad', 318, 20, { d: 'M0 0L' + Array.from({ length: 81 }, (_, i) => `${f(34 * twee(i / 80))} ${i * 2}`).join('L') + 'L0 160z', k: VAK }] }], S);
film('qu-optellen', 'Twee golven tellen op. Berg op berg wordt groter. Berg op dal wordt nul, en dan is ook de kans nul.', 215, {},
  ['Berg op berg: de twee golven versterken elkaar.', { a: K(30, 40, 300, (u, t) => 16 * sin(u * 25 - t * 2)), b: K(30, 90, 300, (u, t) => 16 * sin(u * 25 - t * 2), { k: B }), c: K(30, 152, 300, (u, t) => 32 * sin(u * 25 - t * 2), { k: INKT }), t: T(180, 208, 'som groot, kans groot', { m: 16 }) }],
  ['Berg op dal: de golven heffen elkaar op. De som is nul.', { a: K(30, 40, 300, (u, t) => 16 * sin(u * 25 - t * 2)), b: K(30, 90, 300, (u, t) => -16 * sin(u * 25 - t * 2), { k: B }), c: K(30, 152, 300, () => 0, { k: INKT }), t: T(180, 208, 'som nul, kans nul', { m: 16 }) }],
  ['Daarom kan er met twee open spleten ergens níets komen, terwijl er met één spleet wel iets kwam.', { a: K(30, 40, 300, (u, t) => 16 * sin(u * 25 - t * 2)), b: K(30, 90, 300, (u, t) => -16 * sin(u * 25 - t * 2), { k: B }), c: K(30, 152, 300, () => 0, { k: INKT }), t: T(180, 208, 'eerst optellen, dan het kwadraat', { m: 16 }) }], S);
film('qu-afstand', 'Twee spleten en een scherm. De afstand tussen de spleten heet d, de breedte van één spleet a, de afstand tot het scherm L.', 210, { w1: L(90, 20, 0, 50, { d: 6 }), w2: L(90, 84, 0, 32, { d: 6 }), w3: L(90, 130, 0, 50, { d: 6 }), sch: L(290, 20, 0, 160, { d: 6 }), g: ['pad', 298, 20, { d: 'M0 0L' + Array.from({ length: 81 }, (_, i) => `${f(40 * twee(i / 80))} ${i * 2}`).join('L') + 'L0 160z', k: VAK }] },
  ['L is de afstand van de spleten naar het scherm.', { p: P(96, 196, 188, 0), q: P(284, 196, -188, 0), t: T(190, 188, 'L', { m: 18 }) }],
  ['d is de afstand tússen de spleten. Die bepaalt hoe ver de smalle strepen uit elkaar liggen.', { p: P(66, 77, 0, 46), q: P(66, 123, 0, -46), t: T(48, 106, 'd', { m: 20 }) }],
  ['a is de breedte van één spleet. Die bepaalt de grote vlek waar de strepen in liggen.', { p: P(66, 56, 0, 13), q: P(66, 98, 0, -13), t: T(48, 83, 'a', { m: 20 }) }], S);
film('qu-weg', 'Twee wegen van de spleten naar een punt op het scherm. De ene weg is precies één golflengte langer.', 210, { w1: L(60, 20, 0, 60, { d: 6 }), w2: L(60, 90, 0, 40, { d: 6 }), w3: L(60, 140, 0, 50, { d: 6 }), sch: L(310, 20, 0, 170, { d: 6 }) },
  ['Naar het midden zijn beide wegen even lang. Berg komt op berg.', { a: L(60, 85, 250, 25, { d: 2.5, k: VAK }), b: L(60, 135, 250, -25, { d: 2.5, k: B }), p: ['bol', 310, 110, { r: 7, k: GEEL }] }],
  ['Naar een punt hoger op het scherm is de onderste weg langer.', { a: L(60, 85, 250, -40, { d: 2.5, k: VAK }), b: L(60, 135, 250, -90, { d: 2.5, k: B }), p: ['bol', 310, 45, { r: 7, k: GEEL }] }],
  ['Is het verschil precies één golflengte (zwart), dan komt weer berg op berg: een lichte streep.', { a: L(60, 85, 250, -40, { d: 2.5, k: VAK }), b: L(60, 135, 250, -90, { d: 2.5, k: B }), c: L(60, 135, 11.8, -4.2, { d: 8, k: INKT }), t: T(96, 152, 'λ', { m: 20 }), p: ['bol', 310, 45, { r: 7, k: GEEL }] }], S);
const patroon = z => K(40, 160, 280, u => 120 * twee(u, z) * (z < .5 ? 1.2 : 1), { vul: '#f8d9c8' });
film('qu-pad', 'Is het pad onbekend, dan staan er smalle strepen. Is het pad bekend, dan blijft één brede vlek over.', 205, { g: L(30, 160, 300, 0, { d: 2 }) },
  ['Het pad is onbekend: links of rechts ligt niet vast. Tel de golven op. Je krijgt strepen.', { p: patroon(1), t: T(180, 188, 'pad onbekend', { m: 17 }) }],
  ['Meet door welke spleet het deeltje gaat. Er is geen tweede golf meer om mee op te tellen.', { p: patroon(0), t: T(180, 188, 'pad bekend', { m: 17 }) }],
  ['De strepen zijn weg. De brede vlek blijft, want die komt van elke spleet apart.', { p: patroon(0), t: T(180, 188, 'één brede vlek', { m: 17 }) }], S);
film('qu-vaag', 'Hoe beter je weet welke spleet het was, hoe zwakker de strepen worden.', 205, { g: L(30, 160, 300, 0, { d: 2 }) },
  ['Geen informatie over het pad: duidelijke strepen.', { p: patroon(1), t: T(180, 188, 'je weet niets', { m: 17 }) }],
  ['Een vaag spoor: je kunt de spleet met 70% zekerheid aanwijzen. De strepen worden zwakker.', { p: patroon(.7), t: T(180, 188, '70% zeker', { m: 17 }) }],
  ['Een duidelijk spoor: geen strepen meer. Ook als niemand het spoor bekijkt.', { p: patroon(0), t: T(180, 188, 'het spoor bestaat', { m: 17 }) }], S);
/* ---------- Onbepaaldheid ---------- */
film('qu-klap', 'Een lange toon heeft veel trillingen om te tellen. Een klap is zo kort dat er geen hele trilling in past.', 200, {},
  ['Een lange toon. Je kunt veel trillingen tellen. De toonhoogte ligt precies vast.', { a: K(30, 70, 300, u => 30 * sin(u * TAU * 16)), t: T(180, 140, 'toonhoogte scherp', { m: 17 }), u: T(180, 164, 'tijdstip vaag', { m: 17 }) }],
  ['Een korter geluid. Je telt er nog maar een paar.', { a: K(30, 70, 300, u => 30 * sin(u * TAU * 16) * gauss(u, .5, .08)), t: T(180, 140, 'minder scherp', { m: 17 }), u: T(180, 164, 'iets scherper', { m: 17 }) }],
  ['Een klap. Het tijdstip is scherp. Er past niet één hele trilling in: geen toonhoogte.', { a: K(30, 70, 300, u => 44 * gauss(u, .5, .012), { n: 200 }), t: T(180, 140, 'geen toonhoogte', { m: 17 }), u: T(180, 164, 'tijdstip scherp', { m: 17 }) }], S);
/* Som van golven met golfgetallen rond 60; allemaal gelijk in het midden. */
const som = (n, u, br = 40) => { let s = 0; for (let i = 0; i < n; i++) s += cos((u - .5) * (60 + (n > 1 ? (i / (n - 1) - .5) * br : 0))); return s / n; };
const golven = (n, m = {}) => ({ ...rij(Math.min(n, 4), i => ['g' + i, K(30, 24 + i * 24, 300, u => 8 * cos((u - .5) * (n > 1 ? 40 + i * 40 / (Math.min(n, 4) - 1) : 60)), { k: B, d: 1.8, n: 160 })]), s: K(30, 160, 300, u => 36 * som(n, u), { n: 200 }), ...m });
film('qu-som', 'Zuivere tonen met net andere frequenties. In het midden versterken ze elkaar, daarbuiten doven ze elkaar uit.', 215, {},
  ['Eén zuivere toon gaat eindeloos door.', golven(1)], ['Tel er een paar op met net andere frequenties. In het midden passen ze op elkaar.', golven(4)], ['Tel er veel op. Buiten het midden is het bijna stil. Er blijft een kort geluid over.', golven(20, { t: T(180, 210, 'som van 20 tonen', { m: 16 }) })], S);
film('qu-piek', 'Voor een brede golf is één golflengte genoeg. Voor een smalle piek heb je veel golflengtes nodig.', 210, { tl: T(100, 200, 'plaats', { m: 16 }), tr: T(286, 200, 'golflengtes', { m: 16 }), g: L(222, 170, 120, 0, { d: 2 }) },
  ['Eén golflengte: de golf is overal. De plaats is heel vaag.', { a: K(16, 100, 170, u => 34 * som(1, u), { n: 160 }), b: ['blok', 282, 120, { b: 5, h: 100, k: VAK, rond: 0 }] }],
  ['Een paar golflengtes: er ontstaat een bult.', { a: K(16, 100, 170, u => 34 * som(9, u, 30), { n: 160 }), b: K(222, 170, 120, u => 100 * gauss(u, .5, .1), { vul: '#f8d9c8' }) }],
  ['Veel golflengtes: een smalle piek. De plaats is scherp, de impuls juist vaag.', { a: K(16, 100, 170, u => 34 * som(30, u, 95), { n: 200 }), b: K(222, 170, 120, u => 70 * gauss(u, .5, .26), { vul: '#f8d9c8' }) }], S);
film('qu-kristal', 'Een elektron als golf valt op een kristal. De golflengte is ongeveer even groot als de afstand tussen de atomen.', 205, { ...rij(15, i => ['a' + i, ['bol', 130 + (i % 5) * 44, 110 + Math.floor(i / 5) * 40, { r: 8, k: GRIJS }]]) },
  ['Een kristal: atomen op ongeveer 0,1 tot 0,3 nm van elkaar.', { p: L(130, 92, 44, 0, { d: 2 }), t: T(152, 84, 'afstand', { m: 15 }) }],
  ['Een elektron van 100 eV is een golf met λ ≈ 0,12 nm. Dat is van dezelfde orde.', { g: ['golf', 20, 40, { l: 130, a: 10, w: 20, v: 40 }], t: T(86, 22, 'λ ≈ 0,12 nm', { m: 15 }) }],
  ['Daarom buigt het af in vaste richtingen, net als röntgenstraling. Zo is het golfkarakter in 1927 aangetoond.', { g: ['golf', 20, 40, { l: 130, a: 10, w: 20, v: 40 }], q: P(220, 96, -40, -80, { k: B }), r: P(220, 96, 10, -84, { k: B }), s: P(220, 96, 74, -66, { k: B }) }], S);
const wolkje = (id, n, x, y, br, k) => rij(n, i => [id + i, ['bol', x + br * (h(i * 2 + 1) + h(i * 2 + 40) + h(i * 7 + 3) - 1.5) * .8, y + 26 * (h(i * 3 + 2) - .5), { r: 4, k }]]);
film('qu-tweegroepen', 'Duizend gelijke elektronen. Bij de ene helft meet je de plaats, bij de andere de impuls. Geen elektron wordt twee keer gemeten.', 215, {},
  ['Maak veel elektronen op precies dezelfde manier. Verdeel ze in twee groepen.', { ...wolkje('a', 30, 90, 60, 90, VAK), ...wolkje('b', 30, 270, 60, 90, BLAUW), ta: T(90, 110, 'groep 1', { m: 17 }), tb: T(270, 110, 'groep 2', { m: 17 }) }],
  ['Groep 1: meet de plaats. De uitkomsten liggen dicht bij elkaar.', { ...wolkje('a', 30, 180, 60, 34, VAK), la: L(40, 86, 280, 0, { d: 2 }), ta: T(180, 108, 'plaats: kleine Δx', { m: 17 }) }],
  ['Groep 2: meet de impuls. Die liggen ver uit elkaar. Toch heeft geen meting een andere verstoord.', { ...wolkje('a', 30, 180, 60, 34, VAK), la: L(40, 86, 280, 0, { d: 2 }), ta: T(180, 108, 'plaats: kleine Δx', { m: 17 }), ...wolkje('b', 30, 180, 160, 190, BLAUW), lb: L(40, 186, 280, 0, { d: 2 }), tb: T(180, 208, 'impuls: grote Δp', { m: 17 }) }], S);
film('qu-spreiding', 'Eén meting kan heel precies zijn. De spreiding zie je pas bij een hele reeks metingen.', 200, { l: L(40, 140, 280, 0, { d: 2 }) },
  ['Eén meting geeft één heel precies punt. Daar is niets op tegen.', { p: ['bol', 196, 132, { r: 6, k: VAK }], q: P(196, 80, 0, 40) }],
  ['Meet een hele reeks. Dan zie je hoe ver de uitkomsten uit elkaar liggen.', { ...wolkje('a', 40, 180, 122, 170, VAK) }],
  ['Die spreiding heet Δx. De wet gaat dus over de reeks, niet over één meting.', { ...wolkje('a', 40, 180, 122, 170, VAK), a: P(180, 168, 46, 0), b: P(180, 168, -46, 0), t: T(180, 192, 'Δx', { m: 19 }) }], S);
film('qu-voetbal', 'Dezelfde onzekerheid in impuls. Bij een elektron geeft dat 55 kilometer per seconde, bij een voetbal vrijwel niets.', 205, { e: ['bol', 60, 60, { r: 6, k: BLAUW }], b: ['bal', 60, 140, {}], te: T(60, 90, 'elektron', { m: 15 }), tb: T(60, 188, 'voetbal', { m: 15 }) },
  ['Een elektron en een voetbal met dezelfde kleinste Δp.', { p: T(230, 60, 'Δp gelijk', { m: 18 }), q: T(230, 146, 'Δp gelijk', { m: 18 }) }],
  ['Deel door de massa. Het elektron is heel licht: Δv ≈ 55 km/s.', { p: P(76, 60, 250, 0), t: T(210, 44, '55 km/s', { m: 18 }) }],
  ['De voetbal is heel zwaar: Δv is zo klein dat je er nooit iets van merkt.', { p: P(76, 60, 250, 0), t: T(210, 44, '55 km/s', { m: 18 }), q: ['bol', 98, 140, { r: 2, k: '#8a5a00' }], u: T(220, 146, '10⁻²⁵ m/s', { m: 18 }) }], S);
film('qu-atoom', 'Hoe kleiner de ruimte van een elektron, hoe groter zijn bewegingsenergie. Daarom klapt een atoom niet in elkaar.', 215, {},
  ['Een elektron in een atoom. De ruimte is klein, dus het heeft altijd bewegingsenergie.', { w: ['atoomwolk', 110, 105, { n: 200, a: 26 }], s: ['staaf', 280, 180, { h: 50, b: 44, t: 'energie', k: VAK }] }],
  ['Duw het dichter naar de kern. Δx wordt kleiner, Δp groter. De bewegingsenergie schiet omhoog.', { w: ['atoomwolk', 110, 105, { n: 200, a: 11 }], s: ['staaf', 280, 180, { h: 140, b: 44, t: 'energie', k: VAK }] }],
  ['Er is een afstand waar de totale energie het laagst is. Zo groot is het atoom.', { w: ['atoomwolk', 110, 105, { n: 200, a: 26 }], c: ['ring', 110, 105, { r: 52, streep: 1 }], s: ['staaf', 280, 180, { h: 50, b: 44, t: 'energie', k: VAK }] }], S);
/* ---------- Golfpakket ---------- */
const bult = K(40, 160, 280, u => 120 * gauss(u, .5, .17), { vul: '#e4eefb', k: B });
film('qu-oppervlak', 'Een grafiek van de kans. Een strook onder de grafiek is 30 procent van de oppervlakte.', 205, {},
  ['Deze grafiek zegt waar je het deeltje waarschijnlijk vindt. De hele oppervlakte is 100%.', { b: bult, l: L(40, 160, 280, 0, { d: 2 }), t: T(180, 130, '100%', { m: 20 }) }],
  ['Kies een strook. De oppervlakte ervan is hier 30%.', { b: bult, s: ['pad', 40, 160, { d: 'M126.8 0' + Array.from({ length: 21 }, (_, i) => { const u = .453 + i / 20 * .131; return `L${f(u * 280)} ${f(-120 * gauss(u, .5, .17))}`; }).join('') + 'V0z', k: VAK }], l: L(40, 160, 280, 0, { d: 2 }), t: T(185, 130, '30%', { m: 17 }) }],
  ['Meet je 100 keer, dan vind je het deeltje ongeveer 30 keer in die strook.', { b: bult, s: ['pad', 40, 160, { d: 'M126.8 0' + Array.from({ length: 21 }, (_, i) => { const u = .453 + i / 20 * .131; return `L${f(u * 280)} ${f(-120 * gauss(u, .5, .17))}`; }).join('') + 'V0z', k: VAK }], l: L(40, 160, 280, 0, { d: 2 }), t: T(185, 130, '30×', { m: 17 }), u: T(180, 190, '30 van de 100 metingen', { m: 17 }) }], S);
film('qu-wijzer', 'Een ronddraaiende wijzer. De horizontale en verticale afstand veranderen steeds, maar de lengte blijft gelijk.', 205, {},
  ['Zie Ψ als een wijzer die ronddraait.', { w: ['wijzer', 100, 100, {}] }],
  ['Oranje is Re Ψ, blauw is Im Ψ. Is de ene nul, dan is de andere het grootst.', { w: ['wijzer', 100, 100, {}], a: K(180, 60, 150, (u, t) => 24 * cos(t * 1.2 - u * 9)), b: K(180, 140, 150, (u, t) => 24 * sin(t * 1.2 - u * 9), { k: B }), ta: T(255, 26, 'Re Ψ', { m: 15 }), tb: T(255, 190, 'Im Ψ', { m: 15 }) }],
  ['De lengte van de wijzer verandert niet. Dus is de kans overal glad, zonder gaten.', { w: ['wijzer', 100, 100, {}], c: K(180, 130, 150, () => 46, { k: INKT }), l: L(180, 130, 150, 0, { d: 2 }), t: T(255, 160, 'lengte² = kans', { m: 16 }) }], S);
const loop = (t, v = .16) => .12 + ((t * v) % .8);
film('qu-bult', 'Een bult schuift naar rechts met snelheid p gedeeld door m. Binnen de bult golven rimpels.', 200, { l: L(30, 150, 300, 0, { d: 2 }) },
  ['De bult laat zien waar het deeltje waarschijnlijk is. Hij schuift op.', { b: K(30, 150, 300, (u, t) => 90 * gauss(u, loop(t), .07), { k: B, vul: '#e4eefb' }) }],
  ['Binnen de bult golven de rimpels.', { b: K(30, 150, 300, (u, t) => 90 * gauss(u, loop(t), .07), { k: B, vul: '#e4eefb' }), g: K(30, 100, 300, (u, t) => 34 * gauss(u, loop(t), .1) * cos((u - loop(t) / 2) * 130), { n: 200, d: 2 }) }],
  ['Het midden van de bult gaat even snel als een gewoon deeltje: v = p₀/m.', { b: K(30, 150, 300, (u, t) => 90 * gauss(u, loop(t), .07), { k: B, vul: '#e4eefb' }), t: T(180, 184, 'v = p₀/m', { m: 19 }), p: P(130, 40, 100, 0) }], S);
film('qu-rimpels', 'De rimpels lopen half zo snel als de bult. Achteraan verdwijnen ze, vooraan ontstaan nieuwe.', 200, {},
  ['Let op de bult (blauw). Hij gaat met de groepssnelheid.', { o: K(30, 100, 300, (u, t) => 60 * gauss(u, loop(t, .1), .12), { k: B, d: 2, streep: 1 }), q: K(30, 100, 300, (u, t) => -60 * gauss(u, loop(t, .1), .12), { k: B, d: 2, streep: 1 }) }],
  ['Let nu op de rimpels. Die lopen maar half zo snel.', { o: K(30, 100, 300, (u, t) => 60 * gauss(u, loop(t, .1), .12), { k: B, d: 2, streep: 1 }), q: K(30, 100, 300, (u, t) => -60 * gauss(u, loop(t, .1), .12), { k: B, d: 2, streep: 1 }), g: K(30, 100, 300, (u, t) => 58 * gauss(u, loop(t, .1), .12) * cos((u - loop(t, .1) / 2) * 70), { n: 200 }) }],
  ['Vooraan komen er nieuwe rimpels bij, achteraan verdwijnen ze. Alleen de bult kun je meten.', { o: K(30, 100, 300, (u, t) => 60 * gauss(u, loop(t, .1), .12), { k: B, d: 2, streep: 1 }), q: K(30, 100, 300, (u, t) => -60 * gauss(u, loop(t, .1), .12), { k: B, d: 2, streep: 1 }), g: K(30, 100, 300, (u, t) => 58 * gauss(u, loop(t, .1), .12) * cos((u - loop(t, .1) / 2) * 70), { n: 200 }), p: P(150, 24, 90, 0, { k: B }), r: P(150, 184, 45, 0) }], S);
film('qu-heel', 'Het gebied waarin je het deeltje kunt vinden, wordt breder. Bij een meting vind je toch één heel deeltje.', 205, { l: L(30, 150, 300, 0, { d: 2 }) },
  ['Aan het begin is het gebied smal.', { b: K(30, 150, 300, u => 100 * gauss(u, .5, .06), { k: B, vul: '#e4eefb' }) }],
  ['Later is het gebied breed. Het deeltje zelf is niet uitgesmeerd.', { b: K(30, 150, 300, u => 30 * gauss(u, .5, .2), { k: B, vul: '#e4eefb' }) }],
  ['Meet je, dan vind je altijd één heel deeltje, op één plek.', { b: K(30, 150, 300, u => 30 * gauss(u, .5, .2), { k: B, vul: '#e4eefb' }), p: ['bol', 232, 140, { r: 9, k: VAK }], q: P(232, 80, 0, 44) }], S);
film('qu-wip', 'Een wip met Δx aan de ene kant en Δp aan de andere. Gaat de een omlaag, dan gaat de ander omhoog.', 205, {},
  ['Links Δx, rechts Δp. Ze zitten aan elkaar vast als een wip.', { w: ['wip', 180, 130, { l: 220, scheef: 0 }], a: T(90, 108, 'Δx', { m: 24 }), b: T(270, 108, 'Δp', { m: 24 }) }],
  ['Maak Δx klein. Dan gaat Δp omhoog.', { w: ['wip', 180, 130, { l: 220, scheef: -12 }], a: T(90, 134, 'Δx', { m: 17 }), b: T(270, 84, 'Δp', { m: 32 }) }],
  ['Maak Δp klein. Dan gaat Δx omhoog. Het product komt nooit onder ℏ/2.', { w: ['wip', 180, 130, { l: 220, scheef: 12 }], a: T(90, 84, 'Δx', { m: 32 }), b: T(270, 134, 'Δp', { m: 17 }), t: T(180, 194, 'Δx · Δp ≥ ℏ/2', { m: 19 }) }], S);
film('qu-lijnbreedte', 'Een toestand die lang leeft geeft een smalle spectraallijn. Een toestand die kort leeft geeft een brede lijn.', 205, { ...assen(40, 165, 290, 140, 'energie', 'licht') },
  ['Een toestand die lang leeft. Zijn energie is scherp: een smalle spectraallijn.', { a: K(50, 165, 260, u => 115 / (1 + ((u - .5) / .012) ** 2), { n: 260 }), t: T(240, 60, 'leeft lang', { m: 17 }) }],
  ['Een toestand die snel vervalt. Zijn energie is niet scherp: een brede lijn.', { a: K(50, 165, 260, u => 60 / (1 + ((u - .5) / .07) ** 2), { n: 260 }), t: T(240, 60, 'leeft kort', { m: 17 }) }],
  ['Meet je de breedte van de lijn, dan weet je hoe lang de toestand leeft.', { a: K(50, 165, 260, u => 60 / (1 + ((u - .5) / .07) ** 2), { n: 260 }), p: P(180, 135, 18, 0), q: P(180, 135, -18, 0), t: T(240, 60, 'leeft kort', { m: 17 }) }], S);
/* ---------- Tunneling ---------- */
film('qu-heuvel', 'Een bal rolt tegen een heuvel op. Met te weinig vaart rolt hij terug, met genoeg vaart gaat hij eroverheen.', 200, {},
  ['Te weinig vaart: de bal komt niet boven en rolt terug. Altijd.', { a: ['heuvel', 30, 165, {}] }],
  ['Genoeg vaart: de bal gaat eroverheen. Altijd.', { a: ['heuvel', 30, 165, { haal: 1 }] }],
  ['Voor een klassiek deeltje is het dus ja of nee: is E groter dan V₀?', { a: ['heuvel', 30, 165, {}], t: T(276, 90, 'V₀', { m: 18 }), l: P(250, 165, 0, -88), e: L(40, 114, 80, 0, { d: 2.5, streep: 1, k: B }), te: T(60, 104, 'E', { m: 18, k: B }) }], S);
const vellen = (n, d) => ({ ...rij(n, i => ['v' + i, ['blok', 130 + i * d, 90, { b: 6, h: 100, k: WIT, rond: 0 }]]), ...rij(n + 1, i => ['l' + i, ['blok', i ? 130 + (i - .5) * d + (i === n ? (330 - 130 - (n - .5) * d) / 2 : 0) : 95, 90, { b: i === n ? Math.max(4, 330 - 130 - (n - 1) * d - 6) : i ? d - 6 : 64, h: 40, k: GEEL, o: .62 ** i, rond: 0 }]]), z: ['blok', 44, 90, { b: 40, h: 26, k: GRIJS, rond: 3 }] });
film('qu-papier', 'Een zaklamp schijnt door blaadjes papier. Elk blaadje houdt een vast deel van het licht tegen.', 195, {},
  ['Door één blaadje papier komt nog aardig wat licht.', vellen(1, 24)], ['Elk volgend blaadje houdt weer een vast deel tegen.', vellen(3, 24)], ['Na veel blaadjes is er bijna niets over. Zo dooft een golf uit in een dikke barrière.', vellen(7, 24)],
  ['Bij een dunne barrière is er achter nog een beetje golf over. Een klein beetje golf is een kleine kans.', { b: ['blok', 180, 90, { b: 50, h: 120, k: GRIJS, rond: 0 }], g: K(20, 90, 320, (u, t) => (u < .42 ? 40 : u < .58 ? 40 * Math.exp(-(u - .42) * 12) : 5.9) * sin(u * 60 - t * 3), { n: 220 }) }], S);
film('qu-stm', 'De naald van een tunnelmicroscoop gaat vlak over de atomen. Boven een atoom loopt er meer stroom.', 215, { ...rij(8, i => ['a' + i, ['bol', 40 + i * 40, 180, { r: 20, k: BLAUW }]]) },
  ['Een scherpe naald hangt vlak boven een oppervlak. Elektronen tunnelen door de spleet.', { n: ['pad', 120, 146, { d: 'M0 0L-24 -70H24z', k: GRIJS }], ...rij(3, i => ['e' + i, ['bol', 117 + i * 3, 150 + i * 4, { r: 2.5, k: VAK, tril: 2 }]]) }],
  ['Tussen twee atomen is de afstand iets groter. Er tunnelt meteen veel minder.', { n: ['pad', 140, 146, { d: 'M0 0L-24 -70H24z', k: GRIJS }], c: K(200, 60, 140, u => 0, { d: 2, k: INKT }), t: T(270, 90, 'stroom klein', { m: 16 }) }],
  ['Zo tekent de stroom de losse atomen na.', { n: ['pad', 200, 146, { d: 'M0 0L-24 -70H24z', k: GRIJS }], c: K(20, 60, 320, u => 14 * cos((u - .0625) * 16 * pi), { d: 3, k: VAK }), t: T(180, 26, 'stroom', { m: 16 }) }], S);
film('qu-duizend', 'Van tien deeltjes komt er één door de barrière. Negen kaatsen terug.', 200, { b: ['blok', 200, 90, { b: 26, h: 150, k: GRIJS, rond: 0 }] },
  ['Tien deeltjes gaan naar de barrière. T = 0,10.', { ...rij(10, i => ['d' + i, ['bol', 40 + (i % 5) * 26, 70 + Math.floor(i / 5) * 40, { r: 9, k: VAK }]]), p: P(154, 90, 26, 0) }],
  ['Gemiddeld komt er één door. De andere negen kaatsen terug.', { ...rij(10, i => ['d' + i, ['bol', i === 6 ? 290 : 40 + (i % 5) * 26, 70 + Math.floor(i / 5) * 40, { r: 9, k: VAK }]]), p: P(180, 90, -26, 0), q: P(220, 110, 40, 0) }],
  ['Elk deeltje komt in zijn geheel links of rechts. Nooit voor een tiende. 0,90 + 0,10 = 1.', { ...rij(10, i => ['d' + i, ['bol', i === 6 ? 290 : 40 + (i % 5) * 26, 70 + Math.floor(i / 5) * 40, { r: 9, k: VAK }]]), t: T(92, 170, 'R = 0,90', { m: 18 }), u: T(290, 170, 'T = 0,10', { m: 18 }) }], S);
film('qu-ruit', 'Licht valt op een ruit. Het meeste gaat erdoor, ongeveer 4 procent kaatst terug aan het oppervlak.', 205, { r: ['blok', 200, 100, { b: 30, h: 170, k: '#d9ecfb', rond: 0 }] },
  ['Licht valt op een ruit. Het meeste gaat erdoor.', { a: P(30, 40, 154, 40, { b: 5, k: '#b87700' }), b: P(216, 88, 120, 31, { b: 5, k: '#b87700' }) }],
  ['Aan het oppervlak kaatst ongeveer 4% terug. Daarom zie je ’s avonds jezelf in het raam.', { a: P(30, 40, 154, 40, { b: 5, k: '#b87700' }), b: P(216, 88, 120, 31, { b: 5, k: '#b87700' }), c: P(184, 82, -140, 36, { b: 2 }), t: T(80, 140, '4% terug', { m: 17 }) }],
  ['Een golf kaatst deels terug op elke plek waar iets plotseling verandert. Zo ook aan de rand van een barrière.', { r: ['blok', 200, 100, { b: 30, h: 170, k: GRIJS, rond: 0 }], a: P(30, 40, 154, 40, { b: 5, k: B }), b: P(216, 88, 120, 31, { b: 2, k: B }), c: P(184, 82, -140, 36, { b: 4, k: B }), t: T(80, 150, 'deeltje als golf', { m: 16 }) }], S);
const pak = (m, a, b, c) => ({ ba: ['blok', 200, 100, { b: 18, h: 120, k: GRIJS, rond: 0 }], l: L(20, 160, 320, 0, { d: 2 }), g: K(20, 160, 320, m, { k: B, vul: '#d5e5fa', n: 200 }), ...(a ? { ta: T(90, 188, a, { m: 16 }) } : {}), ...(b ? { tb: T(286, 188, b, { m: 16 }) } : {}), ...c });
film('qu-botsing', 'Een golfpakket komt aan, wordt grillig in de barrière en splitst in een deel dat terugkaatst en een deel dat erdoor is.', 205, {},
  ['Vóór de botsing: alle kans ligt links. Het pakket loopt naar de barrière.', pak(u => 100 * gauss(u, .22, .07), '100%', '', { p: P(110, 40, 50, 0) })],
  ['Tijdens de botsing: het pakket wordt grillig. Een deel zit even in de barrière.', pak(u => u < .56 ? 80 * gauss(u, .5, .1) * (1 + cos(u * 110)) : 24 * gauss(u, .57, .05), '', '')],
  ['Erna: twee pakketten. De oppervlakte rechts is de kans dat het deeltje erdoor is. Samen 100%.', pak(u => 70 * gauss(u, .22, .075) + 30 * gauss(u, .84, .075), '70%', '30%', { p: P(100, 60, -50, 0), q: P(286, 100, 40, 0) })], S);
const det = (a, b) => ({ d1: ['blok', 34, 90, { b: 36, h: 60, k: a ? GEEL : GRIJS, t: a ? 'klik' : '', m: 14 }], d2: ['blok', 326, 90, { b: 36, h: 60, k: b ? GEEL : GRIJS, t: b ? 'klik' : '', m: 14 }], ba: ['blok', 200, 90, { b: 14, h: 120, k: GRIJS, rond: 0 }] });
film('qu-detector', 'Links en rechts staat een detector. Er gaat er altijd precies één af, nooit allebei.', 200, {},
  ['De golf bestaat uit twee stukken. Links en rechts staat een detector.', { ...det(0, 0), g: K(60, 120, 240, u => 50 * gauss(u, .2, .08) + 24 * gauss(u, .85, .07), { k: B, vul: '#d5e5fa' }) }],
  ['De rechter gaat af. Op dat moment is de kans links nul.', { ...det(0, 1), t: T(180, 184, 'rechts gevonden', { m: 17 }) }],
  ['Een volgende keer gaat de linker af. Nooit allebei, nooit geen van beide.', { ...det(1, 0), t: T(180, 184, 'links gevonden', { m: 17 }) }], S);
/* ---------- Deeltje in een put ---------- */
const wanden = (x, b, y = 170, H = 140) => ({ w1: ['blok', x - 7, y - H / 2, { b: 14, h: H, k: GRIJS, rond: 0 }], w2: ['blok', x + b + 7, y - H / 2, { b: 14, h: H, k: GRIJS, rond: 0 }] });
const staand = (n, x, b, y, a, k) => K(x, y, b, (u, t) => a * sin(n * pi * u) * cos(t * 2.4), { k: k || '#c2410c' });
film('qu-snaar', 'Een gitaarsnaar zit aan twee kanten vast. Er passen één, twee of drie bogen, maar geen anderhalve.', 195, wanden(50, 260, 160, 130),
  ['Een snaar zit aan twee kanten vast. Eén boog past.', { g: staand(1, 50, 260, 95, 40), t: T(180, 186, 'n = 1 ✓', { m: 18 }) }],
  ['Twee bogen passen ook.', { g: staand(2, 50, 260, 95, 40), t: T(180, 186, 'n = 2 ✓', { m: 18 }) }],
  ['Anderhalve boog kan niet. Dan zou de snaar rechts los moeten zitten.', { g: staand(1.5, 50, 260, 95, 40), t: T(180, 186, '1½ ✗', { m: 18 }) }],
  ['Drie bogen passen weer. Er past dus een geheel aantal halve golflengtes.', { g: staand(3, 50, 260, 95, 40), t: T(180, 186, 'n = 3 ✓', { m: 18 }) }], S);
film('qu-lek', 'Bij oneindig hoge wanden stopt de golf op de wand. Bij echte wanden lekt hij er een stukje in.', 195, {},
  ['Oneindig hoge wanden: het deeltje kan er niet in. De golf is nul op de wand.', { ...wanden(90, 180, 165, 130), g: K(90, 100, 180, (u, t) => 44 * sin(pi * u) * cos(t * 2)) }],
  ['Echte wanden zijn niet oneindig hoog. De golf lekt er een klein stukje in.', { w1: ['blok', 62, 100, { b: 56, h: 130, k: GRIJS, rond: 0 }], w2: ['blok', 298, 100, { b: 56, h: 130, k: GRIJS, rond: 0 }], g: K(36, 100, 288, (u, t) => 40 * cos(t * 2) * (u < .1875 ? .28 * Math.exp((u - .1875) * 22) : u > .8125 ? .28 * Math.exp((.8125 - u) * 22) : cos((u - .5) * 4.116)), { n: 160 }) }],
  ['De golflengte wordt iets langer en de energie iets lager. Bij een quantumdot bepaalt de grootte zo de kleur.', { a: ['bol', 90, 100, { r: 18, k: '#2b6cb0' }], b: ['bol', 180, 100, { r: 28, k: '#2f8f4e' }], c: ['bol', 286, 100, { r: 40, k: '#c0392b' }], t: T(180, 174, 'klein: blauw   groot: rood', { m: 17 }) }], S);
const treden = (e, y0, sch, x, b, lab = 1) => ({ ...rij(e.length, i => ['t' + x + i, L(x, y0 - e[i] * sch, b, 0, { d: 3.5, k: B })]), ...(lab ? rij(e.length, i => ['n' + x + i, T(x + b + 8, y0 - e[i] * sch + 5, `${String(e[i]).replace('.', ',')} eV`, { a: 'start', m: 15 })]) : {}) });
film('qu-trap', 'Een trap met treden op 0,5, 2, 4,5, 8 en 12,5 elektronvolt. De treden liggen naar boven steeds verder uit elkaar.', 215, { l: P(90, 195, 0, -180, { k: INKT }), te: T(80, 26, 'E', { a: 'end', m: 17 }) },
  ['Een helling: je kunt op elke hoogte staan. Zo is het in de put niet.', { h: ['pad', 110, 195, { d: 'M0 0H160V-160z', k: GRIJS }], x: ['oordeel', 300, 40, { ja: 0 }] }],
  ['Een trap: alleen vaste waarden. De onderste trede is E₁ = 0,50 eV.', { ...treden([.5], 195, 13, 110, 120) }],
  ['Elke trede is n² keer zo hoog: 4 × 0,5 = 2; 9 × 0,5 = 4,5. De sprongen worden steeds groter.', { ...treden([.5, 2, 4.5, 8, 12.5], 195, 13, 110, 120) }], S);
film('qu-sprong', 'Een deeltje valt van een hoge naar een lage trede. Het verschil in energie komt vrij als foton.', 205, { ...rij(3, i => ['l' + i, L(40, 180 - [10, 40, 90][i] * 1.6, 150, 0, { d: 3.5, k: B })]) },
  ['Een deeltje zit op een hoge trede.', { b: ['bol', 115, 27, { r: 9, k: VAK }] }],
  ['Het valt naar een lagere trede.', { b: ['bol', 115, 107, { r: 9, k: VAK }], p: P(140, 36, 0, 74) }],
  ['Het verschil in energie gaat weg als een foton.', { b: ['bol', 115, 107, { r: 9, k: VAK }], g: ['golf', 200, 72, { l: 110, a: 12, w: 20, v: 60 }], t: T(255, 110, 'foton', { m: 18 }) }], S);
film('qu-knopen', 'Vier bogen in een put. Tussen de bogen liggen drie knopen waar de golf altijd nul is.', 200, wanden(50, 260, 150, 125),
  ['De toestand n = 4. Tel de bogen: vier buiken.', { g: staand(4, 50, 260, 88, 40), ...rij(4, i => ['b' + i, T(82 + i * 65, 178, String(i + 1), { m: 18 })]) }],
  ['Tussen de bogen staat de golf altijd stil. Dat zijn drie knopen.', { g: staand(4, 50, 260, 88, 40), ...rij(3, i => ['k' + i, ['bol', 115 + i * 65, 88, { r: 6, k: INKT }]]), ...rij(3, i => ['t' + i, T(115 + i * 65, 178, String(i + 1), { m: 18 })]) }],
  ['Op een knoop is de kans nul. Je vindt het deeltje links of rechts ervan, nooit precies daar.', { g: K(50, 140, 260, u => 90 * sin(4 * pi * u) ** 2, { k: B, vul: '#d5e5fa', n: 160 }), ...rij(3, i => ['k' + i, ['bol', 115 + i * 65, 140, { r: 6, k: INKT }]]) }], S);
const kans = (n, m = {}) => ({ g: K(50, 150, 260, u => 95 * sin(n * pi * u) ** 2, { k: B, vul: '#d5e5fa', n: Math.max(120, n * 9), d: n > 10 ? 1.5 : 3 }), t: T(180, 186, 'n = ' + n, { m: 18 }), ...m });
film('qu-buiken', 'De kans in een put bij n is 2, 8 en 30. Bij grote n liggen de buiken zo dicht op elkaar dat het overal gelijk lijkt.', 200, wanden(50, 260, 150, 125),
  ['Bij n = 2 zie je twee losse buiken.', kans(2)], ['Bij n = 8 liggen ze dichter op elkaar.', kans(8)], ['Bij n = 30 zie je ze bijna niet meer los. Gemiddeld is de kans overal gelijk, net als bij een stuiterend balletje.', kans(30, { l: L(50, 102.5, 260, 0, { k: VAK, d: 3 }) })], S);
film('qu-breed', 'In een smalle put past een korte golf en is de energie hoog. In een drie keer zo brede put is de energie negen keer zo klein.', 215, {},
  ['Een smalle put. Er past alleen een korte golf. Dat geeft veel energie.', { ...wanden(60, 60, 170, 150), g: staand(1, 60, 60, 100, 34), s: ['staaf', 310, 170, { h: 135, b: 40, t: 'E₁', k: VAK }] }],
  ['Maak de put drie keer zo breed. Er past een drie keer zo lange golf.', { ...wanden(40, 180, 170, 150), g: staand(1, 40, 180, 100, 34) }],
  ['De energie is dan 3² = 9 keer zo klein. Net als een lange snaar: een lage toon.', { ...wanden(40, 180, 170, 150), g: staand(1, 40, 180, 100, 34), s: ['staaf', 310, 170, { h: 15, b: 40, t: 'E₁', k: VAK }] }], S);
const lad = (sch, n) => rij(n, i => ['r' + i, L(110, 185 - (i + 1) ** 2 * sch, 140, 0, { d: 3, k: B })]);
film('qu-helling', 'Maak de put steeds breder. De treden komen steeds dichter bij elkaar, tot de trap een helling lijkt.', 210, { l: L(110, 190, 140, 0, { d: 2 }) },
  ['Een smalle put. De treden liggen ver uit elkaar.', { ...lad(17, 3), t: T(180, 24, 'smalle put', { m: 17 }) }],
  ['Een bredere put. De treden liggen dichter bij elkaar.', { ...lad(4, 6), t: T(180, 24, 'bredere put', { m: 17 }) }],
  ['Een heel brede put. Je ziet de treden niet meer los: het lijkt een helling. Daarom merk je er normaal niets van.', { v: ['blok', 180, 112, { b: 140, h: 150, k: BLAUW, rond: 0 }], ...rij(24, i => ['q' + i, L(110, 187 - i * 6.5, 140, 0, { d: 1.2, k: B })]), t: T(180, 24, 'put van een millimeter', { m: 17 }) }], S);
/* ---------- Orbitalen ---------- */
film('qu-dart', 'Een dartbord na een avond gooien. Rond de roos zitten de meeste gaatjes.', 195, {},
  ['Eén worp, één gaatje. Eén meting, één stip.', { d: ['dart', 180, 95, { n: 1 }] }], ['Veel worpen. Rond de roos zitten de meeste gaatjes.', { d: ['dart', 180, 95, { n: 130 }] }],
  ['De elektronenwolk is net zo gemaakt: duizenden metingen aan steeds een nieuw, gelijk atoom.', { d: ['dart', 90, 95, { n: 130 }], w: ['atoomwolk', 270, 95, { n: 420, a: 24 }] }], S);
film('qu-bohr', 'Links het oude beeld van Bohr met een elektron op een cirkel. Rechts de wolk zonder baan.', 205, {},
  ['Bohr, 1913: het elektron draait op een cirkel om de kern. De energieën kloppen.', { a: ['draai', 95, 95, { r: 60, v: 2 }], t: T(95, 184, 'baan', { m: 17 }) }],
  ['Maar op een baan heeft het elektron steeds een plaats én een snelheid. Dat kan niet.', { a: ['draai', 95, 95, { r: 60, v: 2 }], x: ['oordeel', 95, 178, { ja: 0 }] }],
  ['In het echte 1s-orbitaal draait het elektron niet rond. De wolk is een bol, in alle richtingen gelijk.', { a: ['draai', 95, 95, { r: 60, v: 2 }], x: ['oordeel', 95, 178, { ja: 0 }], w: ['atoomwolk', 265, 95, { n: 420, a: 26 }], t: T(265, 184, 'orbitaal', { m: 17 }) }], S);
film('qu-halter', 'Een p-orbitaal met twee lobben. Precies ertussen ligt een plat vlak waar je het elektron nooit vindt.', 215, {},
  ['Een p-orbitaal lijkt op een halter: twee lobben met de kern ertussen.', { h: ['halter', 180, 105, {}] }],
  ['Precies tussen de lobben ligt het knoopvlak. Daar vind je het elektron nooit.', { h: ['halter', 180, 105, {}], v: ['pad', 180, 105, { d: 'M-110 14L-70 -14H110L70 14z', k: GEEL, r: '#8a5a00' }], t: T(296, 82, 'knoopvlak', { m: 16 }) }],
  ['Plus en min zijn geen ladingen. Het is als de berg en het dal van een golf. De kans is boven en onder gelijk.', { h: ['halter', 180, 105, { teken: 1 }] }], S);
const bind = (t2, m) => ({ k1: ['bol', 120, 120, { r: 7, k: INKT }], k2: ['bol', 240, 120, { r: 7, k: INKT }], a: K(20, 120, 320, u => 60 * Math.exp(-Math.abs(u - .3125) * 7.5), { d: 2, streep: 1 }), b: K(20, 120, 320, u => t2 * 60 * Math.exp(-Math.abs(u - .6875) * 7.5), { d: 2, streep: 1, k: B }), ...m });
film('qu-binding', 'Twee orbitalen met hetzelfde teken versterken elkaar tussen de kernen. Met tegengesteld teken ontstaat daar een knoop.', 215, {},
  ['Twee atomen komen dicht bij elkaar. Hun golven overlappen.', bind(1, {})],
  ['Zelfde teken: tussen de kernen wordt de golf sterker. Extra kans daar trekt de kernen samen: een binding.', bind(1, { s: K(20, 120, 320, u => 60 * (Math.exp(-Math.abs(u - .3125) * 7.5) + Math.exp(-Math.abs(u - .6875) * 7.5)), { k: INKT, vul: '#fde9df' }), t: T(180, 200, 'binding', { m: 18 }) })],
  ['Tegengesteld teken: precies in het midden wordt het nul. Een knoop, geen binding.', bind(-1, { s: K(20, 120, 320, u => 60 * (Math.exp(-Math.abs(u - .3125) * 7.5) - Math.exp(-Math.abs(u - .6875) * 7.5)), { k: INKT }), q: ['bol', 180, 120, { r: 9, k: 'none' }], t: T(180, 204, 'geen binding', { m: 18 }) })], S);
film('qu-ui', 'Een 2s-orbitaal als een ui: een kleine bol, een lege laag en een dikke schil eromheen.', 215, {},
  ['Zie het 2s-orbitaal als een ui, doorgesneden. In het midden een kleine bol.', { b: ['ring', 180, 105, { r: 22, vul: VAK }] }],
  ['Daaromheen een lege laag. Daar is Ψ nul: de radiale knoop.', { b: ['ring', 180, 105, { r: 22, vul: VAK }], k: ['ring', 180, 105, { r: 34, streep: 1, d: 3 }], t: T(300, 60, 'knoop', { m: 17 }), p: P(270, 62, -62, 24) }],
  ['En daarbuiten een dikke schil. Binnen en buiten de knoop heeft Ψ een ander teken.', { s: ['ring', 180, 105, { r: 70, d: 48, k: BLAUW }], b: ['ring', 180, 105, { r: 22, vul: VAK }], k: ['ring', 180, 105, { r: 34, streep: 1, d: 3 }] }], S);
film('qu-tweeknopen', 'Een 3s, een 3p en een 3d-orbitaal. Ze zien er anders uit, maar hebben alle drie twee knopen.', 205, {},
  ['3s: twee bolvormige knopen (stippellijnen).', { a: ['ring', 70, 90, { r: 52, vul: '#e4eefb', k: B }], a1: ['ring', 70, 90, { r: 16, streep: 1 }], a2: ['ring', 70, 90, { r: 34, streep: 1 }], ta: T(70, 176, '3s: 2 + 0', { m: 16 }) }],
  ['3p: één bol en één vlak.', { a: ['ring', 70, 90, { r: 52, vul: '#e4eefb', k: B }], a1: ['ring', 70, 90, { r: 16, streep: 1 }], a2: ['ring', 70, 90, { r: 34, streep: 1 }], ta: T(70, 176, '3s: 2 + 0', { m: 16 }), b: ['halter', 180, 90, {}], b1: ['ring', 180, 90, { r: 34, streep: 1 }], b2: L(136, 90, 88, 0, { streep: 1 }), tb: T(180, 190, '3p: 1 + 1', { m: 16 }) }],
  ['3d: twee vlakken. Alle drie samen dus twee knopen. In waterstof hebben ze dezelfde energie.', { a: ['ring', 70, 90, { r: 52, vul: '#e4eefb', k: B }], a1: ['ring', 70, 90, { r: 16, streep: 1 }], a2: ['ring', 70, 90, { r: 34, streep: 1 }], ta: T(70, 176, '3s: 2 + 0', { m: 16 }), b: ['halter', 180, 90, {}], b1: ['ring', 180, 90, { r: 34, streep: 1 }], b2: L(136, 90, 88, 0, { streep: 1 }), tb: T(180, 190, '3p: 1 + 1', { m: 16 }), c: ['pad', 290, 90, { d: 'M0 0C-14 -20 -14 -48 0 -52C14 -48 14 -20 0 0zM0 0C-14 20 -14 48 0 52C14 48 14 20 0 0zM0 0C-20 -14 -48 -14 -52 0C-48 14 -20 14 0 0zM0 0C20 -14 48 -14 52 0C48 14 20 14 0 0z', k: BLAUW }], c1: L(254, 54, 72, 72, { streep: 1 }), c2: L(326, 54, -72, 72, { streep: 1 }), tc: T(290, 176, '3d: 0 + 2', { m: 16 }) }], S);
film('qu-schil', 'De kans om het elektron op een afstand te vinden. De top ligt bij 0,053 nanometer, waar Bohr zijn baan tekende.', 210, { ...assen(40, 170, 290, 150, 'afstand r', 'P(r)') },
  ['Dicht bij de kern is er weinig ruimte: een klein schilletje. De kans is daar klein.', { c: K(40, 170, 270, u => 3200 * (u * 5) ** 2 * Math.exp(-2 * u * 5) / 3.79, { k: B, vul: '#e4eefb' }), p: ['bol', 50, 160, { r: 5, k: VAK }] }],
  ['De top ligt precies bij a₀ = 0,053 nm. Daar tekende Bohr zijn baan.', { c: K(40, 170, 270, u => 3200 * (u * 5) ** 2 * Math.exp(-2 * u * 5) / 3.79, { k: B, vul: '#e4eefb' }), l: L(94, 40, 0, 130, { streep: 1 }), t: T(104, 192, 'a₀', { m: 17 }) }],
  ['Maar het elektron draait daar niet rond. Het kan ook dichterbij of verder weg zijn.', { c: K(40, 170, 270, u => 3200 * (u * 5) ** 2 * Math.exp(-2 * u * 5) / 3.79, { k: B, vul: '#e4eefb' }), l: L(94, 40, 0, 130, { streep: 1 }), t: T(104, 192, 'a₀', { m: 17 }), w: ['atoomwolk', 270, 80, { n: 260, a: 18, g: 1.5 }] }], S);
/* ---------- Quantumgetallen ---------- */
const etage = n => rij(n, i => ['e' + i, ['blok', 60, 170 - i * 40, { b: 60, h: 36, k: GRIJS, rond: 0, t: 'n = ' + (i + 1), m: 15 }]]), kamer = n => Object.fromEntries(Array.from({ length: n }, (_, i) => Array.from({ length: i + 1 }, (_, j) => ['k' + i + j, ['blok', 122 + j * 60, 170 - i * 40, { b: 56, h: 36, k: [VAK, BLAUW, GEEL, GROEN][j], rond: 0, t: (i + 1) + 'spdf'[j], m: 17 }]])).flat());
film('qu-flat', 'Een flat. Op verdieping 1 is er één soort kamer, op verdieping 2 twee soorten, op verdieping 4 vier soorten.', 200, {},
  ['Het getal n is de verdieping. Op verdieping 1 is er één soort kamer: 1s.', { ...etage(1), ...kamer(1) }],
  ['Op verdieping 2 zijn er twee soorten: 2s en 2p.', { ...etage(2), ...kamer(2) }],
  ['Zo gaat het door. Verdieping 4 heeft vier soorten: s, p, d en f. Een 2d-kamer bestaat niet.', { ...etage(4), ...kamer(4) }], S);
const hok = (n, vol) => ({ ...rij(n, i => ['h' + i, ['blok', 180 + (i - (n - 1) / 2) * 76, 90, { b: 70, h: 56, k: WIT, rond: 0 }]]), ...rij(n, i => ['m' + i, T(180 + (i - (n - 1) / 2) * 76, 142, ['−1', '0', '+1'][i], { m: 18 })]), ...rij(vol, i => { const x = 180 + (Math.floor(i / 2) - (n - 1) / 2) * 76, op = i % 2 === 0; return ['p' + i, P(x + (op ? -13 : 13), op ? 110 : 70, 0, op ? -40 : 40, { k: op ? '#c2410c' : B })]; }) });
film('qu-kamers', 'Drie p-kamers naast elkaar. In elke kamer passen twee elektronen, één met pijltje omhoog en één omlaag. Samen zes.', 195, {},
  ['Bij l = 1 zijn er drie kamers: mₗ = −1, 0 en +1. Ze verschillen alleen in richting.', { ...hok(3, 0) }],
  ['In elke kamer zijn twee plekken: spin omhoog en spin omlaag.', { ...hok(3, 2) }],
  ['Samen 3 × 2 = 6 plekken. Daarom is het p-blok zes kolommen breed.', { ...hok(3, 6), t: T(180, 180, '3 × 2 = 6', { m: 20 }) }], S);
film('qu-stern', 'Een bundel zilveratomen gaat door een magneetveld en splitst in precies twee delen.', 205, { m1: ['pad', 170, 52, { d: 'M-50 -34H50V0L0 20L-50 0z', k: VAK }], m2: ['blok', 170, 156, { b: 100, h: 36, k: BLAUW, rond: 0 }], s: L(326, 20, 0, 160, { d: 6 }), o: ['blok', 28, 104, { b: 34, h: 30, k: GRIJS }] },
  ['Zilveratomen vliegen door een ongelijkmatig magneetveld.', { a: L(46, 104, 90, 0, { d: 3 }), ...rij(3, i => ['z' + i, ['bol', 60 + i * 30, 104, { r: 6, k: WIT }]]) }],
  ['Gewone magneetjes in willekeurige richtingen zouden een brede veeg geven.', { a: L(46, 104, 90, 0, { d: 3 }), v: ['pad', 0, 0, { d: 'M136 104Q230 100 322 64V144Q230 108 136 104z', k: GRIJS }], x: ['oordeel', 270, 40, { ja: 0 }] }],
  ['Maar je ziet precies twee vlekken. De spin kent maar twee standen.', { a: L(46, 104, 90, 0, { d: 3 }), b: ['pad', 0, 0, { d: 'M136 104Q230 100 322 66', b: 3 }], c: ['pad', 0, 0, { d: 'M136 104Q230 108 322 142', b: 3 }], p: ['bol', 322, 66, { r: 7, k: VAK }], q: ['bol', 322, 142, { r: 7, k: VAK }] }], S);
const H = n => 13.6 / n / n;
film('qu-kruipen', 'Energieniveaus van waterstof bij −13,6, −3,4, −1,5 en −0,85 elektronvolt. Naar boven kruipen ze steeds dichter bij nul.', 215, { nul: L(60, 26, 200, 0, { streep: 1 }), tn: T(268, 31, '0: los', { a: 'start', m: 15 }) },
  ['Nul betekent: het elektron is los en staat stil. Vastzitten is dus een negatief getal.', { p: P(160, 190, 0, -156) }],
  ['Op n = 1 zit het elektron het stevigst: −13,6 eV.', { l1: L(60, 26 + H(1) * 12, 200, 0, { d: 4, k: B }), t1: T(268, 31 + H(1) * 12, '−13,6 eV', { a: 'start', m: 15 }) }],
  ['Bij grotere n deel je door n². De niveaus kruipen steeds dichter naar nul.', { ...rij(6, i => ['l' + (i + 1), L(60, 26 + H(i + 1) * 12, 200, 0, { d: i > 2 ? 2 : 4, k: B })]), t1: T(268, 31 + H(1) * 12, '−13,6 eV', { a: 'start', m: 15 }), t2: T(268, 31 + H(2) * 12, '−3,4 eV', { a: 'start', m: 15 }) }], S);
film('qu-helium', 'Een waterstofatoom en een heliumion met elk één elektron. Bij helium zit het elektron vier keer zo stevig vast.', 210, {},
  ['Waterstof: één proton trekt aan één elektron. Losmaken kost 13,6 eV.', { a: ['atoomwolk', 95, 80, { n: 240, a: 26 }], s: ['staaf', 95, 190, { h: 14, b: 60, k: VAK }], t: T(170, 190, '13,6 eV', { a: 'start', m: 16 }), n: T(30, 30, 'H', { m: 20 }) }],
  ['He⁺ heeft ook één elektron, maar twee protonen. De wolk zit dichter om de kern.', { a: ['atoomwolk', 95, 80, { n: 240, a: 26 }], b: ['atoomwolk', 265, 80, { n: 240, a: 13 }], n: T(30, 30, 'H', { m: 20 }), m: T(212, 30, 'He⁺', { m: 20 }) }],
  ['Losmaken kost 2² = 4 keer zoveel: 4 × 13,6 = 54,4 eV.', { a: ['atoomwolk', 95, 70, { n: 240, a: 22 }], b: ['atoomwolk', 265, 70, { n: 240, a: 11 }], n: T(30, 30, 'H', { m: 20 }), m: T(212, 30, 'He⁺', { m: 20 }), s: ['staaf', 95, 190, { h: 14, b: 60, k: VAK }], q: ['staaf', 265, 190, { h: 56, b: 60, k: VAK }], t: T(95, 206, '13,6 eV', { m: 15 }), u: T(265, 206, '54,4 eV', { m: 15 }) }], S);
film('qu-scherm', 'Een heliumatoom met een elektron binnen en een elektron buiten. Het binnenste schermt een deel van de kernlading af.', 210, { k: ['bol', 120, 100, { r: 15, k: VAK, t: '2+' }] },
  ['De kern trekt aan het buitenste elektron met lading 2+.', { b: ['bol', 280, 100, { r: 9, k: BLAUW, t: '−' }], p: P(266, 100, -90, 0, { b: 6 }) }],
  ['Zit er een elektron tussen, dan schermt dat een deel af. En de twee elektronen stoten elkaar af.', { b: ['bol', 280, 100, { r: 9, k: BLAUW, t: '−' }], a: ['ring', 120, 100, { r: 44, vul: 'none', streep: 1 }], e: ['bol', 164, 100, { r: 9, k: BLAUW, t: '−' }], p: P(266, 100, -44, 0, { b: 3 }) }],
  ['Een s-elektron komt ook binnen de afscherming en voelt daar meer lading. Een p-elektron blijft er meer buiten.', { a: ['ring', 120, 100, { r: 44, vul: 'none', streep: 1 }], e: ['bol', 164, 100, { r: 9, k: BLAUW, t: '−' }], s: ['ring', 120, 100, { r: 86, k: B }], q: P(196, 60, -52, 28), t: T(120, 206, 's komt binnen', { m: 16 }), h: ['halter', 290, 100, {}], u: T(284, 206, 'p blijft buiten', { m: 16 }) }], S);
const orde = ['1s', '2s', '2p', '3s', '3p', '4s', '3d', '4p'], hoog = [180, 146, 134, 108, 98, 80, 70, 58];
film('qu-vullen', 'Orbitalen op volgorde van energie. Ze worden van onder naar boven gevuld. 4s komt vóór 3d.', 205, { p: P(40, 190, 0, -160, { k: INKT }), e: T(40, 20, 'energie', { m: 15 }) },
  ['Vul van onder naar boven: eerst 1s, dan 2s, dan 2p.', { ...rij(3, i => ['l' + i, L(80 + i * 32, hoog[i], 28, 0, { d: 4, k: B })]), ...rij(3, i => ['t' + i, T(94 + i * 32, hoog[i] - 7, orde[i], { m: 15 })]) }],
  ['Dan 3s en 3p.', { ...rij(5, i => ['l' + i, L(80 + i * 32, hoog[i], 28, 0, { d: 4, k: B })]), ...rij(5, i => ['t' + i, T(94 + i * 32, hoog[i] - 7, orde[i], { m: 15 })]) }],
  ['Nu komt 4s, nog vóór 3d. Deze volgorde bepaalt de vorm van het periodiek systeem.', { ...rij(8, i => ['l' + i, L(80 + i * 32, hoog[i], 28, 0, { d: 4, k: i === 5 ? '#c2410c' : B })]), ...rij(8, i => ['t' + i, T(94 + i * 32, hoog[i] - 7, orde[i], { m: 15 })]) }], S);
const bolwolk = (x, m = {}) => ['ring', x, 90, { r: 44, vul: '#e4eefb', k: B, ...m }];
film('qu-knopentellen', 'Bij n = 1 is er geen knoop, bij n = 2 precies één. Een vlak door de kern bestaat dus pas vanaf n = 2.', 200, {},
  ['Bij n = 1 zijn er 0 knopen. Er is dus geen vlak. Alleen een bol: 1s.', { a: bolwolk(60), ta: T(60, 184, 'n = 1', { m: 17 }) }],
  ['Bij n = 2 is er één knoop. Dat kan een bol zijn (2s) of een vlak door de kern (2p).', { a: bolwolk(60), ta: T(60, 184, 'n = 1', { m: 17 }), b: bolwolk(180), b1: ['ring', 180, 90, { r: 20, streep: 1 }], c: ['halter', 290, 90, {}], c1: L(250, 90, 80, 0, { streep: 1 }), tb: T(236, 184, 'n = 2', { m: 17 }) }],
  ['l telt de vlakken. Je hebt nooit meer vlakken dan knopen: l is hoogstens n − 1.', { a: bolwolk(60), ta: T(60, 184, 'l = 0', { m: 17 }), b: bolwolk(180), b1: ['ring', 180, 90, { r: 20, streep: 1 }], tb: T(180, 184, 'l = 0', { m: 17 }), c: ['halter', 290, 90, {}], c1: L(250, 90, 80, 0, { streep: 1 }), tc: T(290, 184, 'l = 1', { m: 17 }) }], S);
/* ---------- Foto-elektrisch effect en golflengte van een deeltje ---------- */
const KUIL = 'M0 0H70Q84 0 90 40T120 80H150Q174 80 180 40T200 0H300';
/* Bal in een kuil: e = hoogte van de sprong; boven 80 gaat hij eruit. */
const kuilbal = r => { const u = (klok.s * .45) % 1, uit = r.e > 80, x = uit && u > .35 ? 135 + (u - .35) * 230 : 135, y = uit ? (u < .35 ? 70 - 90 * u / .35 : -20 + (u > .5 ? 10 : 0)) : 70 - r.e * Math.max(0, sin(u * pi * 2)); return `<path d="${KUIL}V110H0z" fill="${GRIJS}" ${RAND}/><circle cx="${f(x)}" cy="${f(y)}" r="10" fill="${BLAUW}" ${RAND}/>`; };
const munt = r => { const u = (klok.s * .5) % 1, x = u < .5 ? -70 + 128 * u / .5 : r.past ? 58 : 58 - 128 * (u - .5) / .5, y = r.past && u >= .5 ? 80 * (u - .5) : u >= .5 ? 60 * (u - .5) : 0; return r.past && u > .72 ? '' : `<circle cx="${f(x)}" cy="${f(y)}" r="${r.r}" fill="${GEEL}" ${RAND}/><text x="${f(x)}" y="${f(y + 5)}" text-anchor="middle" font-size="14" font-weight="700" fill="${INKT}">${r.t}</text>`; };
const helling = r => { const u = (klok.s * .35) % 1, top = r.v, s = r.v >= r.h + 1 ? (u < .5 ? u * 2 : 1) : 1 - Math.abs(2 * u - 1), q = r.v >= r.h + 1 ? s : s * top / r.h, x = 40 + 170 * q, y = -r.h * q, door = r.v >= r.h + 1 && u > .5 ? (u - .5) * 120 : 0; return `<path d="M0 0H40L210 ${-r.h}H280V0z" fill="${GRIJS}" ${RAND}/><circle cx="${f(x + door - 4)}" cy="${f(y - 10)}" r="9" fill="${BLAUW}" ${RAND}/>`; };
/* Rooster van draden onder hoek a met twee vlekken; samen vormen de hoeken een ring. */
const korrels = r => Array.from({ length: Math.round(r.n) }, (_, i) => { const a = i * pi / r.n; return [0, pi].map(b => `<circle cx="${f(r.r * cos(a + b))}" cy="${f(r.r * sin(a + b))}" r="4" fill="${VAK}"/>`).join(''); }).join('') + `<circle r="7" fill="${VAK}"/>`;
Object.assign(S.soorten, { kuilbal, munt, helling, korrels });
film('qu-kuil', 'Een bal in een kuil. Een kleine schop is niet genoeg, een harde schop wel.', 190, {},
  ['Een kleine schop. De bal valt steeds terug in de kuil.', { b: ['kuilbal', 30, 60, { e: 45 }], t: T(180, 34, 'te weinig energie') }],
  ['Een harde schop. De bal komt eruit en rolt nog door.', { b: ['kuilbal', 30, 60, { e: 100 }], t: T(180, 24, 'genoeg energie') }], S);
const AUT = { a: ['pad', 190, 40, { d: 'M0 0H100V120H0z', k: BLAUW }], g: ['pad', 192, 72, { d: 'M0 0V30', r: INKT, b: 6 }], o: ['pad', 215, 128, { d: 'M0 0H56V20H0z', k: WIT }] };
film('qu-automaat', 'Munten van 50 cent rollen terug uit een automaat. Een munt van 2 euro past.', 190, AUT,
  ['Een munt van 50 cent rolt terug. Hoeveel je er ook in gooit, de automaat telt ze niet op.', { m: ['munt', 130, 87, { r: 17, t: '50c' }] }],
  ['Eén munt van 2 euro is genoeg. Meteen komt er iets uit.', { m: ['munt', 130, 87, { r: 19, t: '€2', past: 1 }], u: ['bol', 243, 138, { r: 7, k: GROEN }] }], S);
film('qu-helling', 'Een bal rolt een helling op. Bij een lage helling haalt hij de top, bij een hoge keert hij om.', 190, {},
  ['Een lage helling. De bal haalt de top.', { h: ['helling', 40, 170, { h: 40, v: 80 }], t: T(180, 30, 'lage remspanning') }],
  ['Een hoge helling. De bal keert om. Precies hier tussenin lees je zijn energie af.', { h: ['helling', 40, 170, { h: 110, v: 80 }], t: T(150, 30, 'hoge remspanning') }], S);
film('qu-impulsgolf', 'Een elektron met weinig impuls heeft een lange golf. Met veel impuls is de golf kort.', 190, {},
  ['Langzaam elektron: kleine impuls, lange golf.', { e: ['bol', 60, 60, { r: 8, k: BLAUW }], p: P(74, 60, 50, 0), t: T(200, 65, 'kleine p'), g: K(40, 135, 280, (u, t) => 24 * sin(u * 12.6 - t * 2)) }],
  ['Snel elektron: impuls 3 keer zo groot, golf 3 keer zo kort.', { e: ['bol', 60, 60, { r: 8, k: BLAUW }], p: P(74, 60, 150, 0), t: T(280, 65, 'grote p'), g: K(40, 135, 280, (u, t) => 24 * sin(u * 37.7 - t * 6)) }], S);
film('qu-korrels', 'Eén korrel geeft twee vlekken naast het midden. Veel korrels onder alle hoeken geven samen een ring.', 200, {},
  ['Eén korrel buigt de golf af naar twee plekken.', { k: ['korrels', 180, 95, { n: 1, r: 66 }], t: T(180, 190, '1 korrel') }],
  ['Zes korrels, elk onder een andere hoek.', { k: ['korrels', 180, 95, { n: 6, r: 66 }], t: T(180, 190, '6 korrels') }],
  ['Heel veel korrels: de vlekken vormen een ring.', { k: ['korrels', 180, 95, { n: 48, r: 66 }], t: T(180, 190, 'heel veel korrels') }], S);
film('qu-detail', 'Een lange golf loopt over kleine bobbels heen. Een korte golf kan ze wel onderscheiden.', 190, { ...rij(7, i => ['b' + i, ['bol', 60 + i * 40, 160, { r: 12, k: GRIJS }]]) },
  ['Zichtbaar licht: de golf is veel langer dan de bobbels. Je ziet ze niet apart.', { g: K(40, 80, 280, (u, t) => 34 * sin(u * 6.3 - t * 2)), t: T(180, 24, 'lange golf') }],
  ['Elektronen: de golf is korter dan de bobbels. Nu zie je ze wel.', { g: K(40, 80, 280, (u, t) => 26 * sin(u * 82 - t * 7), { n: 200, d: 2 }), t: T(180, 24, 'korte golf') }], S);
