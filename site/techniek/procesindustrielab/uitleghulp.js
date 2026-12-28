// Hulpteksten bij Uitleg (issue #2276, ronde 16). Sleutel: het id in `stapIds`, naast `steps` in inhoud.js.
// Spaarzaam: alleen een knop bij een echt struikelpunt of bij iets verrassends. Eigen getallen, geen antwoorden van oefenvragen.
import './uitleganimaties.js';

export const HULP = {
  'dest-voeding': { geen: 'De stap loopt de genummerde onderdelen in het beeld langs.' },
  'dest-schotels': {
    snap: `<p>Eén keer koken scheidt een mengsel maar een beetje. Waarom werkt een kolom dan zo goed? Omdat er op elke schotel <strong>opnieuw</strong> wordt gekookt. Tel de gele bolletjes.</p>
      <div data-uh-anim="proces-schotels"></div>`,
    voorkennis: [{ naar: '../../scheikunde/scheidingslab.html', tekst: 'Scheidingsmethoden', waarom: 'Daar zie je destilleren met één kolf.' }]
  },
  'dest-reflux': {
    snap: `<p>Het product is klaar, en toch stuur je een deel <strong>terug</strong> de kolom in. Dat lijkt zonde. Kijk wat het onderweg doet.</p>
      <div data-uh-anim="proces-reflux"></div>
      <p>Dat terugsturen heet reflux. Zoek in het lab zelf uit wat er verandert als je meer terugstuurt.</p>`
  },
  'raff-oven': { geen: 'De stap beschrijft de weg van de olie in het beeld.' },
  'raff-kolom': {
    snap: `<p>Hoe weet elke stof waar hij de kolom uit moet? Hij gaat mee omhoog tot het voor hem te <strong>koel</strong> wordt om damp te blijven.</p>
      <div data-uh-anim="proces-lift"></div>`
  },
  'raff-producten': { geen: 'De stap is een lijst met producten.' },
  'raff-kraken': {
    snap: `<p>Destilleren, kraken, polymeriseren: drie woorden die je snel verwisselt. Bij destilleren blijven de moleculen heel. Bij de andere twee veranderen ze. Denk aan een <strong>kralensnoer</strong>.</p>
      <div data-uh-anim="proces-kralen"></div>`
  },
  'raff-kooktraject': {
    snap: `<p>Waarom kun je twee fracties niet precies scheiden? Hun kooktrajecten liggen een stuk over elkaar. Verschuif de grens en kijk wat je opvangt.</p>
      <div data-uh-anim="proces-snedes"></div>
      <p>Een scherpe grens bestaat dus niet. Je kiest wat je belangrijker vindt: veel of zuiver.</p>`
  },
  'meng-toevoer': { geen: 'De stap zegt alleen dat er evenveel in als uit gaat.' },
  'meng-roeren': {
    snap: `<p>Dat er in de afvoer <strong>dezelfde</strong> concentratie zit als in de tank, voelt raar. Je verwacht dat het mengsel onderweg verandert. Denk aan een kan limonade.</p>
      <div data-uh-anim="proces-limonade"></div>`
  },
  'meng-tijd': {
    snap: `<p>Langzamer pompen geeft meer reactietijd, terwijl de tank even groot blijft. Vergelijk de tank met een drukke museumzaal.</p>
      <div data-uh-anim="proces-museum"></div>
      <p>Dit heet de verblijftijd. Het is een gemiddelde: het ene deeltje blijft korter dan het andere.</p>`
  },
  'buis-inlaat': { geen: 'De stap beschrijft wat er in het beeld binnenkomt.' },
  'buis-verder': {
    snap: `<p>Twee dingen werken hier tegen elkaar in. Warmte maakt de reactie <strong>sneller</strong>. Te weinig stof A maakt hem <strong>langzamer</strong>. Bij een kampvuur zie je allebei.</p>
      <div data-uh-anim="proces-kampvuur"></div>`
  },
  'buis-lengte': { geen: 'Een afleesopdracht bij de uitlaat.' },
  'batch-vullen': {
    snap: `<p>Wat is het verschil tussen een batch en een doorstroomproces? Soep koken doe je in een <strong>batch</strong>.</p>
      <div data-uh-anim="proces-soep"></div>
      <p>Bij de mengreactor en de buisreactor staat de kraan juist altijd open.</p>`
  },
  'batch-reageren': { geen: 'De stap zegt alleen dat de temperatuur gelijk blijft.' },
  'batch-legen': { geen: 'Een vergelijkingsopdracht. Hulp zou de uitkomst verklappen.' },
  'cent-voeding': {
    snap: `<p>Waarom zou je een mengsel laten draaien? Zand in water zakt toch vanzelf? Dat klopt, maar het duurt lang.</p>
      <div data-uh-anim="proces-modder"></div>
      <p>In de centrifuge zitten die sterke krachten ook. Het zware deel komt tegen de wand terecht.</p>`
  },
  'cent-deeltjes': { geen: 'Wat diameter en dichtheid doen, onderzoek je zelf in Vrij proberen.' },
  'cent-schroef': {
    snap: `<p>De schroef gaat nergens heen, en toch schuift de vaste stof op. Dat werkt als in een <strong>gehaktmolen</strong>.</p>
      <div data-uh-anim="proces-schroef"></div>
      <p>In de centrifuge draait de schroef net iets anders dan de trommel. Door dat kleine verschil schuift de koek op.</p>`
  },
  'filt-druk': { geen: 'De stap noemt twee soorten filters.' },
  'filt-koek': {
    snap: `<p>Je hebt dit vast al eens gezien bij het koffiezetten. Het begint vlot en eindigt met druppelen.</p>
      <div data-uh-anim="proces-koffie"></div>
      <p>De koek helpt met tegenhouden, maar remt ook. Daarom maak je een filter op tijd schoon.</p>`
  },
  'filt-debiet': { geen: 'Een meetopdracht. Het idee staat bij de vorige stap.' },
  'krist-afkoelen': {
    snap: `<p>Waarom komt er vaste stof uit een oplossing als je hem alleen maar laat afkoelen? Denk aan heel zoete thee.</p>
      <div data-uh-anim="proces-thee"></div>
      <p>In de fabriek doet de koelmantel dit. Hij koelt de oplossing langzaam af.</p>`
  },
  'krist-entkristal': {
    snap: `<p><strong>Oververzadigd</strong> betekent: er zit meer in dan eigenlijk past. De stof wil eruit, maar heeft een plek nodig om te beginnen.</p>
      <div data-uh-anim="proces-kandij"></div>
      <p>Entkristallen geven de opgeloste stof zo'n plek. Er groeien dan minder, maar grotere kristallen.</p>`
  },
  'krist-moederloog': { geen: 'De stap legt het nieuwe woord en het gevolg zelf uit.' },
  'damp-druk': {
    snap: `<p>Kan water ook onder de 100 °C koken? Ja. Dat gebeurt hoog in de <strong>bergen</strong>.</p>
      <div data-uh-anim="proces-berg"></div>
      <p>Een lager kookpunt is ook prettig voor sap en melk. Die smaken snel verbrand als ze te heet worden.</p>`
  },
  'damp-afvoer': { geen: 'De stap wijst de twee aparte waterstromen in het beeld aan.' },
  'damp-band': {
    snap: `<p>Waarom moet de lucht warm zijn én blijven stromen? Dat weet je van een <strong>föhn</strong>.</p>
      <div data-uh-anim="proces-fohn"></div>
      <p>Kijk in het lab wat er gebeurt met vochtig product als je de lucht warmer of sneller maakt.</p>`
  },
  'gas-toevoer': { geen: 'De stap zegt alleen waar gas en water binnenkomen.' },
  'gas-pakking': {
    snap: `<p>Een pakking is een vulling van losse stukjes. Wat heb je daaraan? Laat water door een buis met <strong>knikkers</strong> lopen.</p>
      <div data-uh-anim="proces-knikkers"></div>
      <p>Hoe meer nat oppervlak, hoe meer kans dat de vieze stof uit het gas in het water komt.</p>`
  },
  'gas-boven': {
    snap: `<p>Waarom komt het schone water juist daar binnen waar het gas al bijna schoon is? Stel dat je een vieze sok spoelt in drie teilen.</p>
      <div data-uh-anim="proces-sokken"></div>`
  },
  'extr-menger': {
    snap: `<p>Je haalt een stof uit de ene vloeistof met een <strong>andere</strong> vloeistof. Die twee mogen niet mengen, zoals olie en water.</p>
      <div data-uh-anim="proces-schudfles"></div>
      <p>De menger schudt de vloeistoffen door elkaar. In de volgende stap krijgen ze rust.</p>`
  },
  'extr-lagen': { geen: 'De twee namen staan al in het filmpje bij de vorige stap.' },
  'extr-trappen': {
    snap: `<p>Evenveel oplosmiddel, en toch meer resultaat als je het <strong>verdeelt</strong>. Reken het na met het uitspoelen van een fles.</p>
      <div data-uh-anim="proces-spoelen"></div>
      <p>Een fabriek doet dit met een rij contacttrappen. In elke trap gaat er weer een deel uit.</p>`
  },
  'fabriek-peil': {
    snap: `<p>LT, LIC en een klep: dat klinkt ingewikkeld. Je hebt thuis zo'n regeling. Hij zit in de <strong>wc</strong>.</p>
      <div data-uh-anim="proces-stortbak"></div>
      <p>In de fabriek gaat er een signaal door een draad, in plaats van een stang met een vlotter.</p>`,
    voorkennis: [{ naar: '../regeltechnieklab/index.html', tekst: 'Regeltechniek', waarom: 'Daar leer je hoe een regelaar meet, vergelijkt en bijstuurt.' }]
  },
  'fabriek-buffer': { geen: 'De stap wijst de onderdelen aan. De omloop probeer je zelf.' },
  'fabriek-meten': { geen: 'De stap legt de letters bij de meters uit.' },
  'sap-pers': { geen: 'Het beeld laat zien hoe sap en pulp uit elkaar gaan.' },
  'sap-platen': {
    snap: `<p>Het koude sap moet warm worden en het hete sap moet koud worden. Laat ze elkaar dus helpen. Boven stroomt hier het hete sap, onder het koude.</p>
      <div data-uh-anim="inst-tegenstroom"></div>`
  },
  'sap-naverwarmer': {
    snap: `<p>Als de platen al zo goed werken, waarvoor is dan nog een naverwarmer nodig? Voor het <strong>laatste</strong> stukje. De getallen zijn een voorbeeld.</p>
      <div data-uh-anim="proces-aanvullen"></div>
      <p>De naverwarmer is dus klein, maar je kunt hem niet missen.</p>`
  },
  vervolg: [
    { naar: '../installatietechnieklab/index.html#wisselaar', tekst: 'Warmtewisselaars', waarom: 'Vergelijk vijf soorten warmtewisselaars.' },
    { naar: '../pompenlab/index.html', tekst: 'Pompen', waarom: 'Hoe vloeistoffen door de fabriek worden geduwd.' }
  ]
};
