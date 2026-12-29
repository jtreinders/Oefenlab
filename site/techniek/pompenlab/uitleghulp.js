// Hulpteksten bij Uitleg (issue #2276, ronde 7). Sleutel: een ID uit `stapIds` naast `steps` in de modules van dit lab.
// Spaarzaam: alleen een knop bij een echt struikelpunt of bij iets verrassends. Eigen getallen, geen antwoorden van oefenvragen.
import './uitleganimaties.js';
import './hulpanimaties.js';

export const HULP = {
  waaieroog: { geen: 'De stap beschrijft de weg van het water. De pijlen in het beeld laten die zien.' },
  'snelheid-druk': { voorkennis: [{ naar: '../../natuurkunde/druk.html', tekst: 'Druk', waarom: 'Daar leer je wat druk is: kracht per oppervlakte.' }],
    snap: `<p>Langzamer water en toch <strong>meer</strong> druk? Houd je hand voor een waterstraal. Het water remt af tegen je hand en je voelt het duwen. De snelheid is weg, maar de energie niet: die is nu druk.</p>
      <div data-uh-anim="pomp-handstraal"></div>
      <p>In het pomphuis gebeurt dat geleidelijk. De waaier geeft het water snelheid. Het huis wordt wijder, het water remt af en een deel van die snelheid wordt druk.</p>`
  },
  'energie-toepassing': { geen: 'De stap noemt verliezen en een toepassing.' },

  tandruimtes: { geen: 'De stap beschrijft één beweging, die je in het beeld ziet.' },
  buitenroutes: { geen: 'De stippellijn in het beeld toont de twee routes.' },
  lekkage: { geen: 'De stap noemt één verband. Daar gaat ook een oefenvraag over.' },

  zuigslag: { geen: 'Het beeld laat de open en de dichte klep zien.' },
  persslag: { geen: 'Het omgekeerde van de vorige stap.' },
  pulsaties: { geen: 'De grafiek laat de pieken en dalen zien. Over het dempen ervan gaat een oefenvraag.' },
  'membraan-vullen': { geen: 'Zelfde werking als de zuigerpomp.' },
  'membraan-persen': { geen: 'Zelfde werking als de zuigerpomp.' },
  'membraan-materiaal': { geen: 'De stap noemt eisen aan het materiaal.' },

  dampvorming: { voorkennis: [{ naar: '../../natuurkunde/waterlab/index.html', tekst: 'Water', waarom: 'Daar zie je wat er gebeurt als water verdampt.' }],
    snap: `<p>Kan water <strong>koken</strong> zonder dat je het verwarmt? Ja, als de druk laag genoeg is. Boven op de Mount Everest is de luchtdruk ongeveer een derde van die bij ons. Water kookt daar al bij ongeveer 70 °C.</p>
      <div data-uh-anim="pomp-berg"></div>
      <p>Bij het waaieroog is de druk nog lager. Dan kookt zelfs lauw of koud water op die plek. De bellen zijn dus waterdamp, geen lucht.</p>`
  },
  implosie: {
    meer: `<p>Dampbellen zijn ook een wapen. De <strong>pistoolgarnaal</strong> is maar een paar centimeter groot. Hij klapt zijn schaar zo snel dicht dat er een waterstraal uit schiet. In die straal wordt de druk zo laag dat er een dampbel ontstaat.</p>
      <div data-uh-anim="pomp-garnaal"></div>
      <p>De bel klapt in met een harde knal. Daarmee verdooft de garnaal zijn prooi. De knal komt niet van de schaar, maar van de bel. In een pomp hoor je hetzelfde soort klapjes: het klinkt alsof er grind door de pomp gaat.</p>`
  },
  npsh: {
    snap: `<p>NPSH is een druk, maar dan geschreven als <strong>meters water</strong>. Een waterkolom van 1 m geeft ongeveer 10 kPa.</p>
      <div data-uh-anim="pomp-speling"></div>
      <ol><li>Vóór de pomp is de druk 80 kPa absoluut.</li><li>Het water verdampt bij 20 kPa.</li>
      <li>Er zit dus 80 − 20 = 60 kPa tussen. Dat is ongeveer 6 m water.</li></ol>
      <p>Zoveel mag er bij de inlaat van de pomp nog af voordat het water gaat koken.</p>`
  },

  werkpunt: {
    snap: `<p>Waarom komt de pomp vanzelf op het snijpunt uit? Bekijk twee andere punten.</p>
      <div data-uh-anim="pomp-snijpunt"></div>
      <div class="tabelvak"><table><thead><tr><th>Debiet</th><th>Pomp levert</th><th>Leiding vraagt</th><th>Gevolg</th></tr></thead><tbody>
      <tr><td>10 m³/h</td><td>20 m</td><td>8 m</td><td>hoogte over: het water gaat sneller</td></tr>
      <tr><td>20 m³/h</td><td>12 m</td><td>32 m</td><td>hoogte tekort: het water gaat langzamer</td></tr></tbody></table></div>
      <p>Alleen waar leveren en vragen gelijk zijn, verandert er niets meer.</p>`
  },
  'weerstand-werkpunt': { geen: 'De stap laat je kijken hoe het punt verschuift. Daar gaat ook een oefenvraag over.' },
  'serie-parallel': {
    meer: `<p>Twee pompen parallel geven samen <strong>niet</strong> twee keer zoveel water. Dat valt vaak tegen.</p>
      <div data-uh-anim="pomp-tweepompen"></div>
      <p>Het komt door de leiding. Zou er twee keer zoveel water door gaan, dan vraagt de leiding 2 × 2 = 4 keer zoveel hoogte. Zoveel hebben de pompen niet. Ze komen dus ergens ertussenin uit. Hoe nauwer de leiding, hoe minder de tweede pomp helpt.</p>
      <p>Controleer het bij <em>Vrij proberen</em>: vergelijk het debiet bij één pomp en bij Parallel.</p>`
  },
  'werkpunt-pomp': { geen: 'De stap zegt wat het beeld laat zien.' },

  'volg-het-water': {
    snap: `<p>Een nauwe keel houdt het water niet tegen, maar maakt het <strong>sneller</strong>. Er kan onderweg geen water verdwijnen of blijven staan. Volg daarom het water van één seconde.</p>
      <div data-uh-anim="pomp-waterblok"></div>`
  },
  drukbuizen: { geen: 'De stap zegt wat elke buis meet. Het beeld toont het verschil in hoogte.' },
  energietermen: {
    snap: `<p>Zie de som als een bedrag dat je over potjes verdeelt. Neem een buis die overal even hoog ligt. Dan zijn er twee potjes. Water: 1000 kg/m³.</p>
      <div data-uh-anim="pomp-potjes"></div>
      <div class="tabelvak"><table><thead><tr><th>Plek</th><th>½ρv²</th><th>Druk p</th><th>Samen</th></tr></thead><tbody>
      <tr><td>wijd, 1 m/s</td><td>0,5 kPa</td><td>20 kPa</td><td>20,5 kPa</td></tr>
      <tr><td>nauw, 4 m/s</td><td>8 kPa</td><td>12,5 kPa</td><td>20,5 kPa</td></tr></tbody></table></div>
      <p>Gaat er meer naar snelheid, dan blijft er minder druk over.</p>`,
    voorkennis: [{ stap: 'volg-het-water', tekst: 'Volg het water', waarom: 'Daar zie je waarom het water in de keel sneller gaat.' }]
  },

  laminair: { geen: 'De grafiek toont het profiel.' },
  turbulent: { geen: 'Het beeld toont de wervels.' },
  reynoldsgetal: {
    snap: `<p>Het gaat bijna altijd mis bij de eenheden. Neem water met 0,1 m/s door een buis van 15 mm.</p>
      <ol><li>D = 15 mm = 0,015 m</li><li>μ = 1 mPa·s = 0,001 Pa·s</li><li>ρ = 1000 kg/m³</li></ol>
      <p class="uh-som">Re = 1000 × 0,1 × 0,015 ÷ 0,001 = 1500</p>
      <p>Dat is lager dan 2300, dus laminair. Er staat geen eenheid achter: die vallen tegen elkaar weg.</p>`
  },

  wandwrijving: { geen: 'De stap laat je zelf de lengte verdubbelen. Daar gaat ook een oefenvraag over.' },
  'bochten-schuif': { geen: 'De stap voegt één term toe aan de formule.' },
  wrijvingsfactor: { geen: 'De stap zegt welke formules het model gebruikt.' },
  drukherstel: { geen: 'Meer uitleg zou een oefenvraag verklappen.' },

  splitsing: {
    snap: `<p>Hoe kunnen twee verschillende takken <strong>dezelfde</strong> drukval hebben? Denk aan twee paden van de top van een heuvel naar dezelfde bank beneden. Het ene is steil en kort, het andere lang en flauw. Je daalt op allebei evenveel meters.</p>
      <div data-uh-anim="pomp-heuvel"></div>
      <p>Zo is het ook met druk. Tak A en tak B beginnen en eindigen op dezelfde plek. Het verschil in druk tussen die plekken is er maar één.</p>`
  },
  'weerstanden-serie': { geen: 'Al het water gaat door beide leidingen. Dat zie je in het beeld.' },
  'pomp-reservoirs': {
    snap: `<p>De pomphoogte wordt in tweeën verdeeld. Reken mee bij 1500 omw/min, een debiet van 20 m³/h en 5 m hoogteverschil.</p>
      <div data-uh-anim="pomp-verdeling"></div>
      <ol><li>De pomp levert 26 × 1² − 0,016 × 20² = 26 − 6,4 = 19,6 m.</li>
      <li>Daarvan gaat 5 m op aan het optillen van het water.</li>
      <li>Er blijft 19,6 − 5 = 14,6 m over voor de wrijving in de leidingen.</li></ol>`
  },

  'klep-remt': {
    snap: `<p>Niet al het water staat tegelijk stil. Vooraan bij de klep stopt het eerst. Het water erachter weet nog van niets en stroomt door. Dat werkt als een rij wagons.</p>
      <div data-uh-anim="pomp-wagons"></div>`,
    meer: `<p>De druk loopt hoger op dan je zou denken. Neem water dat met 1,3 m/s stroomt en ineens stilstaat.</p>
      <div data-uh-anim="pomp-klap"></div>
      <p class="uh-som">Δp = ρ × a × Δv = 998 × 1000 × 1,3 ≈ 1.300.000 Pa = 13 bar</p>
      <p>Dat is ongeveer vijf keer de druk in een autoband. Die komt <strong>bovenop</strong> de druk die er al was. Thuis hoor je het soms: een klap in de leiding als een wasmachine de kraan in één keer dichtzet.</p>`
  },
  'golf-terug': {
    snap: `<p>De golf is geen water dat terugstroomt. Het is een <strong>bericht</strong> dat wordt doorgegeven: stop, het is hier vol. Elk laagje water geeft het door aan het laagje erachter.</p>
      <div data-uh-anim="pomp-doorgeven"></div>
      <p>Neem een leiding van 500 m. Het bericht reist met 1.000 m/s.</p>
      <p class="uh-som">500 : 1.000 = 0,5 s tot het reservoir &nbsp;·&nbsp; na 1 s is de golf terug bij de klep</p>
      <p>Halverwege de leiding merk je dus een kwart seconde lang nog niets.</p>`,
    meer: `<p>Waarom keert het teken om? In het open reservoir bepaalt de waterhoogte de druk. Die kan daar niet oplopen: het water kan gewoon omhoog.</p>
      <div data-uh-anim="pomp-uitveren"></div>
      <p>De samengeperste vloeistof in de leiding veert dus terug het reservoir in. Daardoor zakt de druk in de leiding, en die <strong>drukdaling</strong> loopt als nieuwe golf terug naar de klep. Bij de dichte klep gebeurt het omgekeerde niet: daar kaatst de golf terug met hetzelfde teken.</p>`
  },
  meetvenster: { geen: 'De stap zegt wat de grafiek wel en niet laat zien.' },

  'open-vat': {
    meer: `<p>Zonder verlies (K = 0) staat er v = √(2gΔz). Dat is precies de snelheid van een <strong>steen die je laat vallen</strong> van dezelfde hoogte.</p>
      <div data-uh-anim="pomp-steen"></div>
      <p class="uh-som">Bij 1,25 m: √(2 × 9,81 × 1,25) = √24,5 ≈ 5 m/s</p>
      <p>Het water dat eruit komt, is zelf niet van die hoogte gevallen: het zat al onderin. Toch heeft het dezelfde snelheid. De druk van het water erboven doet hetzelfde werk als het vallen.</p>`
  },
  'hevel-vullen': {
    snap: `<p>Hoe kan water zonder pomp eerst <strong>omhoog</strong>? De buitenlucht duwt op de waterspiegel in het vat, met ongeveer 101 kPa. In de kruin is de druk lager, dus het water wordt omhoog geduwd.</p>
      <div data-uh-anim="pomp-hevel"></div>
      <p>Ligt de kruin 2 m boven het water, dan kost dat ongeveer 20 kPa. Er blijft ongeveer 81 kPa over, en nog wat minder als het water stroomt. Aan de andere kant zakt het water verder dan het omhoog ging. Daardoor blijft het stromen.</p>`
  },
  'hevel-dampdruk': { geen: 'De stap noemt de grens van het model. Waarom de kolom breekt, is een oefenvraag.' },

  'schuif-sluit': { geen: 'De animatie met de wagons staat bij Waterslag bij een afsluiter.' },
  reflecties: { geen: 'De grafiek toont de kleiner wordende uitslagen.' },
  'dampdruk-grens': { geen: 'De stap noemt de grens van het model.' },

  'net-splitsing': { geen: 'De stap geeft één regel.' },
  'net-terugstroming': { geen: 'De stap laat je het teken met de pijl vergelijken. Daar gaat ook een oefenvraag over.' },
  'net-pomp': { geen: 'De centrifugaalpomp is al uitgelegd bij het onderdeel Centrifugaalpomp.' },

  vervolg: [
    { naar: '../turbinelab/index.html', tekst: 'Turbines en centrales', waarom: 'Daar gaat het andersom: een stroom laat een wiel draaien.' }
  ]
};
