/* Hulpteksten bij Uitleg van Metalen (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in WALK in index.html. */
import '../uitlegbeeld.js';
const { maak, zet, INKT, KLEUR } = globalThis.UitlegBeeld, rij = (n, f) => Object.fromEntries(Array.from({ length: n }, (_, i) => f(i)));
const T = (x, y, t, m = 17) => ['tekst', x, y, { t, m }], GOUD = '#e2b93b', ROEST = '#c4703f', IJZER = '#b4bac2';

/* Hand op metaal en op hout: warmtepakketjes. */
const hand = () => `<path d="M-48 0q-6 -30 10 -34h52q26 2 30 34z" fill="#f0c9a6" stroke="${INKT}" stroke-width="1.8"/><path d="M-26 0v-14M-6 0v-14M14 0v-14" stroke="${INKT}" stroke-width="1.6"/>`;
const tafel = { h0: ['hand', 94, 82, {}], h1: ['hand', 266, 82, {}], b0: ['blok', 94, 118, { b: 148, h: 70, k: IJZER }], b1: ['blok', 266, 118, { b: 148, h: 70, k: '#d9a566' }], n0: T(94, 178, 'metaal: 20 °C', 16), n1: T(266, 178, 'hout: 20 °C', 16) };
const warm = (n, P) => rij(5, i => ['p' + n + i, ['bol', ...P[i], { r: 6, k: '#e4572e' }]]), IN = x => [-28, -14, 0, 14, 28].map(d => [x + d, 62]);
export const KOUD = zet('mt-koud', maak({ naam: 'Een hand op metaal en een hand op hout. In het metaal stroomt de warmte snel weg, in het hout bijna niet.', hoog: 190, soorten: { hand }, scenes: [
  { tekst: 'Metaal en hout liggen in dezelfde kamer. Allebei 20 °C. De rode stippen zijn warmte in je hand.', items: { ...tafel, ...warm('m', IN(94)), ...warm('h', IN(266)) } },
  { tekst: 'Metaal voert de warmte snel af. Je hand koelt af, dus het voelt koud.', items: { ...tafel, ...warm('m', [[34, 136], [62, 112], [94, 62], [128, 114], [154, 138]]), ...warm('h', IN(266)) } },
  { tekst: 'Hout geleidt slecht. De warmte blijft bij je hand. Het hout is even warm als het metaal, maar voelt niet koud.', items: { ...tafel, ...warm('m', [[34, 136], [62, 112], [94, 140], [128, 114], [154, 138]]), ...warm('h', [...IN(266).slice(0, 4), [294, 94]]) } }
] }));

/* Lagen koper; met grotere tinatomen erin glijden ze niet. */
const K = '#c9793f', TIN = '#b8c0c8', laag = (dx, tin) => { const d = tin ? 41 : 38, x = 180 - 2.5 * d, groot = b => ({ r: b ? 22 : 18, k: b ? TIN : K }); return { ...rij(6, i => ['o' + i, ['bol', x + d * i, 122, groot(tin && i % 3 === 1)]]), ...rij(5, i => ['b' + i, ['bol', x + d * (i + .5) + dx, tin ? 83 : 92, groot(tin && i === 3)]]) }; };
const duw = { d: ['pijl', 16, 88, { dx: 40, dy: 0 }] };
export const LAGEN = zet('mt-lagen', maak({ naam: 'Lagen gelijke koperatomen glijden over elkaar. Met grotere tinatomen ertussen zit de laag klem.', hoog: 184, scenes: [
  { tekst: 'In koper liggen gelijke atomen netjes in lagen op elkaar.', items: { ...laag(0), t: T(180, 172, 'koper') } },
  { tekst: 'Duw je, dan glijdt een laag makkelijk één plek op. Daarom is koper zacht.', items: { ...laag(38), ...duw, t: T(180, 172, 'koper') } },
  { tekst: 'In brons zitten grotere tinatomen tussen de koperatomen. De lagen zijn nu hobbelig.', items: { ...laag(0, 1), t: T(180, 172, 'brons') } },
  { tekst: 'Duw je nu, dan blijft de laag haken. Brons is daardoor harder dan koper.', items: { ...laag(4, 1), ...duw, t: T(180, 172, 'brons: zit klem') } }
] }));

/* Karaat: een reep van 24 stukjes. */
const stuk = (i, k, id) => [id + i, ['blok', 70 + 44 * (i % 6), 28 + 34 * Math.floor(i / 6), { b: 42, h: 32, k, rond: 3 }]], reep = n => ({ ...Object.fromEntries(Array.from({ length: 24 }, (_, i) => i < n ? stuk(i, GOUD, 'g') : stuk(i, '#d5dade', 'z'))) });
export const KARAAT = zet('mt-karaat', maak({ naam: 'Een reep van 24 stukjes. Eerst zijn alle stukjes goud, daarna 9 van de 24.', hoog: 186, scenes: [
  { tekst: 'Verdeel een staaf in 24 gelijke delen. Zijn ze alle 24 van goud, dan is het 24 karaat.', items: { ...reep(24), t: T(180, 174, '24 van de 24') } },
  { tekst: 'Bij 9 karaat zijn 9 van de 24 delen goud. De rest is een ander metaal.', items: { ...reep(9), t: T(180, 174, '9 van de 24') } },
  { tekst: 'Reken het om naar procenten: 9 : 24 = 0,375. Dat is 37,5% goud.', items: { ...reep(9), t: T(180, 174, '9 : 24 × 100% = 37,5%') } }
] }));

/* Kwik hoopt zich op: acht stippen verhuizen van acht visjes naar één tonijn. */
const vis = r => `<path d="M${(-r.l / 2).toFixed(1)} 0q${(r.l / 2).toFixed(1)} ${(-r.l * .42).toFixed(1)} ${r.l.toFixed(1)} 0q${(-r.l / 2).toFixed(1)} ${(r.l * .42).toFixed(1)} ${(-r.l).toFixed(1)} 0zM${(-r.l * .46).toFixed(1)} 0l${(-r.l * .2).toFixed(1)} ${(-r.l * .16).toFixed(1)}v${(r.l * .32).toFixed(1)}z" fill="#9cc2ea" stroke="${INKT}" stroke-width="1.8" stroke-linejoin="round"/><circle cx="${(r.l * .34).toFixed(1)}" cy="${(-r.l * .04).toFixed(1)}" r="2.4" fill="${INKT}"/>`;
const stip = P => rij(8, i => ['k' + i, ['bol', ...P(i), { r: 5.5, k: '#c2410c' }]]), klein = i => [58 + 84 * (i % 4), 62 + 60 * (i >> 2)];
export const KWIK = zet('mt-kwik', maak({ naam: 'Acht kleine visjes met elk één stip kwik worden gegeten door twee grotere vissen. Eén tonijn eet die twee op en heeft dan alle acht stippen.', hoog: 188, soorten: { vis }, scenes: [
  { tekst: 'Acht kleine visjes. In elk visje zit een beetje kwik: één rode stip.', items: { ...rij(8, i => ['v' + i, ['vis', ...klein(i), { l: 48 }]]), ...stip(klein), t: T(180, 176, '1 stip per visje') } },
  { tekst: 'Een grotere vis eet vier visjes. Het voedsel verdwijnt, maar het kwik blijft in zijn lijf.', items: { w0: ['vis', 98, 90, { l: 116 }], w1: ['vis', 270, 90, { l: 116 }], ...stip(i => [[80, 252][i >> 2] + 22 * (i % 2), 82 + 16 * ((i >> 1) % 2)]), t: T(180, 176, '4 stippen per vis') } },
  { tekst: 'De tonijn eet beide vissen. Al het kwik zit nu in één dier. Daarom zit juist in grote roofvissen veel kwik.', items: { x: ['vis', 190, 88, { l: 230 }], ...stip(i => [148 + 24 * (i % 4), 78 + 22 * (i >> 2)]), t: T(180, 176, '8 stippen in één tonijn') } }
] }));

/* Roest neemt twee keer zoveel ruimte in als het ijzer dat verdwijnt, en valt eraf. BODEM ligt vast. */
const BODEM = 160, plaat = (h, r) => ({ ijzer: ['blok', 180, BODEM - h / 2, { b: 220, h, k: IJZER, t: 'ijzer', rond: 2 }], ...(r ? { roest: ['blok', 180, BODEM - h - r / 2, { b: 220, h: r, k: ROEST, t: 'roest', rond: 2 }] } : {}) });
const schilfer = r => `<path d="M-24 6L-16 -8L10 -10L24 2L6 10Z" fill="${ROEST}" stroke="${INKT}" stroke-width="1.6" transform="rotate(${r.hoek})"/>`;
const VAL = [[34, 150, 20], [38, 118, -30], [326, 152, -15], [322, 116, 35]];
export const ROESTEN = zet('mt-roest', maak({ naam: 'Een plaat ijzer krijgt een dikke laag roest. De roest valt eraf en het ijzer eronder roest verder.', hoog: 186, soorten: { schilfer }, scenes: [
  { tekst: 'Een blanke plaat ijzer in vochtige lucht.', items: { ...plaat(100), v: ['lijn', 20, 162, { dx: 320, dy: 0, d: 3 }] } },
  { tekst: 'De buitenkant roest. Roest neemt minstens twee keer zoveel ruimte in als het ijzer dat verdween. De laag past niet meer en barst.', items: { ...plaat(80, 40), v: ['lijn', 20, 162, { dx: 320, dy: 0, d: 3 }] } },
  { tekst: 'De roest valt eraf. Er komt weer blank ijzer bloot te liggen.', items: { ...plaat(80), ...rij(4, i => ['s' + i, ['schilfer', VAL[i][0], VAL[i][1], { hoek: VAL[i][2] }]]), v: ['lijn', 20, 162, { dx: 320, dy: 0, d: 3 }] } },
  { tekst: 'Dat roest ook weer. Zo gaat het door tot al het ijzer weg is.', items: { ...plaat(60, 40), ...rij(4, i => ['s' + i, ['schilfer', VAL[i][0], VAL[i][1], { hoek: VAL[i][2] }]]), v: ['lijn', 20, 162, { dx: 320, dy: 0, d: 3 }] } }
] }));

/* Een kras in verzinkt en in vertind ijzer. r.op = hoe ver de laag rond de kras is weggevreten; r.put = roest in het ijzer. */
const kras = r => `<rect x="-76" y="0" width="152" height="70" fill="${IJZER}" stroke="${INKT}" stroke-width="1.6"/><path d="M-76 -14H${(-10 - r.op).toFixed(1)}L${(-6 - r.op).toFixed(1)} 0H-76ZM76 -14H${(10 + r.op).toFixed(1)}L${(6 + r.op).toFixed(1)} 0H76Z" fill="${r.zink ? '#9cc2ea' : '#f4b03c'}" stroke="${INKT}" stroke-width="1.6"/>${r.put > .02 ? `<path data-roest="1" d="M${(-8 - 16 * r.put).toFixed(1)} 0q${(8 + 16 * r.put).toFixed(1)} ${(76 * r.put).toFixed(1)} ${(16 + 32 * r.put).toFixed(1)} 0z" fill="${ROEST}" stroke="${INKT}" stroke-width="1.6"/>` : ''}`;
const beide = (op, put) => ({ a: ['kras', 94, 70, { zink: 1, op, put: 0 }], b: ['kras', 266, 70, { zink: 0, op: 0, put }], n0: T(94, 40, 'laagje zink', 16), n1: T(266, 40, 'laagje tin', 16) });
export const KRAS = zet('mt-kras', maak({ naam: 'Twee ijzeren platen met een kras tot op het ijzer. Bij zink verdwijnt het zink en blijft het ijzer heel. Bij tin roest het ijzer.', hoog: 184, soorten: { kras }, scenes: [
  { tekst: 'Twee platen ijzer: links met zink, rechts met tin. In allebei zit een kras tot op het ijzer.', items: { ...beide(0, 0) } },
  { tekst: 'Zink is onedeler dan ijzer. Het reageert als eerste en offert zich op. Het ijzer in de kras blijft heel.', items: { ...beide(26, 0), t2: T(94, 170, 'zink offert zich op', 15) } },
  { tekst: 'Tin is juist edeler dan ijzer. Nu reageert het ijzer als eerste. In de kras roest het blik zelfs sneller.', items: { ...beide(26, 1), t2: T(94, 170, 'zink offert zich op', 15), t3: T(266, 170, 'ijzer roest', 15) } }
] }));

/* Recycling: 5% van de energie, dus 20 blikjes uit oud voor 1 nieuw. */
const blik = () => `<rect x="-11" y="-20" width="22" height="40" rx="4" fill="#d5dadf" stroke="${INKT}" stroke-width="1.6"/><path d="M-11 -8H11V9H-11Z" fill="${KLEUR[2]}" stroke="${INKT}" stroke-width="1.2"/>`;
export const BLIKJES = zet('mt-blikjes', maak({ naam: 'Met de energie voor één blikje uit erts maak je twintig blikjes uit oud aluminium.', hoog: 170, soorten: { blik }, scenes: [
  { tekst: 'Zoveel energie kost één blikje uit erts.', items: { e: T(60, 26, 'uit erts', 15), a: ['blik', 60, 88, {}] } },
  { tekst: 'Met dezelfde energie maak je ongeveer twintig blikjes uit oud aluminium.', items: { e: T(60, 26, 'uit erts', 15), a: ['blik', 60, 88, {}], o: T(230, 26, 'uit oude blikjes', 15), ...rij(20, i => ['b' + i, ['blik', 126 + 23.5 * (i % 10) , 66 + 48 * Math.floor(i / 10), {}]]) } }
] }));

/* Koper in een oplossing met zilverionen: twee elektronen gaan van één koperatoom naar twee zilverionen. */
const ion = (x, y, t, k) => ['bol', x, y, { r: 25, k, t, m: 15 }], elek = (x, y) => ['bol', x, y, { r: 10, k: '#fff3b8', t: 'e⁻', m: 14 }];
const ZILVER = '#d8dde2', rest = { w: ['blok', 214, 88, { b: 276, h: 132, k: '#e3f0f7', rond: 4 }], p: ['blok', 58, 88, { b: 72, h: 132, k: K, rond: 2 }] };
export const ELEKTRON = zet('mt-elektron', maak({ naam: 'Een koperatoom geeft twee elektronen aan twee zilverionen. Het koperatoom gaat als ion de oplossing in en het zilver komt op de plaat.', hoog: 190, scenes: [
  { tekst: 'Links een plaatje koper, rechts de oplossing met zilverionen. Elk zilverion mist één elektron.', items: { ...rest, c: ion(58, 88, 'Cu', K), a0: ion(230, 54, 'Ag⁺', '#fff'), a1: ion(230, 122, 'Ag⁺', '#fff'), t: T(180, 178, 'koper staat lager in de tabel') } },
  { tekst: 'De zilverionen komen bij de plaat. Het koperatoom staat twee elektronen af.', items: { ...rest, c: ion(58, 88, 'Cu', K), a0: ion(132, 54, 'Ag⁺', '#fff'), a1: ion(132, 122, 'Ag⁺', '#fff'), e0: elek(90, 66), e1: elek(90, 110), t: T(180, 178, 'Cu → Cu²⁺ + 2 e⁻') } },
  { tekst: 'Elk zilverion neemt één elektron op en wordt een zilveratoom. Het zilver blijft op de plaat zitten.', items: { ...rest, c: ion(58, 88, 'Cu²⁺', '#9fd0ee'), a0: ion(120, 54, 'Ag', ZILVER), a1: ion(120, 122, 'Ag', ZILVER), t: T(180, 178, '2 Ag⁺ + 2 e⁻ → 2 Ag') } },
  { tekst: 'Het koperion gaat de oplossing in. Eén koperatoom ruilt dus met twee zilverionen. De lading blijft gelijk: 2+.', items: { ...rest, c: ion(260, 88, 'Cu²⁺', '#9fd0ee'), a0: ion(120, 54, 'Ag', ZILVER), a1: ion(120, 122, 'Ag', ZILVER), t: T(180, 178, 'Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag') } }
] }));

export const HULP = {
  'mt-eigenschappen': {
    meer: `<p>Een metalen tafelpoot voelt kouder dan het houten blad. Toch zijn ze <b>even warm</b>. Je huid voelt niet de temperatuur van het metaal, maar hoe snel je hand warmte verliest. En metaal geleidt warmte heel goed.</p><div data-uh-anim="mt-koud"></div>`
  },
  'mt-edel': {
    meer: `<p>Zilver is edel. Toch wordt een zilveren lepel na een tijd <b>zwart</b>. Dat komt niet door zuurstof of water. In de lucht zit een heel klein beetje van een gas met <b>zwavel</b> erin. Daarmee reageert zilver wel: er ontstaat zwart zilversulfide.</p>
<p>In ei zit ook zwavel. Van een gekookt ei wordt een zilveren lepel daarom extra snel zwart.</p>`
  },
  'mt-legeringen': {
    meer: `<p>Koper is zacht en tin is zacht. Waarom is brons dan hard? In een zuiver metaal liggen alle atomen in <b>lagen</b> die over elkaar kunnen glijden. Grotere atomen ertussen maken de lagen hobbelig.</p><div data-uh-anim="mt-lagen"></div>`
  },
  'mt-karaat': { voorkennis: [{ naar: '../../rekenen/procenten.html', tekst: 'Procenten', waarom: 'Daar oefen je met deel, geheel en percentage.' }],
    snap: `<p>Karaat lijkt op procent, maar je verdeelt het goud niet in 100 delen. Je verdeelt het in <b>24</b> delen. Het aantal karaat is het aantal delen goud.</p><div data-uh-anim="mt-karaat"></div>`
  },
  'mt-zwaar': {
    snap: `<p>In zee zit maar heel weinig kwik. Waarom zit er dan zoveel in tonijn? Een dier raakt kwik <b>bijna niet meer kwijt</b>. Elke vis krijgt dus het kwik van alle visjes die hij eet.</p><div data-uh-anim="mt-kwik"></div>`
  },
  'mt-corrosie': {
    meer: `<p>Een ijzeren spijker kan helemaal <b>wegroesten</b>. Waarom stopt het niet bij de buitenkant? Roest beschermt het ijzer niet. De laag is dikker dan het ijzer dat verdween, barst en valt eraf.</p><div data-uh-anim="mt-roest"></div>`
  },
  'mt-beschermen': {
    meer: `<p>Zink en tin sluiten het ijzer allebei af. Maar wat gebeurt er bij een <b>kras</b>? Dan maakt het veel uit welk metaal je koos. Zink beschermt het ijzer ook nog in de kras. Tin doet dat niet.</p><div data-uh-anim="mt-kras"></div>`
  },
  'mt-hoogoven': { geen: 'de knop onder de tekst laat de reactie al met deeltjes zien' },
  'mt-staal': { geen: 'geeft één duidelijke regel; de knop onder de tekst laat de reactie zien' },
  'mt-aluminium': {
    meer: `<p>Aluminiumoxide smelt pas bij ruim <b>2000 °C</b>. Dat is bijna niet te doen. In de fabriek gebruiken ze een truc. Ze lossen het op in een ander gesmolten zout, <b>kryoliet</b>. Dan lukt het al bij ongeveer 950 °C.</p>
<p>Die truc is uit 1886. Daarvoor was aluminium heel moeilijk te maken. Rond 1850 was het zelfs duurder dan <b>goud</b>.</p>`
  },
  'mt-recycling': {
    meer: `<p>Oud aluminium hoef je alleen te smelten. De elektrolyse, die zoveel stroom kost, sla je over. Je hebt nog maar ongeveer <b>5%</b> van de energie nodig.</p><div data-uh-anim="mt-blikjes"></div>`
  },
  'mt-redoxtabel': { voorkennis: [{ naar: '../../rekenen/negatieve-getallen.html', tekst: 'Negatieve getallen', waarom: 'Daar oefen je welk negatief getal het kleinst is.' }],
    snap: `<p>Denk aan een ladder. Bovenaan staan zilver en koper: die houden hun elektronen goed vast. Onderaan staan zink en magnesium: die raken hun elektronen makkelijk kwijt. Hoe <b>lager</b> op de ladder, hoe makkelijker een metaal elektronen afstaat.</p><p>Let op het minteken: −0,76 V is lager dan −0,45 V. Zink staat dus onder ijzer.</p>`,
    meer: `<p>Waarom staat waterstof precies op <b>0 V</b>? Je kunt van één stof niet meten hoe sterk hij elektronen afstaat. Je kunt alleen twee stoffen vergelijken. Daarom is afgesproken: waterstof is nul. Alle andere waarden zijn daarmee vergeleken, bij 298 K en 1 mol per liter.</p>`
  },
  'mt-halfreactie': {
    snap: `<p>Eén koperatoom raakt <b>twee</b> elektronen kwijt. Eén zilverion kan er maar <b>één</b> opnemen. Er zijn dus twee zilverionen nodig voor één koperatoom. Zo blijven er geen elektronen over en komt er ook geen tekort. Bekijk hoe de elektronen verhuizen.</p><div data-uh-anim="mt-elektron"></div>`
  },
  'mt-geen': {
    snap: `<p>Vergelijk het met water dat van een helling stroomt. Dat gaat vanzelf naar beneden, niet naar boven. Een reactie van koper met zilverionen gaat vanzelf. De omgekeerde reactie, van zilver met koperionen, gaat <b>niet</b> vanzelf.</p>`,
    meer: `<p>Koper reageert niet met zoutzuur, maar wel met <b>salpeterzuur</b>. In salpeterzuur zijn niet de H⁺-ionen, maar de <b>nitraationen</b> de sterkste oxidator. Er ontstaat dan geen waterstof, maar een giftig stikstofoxide. Kijk dus altijd welke deeltjes er allemaal in de oplossing zitten.</p>`
  },
  'mt-opoffering': {
    meer: `<p>Bij lange stalen pijpleidingen in de grond gebruikt men vaak blokken <b>magnesium</b>. Dat is nog onedeler dan zink. Het kan ook zonder opofferingsmetaal: dan duwt een <b>stroombron</b> elektronen naar het ijzer. Het ijzer hoeft er dan zelf geen af te staan. Dat heet kathodische bescherming met stroom.</p>`
  },
  vervolg: [
    { naar: '../../natuurkunde/materialenlab.html', tekst: 'Materiaaleigenschappen', waarom: 'Daar kijk je naar eigenschappen van materialen. Voor havo en vwo ook naar rek en spanning.' },
    { naar: '../redox/index.html', tekst: 'Redoxreacties', waarom: 'Voor havo en vwo: daar volg je de elektronen bij het corroderen van een metaal.' }
  ]
};
