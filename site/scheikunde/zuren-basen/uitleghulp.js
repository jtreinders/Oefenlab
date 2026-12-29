/* Hulpteksten bij Uitleg van Zuren en basen, vmbo 3TL (z3-…) en 4TL (zb-…) (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in WALK3 en WALK in index.html.
   Op 3TL staan geen ionen en formules in de uitleg; daar noemt de hulp ze ook niet. */
import { T, rij, bol, blok, teken, GLAS, inGlas, vangAnimatie, parenAnimatie, ATOOM, INKT, KLEUR } from '../hulpbouw.js';

/* pH: elke stap is tien keer. 1, 10 en 100 stippen in drie bakken. */
const stip = r => { let d = ''; for (let i = 0; i < r.n; i++) d += `M${((r.n < 100 ? i % 5 : i % 10) - (r.n === 1 ? 0 : r.n < 100 ? 2 : 4.5)) * 9.4 - 3.4} ${(Math.floor(i / (r.n < 100 ? 5 : 10)) - (r.n === 1 ? 0 : r.n < 100 ? .5 : 4.5)) * 9.4}a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0 -6.8 0`; return `<path data-n="${r.n}" d="${d}" fill="#b3261e"/>`; };
const PHB = [[290, 1, 4], [180, 10, 3], [70, 100, 2]], phb = n => Object.fromEntries(PHB.slice(0, n).flatMap(([x, s, p], i) => [['b' + i, blok(x, 80, 100, 104, 'wit', '', { rond: 10 })], ['s' + i, ['stip', x, 80, { n: s }]], ['p' + i, T(x, 156, 'pH ' + p)]]));
const phTien = (naam, woord) => teken(naam, `Drie bakken met pH 4, 3 en 2. Er zitten 1, 10 en 100 stippen ${woord} in.`, 194, [
  [`Dit is een beetje van een oplossing met pH 4. Er zit 1 stip ${woord} in.`, { ...phb(1), u: T(180, 186, '1 stip') }],
  ['De pH is één lager: pH 3. Dat is niet een beetje zuurder, maar 10 keer zo zuur.', { ...phb(2), u: T(180, 186, '10 keer zo zuur') }],
  ['Nog één lager, pH 2, is weer 10 keer zo zuur. Van pH 4 naar pH 2 is dus 100 keer.', { ...phb(3), u: T(180, 186, '10 × 10 = 100 keer zo zuur') }]
], { stip });
phTien('zb-tien', 'H⁺'); phTien('z3-tien', 'zuur');

/* Hortensia: blauw in zure grond, roze in kalkrijke grond. */
const BL = [[0, -34], [-20, -26], [20, -26], [-30, -8], [30, -8], [-10, -14], [12, -12], [0, 4], [-20, 8], [20, 8]];
const hortensia = r => `<path d="M0 74V10M0 50Q-30 44 -36 26Q-10 26 0 50M0 60Q30 54 36 36Q10 36 0 60" fill="#7fb069" stroke="${INKT}" stroke-width="2"/>${BL.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="${r.k}" stroke="${INKT}" stroke-width="1.3"/>`).join('')}`;
const tuin = (a, b, u) => ({ ga: blok(92, 152, 150, 36, '#a47148', 'zure grond', { rond: 6, m: 15 }), gb: blok(268, 152, 150, 36, '#d8c3a5', 'grond met kalk', { rond: 6, m: 15 }), a: ['hortensia', 92, 60, { k: a }], b: ['hortensia', 268, 60, { k: b }], u: T(180, 194, u) });
teken('zb-hortensia', 'Twee hortensia’s. In zure grond wordt de bloem blauw, in grond met kalk wordt hij roze.', 204, [
  ['Twee keer dezelfde hortensia. De ene staat in zure grond, de andere in grond met kalk.', tuin('#e8f0d8', '#e8f0d8', 'dezelfde plant')],
  ['In zure grond kan de plant aluminium opnemen. De bloemen worden blauw.', tuin('#6f8fe0', '#e8f0d8', 'zuur: blauw')],
  ['In grond met kalk lukt dat bijna niet. De bloemen worden roze. De bloem laat dus zien hoe zuur de grond is.', tuin('#6f8fe0', '#ee8fb5', 'zuur: blauw · kalk: roze')]
], { hortensia });

/* HCl: de H laat zijn elektron achter bij Cl. */
const elek = (x, y) => bol(x, y, 6, 2, '');
teken('zb-elektron', 'Een molecuul HCl splitst. Het H-atoom laat zijn elektron achter bij het chlooratoom. Zo ontstaan H⁺ en Cl⁻.', 190, [
  ['In een HCl-molecuul zitten H en Cl aan elkaar. Het oranje bolletje is het elektron van H.', { c: bol(200, 84, 38, ATOOM.Cl, 'Cl'), h: bol(142, 84, 22, 'wit', 'H'), e: elek(162, 66), u: T(180, 172, 'samen neutraal') }],
  ['In water laat de H los. Het elektron gaat niet mee: dat blijft bij Cl.', { c: bol(226, 84, 38, ATOOM.Cl, 'Cl'), h: bol(108, 84, 22, 'wit', 'H'), e: elek(200, 58), u: T(180, 172, 'het elektron blijft bij Cl') }],
  ['H mist nu een elektron en is plus. Cl heeft er één extra en is min. Daarom ontstaan er altijd twee ionen.', { c: bol(260, 84, 38, ATOOM.Cl, 'Cl⁻'), h: bol(84, 84, 22, 'wit', 'H⁺'), e: elek(234, 58), u: T(180, 172, 'H⁺ en Cl⁻') }]
]);

/* Etsen in de kunst: waslaag, kras, zuur, afdruk. */
const plaat = r => `<path d="M-140 0V44H140V0H96V${r.d}H72V0H12V${r.d}H-12V0H-72V${r.d}H-96V0Z" fill="#aeb7c4" stroke="${INKT}" stroke-width="2"/>`, was = r => r.dicht > .5 ? `<rect x="-140" y="-12" width="280" height="12" fill="#f4b03c" stroke="${INKT}" stroke-width="1.2"/>` : [[-140, 44], [-72, 60], [12, 60], [96, 44]].map(([x, b]) => `<rect x="${x}" y="-12" width="${b}" height="12" fill="#f4b03c" stroke="${INKT}" stroke-width="1.2"/>`).join('');
const inkt = r => [-96, -12, 72].map(x => `<rect x="${x}" y="1" width="24" height="${r.h}" fill="#1d211c"/>`).join(''), PX = [-84, 0, 84];
teken('zb-ets', 'Een kunstenaar krast in een waslaag op een zinkplaat. Zuur bijt groeven in het zink. Met inkt in de groeven maak je een afdruk.', 204, [
  ['Een kunstenaar smeert een laagje was op een plaat van zink. Zuur kan niet door de was heen.', { p: ['plaat', 180, 96, { d: 0 }], w: ['was', 180, 96, { dicht: 1 }], u: T(180, 186, 'was op zink') }],
  ['Met een naald krast hij een tekening in de was. Op die plekken ligt het zink bloot.', { p: ['plaat', 180, 96, { d: 0 }], w: ['was', 180, 96, { dicht: 0 }], ...rij(3, i => ['n' + i, ['pijl', 180 + PX[i], 40, { dx: 0, dy: 36 }]]), u: T(180, 186, 'krassen in de was') }],
  ['De plaat gaat in een zuur. Alleen in de krassen reageert het zink. Er komen belletjes waterstof en er ontstaan groeven.', { p: ['plaat', 180, 96, { d: 22 }], w: ['was', 180, 96, { dicht: 0 }], ...rij(6, i => ['b' + i, bol(180 + PX[i >> 1] + (i % 2 ? 8 : -6), i % 2 ? 46 : 64, 6, 'wit')]), u: T(180, 186, 'zuur maakt groeven') }],
  ['De was gaat eraf en er komt inkt in de groeven. Druk er papier op en je hebt een afdruk: een ets.', { p: ['plaat', 180, 96, { d: 22 }], i: ['inkt', 180, 96, { h: 21 }], pap: blok(180, 60, 280, 12, 'wit'), ...rij(3, i => ['a' + i, blok(180 + PX[i], 60, 24, 12, '#1d211c', '', { rond: 0 })]), u: T(180, 186, 'inkt en papier') }]
], { plaat, was, inkt });

vangAnimatie('zb-bal', 'Een zuur gooit een bal met H⁺ naar een base. De base vangt hem.', [
  ['Het zuur heeft een H⁺ in handen. De base heeft de handen leeg.', 0], ['Het zuur gooit de H⁺ weg: het staat H⁺ af.', 1], ['De base vangt hem: die neemt H⁺ op. Een base gooit dus niets, hij vangt.', 2]
], { links: ['zuur', 'zuurrest'], rechts: ['base', 'base met H⁺'] });
vangAnimatie('zb-twee', 'Twee zuren gooien elk een H⁺. Carbonaat vangt ze allebei.', [
  ['Links twee zuurdeeltjes met elk één H⁺. Rechts carbonaat, CO₃²⁻, met twee lege handen.', 0], ['Beide gooien hun H⁺.', 1], ['Carbonaat vangt er twee: voor elke min-lading één. Daarna valt het uiteen in water en koolstofdioxide.', 2]
], { ballen: 2, links: ['2 zuurdeeltjes', '2 zuurresten'], rechts: ['CO₃²⁻', 'H₂O + CO₂'] });
parenAnimatie('zb-paren', 'Vijf H⁺-ionen. Er komen eerst drie en dan vijf OH⁻-ionen bij. Elk paar wordt water.', 5, [
  ['In de oplossing zitten 5 H⁺-ionen. Hij is zuur.', 0, '5 H⁺: zuur'], ['Er komen 3 OH⁻-ionen bij. Er ontstaan 3 watermoleculen. Er zijn nog 2 H⁺ over, dus het is nog steeds zuur.', 3, 'nog 2 H⁺: minder zuur'],
  ['Nog 2 OH⁻ erbij. Elk ion heeft een partner. Er is geen H⁺ en geen OH⁻ over: neutraal.', 5, 'niets over: neutraal']
]);

const verdun = (v, u, per = 4) => ({ g: ['glas', 180, 158, { v, w: 150, kleur: v > 60 ? '#fbf1c9' : '#f6d95f' }], ...inGlas(180, 158, v, 8, 2, '', { r: 8, per }), u: T(180, 190, u) });
teken('z3-aanlengen', 'Een laagje citroensap wordt aangevuld met water. Er blijven acht zure deeltjes in zitten.', 202, [
  ['Een laagje citroensap. De 8 bolletjes zijn het zuur.', verdun(36, 'erg zuur', 8)], ['Je doet er water bij. Er gaat geen zuur weg, maar het verspreidt zich.', verdun(80, 'minder zuur')],
  ['Nog meer water. De 8 bolletjes zijn er nog steeds. Het wordt dus steeds minder zuur, maar nooit basisch.', verdun(132, 'nog minder zuur: pH dichter bij 7')]
], GLAS);

/* Wip: zuur links, base rechts. */
const wip = r => `<path d="M0 0L-22 52H22Z" fill="${KLEUR.grijs}" stroke="${INKT}" stroke-width="2"/><g transform="rotate(${r.hoek.toFixed(1)})"><rect x="-140" y="-6" width="280" height="10" rx="4" fill="#8a5a00" stroke="${INKT}" stroke-width="1.5"/>${[[-1, r.z, KLEUR[2]], [1, r.b, KLEUR[4]]].map(([s, n, k]) => Array.from({ length: Math.round(n) }, (_, i) => `<rect data-blok="${s < 0 ? 'zuur' : 'base'}" x="${s * (108 - 30 * (i % 3)) - 13}" y="${-33 - 28 * Math.floor(i / 3)}" width="26" height="26" rx="4" fill="${k}" stroke="${INKT}" stroke-width="1.5"/>`).join('')).join('')}</g>`;
const opWip = (b, h, u) => ({ w: ['wip', 180, 112, { z: 4, b, hoek: h }], l: T(56, 24, 'zuur'), r: T(304, 24, 'base'), u: T(180, 194, u) });
teken('z3-wip', 'Een wip met vier blokken zuur. Bij vier blokken base staat hij recht. Bij vijf slaat hij door.', 206, [
  ['Links liggen 4 blokken zuur. De wip hangt naar de zure kant.', opWip(0, -14, 'zuur')], ['Je voegt base toe. Met 2 blokken is het minder zuur, maar nog niet neutraal.', opWip(2, -7, 'minder zuur')],
  ['Met 4 blokken base staat de wip recht: neutraal.', opWip(4, 0, 'neutraal')], ['Eén blok te veel en hij slaat door naar de andere kant. Daarom doe je de laatste druppels heel langzaam.', opWip(5, 7, 'basisch')]
], { wip });

/* Zeep op je huid: base maakt van huidvet een beetje zeep. */
const vetjes = (n, z, u) => ({ huid: blok(180, 132, 320, 52, '#e8b98f', 'je huid', { rond: 8 }), ...rij(6, i => ['v' + i, blok(50 + 52 * i, 98, 36, 14, i < z ? 4 : '#ffd84d', '', { rond: 7 })]), ...rij(n, i => ['b' + i, bol(50 + 52 * i, i < z ? 78 : 40, 11, 1)]), u: T(180, 186, u) });
teken('z3-zeep', 'Op je huid ligt een dun laagje vet. Een basische oplossing maakt van een deel van dat vet zeep.', 198, [
  ['Op je huid ligt een heel dun laagje vet (geel).', vetjes(0, 0, 'vet op je huid')], ['Er komt een basische oplossing op (paars).', vetjes(6, 0, 'base erbij')],
  ['De base reageert met een deel van het vet. Er ontstaat een beetje zeep (blauw). Daarom voelt het glad.', vetjes(6, 4, 'glad door zeep')]
]);

const TIEN = w => ({ meer: `<p>pH 2 klinkt maar een beetje zuurder dan pH 3. Toch is het verschil groot. Bij <b>elke stap</b> van 1 wordt de oplossing tien keer zo zuur, of juist tien keer minder zuur.</p><div data-uh-anim="${w}-tien"></div>` });
const BLOEM = { meer: `<p>Ook in de tuin zie je indicatoren. De kleur van een <b>hortensia</b> hangt af van de grond.</p><div data-uh-anim="zb-hortensia"></div><p>Let op: bij de hortensia hoort blauw bij zuur. Bij lakmoespapier is dat juist rood. Elke indicator heeft dus zijn eigen kleuren.</p>` };
export const HULP = {
  'zb-ph': TIEN('zb'), 'zb-indicator': BLOEM,
  'zb-oplossen': { voorkennis: [{ naar: '../deeltjeslab.html', tekst: 'Atomen en ionen', waarom: 'Daar zie je wat een ion is en hoe het aan zijn lading komt.' }],
    snap: `<p>Een molecuul heeft geen lading. Waar komen de <b>plus</b> en de <b>min</b> dan vandaan? Van één elektron, dat achterblijft.</p><div data-uh-anim="zb-elektron"></div><p>Tel je de ladingen op, dan kom je weer op nul uit. De oplossing als geheel is neutraal.</p>`
  },
  'zb-geleiden': { geen: 'het lab laat de ionen en het lampje zelf zien' },
  'zb-elektrolyse': { geen: 'het lab laat zien hoe de ionen naar de elektroden gaan' },
  'zb-etsen': {
    meer: `<p>Kunstenaars gebruiken deze reactie al eeuwen. Ook Rembrandt maakte <b>etsen</b>. Het zuur maakt dan de lijnen in het metaal. Zo kun je dezelfde tekening heel vaak afdrukken.</p><div data-uh-anim="zb-ets"></div>`
  },
  'zb-base': {
    snap: `<p>Een base is niet “het tegenovergestelde van een zuur” dat ook iets weggeeft. Een base <b>neemt</b> juist iets op. Denk aan gooien en vangen.</p><div data-uh-anim="zb-bal"></div><p>Zoek je de base in een reactie? Kijk dan welk deeltje er een H⁺ bij krijgt.</p>`
  },
  'zb-neutraal': {
    snap: `<p>Een beetje base maakt een zuur nog niet neutraal. Eén OH⁻ kan maar <b>één</b> H⁺ wegnemen. Tel maar mee.</p><div data-uh-anim="zb-paren"></div><p>Komt er nog meer OH⁻ bij, dan blijft er OH⁻ over. De oplossing wordt dan basisch.</p>`
  },
  'zb-andere': {
    snap: `<p>Waarom staat er een 2 voor H⁺ bij carbonaat? Kijk naar de lading: CO₃<b>²⁻</b>. Er is plaats voor twee H⁺-ionen.</p><div data-uh-anim="zb-twee"></div><p>Voor één carbonaat-ion heb je dus altijd twee H⁺-ionen nodig.</p>`
  },
  'zb-titreren': { geen: 'het lab Titreren legt dit stap voor stap uit; de link staat bij het vervolg' },
  'z3-ph': TIEN('z3'), 'z3-indicatoren': BLOEM,
  'z3-zuur': { geen: 'een opsomming van voorbeelden' },
  'z3-basisch': {
    meer: `<p>Waarom voelt een basische oplossing <b>glad</b>? Omdat er zeep op je vingers ontstaat!</p><div data-uh-anim="z3-zeep"></div><p>Probeer dit niet zelf. Sterke basen, zoals gootsteenontstopper, tasten ook je huid aan.</p>`
  },
  'z3-veilig': { geen: 'een duidelijke veiligheidsregel' },
  'z3-verdunnen': {
    snap: `<p>Water maakt een zuur <b>minder zuur</b>, maar het haalt het zuur niet weg. Dat zie je als je citroensap aanlengt.</p><div data-uh-anim="z3-aanlengen"></div><p>Een bijtend zuur wordt met veel water dus minder gevaarlijk.</p>`
  },
  'z3-neutraal': {
    snap: `<p>Hoeveel base heb je nodig? Precies genoeg om het zuur <b>op te heffen</b>. Niet minder en niet meer. Het lijkt op een wip.</p><div data-uh-anim="z3-wip"></div><p>Een indicator laat je zien wanneer de wip recht staat.</p>`
  },
  'z3-ontkalken': { geen: 'het lab laat de kalk en de belletjes zelf zien' },
  'z3-titreren': { geen: 'het lab Titreren legt dit stap voor stap uit; de link staat bij het vervolg' },
  vervolg: [
    { naar: '../titreerlab.html', tekst: 'Titreren', waarom: 'Daar draai je zelf aan de kraan van een buret.' },
    { naar: 'vwo.html?niveau=havo', tekst: 'Zuren en basen voor havo en vwo', waarom: 'Daar reken je de pH uit.' },
    { naar: '../../koken/rijzen/index.html', tekst: 'Rijzen', waarom: 'Daar laat een zuur met een base een beslag rijzen.' }
  ]
};
