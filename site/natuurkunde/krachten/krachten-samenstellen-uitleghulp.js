/* Hulpteksten bij Uitleg van Krachten samenstellen (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De sleutels zijn de onderdelen in THEORIE
   in krachten-samenstellen.html. De knoppen staan onder de samenvatting; de voordoe-animatie kiest steeds een andere opgave en heeft geen eigen hulp.
   Spaarzaam: alleen bij een echt struikelpunt. */
import { maak, zet, INKT, VAK, BLAUW, GRIJS, BRUIN, f, rij } from '../hulpbeeld.js';
const ROOD = '#c2410c';

/* Touwtrekken: 4 tegen 3, elk 100 N. Paren vallen tegen elkaar weg. */
export const TEAM = { links: 4, rechts: 3, F: 100 };
const touw = (weg, extra) => ({ gr: ['lijn', 20, 120, { dx: 320, dy: 0, d: 3 }], to: ['lijn', 34, 106, { dx: 292, dy: 0, d: 4, k: BRUIN }],
  ...rij(TEAM.links, i => ['l' + i, ['mens', 148 - i * 34, 120, { k: i < weg ? GRIJS : VAK }]]), ...rij(TEAM.rechts, i => ['r' + i, ['mens', 212 + i * 34, 120, { k: i < weg ? GRIJS : BLAUW }]]), ...extra });
export const TOUW = zet('ks-touw', maak({ naam: 'Vier mensen trekken een touw naar links, drie naar rechts. Drie paren vallen tegen elkaar weg. Er blijft één persoon links over.', hoog: 190, scenes: [
  { tekst: 'Links trekken 4 mensen, rechts 3. Iedereen trekt met 100 N.', items: touw(0, { tl: ['tekst', 96, 60, { t: '400 N', m: 18 }], tr: ['tekst', 246, 60, { t: '300 N', m: 18 }] }) },
  { tekst: 'Eén van links en één van rechts trekken even hard. Samen doen ze niets. Streep dat paar weg.', items: touw(1) },
  { tekst: 'Zo streep je 3 paren weg. Links blijft er één over.', items: touw(3) },
  { tekst: 'De nettokracht is dus 100 N naar links.', items: touw(3, { p: ['pijl', 96, 156, { dx: -50, dy: 0, k: ROOD }], t: ['tekst', 110, 162, { t: '400 − 300 = 100 N', m: 17, a: 'start' }] }) }
] }));

/* Lopen: 4 hokjes naar rechts en 3 omhoog. 1 hokje = 44 px. */
export const LOOP = { x: 4, y: 3, h: 44 };
const X0 = 92, Y0 = 176, H = LOOP.h;
const ruit = Array.from({ length: 5 }, (_, i) => `<path d="M${X0 + i * H} ${Y0}V${Y0 - 3 * H}" stroke="#d5dce6"/>`).join('') + Array.from({ length: 4 }, (_, i) => `<path d="M${X0} ${Y0 - i * H}H${X0 + 4 * H}" stroke="#d5dce6"/>`).join('');
const r1 = { a: ['pijl', X0, Y0, { dx: LOOP.x * H, dy: 0, k: BRUIN }] }, r2 = { b: ['pijl', X0 + LOOP.x * H, Y0, { dx: 0, dy: -LOOP.y * H, k: '#1d5fa8' }] };
export const LOPEN = zet('ks-lopen', maak({ naam: 'Iemand loopt vier hokjes naar rechts en daarna drie omhoog. De rechte pijl van het begin naar het eind is de resultante.', hoog: 200, achter: ruit, scenes: [
  { tekst: 'Zie elke pijl als een stukje lopen. Je begint linksonder.', items: { m: ['mens', X0, Y0, { k: VAK }] } },
  { tekst: 'De eerste pijl: 4 hokjes naar rechts.', items: { ...r1, m: ['mens', X0 + LOOP.x * H, Y0, { k: VAK }] } },
  { tekst: 'Waar je nu staat, begint de tweede pijl: 3 hokjes omhoog.', items: { ...r1, ...r2, m: ['mens', X0 + LOOP.x * H, Y0 - LOOP.y * H + 10, { k: VAK }] } },
  { tekst: 'De resultante is de kortste weg: in één keer van het begin naar het eind.', items: { ...r1, ...r2, r: ['pijl', X0, Y0, { dx: LOOP.x * H, dy: -LOOP.y * H, k: ROOD }] } }
] }));

/* Parallellogram: kopieën van de pijlen verschuiven zonder te draaien. */
export const PAR = { P: [64, 176], a: [170, -16], b: [70, -112] };
const [px, py] = PAR.P, [ax, ay] = PAR.a, [bx, by] = PAR.b;
const twee = { a: ['pijl', px, py, { dx: ax, dy: ay, k: BRUIN }], b: ['pijl', px, py, { dx: bx, dy: by, k: '#1d5fa8' }], p: ['tekst', px - 14, py + 6, { t: 'P', m: 17 }], ta: ['tekst', px + ax / 2, py + ay / 2 + 24, { t: 'F₁', m: 17 }], tb: ['tekst', px + bx / 2 - 18, py + by / 2, { t: 'F₂', m: 17 }] };
const kopB = (x, y) => ({ kb: ['lijn', x, y, { dx: bx, dy: by, d: 3, streep: 1, k: '#1d5fa8' }] }), kopA = (x, y) => ({ ka: ['lijn', x, y, { dx: ax, dy: ay, d: 3, streep: 1, k: BRUIN }] });
export const PARA = zet('ks-para', maak({ naam: 'Twee pijlen uit punt P. Een kopie van de tweede schuift naar de punt van de eerste, en andersom. De kopieën ontmoeten elkaar in één hoek.', hoog: 204, scenes: [
  { tekst: 'Twee krachten beginnen in P.', items: { ...twee, ...kopB(px, py), ...kopA(px, py) } },
  { tekst: 'Schuif een kopie van F₂ naar de punt van F₁. Draai hem niet. Dat is je eerste hulplijn.', items: { ...twee, ...kopB(px + ax, py + ay), ...kopA(px, py) } },
  { tekst: 'Schuif een kopie van F₁ naar de punt van F₂. Dat is de tweede hulplijn.', items: { ...twee, ...kopB(px + ax, py + ay), ...kopA(px + bx, py + by) } },
  { tekst: 'De twee hulplijnen komen in één punt uit. Daar eindigt de resultante.', items: { ...twee, ...kopB(px + ax, py + ay), ...kopA(px + bx, py + by), r: ['pijl', px, py, { dx: ax + bx, dy: ay + by, k: ROOD }] } }
] }));

/* Een koffer op wieltjes: schuin trekken = vooruit + omhoog. */
export const TREK = { P: [150, 120], v: [120, 0], o: [0, -80] };
const koffer = () => `<rect x="-88" y="0" width="84" height="54" rx="7" fill="${BLAUW}" stroke="${INKT}" stroke-width="2"/><circle cx="-74" cy="60" r="7" fill="${INKT}"/><circle cx="-18" cy="60" r="7" fill="${INKT}"/><circle r="5" fill="${INKT}"/>`;
const K = { gr: ['lijn', 30, 188, { dx: 300, dy: 0, d: 3 }], k: ['koffer', ...TREK.P, {}], f: ['pijl', ...TREK.P, { dx: TREK.v[0], dy: TREK.o[1], k: ROOD }] };
const [tx, ty] = TREK.P, hulp = { ha: ['lijn', tx + 120, ty - 80, { dx: 0, dy: 80, streep: 1, k: '#5b667a' }], hb: ['lijn', tx + 120, ty - 80, { dx: -120, dy: 0, streep: 1, k: '#5b667a' }] };
export const TREKKEN = zet('ks-trekken', maak({ naam: 'Je trekt schuin aan een koffer. Die ene kracht wordt gesplitst in een deel vooruit en een deel omhoog.', hoog: 204, soorten: { koffer }, scenes: [
  { tekst: 'Je trekt schuin omhoog aan een koffer op wieltjes. Dat is één kracht.', items: K },
  { tekst: 'Hij doet twee dingen tegelijk: vooruit trekken en een beetje optillen. Trek hulplijnen in die twee richtingen.', items: { ...K, ...hulp } },
  { tekst: 'Dit deel trekt de koffer vooruit.', items: { ...K, ...hulp, v: ['pijl', tx, ty, { dx: 120, dy: 0, k: BRUIN }], tv: ['tekst', tx + 62, ty + 22, { t: 'vooruit', m: 16 }] } },
  { tekst: 'En dit deel tilt hem een beetje op. Samen doen ze hetzelfde als die ene schuine kracht.', items: { ...K, ...hulp, v: ['pijl', tx, ty, { dx: 120, dy: 0, k: BRUIN }], tv: ['tekst', tx + 62, ty + 22, { t: 'vooruit', m: 16 }], o: ['pijl', tx, ty, { dx: 0, dy: -80, k: '#1d5fa8' }], to: ['tekst', tx - 10, ty - 44, { t: 'omhoog', m: 16, a: 'end' }] } }
] }));

/* Een tas aan je hand: zwaartekracht op de tas, gewicht op je hand. */
const hand = () => `<path d="M-120 -14H-6q14 0 14 12t-12 12H-120Z" fill="#f3c9a5" stroke="${INKT}" stroke-width="2"/>`;
const tas = () => `<path d="M-20 0V-22q0 -20 20 -20t20 20V0" fill="none" stroke="${INKT}" stroke-width="4"/><path d="M-36 0H36L30 62H-30Z" fill="${VAK}" stroke="${INKT}" stroke-width="2"/>`;
const draag = (y, zw, ge) => ({ h: ['hand', 122, 60, {}], t: ['tas', 116, y, {}], ...(zw ? { z: ['pijl', 116, y + 30, { dx: 0, dy: 60, k: ROOD }], tz: ['tekst', 160, y + 50, { t: 'zwaartekracht op de tas', a: 'start', m: 14 }] } : {}), ...(ge ? { g: ['pijl', 116, 56, { dx: 0, dy: 60, k: '#1d5fa8' }], tg: ['tekst', 14, 34, { t: 'gewicht op je hand', a: 'start', m: 14 }] } : {}) });
export const DRAGEN = zet('ks-dragen', maak({ naam: 'Een tas hangt aan een hand. De zwaartekracht werkt op de tas, het gewicht op de hand. Laat je los, dan is het gewicht weg en de zwaartekracht niet.', hoog: 250, soorten: { hand, tas }, scenes: [
  { tekst: 'Een tas hangt stil aan je hand. De aarde trekt aan de tas. Dat is de zwaartekracht.', items: draag(92, 1, 0) },
  { tekst: 'De tas trekt aan je hand. Dat voel je. Dat is het gewicht. Het is hier even groot, maar werkt op iets anders.', items: draag(92, 1, 1) },
  { tekst: 'Laat de tas los. Je hand voelt niets meer: het gewicht is weg. De zwaartekracht trekt nog steeds, dus de tas valt.', items: draag(150, 1, 0) }
] }));

/* Een natte trui van 40 N aan een waslijn die 120, 60 en 20 px doorhangt. De palen staan 240 px uit elkaar; kracht = 20 N / cos(halve hoek). */
export const WAS = { F: 40, half: 120, zak: [120, 60, 20], T: d => 20 * Math.hypot(120, d) / d };
const trui = () => `<path d="M-9 4L-30 14L-24 30L-16 27V54H16V27L24 30L30 14L9 4Q0 12 -9 4Z" fill="${BLAUW}" stroke="${INKT}" stroke-width="2" stroke-linejoin="round"/>`;
const lijn = i => { const d = WAS.zak[i], y = 34 + d, T = WAS.T(d), n = Math.hypot(WAS.half, d), dx = T * .85 * WAS.half / n, dy = -T * .85 * d / n;
  return { gr: ['lijn', 30, 222, { dx: 300, dy: 0, d: 3 }], p1: ['lijn', 60, 222, { dx: 0, dy: -192, d: 6 }], p2: ['lijn', 300, 222, { dx: 0, dy: -192, d: 6 }], l1: ['lijn', 60, 34, { dx: 120, dy: d, d: 3, k: BRUIN }], l2: ['lijn', 300, 34, { dx: -120, dy: d, d: 3, k: BRUIN }], j: ['trui', 180, y, {}],
    k1: ['pijl', 180, y, { dx: -dx, dy, k: ROOD }], k2: ['pijl', 180, y, { dx, dy, k: ROOD }], ['t' + i]: ['tekst', 180, 246, { t: `elke kant trekt met ${Math.round(T)} N`, m: 17 }] }; };
export const WASLIJN = zet('ks-waslijn', maak({ naam: 'Een natte trui van 40 newton hangt aan een waslijn. Hoe strakker en vlakker de lijn, hoe langer de twee krachtpijlen.', hoog: 256, soorten: { trui }, scenes: [
  { tekst: 'Een natte trui van 40 N hangt aan een slappe waslijn. De twee kanten lopen steil omhoog. Elke kant trekt met 28 N.', items: lijn(0) },
  { tekst: 'Span de lijn strakker. De hoek tussen de twee kanten wordt groter. Elke kant trekt nu met 45 N.', items: lijn(1) },
  { tekst: 'Span hem heel strak, bijna vlak. Dezelfde trui, maar elke kant trekt nu met 122 N.', items: lijn(2) }
] }));

export const STAPPEN = ['lijn', 'kopstaart', 'para', 'ontbind', 'examen', 'gewicht'];
export const HULP = {
  lijn: { voorkennis: [{ naar: 'krachten-tekenen.html', tekst: 'Krachten tekenen', waarom: 'Daar leer je een kracht als pijl tekenen, met een schaal.' }], snap: `<p>Waarom trek je krachten van elkaar af als ze tegen elkaar in werken? Denk aan <b>touwtrekken</b>.</p><div data-uh-anim="ks-touw"></div><p>Zijn beide kanten even sterk, dan streep je iedereen weg. Er blijft dan 0 N over.</p>` },
  kopstaart: { snap: `<p>Waarom zet je de ene pijl achter de andere? Zie een pijl als een <b>stukje lopen</b>.</p><div data-uh-anim="ks-lopen"></div><p>Je telt dus niet gewoon de lengtes op: 4 + 3 is hier geen 7. Alleen als je twee keer dezelfde kant op loopt, mag dat.</p>` },
  para: {
    snap: `<p><b>Evenwijdig</b> betekent: dezelfde richting, zoals twee treinrails. De hulplijn is een kopie van de andere pijl. Je schuift hem op en draait hem niet.</p><div data-uh-anim="ks-para"></div><p>Komen je lijnen niet mooi uit? Dan is er één scheef gegaan bij het schuiven.</p>`,
    voorkennis: [{ stap: 'kopstaart', tekst: 'Kop-staartmethode', waarom: 'Eén zo’n kopie is al genoeg. Daar zie je waarom.' }]
  },
  ontbind: {
    snap: `<p>Hoe kan één kracht ineens <b>twee</b> krachten zijn? Er komt niets bij. Je kijkt wat die ene kracht in elke richting doet.</p><div data-uh-anim="ks-trekken"></div><p>Na het ontbinden reken je met de twee delen, of met de ene kracht. Nooit met alle drie tegelijk.</p>`,
    voorkennis: [{ stap: 'para', tekst: 'Parallellogram', waarom: 'Ontbinden is dezelfde tekening, maar dan andersom.' }]
  },
  examen: {
    snap: `<p>Waarom trekken vlakke kabels harder dan steile? Denk aan een <b>waslijn</b> met een natte trui eraan.</p><div data-uh-anim="ks-waslijn"></div><p>Een vlakke lijn trekt vooral opzij en maar een klein beetje omhoog. Om de trui te dragen, moet hij dus veel harder trekken. Helemaal recht krijg je de lijn daarom nooit.</p>`,
    voorkennis: [{ stap: 'ontbind', tekst: 'Ontbinden', waarom: 'Daar zie je hoe één kracht twee richtingen op werkt.' }]
  },
  gewicht: { snap: `<p>In het dagelijks leven zeg je ‘gewicht’ als je kilo's bedoelt. In de natuurkunde is het een <b>kracht op iets anders</b>: op je hand, de vloer of een touw.</p><div data-uh-anim="ks-dragen"></div>` },
  vervolg: [
    { naar: '../hefbomen-katrollen.html', tekst: 'Hefbomen en katrollen', waarom: 'Krachten kunnen ook iets laten draaien.' },
    { naar: '../constructielab/index.html', tekst: 'Bruggen en constructies', waarom: 'Daar zie je trek- en drukkrachten in een brug.' }
  ]
};
