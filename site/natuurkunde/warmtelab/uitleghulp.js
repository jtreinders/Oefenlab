/* Hulpteksten bij Uitleg van Warmte (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in WALK in index.html.
   Spaarzaam: alleen bij een echt struikelpunt. De rekenvoorbeelden gebruiken verzonnen stoffen en komen niet in Oefenen voor. */
import './hulpbeelden.js';
import { maak, zet, INKT, VAK, BLAUW, GRIJS, BRUIN, f, klem, rij, klok, getal } from '../hulpbeeld.js';

/* Geleiding: de trilling gaat de rij langs, niemand loopt weg. h = hoe ver de trilling is. */
const N = 8, uitslag = (r, i) => 5 * klem(r.h - i) * Math.sin(2 * Math.PI * 1.4 * klok.s + i);
const kind = `<circle cy="-30" r="9"/><path d="M-13 14V-8q0 -11 13 -11t13 11V14z"/>`;
const kinderen = r => Array.from({ length: N }, (_, i) => `<g data-plek="${i}" transform="translate(${f((i - 3.5) * 36 + uitslag(r, i))} 0)" fill="${r.h > i + .5 ? VAK : GRIJS}" stroke="${INKT}" stroke-width="1.5">${r.bol ? '<circle r="15"/>' : kind}</g>`).join('');
export const RIJ = zet('wa-rij', maak({ naam: 'Een rij kinderen, schouder aan schouder. Het wiebelen gaat van links naar rechts de rij langs. Niemand loopt weg.', hoog: 170, soorten: { kinderen }, scenes: [
  { tekst: 'Een rij kinderen staat schouder aan schouder. Alleen het eerste kind wiebelt.', items: { a: ['kinderen', 180, 100, { h: 1 }], t: ['tekst', 40, 38, { t: 'wiebelt', a: 'start' }] } },
  { tekst: 'Het stoot zijn buurkind aan. Dat gaat ook wiebelen, en dan het volgende.', items: { a: ['kinderen', 180, 100, { h: 4 }], p: ['pijl', 60, 34, { dx: 110, dy: 0 }] } },
  { tekst: 'Nu wiebelt de hele rij. Toch staat ieder kind nog op zijn eigen plek.', items: { a: ['kinderen', 180, 100, { h: 8 }], p: ['pijl', 60, 34, { dx: 240, dy: 0 }] } },
  { tekst: 'Zo gaat warmte door metaal. De deeltjes blijven op hun plek. Alleen het trillen gaat verder.', items: { b: ['kinderen', 180, 96, { h: 8, bol: 1 }], t: ['tekst', 180, 150, { t: 'deeltjes in een metalen staaf' }] } }
] }));

/* Isoleren: een jas houdt de warmte van buiten tegen. maat = hoe groot de sneeuwpop nog is. */
const pop = r => `<g transform="scale(${r.maat.toFixed(3)})"><circle cy="-34" r="34" fill="#fff" stroke="${INKT}" stroke-width="2"/><circle cy="-88" r="23" fill="#fff" stroke="${INKT}" stroke-width="2"/><circle cx="-8" cy="-93" r="2.5" fill="${INKT}"/><circle cx="8" cy="-93" r="2.5" fill="${INKT}"/><path d="M0 -88L16 -84L0 -81Z" fill="${VAK}" stroke="${INKT}"/>${r.jas > .02 ? `<g opacity="${r.jas.toFixed(2)}"><path d="M-22 -72Q-42 -60 -40 -8H40Q42 -60 22 -72Q0 -60 -22 -72Z" fill="${BLAUW}" stroke="${INKT}" stroke-width="2"/><path d="M0 -65V-8" stroke="${INKT}" stroke-width="2"/></g>` : ''}</g>`;
const grond = { g: ['lijn', 20, 176, { dx: 320, dy: 0, d: 3 }], l: ['tekst', 95, 200, { t: 'zonder jas' }], r: ['tekst', 265, 200, { t: 'met jas' }] };
export const POP = zet('wa-pop', maak({ naam: 'Twee sneeuwpoppen in de dooi. De pop met een jas aan smelt veel langzamer.', hoog: 212, soorten: { pop }, scenes: [
  { tekst: 'Het dooit. Twee sneeuwpoppen zijn even groot. Eén krijgt een dikke jas aan.', items: { ...grond, a: ['pop', 95, 176, { maat: 1, jas: 0 }], b: ['pop', 265, 176, { maat: 1, jas: 1 }] } },
  { tekst: 'De lucht is warmer dan de sneeuw. Er gaat dus warmte naar de poppen toe. De jas laat maar weinig door.', items: { ...grond, a: ['pop', 95, 176, { maat: .85, jas: 0 }], b: ['pop', 265, 176, { maat: .97, jas: 1 }], p1: ['pijl', 14, 80, { dx: 44, dy: 0 }], p2: ['pijl', 14, 110, { dx: 40, dy: 0 }], p3: ['pijl', 14, 140, { dx: 40, dy: 0 }], q1: ['pijl', 196, 126, { dx: 20, dy: 0 }], w: ['tekst', 14, 58, { t: 'warmte', a: 'start', k: BRUIN }] } },
  { tekst: 'De pop zonder jas is bijna weg. De pop met de jas staat er nog.', items: { ...grond, a: ['pop', 95, 176, { maat: .35, jas: 0 }], b: ['pop', 265, 176, { maat: .88, jas: 1 }] } }
] }));

/* Q = m · c · ΔT als blokjes: 3 gram naast elkaar, 5 graden op elkaar, elk blokje 2 J. */
export const VOORBEELD = { c: 2, m: 3, dT: 5 };
const { c, m, dT } = VOORBEELD, stapel = (g, h) => rij(g * h, k => [`b${k % g}-${Math.floor(k / g)}`, ['blok', 124 + (k % g) * 56, 172 - Math.floor(k / g) * 29, { b: 54, h: 27, k: VAK, t: `${c} J` }]]);
const voet = g => ({ v: ['tekst', 180, 206, { t: g === 1 ? '1 gram' : `${g} gram naast elkaar` }] });
export const STAPEL = zet('wa-stapel', maak({ naam: 'Blokjes van 2 joule: drie naast elkaar en vijf lagen hoog. Samen 30 joule.', hoog: 216, soorten: { getal }, scenes: [
  { tekst: `Eén blokje is 1 gram die 1 graad warmer wordt. Dat kost bij deze stof ${c} J.`, items: { ...stapel(1, 1), v: ['tekst', 124, 206, { t: '1 gram' }], n: ['getal', 318, 176, { v: c, na: ' J', m: 20 }] } },
  { tekst: `Je hebt ${m} gram. Voor 1 graad is dat ${m} · ${c} = ${m * c} J.`, items: { ...stapel(m, 1), ...voet(m), n: ['getal', 318, 176, { v: m * c, na: ' J', m: 20 }] } },
  { tekst: `De stof wordt ${dT} graden warmer. Dat zijn ${dT} lagen van ${m * c} J: samen ${m * c * dT} J.`, items: { ...stapel(m, dT), ...voet(m), l: ['tekst', 48, 118, { t: `${dT} graden` }], n: ['getal', 318, 118, { v: m * c * dT, na: ' J', m: 20 }] } }
] }));

/* Q op = Q af: het blok geeft pakketjes van 250 J aan het water. Verzonnen getallen: het blok heeft 40 J per graad nodig, het water 400 J. */
export const RUIL = { blok: 40, water: 400, Tb: 75, Tw: 20, pak: 250 };
export const naPakjes = n => ({ blok: RUIL.Tb - n * RUIL.pak / RUIL.blok, water: RUIL.Tw + n * RUIL.pak / RUIL.water });
const bak = r => `<rect x="-62" y="-54" width="124" height="108" rx="8" fill="${r.k}" stroke="${INKT}" stroke-width="2"/>`;
const pakjes = n => rij(8, i => ['p' + i, ['blok', (i < 8 - n ? 58 : 238) + (i % 4) * 22 + 3, 92 + Math.floor(i / 4) * 26, { b: 19, h: 19, k: '#fde68a' }]]);
const ruil = n => { const T = naPakjes(n); return { bk: ['bak', 94, 104, { k: VAK }], wt: ['bak', 274, 104, { k: BLAUW }], nb: ['tekst', 94, 36, { t: 'blok' }], nw: ['tekst', 274, 36, { t: 'water' }], ...pakjes(n), tb: ['getal', 94, 184, { v: T.blok, na: ' °C' }], tw: ['getal', 274, 184, { v: T.water, d: n === 4 ? 1 : 0, na: ' °C' }] }; };
export const PAKJES = zet('wa-pakjes', maak({ naam: 'Pakketjes warmte gaan van een warm blok naar koud water. Het blok koelt 50 graden af, het water wordt 5 graden warmer.', hoog: 200, soorten: { bak, getal }, scenes: [
  { tekst: 'Een warm blok en koud water. Elk geel vierkantje is een pakketje warmte van 250 J.', items: ruil(0) },
  { tekst: 'De helft is overgestapt. Wat het blok kwijt is, zit nu in het water. Er verdwijnt geen pakketje.', items: ruil(4) },
  { tekst: 'Alle 8 pakketjes zijn over: 2000 J eraf en 2000 J erbij. Het blok is 50 graden kouder, het water maar 5 graden warmer.', items: ruil(8) }
] }));

/* Uitzetten: wie wiebelt, heeft meer ruimte nodig. a = afstand tussen de kinderen, w = hoe hard ze wiebelen. */
const zwaai = r => Array.from({ length: 6 }, (_, i) => `<g transform="translate(${f((i + .5) * r.a + 4 * r.w * Math.sin(2 * Math.PI * 1.4 * klok.s + i * 2))} 0)" fill="${r.w > .5 ? VAK : GRIJS}" stroke="${INKT}" stroke-width="1.5">${r.bol ? '<circle r="14"/>' : kind}</g>`).join('');
const streep = { s: ['lijn', 224, 50, { dx: 0, dy: 80, d: 2 }] };
export const RUIMTE = zet('wa-ruimte', maak({ naam: 'Zes kinderen in een rij. Als ze gaan wiebelen, staan ze verder uit elkaar en wordt de rij langer.', hoog: 170, soorten: { zwaai }, scenes: [
  { tekst: 'Zes kinderen staan stil naast elkaar. De rij past precies tot de streep.', items: { ...streep, a: ['zwaai', 32, 100, { a: 32, w: 0 }] } },
  { tekst: 'Ze gaan wiebelen. Nu heeft ieder kind meer ruimte nodig. De rij wordt langer.', items: { ...streep, a: ['zwaai', 32, 100, { a: 46, w: 1 }] } },
  { tekst: 'Zo gaat het ook met deeltjes in een warme staaf. Het zijn er nog steeds zes, en ze zijn niet groter.', items: { ...streep, a: ['zwaai', 32, 90, { a: 46, w: 1, bol: 1 }] } }
] }));

export const HULP = {
  temperatuur: { geen: 'één duidelijke regel, en het beeld laat hem zien' },
  'warm-koud': {
    snap: `<p>Temperatuur en warmte lijken hetzelfde, maar dat is niet zo. Een kaarsvlam is veel <b>heter</b> dan een radiator. Toch krijg je een koude kamer niet warm met één kaars. De radiator geeft veel meer <b>warmte</b>.</p>
<ul><li><b>Temperatuur</b>: hoe heet iets is (°C).</li><li><b>Warmte</b>: hoeveel energie er overgaat (J).</li></ul>
<div data-uh-anim="wa-kaars"></div>`
  },
  geleiding: {
    snap: `<p>Denk aan een rij kinderen, schouder aan schouder. Het eerste kind wiebelt en stoot het tweede aan. Zo gaat het <b>wiebelen</b> de hele rij langs. Niemand loopt weg.</p><div data-uh-anim="wa-rij"></div>`,
    meer: `<p>Leg je ene hand op een metalen tafelpoot en je andere op het houten blad. Het metaal voelt kouder. Toch zijn ze <b>even warm</b>: allebei zo warm als de kamer.</p>
<p>Je hand voelt niet de temperatuur, maar hoe snel hij warmte verliest. Metaal geleidt goed en haalt de warmte snel uit je hand. Hout doet dat langzaam.</p>
<div data-uh-anim="wa-tafel"></div>`
  },
  stroming: {
    snap: `<p>Waarom stijgt warme lucht op? De deeltjes bewegen sneller en gaan <b>verder uit elkaar</b>. In een liter warme lucht zitten dus minder deeltjes. Die liter is lichter dan een liter koude lucht.</p>
<p>De zwaardere koude lucht zakt en duwt de warme lucht omhoog. Bij de radiator wordt zij ook warm. Zo ontstaat een rondje.</p>
<div data-uh-anim="wa-rondje"></div>`,
    voorkennis: [{ naar: '../dichtheid/index.html', tekst: 'Dichtheid', waarom: 'Daar zie je waarom iets lichts op iets zwaars drijft.' }]
  },
  straling: {
    meer: `<p>Niet alleen hete dingen stralen. <b>Jij straalt ook</b>, de hele dag. Je ogen zien die straling niet, want het is infrarood.</p>
<p>Een warmtebeeldcamera ziet haar wel. Daarmee vindt de brandweer mensen in een kamer vol rook.</p>
<div data-uh-anim="wa-rook"></div>`
  },
  isoleren: {
    snap: `<p>Een trui voelt warm, maar hij <b>maakt</b> geen warmte. Leg een thermometer in een trui op tafel. Hij wijst gewoon de temperatuur van de kamer aan.</p>
<p>Jij bent de kachel. De trui houdt jouw warmte alleen tegen. Isolatie in een muur doet hetzelfde met de warmte van de verwarming.</p>
<div data-uh-anim="wa-trui"></div>`,
    meer: `<p>Geef je een sneeuwpop een jas, smelt hij dan sneller? Nee, juist <b>langzamer</b>. Isolatie remt warmte in beide richtingen: ook de warmte die naar binnen wil. Zo houdt een koeltas je drinken koud.</p><div data-uh-anim="wa-pop"></div>`
  },
  radiatorfolie: {
    snap: `<p>Schijn met een zaklamp op een zwart vel papier. Het licht wordt opgenomen. Schijn op een spiegel en het licht komt terug. Warmtestraling doet hetzelfde. De folie is de <b>spiegel</b> voor de warmte.</p><div data-uh-anim="wa-spiegel"></div>`,
    meer: `<p>De folie mag de radiator niet raken. Anders gaat er toch warmte doorheen, door <b>geleiding</b>. Een thermosfles gebruikt dezelfde truc: de binnenkant glimt, zodat je thee langer warm blijft.</p>`
  },
  'soortelijke-warmte': {
    snap: `<p>Een grote c klinkt als: wordt snel warm. Het is <b>andersom</b>. Zie c als de prijs van één graad. Water is duur: elke graad kost veel energie.</p>
<p>Daarom is de zee in de zomer nog koud als het zand al heet is. Ze krijgen evenveel zon.</p>
<div data-uh-anim="wa-prijs"></div>`
  },
  berekenen: {
    snap: `<p>De formule telt blokjes. Neem een verzonnen stof: 1 gram heeft ${c} J nodig om 1 graad warmer te worden. Je hebt ${m} gram en wilt ${dT} graden erbij.</p><div data-uh-anim="wa-stapel"></div>
<p class="uh-som">Q = ${m} · ${c} · ${dT} = ${m * c * dT} J</p><p>Reken je in kilogram? Dan gaat het net zo. Kijk altijd of c bij jouw eenheid past.</p>`
  },
  'op-is-af': {
    snap: `<p>Het gaat om evenveel <b>joule</b>, niet om evenveel <b>graden</b>. Vergelijk het met geld. Geef jij een vriend 10 euro, dan heb jij 10 euro minder en hij 10 euro meer. Er raakt niets kwijt.</p><div data-uh-anim="wa-pakjes"></div>`
  },
  'smelten-koken': {
    snap: `<p>Je verwarmt door, maar het wordt niet warmer. Waar blijft die energie dan? De temperatuur zegt hoe <b>snel</b> de deeltjes bewegen. Tijdens het smelten gaan ze niet sneller. Alle energie is nodig om ze van elkaar <b>los te maken</b>. Pas als alles los is, gaan ze weer sneller bewegen.</p>
<div data-uh-anim="wa-los"></div>`,
    meer: `<p>Stoom van 100 °C geeft een veel ergere brandwond dan water van 100 °C. Hoe kan dat bij dezelfde temperatuur?</p>
<p>Om water te laten verdampen was veel energie nodig. Op je huid wordt de stoom weer water. Dan komt al die energie in één keer <b>vrij</b>: ruim 2000 J per gram.</p>
<div data-uh-anim="wa-stoom"></div>`
  },
  uitzetten: {
    snap: `<p>Denk aan een rij kinderen. Staan ze stil, dan passen ze dicht naast elkaar. Gaan ze wiebelen, dan heeft ieder kind meer ruimte nodig. De rij wordt <b>langer</b>. Toch komt er geen kind bij en groeit er niemand.</p><div data-uh-anim="wa-ruimte"></div>`,
    meer: `<p>Water doet het anders. Koel je water af van 4 °C naar 0 °C, dan zet het juist een beetje <b>uit</b>. En ijs neemt nog meer ruimte in dan water.</p>
<p>Daarom drijft ijs, en daarom kan een waterleiding barsten als het hard vriest.</p>
<div data-uh-anim="wa-ijswater"></div>`
  },
  bimetaal: {
    snap: `<p>Kijk naar een bocht in een atletiekbaan. De buitenste baan is <b>langer</b> dan de binnenste. Bij het bimetaal gaat het andersom: het ene metaal <b>wordt</b> langer dan het andere. Ze zitten aan elkaar vast, dus schuiven kan niet. De strip kan alleen buigen. Het langste metaal ligt dan in de buitenbocht.</p>
<div data-uh-anim="wa-baan"></div>`,
    meer: `<p>Koel je het bimetaal af, dan buigt het de andere kant op. Het metaal dat het meest uitzet, krimpt ook het meest. Het is nu het <b>kortst</b> en ligt in de binnenbocht.</p>
<div data-uh-anim="wa-afkoelen"></div>`
  },
  'uitzetting-berekenen': {
    snap: `<p>Reken in twee stappen. Neem een verzonnen stof: 1 meter wordt 3 mm langer als het 100 °C warmer wordt. Je hebt een staaf van 6 meter, en die wordt 25 °C warmer.</p>
<ul><li>Eerst alle meters: 6 · 3 = 18 mm. Dat hoort bij 100 °C.</li><li>Nu de temperatuur: 25 °C is een vierde van 100 °C.</li></ul><p class="uh-som">18 / 100 · 25 = 4,5 mm</p>
<div data-uh-anim="wa-staaf"></div>`
  },
  kelvin: {
    snap: `<p>De twee schalen hebben <b>even grote stappen</b>. Alleen het nulpunt ligt op een andere plek. Celsius begint te tellen bij smeltend ijs. Kelvin begint 273 stappen lager, bij het absolute nulpunt. In kelvin is het getal dus altijd <b>273 groter</b>.</p>
<p class="uh-som">15 °C → 15 + 273 = 288 K</p><p>Wordt het 5 °C warmer, dan is het ook 5 K warmer.</p>
<div data-uh-anim="wa-schalen"></div>`,
    meer: `<p>Het absolute nulpunt is nog nooit helemaal bereikt. In een laboratorium komen onderzoekers wel heel dichtbij: minder dan een miljoenste graad erboven.</p>
<p>Het heelal is ook koud. Ver van alle sterren is het ongeveer <b>3 K</b>. Dat is −270 °C.</p>
<div data-uh-anim="wa-nulpunt"></div>`
  },
  smeltwarmte: {
    meer: `<p>Smelten kost verrassend veel energie. Met de energie om 1 kg ijs te smelten kun je 1 kg water van 0 °C naar ongeveer <b>80 °C</b> verwarmen.</p>
<p class="uh-som">334 000 / (4180 · 1) ≈ 80 °C</p><p>Daarom koelt een ijsblokje je drinken zo goed: het smelten haalt veel warmte uit het drinken.</p>
<div data-uh-anim="wa-ijsblok"></div>`
  },
  warmtestroom: {
    snap: `<p>Kijk per letter of er meer of minder warmte lekt. Grotere muur (A) of groter verschil (ΔT): <b>meer</b>. Dikkere muur (d): <b>minder</b>. Daarom staat d onder de streep.</p>
<p>Verzonnen wand: λ = 0,5 W/(m·K), A = 4 m², ΔT = 10 °C, d = 0,2 m.</p><p class="uh-som">P = 0,5 · 4 · 10 / 0,2 = 100 W</p><p>Maak je hem twee keer zo dik, dan lekt er nog 50 W.</p>
<div data-uh-anim="wa-wand"></div>`
  },
  verbranden: { geen: 'één vermenigvuldiging, op dezelfde manier als bij smeltwarmte' },
  warmtepomp: {
    snap: `<p>Een bal rolt vanzelf van een heuvel af. Omhoog gaat hij alleen als jij duwt. Met warmte is het net zo: vanzelf gaat die van warm naar koud. De andere kant op moet een pomp helpen.</p>
<p>Je kent dat van de koelkast. Die haalt warmte uit het koude vak en geeft die achterop af aan de keuken. Een warmtepomp doet hetzelfde met de buitenlucht en je huis.</p>
<p class="uh-som">5 kWh uit de lucht + 2 kWh elektrisch = 7 kWh in huis</p>
<div data-uh-anim="wa-pomp"></div>`,
    meer: `<p>Hoe kan lucht van 5 °C een kamer van 20 °C verwarmen? In de pomp zit een vloeistof die al bij een heel lage temperatuur verdampt.</p>
<ul><li>Buiten verdampt de vloeistof. Verdampen kost warmte. Die komt uit de lucht.</li><li>De pomp perst de damp samen. Daardoor wordt de damp heet.</li><li>Binnen condenseert de damp. Daarbij komt de warmte weer vrij.</li></ul>
<div data-uh-anim="wa-kring"></div>`,
    voorkennis: [{ stap: 'warm-koud', tekst: 'Warmte gaat van warm naar koud', waarom: 'Daar staat welke kant warmte vanzelf op gaat.' }]
  },
  'warmtepomp-cop': {
    snap: `<p>Vraag je bij elk apparaat af: wat wil ik hebben, en waar betaal ik voor?</p>
<ul><li>Ik wil hebben: warmte in huis.</li><li>Ik betaal voor: elektrische energie.</li></ul>
<p>Die twee deel je op elkaar. De warmte uit de lucht laat je weg, want die kost niets.</p>
<p class="uh-som">7 kWh in huis / 2 kWh elektrisch = 3,5</p>
<p>Voor elke kWh die je betaalt, krijg je dus 3,5 kWh warmte.</p>
<div data-uh-anim="wa-cop"></div>`,
    meer: `<p>Een rendement kan nooit boven de 100 % komen. De COP wel boven de 1. Hoe zit dat?</p>
<p>Bij een rendement tel je alle energie mee die erin gaat. Bij de COP tel je alleen de elektrische energie. Er ontstaat dus geen energie: de rest komt uit de buitenlucht.</p>
<p>De COP is niet altijd gelijk. Vriest het buiten, of maak je het water in de radiatoren heel heet, dan moet de pomp harder werken. De COP wordt dan kleiner.</p>`
  },
  debiet: {
    snap: `<p>Zet een maatbeker onder de kraan en tel de seconden. Zit er na 5 seconden 1,5 liter in, dan is het debiet:</p>
<p class="uh-som">Q = 1,5 / 5 = 0,3 L/s</p>
<p>In een buis kun je geen beker houden. Kijk dan naar het stuk water dat in 1 seconde langs een streep schuift. Dat is een cilinder: het grondvlak is A en de lengte is v.</p>
<p>Verzonnen buis: A = 0,002 m² en v = 3 m/s.</p>
<p class="uh-som">Q = 0,002 · 3 = 0,006 m³/s = 6 L/s</p>
<div data-uh-anim="wa-debiet"></div>`
  },
  'debiet-smal': {
    snap: `<p>Denk aan een rij auto's op twee banen die samenkomen op één baan. Per minuut moeten er evenveel auto's door. Op die ene baan moeten ze dus sneller rijden, anders ontstaat er een file.</p>
<p>Water kan geen file maken: je kunt het bijna niet samenpersen. In het smalle stuk gaat het daarom altijd sneller.</p>
<div data-uh-anim="wa-smal"></div>`,
    meer: `<p>Je gebruikt dit zelf ook. Houd je duim half over het eind van een tuinslang, dan spuit het water verder. De opening is kleiner, dus het water gaat sneller.</p>
<p>In je lichaam gebeurt het omgekeerde. De grote slagader splitst zich in miljarden haarvaten. Die hebben samen een veel grotere doorsnede. Het bloed stroomt daar heel langzaam. Zo is er tijd om zuurstof af te geven.</p>`
  },
  vervolg: [
    { naar: '../../techniek/warmtepomplab/', tekst: 'Warmtepomp en koelkast', waarom: 'Daar volg je het koudemiddel door de hele kringloop.' },
    { naar: '../warm-huis/index.html', tekst: 'Het warme huis', waarom: 'Isoleer zelf een huis met een budget.' },
    { naar: '../energielab/index.html', tekst: 'Energie en vermogen', waarom: 'Reken verder met joule, watt en kWh.' }
  ]
};
