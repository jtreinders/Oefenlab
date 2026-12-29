/* Hulpteksten bij Uitleg van Magnetisme (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in WALK in index.html.
   Spaarzaam: alleen bij een echt struikelpunt. De rekenvoorbeelden gebruiken getallen die niet in Oefenen voorkomen. */
import './hulpbeelden.js';
import { maak, zet, INKT, VAK, BLAUW, GRIJS, f, rij } from '../hulpbeeld.js';
const ROOD = '#c0362c', GROEN = '#2f7d4a';   // de kleuren van N en Z in het labbeeld

/* Een magneet vol kleine magneetjes. w = 1: alles wijst dezelfde kant op; w = 0: door elkaar. */
const mini = r => `<g transform="rotate(${f(r.hoek)})"><path d="M-14 -6H0V6H-14Z" fill="${GROEN}"/><path d="M0 -6H14V6H0Z" fill="${ROOD}"/></g>`;
const KOL = 8, veld = gat => rij(KOL * 3, k => { const i = k % KOL, j = Math.floor(k / KOL); return ['m' + k, ['mini', 58 + i * 35 + (i < KOL / 2 ? -gat : gat), 74 + j * 24, { hoek: 0 }]]; });
const doos = (id, x, b) => ({ [id]: ['blok', x, 98, { b, h: 80, k: '#f6f8fb' }] }), pool = (id, x, t) => ({ [id]: ['tekst', x, 38, { t, m: 20, k: t === 'N' ? ROOD : GROEN }] });
export const BREKEN = zet('ma-breken', maak({ naam: 'Een magneet met kleine magneetjes erin. Na het breken heeft elk stuk weer een noordpool en een zuidpool.', hoog: 172, soorten: { mini }, scenes: [
  { tekst: 'Een magneet heeft links een zuidpool (Z) en rechts een noordpool (N).', items: { ...doos('d0', 180.5, 282), ...pool('z', 48, 'Z'), ...pool('n', 312, 'N') } },
  { tekst: 'Binnenin zitten heel veel kleine magneetjes. Ze wijzen allemaal dezelfde kant op.', items: { ...doos('d0', 180.5, 282), ...veld(0), ...pool('z', 48, 'Z'), ...pool('n', 312, 'N') } },
  { tekst: 'Breek hem doormidden. De kleine magneetjes blijven dezelfde kant op wijzen. Elk stuk heeft dus weer een Z en een N.', items: { ...doos('d1', 92, 141), ...doos('d2', 269, 141), ...veld(18), ...pool('z', 30, 'Z'), ...pool('n1', 154, 'N'), ...pool('z2', 207, 'Z'), ...pool('n', 330, 'N') } }
] }));

/* De kraan op de schroothoop: stroom aan = tillen, stroom uit = loslaten. */
const auto = () => `<path d="M-40 0V-16H-26L-14 -32H16L28 -16H40V0Z" fill="${BLAUW}" stroke="${INKT}" stroke-width="2" stroke-linejoin="round"/><path d="M-10 -28V-16M16 -28V-16" stroke="${INKT}" stroke-width="1.5"/><circle cx="-22" r="8" fill="${INKT}"/><circle cx="22" r="8" fill="${INKT}"/>`;
const magneet = r => `<path d="M0 -${f(r.kabel)}V-14" stroke="${INKT}" stroke-width="3"/><rect x="-34" y="-14" width="68" height="16" rx="4" fill="${r.aan ? VAK : GRIJS}" stroke="${INKT}" stroke-width="2"/>`;
const kraan = (x, y, aan, ax, ay) => ({ arm: ['lijn', 20, 26, { dx: 320, dy: 0, d: 7 }], vloer: ['lijn', 20, 186, { dx: 320, dy: 0, d: 3 }], m: ['magneet', x, y, { kabel: y - 26, aan }], a: ['auto', ax, ay, {}] });
const stroom = aan => ({ ['s' + aan]: ['tekst', 180, 210, { t: aan ? 'stroom aan' : 'stroom uit' }] });
export const KRAAN = zet('ma-kraan', maak({ naam: 'Een hijskraan met een elektromagneet tilt een auto op, brengt hem weg en laat hem los als de stroom uitgaat.', hoog: 220, soorten: { auto, magneet }, scenes: [
  { tekst: 'De magneet hangt boven een oude auto. Er loopt nog geen stroom.', items: { ...kraan(100, 100, 0, 100, 178), ...stroom(0) } },
  { tekst: 'De magneet zakt en de stroom gaat aan. Nu is hij magnetisch en houdt hij het stalen dak vast.', items: { ...kraan(100, 144, 1, 100, 178), ...stroom(1) } },
  { tekst: 'De kraan tilt de auto op en brengt hem weg.', items: { ...kraan(260, 84, 1, 260, 118), ...stroom(1) } },
  { tekst: 'De stroom gaat uit. De magneet laat los en de auto valt. Met een gewone magneet zou de auto blijven hangen.', items: { ...kraan(260, 84, 0, 260, 178), ...stroom(0) } }
] }));

export const HULP = {
  magneten: {
    meer: `<p>Waarom krijg je bij het breken geen losse noordpool? In een magneet zitten heel veel <b>kleine magneetjes</b>. Ze wijzen allemaal dezelfde kant op. Hoe klein je de stukken ook maakt, dat blijft zo.</p><div data-uh-anim="ma-breken"></div>`
  },
  veld: {
    snap: `<p>Veldlijnen zijn geen draadjes die echt bestaan. Het is een <b>tekening</b> die twee dingen vertelt:</p><ul><li>De pijltjes: welke kant een kompas op wijst.</li><li>De afstand tussen de lijnen: hoe sterk het veld is. Dicht op elkaar is sterk.</li></ul><p>Tussen twee lijnen is er dus ook een veld.</p>
<div data-uh-anim="mg-veld"></div>`
  },
  kompas: {
    snap: `<p>Naar welke kant wijst een kompas bij een magneet? Doe het in drie stappen:</p><ol><li>Zoek de <b>veldlijn</b> die door het kompas gaat.</li><li>Kijk welke kant de pijltjes op die lijn op gaan. Buiten de magneet is dat van N naar Z.</li><li>De noordpool van de naald wijst dezelfde kant op.</li></ol>
<div data-uh-anim="mg-lijn"></div>`,
    meer: `<p>De noordpool van een kompas wordt naar het noorden getrokken. Maar alleen <b>ongelijke</b> polen trekken elkaar aan. Er klopt dus iets geks: in het noorden van de aarde zit een magnetische <b>zuidpool</b>!</p>
<p>We noemen die plek toch de magnetische noordpool, omdat hij in het noorden ligt. Hij ligt ook niet precies op de Noordpool van de kaart. Elk jaar schuift hij een stukje op.</p>
<div data-uh-anim="mg-aarde"></div>`
  },
  elektromagneet: {
    snap: `<p>Wat heb je aan een magneet die uit kan? Kijk op een schroothoop. Een kraan tilt met een elektromagneet een auto op. Daarna moet hij hem ook weer <b>loslaten</b>.</p><div data-uh-anim="ma-kraan"></div>`
  },
  sterker: { geen: 'drie duidelijke regels, te proberen in Vrij proberen' },
  stroomsoort: {
    meer: `<p>Bij wisselstroom wisselen de polen steeds. Valt een spijker er dan af? Nee. IJzer wordt door een noordpool én door een zuidpool <b>aangetrokken</b>. Het maakt dus niet uit welke pool er zit.</p>
<p>Wel is de magneet telkens heel even zwak: 100 keer per seconde. Daardoor hoor je apparaten met zo'n spoel soms <b>brommen</b>.</p>
<div data-uh-anim="mg-wissel"></div>`
  },
  relais: {
    snap: `<p>Een relais is een schakelaar. Bij een lichtknop drukt je <b>vinger</b> het contact dicht. Bij een relais doet een <b>elektromagneet</b> het werk van je vinger.</p>
<p>Er zijn dus twee kringen. Kring 1 zet de magneet aan. Kring 2 is de kring die geschakeld wordt, bijvoorbeeld van een motor. De stroom springt niet over van de ene naar de andere kring.</p>
<div data-uh-anim="mg-relais"></div>`
  },
  luidspreker: {
    meer: `<p>Een luidspreker werkt ook <b>andersom</b>. Praat je tegen de conus, dan trilt de spoel bij de magneet. Dan ontstaat er een kleine spanning. De luidspreker is nu een <b>microfoon</b>!</p><p>Waarom er spanning ontstaat, zie je in de volgende stap.</p>
<div data-uh-anim="mg-micro"></div>`
  },
  opwekken: {
    snap: `<p>Het gaat niet om de magneet zelf, maar om <b>verandering</b>. Leg de sterkste magneet ter wereld stil in een spoel: er gebeurt niets. Duw een klein magneetje snel naar binnen: de meter slaat uit.</p>
<p>De spoel merkt alleen dat het veld binnenin sterker of zwakker <b>wordt</b>. Verandert het veld niet meer, dan is de spanning weg.</p>
<div data-uh-anim="mg-opwekken"></div>`
  },
  dynamo: { geen: 'zelfde idee als de vorige stap, en het beeld laat het draaien zien' },
  transformator: {
    snap: `<p>De spanning verandert <b>evenveel keer</b> als het aantal windingen. Stel: 300 windingen op 24 V, en de andere spoel heeft er 1200.</p><ol><li>Hoeveel keer zoveel windingen? 1200 : 300 = 4 keer.</li><li>Dan ook 4 keer zoveel spanning: 24 × 4 = 96 V.</li></ol><p>Heeft de tweede spoel <b>minder</b> windingen, dan deel je.</p>
<div data-uh-anim="mg-trafo"></div>`,
    meer: `<p>Tussen de twee spoelen zit geen draad. Alleen het <b>veld</b> gaat over. Je telefoon <b>draadloos opladen</b> werkt ook zo. In de oplader zit een spoel met wisselstroom, in je telefoon zit de tweede spoel.</p><p>Leg je de telefoon er scheef op, dan mist hij een deel van het veld en laadt hij slecht.</p>
<div data-uh-anim="mg-laden"></div>`,
    voorkennis: [{ stap: 'opwekken', tekst: '9. Stroom opwekken', waarom: 'Daar zie je waarom het veld moet veranderen.' }]
  },
  hoogspanning: {
    snap: `<p>Hetzelfde vermogen kun je op veel manieren vervoeren. Neem 100 W:</p><div class="tabelvak"><table><thead><tr><th>Spanning</th><th>Stroom</th><th>Vermogen</th></tr></thead><tbody><tr><td>10 V</td><td>10 A</td><td>100 W</td></tr><tr><td>100 V</td><td>1 A</td><td>100 W</td></tr><tr><td>1000 V</td><td>0,1 A</td><td>100 W</td></tr></tbody></table></div>
<p>Een kabel wordt warm door de <b>stroom</b>. Bij de onderste regel is de stroom het kleinst. Daar gaat dus de minste energie verloren.</p>
<div data-uh-anim="mg-kabel"></div>`,
    voorkennis: [{ naar: '../energielab/index.html?tab=uitleg&stap=3', tekst: 'Energie en vermogen', waarom: 'Daar leer je wat vermogen is.' }]
  },
  vervolg: [
    { naar: '../../techniek/elektromotorlab/index.html', tekst: 'Elektromotoren', waarom: 'Daar zie je hoe magneten en stroom een motor laten draaien.' },
    { naar: '../elektriciteitsnetlab/index.html', tekst: 'Stroomnet en transformator', waarom: 'Daar volg je de stroom van de centrale, via transformatoren, naar huis.' },
    { naar: '../magnetische-velden/index.html', tekst: 'Magnetische velden', waarom: 'Voor havo en vwo: daar reken je met de lorentzkracht en met inductie.' }
  ]
};
