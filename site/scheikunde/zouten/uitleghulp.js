/* Hulpteksten bij Uitleg van Zouten (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in WALK in index.html.
   Oefenen trekt uit alle zouten van het lab. Daarom staan hier letters, dansers en fietsen in plaats van een zout. */
import '../uitlegbeeld.js';
import { FIETSDELEN } from '../fietsdelen.js';
const { maak, zet, INKT } = globalThis.UitlegBeeld, rij = (n, f) => Object.fromEntries(Array.from({ length: n }, (_, i) => f(i)));
const T = (x, y, t, m = 17) => ['tekst', x, y, { t, m }], PLUS = 2, MIN = 4;

/* Geleiden: twaalf ionen tussen twee platen. */
const lamp = r => `<circle r="${(15 + 9 * r.aan).toFixed(1)}" fill="#fde68a" opacity="${r.aan.toFixed(2)}"/><circle r="13" fill="${r.aan > .5 ? '#fcd34d' : '#fff'}" stroke="${INKT}" stroke-width="2.5"/><path d="M-6 -6L6 6M6 -6L-6 6" stroke="${INKT}" stroke-width="2"/>`;
const kring = aan => ({ d1: ['lijn', 40, 34, { dx: 126, dy: 0, d: 2.5 }], d2: ['lijn', 194, 34, { dx: 126, dy: 0, d: 2.5 }], d3: ['lijn', 40, 34, { dx: 0, dy: 40, d: 2.5 }], d4: ['lijn', 320, 34, { dx: 0, dy: 40, d: 2.5 }], pl: ['blok', 40, 124, { b: 12, h: 104, k: 'grijs' }], pr: ['blok', 320, 124, { b: 12, h: 104, k: 'grijs' }], tl: T(18, 128, '+', 20), tr: T(342, 128, '−', 20), lamp: ['lamp', 180, 34, { aan }] });
const ion = P => rij(12, i => ['i' + i, ['bol', ...P(i), { r: 13, k: (i + (i >> 2)) % 2 ? MIN : PLUS, t: (i + (i >> 2)) % 2 ? '−' : '+', m: 18 }]]), isMin = i => (i + (i >> 2)) % 2;
const LOS = [[82, 88], [150, 84], [216, 92], [284, 86], [98, 128], [168, 122], [240, 130], [290, 120], [78, 160], [140, 158], [204, 160], [272, 158]];
const telkant = i => Array.from({ length: i }, (_, n) => n).filter(n => isMin(n) === isMin(i)).length;
export const GELEIDEN = zet('zt-geleiden', maak({ naam: 'Ionen tussen twee platen met een lamp. In het vaste zout staan ze stil en is de lamp uit. In water bewegen ze naar de platen en brandt de lamp.', hoog: 206, soorten: { lamp }, scenes: [
  { tekst: 'Een vast zout. Er is lading genoeg, maar elk ion zit vast op zijn plek. Er loopt geen stroom. De lamp is uit.', items: { ...kring(0), ...ion(i => [141 + 26 * (i % 4), 98 + 26 * (i >> 2)]), t: T(180, 199, 'vast zout') } },
  { tekst: 'Nu is het zout opgelost in water. De ionen zijn los en kunnen bewegen.', items: { ...kring(0), ...ion(i => LOS[i]), t: T(180, 199, 'opgelost') } },
  { tekst: 'De min-ionen gaan naar de plus-kant en de plus-ionen naar de min-kant. Bewegende lading is stroom: de lamp brandt.', items: { ...kring(1), ...ion(i => [isMin(i) ? 64 + 28 * (telkant(i) % 2) : 296 - 28 * (telkant(i) % 2), 94 + 28 * (telkant(i) >> 1)]), t: T(180, 199, 'er loopt stroom') } }
] }));

export const FIETS = zet('zt-fiets', maak({ naam: 'Een fiets valt uit elkaar in één frame en twee wielen.', hoog: 176, soorten: FIETSDELEN, scenes: [
  { tekst: 'Een fiets: 1 frame en 2 wielen. Als formule schrijf je FW₂. De 2 staat laag, achter de W.', items: { f: ['frame', 180, 96, {}], a: ['wiel', 163, 96, {}], b: ['wiel', 197, 96, {}], t: T(180, 156, 'FW₂', 20) } },
  { tekst: 'Haal de fiets uit elkaar. Je krijgt 1 frame en 2 losse wielen. De 2 staat nu vóór de W.', items: { f: ['frame', 84, 96, {}], p: T(158, 96, '+', 24), a: ['wiel', 222, 90, {}], b: ['wiel', 262, 90, {}], t: T(180, 156, 'FW₂ → F + 2 W', 20) } }
] }));

/* Dansparen: plus danst alleen met min. */
const danser = r => `<circle cy="-34" r="10" fill="${r.min ? '#7aa3d8' : '#f4b03c'}" stroke="${INKT}" stroke-width="1.6"/><path d="M-14 14V-8q0 -13 14 -13t14 13V14z" fill="${r.min ? '#7aa3d8' : '#f4b03c'}" stroke="${INKT}" stroke-width="1.6"/><text y="7" font-size="16" font-weight="700" text-anchor="middle" fill="${INKT}">${r.t}</text>`;
const dans = P => Object.fromEntries(['A⁺', 'B⁻', 'C⁺', 'D⁻'].map((t, i) => [t[0], ['danser', P[i], 100, { t, min: i % 2 }]]));
export const DANS = zet('zt-dans', maak({ naam: 'Twee dansparen laten los en wisselen van partner. Er zijn twee nieuwe paren.', hoog: 164, soorten: { danser }, scenes: [
  { tekst: 'Twee dansparen: A met B en C met D. Een plus danst alleen met een min.', items: { ...dans([72, 104, 256, 288]), t: T(180, 150, 'AB en CD') } },
  { tekst: 'Giet je de oplossingen samen, dan zijn alle ionen los. Iedereen kan een andere partner kiezen.', items: { ...dans([54, 138, 222, 306]), t: T(180, 150, 'alles los') } },
  { tekst: 'Er zijn maar twee nieuwe paren: A met D en C met B. Alleen die twee zoek je op in de tabel.', items: { ...dans([72, 288, 256, 104]), t: T(180, 150, 'nieuw: AD en CB') } }
] }));

/* De tribune: A en D vormen de neerslag, B en C kijken toe. */
const bak = r => `<path d="M-100 -124V0H100V-124" fill="#eaf4fb" stroke="${INKT}" stroke-width="3"/>`, bol = (t, x, y) => ['bol', x, y, { r: 16, k: t.includes('⁻') ? MIN : PLUS, t, m: 14 }];
const VELD = { bak: ['bak', 116, 160, {}] };
const zitjes = { z1: ['blok', 290, 148, { b: 110, h: 24, k: 'grijs' }], z2: ['blok', 306, 112, { b: 78, h: 48, k: 'grijs' }] };
export const TRIBUNE = zet('zt-tribune', maak({ naam: 'Vier soorten ionen in een bak. Twee soorten vormen een neerslag op de bodem, de andere twee kijken toe vanaf de tribune.', hoog: 196, soorten: { bak }, scenes: [
  { tekst: 'Vier soorten ionen zwemmen door elkaar: A⁺, B⁻, C⁺ en D⁻.', items: { ...VELD, a0: bol('A⁺', 46, 66), d0: bol('D⁻', 118, 60), a1: bol('A⁺', 178, 104), d1: bol('D⁻', 66, 130), b0: bol('B⁻', 104, 104), c0: bol('C⁺', 184, 58) } },
  { tekst: 'A⁺ en D⁻ vormen samen een slecht oplosbaar zout. Zij klonteren samen en zakken: dat is de neerslag.', items: { ...VELD, a0: bol('A⁺', 70, 142), d0: bol('D⁻', 101, 142), a1: bol('A⁺', 132, 142), d1: bol('D⁻', 163, 142), b0: bol('B⁻', 74, 78), c0: bol('C⁺', 160, 70), t: T(116, 186, 'neerslag: AD', 16) } },
  { tekst: 'B⁻ en C⁺ doen niets. Zij zitten op de tribune en kijken toe. Daarom staan ze niet in de neerslagvergelijking.', items: { ...VELD, ...zitjes, a0: bol('A⁺', 70, 142), d0: bol('D⁻', 101, 142), a1: bol('A⁺', 132, 142), d1: bol('D⁻', 163, 142), b0: bol('B⁻', 250, 119), c0: bol('C⁺', 306, 71), t: T(116, 186, 'neerslag: AD', 16), t2: T(290, 186, 'tribune', 16) } }
] }));

/* Vlamkleur: het elektron springt naar buiten en valt terug. */
const ringen = () => `<circle r="38" fill="none" stroke="#8a94a6" stroke-width="2"/><circle r="72" fill="none" stroke="#8a94a6" stroke-width="2" stroke-dasharray="5 5"/><circle r="14" fill="#c4b5fd" stroke="${INKT}" stroke-width="1.6"/>`, golf = () => `<path d="M0 0q9 -16 18 0t18 0t18 0t18 0t18 0" fill="none" stroke="#b27700" stroke-width="7"/><path d="M0 0q9 -16 18 0t18 0t18 0t18 0t18 0" fill="none" stroke="#ffc21a" stroke-width="4"/>`;
const elektron = (x, y) => ['bol', x, y, { r: 9, k: MIN, t: '−', m: 16 }];
export const VLAM = zet('zt-vlam', maak({ naam: 'Een elektron springt door de vlam naar een buitenste baan, valt terug en zendt geel licht uit.', hoog: 196, soorten: { ringen, golf }, scenes: [
  { tekst: 'Een atoom natrium, sterk vereenvoudigd. Het buitenste elektron zit op zijn vaste plek.', items: { r: ['ringen', 130, 98, {}], e: elektron(168, 98) } },
  { tekst: 'De hete vlam geeft energie. Het elektron springt naar een plek verder van de kern.', items: { r: ['ringen', 130, 98, {}], e: elektron(202, 98), p: ['pijl', 262, 98, { dx: -40, dy: 0, k: '#c2410c' }], t: T(270, 78, 'energie erin', 15) } },
  { tekst: 'Meteen valt het terug. De energie komt vrij als licht. Bij natrium is dat precies geel.', items: { r: ['ringen', 130, 98, {}], e: elektron(168, 98), g: ['golf', 222, 98, {}], t: T(270, 78, 'licht eruit', 15) } }
] }));

export const HULP = {
  'zt-ionen': {
    snap: `<p>Een vast zout zit vol lading. Waarom geleidt het dan geen stroom? Stroom is lading die <b>beweegt</b>. In een rooster zit elk ion vast. Pas in water, of als het zout smelt, komen de ionen los.</p><div data-uh-anim="zt-geleiden"></div>`
  },
  'zt-oplossen': {
    snap: `<p>Bij NaCl krijg je van elk ion één. Staat er een klein getal in de formule, dan krijg je er meer. Dat getal komt dan <b>vóór</b> het ion te staan. Vergelijk het met een fiets die je uit elkaar haalt.</p><div data-uh-anim="zt-fiets"></div>`,
    voorkennis: [{ naar: '../formulelab.html', tekst: 'Formules en namen', waarom: 'Daar zie je waar het kleine getal in een zoutformule vandaan komt.' }]
  },
  'zt-indampen': { geen: 'het omgekeerde van de vorige stap; het beeld laat het zien' },
  'zt-tabel': { geen: 'aflezen uit een tabel; onder de stap staat een tabel waarop je kunt klikken' },
  'zt-helder': {
    snap: `<p>Hoe weet je welke <b>nieuwe combinaties</b> er zijn? Denk aan twee dansparen die van partner wisselen. Een positief ion danst alleen met een negatief ion.</p><div data-uh-anim="zt-dans"></div>`
  },
  'zt-neerslag': {
    snap: `<p>Een voetbalstadion heeft spelers en publiek. Twee soorten ionen spelen mee: zij vormen de neerslag. De andere twee zitten op de <b>tribune</b>. Ze zijn er wel, maar ze doen niet mee.</p><div data-uh-anim="zt-tribune"></div>`
  },
  'zt-filtreren': { geen: 'noemt twee woorden; het beeld laat zien wat waar zit' },
  'zt-verwijderen': {
    snap: `<p>Je wilt alleen I⁻ toevoegen. Waarom gebruik je dan een heel zout? Omdat losse ionen <b>niet in een potje</b> zitten. Bij een negatief ion hoort altijd een positief ion.</p>
<p>Kies als partner een ion dat zelf nooit neerslaat. K⁺ en Na⁺ zijn altijd goed. Zij blijven gewoon in het water zitten.</p>`,
    voorkennis: [{ stap: 'zt-neerslag', tekst: 'Een neerslag ontstaat', waarom: 'Daar zie je welke ionen meedoen en welke niet.' }]
  },
  'zt-herkennen': {
    meer: `<p>Waar komt die kleur vandaan? In een hete vlam <b>springt</b> een elektron naar een plek verder van de kern. Daarna valt het terug. Dan komt er licht vrij.</p>
<p>Elk metaal heeft zijn eigen sprongen en dus zijn eigen kleur. Met dezelfde truc krijgt <b>vuurwerk</b> zijn kleuren.</p><div data-uh-anim="zt-vlam"></div>`
  },
  'zt-drinkwater': { geen: 'noemt de stappen; de blokschema’s staan onder de stap en in Oefenen gaat het om de volgorde' },
  vervolg: [
    { naar: '../schoonmaak/index.html', tekst: 'Zeep en schoonmaken', waarom: 'Daar zie je wat hard water met zeep doet.' },
    { naar: '../zuren-basen/index.html', tekst: 'Zuren en basen', waarom: 'Daar werk je verder met ionen in water.' }
  ]
};
