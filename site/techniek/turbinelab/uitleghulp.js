// Hulpteksten bij Uitleg (issue #2276, ronde 11). Sleutel: een ID uit `stapIds` naast `steps` in de modules van dit lab.
// Spaarzaam: alleen een knop bij een echt struikelpunt of bij iets verrassends. Eigen getallen, geen antwoorden van oefenvragen.
import './uitleganimaties.js';
import './hulpanimaties.js';
import './raketanimaties.js';

export const HULP = {
  'stoom-inlaat': { geen: 'De stap beschrijft de weg van de stoom. Het beeld laat die zien.' },
  'impuls-reactie': {
    snap: `<p>Er zijn twee manieren om met een stroom iets te laten draaien. Je kunt ergens tegenaan <strong>spuiten</strong>, of je kunt zelf <strong>wegspuiten</strong>.</p>
      <div data-uh-anim="turbine-sproeier"></div>
      <p>In de turbine is het stoom in plaats van water.</p>`
  },
  'schoep-driehoek': {
    snap: `<p>Waarom staan er twee snelheden in het beeld, c en w? Dezelfde stoom ziet er anders uit voor iemand die meebeweegt. Dat ken je van de regen.</p>
      <div data-uh-anim="turb-regen"></div>
      <p>De rotorschoep is de loper. Zijn voorkant wijst precies in de richting waarin de stoom voor hem aankomt. Zo stroomt de stoom zonder klap het kanaal in.</p>`
  },
  'stoom-generator': { geen: 'De stap vat samen waar het vermogen heen gaat.' },
  'gas-verbranding': { geen: 'De stap noemt twee onderdelen en wat ze doen.' },
  'schoep-compressor': { geen: 'Het beeld laat het verschil met een turbinetrap zien. Kies ook Turbineschoepen en vergelijk.' },
  'turbine-as': {
    snap: `<p>Waarom houdt de turbine iets over? Hij drijft zelf de compressor aan, en die perst weer lucht voor de turbine. Het verschil zit in de vlam. Heet gas neemt veel meer ruimte in dan de koude lucht die erin ging. Daarom levert het uitzetten meer op dan het samenpersen kostte.</p>
      <div data-uh-anim="turb-verdeling"></div>
      <p class="uh-som">Turbine 30 MW − compressor 17 MW = 13 MW voor de generator</p>`
  },
  brayton: { geen: 'Hoe de lijnen in het diagram lopen, is een oefenvraag.' },
  'jet-kern': { geen: 'Het beeld laat de weg van de lucht zien.' },
  'jet-bypass': { geen: 'De stap legt één begrip uit. Over de bypassverhouding gaan oefenvragen.' },
  'jet-stuwkracht': {
    snap: `<p>Waar zet een straalmotor zich tegen af? Niet tegen de lucht achter het vliegtuig. Hij gooit zelf iets weg.</p>
      <div data-uh-anim="turbine-skateboard"></div>
      <p>Een motor versnelt elke seconde 20 kg lucht van 100 naar 400 m/s.</p>
      <p class="uh-som">F = 20 × (400 − 100) = 6000 N</p>`
  },
  'prop-aandrijving': { geen: 'De stap noemt de onderdelen op volgorde. Turbine en compressor op één as staan bij Gasturbine.' },
  'prop-reductiekast': { geen: 'Over toerental en koppel gaat een oefenvraag.' },
  'prop-bijdragen': { geen: 'Een meetopdracht. Hulp zou de uitkomst verklappen.' },
  pelton: {
    meer: `<p>Uit een meer dat 200 m hoger ligt, komt het water met ongeveer 63 m/s uit de straalpijp. Dat is ruim 225 km/h.</p>
      <div data-uh-anim="turb-bakje"></div>
      <p>Toch draait het rad niet zo snel. De bakjes bewegen het best met ongeveer de <strong>helft</strong> van die snelheid. Het water maakt in het bakje een bocht en heeft daarna bijna geen snelheid meer. Het valt gewoon naar beneden. Dat is precies de bedoeling: water dat nog snel wegschiet, neemt energie mee die je had willen gebruiken.</p>`
  },
  francis: { geen: 'De doorsnede laat de weg van het water zien.' },
  kaplan: { geen: 'De doorsnede laat de weg van het water zien.' },
  'centrale-rankine': { geen: 'Bij het onderdeel Rankine-kringloop wordt elke stap apart uitgelegd.' },
  afgassen: {
    snap: `<p>De tweede kringloop krijgt geen extra brandstof. Hij gebruikt wat de eerste overlaat. Volg 100 MW aan brandstof.</p>
      <div data-uh-anim="turb-twee"></div>
      <div class="tabelvak"><table><thead><tr><th>Stap</th><th>Elektriciteit</th><th>Nog over als warmte</th></tr></thead><tbody>
      <tr><td>gasturbine</td><td>35 MW</td><td>65 MW</td></tr>
      <tr><td>stoomturbine op die 65 MW</td><td>20 MW</td><td>45 MW</td></tr></tbody></table></div>
      <p>Samen is dat 55 MW uit dezelfde brandstof.</p>`
  },
  'ideaal-werkelijk': { geen: 'Waarom er altijd warmte weg moet, is een oefenvraag.' },
  'wkk-elektriciteit': { geen: 'Zelfde werking als bij Gasturbine.' },
  'wkk-warmte': {
    meer: `<p>Je kent dit al van een <strong>auto met een benzinemotor</strong>. In de winter wordt het binnen lekker warm, en dat kost bijna geen extra benzine. De motor wordt toch al heet. Het koelwater brengt een deel van die warmte naar de verwarming.</p>
      <div data-uh-anim="turb-seizoen"></div>
      <p>In de zomer gaat dezelfde warmte ongebruikt naar buiten. Zo is het bij een centrale ook: warmte is alleen nuttig als er iemand is die haar op dat moment nodig heeft.</p>`
  },
  'wkk-onderzoek': { geen: 'Een onderzoeksopdracht. Hulp zou de uitkomst verklappen.' },
  'gas-pvt': {
    snap: `<p>Bij pV = nRT gaat het bijna altijd mis met de eenheden. Volume moet in m³ en temperatuur in K.</p>
      <div data-uh-anim="turb-fles"></div>
      <ol><li>V = 10 L = 0,010 m³</li><li>T = 27 °C = 300 K</li><li>n = 1 mol en R = 8,314 J/(mol·K)</li></ol>
      <p class="uh-som">p = 1 × 8,314 × 300 ÷ 0,010 ≈ 249 000 Pa = 249 kPa</p>
      <p>Dat is bijna 2,5 keer de druk van de buitenlucht.</p>`
  },
  'gas-voelbaar': { geen: 'De formule wordt uitgelegd bij Arbeid in het p-V-diagram.' },
  'gas-arbeid': {
    snap: `<p>Zie de inwendige energie als het geld op een <strong>rekening</strong>. Q is wat erbij komt, W is wat het gas uitgeeft door te duwen.</p>
      <div data-uh-anim="turb-rekening"></div>
      <div class="tabelvak"><table><thead><tr><th>Wat gebeurt er?</th><th>Q</th><th>W</th><th>ΔU = Q − W</th></tr></thead><tbody>
      <tr><td>verwarmen en uitzetten</td><td>500 J</td><td>200 J</td><td>+300 J</td></tr>
      <tr><td>samenpersen zonder warmte</td><td>0 J</td><td>−150 J</td><td>+150 J</td></tr></tbody></table></div>
      <p>Bij samenpersen is W negatief: jij doet het werk en het gas krijgt er energie bij.</p>`
  },
  'carnot-isotherm-uit': {
    snap: `<p>Er gaat warmte in en toch wordt het gas niet warmer. Hoe kan dat? Het gas geeft de energie meteen weer uit. Het duwt de zuiger weg.</p>
      <div data-uh-anim="turb-doorgeefluik"></div>
      <p>Komt er 400 J warmte bij en levert het gas 400 J arbeid, dan is ΔU = 400 − 400 = 0. De temperatuur blijft dan gelijk.</p>`
  },
  'carnot-adiabaat-uit': { geen: 'Het omgekeerde van Adiabaat samenpersen. Daar staat hulp met een animatie.' },
  'carnot-isotherm-in': { geen: 'Het omgekeerde van de eerste stap.' },
  'carnot-adiabaat-in': {
    snap: `<p>Hoe wordt een gas warmer als er geen warmte bij komt? Kijk wat er gebeurt met een bal die botst tegen een muur die op hem af komt.</p>
      <div data-uh-anim="turbine-muur"></div>`,
    voorkennis: [{ stap: 'carnot-isotherm-uit', tekst: 'Isotherm uitzetten', waarom: 'Daar begint de kringloop.' }]
  },
  'fase-voelbaar': { geen: 'De stap zegt wanneer de temperatuur verandert. Het verschil met koken staat bij Latente warmte.' },
  'fase-latent': {
    snap: `<p>Verwarmen en toch niet warmer worden: dat zie je bij een pan kokend water.</p>
      <div data-uh-anim="turbine-pan"></div>
      <p>De dampkwaliteit x zegt hoeveel van de <strong>massa</strong> al damp is. Is van 10 g water 4 g damp geworden, dan is x = 4 ÷ 10 = 0,4.</p>`
  },
  'fase-media': { geen: 'De stap zegt wat het beeld wel en niet laat zien.' },
  'rankine-ketel': { geen: 'Verdampen bij gelijke temperatuur staat uitgelegd bij Latente warmte.' },
  'rankine-expansie': { geen: 'Waar de druppels vandaan komen, is een oefenvraag.' },
  'rankine-pomp': {
    meer: `<p>Waarom zou je stoom eerst weer water maken? Je gooit er veel warmte mee weg. Toch loont het.</p>
      <div data-uh-anim="turb-liter"></div>
      <p>Eén kilo water is 1 liter. Dezelfde kilo als stoom bij gewone luchtdruk is ongeveer <strong>1700 liter</strong>. Al die liters samenpersen zou bijna alles kosten wat de turbine oplevert. Eén litertje water op druk brengen kost bijna niets. Daarom kan de pomp klein zijn, ook in een grote centrale.</p>`
  },
  'ra-tanks': { geen: 'De stap vergelijkt met de straalmotor. Die staat in dit lab bij Onderdeel.' },
  'ra-pompen': { geen: 'Volg de pijlen van de gasgenerator naar de turbine. Een extra beeld voegt niets toe.' },
  'ra-keel': {
    meer: `<p>Langzaam gas versnelt in een nauwer kanaal, net als water in een tuinslang. Gaat het gas sneller dan het geluid, dan draait dat om. De dichtheid daalt dan sneller dan de snelheid stijgt. Het gas heeft daarom een <strong>wijder</strong> kanaal nodig om verder te versnellen.</p>
      <p class="uh-som">massa per seconde = dichtheid × oppervlak × snelheid, en die blijft overal gelijk</p>`
  },
  'ra-koeling': { geen: 'Het koelkanaal in de wand is in de tekening te volgen.' },
  'ra-hoogte': {
    snap: `<p>Waarom telt de buitenlucht mee? Kijk naar een weerballon die opstijgt.</p>
      <div data-uh-anim="ra-ballon"></div>
      <p>Zo gaat het ook met de straal van de raket. Hoog in de lucht wil het gas verder uitzetten. Dan is er een grotere straalpijp nodig om al dat gas netjes naar achteren te sturen.</p>`
  },
  'ra-stuwkracht': { geen: 'Bij Straalmotor, stap Stuwkracht, staat een animatie over weggooien en teruggeduwd worden. Die geldt hier ook.' },
  vervolg: [
    { naar: '../stoomlab/index.html', tekst: 'Stoom en warmte', waarom: 'Hier volg je de stoom van de ketel tot de machine.' },
    { naar: '../warmtepomplab/index.html', tekst: 'Warmtepomp en koelkast', waarom: 'Ook een kringloop met verdampen en condenseren, maar dan andersom gebruikt.' }
  ]
};
