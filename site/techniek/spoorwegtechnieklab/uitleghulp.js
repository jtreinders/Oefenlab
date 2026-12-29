// Hulpteksten bij Uitleg (issue #2276, ronde 11). Sleutel: het id in het vierde element van een stap in `demo` in proeven.js.
// Spaarzaam: alleen een knop bij een echt struikelpunt of bij iets verrassends. Eigen getallen, geen antwoorden van oefenvragen.
import './uitleganimaties.js';
import './hulpanimaties.js';

export const HULP = {
  'tractie-start': { geen: 'Hoe er kracht kan zijn zonder vermogen, is een oefenvraag.' },
  'tractie-snelheid': {
    snap: `<p>Meer snelheid en toch minder kracht? Het vermogen van de motor is op. Vermogen is kracht × snelheid. Blijft het vermogen gelijk, dan gaat meer snelheid ten koste van de kracht. Neem een motor van 2000 kW.</p>
      <div data-uh-anim="spoor-oppervlak"></div>
      <div class="tabelvak"><table><thead><tr><th>Snelheid</th><th>Kracht</th><th>Vermogen</th></tr></thead><tbody>
      <tr><td>10 m/s (36 km/h)</td><td>200 kN</td><td>2000 kW</td></tr><tr><td>40 m/s (144 km/h)</td><td>50 kN</td><td>2000 kW</td></tr></tbody></table></div>`
  },
  terugleveren: {
    snap: `<p>Hoe kan een motor remmen? Denk aan een <strong>dynamo</strong> die tegen je fietsband loopt. Zet je hem aan, dan trap je zwaarder. De dynamo maakt stroom, en die energie haalt hij uit jouw fiets.</p>
      <div data-uh-anim="spoor-dynamo"></div>
      <p>Een elektromotor is ook een dynamo. De rijdende trein draait hem rond. De motor maakt stroom en de trein wordt langzamer. Bij je fiets gaat de stroom naar de lamp, bij de trein terug naar de bovenleiding.</p>`
  },
  'diesel-stationair': { geen: 'De stap beschrijft wat je in het beeld ziet.' },
  'diesel-rijdt': {
    meer: `<p>Waarom die omweg via stroom? Een dieselmotor kan <strong>niet stilstaan en trekken</strong>. Onder een bepaald toerental slaat hij af. In een auto los je dat op met een koppeling en versnellingen. Bij een zware goederentrein zou zo'n koppeling enorm heet worden.</p>
      <div data-uh-anim="spoor-omweg"></div>
      <p>Een elektromotor trekt juist het hardst als hij nog stilstaat. Met een generator ertussen kan de diesel rustig draaien op een gunstig toerental, terwijl de trein nog langzaam op gang komt.</p>`
  },
  'diesel-vol': { geen: 'Een vergelijkingsopdracht. Hulp zou de uitkomst verklappen.' },
  'voeding-nederland': { geen: 'De stap geeft één getal.' },
  'voeding-meer-treinen': { geen: 'Het spanningsverlies is een oefenvraag.' },
  'voeding-25kv': {
    snap: `<p>Vermogen is spanning × stroom. Is de spanning hoog, dan heb je voor hetzelfde vermogen weinig stroom nodig. Neem een trein die 3 MW vraagt.</p>
      <div data-uh-anim="spoor-draden"></div>
      <div class="tabelvak"><table><thead><tr><th>Spanning</th><th>Stroom</th></tr></thead><tbody>
      <tr><td>1500 V</td><td>3 000 000 ÷ 1500 = 2000 A</td></tr><tr><td>25 000 V</td><td>3 000 000 ÷ 25 000 = 120 A</td></tr></tbody></table></div>
      <p>Minder stroom betekent minder warmte in de draad. Daardoor kan de draad dunner zijn.</p>`,
    voorkennis: [{ naar: '../../natuurkunde/elektriciteitsnetlab/index.html', tekst: 'Stroomnet en transformator', waarom: 'Daar zie je waarom het stroomnet ook hoge spanning gebruikt.' }]
  },
  'rem-lossen': { geen: 'De pijlen in het beeld laten de weg van de lucht zien.' },
  'rem-bedrijf': {
    snap: `<p>Dit is <strong>omgekeerd</strong> aan wat je verwacht. Bij een fiets rem je door harder te knijpen. Bij de trein rem je door druk te laten <em>zakken</em>.</p>
      <div data-uh-anim="spoor-boodschap"></div>
      <ol><li>Volle druk in de leiding betekent: remmen los.</li><li>De machinist laat lucht weg. De druk in de leiding daalt.</li>
      <li>Elke wagon merkt dat en laat lucht uit zijn eigen voorraad naar de rem gaan.</li></ol>
      <p>De leiding is dus een boodschapper. De kracht komt uit de voorraad in de wagon.</p>`
  },
  'rem-nood': {
    meer: `<p>Waarom zo omslachtig, met druk die moet zakken? Omdat het dan <strong>vanzelf goed gaat als er iets stukgaat</strong>. Kijk wat er gebeurt als een trein in tweeën breekt.</p>
      <div data-uh-anim="spoor-breuk"></div>
      <p>Had je druk nodig om te remmen, dan zou het losse deel gewoon doorrollen.</p>`
  },
  'wiel-midden': { geen: 'De stap beschrijft de beginstand.' },
  'wiel-bocht': {
    snap: `<p>Een trein heeft geen stuur. Toch volgt hij een ruime bocht vanzelf. Doe een proef met een <strong>plastic bekertje</strong>.</p>
      <div data-uh-anim="spoor-beker"></div>
      <p>Kijk nu in het lab goed naar de vorm van het loopvlak van een treinwiel. Wat heeft die met het bekertje te maken?</p>`
  },
  'wiel-glad': {
    meer: `<p>Een treinwiel raakt de rail op een plekje dat ongeveer zo groot is als de <strong>nagel van je pink</strong>. Op dat plekje rust een paar duizend kilo of meer. Op die paar plekjes moet de hele trein rijden en remmen.</p>
      <div data-uh-anim="spoor-nagel"></div>
      <p>Dat is ook een voordeel. Staal op staal rolt heel licht, dus een trein kost weinig energie. Het nadeel zie je in de herfst: geplette blaadjes maken de rail glad. Dan rijdt een trein voorzichtiger en remt hij eerder.</p>`
  },
  'draaistel-vlak': { geen: 'De stap benoemt waar de vering zit.' },
  'draaistel-oneffenheid': { geen: 'Het beeld laat zien hoe de beweging doorgaat.' },
  'draaistel-demping': { geen: 'Een meetopdracht. Hulp zou de uitkomst verklappen.' },
  'wissel-rechtdoor': { geen: 'Het beeld laat zien welke tong aanligt.' },
  'wissel-afbuigen': { geen: 'Het beeld laat de beweging van de tongen zien.' },
  'wissel-omgekeerd': { geen: 'De stap laat je dezelfde passage van de andere kant bekijken.' },
  blokbeveiliging: {
    meer: `<p>Waarom rijdt een machinist niet gewoon op zicht, zoals in een auto? Vergelijk de remweg bij 140 km/h.</p>
      <div data-uh-anim="spoor-remwegen"></div>
      <div class="tabelvak"><table><thead><tr><th></th><th>Vertraging</th><th>Remweg</th></tr></thead><tbody>
      <tr><td>auto, hard remmen</td><td>7 m/s²</td><td>ongeveer 110 m</td></tr><tr><td>trein, in dit voorbeeld</td><td>0,7 m/s²</td><td>ongeveer 1100 m</td></tr></tbody></table></div>
      <p>Ruim een kilometer! Zo ver kun je bijna nooit kijken, zeker niet in een bocht of in de mist. Als je de trein voor je ziet, is het al te laat. Daarom moet het sein het van tevoren zeggen.</p>`
  },
  atb: { geen: 'De stap zegt wat ATB bewaakt en hoe het model dat laat zien.' },
  ertms: { geen: 'De stap zegt wat de machinist in de cabine ziet.' },
  'rem-lang': {
    snap: `<p>Waarom heeft een trein zo weinig grip? Vergelijk hoe een <strong>rubberen band</strong> en een <strong>stalen wiel</strong> de grond raken. Staal op staal geeft minder wrijving dan rubber op droog asfalt.</p>
      <div data-uh-anim="spoor-munt"></div>`
  },
  'rem-blad': {
    snap: `<p>Waarom is harder remmen niet altijd beter? Probeer eens hard te remmen met je <strong>schoenen</strong> op een gladde vloer. Zodra je glijdt, kun je minder goed afzetten tegen de vloer.</p>
      <div data-uh-anim="spoor-sokken"></div>`
  },
  'rem-glij': {
    snap: `<p>De beveiliging laat de rem los om beter te remmen. Dat klinkt gek. Kijk wat het wiel doet. Door de remdruk te verlagen kan het wiel weer gaan rollen.</p>
      <div data-uh-anim="spoor-tikken"></div>`,
    voorkennis: [{ stap: 'rem-blad', tekst: 'Bladeren op het spoor', waarom: 'Daar zie je waardoor het wiel gaat glijden.' }]
  },
  'rem-bergaf': { geen: 'Dat bergaf remmen moeilijker is, weten leerlingen van het fietsen.' },
  vervolg: [
    { naar: '../elektromotorlab/index.html', tekst: 'Elektromotoren', waarom: 'Hier kijk je hoe een motor van binnen werkt.' },
    { naar: '../pneumatieklab/index.html', tekst: 'Perslucht en pneumatiek', waarom: 'Hier zie je hoe lucht een cilinder laat bewegen.' }
  ]
};
