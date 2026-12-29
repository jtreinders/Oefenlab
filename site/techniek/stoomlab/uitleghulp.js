// Hulpteksten bij Uitleg (issue #2276, ronde 10). Sleutel: de id van de stap in WALK in index.html.
// Spaarzaam: alleen een knop bij een echt struikelpunt of bij iets verrassends. Eigen getallen, geen antwoorden van oefenvragen.
// De getallen worden nagerekend in bronnen/tests/uitleghulp-techniek-ronde-10.test.mjs.
import './uitleganimaties.js';
import './hulpanimaties.js';

export const HULP = {
  'warmte-arbeid': { geen: 'Het beeld toont de energiestroom met de drie pijlen. Rekenen komt later terug.' },
  'water-stoom': {
    meer: `<p>Waar komt al die ruimte vandaan? Niet van extra moleculen, en de moleculen worden ook niet groter. Alleen de lege ruimte ertussen groeit.</p>
      <div data-uh-anim="stoom-ruimte"></div>
      <p>In een dichte ketel is die ruimte er niet. Dan loopt de druk op.</p>`
  },
  'druk-kookpunt': { voorkennis: [{ naar: '../../natuurkunde/waterlab/index.html', tekst: 'Water', waarom: 'Daar zie je hoe water verdampt en condenseert.' }],
    snap: `<p>Water kookt als er bellen van damp in het water kunnen groeien. De druk op het water werkt dat tegen.</p>
      <div data-uh-anim="stoom-dampbel"></div>
      <p>Andersom werkt het ook. Hoog in de bergen is de luchtdruk lager. Daar kookt water al onder de 100 °C.</p>`
  },
  stoommachine: { geen: 'De stap volgt de stoom langs de onderdelen. De namen staan in het beeld.' },
  dubbelwerkend: { geen: 'Het beeld laat zien aan welke kant de stoom duwt. Hier gaan oefenvragen over.' },
  'vier-fasen': { geen: 'De stap somt de vier fasen al op, en het diagram loopt mee.' },
  excentriek: {
    snap: `<p>Een excentriek ziet eruit als een gewone schijf. Het geheim is de plek van het gat. Probeer het met een munt en een spijker.</p>
      <div data-uh-anim="stoom-munt"></div>
      <p>Hoe verder de spijker van het midden zit, hoe verder de schuif heen en weer gaat.</p>`
  },
  vulling: { geen: 'Het diagram laat de dalende druk zien. Over de keuze van de vulling gaat een oefenvraag.' },
  'dode-punt': {
    snap: `<p>Je kent een dode punt van de fiets. Staat je trapper precies bovenaan, dan kun je er op staan zonder dat hij draait.</p>
      <div data-uh-anim="stoom-trapper"></div>
      <p>De stoommachine heeft per omwenteling twee van die punten: links en rechts.</p>`
  },
  condensor: {
    snap: `<p>Waarom levert de machine meer als je de <strong>gebruikte</strong> stoom afkoelt? Op een zuiger duwt altijd iets van twee kanten. Alleen het verschil telt.</p>
      <div data-uh-anim="stoom-tegendruk"></div>
      <p>In het pV-diagram zie je dat terug: de onderkant van de lus zakt.</p>`
  },
  'arbeid-pv': {
    snap: `<p>Reken één keer met alle eenheden, en één keer met de snelle regel. Stoom van 7 bar maakt het volume 0,2 L groter.</p>
      <div data-uh-anim="stoom-rechthoek"></div>
      <p class="uh-som">700 000 Pa × 0,0002 m³ = 140 J<br>7 × 0,2 = 1,4 en 1,4 × 100 J = 140 J</p>
      <p>In het diagram is dat een rechthoek: 7 bar hoog en 0,2 L breed. Daalt de druk tijdens het duwen, dan is het geen rechthoek meer. De oppervlakte onder de lijn blijft wel de arbeid.</p>`
  },
  stirling: { geen: 'Noemt de onderdelen en de twee oorzaken van een hogere druk; de volgende stap laat het in beweging zien.' },
  'vier-stappen': {
    meer: `<p>Wat doet een regenerator? Je gebruikt er zelf een als je in de vrieskou door een sjaal ademt.</p>
      <div data-uh-anim="stoom-sjaal"></div>
      <p>In de motor is het geen stof maar bijvoorbeeld fijn gaas van metaal. Dat neemt snel warmte op en geeft die ook snel weer af.</p>`
  },
  carnot: { voorkennis: [{ naar: '../../natuurkunde/gaslab.html', tekst: 'Gassen en druk', waarom: 'Daar oefen je met temperaturen in kelvin.' }],
    snap: `<p>Waarom moet het in <strong>kelvin</strong>? De formule deelt twee temperaturen op elkaar. Dat kan alleen op een schaal die bij het echte nulpunt begint. 0 °C is dat niet: het kan nog veel kouder.</p>
      <div data-uh-anim="stoom-nulpunt"></div>
      <p>Neem een hete kant van 327 °C en een koude kant van 27 °C.</p>
      <p class="uh-som">Goed: 1 − 300 : 600 = 0,50 → 50%<br>Fout: 1 − 27 : 327 = 0,92 → 92%</p>
      <p>Met graden Celsius lijkt de motor bijna twee keer zo goed als hij ooit kan zijn.</p>`
  },
  centrale: { geen: 'De stap volgt de kringloop. De bolletjes en de detailbeelden laten elk onderdeel zien.' },
  koelwater: {
    meer: `<p>Uit een koeltoren komt een grote witte wolk. Dat is <strong>geen rook</strong>. De rookgassen van het vuur gaan door een andere, smalle schoorsteen.</p>
      <div data-uh-anim="stoom-koeltoren"></div>
      <p>In de toren verdampt een klein deel van het koelwater. Waterdamp zelf kun je niet zien. Buiten koelt de damp af en ontstaan er heel kleine druppels. Die druppels zie je als wolk.</p>
      <p>Verdampen kost veel warmte. Daarom hoeft er maar weinig water weg om de rest flink af te koelen.</p>`
  },
  vervolg: [
    { naar: '../turbinelab/index.html', tekst: 'Turbines en centrales', waarom: 'Daar kijk je van dichtbij naar de schoepen.' },
    { naar: '../warmtepomplab/index.html', tekst: 'Warmtepomp en koelkast', waarom: 'Dat is een warmtemotor achterstevoren: arbeid erin, warmte omhoog.' }
  ]
};
