/* Hulpteksten bij Uitleg van Drijven en zinken (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). Kort: alleen bij een echt struikelpunt. */
import './hulpbeelden.js';
const DICHTHEID = { naar: '../dichtheid/index.html', tekst: 'Dichtheid', waarom: 'Daar begin je met kubusjes van 1 cm³, zonder formule.' };
export const HULP = {
  'dichtheid': {
    snap: `<p>Neem in gedachten van elke stof <b>één kubusje van 1 cm³</b>. Zet ze op een weegschaal. Het ijzeren kubusje weegt bijna 8 gram. Het kubusje water weegt 1 gram.</p>
<p>Dat getal is de dichtheid. Het blijft gelijk, hoe groot je stuk ijzer ook is.</p>
<div data-uh-anim="dv-wegen"></div>`,
    voorkennis: [DICHTHEID]
  },
  'drijven-zweven-zinken': {
    snap: `<p>Het blok ligt stil, maar er werken toch <b>twee krachten</b>. Denk aan touwtrekken. Trekken beide kanten even hard, dan beweegt het touw niet.</p>
<ul><li>Omhoog en omlaag even groot: het blok blijft op zijn plek.</li><li>Omlaag is groter: het blok gaat naar beneden.</li></ul>
<div data-uh-anim="dv-touw"></div>`
  },
  'hoe-diep': {
    snap: `<p>Je kunt het bijna aflezen aan het getal. Water is 1,00. Een verzonnen stof met 0,50 ligt voor de <b>helft</b> onder water. Bij 0,75 is dat driekwart.</p>
<p>IJs heeft 0,92. Er steekt dus maar een klein stukje boven water uit. Van een ijsberg zie je alleen het topje.</p>
<div data-uh-anim="dv-helft"></div>`
  },
  'zout-water': {
    meer: `<p>In de <b>Dode Zee</b> zit bijna tien keer zoveel zout als in gewoon zeewater. De dichtheid is ongeveer 1,24 g/cm³. Je lichaam is veel lichter dan dat water.</p>
<p>Je kunt er rechtop drijven en een krant lezen. Naar de bodem duiken lukt je juist niet.</p>
<div data-uh-anim="dv-dodezee"></div>`
  },
  'duikboot': {
    snap: `<p>De duikboot wordt niet groter of kleiner. Hij wordt wel <b>zwaarder</b>, want er komt water in de tank. Eerst zat daar lucht.</p>
<p>Meer massa in dezelfde ruimte: de gemiddelde dichtheid stijgt. <i>Gemiddeld</i> betekent: staal, lucht en water samen gerekend.</p>
<div data-uh-anim="dv-tank"></div>`
  },
  'druk-diepte': {
    snap: `<p>Leg tien boeken op je hand. Je voelt ze alle tien. Leg je er één op, dan voel je bijna niets. Water werkt ook zo: het water boven je <b>drukt op je</b>.</p>
<p>Hoe dieper je zit, hoe meer water er boven je is.</p>
<div data-uh-anim="dv-boeken"></div>`,
    voorkennis: [{ naar: '../druk.html', tekst: 'Druk', waarom: 'Daar leer je wat druk is.' }]
  },
  'druk-berekenen': {
    snap: `<p>Reken met drie getallen: de dichtheid in kg/m³, g, en de diepte in meter. Op 4 m diepte, met afgeronde getallen:</p>
<p class="uh-som">1000 · 10 · 4 = 40 000 Pa</p>
<p>Let op de dichtheid. Reken je met 1,00 in plaats van 1000, dan is je antwoord duizend keer te klein.</p>
<div data-uh-anim="dv-diepte"></div>`
  },
  'kracht-druk': {
    snap: `<p>Druk zegt hoeveel kracht er op <b>één vierkante meter</b> werkt. Is het oppervlak groter of kleiner, dan vermenigvuldig je.</p>
<p>Voorbeeld: de druk is 20 000 Pa. Dat is 20 000 N op elke m². Een luik is 0,5 m². De kracht is dan 20 000 · 0,5 = 10 000 N.</p>
<div data-uh-anim="dv-luik"></div>`
  },
  'opwaartse-kracht': {
    snap: `<p>De formule rekent uit hoeveel het <b>weggeduwde water</b> weegt. Houd 500 cm³ metaal onder water. Het duwt 500 cm³ water opzij. Dat water heeft een massa van 0,5 kg en een gewicht van ongeveer 5 N.</p>
<p>Precies zo hard duwt het water omhoog. Van welk metaal het blok is, maakt niet uit.</p>
<div data-uh-anim="dv-wegduw"></div>`
  },
  'drijven-krachten': { geen: 'de stappen hiervoor leggen beide krachten al uit; het beeld toont ze' },
  vervolg: [
    { naar: '../../techniek/scheepvaarttechnieklab/index.html', tekst: 'Schepen: drijven en varen', waarom: 'Daar zie je waarom een zwaar schip toch drijft.' }
  ]
};
