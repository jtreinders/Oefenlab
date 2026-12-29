/* Hulpteksten bij Uitleg van Rekenen met formules (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in walkStappen() in
   index.html en zijn voor elk voorbeeld gelijk. De hulp gebruikt één eigen verhaal: een zwemmer. Animaties: ../hulpbouw.js. */
import { film, beeld, rij, f, letter, INKT, VAK, BLAUW, GRIJS, GEEL, GROEN, WIT } from '../hulpbouw.js';
const T = (x, y, t, r = {}) => ['tekst', x, y, { t, ...r }], K = (x, y, t, b, k = WIT, r = {}) => ['blok', x, y, { b, h: 30, t, k, ...r }];
/** Het eigen voorbeeld: 60 m in 40 s. De test rekent het na. */
export const ZWEM = { s: 60, t: 40, v: 1.5 };
const verhaal = { a: T(20, 40, 'Mila zwemt 60 m in 40 s.', { a: 'start', m: 17 }), b: T(20, 70, 'Het water is 26 °C.', { a: 'start', m: 17 }), c: T(20, 100, 'Bereken haar gemiddelde snelheid.', { a: 'start', m: 17 }) };
const streep = (id, x, y, dx, k) => ({ [id]: ['lijn', x, y, { dx, dy: 0, d: 4, k }] });
film('rf-lees', 'Een opgave waarin je eerst de getallen onderstreept en daarna de vraag.', 150, verhaal,
  ['Lees eerst het hele verhaal. Schrijf nog niets op.', {}],
  ['Zet een streep onder elk getal met zijn eenheid.', { ...streep('l1', 120, 47, 40, '#c2410c'), ...streep('l2', 187, 47, 40, '#c2410c'), ...streep('l3', 122, 77, 46, '#c2410c') }],
  ['Kijk dan naar de laatste zin. Daar staat wat je moet uitrekenen.', { ...streep('l1', 120, 47, 40, '#c2410c'), ...streep('l2', 187, 47, 40, '#c2410c'), ...streep('l3', 122, 77, 46, '#c2410c'), ...streep('l4', 20, 108, 282, '#195baf') }],
  ['De temperatuur helpt niet bij een snelheid. Die mag je vergeten.', { ...streep('l1', 120, 47, 40, '#c2410c'), ...streep('l2', 187, 47, 40, '#c2410c'), ...streep('l4', 20, 108, 282, '#195baf'), kr: ['oordeel', 200, 64, { ja: 0 }] }]);
film('rf-kaartje', 'Elk getal met een eenheid schuift naar de grootheid waar het bij hoort.', 190, { h1: T(80, 26, 'getal'), h2: T(280, 26, 'grootheid'), g1: K(280, 60, 'afstand s', 110, GRIJS), g2: K(280, 100, 'tijd t', 110, GRIJS), g3: K(280, 140, 'snelheid v', 110, GRIJS) },
  ['Twee getallen uit de opgave. Van welke grootheid zijn ze?', { a: K(80, 80, '60 m', 70, VAK), b: K(80, 130, '40 s', 70, BLAUW) }],
  ['Meter hoort bij afstand. Dus: s = 60 m.', { a: K(180, 60, '60 m', 70, VAK), b: K(80, 130, '40 s', 70, BLAUW) }],
  ['Seconde hoort bij tijd. Dus: t = 40 s. Let op: de s van seconde is niet de s van afstand.', { a: K(180, 60, '60 m', 70, VAK), b: K(180, 100, '40 s', 70, BLAUW) }]);
film('rf-omdraaien', 'De som zes is twee keer drie wordt omgeschreven. Dezelfde stap werkt met letters.', 190, {},
  ['Begin met een som die je kent: 6 = 2 × 3.', { a: K(80, 60, '6', 44, VAK, { m: 18 }), is: T(125, 66, '=', { m: 20 }), b: K(170, 60, '2', 44, BLAUW, { m: 18 }), op: T(210, 66, '×', { m: 20 }), c: K(250, 60, '3', 44, GEEL, { m: 18 }) }],
  ['Wil je de 3 alleen hebben, dan deel je door 2: 3 = 6 : 2.', { c: K(80, 60, '3', 44, GEEL, { m: 18 }), is: T(125, 66, '=', { m: 20 }), a: K(170, 60, '6', 44, VAK, { m: 18 }), op: T(210, 66, ':', { m: 20 }), b: K(250, 60, '2', 44, BLAUW, { m: 18 }) }],
  ['Met letters gaat het precies zo. Uit s = v × t maak je t = s : v.', { c: K(80, 60, '3', 44, GEEL, { m: 18 }), is: T(125, 66, '=', { m: 20 }), a: K(170, 60, '6', 44, VAK, { m: 18 }), op: T(210, 66, ':', { m: 20 }), b: K(250, 60, '2', 44, BLAUW, { m: 18 }), c2: K(80, 130, 't', 44, GEEL, { m: 18 }), is2: T(125, 136, '=', { m: 20 }), a2: K(170, 130, 's', 44, VAK, { m: 18 }), op2: T(210, 136, ':', { m: 20 }), b2: K(250, 130, 'v', 44, BLAUW, { m: 18 }) }]);
film('rf-eenheid', 'Eerst worden kilometer en minuten omgerekend, daarna wordt gedeeld.', 190, {},
  ['Een schip vaart 1,8 km in 10 min. De snelheid moet in m/s.', { a: K(80, 60, '1,8 km', 90, VAK), b: K(80, 120, '10 min', 90, BLAUW) }],
  ['Reken eerst om: 1,8 × 1000 = 1800 m en 10 × 60 = 600 s.', { a: K(80, 60, '1,8 km', 90, VAK), b: K(80, 120, '10 min', 90, BLAUW), p: ['pijl', 132, 60, { dx: 60, dy: 0 }], q: ['pijl', 132, 120, { dx: 60, dy: 0 }], c: K(245, 60, '1800 m', 90, VAK), d: K(245, 120, '600 s', 90, BLAUW) }],
  ['Nu pas deel je: 1800 : 600 = 3 m/s. Zonder omrekenen kreeg je 0,18. Dat zijn km per minuut.', { c: K(90, 80, '1800 m', 90, VAK), dl: T(156, 86, ':', { m: 20 }), d: K(215, 80, '600 s', 90, BLAUW), is: T(271, 86, '=', { m: 20 }), e: K(316, 80, '3 m/s', 66, GEEL), v: ['oordeel', 315, 130, { ja: 1 }] }]);
const fiets = r => `<circle cx="-16" r="10" fill="#fff" stroke="${INKT}" stroke-width="2"/><circle cx="16" r="10" fill="#fff" stroke="${INKT}" stroke-width="2"/><path d="M-16 0L-5 -16H11L16 0M-5 -16L1 0L11 -16" fill="none" stroke="#c2410c" stroke-width="2.6"/><path d="M-6 -20L3 -38L12 -20" fill="none" stroke="${INKT}" stroke-width="4" stroke-linejoin="round"/><circle cx="5" cy="-45" r="6" fill="#f3d3b3" stroke="${INKT}" stroke-width="1.5"/>`;
film('rf-klopt', 'Een wandelaar, een fietser en een auto rijden een stuk in dezelfde tijd. Zo leer je snelheden schatten.', 220, { g1: ['lijn', 10, 66, { dx: 340, dy: 0, d: 2 }], g2: ['lijn', 10, 136, { dx: 340, dy: 0, d: 2 }], g3: ['lijn', 10, 206, { dx: 340, dy: 0, d: 2 }] },
  ['Onthoud drie snelheden. Zo voel je of een antwoord kan kloppen.', { w: ['persoon', 30, 65, { g: .8 }], f: ['fiets', 34, 125, {}], a: ['auto', 46, 205, {}] }],
  ['Een wandelaar haalt ongeveer 1,5 m/s, een fietser 5 m/s en een auto op de snelweg 28 m/s.', { w: ['persoon', 45, 65, { g: .8, loop: 1 }], f: ['fiets', 84, 125, {}], a: ['auto', 310, 205, { rij: 4 }], t1: T(120, 45, '1,5 m/s', { a: 'start' }), t2: T(130, 115, '5 m/s', { a: 'start' }), t3: T(190, 185, '28 m/s', { a: 'start' }) }],
  ['Mila zwemt 1,5 m/s: zo snel als een wandelaar. Dat kan. Komt er 150 m/s uit, dan zit er een fout in je som.', { w: ['persoon', 45, 65, { g: .8, loop: 1 }], f: ['fiets', 84, 125, {}], a: ['auto', 310, 205, { rij: 4 }], t1: T(120, 45, '1,5 m/s', { a: 'start' }), t2: T(130, 115, '5 m/s', { a: 'start' }), t3: T(190, 185, '28 m/s', { a: 'start' }), v: ['oordeel', 200, 40, { ja: 1 }] }], { soorten: { fiets } });

export const HULP = {
  'rf-lees': { snap: `<p>Begin niet meteen te rekenen. Zoek eerst twee dingen: <b>welke getallen</b> krijg je, en <b>wat</b> wil de vraag weten? Soms staat er ook een getal in dat je niet nodig hebt.</p>${beeld('rf-lees')}` },
  'rf-gegeven': { snap: `<p>Weet je niet welk symbool bij een getal hoort? Kijk dan naar de <b>eenheid</b>. Die is een soort naamkaartje. Bij elke eenheid hoort een grootheid.</p>${beeld('rf-kaartje')}` },
  'rf-gevraagd': { geen: 'één duidelijke handeling, en het blad ernaast doet hem voor' },
  'rf-formule': { voorkennis: [{ naar: '../../rekenen/vergelijkingen.html', tekst: 'Vergelijkingen en modellen', waarom: 'Daar oefen je hoe je een vergelijking oplost.' }], snap: `<p>Staat de gevraagde letter niet alleen? Dan schrijf je de formule om. Twijfel je of je moet delen of vermenigvuldigen? Probeer het eerst met <b>makkelijke getallen</b>.</p>${beeld('rf-omdraaien')}` },
  'rf-berekening': { voorkennis: [{ naar: '../../rekenen/maten-omrekenen.html', tekst: 'Maten omrekenen', waarom: 'Daar oefen je het omrekenen van eenheden.' }], snap: `<p>De meeste fouten komen door eenheden die niet bij elkaar passen. Reken daarom <b>eerst</b> alles om. Vul daarna pas de formule in. Zo hoef je achteraf niets meer te herstellen.</p>${beeld('rf-eenheid')}` },
  'rf-antwoord': { snap: `<p>Je rekenmachine zegt nooit dat iets gek is. Dat moet jij doen. Vergelijk je antwoord met iets wat je kent, zoals wandelen, fietsen of autorijden.</p>${beeld('rf-klopt')}` },
  vervolg: [{ naar: '../oefenen-in-binas/index.html', tekst: 'Oefenen in Binas', waarom: 'Leer formules en eenheden sneller vinden.' }]
};
