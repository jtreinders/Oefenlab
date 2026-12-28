// Hulpteksten bij Uitleg (issue #2276, ronde 17). Sleutel: het id in `stapIds`, naast `steps` in lessen.js.
// Spaarzaam: alleen een knop bij een echt struikelpunt of bij iets verrassends. Eigen getallen, geen antwoorden van oefenvragen.
import './uitleganimaties.js';
import '../luchtvaarttechnieklab/uitleganimaties.js';

export const HULP = {
  'ths-thuis': { geen: 'Een inleiding in gewone woorden.' },
  'ths-meten': { geen: 'De volgende stap laat zien wat er met het meten gebeurt.' },
  'ths-schakelen': {
    snap: `<p>Een thermostaat doet eigenlijk wat jij ook doet als het <strong>te koud</strong> of <strong>te warm</strong> is. Jij bent zelf dus ook een regelaar.</p>
      <div data-uh-anim="regel-trui"></div>
      <p>Jouw huid is de sensor, je hersenen zijn de thermostaat en de trui is de kachel.</p>`
  },
  'ths-band': {
    snap: `<p>De ruimte tussen aan en uit heet <strong>hysterese</strong>. Dat klinkt lastig, maar je doet het ook met de <strong>melk</strong> in de koelkast.</p>
      <div data-uh-anim="regel-melk"></div>
      <p>De pakken melk zijn hier de temperatuur. Naar de winkel gaan is de kachel aanzetten.</p>`
  },
  'ths-schommelt': { geen: 'De stap legt zelf uit waardoor het schommelt.' },
  'kring-signaal': { geen: 'De begrippen staan ook als blokken in het beeld.' },
  'kring-sluiten': {
    snap: `<p>Wat doet die <strong>terugkoppeling</strong> nu precies? Denk eens aan lopen met je <strong>ogen dicht</strong>. Je zet nog steeds stappen, maar je ziet niet meer waar je uitkomt.</p>
      <div data-uh-anim="regel-ogen"></div>`
  },
  'aan-band': { geen: 'Dezelfde ruimte als bij de thermostaat. Daar staat een knop met uitleg.' },
  'aan-verschil': { geen: 'Een onderzoeksopdracht. De uitkomst zie je in de grafiek.' },
  'p-actie': {
    snap: `<p><strong>Proportioneel</strong> betekent: in verhouding. Is de afwijking groot, dan stuurt de regelaar veel. Je doet het zelf als je naast een vriend wilt <strong>fietsen</strong>.</p>
      <div data-uh-anim="regel-inhalen"></div>`
  },
  'p-eindpunt': {
    snap: `<p>Waarom komt P er net niet helemaal? Omdat P alleen iets doet <strong>zolang er een afwijking is</strong>. Een veer met een blok eraan heeft hetzelfde.</p>
      <div data-uh-anim="regel-weegveer"></div>`
  },
  'pi-som': {
    snap: `<p>De I-actie telt de afwijking steeds op, moment na moment. Zo wordt zelfs iets heel kleins op den duur groot. Kijk naar een <strong>druppelende kraan</strong>.</p>
      <div data-uh-anim="regel-druppel"></div>`
  },
  'pi-vergelijk': {
    meer: `<p>De I-actie kan ook te lang doortellen. Dat heet <strong>windup</strong>. Je kent het van een <strong>deur</strong> die klemt en dan ineens losschiet.</p>
      <div data-uh-anim="regel-klemdeur"></div>
      <p>Je lichaam dat steeds verder leunt, is de som die blijft groeien.</p>`
  },
  'pid-drie': {
    snap: `<p>P kijkt naar de afwijking van nu en I telt op wat er was. Maar waar is <strong>D</strong> dan voor? Vergelijk twee <strong>auto’s</strong> die op een muur af rijden.</p>
      <div data-uh-anim="regel-muurrijden"></div>`
  },
  'pid-ruis': {
    snap: `<p>De ruis is maar klein. Toch wordt de D-actie er wild van. Dat komt doordat D niet kijkt hoe <strong>hoog</strong> een lijn is, maar hoe <strong>steil</strong>.</p>
      <div data-uh-anim="regel-kartel"></div>`
  },
  'niv-peil': { geen: 'Het peil en de stromen zie je in het beeld naast de stap.' },
  'niv-belasting': { geen: 'Een onderzoeksopdracht. De uitkomst zie je in de grafiek.' },
  'temp-balans': {
    snap: `<p>De verwarming blijft aan en toch wordt het niet steeds warmer. Hoe kan dat? Vergelijk de warmte in de kamer met het water in een <strong>emmer met een gaatje</strong>.</p>
      <div data-uh-anim="regel-lekemmer"></div>`,
    voorkennis: [{ naar: '../../natuurkunde/warmtelab/index.html', tekst: 'Warmte', waarom: 'Daar zie je hoe warmte uit een huis verdwijnt.' }]
  },
  'temp-verlies': { geen: 'Een onderzoeksopdracht. De uitkomst zie je in de grafiek.' },
  'toer-koppel': {
    snap: `<p>Een motor draait steeds sneller zolang hij harder duwt dan de weerstand terugduwt. Duwen ze <strong>even hard</strong>, dan blijft het toerental gelijk. Op de <strong>fiets</strong> voel je dat ook.</p>
      <div data-uh-anim="lucht-trapwind"></div>
      <p>Jouw benen zijn hier het motorkoppel. De wind is het lastkoppel.</p>`
  },
  'toer-last': { geen: 'Een onderzoeksopdracht. De uitkomst zie je in de grafiek.' },
  'stap-tijd': {
    snap: `<p><strong>Dode tijd</strong> is de tijd waarin er nog helemaal niets te merken is. Die ken je van de <strong>douche</strong>: je draait de kraan open en moet toch wachten.</p>
      <div data-uh-anim="regel-kraantijd"></div>`,
    meer: `<p>De <strong>tijdconstante τ</strong> zegt hoe snel iets naar zijn eindwaarde gaat. Maar waarom hoort daar 63% bij? Kijk naar een kop <strong>thee</strong> die afkoelt.</p>
      <div data-uh-anim="regel-theetijd"></div>
      <p>In het lab gaat de lijn omhoog in plaats van omlaag. De vorm is hetzelfde.</p>`
  },
  'stap-demping': {
    snap: `<p>Bij <strong>demping</strong> gaat het om de vraag: schiet hij door, of niet? Een <strong>klapdeur</strong> in een restaurant doet het allebei, het ligt eraan hoe hij is afgesteld.</p>
      <div data-uh-anim="regel-klapdeur"></div>`
  },
  'bode-sinus': {
    snap: `<p>Een bodeplot laat zien hoe goed iets een heen en weer gaande beweging <strong>volgt</strong>. Trek een <strong>slee aan een elastiek</strong> heen en weer, eerst langzaam en dan snel.</p>
      <div data-uh-anim="regel-slappelijn"></div>`
  },
  'bode-kruising': { geen: 'De punten staan aangewezen in de bodeplot zelf.' },
  'dig-momenten': {
    snap: `<p>Een computer kijkt niet de hele tijd, maar op <strong>losse momenten</strong>. Daartussen onthoudt hij de laatste waarde. Dat werkt net als <strong>foto’s</strong> maken van een rollende bal.</p>
      <div data-uh-anim="regel-knipper"></div>`
  },
  'dig-ruis': {
    snap: `<p><strong>Kwantisatie</strong> is een moeilijk woord voor afronden op vaste stapjes. Vergelijk een <strong>helling</strong> met een <strong>trap</strong>. Op welke hoogtes kun je staan?</p>
      <div data-uh-anim="regel-treden"></div>
      <p>Hoe meer bits een omzetter heeft, hoe kleiner de treden.</p>`
  },
  'ontw-referentie': { geen: 'De stap beschrijft wat je in de simulator doet.' },
  'ontw-aanpak': {
    snap: `<p>Waarom mag je maar <strong>één instelling tegelijk</strong> veranderen? Dat merk je meteen als je <strong>soep</strong> op smaak brengt.</p>
      <div data-uh-anim="regel-proeven"></div>
      <p>De ene kom zonder zout is je vergelijking. In het lab is dat de lijn van je eerste instelling.</p>`
  },
  vervolg: [
    { naar: '../plclab/index.html', tekst: 'Besturen met een PLC', waarom: 'Daar programmeer je de besturing van een machine.' },
    { naar: '../roboticalab/index.html', tekst: 'Robotica', waarom: 'Daar regelt elk gewricht zijn eigen stand.' }
  ]
};
