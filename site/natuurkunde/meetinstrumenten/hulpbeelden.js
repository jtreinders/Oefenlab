/* Animaties onder de hulpknoppen van Meetinstrumenten (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in ../hulpbouw.js. */
import { film, rij, letter, INKT, VAK, BLAUW, GRIJS, WIT, GEEL, f } from '../hulpbouw.js';
const T = (x, y, t, r = {}) => ['tekst', x, y, { t, ...r }], P = (x, y, dx, dy) => ['pijl', x, y, { dx, dy }], R = `stroke="${INKT}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"`;
/* Klok met één wijzer: u = deel van de cirkel. vol = 1 kleurt de hele cirkel. */
const wijzer = r => { const h = r.u * 2 * Math.PI, g = r.r || 34, u = Math.min(r.u, .9999); return `<circle r="${g}" fill="#fff" ${R}/>${u > .001 ? `<path d="M0 0V${-g}A${g} ${g} 0 ${u > .5 ? 1 : 0} 1 ${f(g * Math.sin(u * 2 * Math.PI))} ${f(-g * Math.cos(u * 2 * Math.PI))}z" fill="${VAK}"/>` : ''}<circle r="${g}" fill="none" ${R}/>${r.t ? letter(0, 5, r.t, 17) : `<path d="M0 0L${f(.8 * g * Math.sin(h))} ${f(-.8 * g * Math.cos(h))}" ${R}/>`}`; };
/* Digitale weegschaal, bovenkant van het plateau op (0,0). */
const weeg = r => `<rect x="-62" y="0" width="124" height="7" rx="3" fill="${GRIJS}" ${R}/><path d="M-50 7h100l12 38h-124z" fill="${WIT}" ${R}/><rect x="-42" y="14" width="84" height="24" rx="3" fill="#dcefdc" ${R}/>${letter(0, 32, `${(+r.g).toFixed(r.d ?? 0).replace('.', ',')} g`, 17)}`;
/* Schaal van een maatcilinder: van a tot b in n stukjes, h hoog, breed b2; peil = 0..1. */
const cil = r => `<path d="M${-r.b / 2} ${-r.h - 14}V0H${r.b / 2}V${-r.h - 14}" fill="none" ${R}/><rect x="${-r.b / 2 + 1}" y="${f(-r.h * r.peil)}" width="${r.b - 2}" height="${f(r.h * r.peil)}" fill="${BLAUW}" fill-opacity=".8"/>${Array.from({ length: r.n + 1 }, (_, i) => { const y = -r.h * i / r.n, groot = i % r.per === 0; return `<path d="M${r.b / 2} ${f(y)}h${groot ? -r.b * .5 : -r.b * .28}" ${R}/>${groot ? letter(r.b / 2 + 6, y + 5, String(r.van + i * r.stap), 14, INKT, 'start') : ''}`; }).join('')}`;
const S = { soorten: { wijzer, weeg, cil } };

film('mi-twaalf', 'Het duurt nog 12. Twaalf wat? Met grootheid, meetwaarde en eenheid is het duidelijk.', 180, {},
  ['“Het duurt nog 12.” Twaalf wat? Zo weet je niets.', { a: ['persoon', 60, 140, { g: 1.4 }], b: ['blok', 200, 70, { b: 150, h: 50, k: WIT, rond: 14, t: 'nog 12', m: 20 }], q: T(310, 80, '?', { m: 34 }) }],
  ['Seconden, minuten of dagen? Dat scheelt nogal. Het woordje erachter is de eenheid.', { a: ['persoon', 60, 140, { g: 1.4 }], e1: ['blok', 200, 36, { b: 150, h: 34, k: WIT, rond: 14, t: '12 seconden' }], e2: ['blok', 200, 78, { b: 150, h: 34, k: VAK, rond: 14, t: '12 minuten' }], e3: ['blok', 200, 120, { b: 150, h: 34, k: WIT, rond: 14, t: '12 dagen' }] }],
  ['Een meting heeft dus drie delen: wat je meet, hoeveel, en waarin.', { a: ['blok', 80, 60, { b: 90, h: 44, k: GEEL, t: 'tijd', m: 20 }], is: T(144, 68, '=', { m: 22 }), b: ['blok', 200, 60, { b: 70, h: 44, k: VAK, t: '12', m: 20 }], c: ['blok', 290, 60, { b: 80, h: 44, k: BLAUW, t: 'min', m: 20 }], ta: T(80, 110, 'grootheid', { m: 14 }), tb: T(192, 110, 'meetwaarde', { m: 14 }), tc: T(290, 110, 'eenheid', { m: 14 }) }], S);
film('mi-maan', 'Op aarde en op de maan is de massa 50 kilogram. Het gewicht is op de maan veel kleiner.', 220, { ga: ['lijn', 20, 170, { dx: 145, dy: 0, d: 4 }], gm: ['lijn', 195, 170, { dx: 145, dy: 0, d: 4 }], ta: T(92, 196, 'aarde'), tm: T(268, 196, 'maan') },
  ['Je springt op aarde en op de maan even hard. Op de maan kom je veel hoger.', { a: ['persoon', 92, 156, { arm: 150, arm2: -150 }], m: ['persoon', 268, 84, { arm: 150, arm2: -150, k: BLAUW }] }],
  ['Er is nog evenveel van jou. Je massa is op allebei de plekken 50 kg.', { a: ['persoon', 92, 170, {}], m: ['persoon', 268, 170, { k: BLAUW }], ka: T(92, 90, '50 kg', { m: 18 }), km: T(268, 90, '50 kg', { m: 18 }) }],
  ['De maan trekt minder hard aan je. Je drukt dus minder hard op de grond: je gewicht is kleiner.', { a: ['persoon', 60, 170, {}], m: ['persoon', 236, 170, { k: BLAUW }], pa: P(104, 72, 0, 84), pm: P(280, 140, 0, 16), ka: T(120, 60, '500 N', { m: 18 }), km: T(290, 126, '80 N', { m: 18 }) }], S);
film('mi-melk', 'Een pak melk van 1 liter is 1000 milliliter. Een theelepel is 5 milliliter.', 190, {},
  ['In een pak melk zit 1 liter.', { p: ['pad', 100, 160, { d: 'M-32 0V-96L-20 -120H20L32 -96V0zM-32 -96H32', k: WIT }], t: T(100, 110, '1 L', { m: 20 }) }],
  ['Dat is 1000 milliliter. Een milliliter is dus heel klein.', { p: ['pad', 100, 160, { d: 'M-32 0V-96L-20 -120H20L32 -96V0zM-32 -96H32', k: WIT }], t: T(100, 110, '1 L', { m: 20 }), u: T(180, 114, '= 1000 mL', { m: 20, a: 'start' }) }],
  ['Op een theelepel past 5 mL. Je haalt dus 1000 : 5 = 200 lepels uit één pak.', { p: ['pad', 100, 160, { d: 'M-32 0V-96L-20 -120H20L32 -96V0zM-32 -96H32', k: WIT }], t: T(100, 110, '1 L', { m: 20 }), l: ['pad', 200, 110, { d: 'M0 0q0 -12 20 -12t20 10h80v5H40q-4 9 -20 9T0 0z', k: GRIJS }], u: T(250, 80, '5 mL', { m: 18 }), v: T(250, 156, '200 lepels', { m: 18 }) }], S);
film('mi-komma', '7,5 gram is zeven blokjes en een half. 75 gram is tien keer zoveel.', 200, {},
  ['7,5 gram: zeven hele blokjes van 1 gram en een half blokje.', { ...rij(7, i => ['b' + i, ['blok', 40 + i * 18, 100, { b: 16, h: 16, k: VAK, rond: 2 }]]), h: ['blok', 162, 100, { b: 8, h: 16, k: VAK, rond: 1 }], t: T(96, 140, '7,5 g', { m: 20 }) }],
  ['Vergeet je de komma, dan staat er 75 gram. Dat is tien keer zoveel!', { ...rij(7, i => ['b' + i, ['blok', 40 + i * 18, 100, { b: 16, h: 16, k: VAK, rond: 2 }]]), h: ['blok', 162, 100, { b: 8, h: 16, k: VAK, rond: 1 }], t: T(96, 140, '7,5 g', { m: 20 }), ...rij(75, i => ['c' + i, ['blok', 212 + (i % 10) * 13, 160 - Math.floor(i / 10) * 13, { b: 12, h: 12, k: BLAUW, rond: 1 }]]), u: T(270, 48, '75 g', { m: 20 }) }],
  ['Een punt op het scherm betekent hetzelfde als een komma. 7.5 schrijf je op als 7,5.', { a: ['blok', 100, 90, { b: 100, h: 50, k: '#dcefdc', t: '7.5 g', m: 24 }], p: P(166, 90, 40, 0), b: ['blok', 270, 90, { b: 100, h: 50, k: WIT, t: '7,5 g', m: 24 }] }], S);
const rond = (n, u) => ({ ...rij(4, i => ['w' + i, ['wijzer', 46 + i * 66, 76, { r: 26, u: i < n ? 1 : 0, t: i < n ? '60' : '' }]]), v: ['wijzer', 316, 76, { r: 26, u }] });
film('mi-rondes', 'Vier rondes van 60 seconden en nog 20 seconden. Samen 260 seconden.', 170, {},
  ['De stopwatch staat op 04:20,0. De 4 betekent: vier hele rondes van 60 seconden.', { ...rond(4, 0), t: T(150, 140, '4 × 60 = 240 s', { m: 20 }) }],
  ['Daarna loopt hij nog 20 seconden verder. Dat is een derde van een ronde.', { ...rond(4, 1 / 3), t: T(150, 140, '4 × 60 = 240 s', { m: 20 }), u: T(316, 124, '20 s', { m: 17 }) }],
  ['Tel ze bij elkaar op: 240 + 20 = 260 s.', { ...rond(4, 1 / 3), t: T(180, 140, '240 + 20 = 260 s', { m: 20 }) }], S);
film('mi-nul', 'Een weegschaal die leeg al 3 gram aangeeft. Alle metingen zijn dan 3 gram te groot.', 190, {},
  ['Er ligt niets op. Toch staat er 3,00 g. Iemand vergat hem op nul te zetten.', { w: ['weeg', 180, 110, { g: 3, d: 2 }] }],
  ['Leg er een blok van 100,48 g op. Het scherm toont 103,48 g. Heel precies, maar fout.', { w: ['weeg', 180, 110, { g: 103.48, d: 2 }], b: ['blok', 180, 82, { b: 60, h: 54, k: VAK, t: '100,48' }], n: ['oordeel', 290, 80, { ja: 0 }] }],
  ['Zet hem eerst op nul. Of controleer met iets waarvan je de massa al weet.', { w: ['weeg', 180, 110, { g: 100.48, d: 2 }], b: ['blok', 180, 82, { b: 60, h: 54, k: VAK, t: '100,48' }], j: ['oordeel', 290, 80, { ja: 1 }] }], S);
const streep = { l: ['lijn', 60, 120, { dx: 240, dy: 0, d: 3 }], ...rij(5, i => ['s' + i, ['lijn', 60 + i * 60, 108, { dx: 0, dy: 24, d: 3 }]]), a: T(60, 156, '60', { m: 18 }), b: T(300, 156, '80', { m: 18 }) };
const sprong = i => ['b' + i, ['pad', 60 + i * 60, 104, { d: 'M0 0Q30 -52 60 0', r: '#c2410c', b: 3 }]];
film('mi-verdelen', 'Tussen 60 en 80 zitten vier stukjes. Elk stukje is 5 milliliter.', 190, streep,
  ['Tussen 60 en 80 zit 20 mL. Tel de stukjes ertussen, niet de streepjes: het zijn er 4.', { ...rij(4, i => ['n' + i, T(90 + i * 60, 98, String(i + 1), { m: 18, k: '#c2410c' })]) }],
  ['Verdeel eerlijk: 20 : 4 = 5 mL per stukje.', { ...rij(4, sprong), t: T(180, 40, '20 : 4 = 5', { m: 20 }) }],
  ['Controleer met sprongen van 5. Je komt precies op 80 uit. Het klopt.', { ...rij(4, sprong), ...rij(3, i => ['m' + i, T(120 + i * 60, 156, String(65 + i * 5), { m: 18, k: '#c2410c' })]), j: ['oordeel', 180, 40, { ja: 1 }] }], S);
film('mi-cilinders', 'Een kleine en een grote maatcilinder met evenveel streepjes. Bij de kleine is een streepje 1, bij de grote 10.', 220, {},
  ['Een kleine cilinder tot 10 mL. Elk streepje is 1 mL.', { a: ['cil', 90, 195, { b: 40, h: 130, n: 10, per: 5, van: 0, stap: 1, peil: .3 }], ta: T(90, 30, '1 per streepje', { m: 14 }) }],
  ['Een grote cilinder tot 100 mL. Er staan evenveel streepjes op. Elk streepje is nu 10 mL.', { a: ['cil', 90, 195, { b: 40, h: 130, n: 10, per: 5, van: 0, stap: 1, peil: .3 }], ta: T(90, 30, '1 per streepje', { m: 14 }), b: ['cil', 250, 195, { b: 80, h: 130, n: 10, per: 5, van: 0, stap: 10, peil: .3 }], tb: T(250, 30, '10 per streepje', { m: 14 }) }],
  ['Bij allebei staat het water op het derde streepje. Links is dat 3 mL, rechts 30 mL.', { a: ['cil', 90, 195, { b: 40, h: 130, n: 10, per: 5, van: 0, stap: 1, peil: .3 }], ta: T(90, 30, '3 mL', { m: 19 }), b: ['cil', 250, 195, { b: 80, h: 130, n: 10, per: 5, van: 0, stap: 10, peil: .3 }], tb: T(250, 30, '30 mL', { m: 19 }) }], S);
const temp = { b: ['blok', 180, 110, { b: 16, h: 190, k: WIT, rond: 8 }], ...rij(7, i => ['s' + i, ['lijn', 166, 30 + i * 26, { dx: 28, dy: 0 }]]), ...rij(7, i => ['t' + i, T(156, 35 + i * 26, String(15 - i * 5).replace('-', '−'), { a: 'end', m: 15 })]), nul: ['lijn', 60, 108, { dx: 240, dy: 0, streep: 1 }] };
const kwik = y => ['lijn', 180, 202, { dx: 0, dy: y - 202, d: 8, k: '#c2410c' }];
film('mi-nulpunt', 'Een thermometer. Vanaf nul tel je omhoog of omlaag. Min 15 ligt verder onder nul dan min 5.', 220, temp,
  ['Boven nul tel je omhoog: 5, 10, 15. Hoe hoger, hoe warmer.', { k: kwik(56), p: P(230, 104, 0, -60), w: T(280, 60, 'warmer') }],
  ['Onder nul tel je omlaag. Bij −5 °C sta je één stap onder nul.', { k: kwik(134), p: P(230, 112, 0, 24), w: T(280, 160, 'kouder') }],
  ['Bij −15 °C sta je drie stappen onder nul. Dat is kouder, ook al lijkt 15 groter.', { k: kwik(186), p: P(230, 112, 0, 74), w: T(280, 160, 'kouder') }], S);
const lat = r => `<rect x="0" y="0" width="300" height="34" fill="${GEEL}" ${R}/>${Array.from({ length: 11 }, (_, i) => `<path d="M${10 + i * 28} 0v12" ${R}/>${letter(10 + i * 28, 29, String(i + (r.van || 0)), 14)}`).join('')}`;
film('mi-film', 'Een film van 7 uur tot 10 uur duurt 3 uur. Een gum van 3 tot 7 centimeter is 4 centimeter lang.', 200, {},
  ['Een film begint om 7 uur en eindigt om 10 uur. Hij duurt geen 10 uur, maar 10 − 7 = 3 uur.', { ...rij(5, i => ['u' + i, ['lijn', 60 + i * 60, 84, { dx: 0, dy: 16, d: 2.5 }]]), l: ['lijn', 60, 92, { dx: 240, dy: 0, d: 2.5 }], ...rij(5, i => ['n' + i, T(60 + i * 60, 122, String(6 + i), { m: 16 })]), f: ['blok', 210, 66, { b: 180, h: 26, k: VAK, t: 'film: 3 uur' }] }],
  ['Met een liniaal werkt het net zo. Een gum ligt van 3 cm tot 7 cm.', { l: ['lat', 30, 100, {}], g: ['blok', 180, 84, { b: 112, h: 28, k: VAK, t: 'gum' }], a: ['lijn', 124, 60, { dx: 0, dy: 52, streep: 1 }], b: ['lijn', 236, 60, { dx: 0, dy: 52, streep: 1 }] }],
  ['Trek het begin van het eind af: 7 − 3 = 4 cm. Of tel de hokjes onder de gum: 4.', { l: ['lat', 30, 100, {}], g: ['blok', 180, 84, { b: 112, h: 28, k: VAK, t: 'gum' }], ...rij(4, i => ['n' + i, T(138 + i * 28, 62, String(i + 1), { m: 16, k: '#c2410c' })]), t: T(180, 170, '7 − 3 = 4 cm', { m: 20 }) }], { soorten: { lat } });
/* Vergrote vloeistofrand in een buis: bol = 1 (kwik) of -1 (water). */
const rand = r => `<path d="M-70 ${f(18 * r.bol)}Q0 ${f(-18 * r.bol)} 70 ${f(18 * r.bol)}V90H-70z" fill="${r.k}"/><path d="M-72 -70V90M72 -70V90" stroke="${INKT}" stroke-width="5"/>`;
film('mi-rand', 'Het water in een buis is hol. Het randje langs het glas staat hoog, het midden laag.', 210, { b: ['rand', 150, 105, { bol: -1, k: BLAUW }] },
  ['Kijk van dichtbij in de maatcilinder. Langs het glas kruipt een dun randje water omhoog.', { p: P(268, 58, -40, 24), t: T(290, 50, 'randje') }],
  ['In dat randje zit bijna geen water. Lees je daar af, dan is je antwoord te groot.', { l: ['lijn', 40, 87, { dx: 220, dy: 0, streep: 1, k: '#b3261e' }], n: ['oordeel', 300, 87, { ja: 0 }] }],
  ['Bijna al het water staat zo hoog als het midden. Lees daar af, bij het laagste punt.', { l: ['lijn', 40, 105, { dx: 220, dy: 0, streep: 1, k: '#17703f' }], j: ['oordeel', 300, 105, { ja: 1 }] }], { soorten: { rand } });
film('mi-kwik', 'Water kruipt langs glas omhoog en is hol. Kwik trekt zichzelf bij elkaar en is bol.', 220, { tw: T(95, 208, 'water'), tk: T(265, 208, 'kwik') },
  ['Water en glas trekken elkaar sterk aan. Het water klimt een stukje langs het glas omhoog.', { w: ['rand', 95, 100, { bol: -1, k: BLAUW }], a: P(38, 100, 0, -36), b: P(152, 100, 0, -36) }],
  ['Kwikdeeltjes trekken vooral aan elkaar, niet aan het glas. Daardoor staat kwik bol.', { w: ['rand', 95, 100, { bol: -1, k: BLAUW }], k: ['rand', 265, 100, { bol: 1, k: '#aab3c2' }], c: P(212, 142, 32, -14), d: P(318, 142, -32, -14) }],
  ['Bij water lees je het laagste punt af. Bij kwik het hoogste.', { w: ['rand', 95, 100, { bol: -1, k: BLAUW }], k: ['rand', 265, 100, { bol: 1, k: '#aab3c2' }], l: ['lijn', 28, 100, { dx: 134, dy: 0, streep: 1 }], m: ['lijn', 198, 100, { dx: 134, dy: 0, streep: 1 }] }], { soorten: { rand } });
const kast = rij(6, i => ['k' + i, ['blok', 330, 30 + i * 28, { b: 40, h: 26, k: [BLAUW, WIT, VAK][i % 3], t: String(6 - i) }]]);
const kijk = (y, doel) => ({ o: ['oog', 50, y, { spiegel: 1, g: 1.4 }], z: ['straal', 0, 0, { p: [[74, y], [308, y + (100 - y) * (308 - 74) / (180 - 74)]] }], t: T(180, 196, doel, { m: 16 }) });
film('mi-vinger', 'Je vinger staat stil voor een rij boeken. Beweegt je hoofd, dan lijkt hij bij een ander boek te horen.', 210, { ...kast, v: ['blok', 180, 100, { b: 12, h: 40, k: '#f3d3b3', rond: 6 }] },
  ['Kijk recht vooruit langs je vinger. Je komt uit tussen boek 3 en 4.', kijk(100, 'recht ervoor')],
  ['Beweeg je hoofd omhoog. Nu lijkt je vinger bij een lager boek te horen. Toch houd je hem stil.', kijk(66, 'van boven')],
  ['Van onderaf lijkt hij bij een hoger boek te horen. Lees daarom altijd recht van voren af.', kijk(134, 'van onderen')], S);
film('mi-tarra', 'Een bakje van 40 gram. Je drukt op nul, en na de suiker staat er precies 15 gram.', 200, {},
  ['Een leeg bakje weegt 40 g.', { w: ['weeg', 180, 120, { g: 40 }], b: ['pad', 180, 120, { d: 'M-46 -34L-36 -1H36L46 -34', k: WIT }] }],
  ['Druk op de nulknop. De weegschaal begint opnieuw te tellen, met het bakje erop.', { w: ['weeg', 180, 120, { g: 0 }], b: ['pad', 180, 120, { d: 'M-46 -34L-36 -1H36L46 -34', k: WIT }], k: ['blok', 300, 146, { b: 64, h: 30, k: GEEL, t: 'nul' }] }],
  ['Doe er suiker in. Nu zie je alleen de suiker: 15 g.', { w: ['weeg', 180, 120, { g: 15 }], b: ['pad', 180, 120, { d: 'M-46 -34L-36 -1H36L46 -34', k: WIT }], c: ['pad', 180, 120, { d: 'M-38 -6Q0 -54 38 -6L36 -2H-36z', k: '#fff7e6' }] }], S);
