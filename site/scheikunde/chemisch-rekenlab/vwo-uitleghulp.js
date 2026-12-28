/* Hulpteksten bij Uitleg van Chemisch rekenen, havo/vwo en hbo/wo (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in WALK in vwo-app.js.
   De rekenvoorbeelden gebruiken een verzonnen stof of getallen die de vraaggeneratoren in vwo-model.js niet geven. */
import { T, rij, bol, blok, teken, GLAS, inGlas, INKT, KLEUR } from '../hulpbouw.js';

/* Dozijn: 12 eieren en 12 kersen. */
const ei = () => `<ellipse rx="11" ry="14" fill="#f6e3c5" stroke="${INKT}" stroke-width="1.8"/>`, kers = () => `<path d="M0 -6Q2 -14 8 -17" fill="none" stroke="#2f7d32" stroke-width="2"/><circle r="7" fill="#c0392b" stroke="${INKT}" stroke-width="1.5"/>`;
const doos = (x, s, n, id) => rij(n, i => [id + i, [s, x - 48 + 32 * (i % 4), 46 + 32 * Math.floor(i / 4), {}]]);
teken('cv-dozijn', 'Een dozijn eieren en een dozijn kersen. Allebei twaalf stuks, maar de massa verschilt veel.', 200, [
  ['Een dozijn eieren is 12 eieren.', { ...doos(94, 'ei', 12, 'e'), a: T(94, 150, '12 eieren') }],
  ['Een dozijn kersen is 12 kersen. Het aantal is gelijk.', { ...doos(94, 'ei', 12, 'e'), ...doos(266, 'kers', 12, 'k'), a: T(94, 150, '12 eieren'), b: T(266, 150, '12 kersen') }],
  ['De massa is niet gelijk: 720 g tegenover 96 g. Een ei is nu eenmaal zwaarder dan een kers.', { ...doos(94, 'ei', 12, 'e'), ...doos(266, 'kers', 12, 'k'), a: T(94, 150, '12 × 60 = 720 g'), b: T(266, 150, '12 × 8 = 96 g') }],
  ['Zo werkt een mol ook, met 6,02·10²³ in plaats van 12. Een mol van een zware stof weegt meer dan een mol van een lichte stof.', { ...doos(94, 'ei', 12, 'e'), ...doos(266, 'kers', 12, 'k'), a: T(94, 150, 'zelfde aantal'), b: T(266, 150, 'andere massa'), u: T(180, 188, 'mol = een aantal') }]
], { ei, kers });

/* 1 mol blokjes van 1 mm³ over Nederland (33 500 km² land): 18 km hoog. 1 km = 9 px. */
const KM = 9, berg = r => `<path d="M-60 0L-22 ${-6 * KM}L-10 ${-5.2 * KM}L6 ${(-8.85 * KM).toFixed(1)}L26 ${-5 * KM}L62 0Z" fill="#c9ced8" stroke="${INKT}" stroke-width="2"/>`;
const land = { g: ['lijn', 14, 186, { dx: 332, dy: 0, d: 3 }], b: ['berg', 78, 186, {}], tb: T(78, 206, 'Mount Everest', 14) };
teken('cv-laag', 'Een laag blokjes van één kubieke millimeter over heel Nederland wordt 18 kilometer hoog, twee keer zo hoog als de Mount Everest.', 214, [
  ['De Mount Everest is bijna 9 km hoog.', { ...land, h: T(78, 96, '9 km', 16) }],
  ['Neem 1 mol blokjes van 1 mm³, zo groot als een suikerkorrel. Verdeel ze over heel Nederland.', { ...land, h: T(78, 96, '9 km', 16), l: blok(246, 184, 180, 4, 2), tn: T(246, 206, 'Nederland', 14) }],
  ['De laag wordt ongeveer 18 km hoog: twee keer zo hoog als die berg.', { ...land, h: T(78, 96, '9 km', 16), l: blok(246, 186 - 9 * KM, 180, 18 * KM, 2), t: T(246, 104, '18 km', 20), tn: T(246, 206, 'Nederland', 14) }]
], { berg });

/* Munten van 1 euro wegen 7,5 g. */
const munt = () => `<ellipse rx="21" ry="7" fill="#e6c453" stroke="${INKT}" stroke-width="1.8"/>`;
const weeg = (n, t, u) => ({ p: blok(180, 132, 150, 10, 'grijs'), v: blok(180, 152, 110, 30, 'wit'), ...rij(n, i => ['m' + i, ['munt', i < 4 ? 150 : 210, 119 - 14 * (i % 4), {}]]), t: T(180, 158, t), u: T(180, 194, u, 16) });
teken('cv-munten', 'Munten op een weegschaal. Uit de totale massa en de massa van één munt volgt het aantal.', 204, [
  ['Eén munt van 1 euro weegt 7,5 g.', weeg(1, '7,5 g', '7,5 g per munt')],
  ['Hoeveel munten liggen hier? Je hoeft niet te tellen. Je weegt ze: 60 g.', weeg(8, '60 g', 'aantal = ?')],
  ['Deel de massa door de massa van één munt: 60 : 7,5 = 8 munten. Zo deel je ook door de massa van één mol.', weeg(8, '60 g', '60 g : 7,5 g per munt = 8')]
], { munt });

const sok = r => `<path d="M-7 -20H7V2L17 9Q19 19 7 18L-7 8Z" fill="${KLEUR[r.k]}" stroke="${INKT}" stroke-width="1.8" stroke-linejoin="round"/>`;
const sokken = (d, u) => ({ ...rij(10, i => ['s' + i, ['sok', 34 + 68 * Math.floor(i / 2) + (i % 2 ? 16 + d : 0), 70 + (i % 2 ? d * 3.4 : 0), { k: 1 + i % 2 }]]), u: T(180, 168, u) });
teken('cv-sokken', 'Vijf paar sokken zijn tien losse sokken.', 180, [
  ['Er liggen 5 paar sokken. Een paar is als een molecuul met twee atomen.', sokken(0, '5 paar')],
  ['Haal de paren uit elkaar en tel de losse sokken: 5 × 2 = 10. Je telt nu iets anders, dus krijg je een ander getal.', sokken(12, '5 paar = 10 sokken')]
], { sok });

/* Route langs drie haltes. */
const HALTE = [60, 180, 300], halte = (namen, w, extra, u) => ({ w: ['lijn', 60, 112, { dx: 240, dy: 0, d: 6, k: '#c9ced8' }], ...rij(3, i => ['h' + i, blok(HALTE[i], 132, 84, 32, i === w ? 2 : 'wit', namen[i])]), m: ['mens', HALTE[w], 109, { k: 1 }], ...extra, u: T(180, 188, u) });
const VMN = ['volume', 'massa', 'mol'];
teken('cv-route', 'Een poppetje loopt langs drie haltes: volume, massa en mol.', 200, [
  ['Je hebt 100 mL van een vloeistof. Van volume naar mol is er geen rechtstreekse weg. Je gaat langs de massa.', halte(VMN, 0, {}, '100 mL')],
  ['Eerst van volume naar massa: keer de dichtheid. 100 mL × 0,90 g/mL = 90 g.', halte(VMN, 1, { a: T(120, 60, '× 0,90', 16) }, '90 g')],
  ['Dan van massa naar mol: delen door de molaire massa. 90 g : 50 g/mol = 1,8 mol.', halte(VMN, 2, { a: T(120, 60, '× 0,90', 16), b: T(240, 60, ': 50', 16) }, '1,8 mol')]
]);
const brug = (w, u, tekst) => [tekst, { rivier: blok(180, 142, 96, 60, '#cfe4f7', '', { rond: 0 }), l: blok(66, 142, 130, 60, '#d9e8c4', 'gram A', { rond: 0 }), r: blok(294, 142, 130, 60, '#d9e8c4', 'gram B', { rond: 0 }), b: ['boog', 180, 112, {}], tb: T(180, 34, 'mol', 18), m: ['mens', [40, 110, 250, 320][w], [110, 74, 74, 110][w], { k: 2 }], u: T(180, 192, u, 16) }];
teken('cv-brug', 'Een rivier tussen gram A en gram B. De enige brug gaat via mol.', 204, [
  brug(0, 'start: gram van stof A', 'Je staat bij de massa van stof A en wilt naar de massa van stof B. Rechtstreeks kan niet.'),
  brug(1, 'gram A : M(A) = mol A', 'Ga eerst de brug op: deel door de molaire massa van A.'),
  brug(2, 'mol A × verhouding = mol B', 'Op de brug steek je over met de molverhouding uit de reactievergelijking.'),
  brug(3, 'mol B × M(B) = gram B', 'Ga de brug af: vermenigvuldig met de molaire massa van B.')
], { boog: () => `<path d="M-116 0L-70 -36H70L116 0" fill="none" stroke="#8a5a00" stroke-width="8" stroke-linejoin="round"/>` });

/* Eén lengte in drie eenheden: 0,0460 m. 1 cm = 60 px. */
const lat = (t, zin) => [zin, { l: ['liniaal', 24, 76, {}], s: blok(24 + 138, 58, 276, 18, 2), u: T(180, 156, t, 24) }];
const liniaal = () => `<rect y="0" width="312" height="38" fill="#fff7d6" stroke="${INKT}" stroke-width="2"/>${Array.from({ length: 51 }, (_, i) => `<path d="M${6 * i} 0V${i % 10 ? i % 5 ? 7 : 11 : 16}" stroke="${INKT}" stroke-width="1"/>`).join('')}${[1, 2, 3, 4, 5].map(i => `<text x="${60 * i}" y="33" font-size="14" text-anchor="middle" fill="${INKT}">${i}</text>`).join('')}`;
teken('cv-nullen', 'Een staafje langs een liniaal. De lengte is 46,0 millimeter, 4,60 centimeter of 0,0460 meter.', 172, [
  lat('46,0 mm', 'Je meet een staafje: 46,0 mm. Dat zijn drie cijfers die je echt hebt gemeten.'),
  lat('4,60 cm', 'In centimeter is dat 4,60 cm. Nog steeds dezelfde drie cijfers.'),
  lat('0,0460 m', 'In meter staan er nullen vooraan: 0,0460 m. De meting is niet beter geworden. Die eerste nullen tellen dus niet mee, de laatste wel.')
], { liniaal });

/* Ruwe en fijne meting optellen: de onzekerheid van de grootste stap blijft. */
const zak = r => `<path d="M-46 0Q-58 -46 -30 -74H30Q58 -46 46 0Z" fill="#d9b98c" stroke="${INKT}" stroke-width="2.5"/>`;
teken('cv-zak', 'Een zak aarde van ongeveer 25,3 kilo en een ring van 0,005 kilo. De ring verandert het afgeronde totaal niet.', 196, [
  ['Een zak aarde weegt 25,3 kg. De weegschaal gaat tot op 0,1 kg. Het kan dus ook 25,32 of 25,27 kg zijn.', { z: ['zak', 120, 128, {}], t: T(120, 100, '25,3 kg'), u: T(180, 182, 'tot op 0,1 kg') }],
  ['Je legt er een ring bij van 0,005 kg. Die is heel precies gewogen.', { z: ['zak', 120, 128, {}], t: T(120, 100, '25,3 kg'), r: ['ring', 250, 112, {}], tr: T(250, 152, '0,005 kg', 16), u: T(180, 182, '25,3 + 0,005') }],
  ['Schrijf je 25,305 kg, dan doe je alsof je de zak ook tot op de gram kent. Dat is niet zo. Het blijft 25,3 kg.', { z: ['zak', 160, 128, {}], t: T(160, 100, '25,3 kg'), r: ['ring', 160, 44, {}], u: T(180, 182, '25,3 kg') }]
], { zak, ring: () => `<circle r="10" fill="none" stroke="#c9a227" stroke-width="5"/>` });

/* ppm als 1 mm op 1 km: drie balken die inzoomen. */
const zoom = (n, u, zin) => [zin, { a: blok(180, 36, 320, 22, 4, '1 km = 1000 m'), ...(n > 1 ? { la: ['lijn', 339, 47, { dx: -319, dy: 27, d: 1.5 }], lb: ['lijn', 340, 47, { dx: 0, dy: 27, d: 1.5 }], b: blok(180, 86, 320, 22, 1, '1 m = 1000 mm') } : {}), ...(n > 2 ? { c: blok(337, 86, 6, 30, 2), p: ['pijl', 300, 128, { dx: 32, dy: -20 }], t: T(212, 140, '1 mm: dit is 1 ppm', 16) } : {}), u: T(180, 178, u) }];
teken('cv-ppm', 'Een weg van één kilometer, daarna één meter ervan en daarna één millimeter. Eén millimeter per kilometer is één ppm.', 190, [
  zoom(1, '1 kilometer', 'Kijk naar een weg van 1 kilometer.'), zoom(2, '1 meter van die kilometer', 'Zoom in op de laatste meter. Dat is een duizendste deel.'),
  zoom(3, '1 km = 1 000 000 mm', 'Zoom in op de laatste millimeter. Dat is een miljoenste deel van de weg: 1 part per million. Zo zit er ook 1 mg in 1 kg.')
]);

/* Thee: 4 klontjes in 250 mL of in 1000 mL. */
const thee = (g, u) => ({ a: ['glas', 90, 156, { v: 32, w: 116, kleur: '#e9c58d' }], b: ['glas', 268, 156, { v: 128, w: 116, kleur: g > 1 ? '#f3dfbd' : '#ffffff' }], ...inGlas(90, 156, 32, 4, 'wit', '', { w: 112, id: 'a', r: 8 }), ...(g > 1 ? inGlas(268, 156, 128, 4, 'wit', '', { w: 112, id: 'b', r: 8, per: 2 }) : {}), ta: T(90, 178, '250 mL', 16), ...(g > 1 ? { tb: T(268, 178, '1000 mL', 16) } : {}), u: T(180, 204, u) });
teken('cv-thee', 'Vier klontjes suiker in een kop thee en in een kan. Per liter is de thee in de kop vier keer zo zoet.', 214, [
  ['In een kop van 250 mL zitten 4 klontjes suiker.', thee(1, '4 klontjes in 0,250 L')],
  ['In een kan van 1000 mL zitten ook 4 klontjes. De hoeveelheid suiker is gelijk.', thee(2, 'evenveel suiker')],
  ['Per liter is het verschil groot. De kop: 4 : 0,250 = 16 per liter. De kan: 4 : 1,000 = 4 per liter.', thee(2, '16 per liter · 4 per liter')]
], GLAS);
/* Verdunnen: 20 mL wordt 80 mL (1,6 px per mL). */
const verdun = (v, t, u) => ({ g: ['glas', 180, 158, { v: v * 1.6, w: 150, kleur: v > 20 ? '#f8dcea' : '#f0a8ca' }], ...inGlas(180, 158, v * 1.6, 8, 3, '', { r: 8, per: v > 20 ? 4 : 8 }), t: T(300, 100, t, 16), u: T(180, 188, u) });
teken('cv-verdunnen', 'Een laagje siroop wordt aangevuld met water. Het aantal deeltjes blijft acht.', 200, [
  ['In 20 mL siroop zitten 8 deeltjes.', verdun(20, '20 mL', '8 deeltjes')], ['Je vult aan tot 80 mL. Er komt alleen water bij.', verdun(80, '80 mL', 'nog steeds 8 deeltjes')],
  ['Het volume is 4 keer zo groot, dus de concentratie is 4 keer zo klein.', verdun(80, '80 mL', '4 × zoveel volume, 4 × zo verdund')]
], GLAS);

/* Tafels: blad van 8 kg en poten van 1 kg. */
const blad = () => `<rect x="-38" y="-6" width="76" height="12" rx="3" fill="#c98a4a" stroke="${INKT}" stroke-width="2"/>`, poot = () => `<rect x="-3.5" y="0" width="7" height="36" fill="#8a5a00" stroke="${INKT}" stroke-width="1.5"/>`, MEUBEL = { blad, poot };
const TX = [64, 180, 296], tafel = i => ({ ['b' + i]: ['blad', TX[i], 62, {}], ...rij(4, j => ['p' + (4 * i + j), ['poot', TX[i] - 30 + 20 * j, 69, {}]]) }), DRIE = { ...tafel(0), ...tafel(1), ...tafel(2) };
teken('cv-tafels', 'Eén tafel heeft één blad en vier poten. Drie tafels hebben drie bladen en twaalf poten.', 200, [
  ['Een tafel bestaat uit 1 blad en 4 poten. De verhouding 1 : 4 telt stuks.', { ...tafel(1), u: T(180, 150, '1 blad : 4 poten') }],
  ['Voor 3 tafels heb je 3 bladen en 12 poten nodig. De verhouding blijft 1 : 4.', { ...DRIE, u: T(180, 150, '3 bladen : 12 poten') }],
  ['In kilo’s is de verhouding heel anders. Een blad weegt 8 kg en een poot 1 kg: 24 kg tegen 12 kg. Dat is 2 : 1.', { ...DRIE, u: T(180, 150, '24 kg bladen : 12 kg poten') }]
], MEUBEL);
teken('cv-ondermaat', 'Vijf bladen en twaalf poten. Er komen drie tafels, de poten zijn op en er blijven twee bladen over.', 200, [
  ['Je hebt 5 bladen en 12 poten. Van de poten heb je er dus het meest.', { ...rij(5, i => ['b' + i, ['blad', i < 3 ? TX[i] : 122 + 116 * (i - 3), i < 3 ? 32 : 56, {}]]), ...rij(12, i => ['p' + i, ['poot', 48 + 24 * i, 84, {}]]), u: T(180, 184, '5 bladen en 12 poten') }],
  ['Deel door wat één tafel nodig heeft: bladen 5 : 1 = 5, poten 12 : 4 = 3. De kleinste uitkomst telt.', { ...rij(5, i => ['b' + i, ['blad', i < 3 ? TX[i] : 122 + 116 * (i - 3), i < 3 ? 32 : 56, {}]]), ...rij(12, i => ['p' + i, ['poot', 48 + 24 * i, 84, {}]]), u: T(180, 184, '5 : 1 = 5 en 12 : 4 = 3') }],
  ['Er komen 3 tafels. De poten zijn op: ondermaat. Er blijven 2 bladen over: overmaat.', { ...DRIE, b3: ['blad', 122, 136, {}], b4: ['blad', 238, 136, {}], u: T(180, 184, '3 tafels, 2 bladen over') }]
], MEUBEL);

/* Twee ballonnen: evenveel deeltjes, klein of groot. */
const BP = [[-30, -22], [4, -40], [32, -14], [-8, -4], [-36, 16], [22, 22], [-6, 36], [40, 8]], ballon = r => `<path d="M0 66L-7 76H7Z" fill="${r.kleur}" stroke="${INKT}" stroke-width="2"/><ellipse rx="62" ry="68" fill="${r.kleur}" fill-opacity=".4" stroke="${INKT}" stroke-width="2.5"/>`;
const ballonnen = (u, s = 0, m = 1) => ({ a: ['ballon', 92, 84, { kleur: KLEUR[4] }], b: ['ballon', 268, 84, { kleur: KLEUR[2] }], ...rij(8, i => ['p' + i, bol(92 + BP[(i + s) % 8][0], 84 + BP[(i + s) % 8][1], 3 * m, 'wit')]), ...rij(8, i => ['q' + i, bol(268 + BP[(i + s) % 8][0], 84 + BP[(i + s) % 8][1], 7 * m, 'grijs')]), ta: T(92, 182, 'helium', 16), tb: T(268, 182, 'koolstofdioxide', 16), u: T(180, 208, u) });
teken('cv-ballonnen', 'Twee ballonnen met evenveel moleculen. De moleculen in de ene zijn groter, maar de ballonnen zijn even groot.', 218, [
  ['In beide ballonnen zitten evenveel moleculen. De temperatuur en de druk zijn gelijk.', ballonnen('8 en 8 moleculen')],
  ['De ene soort is groter en zwaarder. Toch zijn de ballonnen even groot: een gas is bijna helemaal lege ruimte.', ballonnen('zelfde volume', 3)],
  ['In het echt zijn de moleculen nog veel kleiner. Ze nemen maar ongeveer een duizendste van de ruimte in.', ballonnen('bijna alles is leeg', 6, .35)]
], { ballon });

/* Popcorn: 20 korrels, 17 ploffen. */
const pop = r => r.p > .5 ? `<path d="M-9 4Q-16 -6 -6 -9Q0 -18 7 -9Q17 -7 10 3Q10 13 0 9Q-9 13 -9 4Z" fill="#fffbe8" stroke="${INKT}" stroke-width="1.6"/>` : `<path d="M0 -7Q7 0 4 6Q0 9 -4 6Q-7 0 0 -7Z" fill="#e0a526" stroke="${INKT}" stroke-width="1.6"/>`;
const mais = (p, u) => ({ pan: blok(180, 76, 300, 124, '#eef1f5', '', { rond: 14 }), ...rij(20, i => ['m' + i, ['pop', 60 + 26.6 * (i % 10), 50 + 52 * Math.floor(i / 10), { p: p && ![6, 13, 18].includes(i) ? 1 : 0 }]]), u: T(180, 172, u) });
teken('cv-popcorn', 'Twintig maiskorrels in een pan. Zeventien ploffen en drie niet. Dat is 85 procent.', 184, [
  ['In de pan liggen 20 maiskorrels. Als alles lukt, krijg je 20 stuks popcorn. Dat is de theoretische opbrengst.', mais(0, 'theorie: 20')],
  ['Er ploffen er 17. Drie korrels blijven hard. Dat is de werkelijke opbrengst.', mais(1, 'werkelijk: 17')],
  ['Het rendement is 17 : 20 × 100% = 85%. Meer dan 100% kan niet: je krijgt niet meer popcorn dan er korrels zijn.', mais(1, '17 : 20 × 100% = 85%')]
], { pop });

export const HULP = {
  'cv-mol': {
    snap: `<p>De mol is een <b>telwoord</b>, net als een dozijn. Een dozijn is altijd 12, van wat dan ook. Een mol is altijd 6,02·10²³.</p><div data-uh-anim="cv-dozijn"></div><p>Vraag je dus eerst af: wil ik het aantal weten of de massa?</p>`,
    meer: `<p>Hoe veel is 6,02·10²³? Stel dat je één mol blokjes hebt van 1 mm³, zo groot als een suikerkorrel. Samen is dat 6,02·10¹⁴ m³. Verdeel je dat over Nederland, dan krijg je dit:</p><div data-uh-anim="cv-laag"></div>
<p>Eén mol <b>water</b>moleculen is maar 18 mL, ongeveer een flinke slok. Zo klein zijn moleculen.</p>`
  },
  'cv-molmassa': { geen: 'optellen met atoommassa’s; het dozijn bij de vorige stap laat zien waarom elke stof een eigen molaire massa heeft' },
  'cv-massa-mol': {
    snap: `<p>Delen of vermenigvuldigen? Denk aan een bank die munten <b>weegt</b> in plaats van telt.</p><div data-uh-anim="cv-munten"></div>
<p>Van massa naar aantal is dus delen. Van aantal naar massa is vermenigvuldigen. Controleer het met de eenheden: g : (g/mol) = mol.</p>`
  },
  'cv-deeltjes': {
    snap: `<p>Een aantal moleculen is niet hetzelfde als een aantal atomen. Lees daarom goed <b>wat</b> je moet tellen. Bij een stof met twee atomen per molecuul gaat het zoals bij sokken.</p><div data-uh-anim="cv-sokken"></div>
<p>Kijk dus in de formule hoeveel atomen er in één molecuul zitten, en vermenigvuldig daarmee.</p>`
  },
  'cv-dichtheid': {
    snap: `<p>Zie het rekenschema als een weg met haltes. Je mag geen halte overslaan. Een voorbeeld met een verzonnen vloeistof: ρ = 0,90 g mL⁻¹ en M = 50 g mol⁻¹.</p><div data-uh-anim="cv-route"></div>
<p>Moet je terug, dan loop je dezelfde weg andersom. Keer wordt dan delen, en delen wordt keer.</p>`,
    voorkennis: [{ naar: '../../natuurkunde/dichtheid/index.html', tekst: 'Dichtheid', waarom: 'Daar oefen je rekenen met massa, volume en dichtheid.' }]
  },
  'cv-significant': {
    snap: `<p>Welke nullen tellen mee? Kijk wat er gebeurt als je <b>dezelfde meting</b> in een andere eenheid opschrijft.</p><div data-uh-anim="cv-nullen"></div>
<p>Nullen vooraan verdwijnen als je een andere eenheid kiest. Ze zeggen alleen waar de komma staat. De nul achteraan heb je echt gemeten.</p>`
  },
  'cv-afronden': {
    snap: `<p>Bij optellen telt niet het aantal cijfers, maar het aantal <b>decimalen</b>. Waarom? De minst precieze meting bepaalt hoe precies de som is.</p><div data-uh-anim="cv-zak"></div>
<p>Rond ook niet tussendoor af. Laat tussenantwoorden in je rekenmachine staan. Anders tel je de afrondfouten bij elkaar op.</p>`
  },
  'cv-gehaltes': {
    snap: `<p>Procent is per honderd, ppm is per <b>miljoen</b>. Hoe klein dat is, zie je op een weg.</p><div data-uh-anim="cv-ppm"></div>
<p>Reken eerst alles om naar dezelfde eenheid. Een voorbeeld: 12 mg in 4,0 kg. 4,0 kg = 4,0·10⁶ mg. Dan is het gehalte 12 : 4,0·10⁶ × 10⁶ = 3,0 ppm.</p>`
  },
  'cv-molariteit': {
    snap: `<p>Molariteit zegt niet hoeveel stof er is, maar hoeveel er <b>per liter</b> is. Vergelijk een kop en een kan thee.</p><div data-uh-anim="cv-thee"></div>
<p>Reken het volume altijd eerst om naar liter. Neem het volume van de hele oplossing, niet dat van het water dat je hebt toegevoegd.</p>`
  },
  'cv-behoud': { geen: 'één aftreksom' },
  'cv-molverhouding': {
    snap: `<p>De getallen in een reactievergelijking tellen <b>deeltjes</b>. Ze zeggen niets over grammen. Kijk naar tafels.</p><div data-uh-anim="cv-tafels"></div>
<p>Daarom reken je massa’s eerst om naar mol. Pas dan mag je de verhouding gebruiken.</p>`
  },
  'cv-stappenplan': {
    snap: `<p>Vijf stappen lijkt veel, maar het is één route: van gram naar gram, met een <b>brug via mol</b>.</p><div data-uh-anim="cv-brug"></div>
<p>Weet je al hoeveel mol je hebt, dan sta je al op de brug. Wordt er naar mol gevraagd, dan hoef je er niet af.</p>`
  },
  'cv-overmaat': {
    snap: `<p>De stof met het kleinste aantal mol is niet altijd in ondermaat. Je moet ook kijken hoeveel er <b>nodig</b> is. Kijk wat er gebeurt als je tafels bouwt.</p><div data-uh-anim="cv-ondermaat"></div>
<p>Zo doe je het ook met een reactie: deel van elke beginstof het aantal mol door de coëfficiënt. De kleinste uitkomst hoort bij de ondermaat.</p>`,
    voorkennis: [{ stap: 'cv-molverhouding', tekst: 'Molverhouding', waarom: 'Daar zie je wat de coëfficiënten betekenen.' }]
  },
  'cv-gaswet': {
    snap: `<p>De gaswet gaat vaak mis op de <b>eenheden</b>. Een voorbeeld: 2,00 mol gas bij 320 K en 1,20·10⁵ Pa.</p>
<ol><li>V = nRT : p = 2,00 × 8,314 × 320 : 1,20·10⁵</li><li>V = 0,0443 m³</li><li>1 m³ = 1000 L, dus V = 44,3 L</li></ol>
<p>R werkt alleen met pascal, kubieke meter en kelvin. Reken liter en graden Celsius dus eerst om.</p>`,
    meer: `<p>Waarom hangt het molair volume niet van de <b>soort gas</b> af? Een groot molecuul heeft toch meer plaats nodig?</p><div data-uh-anim="cv-ballonnen"></div>
<p>Bij hoge druk zitten de moleculen dicht op elkaar. Dan tellen hun grootte en hun onderlinge aantrekking wel mee, en klopt de ideale gaswet niet meer goed.</p>`
  },
  'cv-verdunnen': {
    snap: `<p>Bij verdunnen komt er alleen <b>water</b> bij. Van de opgeloste stof verdwijnt niets.</p><div data-uh-anim="cv-verdunnen"></div>
<p>Je kunt dus ook met een factor rekenen. Van 20,0 naar 400 mL is 20 keer zoveel. Een concentratie van 3,00 M wordt dan 3,00 : 20 = 0,150 M.</p>`
  },
  'cv-rendement': {
    snap: `<p>Er zijn twee opbrengsten: wat je <b>uitrekent</b> en wat je echt <b>krijgt</b>. Het rendement vergelijkt die twee. Net als bij popcorn.</p><div data-uh-anim="cv-popcorn"></div>
<p>Vergelijk altijd hetzelfde product. Deel dus niet de massa van het product door de massa van de beginstof.</p>`
  },
  vervolg: [
    { naar: '../zouten/vwo.html?niveau=havo', tekst: 'Zouten voor havo en vwo', waarom: 'Daar reken je met molverhoudingen aan oplossingen en neerslagen.' },
    { naar: '../zuren-basen/vwo.html?niveau=havo', tekst: 'Zuren en basen voor havo en vwo', waarom: 'Daar gebruik je de molariteit om de pH uit te rekenen.' }
  ]
};
