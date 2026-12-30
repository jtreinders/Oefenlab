/* Hulpteksten bij Uitleg van Verbranden en blussen (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in WALK in index.html. */
import '../uitlegbeeld.js';
import { blokjesAnimatie } from '../../biologie/vertering/meer-oppervlak.js';
const { maak, zet, INKT, KLEUR } = globalThis.UitlegBeeld, rij = (n, f) => Object.fromEntries(Array.from({ length: n }, (_, i) => f(i)));

/* Kruk met drie poten: haal er één weg en hij valt om. */
const POOT = [['brandstof', -52, '#c98a4a'], ['zuurstof', 0, KLEUR[4]], ['temperatuur', 52, KLEUR[2]]];
const kruk = r => `<g transform="rotate(${r.hoek.toFixed(1)} -52 92)">${POOT.map(([n, x, k]) => n === 'zuurstof' && r.poot < .02 ? '' : `<path data-poot="${n}" d="M${x * .8} 0L${x} 92" stroke="${INKT}" stroke-width="13" stroke-linecap="round"${n === 'zuurstof' ? ` opacity="${r.poot.toFixed(2)}"` : ''}/><path d="M${x * .8} 0L${x} 92" stroke="${k}" stroke-width="9" stroke-linecap="round"${n === 'zuurstof' ? ` opacity="${r.poot.toFixed(2)}"` : ''}/>`).join('')}<rect x="-62" y="-12" width="124" height="16" rx="8" fill="${KLEUR.grijs}" stroke="${INKT}" stroke-width="1.6"/></g>`;
const vlam = r => `<path transform="scale(${r.maat.toFixed(2)})" d="M0 0C-22 -8 -20 -34 0 -56C18 -34 22 -10 0 0Z" fill="#f59e0b" stroke="#c2410c" stroke-width="2"/>`;
const namen = { n0: ['tekst', 76, 196, { t: 'brandstof' }], n1: ['tekst', 180, 214, { t: 'zuurstof' }], n2: ['tekst', 292, 196, { t: 'temperatuur' }] }, vloer = { vloer: ['lijn', 40, 176, { dx: 280, dy: 0, d: 3 }] };
export const KRUK = zet('vb-kruk', maak({ naam: 'Een kruk met drie poten en een vlam erop. Eén poot verdwijnt, de kruk valt om en de vlam gaat uit.', hoog: 224, soorten: { kruk, vlam }, scenes: [
  { tekst: 'Een kruk staat op drie poten. De brand staat op brandstof, zuurstof en de ontbrandingstemperatuur.', items: { ...vloer, kruk: ['kruk', 180, 82, { hoek: 0, poot: 1 }], vlam: ['vlam', 180, 70, { maat: 1 }], ...namen } },
  { tekst: 'Haal één poot weg, bijvoorbeeld de zuurstof.', items: { ...vloer, kruk: ['kruk', 180, 82, { hoek: 0, poot: 0 }], vlam: ['vlam', 180, 70, { maat: .7 }], n0: namen.n0, n2: namen.n2, n1: ['tekst', 180, 214, { t: '✗ zuurstof' }] } },
  { tekst: 'De kruk valt om: de brand is uit. Twee poten zijn niet genoeg. Het maakt niet uit welke poot je weghaalt.', items: { ...vloer, kruk: ['kruk', 180, 82, { hoek: -78, poot: 0 }], n1: ['tekst', 180, 214, { t: 'geen brand' }] } }
] }));

/* Wat krijgt een C-atoom: twee, één of geen O. Atoomkleuren volgens LABSTIJL §8.2. */
const O = (x, y) => ['bol', x, y, { r: 18, k: '#ef6a6a', t: 'O' }], C = (x, y) => ['bol', x, y, { r: 20, k: '#4a4a4a', t: 'C', tk: '#fff' }];
const drieC = { c0: C(70, 100), c1: C(180, 100), c2: C(290, 100) };
export const DRIE_C = zet('vb-co', maak({ naam: 'Drie koolstofatomen krijgen twee, één of geen zuurstofatoom.', hoog: 190, scenes: [
  { tekst: 'Drie C-atomen uit een brandstof. Elk C-atoom kan twee O-atomen binden.', items: { ...drieC } },
  { tekst: 'Genoeg zuurstof: C krijgt er twee. Dat is CO₂, koolstofdioxide.', items: { ...drieC, a: O(35, 100), b: O(105, 100), t0: ['tekst', 70, 172, { t: 'CO₂' }] } },
  { tekst: 'Te weinig zuurstof: C krijgt er maar één. Dat is CO, koolstofmonoxide.', items: { ...drieC, a: O(35, 100), b: O(105, 100), d: O(215, 100), t0: ['tekst', 70, 172, { t: 'CO₂' }], t1: ['tekst', 180, 172, { t: 'CO' }] } },
  { tekst: 'Bijna geen zuurstof: C krijgt niets. Losse C-atomen klonteren samen tot roet.', items: { ...drieC, a: O(35, 100), b: O(105, 100), d: O(215, 100), t0: ['tekst', 70, 172, { t: 'CO₂' }], t1: ['tekst', 180, 172, { t: 'CO' }], t2: ['tekst', 290, 172, { t: 'roet (C)' }], ...rij(4, i => ['r' + i, C([259, 316, 264, 321][i], [72, 69, 131, 128][i])]) } }
] }));

/* De bus: CO bezet de stoelen in een rode bloedcel. */
const ST = [84, 148, 212, 276], cel = ['blok', 180, 96, { b: 288, h: 84, k: '#f6d5d5', rond: 40 }], stoelen = { cel, ...rij(4, i => ['s' + i, ['blok', ST[i], 96, { b: 48, h: 48, k: 'wit', rond: 10 }]]) };
const zuur = (i, x, y) => ['o' + i, ['bol', x ?? ST[i], y ?? 96, { r: 19, k: 4, t: 'O₂' }]], mono = i => ['k' + i, ['bol', ST[i], 96, { r: 19, k: 2, t: 'CO' }]];
export const BUS = zet('vb-bus', maak({ naam: 'Een rode bloedcel met vier plaatsen. Eerst zit er zuurstof op, daarna houdt koolstofmonoxide drie plaatsen bezet.', hoog: 200, scenes: [
  { tekst: 'Zie een rode bloedcel als een bus met stoelen. In je longen stapt zuurstof in.', items: { ...stoelen, ...rij(4, i => zuur(i)), t: ['tekst', 180, 34, { t: 'in je longen' }] } },
  { tekst: 'Bij je spieren en hersenen stapt de zuurstof weer uit. De stoelen zijn vrij voor een nieuwe rit.', items: { ...stoelen, ...rij(4, i => zuur(i, ST[i], 172)), t: ['tekst', 180, 34, { t: 'bij je spieren' }] } },
  { tekst: 'Koolstofmonoxide gaat ook zitten, maar stapt bijna niet meer uit.', items: { ...stoelen, ...rij(3, mono), t: ['tekst', 180, 34, { t: 'in je longen, met CO in de lucht' }] } },
  { tekst: 'Nu is er nog maar één stoel vrij voor zuurstof. De bus rijdt wel, maar brengt bijna niets.', items: { ...stoelen, ...rij(3, mono), ...Object.fromEntries([zuur(3), zuur(0, 84, 172), zuur(1, 148, 172), zuur(2, 212, 172)]), t: ['tekst', 180, 34, { t: 'te weinig plaats' }] } }
] }));

blokjesAnimatie('vb-oppervlak', { stof: 'steenkool' });

/* Katalysator: twee NO en twee CO. De N-atomen vormen samen N₂; elk O-atoom gaat naar een CO. */
const N = (x, y) => ['bol', x, y, { r: 17, k: '#6f97d8', t: 'N', tk: '#fff' }], Ok = (x, y) => ['bol', x, y, { r: 16, k: '#ef6a6a', t: 'O' }], Ck = (x, y) => ['bol', x, y, { r: 17, k: '#4a4a4a', t: 'C', tk: '#fff' }], wand = { w: ['blok', 180, 152, { b: 330, h: 22, k: '#d8dde2', rond: 4 }] };
export const KATALYSATOR = zet('vb-kat', maak({ naam: 'Twee moleculen NO en twee moleculen CO komen op de katalysator. Er ontstaan één molecuul stikstof en twee moleculen koolstofdioxide.', hoog: 204, scenes: [
  { tekst: 'Uit de motor komen NO en CO. Allebei zijn ze giftig.', items: { ...wand, n0: N(50, 50), o0: Ok(78, 50), n1: N(280, 50), o1: Ok(308, 50), c0: Ck(136, 50), p0: Ok(108, 50), c1: Ck(222, 50), p1: Ok(250, 50), t: ['tekst', 180, 192, { t: '2 NO + 2 CO' }] } },
  { tekst: 'De moleculen hechten zich aan de katalysator. NO valt daar uit elkaar in N en O.', items: { ...wand, n0: N(164, 122), o0: Ok(118, 122), n1: N(196, 122), o1: Ok(242, 122), c0: Ck(72, 122), p0: Ok(44, 122), c1: Ck(288, 122), p1: Ok(316, 122), t: ['tekst', 180, 192, { t: 'op de katalysator' }] } },
  { tekst: 'De twee N-atomen vormen samen N₂. Elk CO krijgt er een O-atoom bij en wordt CO₂.', items: { ...wand, n0: N(166, 60), o0: Ok(104, 60), n1: N(194, 60), o1: Ok(256, 60), c0: Ck(76, 60), p0: Ok(48, 60), c1: Ck(284, 60), p1: Ok(312, 60), t: ['tekst', 180, 192, { t: 'N₂ + 2 CO₂' }] } }
] }));

export const HULP = {
  'vb-verbranding': { geen: 'noemt en toont één ding; het beeld is genoeg' },
  'vb-driehoek': {
    snap: `<p>Waarom is er geen brand als er maar één ding ontbreekt? Denk aan een <b>kruk met drie poten</b>. Haal je één poot weg, dan valt hij om. Welke poot je kiest, maakt niet uit.</p><div data-uh-anim="vb-kruk"></div>`
  },
  'vb-lucht': { geen: 'het beeld toont de verhouding' },
  'vb-brandstoffen': {
    meer: `<p>Steenkool is een heel oud <b>moerasbos</b>. Ongeveer 300 miljoen jaar geleden zakten bomen weg in de modder. Er kwamen dikke lagen zand en klei op. Heel langzaam werd het hout steenkool.</p>
<p>Die bomen groeiden door zonlicht. De warmte van een kolenvuur is dus eigenlijk <b>zonlicht</b> van 300 miljoen jaar oud.</p>`
  },
  'vb-groot-stuk': { geen: 'het beeld laat het zien; de vergelijking staat bij de volgende stap' },
  'vb-explosie': {
    snap: `<p>Het is evenveel steenkool. Waarom gaat het dan zo snel? Alleen aan de <b>buitenkant</b> kan zuurstof erbij. Elke keer dat je een stuk doormidden snijdt, komt er buitenkant bij.</p>
<p>Fijn stof bestaat bijna alleen nog uit buitenkant.</p><div data-uh-anim="vb-oppervlak"></div>`
  },
  'vb-explosie-echt': { geen: 'voorbeelden bij de vorige stap' },
  'vb-blussen': { geen: 'past de branddriehoek toe; meer uitleg zou oefenvragen over blussen verklappen' },
  'vb-volledig': { voorkennis: [{ naar: '../reactielab.html', tekst: 'Reactievergelijkingen', waarom: 'Daar oefen je het kloppend maken van een reactie.' }],
    snap: `<p>Kijk wat er met één <b>C-atoom</b> gebeurt. Het kan twee O-atomen binden. Hoeveel het er krijgt, hangt af van de hoeveelheid zuurstof. Zo ontstaan drie verschillende stoffen.</p><div data-uh-anim="vb-co"></div>`
  },
  'vb-koolstofmonoxide': {
    meer: `<p>Waarom is een klein beetje CO al gevaarlijk? CO houdt zich ruim <b>200 keer zo sterk</b> vast aan je rode bloedcellen als zuurstof. Het blijft dus zitten en er komt steeds meer bij.</p><div data-uh-anim="vb-bus"></div>`
  },
  'vb-milieu': {
    snap: `<p>Er staan drie verschillende problemen in deze stap. Haal ze niet door elkaar.</p>
<div class="tabelvak"><table><tr><th>probleem</th><th>wat gebeurt er?</th></tr>
<tr><td>zure regen</td><td>Zure stoffen komen met de regen naar beneden.</td></tr>
<tr><td>gat in de ozonlaag</td><td>Hoog in de lucht verdwijnt ozon. Er komt meer uv-straling door.</td></tr>
<tr><td>broeikaseffect</td><td>De lucht houdt warmte vast. De aarde wordt warmer.</td></tr></table></div>`
  },
  'vb-zwavel': {
    snap: `<p>Zie de verbranding als een sorteerbak. Elk soort atoom gaat naar zijn eigen vak. Uit elk <b>C-atoom</b> komt één CO₂. Uit elke <b>twee H-atomen</b> komt één H₂O. Uit elk <b>S-atoom</b> komt één SO₂. Zijn die vakken klaar, dan weet je hoeveel O-atomen er nodig zijn.</p>`
  },
  'vb-lucht-rekenen': {
    snap: `<p>Volg het voorbeeld met 10 g propaan. Eerst mol: 10 : 44,10 = 0,227 mol. Voor elke mol propaan is 5 mol O₂ nodig: 1,13 mol. Vermenigvuldig met 24,5: dat is 27,8 dm³ zuivere zuurstof (niet tussendoor afronden). Lucht bestaat maar voor een vijfde deel uit zuurstof. Je hebt dus bijna <b>vijf keer</b> zoveel lucht nodig: 132 dm³.</p>`,
    voorkennis: [{ naar: '../chemisch-rekenlab/index.html', tekst: 'Chemisch rekenen', waarom: 'Daar leer je rekenen met mol en molair volume.' }]
  },
  'vb-depositie': {
    snap: `<p>Haal smog en zure depositie niet door elkaar. <b>Smog</b> hangt in de lucht en merk je meteen, bijvoorbeeld door te hoesten. <b>Zure depositie</b> komt op de grond en werkt langzaam: bomen en meren gaan na jaren achteruit. De stoffen SO₂ en NOₓ spelen bij allebei een rol.</p>`,
    meer: `<p>Vroeger was zure regen in Europa een veel groter probleem. Door <b>ontzwavelde brandstof</b>, filters en katalysatoren is de uitstoot van SO₂ sterk gedaald. Nu is stikstof belangrijker. NOₓ uit verkeer en <b>ammoniak</b> uit de veeteelt komen op de bodem. Dat werkt als mest: brandnetels en gras groeien harder en andere planten verdwijnen.</p>`
  },
  'vb-katalysator': {
    snap: `<p>Hoe kan één reactie twee giftige gassen tegelijk opruimen? Het ene gas heeft een O-atoom <b>te veel</b>, het andere een O-atoom <b>te weinig</b>. Op de katalysator schuift dat O-atoom door.</p><div data-uh-anim="vb-kat"></div>`
  },
  vervolg: [
    { naar: '../ontleden/index.html', tekst: 'Ontleden en aantonen', waarom: 'Daar toon je aan welke stoffen er bij een verbranding ontstaan.' },
    { naar: '../broeikaseffect/index.html', tekst: 'Broeikaseffect', waarom: 'Daar zie je wat CO₂ in de lucht doet.' }
  ]
};
