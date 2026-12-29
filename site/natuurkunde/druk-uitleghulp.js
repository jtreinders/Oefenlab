/* Hulpteksten bij Uitleg van Druk (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De teksten van de stappen staan in lessons in druk.html:
   vijf onderwerpen van vier stappen. STAPPEN geeft elke stap daarvan een vaste ID, in dezelfde volgorde.
   Spaarzaam: alleen bij een echt struikelpunt. De getallen in de voorbeelden komen niet in Oefenen voor. */
import './druk-hulpbeelden.js';
import { maak, zet, INKT, VAK, BLAUW, WIT, f, rij } from './hulpbeeld.js';

export const STAPPEN = [
  ['effect', 'grotere-kracht', 'groter-oppervlak', 'samen'],
  ['wat-is-druk', 'berekenen', 'terugrekenen', 'eenheden'],
  ['vierkante-meter', 'oppervlakte-getal', 'druk-getal', 'omrekenen'],
  ['sneeuwschoenen', 'fundering', 'scherp', 'optellen'],
  ['volgorde', 'gegevens', 'kracht', 'uitrekenen']
];

/* Dezelfde 12 N, verdeeld over steeds meer vierkante centimeters. */
export const KRACHT = 12, HOKJES = [3, 6, 12];
const tegel = () => `<rect x="-12" y="0" width="24" height="12" fill="${BLAUW}" stroke="${INKT}" stroke-width="1.6"/>`;
export const VERDEEL = zet('dr-verdeel', maak({ naam: 'Twaalf blokjes van 1 newton op 3, 6 en 12 vierkante centimeter. Er staan er dan 4, 2 en 1 op elke vierkante centimeter.', hoog: 188, soorten: { tegel }, scenes: HOKJES.map((n, k) => ({
  tekst: [`Je hebt ${KRACHT} blokjes van 1 N. Ze staan op 3 cm². Op elke cm² drukt dus 4 N.`, 'Dezelfde 12 blokjes staan nu op 6 cm². Op elke cm² drukt nog maar 2 N.', 'Nu op 12 cm². Op elke cm² drukt 1 N. De kracht samen is nog steeds 12 N.'][k],
  items: { ...rij(n, i => ['t' + i, ['tegel', 180 + (i - (n - 1) / 2) * 26, 124, {}]]), ...rij(KRACHT, j => ['b' + j, ['blok', 180 + (j % n - (n - 1) / 2) * 26, 112 - Math.floor(j / n) * 23, { b: 22, h: 21, k: VAK }]]), t: ['tekst', 180, 168, { t: `${KRACHT} N op ${n} cm² = ${KRACHT / n} N/cm²`, m: 17 }] } })) }));

/* Een vierkante meter: 100 rijen van 100 hokjes van 1 cm. Schaal: 1 cm = 1,7 px. */
const CM = 1.7;
const meter = r => { const b = r.breed * CM, h = r.rijen * CM; let l = ''; for (let k = 10; k < r.breed; k += 10) l += `M${f(k * CM)} 0V${f(h)}`; for (let k = 10; k < r.rijen; k += 10) l += `M0 ${f(k * CM)}H${f(b)}`; return `<rect width="${100 * CM}" height="${100 * CM}" fill="${WIT}" stroke="${INKT}" stroke-width="2"/><rect data-hokjes="${Math.round(r.breed) * Math.round(r.rijen)}" width="${f(b)}" height="${f(h)}" fill="${VAK}"/><path d="${l}" stroke="${WIT}" stroke-width="1"/>`; };
const vlak = (breed, rijen, t) => ({ m: ['meter', 34, 14, { breed, rijen }], z: ['tekst', 119, 204, { t: '100 cm' }], n: ['getal', 280, 92, { v: breed * rijen, m: 26 }], t: ['tekst', 280, 118, { t }] });
const teller = r => `<text font-size="26" font-weight="700" text-anchor="middle" fill="${INKT}">${String(Math.round(r.v)).replace(/\B(?=(\d{3})+$)/g, '\u00a0')}</text>`;
export const METER = zet('dr-meter', maak({ naam: 'Een vierkant van 1 meter wordt gevuld met hokjes van 1 vierkante centimeter: eerst een rij van 100, dan 10 rijen, dan 100 rijen.', hoog: 214, soorten: { meter, getal: teller }, scenes: [
  { tekst: 'Dit vierkant is 1 m bij 1 m. Linksboven zit één hokje van 1 cm bij 1 cm. Het is bijna niet te zien.', items: { ...vlak(1, 1, 'hokje van 1 cm²'), p: ['pijl', 96, 62, { dx: -54, dy: -42 }] } },
  { tekst: 'Op één rij passen 100 hokjes, want 1 m = 100 cm.', items: vlak(100, 1, 'in één rij') },
  { tekst: 'Tien rijen: 10 × 100 = 1 000 hokjes. Het vierkant is nog lang niet vol.', items: vlak(100, 10, 'in 10 rijen') },
  { tekst: 'Er passen 100 rijen onder elkaar. Dat zijn 100 × 100 = 10 000 hokjes van 1 cm².', items: vlak(100, 100, 'in 100 rijen') }
] }));

/* Spijkerbed: 600 N op 1, 4 en 1200 spijkers. */
export const GEWICHT = 600, SPIJKERS = [1, 4, 1200];
const spijker = () => `<path d="M0 0L-4 14V44H4V14Z" fill="#8b97ab" stroke="${INKT}" stroke-width="1.2"/>`;
const ligger = () => `<rect x="-140" y="-10" width="280" height="10" rx="4" fill="#d9b886" stroke="${INKT}" stroke-width="1.6"/><circle cx="-116" cy="-26" r="13" fill="${VAK}" stroke="${INKT}" stroke-width="1.8"/><rect x="-100" y="-34" width="92" height="22" rx="10" fill="${VAK}" stroke="${INKT}" stroke-width="1.8"/><rect x="-12" y="-30" width="140" height="17" rx="8" fill="${BLAUW}" stroke="${INKT}" stroke-width="1.8"/>`;
const bed = (n, getekend, stap) => ({ vloer: ['lijn', 24, 146, { dx: 312, dy: 0, d: 3 }], l: ['ligger', 180, 102, {}], ...rij(getekend, i => ['s' + i, ['spijker', 180 + (i - (getekend - 1) / 2) * stap, 102, {}]]), w: ['tekst', 180, 36, { t: 'samen 600 N', m: 17 }], t: ['tekst', 180, 176, { t: `${n} spijker${n > 1 ? 's' : ''}: ${String(GEWICHT / n).replace('.', ',')} N per spijker`, m: 17 }] });
export const BED = zet('dr-bed', maak({ naam: 'Iemand ligt op een plank. Die rust eerst op één spijker, dan op vier en dan op heel veel spijkers. De kracht per spijker wordt steeds kleiner.', hoog: 190, soorten: { spijker, ligger }, scenes: [
  { tekst: 'Iemand duwt met 600 N omlaag. Rust alles op één spijker, dan krijgt die ene punt de hele 600 N.', items: bed(1, 1, 0) },
  { tekst: 'Met 4 spijkers krijgt elke punt 150 N. Dat is nog steeds veel te veel.', items: bed(4, 4, 70) },
  { tekst: 'Een spijkerbed heeft er bijvoorbeeld 1200. Dan krijgt elke punt maar 0,5 N. We tekenen hier een deel van de spijkers.', items: bed(1200, 27, 10) }
] }));

export const HULP = {
  effect: { geen: 'benoemt alleen de twee dingen die tellen; de volgende stappen laten ze zien' },
  'grotere-kracht': { geen: 'één duidelijke regel' },
  'groter-oppervlak': {
    snap: `<p>Waar blijft de kracht als het oppervlak groter wordt? Hij is niet weg. Hij wordt <b>verdeeld</b>. Elke vierkante centimeter krijgt dan een kleiner deel. Kijk maar naar de blokjes.</p><div data-uh-anim="dr-verdeel"></div>`
  },
  samen: { geen: 'voegt de twee vorige stappen samen' },
  'wat-is-druk': { geen: 'benoemt alleen het begrip en het symbool' },
  berekenen: {
    snap: `<p>Wat deel je door wat? De eenheid vertelt het. N/cm² lees je als newton <b>per</b> vierkante centimeter. Dus eerst de newton, dan delen door de cm².</p><p class="uh-som">90 N op 30 cm²: p = 90 / 30 = 3 N/cm²</p><p>Op elke vierkante centimeter drukt dus 3 N.</p>
<div data-uh-anim="dr-hokjes"></div>`,
    voorkennis: [{ stap: 'groter-oppervlak', tekst: 'Kracht verdelen over een oppervlak', waarom: 'Daar zie je met blokjes wat N/cm² betekent.' }]
  },
  terugrekenen: {
    snap: `<p>Weet je niet meer of je moet delen of vermenigvuldigen? Vul makkelijke getallen in: 3 = 6 / 2.</p><ul><li>Dan is 6 = 3 × 2. Dus <b>F = p · A</b>.</li><li>En 2 = 6 / 3. Dus <b>A = F / p</b>.</li></ul><p>Het getal boven de streep vind je dus door te vermenigvuldigen.</p>
<div data-uh-anim="dr-wissel"></div>`
  },
  eenheden: {
    meer: `<p>Een pascal is heel <b>weinig</b>. Een vel papier dat plat op tafel ligt, drukt met ongeveer 0,8 Pa.</p><p>De lucht om je heen drukt met ongeveer 100 000 Pa. Dat is 10 N op elke cm² van je lichaam, alsof er overal een pak suiker op staat. Je merkt er niets van, want je lichaam drukt van binnenuit even hard terug.</p>
<div data-uh-anim="dr-lucht"></div>`
  },
  'vierkante-meter': { voorkennis: [{ naar: '../rekenen/maten-omrekenen.html', tekst: 'Maten omrekenen', waarom: 'Daar oefen je oppervlaktematen omrekenen.' }],
    snap: `<p>1 m is 100 cm. Waarom is 1 m² dan geen 100 cm²? Een vierkant is niet alleen 100 cm <b>breed</b>, maar ook 100 cm <b>hoog</b>.</p><div data-uh-anim="dr-meter"></div>`
  },
  'oppervlakte-getal': {
    snap: `<p>De oppervlakte verandert niet. Alleen de maat waarmee je telt. Met een <b>grote</b> maat heb je er weinig nodig, met een <b>kleine</b> maat veel.</p><p>Het is net als geld: één briefje van 10 euro is evenveel als 1000 centen. Het getal bij de grote eenheid is kleiner.</p>
<div data-uh-anim="dr-geld"></div>`
  },
  'druk-getal': {
    snap: `<p>Het getal wordt groter, maar de druk niet. Je kijkt alleen naar een groter stuk. Stel: op <b>elke</b> cm² drukt 1 N. Hoeveel drukt er dan op een hele m²?</p><p>In 1 m² zitten 10 000 stukjes van 1 cm². Op elk stukje drukt 1 N. Samen is dat 10 000 N op 1 m², dus 10 000 Pa.</p>
<div data-uh-anim="dr-stukjes"></div>`
  },
  omrekenen: { geen: 'vat de vorige stappen samen, met een voorbeeld' },
  sneeuwschoenen: { geen: 'duidelijk voorbeeld van een groter oppervlak' },
  fundering: { geen: 'zelfde idee als bij de sneeuwschoenen' },
  scherp: {
    meer: `<p>Eén spijker prikt door je schoen. Toch kan een artiest op een <b>bed van spijkers</b> liggen. Hoe kan dat?</p><div data-uh-anim="dr-bed"></div><p>Doe dit nooit zelf na. Bij het gaan liggen of opstaan rust je op een paar spijkers, en dan gaat het mis.</p>`
  },
  optellen: { geen: 'heeft al een uitgewerkt voorbeeld met een zelfcheck' },
  volgorde: { geen: 'zegt alleen dat je in een vaste volgorde werkt' },
  gegevens: { geen: 'één duidelijke handeling' },
  kracht: { voorkennis: [{ naar: 'krachten/krachten-tekenen.html', tekst: 'Krachten tekenen', waarom: 'Daar leer je het verschil tussen massa en zwaartekracht.' }],
    snap: `<p>Kilogram is een <b>massa</b>, geen kracht. In p = F / A hoort een kracht, in newton. Een krukje van 5 kg heeft drie poten van elk 8 cm²:</p><ol><li>F = 5 · 10 = 50 N</li><li>A = 3 × 8 = 24 cm²</li></ol><p>Tel alle poten mee, want ze dragen het krukje <b>samen</b>. Neem je één poot, dan komt er een drie keer te grote druk uit.</p>
<div data-uh-anim="dr-kruk"></div>`
  },
  uitrekenen: { geen: 'de som is al uitgelegd bij Rekenen met druk' },
  vervolg: [
    { naar: 'drijvenlab/index.html', tekst: 'Drijven en zinken', waarom: 'Zie hoe de druk in water toeneemt als je dieper gaat.' },
    { naar: 'gaslab.html', tekst: 'Gassen en druk', waarom: 'Zie hoe botsende deeltjes druk maken.' },
    { naar: '../techniek/hydraulieklab/index.html', tekst: 'Hydrauliek', waarom: 'Til met druk een zware auto op.' }
  ]
};
