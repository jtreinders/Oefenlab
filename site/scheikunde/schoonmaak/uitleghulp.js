/* Hulpteksten bij Uitleg van Zeep en schoonmaken (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in WALK in index.html. */
import '../uitlegbeeld.js';
const { maak, zet, INKT, KLEUR } = globalThis.UitlegBeeld, rij = (n, f) => Object.fromEntries(Array.from({ length: n }, (_, i) => f(i)));
const T = (x, y, t, m = 17) => ['tekst', x, y, { t, m }];

/* Magneetjes en houten blokjes in een bak. */
const magneet = () => `<rect x="-26" y="-15" width="26" height="30" fill="#ef8a8a" stroke="${INKT}" stroke-width="1.6"/><rect x="0" y="-15" width="26" height="30" fill="${KLEUR[4]}" stroke="${INKT}" stroke-width="1.6"/><text x="-13" y="6" font-size="17" font-weight="700" text-anchor="middle" fill="${INKT}">+</text><text x="13" y="6" font-size="17" font-weight="700" text-anchor="middle" fill="${INKT}">−</text>`;
const bak = () => `<path d="M-140 -140V0H140V-140" fill="none" stroke="${INKT}" stroke-width="3"/>`, hout = (x, y) => ['blok', x, y, { b: 50, h: 28, k: '#e0b878' }];
const DOOR = [[80, 44], [212, 46], [146, 80], [278, 82], [82, 118], [214, 116], [150, 152], [280, 150]], HOUT = [[146, 44], [278, 46], [82, 81], [212, 81], [148, 116], [84, 152]];
export const MAGNEET = zet('sm-magneet', maak({ naam: 'Magneetjes en houten blokjes liggen door elkaar. De magneetjes klikken aan elkaar en het hout blijft apart over.', hoog: 206, soorten: { magneet, bak }, scenes: [
  { tekst: 'Magneetjes en houten blokjes door elkaar. De magneetjes zijn water, het hout is vet.', items: { bak: ['bak', 180, 172, {}], ...rij(8, i => ['m' + i, ['magneet', ...DOOR[i], {}]]), ...rij(6, i => ['h' + i, hout(...HOUT[i])]), t: T(180, 198, 'door elkaar') } },
  { tekst: 'Schud de bak. De magneetjes trekken elkaar aan en klikken vast. Het hout doet niet mee en blijft apart over.', items: { bak: ['bak', 180, 172, {}], ...rij(8, i => ['m' + i, ['magneet', 102 + 26 * Math.floor(i / 4) + 52 * (i % 4), 154 - 32 * Math.floor(i / 4), {}]]), ...rij(6, i => ['h' + i, hout(110 + 70 * (i % 3), 82 - 34 * Math.floor(i / 3))]), t: T(180, 198, 'twee lagen') } }
] }));

/* 99% van 100 bacteriën: één blijft over. */
const veld = over => rij(100, i => ['b' + i, ['bol', 28 + 16 * (i % 20), 40 + 22 * Math.floor(i / 20), { r: 6, k: '#7cc48a', o: over(i) ? 1 : .12 }]]);
export const BACTERIEN = zet('sm-bacterien', maak({ naam: 'Honderd bacteriën. Na 99 procent doden blijft er één over.', hoog: 184, scenes: [
  { tekst: 'Hier zie je 100 bacteriën.', items: { ...veld(() => 1), t: T(180, 170, '100 bacteriën') } },
  { tekst: 'Een middel doodt er 99 van de 100. Er blijft er één over.', items: { ...veld(i => i === 47), t: T(180, 170, '99% dood: 1 over') } },
  { tekst: 'Op je handen zitten er veel meer. Waren het er 1 miljoen, dan zijn er nu nog 10 000 over.', items: { ...veld(i => i === 47), t: T(180, 170, '1% van 1 000 000 = 10 000', 16) } }
] }));

/* Korreltje uit een luier: 30 keer zo veel volume, dus een straal die ∛30 keer zo groot is. */
const R = 14, GROOT = R * Math.cbrt(30), drup = r => `<path d="M0 -13C9 -2 10 3 10 6A10 10 0 0 1 -10 6C-10 3 -9 -2 0 -13Z" fill="#9cc2ea" stroke="${INKT}" stroke-width="1.5"/>`;
const P = [[70, 40], [110, 122], [262, 48], [250, 130], [180, 26]];
export const LUIER = zet('sm-luier', maak({ naam: 'Een korreltje uit een luier neemt vocht op en zwelt op tot dertig keer de grootte.', hoog: 186, soorten: { drup }, scenes: [
  { tekst: 'Een droog korreltje uit een luier. Er zitten opgerolde ketens in, net als in de gelvormer.', items: { k: ['bol', 180, 86, { r: R, k: 'wit' }], ...rij(5, i => ['d' + i, ['drup', ...P[i], {}]]), t: T(180, 172, '1 gram korrels') } },
  { tekst: 'Het vocht dringt naar binnen. De ketens rollen uit en houden het vast.', items: { k: ['bol', 180, 86, { r: GROOT, k: 'wit' }], ...rij(5, i => ['d' + i, ['drup', 180 + [-22, -12, 18, 14, 0][i], 86 + [-10, 18, -14, 14, 0][i], {}]]), t: T(180, 172, 'zwelt op') } },
  { tekst: 'Nu houdt 1 gram korrels ongeveer 30 gram plas vast. Je kunt erin knijpen zonder dat het eruit loopt.', items: { k: ['bol', 180, 86, { r: GROOT, k: '#cfe3f6' }], t: T(180, 172, '1 gram korrels + 30 gram vocht', 16) } }
] }));

export const HULP = {
  'sm-functies': { geen: 'noemt vier functies met een voorbeeld' },
  'sm-water': { geen: 'zegt per soort vuil al wat er gebeurt; waarom vet blijft zitten, volgt bij het zeepmolecuul' },
  'sm-soorten': { geen: 'noemt vijf soorten; de tabel eronder geeft uitleg' },
  'sm-indampen': { geen: 'het beeld laat zien wat er overblijft' },
  'sm-molecuul': { geen: 'noemt twee delen; het beeld laat ze zien' },
  'sm-emulgator': { geen: 'het beeld toont precies hoe de kop en de staart staan; meer uitleg zou oefenvragen verklappen' },
  'sm-polair': { geen: 'de vergelijking met magneetjes staat bij de volgende stap' },
  'sm-vet': {
    snap: `<p>Waarom stoten water en vet elkaar af? Dat doen ze eigenlijk niet. Water trekt vooral <b>zichzelf</b> aan. Vergelijk watermoleculen met magneetjes en vet met houten blokjes.</p><div data-uh-anim="sm-magneet"></div>`,
    voorkennis: [{ stap: 'sm-polair', tekst: 'Waarom mengen water en vet niet?', waarom: 'Daar zie je waar de plus en de min in een watermolecuul zitten.' }]
  },
  'sm-hydrofoob': { voorkennis: [{ naar: '../stoffenlab.html', tekst: 'Stoffen', waarom: 'Daar leer je over oplossen en over mengsels.' }],
    snap: `<p>De moeilijke woorden komen uit het Grieks. Knip ze in stukken:</p>
<ul><li><b>hydro</b> = water</li><li><b>foob</b> = bang. Denk aan een fobie. Hydro<b>foob</b> is dus bang voor water: de staart.</li><li><b>fiel</b> = houdt van. Hydro<b>fiel</b> houdt van water: de kop.</li></ul>
<p>Een micel bestaat alleen uit zeep. Zit er vloeibare olie in het midden, dan is het een oliedruppel met zeep eromheen.</p>`
  },
  'sm-ontsmetten': {
    snap: `<p>Een middel doodt 99% van de bacteriën. Dat klinkt als alles. Waarom heet het dan geen <b>steriliseren</b>? Omdat 99% niet alles is. Reken maar na hoeveel er overblijven als je er heel veel hebt.</p><div data-uh-anim="sm-bacterien"></div>`
  },
  'sm-hard': { geen: 'waarom je meer zeep nodig hebt, is een oefenvraag; het beeld toont de vlokjes' },
  'sm-creme': { geen: 'noemt de bestanddelen; de emulsie staat bij stap 6' },
  'sm-shampoo': { geen: 'noemt alleen bestanddelen' },
  'sm-krijt': {
    meer: `<p>Krijt uit de natuur is gemaakt door <b>algen</b>. Die leefden in zee in de tijd van de dinosaurussen. Elke alg had een pantser van piepkleine kalkschijfjes. Na zijn dood zakten die naar de bodem.</p>
<p>Miljoenen jaren later is die laag een krijtrots, soms wel honderden meters dik. De witte kliffen van <b>Dover</b> zijn zo ontstaan.</p>`
  },
  'sm-netwerk': { geen: 'het beeld laat het netwerk zien' },
  'sm-micel': { geen: 'het beeld laat de micel zien; hoe zeep olie verdeelt, staat al bij de stappen over zeep' },
  'sm-gel': {
    meer: `<p>In een <b>luier</b> zit bijna dezelfde truc. De korrels in een luier bestaan ook uit lange, opgerolde ketens. Komt er vocht bij, dan rollen ze uit en ontstaat er een gel. Daarom loopt een volle luier niet leeg.</p><div data-uh-anim="sm-luier"></div>`
  },
  vervolg: [
    { naar: '../koolstof/index.html', tekst: 'Aardolie en kunststoffen', waarom: 'Daar zie je de lange ketens waar ook olie en kunststof uit bestaan.' },
    { naar: '../biochemie/index.html', tekst: 'Chemie van het leven', waarom: 'Voor havo en vwo: daar bouw je zelf een vetmolecuul.' },
    { naar: '../../koken/emulsies/index.html', tekst: 'Mayonaise, room en schuim', waarom: 'Daar houdt een emulgator olie en water bij elkaar, net als zeep.' }
  ]
};
