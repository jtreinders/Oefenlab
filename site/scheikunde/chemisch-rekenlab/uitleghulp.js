/* Hulpteksten bij Uitleg van Chemisch rekenen, vmbo (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen komen uit kern.js (fasenEen, overmaatFasen,
   procentFasen) en uit lijstUitleg in index.html. STAPPEN geeft ze per soort voorbeeld een vaste ID; elk voorbeeld van dezelfde soort deelt dezelfde hulp. */
import { T, rij, blok, teken, INKT, KLEUR } from '../hulpbouw.js';

export const STAPPEN = {
  een: ['cr-vraag', 'cr-atoom', 'cr-optellen', 'cr-verhouding', 'cr-massa', 'cr-een', 'cr-deel', 'cr-keer', 'cr-herhaal', 'cr-antwoord'],
  over: ['co-vraag', 'co-atoom', 'co-optellen', 'co-verhouding', 'co-begin', 'co-nodig', 'co-vergelijk', 'co-verder', 'co-product', 'co-antwoord'],
  pct: ['cp-vraag', 'cp-kolom', 'cp-weet', 'cp-een', 'cp-pijl', 'cp-herhaal', 'cp-antwoord'],
  deeltje: ['cd-formule', 'cd-atoom', 'cd-tel'],
  aanpak: ['ca-zoek', 'ca-nodig', 'ca-kies']
};
/** De ID's bij een lijst stappen. Bij overmaat zijn "verder" en "product" er niet altijd: dat staat in de titel. */
export function stapIds(soort, lijst) {
  const S = STAPPEN[soort];
  if (soort !== 'over') return lijst.map((_, i) => S[i]);
  return lijst.map((s, i) => i < 7 ? S[i] : i === lijst.length - 1 ? 'co-antwoord' : s.t.includes('Reken verder') ? 'co-verder' : 'co-product');
}

/* Tosti: 2 boterhammen van 35 g en 1 plak kaas van 20 g. */
const brood = r => `<path d="M-24 13V-4Q-32 -16 -18 -17H18Q32 -16 24 -4V13Z" fill="#e8bd7a" stroke="${INKT}" stroke-width="2"/>`, kaas = () => `<rect x="-25" y="-5" width="50" height="10" fill="#ffd84d" stroke="${INKT}" stroke-width="2"/>`, TOSTI = { brood, kaas };
teken('cr-tosti', 'Een tosti van twee boterhammen en één plak kaas. De massa van twee boterhammen telt, niet van één.', 200, [
  ['Eén boterham weegt 35 g en één plak kaas weegt 20 g.', { b0: ['brood', 80, 80, {}], k: ['kaas', 280, 84, {}], tb: T(80, 124, '35 g'), tk: T(280, 124, '20 g') }],
  ['Voor één tosti heb je 2 boterhammen nodig en 1 plak kaas. Die 2 is het getal vóór de formule.', { b0: ['brood', 80, 60, {}], b1: ['brood', 80, 98, {}], k: ['kaas', 280, 84, {}], tb: T(80, 140, '2 boterhammen'), tk: T(280, 140, '1 plak kaas') }],
  ['Reken met alles wat erin gaat: 2 × 35 = 70 g brood bij 1 × 20 = 20 g kaas. De verhouding is 70 : 20.', { b0: ['brood', 180, 60, {}], k: ['kaas', 180, 79, {}], b1: ['brood', 180, 102, {}], tb: T(80, 150, '2 × 35 = 70 g'), tk: T(280, 150, '1 × 20 = 20 g'), u: T(180, 186, '70 : 20') }]
], TOSTI);
const PL = [66, 180, 294], tosti = i => ({ ['b' + 2 * i]: ['brood', PL[i], 60, {}], ['b' + (2 * i + 1)]: ['brood', PL[i], 102, {}], ['k' + i]: ['kaas', PL[i], 79, {}] });
const klaar = { ...tosti(0), ...tosti(1), ...tosti(2), k3: ['kaas', 140, 146, {}], k4: ['kaas', 220, 146, {}] };
teken('co-tostis', 'Zes boterhammen en vijf plakken kaas. Er komen drie tosti’s, het brood is op en er blijven twee plakken kaas over.', 200, [
  ['Je hebt 6 boterhammen en 5 plakken kaas. Er is dus meer brood dan kaas. Wat is het eerst op?', { ...rij(6, i => ['b' + i, ['brood', 32 + 59 * i, 60, {}]]), ...rij(5, i => ['k' + i, ['kaas', 52 + 64 * i, 116, {}]]), u: T(180, 186, '6 boterhammen, 5 plakken kaas') }],
  ['In elke tosti gaan 2 boterhammen. Na 3 tosti’s is het brood op. Brood is in ondermaat.', { ...klaar, u: T(180, 186, '3 tosti’s, brood op') }],
  ['Er blijven 2 plakken kaas over: kaas is in overmaat. Hoeveel tosti’s je krijgt, hangt af van het brood.', { ...klaar, u: T(180, 186, 'over: 2 plakken kaas') }]
], TOSTI);

/* Appels: 4 appels wegen 600 g, via 1 appel naar 6 appels. */
const appel = () => `<path d="M0 -10C-16 -20 -24 -2 -14 12Q-6 20 0 14Q6 20 14 12C24 -2 16 -20 0 -10Z" fill="#e0605e" stroke="${INKT}" stroke-width="2"/><path d="M0 -10Q1 -18 6 -21" fill="none" stroke="${INKT}" stroke-width="2.5"/>`;
const appels = (n, g, u) => ({ ...rij(n, i => ['a' + i, ['appel', 180 + (i - (n - 1) / 2) * 50, 62, {}]]), n: T(180, 120, n + (n === 1 ? ' appel' : ' appels')), g: T(180, 146, g, 20), u: T(180, 182, u, 16) });
teken('cr-appels', 'Vier appels wegen 600 gram. Eén appel weegt dan 150 gram en zes appels wegen 900 gram.', 194, [
  ['4 appels wegen samen 600 g. Hoeveel wegen 6 appels? Van 4 naar 6 is lastig in één keer.', appels(4, '600 g', '4 appels → 600 g')],
  ['Ga eerst naar 1 appel. Deel allebei door 4: 600 : 4 = 150 g.', appels(1, '150 g', 'aantal : 4 en massa : 4')],
  ['Nu is elk aantal makkelijk. Doe allebei keer 6: 150 × 6 = 900 g.', appels(6, '900 g', 'aantal × 6 en massa × 6')]
], { appel });

/* 1 kg benzine (als octaan) met 3,5 kg zuurstof geeft 3,1 kg CO₂ en 1,4 kg water. 1 kg = 30 px. */
const KG = 30, last = (id, x, m, k, t) => ({ [id]: blok(x, 150 - m * KG / 2, 74, m * KG, k, ''), ['t' + id]: T(x, 142 - m * KG, t, 16) });
const vloer = { v: ['lijn', 20, 150, { dx: 320, dy: 0, d: 3 }] };
teken('cr-benzine', 'Eén kilo benzine reageert met drie en een halve kilo zuurstof. Er ontstaat drie kilo koolstofdioxide en ruim één kilo water.', 206, [
  ['Een auto verbrandt 1 kg benzine.', { ...vloer, ...last('b', 60, 1, 2, '1 kg'), nb: T(60, 172, 'benzine', 16) }],
  ['Daar is veel zuurstof uit de lucht voor nodig: ongeveer 3,5 kg.', { ...vloer, ...last('b', 60, 1, 2, '1 kg'), ...last('o', 144, 3.5, '#ef6a6a', '3,5 kg'), nb: T(60, 172, 'benzine', 16), no: T(144, 172, 'zuurstof', 16) }],
  ['Uit de uitlaat komt dan ongeveer 3,1 kg CO₂ en 1,4 kg water. Samen weer 4,5 kg.', { ...vloer, ...last('c', 216, 3.1, 'grijs', '3,1 kg'), ...last('w', 300, 1.4, 4, '1,4 kg'), nc: T(216, 172, 'CO₂', 16), nw: T(300, 172, 'water', 16), u: T(180, 198, 'voor: 4,5 kg · na: 4,5 kg', 16) }]
]);

/* Siroop: 20 g in 180 g water. 1 g = 1,5 px. */
const S = (b, u, extra) => ({ s: blok(45, 76, 30, 60, 3), ...(b ? { w: blok(195, 76, 270, 60, 4, '180 g water') } : {}), ts: T(45, 38, '20 g siroop', 15, { a: 'middle' }), ...extra, u: T(180, 182, u) });
teken('cp-siroop', 'Een balk van 20 gram siroop en 180 gram water. De hele balk is 200 gram en dus 100 procent.', 192, [
  ['Je neemt 20 g siroop.', S(false, '20 g siroop')],
  ['Je doet er 180 g water bij. Nu heb je limonade.', S(true, '20 g + 180 g')],
  ['Het geheel is alles samen: 200 g. Dat is 100%, dus niet de 180 g water.', S(true, '200 g = 100%', { l: ['lijn', 30, 124, { dx: 300, dy: 0, d: 4 }], g: T(180, 148, '200 g limonade', 16) })],
  ['De siroop is 20 van de 200 g. Dat is 10% van de limonade.', S(true, '20 : 200 × 100% = 10%', { l: ['lijn', 30, 124, { dx: 30, dy: 0, d: 4, k: '#b3261e' }] })]
]);

/* Driewieler: 1 frame van 5 kg en 3 wielen van 1 kg. */
const wiel = () => `<circle r="17" fill="#fff" stroke="${INKT}" stroke-width="4"/><circle r="3" fill="${INKT}"/>`, driewiel = () => `<path d="M-46 0H20M-20 0L-6 -36H26L46 0M26 -36L20 -56M10 -58H32M-6 -36V-46M-16 -47H4" fill="none" stroke="${KLEUR[2]}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
teken('cd-driewieler', 'Een driewieler bestaat uit één frame van 5 kilo en drie wielen van 1 kilo. Samen is dat 8 kilo.', 196, [
  ['Een driewieler heeft 1 frame van 5 kg en 3 wielen van 1 kg.', { f: ['driewiel', 90, 102, {}], ...rij(3, i => ['w' + i, ['wiel', 206 + 54 * i, 100, {}]]), a: T(90, 150, '5 kg'), b: T(260, 150, '1 kg per wiel') }],
  ['De 3 hoort alleen bij de wielen: 3 × 1 = 3 kg. Het frame tel je één keer.', { f: ['driewiel', 90, 102, {}], ...rij(3, i => ['w' + i, ['wiel', 226 + 34 * i, 100, {}]]), a: T(90, 150, '1 × 5 = 5 kg'), b: T(260, 150, '3 × 1 = 3 kg') }],
  ['Samen is dat 5 + 3 = 8 kg. Dus niet 3 × (5 + 1) = 18 kg.', { f: ['driewiel', 180, 102, {}], w0: ['wiel', 134, 102, {}], w1: ['wiel', 160, 102, {}], w2: ['wiel', 226, 102, {}], u: T(180, 164, '5 + 3 = 8 kg') }]
], { wiel, driewiel });

const OPZOEKEN = 'opzoeken in Binas; het beeld laat de kaartjes zien', EEN = 'één duidelijke handeling in de tabel', TERUG = 'dezelfde handeling als in het eerste voorbeeld';
export const HULP = {
  'cr-vraag': { geen: 'alleen de vraag lezen' }, 'cr-atoom': { geen: OPZOEKEN }, 'cr-optellen': { geen: 'uitgelegd bij de voorbeelden Molecuulmassa en Formulemassa' },
  'cr-verhouding': { voorkennis: [{ naar: '../reactielab.html', tekst: 'Reactievergelijkingen', waarom: 'Daar leer je wat het getal vóór een formule betekent.' }],
    snap: `<p>Waarom doe je de massa nog keer het getal vóór de formule? Omdat er van die stof <b>zoveel deeltjes</b> meedoen. Het is net een recept. Kijk naar een tosti.</p><div data-uh-anim="cr-tosti"></div>`
  },
  'cr-massa': { geen: EEN },
  'cr-een': { voorkennis: [{ naar: '../../rekenen/verhoudingen.html', tekst: 'Verhoudingen', waarom: 'Daar oefen je met de verhoudingstabel.' }],
    snap: `<p>Waarom die 1 in het midden? Van het ene getal naar het andere springen is lastig. Via <b>1</b> kan het altijd: eerst delen, dan vermenigvuldigen.</p><div data-uh-anim="cr-appels"></div>
<p>In de tabel doe je hetzelfde. Beide rijen krijgen dezelfde pijlen.</p>`
  },
  'cr-deel': { geen: 'de appels bij de vorige stap laten het delen zien' }, 'cr-keer': { geen: 'de appels bij de stap met de 1 laten het vermenigvuldigen zien' }, 'cr-herhaal': { geen: 'zelfde pijlen als in de eerste rij' },
  'cr-antwoord': {
    meer: `<p>Een auto die 1 kg benzine verbrandt, blaast ruim <b>3 kg</b> koolstofdioxide uit. Dat is zwaarder dan de benzine zelf! Hoe kan dat? De zuurstof komt uit de lucht en die weegt ook mee.</p><div data-uh-anim="cr-benzine"></div>`
  },
  'co-vraag': { geen: 'alleen de vraag lezen' }, 'co-atoom': { geen: OPZOEKEN }, 'co-optellen': { geen: TERUG }, 'co-verhouding': { geen: TERUG }, 'co-begin': { geen: TERUG }, 'co-nodig': { geen: TERUG },
  'co-vergelijk': {
    snap: `<p>De stof waar je het minst van hebt, is niet altijd het eerst op. Het gaat erom hoeveel je er <b>nodig</b> hebt. Kijk wat er gebeurt als je tosti’s maakt.</p><div data-uh-anim="co-tostis"></div>`
  },
  'co-verder': { geen: 'de tosti’s bij de vorige stap laten zien waarom je rekent met de stof die opraakt' }, 'co-product': { geen: TERUG }, 'co-antwoord': { geen: 'één aftreksom of het antwoord overnemen' },
  'cp-vraag': { geen: 'alleen de vraag lezen' },
  'cp-kolom': {
    snap: `<p>Wat is 100%? Dat is altijd <b>alles samen</b>: de stof plus de rest van het mengsel. Kijk naar een glas limonade.</p><div data-uh-anim="cp-siroop"></div><p>Lees in een som dus eerst goed: is de massa van het mengsel gegeven, of die van de rest?</p>`
  },
  'cp-weet': { geen: EEN }, 'cp-een': { geen: TERUG }, 'cp-pijl': { geen: TERUG }, 'cp-herhaal': { geen: TERUG }, 'cp-antwoord': { geen: 'alleen het antwoord opschrijven' },
  'cd-formule': { geen: 'aflezen uit de formule' }, 'cd-atoom': { geen: OPZOEKEN },
  'cd-tel': {
    snap: `<p>Het kleine getal in een formule hoort alleen bij het atoom dat er <b>vlak voor</b> staat. Je vermenigvuldigt dus niet de hele formule. Vergelijk het met een driewieler.</p><div data-uh-anim="cd-driewieler"></div>`
  },
  'ca-zoek': { geen: 'alleen de vraag lezen' }, 'ca-nodig': { geen: 'gegevens uit de vraag halen' }, 'ca-kies': { geen: 'de keuze wordt in de stap zelf uitgelegd' },
  vervolg: [
    { naar: '../broeikaseffect/index.html', tekst: 'Broeikaseffect', waarom: 'Daar zie je wat de CO₂ uit verbranding met het klimaat doet.' },
    { naar: 'vwo.html', tekst: 'Chemisch rekenen (havo/vwo)', waarom: 'Voor havo en vwo: daar reken je met de mol.' }
  ]
};
