/* Hulpteksten bij Uitleg van Schakelingen berekenen (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). */
import './hulpbeelden.js';
import { zet, maak, VAK, BLAUW, letter, f, INKT } from '../hulpbeeld.js';
const auto = (x, y, k = VAK) => ['auto', x, y, { k }];
const soorten = {
  weg: r => `<rect width="${f(r.b)}" height="${f(r.h)}" fill="#e5e8ee" stroke="${INKT}" stroke-width="1.2"/>`,
  auto: r => `<rect x="-15" y="-7" width="30" height="14" rx="4" fill="${r.k}" stroke="${INKT}" stroke-width="1.5"/><path d="M3 -5v10" stroke="${INKT}" stroke-width="1.5"/>`
};
const weg = { a: ['weg', 10, 95, { b: 100, h: 24 }], b: ['weg', 110, 60, { b: 160, h: 24 }], c: ['weg', 110, 130, { b: 160, h: 24 }], d: ['weg', 110, 60, { b: 14, h: 94 }], e: ['weg', 256, 60, { b: 14, h: 94 }], f: ['weg', 270, 95, { b: 80, h: 24 }] };
zet('schakeling-wegen', maak({ naam: 'Auto’s op een weg die splitst', hoog: 200, duur: 12000, soorten, scenes: [
  { tekst: 'Vijf auto’s rijden op één weg.', items: { ...weg, 1: auto(95, 107), 2: auto(75, 107, BLAUW), 3: auto(58, 107), 4: auto(42, 107, BLAUW), 5: auto(26, 107) } },
  { tekst: 'De weg splitst. Drie auto’s nemen de bovenste weg, twee de onderste.', items: { ...weg, 1: auto(235, 72), 2: auto(215, 142, BLAUW), 3: auto(195, 72), 4: auto(165, 142, BLAUW), 5: auto(150, 72) } },
  { tekst: 'Daarna komen ze weer samen. Het zijn er nog steeds vijf.', items: { ...weg, 1: auto(334, 107), 2: auto(317, 107, BLAUW), 3: auto(300, 107), 4: auto(283, 107, BLAUW), 5: auto(262, 107), t: ['tekst', 180, 190, { t: '3 + 2 = 5' }] } }
] }));
export const HULP = {
  vervolg: [
    { naar: '../elektriciteit-in-huis/index.html', tekst: 'Elektriciteit in huis', waarom: 'Daar zie je wat een parallelschakeling in een huis betekent.' },
    { naar: '../sensoren-en-automaten/index.html', tekst: 'Sensoren en automaten', waarom: 'Daar gebruik je een spanningsdeler om een automaat te maken.' },
    { naar: '../schakelingenlab/elektronica.html', tekst: 'Elektronica en netwerken', waarom: 'Daar ga je verder met diodes, transistors en condensatoren.' }
  ],
  'ohm': { voorkennis: [{ naar: '../schakelingenlab/schakelingenlab.html', tekst: 'Schakelingen bouwen', waarom: 'Daar bouw je zelf een schakeling en zie je de stroom lopen.' }],
    snap: `<p>Denk aan een rietje. Hoe harder je zuigt, hoe meer er per seconde doorheen gaat. Dat is als de <b>spanning</b>. Knijp je het rietje dicht, dan gaat er minder door. Dat is als de <b>weerstand</b>.</p>
<p>Meer spanning geeft dus meer stroom. Meer weerstand geeft minder stroom.</p>
<div data-uh-anim="sr-rietje"></div>`
  },
  'serie-stroom': { geen: 'Het beeld ernaast laat het al zien: één bolletje volgen.' },
  'serie-rekenen': {
    snap: `<p>Werk altijd in deze volgorde:</p><ol><li>Tel de weerstanden op.</li><li>Deel de spanning van de batterij door dat getal. Nu weet je de stroom.</li><li>Vermenigvuldig die stroom met één weerstand. Nu weet je de spanning over die ene.</li></ol>
<p>De grootste weerstand krijgt de meeste spanning.</p>
<div data-uh-anim="sr-volgorde"></div>`
  },
  'parallel-spanning': {
    snap: `<p>Volg met je vinger de draad van de + naar het begin van R_1. Je komt geen andere weerstand tegen. Doe hetzelfde bij R_2. Ze zitten <b>allebei direct</b> aan de batterij.</p>
<p>Thuis is dat ook zo. Elk stopcontact geeft 230 V, ook als er al een lamp brandt.</p>
<div data-uh-anim="sr-vinger"></div>`.replace(/R_(\d)/g, 'R<sub>$1</sub>')
  },
  'parallel-stroom': {
    snap: `<p>Denk aan auto’s op een weg die splitst. Er verdwijnt geen auto. Na de splitsing komen ze allemaal weer samen. Met lading gaat het net zo. Wat het knooppunt in gaat, komt er ook weer uit. Tel daarom de stromen van de takken bij elkaar op.</p><div data-uh-anim="schakeling-wegen"></div>`
  },
  'parallel-formule': { voorkennis: [{ naar: '../../rekenen/rekenen-met-breuken.html', tekst: 'Rekenen met breuken', waarom: 'Daar oefen je breuken optellen.' }],
    snap: `<p>1/R zegt hoe <b>makkelijk</b> de stroom door een tak gaat. Twee takken samen gaan makkelijker dan één. Dus die getallen mag je optellen.</p>
<p>Daarna wil je weer weten hoe <b>moeilijk</b> het gaat. Daarom doe je nog 1 gedeeld door je uitkomst.</p>
<div data-uh-anim="sr-makkelijk"></div>`
  },
  'gemengd': {
    snap: `<p>Doe alsof je het blokje met R<sub>2</sub> en R<sub>3</sub> in een doosje stopt. Op het doosje schrijf je <b>12 Ω</b>. Nu heb je een gewone serieschakeling: 8 Ω en 12 Ω. Die kun je al.</p>
<p>Weet je de spanning over het doosje? Dan maak je het weer open. Binnen is het een gewone parallelschakeling.</p>
<div data-uh-anim="sr-doosje"></div>`,
    meer: `<p>Er is een handige controle. Bij het blokje moet de stroom erin gelijk zijn aan de stromen door de takken samen. Hier: 7,2 / 20 = 0,36 A en 7,2 / 30 = 0,24 A. Samen 0,60 A. Dat klopt met de stroom van de batterij.</p>
<div data-uh-anim="sr-splits"></div>`
  },
  'draad': {
    snap: `<p>Een draad is als een gang vol mensen waar je doorheen moet. Een lange gang kost meer moeite. Een brede gang kost minder moeite.</p>
<p>Daarom staat de lengte <b>boven</b> de deelstreep en de doorsnede <b>eronder</b>.</p>
<div data-uh-anim="sr-gang"></div>`
  },
  'lading': { voorkennis: [{ naar: '../energielab/index.html', tekst: 'Energie en vermogen', waarom: 'Daar leer je wat vermogen en energie zijn.' }],
    snap: `<p>Een batterij is als een spaarpot. De capaciteit is wat erin zit. De stroomsterkte is wat je per uur uitgeeft. Met € 20 in de pot en € 4 per uur kom je 20 : 4 = 5 uur vooruit.</p>
<div data-uh-anim="sr-spaarpot"></div>`
  },
  'condensator': {
    meer: `<p>Waarom staat er een ½ in E = ½ · C · U²? Aan het begin is de condensator leeg en kost het bijna geen energie om er lading op te zetten. Aan het eind staat de volle spanning erop. <b>Gemiddeld</b> is dat de helft: E = Q · ½U. Vul je Q = C · U in, dan krijg je de formule.</p>
<div data-uh-anim="sr-half"></div>`
  }
};
