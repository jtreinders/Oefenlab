/* Hulpteksten bij Uitleg van Massa en massapercentage (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in ML_WALK in massalab.html.
   De voorbeelden zijn ballen, een recept, fietsen en een kaars: geen stof of reactie uit Oefenen. */
import './uitlegbeeld.js';
import { fietsenAnimatie } from './fietsdelen.js';
const { maak, zet, INKT, KLEUR } = globalThis.UitlegBeeld, rij = (n, f) => Object.fromEntries(Array.from({ length: n }, (_, i) => f(i)));
const T = (x, y, t, m = 17) => ['tekst', x, y, { t, m }];

/* Twee kogels van 6 kg en drie ballen van 1 kg. Op de balk is 20 px één kg. */
const KG = 20, balk = { ...rij(2, i => ['k' + i, ['blok', 90 + 120 * i, 100, { b: 6 * KG, h: 52, k: 4, t: '6 kg', rond: 4 }]]), ...rij(3, i => ['b' + i, ['blok', 280 + 20 * i, 100, { b: KG, h: 52, k: 2, rond: 4 }]]) };
export const BALLEN = zet('ma-ballen', maak({ naam: 'Twee zware kogels en drie lichte ballen. Van het aantal is 40% kogel, van de massa 80%.', hoog: 190, scenes: [
  { tekst: 'Twee kogels van 6 kg en drie ballen van 1 kg. Tel je de voorwerpen, dan is 2 van de 5 een kogel. Dat is 40%.', items: { ...rij(2, i => ['k' + i, ['blok', 62 + 74 * i, 90, { b: 62, h: 62, k: 4, t: '6 kg', rond: 31 }]]), ...rij(3, i => ['b' + i, ['blok', 212 + 48 * i, 106, { b: 30, h: 30, k: 2, rond: 15 }]]), l: T(260, 72, '1 kg per bal', 15), t: T(180, 168, '2 van de 5 = 40%') } },
  { tekst: 'Maak nu elk voorwerp zo breed als zijn massa. De kogels vullen bijna de hele balk.', items: { ...balk, t: T(180, 168, 'samen 15 kg') } },
  { tekst: 'De kogels zijn 12 van de 15 kg. Dat is 80% van de massa. Voor een massapercentage tel je dus massa, geen stuks.', items: { ...balk, l2: ['lijn', 30, 134, { dx: 240, dy: 0, d: 3 }], t: T(180, 168, '12 van de 15 kg = 80%') } }
] }));

/* Recept: elk blok meel is 200 g, elk blok melk 500 g (100 g = 20 px). */
const deeg = (n, m) => ({ a: T(30, 38, 'meel', 15), c: T(30, 118, 'melk', 15), ...rij(n, i => ['m' + i, ['blok', 32 + 40 * i, 66, { b: 38, h: 34, k: 2, t: '200', m: 14 }]]), ...rij(m, i => ['k' + i, ['blok', 62 + 100 * i, 146, { b: 98, h: 34, k: 4, t: '500 g' }]]) });
const links = o => { for (const k of ['a', 'c']) o[k][3].a = 'start', o[k][1] = 14; return o; };
export const DEEG = zet('ma-recept', maak({ naam: 'Een recept met 200 gram meel en 500 gram melk wordt drie keer zo groot. Beide hoeveelheden gaan keer drie.', hoog: 206, scenes: [
  { tekst: 'Eén recept: 200 g meel en 500 g melk. Die verhouding ligt vast.', items: { ...links(deeg(1, 1)), t: T(180, 194, '1 recept') } },
  { tekst: 'Je hebt 600 g meel. Dat is 600 : 200 = 3 keer het recept. De factor is dus 3.', items: { ...links(deeg(3, 1)), t: T(180, 194, 'factor 3') } },
  { tekst: 'Neem dan ook 3 keer de melk: 500 × 3 = 1500 g. Alles gaat keer dezelfde factor.', items: { ...links(deeg(3, 3)), t: T(180, 194, '600 g meel en 1500 g melk') } }
] }));

export const FIETSEN = fietsenAnimatie('ma-fietsen');

/* Kaars op een weegschaal, met en zonder deksel. */
const pot = r => `<path d="M-70 -120V0H70V-120" fill="#f3f7fb" stroke="${INKT}" stroke-width="3"/>`, kaars = r => `<rect x="-11" y="${(-r.l).toFixed(1)}" width="22" height="${r.l.toFixed(1)}" fill="${KLEUR[2]}" stroke="${INKT}" stroke-width="1.6"/><path d="M0 ${(-r.l - 3).toFixed(1)}q-9 -10 0 -24q9 14 0 24z" fill="#f59e0b" stroke="#c2410c" stroke-width="1.5"/>`;
const schaal = { pot: ['pot', 180, 144, {}], plaat: ['blok', 180, 152, { b: 190, h: 12, k: 'grijs' }], voet: ['blok', 180, 176, { b: 150, h: 34, k: 'wit' }] }, deksel = { dek: ['blok', 180, 20, { b: 152, h: 10, k: 'grijs' }] };
const GAS = [[134, 60], [226, 52], [140, 104], [222, 98], [180, 44]], WEG = [[60, 30], [310, 40], [40, 92], [322, 100], [180, 12]], gas = P => rij(5, i => ['g' + i, ['bol', ...P[i], { r: 9, k: 3 }]]);
export const POT = zet('ma-pot', maak({ naam: 'Een kaars brandt op een weegschaal. In een dichte pot blijft de massa gelijk, zonder deksel wordt de weegschaal lichter.', hoog: 202, soorten: { pot, kaars }, scenes: [
  { tekst: 'Een kaars brandt in een dichte pot met lucht. De weegschaal wijst 500 g aan.', items: { ...schaal, ...deksel, kaars: ['kaars', 180, 143, { l: 62 }], t: T(180, 182, '500 g') } },
  { tekst: 'De kaars wordt korter. Er ontstaan gassen, maar die blijven in de pot. De weegschaal wijst nog steeds 500 g aan.', items: { ...schaal, ...deksel, kaars: ['kaars', 180, 143, { l: 40 }], ...gas(GAS), t: T(180, 182, '500 g') } },
  { tekst: 'Zonder deksel vliegen de gassen weg. De weegschaal wijst minder aan. De massa is niet verdwenen: die zit nu in de lucht.', items: { ...schaal, kaars: ['kaars', 180, 143, { l: 40 }], ...gas(WEG), t: T(180, 182, 'minder', 17) } }
] }));

const EEN = 'één duidelijke rekenstap', ZELFDE = 'zelfde berekening als in het eerste voorbeeld';
export const HULP = {
  'ma-vraag': { geen: 'stelt alleen de vraag' },
  'ma-tel': { geen: 'aflezen uit de formule' },
  'ma-atoommassa': { geen: 'opzoeken; de staaf laat het verschil in massa zien' },
  'ma-soort': { geen: EEN }, 'ma-totaal': { geen: EEN },
  'ma-delen': { voorkennis: [{ naar: '../rekenen/procenten.html', tekst: 'Procenten', waarom: 'Daar oefen je met deel, geheel en percentage.' }],
    snap: `<p>2 van de 5 atomen zijn ijzer. Dat is 40%. Waarom is het antwoord dan niet 40%? Omdat het om de <b>massa</b> gaat en niet om het aantal. Een ijzeratoom is veel zwaarder dan een zuurstofatoom.</p>
<p>Kijk maar naar twee zware kogels en drie lichte ballen.</p><div data-uh-anim="ma-ballen"></div>`
  },
  'ma-procent': { geen: EEN },
  'ma-meting': { geen: 'stelt alleen de vraag' }, 'ma-feo': { geen: ZELFDE }, 'ma-fe2o3': { geen: ZELFDE }, 'ma-fe3o4': { geen: ZELFDE },
  'ma-kies': {
    meer: `<p>Fe₃O₄ kun je oppakken met een <b>magneet</b>. In de natuur vind je het als het gesteente <b>magnetiet</b>. Sommige stukken zijn zelf een magneet.</p>
<p>Ongeveer duizend jaar geleden wreven mensen in China een naald langs zo’n steen. De naald wees daarna naar het noorden: een <b>kompas</b>.</p>`
  },
  'ma-houtskool': { geen: 'stelt alleen de vraag' }, 'ma-molecuulmassa': { geen: EEN }, 'ma-verhouding': { geen: 'alle coëfficiënten zijn 1; de staven laten de verhouding zien' },
  'ma-tabel': { voorkennis: [{ naar: '../rekenen/verhoudingen.html', tekst: 'Verhoudingen', waarom: 'Daar oefen je met de verhoudingstabel.' }],
    snap: `<p>Denk aan een <b>recept</b>. Neem je 3 keer zoveel meel, dan neem je ook 3 keer zoveel melk. Dat getal 3 is de <b>factor</b>. Je vindt hem zo: wat je hebt, gedeeld door wat er in het recept staat.</p><div data-uh-anim="ma-recept"></div>`
  },
  'ma-overmaat': {
    snap: `<p>De stof waarvan je het minste hebt, raakt niet altijd het eerst op. Het gaat erom hoeveel je er <b>nodig</b> hebt. Kijk hoe het gaat als je fietsen bouwt.</p><div data-uh-anim="ma-fietsen"></div>`
  },
  'ma-overmaat-reken': { geen: 'de vergelijking met fietsen staat bij de vorige stap' },
  'ma-methaan': { geen: 'stelt alleen de vraag' }, 'ma-voor': { geen: EEN }, 'ma-na': { geen: EEN },
  'ma-behoud': { voorkennis: [{ naar: 'reactielab.html', tekst: 'Reactievergelijkingen', waarom: 'Daar zie je dat er voor en na een reactie evenveel atomen zijn.' }],
    snap: `<p>Een brandende kaars wordt steeds korter. Het lijkt alsof er massa verdwijnt. Dat komt doordat je de <b>gassen</b> niet ziet. Vang je alles op, dan verandert de massa niet.</p><div data-uh-anim="ma-pot"></div>`
  },
  vervolg: [
    { naar: 'chemisch-rekenlab/index.html', tekst: 'Chemisch rekenen', waarom: 'Daar reken je uit hoeveel stof je nodig hebt en hoeveel er ontstaat.' }
  ]
};
