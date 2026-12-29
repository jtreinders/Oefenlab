// Hulpteksten bij Uitleg (issue #2276, ronde 11). Sleutel: een ID uit `stapIds` naast `steps` in de modules van dit lab.
// Spaarzaam: alleen een knop bij een echt struikelpunt of bij iets verrassends. Eigen getallen, geen antwoorden van oefenvragen.
import './uitleganimaties.js';
import './hulpanimaties.js';

export const HULP = {
  'spuit-plastificeren': { geen: 'Het beeld laat de weg van het granulaat zien.' },
  'spuit-inspuiten': { geen: 'De stap beschrijft één beweging, die je in het beeld ziet.' },
  'spuit-nadruk': { geen: 'Waarom de nadruk op een gegeven moment stopt, is een oefenvraag.' },
  'spuit-afkoelen': { geen: 'De stap noemt één verband.' },
  'spuit-openen': { geen: 'De stap geeft één regel.' },
  'spuit-uitwerpen': {
    meer: `<p>Je kunt dit thuis nazoeken. Pak een plastic bakje, een dop of een stuk speelgoed en kijk aan de <strong>binnenkant of onderkant</strong>.</p>
      <div data-uh-anim="fab-afdruk"></div>
      <ul><li>Kleine ronde afdrukken: daar duwden de uitwerppennen.</li><li>Een ruw puntje: daar kwam de kunststof naar binnen.</li><li>Een dun randje langs de zijkant: daar sloten de twee helften van de matrijs op elkaar.</li></ul>
      <p>Fabrikanten zetten deze sporen liefst op een plek waar je niet kijkt.</p>`
  },
  'extrusie-kunststof': { geen: 'Zelfde schroef als bij Spuitgieten.' },
  'extrusie-metaal': { geen: 'De stap benoemt de stempel en de matrijs.' },
  'extrusie-profiel': { geen: 'Hoe de holte in een buis ontstaat, is een oefenvraag.' },
  'giet-vullen': { geen: 'Het beeld laat de weg van het metaal zien.' },
  'giet-wasmodel': {
    snap: `<p>Bij verlorenwasgieten maak je het product eigenlijk twee keer: eerst van was, dan van metaal. Volg de stappen.</p>
      <div data-uh-anim="fabricage-was"></div>
      <p>Het voordeel: je hoeft de vorm niet open te maken om het model eruit te halen. Daarom kunnen ook heel ingewikkelde vormen.</p>`
  },
  'giet-stollen': { geen: 'De stap legt één vakwoord uit. Daar gaat ook een oefenvraag over.' },
  'giet-krimp': { geen: 'Wat een opkomer doet, staat al in de stap.' },
  'smeed-open': { geen: 'Het beeld laat zien waar het materiaal heen gaat.' },
  'smeed-gesloten': { geen: 'Het beeld laat zien waar het materiaal heen gaat.' },
  'smeed-temperatuur': { geen: 'De stap noemt één verband.' },
  'wals-invoer': { geen: 'Het beeld laat de draairichting zien. Daar gaat ook een oefenvraag over.' },
  'wals-lengte': {
    snap: `<p>Bij walsen raak je geen materiaal kwijt. Wat er van de dikte af gaat, komt er in de lengte bij. Dat ken je van een lap <strong>deeg</strong>.</p>
      <div data-uh-anim="fabricage-deeg"></div>`
  },
  'wals-structuur': { geen: 'Het verschil tussen koud en warm walsen is een oefenvraag.' },
  'plaat-buigen': { voorkennis: [{ naar: '../../natuurkunde/materialenlab.html', tekst: 'Materiaaleigenschappen', waarom: 'Daar zie je hoe een materiaal uitrekt.' }],
    snap: `<p>Eén plaat, en toch rekt de ene kant uit terwijl de andere korter wordt. Probeer het met een <strong>gum</strong>.</p>
      <div data-uh-anim="fabricage-gum"></div>
      <p>Hoe scherper de bocht, hoe meer de buitenkant moet rekken. Rekt die te ver, dan scheurt de plaat.</p>`
  },
  'plaat-terugvering': { geen: 'Hoe je dit oplost, is een oefenvraag.' },
  'plaat-dieptrekken': { geen: 'Het beeld laat zien hoe de rand naar binnen schuift.' },
  'plaat-ponsen': { geen: 'De stap benoemt twee bewerkingen.' },
  'laser-snijden': { geen: 'De stap noemt wat je in het beeld ziet.' },
  'straal-pomp': { geen: 'Het beeld laat de kleppen zien. Daar gaat ook een oefenvraag over.' },
  'straal-mondstuk': {
    meer: `<p>Hoe snel is zo'n straal? Neem een pomp met 3000 bar. Zonder verliezen volgt de snelheid uit de druk.</p>
      <div data-uh-anim="fab-race"></div>
      <p class="uh-som">v = √(2p ÷ ρ) = √(2 × 300 000 000 ÷ 1000) ≈ 775 m/s</p>
      <p>Dat is ruim <strong>twee keer de geluidssnelheid</strong>. Het water is dan vooral het vervoermiddel. Het schiet de harde korrels tegen de plaat, en die slaan er kleine stukjes uit. Voor zacht materiaal, zoals schuimrubber, is water zonder korrels al genoeg.</p>`
  },
  'snij-vergelijken': { geen: 'De stap vergelijkt vier methoden, met links naar de losse onderdelen.' },
  'laser-graveren': { geen: 'De stap geeft het verschil met snijden.' },
  'straal-onderzoek': { geen: 'Een onderzoeksopdracht. Hulp zou de uitkomst verklappen.' },
  'brand-voorverwarmen': { geen: 'De stap geeft één regel. Waarom de vlammen nodig zijn, is een oefenvraag.' },
  'brand-oxidatie': { voorkennis: [{ naar: '../../scheikunde/verbranding/index.html', tekst: 'Verbranding', waarom: 'Daar zie je wat er nodig is voor een verbranding.' }],
    snap: `<p>Kan staal <strong>branden</strong>? Ja, als het heet genoeg is en er veel zuurstof bij komt. Denk aan een sterretje met oud en nieuw: ook daarin verbranden stukjes metaal.</p>
      <div data-uh-anim="fab-sterretje"></div>
      <p>Bij snijbranden is het staal in de snede dus zelf een brandstof. De vlam maakt het heet. Daarna reageert het ijzer met de zuivere zuurstof uit de straal. Daarbij komt nieuwe warmte vrij, en die verhit het volgende stukje staal.</p>`
  },
  'brand-materiaal': { geen: 'Waarom het bij aluminium niet lukt, is een oefenvraag.' },
  'brand-toepassing': { geen: 'De stap noemt toepassingen en gevaren.' },
  'plasma-gas': {
    meer: `<p>Je hebt al eens plasma gezien: een <strong>bliksemflits</strong>. Lucht laat normaal geen stroom door. Bij heel veel spanning raken elektronen los van hun atomen. Dat heet ioniseren. De lucht geleidt dan wel, wordt gloeiend heet en geeft licht.</p>
      <div data-uh-anim="fab-flits"></div>
      <p>In de snijkop gebeurt hetzelfde, maar dan zonder ophouden en in een smalle straal. Ook in een tl-buis zit plasma. Daar is zo weinig gas in dat de buis niet heet wordt.</p>`
  },
  'plasma-boog': { geen: 'De stap zegt hoe de stroom loopt. Daar gaan ook oefenvragen over.' },
  'plasma-afvoer': { geen: 'Het beeld laat zien waar het gesmolten metaal heen gaat.' },
  'plasma-toepassing': { geen: 'De stap noemt toepassingen en gevaren.' },
  bout: {
    snap: `<p>Een bout houdt platen niet vast als een pen in een gat. Hij <strong>knijpt</strong> ze op elkaar. Dat werkt zo:</p>
      <div data-uh-anim="fabricage-bout"></div>
      <p>De platen worden zo hard op elkaar gedrukt dat ze door de wrijving niet meer schuiven.</p>`
  },
  schroef: { geen: 'De stap geeft het verschil met een bout.' },
  klinknagel: { geen: 'Het beeld laat zien hoe de tweede kop ontstaat.' },
  blindklinken: { geen: 'Het beeld laat zien hoe de huls uitzet. Daar gaan ook oefenvragen over.' },
  lijmen: { geen: 'De stap noemt één verband.' },
  lijmbreuk: { geen: 'Over de soorten breuk en over pellen gaan oefenvragen.' },
  zachtsolderen: { geen: 'Het beeld laat zien hoe het soldeer in de spleet trekt.' },
  hardsolderen: { geen: 'De stap geeft de grens tussen de soldeersoorten.' },
  'verbind-veiligheid': { geen: 'Veiligheidsregels. Die moeten duidelijk zijn zonder extra knop.' },
  'verbind-onderzoek': { geen: 'Een onderzoeksopdracht. Hulp zou de uitkomst verklappen.' },
  harden: {
    snap: `<p>Hetzelfde staal, maar toch harder. Wat verandert er dan? De plek van de <strong>koolstof</strong>.</p>
      <div data-uh-anim="fab-opgesloten"></div>
      <ol><li>In heet staal zitten koolstofatomen verspreid tussen de ijzeratomen.</li>
      <li>Koel je langzaam af, dan hebben ze tijd om weg te gaan. Ze komen bij elkaar in aparte laagjes.</li>
      <li>Koel je snel af, dan zitten ze opgesloten. Ze drukken het ijzer scheef.</li></ol>
      <p>In zo'n scheefgedrukt rooster kunnen de lagen moeilijk langs elkaar schuiven. Daardoor is het staal hard, maar ook bros.</p>`
  },
  ontlaten: { geen: 'Het doel van ontlaten staat in de stap. Daar gaat ook een oefenvraag over.' },
  gloeien: { geen: 'Langzaam en snel afkoelen staat uitgelegd bij Austeniet en harden.' },
  normaliseren: { geen: 'Het verschil met gloeien is een oefenvraag.' },
  oppervlakteharden: { geen: 'Het beeld laat zien welk deel heet wordt.' },
  'staal-diagrammen': { geen: 'De stap zegt wat elk diagram laat zien. Daar gaan ook oefenvragen over.' },
  'fdm-spoor': { geen: 'De stap benoemt de onderdelen van de printer.' },
  'fdm-raster': { geen: 'De stap legt twee woorden uit.' },
  'fdm-orientatie': { geen: 'Waarom de richting de sterkte verandert, is een oefenvraag.' },
  'print-filament': { geen: 'Zelfde werking als bij FDM.' },
  'print-hars': { geen: 'Het beeld laat zien waar het licht de hars raakt.' },
  'print-poeder': { geen: 'De stap zegt al wat het losse poeder doet. Daar gaat ook een oefenvraag over.' },
  'print-kiezen': { geen: 'De stap vergelijkt twee methoden.' },
  'methode-filteren': { geen: 'De stap geeft één regel.' },
  'methode-kosten': {
    snap: `<p>De voorbereiding betaal je één keer, bijvoorbeeld een matrijs van € 1000. Daarna kost elk stuk € 2. Verdeel die € 1000 over de hele serie.</p>
      <div data-uh-anim="fab-verdelen"></div>
      <div class="tabelvak"><table><thead><tr><th>Aantal</th><th>Matrijs per stuk</th><th>Totaal per stuk</th></tr></thead><tbody>
      <tr><td>10</td><td>€ 100</td><td>€ 102</td></tr><tr><td>100</td><td>€ 10</td><td>€ 12</td></tr><tr><td>1000</td><td>€ 1</td><td>€ 3</td></tr></tbody></table></div>
      <p>De totale kosten stijgen wel. Alleen de prijs <em>per stuk</em> daalt.</p>`
  },
  'methode-afwegen': { geen: 'Een onderzoeksopdracht. Hulp zou de uitkomst verklappen.' },
  vervolg: [
    { naar: '../productielab/index.html', tekst: 'Productielijn en kwaliteit', waarom: 'Daar zet je losse bewerkingen achter elkaar in een productielijn.' },
    { naar: '../../scheikunde/metalen/index.html', tekst: 'Metalen', waarom: 'Daar zie je hoe een metaal uit erts komt en waarom het roest.' }
  ]
};
