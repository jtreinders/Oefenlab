/* Hulpteksten bij Uitleg van Licht en schaduw (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). */
import './hulpbeelden.js';
import { zet, maak, VAK, BLAUW, letter, f, INKT } from '../hulpbeeld.js';
const bal = (x, y) => ['bol', x, y, { r: 9, k: VAK }], muur = ['blok', 180, 172, { b: 300, h: 12, k: '#e5e8ee' }], n = ['lijn', 180, 166, { dx: 0, dy: -140, streep: 1 }], pijl1 = ['lijn', 60, 60, { dx: 120, dy: 97, k: '#8b95a5' }], pijl2 = ['lijn', 180, 157, { dx: 120, dy: -97, k: '#8b95a5' }];
zet('licht-stuiterbal', maak({ naam: 'Een bal tegen de band', hoog: 210, duur: 9000, scenes: [
  { tekst: 'Je speelt een bal schuin tegen de band van een biljart.', items: { muur, n, b: bal(60, 60) } },
  { tekst: 'De bal raakt de band.', items: { muur, n, b: bal(180, 157), a: pijl1 } },
  { tekst: 'Hij gaat onder dezelfde hoek weer weg, aan de andere kant.', items: { muur, n, b: bal(300, 60), a: pijl1, c: pijl2, t: ['tekst', 154, 104, { t: 'i' }], u: ['tekst', 206, 104, { t: 't' }] } }
] }));
export const HULP = {
  vervolg: [
    { naar: '../breking/index.html', tekst: 'Breking', waarom: 'Daar zie je wat licht doet als het water of glas in gaat.' },
    { naar: '../heelallab/index.html', tekst: 'Zon, maan en sterren', waarom: 'Daar zie je de schaduw van de maan en de aarde bij een verduistering.' }
  ],
  'zien': { snap: `<p>Zit je in een kamer zonder ramen en gaat het licht uit, dan zie je niets. Je ogen doen het nog wel. Er komt alleen <b>geen licht</b> meer binnen. Je oog zendt dus niets uit. Het vangt licht op, net als een camera.</p>
<div data-uh-anim="ls-kamer"></div>` },
  'rechtdoor': { snap: `<p>Een schaduw is geen ding. Het is een plek waar <b>minder licht</b> komt. Vergelijk het met regen onder een paraplu. De regen valt recht naar beneden. Onder de paraplu blijft het droog.</p>
<div data-uh-anim="ls-paraplu"></div>` },
  'groter': { snap: `<p>Houd je hand vlak voor een lampje. De hele muur wordt donker. Houd je hand vlak bij de muur. De schaduw is zo groot als je hand. Je hand is niet veranderd, alleen de plek.</p>
<div data-uh-anim="ls-hand"></div>` },
  'berekenen': { voorkennis: [{ naar: '../../rekenen/verhoudingen.html', tekst: 'Verhoudingen', waarom: 'Daar oefen je met de verhoudingstabel.' }], snap: `<p>De stralen lopen steeds verder uit elkaar, als de zijkanten van een driehoek. Twee keer zo ver van de punt is de driehoek <b>twee keer zo hoog</b>. Drie keer zo ver: drie keer zo hoog.</p>
<div data-uh-anim="ls-driehoek"></div>` },
  'halfschaduw': { snap: `<p>Stel je voor dat je een mier bent op het scherm. Kijk naar de lampen.</p><ul><li>Je ziet allebei de lampen: je zit in het volle licht.</li><li>Je ziet er één: je zit in de halfschaduw.</li><li>Je ziet er geen: je zit in de kernschaduw.</li></ul>
<div data-uh-anim="ls-mier"></div>` },
  'grote-lamp': { meer: `<p>Bij een <b>zonsverduistering</b> valt de schaduw van de maan op de aarde. Sta je in de kernschaduw, dan is de hele zon weg. Sta je in de halfschaduw, dan zie je nog een stuk van de zon. Kijk nooit zonder speciale bril naar de zon.</p>
<div data-uh-anim="ls-eclips"></div>` },
  'spiegelwet': { voorkennis: [{ naar: '../../wiskunde/geodriehoek.html', tekst: 'Geodriehoek', waarom: 'Daar oefen je hoeken meten.' }], snap: `<p>Een bal tegen de band van een biljart doet bijna hetzelfde. Hij komt er schuin tegenaan en gaat even schuin weer weg. Komt hij bijna recht aan, dan gaat hij ook bijna recht terug.</p><div data-uh-anim="licht-stuiterbal"></div>` },
  'spiegelbeeld': { snap: `<p>Je hersenen weten niet dat het licht een bocht maakte. Ze denken dat het <b>rechtdoor</b> kwam. Daarom zie je de vlag op een plek achter de spiegel, waar niets staat.</p>
<div data-uh-anim="ls-vlag"></div>` },
  'gezichtsveld': { snap: `<p>Kijk door een raam. Sta je er dichtbij, dan zie je veel van de straat. Sta je er ver vanaf, dan zie je maar een klein stuk. Een spiegel werkt als een raam naar de kamer <b>achter</b> de spiegel.</p>
<div data-uh-anim="ls-raam"></div>` }
};
