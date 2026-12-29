// Hulpteksten bij Uitleg (issue #2276, ronde 17). Sleutel: het id in `stapIds`, naast `steps` in lessen.js.
// Spaarzaam: alleen een knop bij een echt struikelpunt of bij iets verrassends. Eigen getallen, geen antwoorden van oefenvragen.
import './uitleganimaties.js';

export const HULP = {
  'drijf-evenwicht': {
    snap: `<p>Een schip van staal weegt duizenden tonnen, en toch drijft het. Begin klein, met een <strong>bekertje</strong> in een bak water.</p>
      <div data-uh-anim="schip-beker"></div>
      <p>Kijk in het lab naar de twee pijlen. Bij een drijvend schip zijn ze altijd even lang.</p>`,
    voorkennis: [{ naar: '../../natuurkunde/drijvenlab/index.html', tekst: 'Drijven en zinken', waarom: 'Daar leer je hoe het water omhoog duwt.' }]
  },
  'drijf-zout': {
    snap: `<p>Is zout water echt zo anders? Je kunt het thuis proberen met een <strong>ei</strong>, een glas water en een paar flinke lepels zout.</p>
      <div data-uh-anim="schip-ei"></div>
      <p>Een liter zeewater weegt maar een klein beetje meer dan een liter kraanwater. Bij een groot schip merk je dat al.</p>`
  },
  'drijf-dek': {
    snap: `<p>Waarom kan een schip niet steeds zwaarder worden? Het heeft maar een beperkte hoogte om dieper te zakken. Doe nog wat munten in het bekertje.</p>
      <div data-uh-anim="schip-rand"></div>`
  },
  'stab-arm': {
    snap: `<p>Hoe komt een scheef schip vanzelf weer recht? Kijk naar een <strong>duikelaartje</strong>. Volg de rode en de groene pijl.</p>
      <div data-uh-anim="schip-duikelaar"></div>
      <p>Bij een schip is de groene pijl de opwaartse kracht van het water. Die verschuift ook naar de lage kant.</p>`
  },
  'stab-vloeistof': {
    snap: `<p>Een volle tank is geen probleem, een lege ook niet. Een <strong>halfvolle</strong> tank wel. Dat merk je als je een brede bak water draagt.</p>
      <div data-uh-anim="schip-bakje"></div>
      <p>In een volle tank kan het water nergens heen. In een halfvolle tank wel.</p>`
  },
  'stab-lading': {
    snap: `<p>Lading kan een schip scheef leggen zonder dat er een golf aan te pas komt. Ga maar eens met een zware tas in een <strong>smal bootje</strong> staan.</p>
      <div data-uh-anim="schip-tas"></div>`
  },
  'ballast-vullen': { geen: 'De stap legt de klepstanden uit. Je ziet het in het beeld.' },
  'ballast-trim': {
    snap: `<p><strong>Trim</strong> betekent dat een schip in de lengte scheef ligt: voor dieper dan achter, of andersom. Je maakt het zelf in een rubberboot.</p>
      <div data-uh-anim="schip-rubberboot"></div>
      <p>Trim is dus iets anders dan slagzij. Dat is scheef liggen naar links of rechts.</p>`
  },
  'ballast-regeling': {
    snap: `<p><strong>Terugkoppeling</strong> is een moeilijk woord voor iets wat een ober de hele avond doet. Hij kijkt steeds of zijn dienblad nog recht is.</p>
      <div data-uh-anim="schip-ober"></div>
      <p>Op het schip doet een regelaar dit met pompen en ballasttanks.</p>`,
    voorkennis: [{ naar: '../regeltechnieklab/index.html', tekst: 'Regeltechniek', waarom: 'Daar leer je hoe een regelaar meet, vergelijkt en bijstuurt.' }]
  },
  'schroef-vast': {
    snap: `<p><strong>Spoed</strong> heeft hier niets met haast te maken. Het is de afstand die een schroef vooruitgaat als hij één keer ronddraait.</p>
      <div data-uh-anim="schip-houtschroef"></div>
      <p>Bij een vaste schroef kun je die afstand niet veranderen. Alleen sneller of langzamer draaien kan.</p>`
  },
  'schroef-verstelbaar': {
    snap: `<p>Hoe kan een schip achteruit als de schroef dezelfde kant op blijft draaien? Kijk naar één blad en naar het water ernaast.</p>
      <div data-uh-anim="schip-blad"></div>
      <p>De motor hoeft dus niet te stoppen en om te keren.</p>`
  },
  'schroef-stil': {
    snap: `<p>De schroef duwt uit alle macht, en toch is het nuttige vermogen nul. Dat voelt oneerlijk. Vergelijk duwen tegen een <strong>muur</strong> met duwen tegen een kar.</p>
      <div data-uh-anim="schip-muur"></div>`
  },
  'cav-vloeibaar': { geen: 'De stap is het begin van de reeks. De uitleg over dampbellen staat bij de volgende stap.' },
  'cav-damp': {
    snap: `<p>Damp in koud water? Koken heeft niet altijd hitte nodig. Met een <strong>lage druk</strong> lukt het ook, bijvoorbeeld in een spuit zonder naald.</p>
      <div data-uh-anim="schip-spuit"></div>
      <p>Aan de zuigkant van een snel draaiend schroefblad is de druk ook zo laag.</p>`,
    voorkennis: [{ naar: '../stoomlab/index.html', tekst: 'Stoom en warmte', waarom: 'Daar zie je dat het kookpunt van de druk afhangt.' }]
  },
  'cav-implosie': {
    snap: `<p>Een belletje lijkt onschuldig. Toch slaat het gaatjes in een schroef van brons. Dat gebeurt niet als de bel er is, maar als hij <strong>verdwijnt</strong>.</p>
      <div data-uh-anim="schip-inklap"></div>`
  },
  'roer-uitslag': {
    snap: `<p>Twee keer zo snel varen geeft niet twee keer, maar <strong>vier</strong> keer zo veel kracht op het roer. Waarom? Houd je hand maar eens in het water.</p>
      <div data-uh-anim="schip-peddel"></div>`
  },
  'roer-stil': { geen: 'Het verschil tussen roer en boegschroef onderzoek je zelf in Vrij proberen.' },
  'roer-stoppen': {
    snap: `<p>De v² in de stopafstand is makkelijker te zien dan te lezen. Teken de snelheid tijdens het remmen en tel de <strong>driehoeken</strong>.</p>
      <div data-uh-anim="schip-driehoek"></div>
      <p>In het lab zie je dezelfde regel terug, maar dan met de echte getallen van een schip.</p>`
  },
  'aandr-direct': { geen: 'De stap is klaar als je weet dat een reductiekast het toerental verlaagt. Dat zie je in het beeld.' },
  'aandr-elektrisch': {
    snap: `<p>Waarom zou je van beweging eerst stroom maken en daarna weer beweging? Omdat een <strong>kabel</strong> iets kan wat een as niet kan.</p>
      <div data-uh-anim="schip-snoer"></div>
      <p>De vrije plek in het schip is de winst. De extra verliezen zijn de prijs.</p>`
  },
  'aandr-hybride': {
    snap: `<p>Een schip heeft niet altijd evenveel vermogen nodig. Wie zorgt dan voor de pieken? Tel de blokjes. De getallen zijn een voorbeeld.</p>
      <div data-uh-anim="schip-kranen"></div>
      <p>In het lab stel je zelf in welk deel uit de accu komt.</p>`
  },
  'weer-wrijving': {
    snap: `<p>Water is glad, en toch remt het een schip af. Het water vlak langs de romp wordt namelijk <strong>meegesleept</strong>. Vergelijk het met een stapel kaarten.</p>
      <div data-uh-anim="schip-kaarten"></div>`
  },
  'weer-golven': {
    snap: `<p>Golven achter een schip zien er mooi uit, maar ze kosten brandstof. Voel het zelf in <strong>bad</strong>.</p>
      <div data-uh-anim="schip-badgolf"></div>
      <p>Kijk in de grafiek vanaf welke snelheid de golven zwaarder gaan tellen dan de wrijving.</p>`
  },
  'weer-planeren': {
    snap: `<p>Een speedboot ligt bij hoge snelheid bijna óp het water. Drijven is dat niet meer. Kijk hoe een <strong>waterskiër</strong> boven komt.</p>
      <div data-uh-anim="schip-waterski"></div>
      <p>Dat optillen heet dynamische lift. Het werkt alleen zolang je vaart.</p>`
  },
  'onder-lucht': {
    snap: `<p>Een onderzeeër wordt niet groter of kleiner als hij duikt. Hij wordt zwaarder of lichter. Dat kan met een gewoon <strong>flesje</strong>.</p>
      <div data-uh-anim="schip-flesje"></div>
      <p>Bij de onderzeeër zijn de ballasttanks het flesje.</p>`
  },
  'onder-neutraal': {
    snap: `<p>Tussen stijgen en zinken zit een punt waarop er niets gebeurt. Dat heet <strong>neutraal</strong>. Je kunt het zoeken met een heliumballon en paperclips.</p>
      <div data-uh-anim="schip-ballon"></div>
      <p>De bemanning zoekt dat punt met kleine beetjes water in de trimtank.</p>`
  },
  'onder-druk': {
    snap: `<p>De druk onder water komt van alles wat er <strong>boven</strong> je ligt. Tel de blokken. Elk blok is ongeveer 100 kPa.</p>
      <div data-uh-anim="schip-lagen"></div>
      <p>Lees in het lab de buitenwaterdruk af en controleer of het klopt met de blokken.</p>`
  },
  'roerblad-vleugel': { geen: 'De stap toont de beginstand, met gelijke druk aan beide kanten.' },
  'roerblad-kracht': {
    snap: `<p>Hoe kan water opzij duwen als het recht op je afkomt? Steek je <strong>hand</strong> uit het raam van een rijdende auto en kantel hem een beetje.</p>
      <div data-uh-anim="schip-hand"></div>`
  },
  'roerblad-los': {
    snap: `<p>Waarom kan het water het blad niet blijven volgen? Vergelijk het met een <strong>skateboarder</strong> die een helling af rijdt. Bij een scherpe knik gaat hij even rechtdoor en raakt hij de helling kwijt.</p>
      <div data-uh-anim="schip-schans"></div>`
  },
  'roerblad-schroef': { geen: 'De stap zelf legt uit waar de stroming vandaan komt.' },
  vervolg: [
    { naar: '../luchtvaarttechnieklab/index.html', tekst: 'Vliegtuig en helikopter', waarom: 'Daar werkt lucht zoals hier het water.' },
    { naar: '../../natuurkunde/drijvenlab/index.html', tekst: 'Drijven en zinken', waarom: 'Oefen met dichtheid en opwaartse kracht.' }
  ]
};
