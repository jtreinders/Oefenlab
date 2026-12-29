// Hulpteksten bij Uitleg (issue #2276, ronde 11). Sleutel: een ID uit `stapIds` naast `steps` in de modules van dit lab.
// Spaarzaam: alleen een knop bij een echt struikelpunt of bij iets verrassends. Eigen getallen, geen antwoorden van oefenvragen.
import './uitleganimaties.js';
import './hulpanimaties.js';

export const HULP = {
  'draai-opspannen': { geen: 'De stap benoemt de onderdelen.' },
  'draai-snijden': { geen: 'Het beeld laat de beweging zien.' },
  'draai-maat': {
    snap: `<p>Waarom gaat er twee keer zoveel van de diameter af? De beitel zit maar aan één kant, maar het werkstuk <strong>draait</strong>. Er gaat dus rondom iets af, net als bij schillen.</p>
      <div data-uh-anim="versp-schillen"></div>`
  },
  'draai-energie': {
    meer: `<p>Aan de kleur van een stalen spaan kun je zien hoe heet hij was. Een glimmende spaan bleef minder heet. Een <strong>blauwe</strong> spaan was ongeveer 300 °C. Door de hitte kwam er een dun laagje oxide op, en dat laagje geeft de kleur.</p>
      <div data-uh-anim="versp-spaankleur"></div>
      <p>Een blauwe spaan is niet per se slecht nieuws. De warmte vliegt dan met de spaan weg en blijft niet in de beitel of het werkstuk. Pak een spaan nooit met je hand: hij is heet en vlijmscherp.</p>`
  },
  'draai-rekenen': { voorkennis: [{ naar: '../../rekenen/cirkel.html', tekst: 'Cirkel', waarom: 'Daar oefen je de omtrek van een cirkel.' }],
    snap: `<p>De snijsnelheid is het aantal <strong>meters metaal</strong> dat in een minuut langs de beitel komt. Eén rondje is één omtrek.</p>
      <div data-uh-anim="versp-rollen"></div>
      <p>Bij 500 omw/min zijn dat 500 van zulke rondjes per minuut.</p>
      <p class="uh-som">126 mm × 500 ≈ 63 000 mm = 63 m per minuut</p>
      <p>Daarom deel je door 1000: van mm naar m.</p>`
  },
  'frees-assen': { geen: 'De stap benoemt de drie assen. Het beeld toont ze.' },
  'frees-tandingreep': { geen: 'Het beeld toont de spaan. Hoe de dikte verandert, is een oefenvraag.' },
  'frees-bewerking': { geen: 'De stap benoemt twee bewerkingen.' },
  'frees-warmte': { geen: 'De stap noemt gevolgen van het materiaal.' },
  'frees-rekenen': { geen: 'De som staat al uitgewerkt. Hoe je van één tand naar de tafel rekent, staat bij Van tand naar voeding.' },
  boren: { geen: 'De stap benoemt twee delen van de boor.' },
  verzinken: { geen: 'De doorsnede laat het resultaat zien.' },
  ruimen: { geen: 'De stap geeft één regel.' },
  tappen: { geen: 'Waarom het kerngat kleiner is, is een oefenvraag.' },
  'slijp-korrels': {
    meer: `<p>De vonken bij het slijpen van staal zijn geen stukjes van de schijf. Het zijn de <strong>spaantjes</strong> zelf. Ze zijn zo klein en zo heet dat het ijzer in de lucht verbrandt.</p>
      <div data-uh-anim="versp-vonken"></div>
      <p>Daardoor vertellen de vonken iets over het metaal. Een vakman kan aan de vorm en de kleur zien wat voor soort staal het is. Bij aluminium zie je geen vonken.</p>`
  },
  'slijp-vlak-rond': { geen: 'Het beeld laat het verschil zien.' },
  'slijp-warmte': { geen: 'De stap noemt drie verbanden. Daar gaan ook oefenvragen over.' },
  'cnc-coordinaten': { voorkennis: [{ naar: '../../rekenen/grafieken.html', tekst: 'Assenstelsel en grafieken', waarom: 'Daar oefen je met punten in een assenstelsel.' }],
    snap: `<p>Dezelfde regel kan twee dingen betekenen. Is X25 een <strong>plek</strong> of een <strong>afstand</strong>?</p>
      <div data-uh-anim="versp-straat"></div>
      <p>G90 of G91 blijft gelden tot je de andere code geeft. Kijk dus altijd eerst welke het laatst in het programma stond.</p>`
  },
  'cnc-bogen': {
    snap: `<p>I en J zijn geen plek, maar <strong>stappen</strong>. Je begint waar de frees staat en telt naar het midden van de cirkel: I opzij, J omhoog.</p>
      <div data-uh-anim="versp-passer"></div>
      <ol><li>De frees staat op X20 Y20. De regel bevat I10 J0.</li>
      <li>Midden: 20 + 10 = X30 en 20 + 0 = Y20.</li>
      <li>De straal is de afstand van de frees tot dat midden: 10 mm.</li></ol>
      <p>X en Y in dezelfde regel zeggen waar de boog <em>eindigt</em>.</p>`
  },
  'cnc-virtueel': { geen: 'De stap zegt wat het model wel en niet laat zien.' },
  'cnc-botsing': { geen: 'De stap zegt wanneer het model stopt. Daar gaat ook een oefenvraag over.' },
  snijkant: { geen: 'De stap benoemt twee vlakken. Het beeld toont ze.' },
  snijhoeken: { geen: 'De stap geeft de rekenregel. Daar gaan ook oefenvragen over.' },
  spanen: { geen: 'Het beeld laat de twee soorten spanen zien.' },
  slijtage: { geen: 'De stap geeft één regel. Waar de warmte heen gaat, staat bij Materiaal en energie.' },
  'reken-toerental': { geen: 'Waar de formule vandaan komt, staat bij Rekenvoorbeeld van de draaibank.' },
  'reken-voeding': {
    snap: `<p>Elke tand neemt een <strong>hapje</strong>. Reken van één tand naar één rondje, en dan naar één minuut. Neem 3 tanden, 0,12 mm per tand en 900 omw/min.</p>
      <div data-uh-anim="versp-hapjes"></div>
      <ol><li>Eén rondje: 3 hapjes van 0,12 mm = 0,36 mm.</li><li>Eén minuut: 900 rondjes van 0,36 mm = 324 mm.</li></ol>
      <p>De tafel schuift dus 324 mm per minuut op. Bij draaien is er maar één beitel. Dan sla je de eerste stap over.</p>`
  },
  'reken-tijd': { geen: 'De stap geeft één deling. Daar gaan ook oefenvragen over.' },
  vervolg: [
    { naar: '../fabricagelab/index.html', tekst: 'Gieten, vormen en 3D-printen', waarom: 'Hier maak je een vorm zonder spanen, of juist laag voor laag.' },
    { naar: '../productielab/index.html', tekst: 'Productielijn en kwaliteit', waarom: 'Hier zie je hoe machines samen een lijn vormen.' }
  ]
};
