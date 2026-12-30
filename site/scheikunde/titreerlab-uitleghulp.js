/* Hulpteksten bij Uitleg van Titreren (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in TL_WALK in titreerlab.html (veld uid).
   De voorbeelden gebruiken andere getallen dan de opdrachten in het lab. */
import { T, rij, bol, blok, teken, GLAS, inGlas, parenAnimatie, INKT } from './hulpbouw.js';

const zuur = (v, u) => ({ g: ['glas', 180, 158, { v, w: 150 }], ...inGlas(180, 158, v, 8, 'wit', 'H⁺', { r: 13 }), u: T(180, 190, u) });
teken('ti-water', 'Een glas met acht H⁺-ionen. Er komt water bij. Er zijn nog steeds acht H⁺-ionen.', 202, [
  ['In het zoutzuur zitten 8 H⁺-ionen.', zuur(60, '8 H⁺')], ['Je doet er water bij. De ionen komen verder uit elkaar.', zuur(130, 'nog steeds 8 H⁺')],
  ['Voor 8 H⁺ heb je 8 OH⁻ nodig. Dat was zo vóór het water en dat is nu nog zo.', zuur(130, '8 H⁺ → 8 OH⁻ nodig')]
], GLAS);

/* Kilometerteller: verbruik is eindstand min beginstand. */
const auto = () => `<path d="M-34 0V-14Q-32 -20 -22 -20L-12 -34H12L22 -20Q34 -20 34 -10V0Z" fill="#d84a3a" stroke="${INKT}" stroke-width="2" stroke-linejoin="round"/><circle cx="-18" r="8" fill="#1d211c"/><circle cx="18" r="8" fill="#1d211c"/>`;
const rit = (x, stand, u) => ({ w: ['lijn', 20, 74, { dx: 320, dy: 0, d: 4 }], a: ['auto', x, 66, {}], t: blok(180, 112, 130, 36, '#1d211c', '', { rond: 6 }), ts: ['teller', 180, 119, { t: stand }], u: T(180, 164, u) });
teken('ti-teller', 'Een auto met een kilometerteller. De teller begint niet op nul. Het verschil is de gereden afstand.', 178, [
  ['Een auto vertrekt. De teller staat niet op nul, maar op 12 350.', rit(60, '12 350', 'beginstand')], ['Bij aankomst staat er 12 368.', rit(300, '12 368', 'eindstand')],
  ['Hoe ver reed de auto? Trek de standen van elkaar af. De beginstand hoeft dus niet 0 te zijn, als je hem maar opschrijft.', rit(300, '12 368', '12 368 − 12 350 = 18 km')]
], { auto, teller: r => `<text text-anchor="middle" font-size="20" font-weight="700" fill="#fff">${r.t}</text>` });

/* Een glas tot de rand vullen: eerst schenken, dan druppelen. */
const vul = (v, u, extra = {}) => ({ g: ['glas', 180, 160, { v, w: 110, kleur: '#a9d3f5' }], r: ['streep', 180, 30, {}], ...extra, u: T(180, 190, u) });
teken('ti-rand', 'Een glas wordt tot een streep gevuld. Eerst met een straal, het laatste stukje met druppels.', 202, [
  ['Je wilt een glas precies tot de streep vullen.', vul(4, 'leeg glas')], ['Eerst schenk je vlot. Er is nog veel ruimte, dus het kan niet misgaan.', vul(112, 'vlot schenken', { s: blok(180, 28, 12, 44, '#a9d3f5', '', { rond: 4 }) })],
  ['Vlak onder de streep ga je druppelen. Met een straal schiet je eroverheen, en eruit halen kan niet.', vul(126, 'druppelen', { d: bol(180, 14, 6, '#a9d3f5') })], ['Zo kom je precies goed uit.', vul(130, 'precies tot de streep')]
], { ...GLAS, streep: () => `<path d="M-72 0H72" stroke="#b3261e" stroke-width="3" stroke-dasharray="8 5"/>` });

/* pH rond het equivalentiepunt: 10,00 mL 0,100 M zoutzuur + 20 mL water, met 0,100 M natronloog. pH 0 = 40 px, 20 px per pH. */
const PHX = p => 40 + 20 * p, schaal = () => `<rect x="0" y="-9" width="280" height="18" rx="4" fill="#fff" stroke="${INKT}" stroke-width="2"/><rect x="0" y="-9" width="120" height="18" fill="#f6d95f"/><rect x="152" y="-9" width="128" height="18" fill="#8db7ee"/><rect x="120" y="-9" width="32" height="18" fill="#9fd39a"/><rect x="0" y="-9" width="280" height="18" rx="4" fill="none" stroke="${INKT}" stroke-width="2"/>${[0, 7, 14].map(p => `<text x="${20 * p}" y="28" font-size="15" text-anchor="middle" fill="${INKT}">${p}</text>`).join('')}`;
const druppel = (v, p, pt, u) => ({ s: ['schaal', 40, 90, {}], w: ['pijl', PHX(p), 48, { dx: 0, dy: 28 }], p: T(PHX(p), 38, 'pH ' + pt), v: T(180, 150, v + ' mL natronloog'), u: T(180, 180, u, 16) });
teken('ti-sprong', 'Een pH-schaal met een pijl. Rond 10,00 milliliter springt de pijl met één druppel van pH 3,9 naar 7 en met de volgende naar 10,1.', 194, [
  ['Na 9,90 mL is bijna al het zuur weg. Toch is de pH nog maar 3,6.', druppel('9,90', 3.6, '3,6', 'nog zuur')], ['Eén druppel (0,05 mL) erbij. De pH stijgt een beetje, naar 3,9.', druppel('9,95', 3.9, '3,9', 'een druppel: 0,3 erbij')],
  ['Nog één druppel. Het laatste zuur is weg en de pH springt naar 7.', druppel('10,00', 7, '7,0', 'een druppel: ruim 3 erbij')], ['Weer één druppel. Nu is er base over en de pH is al 10,1.', druppel('10,05', 10.1, '10,1', 'een druppel: weer ruim 3 erbij')]
], { schaal });

/* Finish en stopwatch. */
const vlag = () => `<path d="M0 0V-84" stroke="${INKT}" stroke-width="4"/><path d="M0 -84H40V-58H0Z" fill="#fff" stroke="${INKT}" stroke-width="2"/><path d="M0 -84H10V-75.300H0ZM20 -84H30V-75.300H20ZM10 -75.300H20V-66.700H10ZM30 -75.300H40V-66.700H30ZM0 -66.700H10V-58H0ZM20 -66.700H30V-58H20Z" fill="${INKT}"/>`;
const klok = r => `<rect x="-5" y="-34" width="10" height="9" fill="${INKT}"/><circle r="25" fill="${r.stop > .5 ? '#ffd9d4' : '#fff'}" stroke="${INKT}" stroke-width="3"/><path d="M0 0L${(17 * Math.sin(r.a)).toFixed(1)} ${(-17 * Math.cos(r.a)).toFixed(1)}" stroke="#b3261e" stroke-width="3"/>`;
const loop = (x, a, stop, u) => ({ g: ['lijn', 20, 140, { dx: 320, dy: 0, d: 3 }], v: ['vlag', 220, 140, {}], m: ['mens', x, 137, { k: 1 }], k: ['klok', 60, 52, { a, stop }], u: T(180, 176, u, 16) });
teken('ti-finish', 'Een hardloper komt over de finish. De stopwatch wordt net iets later ingedrukt.', 190, [
  ['Een hardloper is bijna bij de finish. De stopwatch loopt.', loop(130, 3.6, 0, 'bijna')], ['Nu is de loper precies op de finish. Dat is het equivalentiepunt: er is precies genoeg base.', loop(220, 5, 0, 'finish = equivalentiepunt')],
  ['Jij ziet het en drukt. Dat is net iets later. Zo is het ook met de kleur: het eindpunt dat je ziet, ligt vlak bij het equivalentiepunt.', loop(248, 5.3, 1, 'jij drukt = eindpunt')]
], { vlag, klok });

parenAnimatie('ti-paren', 'Drie OH⁻-ionen vormen paren met drie H⁺-ionen.', 3, [
  ['Elk bolletje is 1 mmol. Je weet nog niet hoeveel H⁺ er in het zuur zit. Hier zijn het er 3.', 0, 'H⁺: onbekend'], ['Met de buret voeg je OH⁻ toe tot elk H⁺ een partner heeft. Jij weet hoeveel OH⁻ dat was: 3 mmol.', 3, '3 mmol OH⁻ toegevoegd'],
  ['Elke OH⁻ hoort bij één H⁺. Er was dus ook 3 mmol H⁺. Zo tel je het zuur via de base.', 3, 'dus ook 3 mmol H⁺']
]);

/* havo/vwo: tellen door te wegen, dezelfde hoeveelheid in meer water, en 2 OH⁻ per zuurdeeltje */
const weeg = (n, stand, u) => ({ s: blok(180, 128, 170, 14, '#9aa7b8', '', { rond: 4 }), v: blok(180, 152, 120, 32, '#1d211c', '', { rond: 6 }), vs: ['teller', 180, 159, { t: stand }], ...rij(n, i => ['m' + i, bol(125 + (i % 6) * 22, 112 - Math.floor(i / 6) * 20, 9, '#d8dde5')]), u: T(180, 190, u) });
teken('ti-wegen', 'Een weegschaal met kogeltjes. Eén kogeltje weegt 2 gram. Uit de totale massa volgt het aantal.', 202, [
  ['Je hebt een bak met heel veel gelijke kogeltjes. Eén kogeltje weegt 2 g.', weeg(1, '2 g', '1 kogeltje = 2 g')], ['Tellen is te veel werk. Leg alles op de weegschaal: 36 g.', weeg(18, '36 g', 'hoeveel kogeltjes?')],
  ['Deel de massa door de massa van één kogeltje: 36 : 2 = 18 kogeltjes. Zo tel je door te wegen.', weeg(18, '36 g', '36 : 2 = 18')]
], { teller: r => `<text text-anchor="middle" font-size="20" font-weight="700" fill="#fff">${r.t}</text>` });
const siroop = (v, u) => ({ g: ['glas', 180, 158, { v, w: 150 }], ...inGlas(180, 158, v, 6, '#d84a3a', '', { r: 9 }), u: T(180, 190, u) });
teken('ti-siroop', 'Een glas met zes bolletjes siroop. Er komt water bij. Het aantal bolletjes blijft gelijk, maar per liter zijn het er minder.', 202, [
  ['In dit glas zit 6 mol opgeloste stof in 1 liter. De concentratie is 6 mol per liter.', siroop(62, '6 mol in 1 L')], ['Je vult aan met water tot 2 liter. De hoeveelheid stof blijft 6 mol.', siroop(124, 'nog steeds 6 mol')],
  ['Per liter is het nu de helft: 6 : 2 = 3 mol per liter.', siroop(124, '6 mol : 2 L = 3 mol/L')]
], GLAS);
const paar = (n, los, u) => ({ ...rij(3, i => ['z' + i, bol(70 + i * 110, 60, 26, '#f8dd8e', 'zuur', { m: 15 })]), ...rij(6, i => { const p = Math.floor(i / 2), k = i % 2 ? 1 : -1; return ['o' + i, i < n ? bol(70 + p * 110 + k * 24, 104, 18, '#bfe0f5', 'OH⁻', { m: 14 }) : bol(50 + i * 52, 152, 18, '#bfe0f5', 'OH⁻', { m: 14 })]; }), u: T(180, 192, u) });
teken('ti-twee', 'Drie zuurdeeltjes nemen elk twee OH⁻-ionen op. Uit zes OH⁻ volgt dat er drie zuurdeeltjes waren.', 204, [
  ['Je hebt 6 OH⁻ gebruikt. Elk zuurdeeltje kan 2 H⁺ afstaan en heeft dus 2 OH⁻ nodig.', paar(0, 6, '6 OH⁻')], ['Het eerste zuurdeeltje neemt er 2.', paar(2, 4, 'nog 4 OH⁻ over')], ['De 6 OH⁻ zijn genoeg voor 3 zuurdeeltjes. Je deelt dus door 2.', paar(6, 0, '6 : 2 = 3 zuurdeeltjes')]
]);

export const HULP = {
  'ti-pipet': { voorkennis: [{ naar: '../natuurkunde/meetinstrumenten/index.html', tekst: 'Meetinstrumenten aflezen', waarom: 'Daar oefen je het aflezen van een schaal.' }],
    snap: `<p>Je meet het zuur heel precies af en gooit er dan zomaar <b>water</b> bij. Mag dat wel? Ja, want in water zit geen extra zuur.</p><div data-uh-anim="ti-water"></div>
<p>Het water is alleen handig: je ziet de kleur beter en je kunt beter zwenken.</p>`
  },
  'ti-indicator': { geen: 'de sprong bij stap 5 laat zien waarom de indicator past' },
  'ti-beginstand': {
    snap: `<p>De beginstand hoeft niet 0 te zijn. Het gaat om het <b>verschil</b>, net als bij een kilometerteller.</p><div data-uh-anim="ti-teller"></div>
<p>Let op: bij een buret staat de 0 bovenaan. De getallen lopen naar beneden op. Hoe meer je gebruikt, hoe hoger de stand.</p>`
  },
  'ti-vlot': { geen: 'het lab laat de deeltjes onder de buret zelf zien' },
  'ti-druppel': {
    snap: `<p>Waarom eerst snel en dan zo langzaam? Denk aan een glas dat je <b>precies</b> wilt vullen.</p><div data-uh-anim="ti-rand"></div><p>Ben je bij het titreren te ver gegaan, dan moet je opnieuw beginnen.</p>`,
    meer: `<p>Vlak bij het equivalentiepunt telt elke druppel. De pH maakt daar een <b>sprong</b>. Kijk wat drie druppels doen.</p><div data-uh-anim="ti-sprong"></div>
<p>Hier is 10,00 mL zoutzuur van 0,100 mol/L met 20 mL water verdund. De natronloog is ook 0,100 mol/L.</p>`
  },
  'ti-eindpunt': { voorkennis: [{ naar: 'zuren-basen/index.html', tekst: 'Zuren en basen', waarom: 'Daar leer je wat er gebeurt als een zuur en een base bij elkaar komen.' }],
    snap: `<p>Het <b>equivalentiepunt</b> is het moment waarop er precies genoeg base is. Het <b>eindpunt</b> is het moment waarop jij de kleur ziet omslaan. Dat is bijna hetzelfde.</p><div data-uh-anim="ti-finish"></div>`
  },
  'ti-reken': {
    snap: `<p>Je kunt H⁺ niet zien, maar je weet wel hoeveel <b>OH⁻</b> je hebt toegevoegd. Dat is genoeg.</p><div data-uh-anim="ti-paren"></div>
<p>Een voorbeeld: je gebruikt 15,00 mL natronloog van 0,200 mol/L voor 25,00 mL zuur.</p>
<ol><li>OH⁻: 0,200 × 15,00 = 3,00 mmol</li><li>H⁺: ook 3,00 mmol</li><li>Zuur: 3,00 : 25,00 = 0,120 mol/L</li></ol>`
  },
  /* ---------- havo/vwo: rekenen met mol ---------- */
  'ti-mol-gram': { voorkennis: [{ naar: 'chemisch-rekenlab/index.html', tekst: 'Chemisch rekenen', waarom: 'Daar oefen je de stap van gram naar mol.' }],
    snap: `<p>Een <b>mol</b> is een vast aantal deeltjes, net als een dozijn een vast aantal eieren is. Deeltjes kun je niet tellen, maar wel <b>wegen</b>.</p><div data-uh-anim="ti-wegen"></div>
<p>De massa van één kogeltje is hier de molaire massa. Je deelt dus de totale massa door de molaire massa.</p>`,
    meer: `<p>In één mol zitten 6,02 · 10²³ deeltjes. Dat is het <b>getal van Avogadro</b>. Eén mol watermoleculen is maar 18 g: een flinke slok.</p>`
  },
  'ti-mol-molariteit': { snap: `<p>Bedenk het verschil tussen <b>hoeveel</b> er is (mol) en <b>hoe dicht</b> het op elkaar zit (mol per liter). Doe je er water bij, dan verandert het eerste niet en het tweede wel.</p><div data-uh-anim="ti-siroop"></div>` },
  'ti-mol-ionen': { snap: `<p>Kijk hoeveel ionen er uit één eenheid van het zout komen. Het kleine getal in de formule vertelt dat.</p><ul><li>KBr: 1 K⁺ en 1 Br⁻</li><li>BaBr₂: 1 Ba²⁺ en 2 Br⁻</li></ul><p>In BaBr₂-oplossing van 0,10 mol/L is [Br⁻] dus 0,20 mol/L.</p>` },
  'ti-mol-afwegen': { geen: 'dezelfde twee formules, in omgekeerde volgorde' },
  /* ---------- havo/vwo: molverhouding ---------- */
  'ti-ver-reactie': { voorkennis: [{ naar: 'reactielab.html', tekst: 'Reactievergelijkingen', waarom: 'Daar oefen je het kloppend maken. De getallen ervóór zijn de molverhouding.' }],
    snap: `<p>De molverhouding lees je af aan de getallen <b>vóór</b> de formules. Staat er geen getal, dan is het 1.</p><p>Voorbeeld: in H₃PO₄ + 3 OH⁻ → PO₄³⁻ + 3 H₂O is H₃PO₄ : OH⁻ = 1 : 3.</p>` },
  'ti-ver-base': { geen: 'zelfde berekening als bij zoutzuur' },
  'ti-ver-delen': { snap: `<p>Delen of vermenigvuldigen? Bedenk van welke stof er het <b>minst</b> nodig is. Eén zuurdeeltje neemt 2 OH⁻ op. Er zijn dus altijd minder zuurdeeltjes dan OH⁻-ionen. Daarom deel je.</p><div data-uh-anim="ti-twee"></div>` },
  'ti-ver-conc': { geen: 'zelfde berekening als bij zoutzuur' },
  'ti-ver-gehalte': { meer: `<p>Wil je een <b>massapercentage</b>? Dan heb je ook de dichtheid nodig. Weegt 1 liter oplossing 1050 g en zit er 42 g stof in, dan is dat 42 : 1050 × 100% = 4,0%.</p><p>Zo controleert een laboratorium of een etiket klopt.</p>` },
  vervolg: [
    { naar: 'buffers/titreren.html', tekst: 'Buffers: titreren', waarom: 'Voor havo en vwo: daar volg je de pH tijdens een titratie.' },
    { naar: 'analyse/index.html', tekst: 'Analysetechnieken', waarom: 'Voor havo en vwo: daar vergelijk je titreren met andere manieren om een gehalte te bepalen.' }
  ]
};
