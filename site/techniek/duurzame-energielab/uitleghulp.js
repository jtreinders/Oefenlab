// Hulpteksten bij Uitleg (issue #2276, ronde 16). Sleutel: het id in `stapIds`, naast `steps` in lessen.js.
// Spaarzaam: alleen een knop bij een echt struikelpunt of bij iets verrassends. Eigen getallen, geen antwoorden van oefenvragen.
import './uitleganimaties.js';

export const HULP = {
  'zon-licht': { geen: 'De stap legt het beeld uit: het lichte en het donkere vlak.' },
  'zon-stroom': {
    meer: `<p>Hoe wordt licht eigenlijk stroom? Er draait niets in een zonnepaneel. Het werk gebeurt binnen in de cel, met elektronen.</p>
      <div data-uh-anim="duur-cel"></div>
      <p>Zolang er licht op de cel valt, gaat dit door. Daarom stopt de stroom als het donker wordt.</p>`
  },
  'zon-uren': {
    snap: `<p>kW en kWh lijken op elkaar, maar ze zeggen iets heel anders. Vergelijk het met een <strong>kraan</strong> en een <strong>emmer</strong>.</p>
      <div data-uh-anim="duur-emmer"></div>
      <p>kW is dus de straal uit de kraan. kWh is wat er aan het eind in de emmer zit.</p>`
  },
  'zon-dak': {
    snap: `<p>Waarom maakt de stand van het dak zo veel uit? De zon schijnt toch overal even fel? Probeer het met een zaklamp en een vel papier.</p>
      <div data-uh-anim="duur-zaklamp"></div>
      <p>De zon staat elk uur en elk seizoen ergens anders. De beste stand is dus een gemiddelde over het hele jaar.</p>`
  },
  'zon-oost': { geen: 'Een vergelijkingsopdracht. De uitleg staat bij de vorige stap.' },
  'pv-serie': {
    snap: `<p>Serie en parallel haal je makkelijk door elkaar. Denk aan twee pompjes. Zet je ze <strong>boven</strong> elkaar of <strong>naast</strong> elkaar?</p>
      <div data-uh-anim="duur-watertrap"></div>
      <p>Bij panelen gaat het net zo: serie telt de spanning op, parallel telt de stroom op.</p>`,
    voorkennis: [{ naar: '../../natuurkunde/schakelingenlab/schakelingenlab.html', tekst: 'Schakelingen bouwen', waarom: 'Bouw zelf een serie- en een parallelschakeling en meet.' }]
  },
  'pv-bypass': {
    snap: `<p>Hoe kan één donker stukje de rest tegenhouden? In serie moet alle stroom door elke cel. Dat is als een weg met één rijstrook.</p>
      <div data-uh-anim="duur-omleiding"></div>
      <p>De bypassdiode is de omleiding. Die slaat alleen het donkere stuk over.</p>`
  },
  'pv-mppt': {
    snap: `<p>De omvormer zoekt het grootste vermogen. Dat is spanning <strong>keer</strong> stroom. Een vermenigvuldiging kun je tekenen als een rechthoek.</p>
      <div data-uh-anim="duur-rechthoek"></div>
      <p>De omvormer zoekt dus steeds opnieuw het punt met de grootste rechthoek onder de lijn.</p>`
  },
  'wind-rotor': {
    snap: `<p>Twee keer zo breed, en toch vier keer zo veel? Dat merk je ook als je een grote <strong>pizza</strong> bestelt.</p>
      <div data-uh-anim="duur-pizza"></div>
      <p>De wieken vegen ook een cirkel. Daarom telt de breedte van de rotor zo zwaar mee.</p>`
  },
  'wind-vermogen': {
    meer: `<p>Waarom haalt een molen maar een <strong>deel</strong> van het vermogen uit de wind? Dat ligt niet aan slechte techniek. Kijk naar een draaideur.</p>
      <div data-uh-anim="duur-draaideur"></div>
      <p>De Duitse natuurkundige Albert Betz rekende uit hoeveel er op zijn best uit te halen is: ongeveer 59%. Goede molens komen in de buurt van 45 tot 50%.</p>`
  },
  'wind-regelen': {
    snap: `<p>De molen heeft geen gaspedaal en de wind kun je niet zachter zetten. Je kunt wel de bladen <strong>verdraaien</strong>. Dat werkt als een stuk karton in de wind.</p>
      <div data-uh-anim="duur-karton"></div>`
  },
  'elek-anode': {
    snap: `<p>Er lopen hier twee dingen tegelijk, langs twee verschillende wegen. Volg eerst de H⁺ en daarna de elektronen (−).</p>
      <div data-uh-anim="duur-wegen"></div>
      <p>De H⁺ gaan dus dwars door het membraan. De elektronen nemen de draad buitenom.</p>`
  },
  'elek-kathode': {
    snap: `<p>Hoe kan <strong>dezelfde</strong> stroom in twintig cellen gas maken? Raakt hij dan niet op? Nee. Vergelijk het met water dat langs watermolentjes valt.</p>
      <div data-uh-anim="duur-molentjes"></div>
      <p>De stroom raakt niet op. Wel heeft elke cel zijn eigen stukje spanning nodig, zoals elk molentje zijn eigen stukje hoogte.</p>`
  },
  'elek-rendement': {
    snap: `<p>Het gas hangt af van de <strong>stroom</strong>. Waarom kost extra spanning dan energie? Vergelijk het met een bal die je op een tafel wilt krijgen.</p>
      <div data-uh-anim="duur-tafel"></div>`
  },
  'opslag-laden': { geen: 'In welke vorm elke opslag energie bewaart, is een oefenvraag.' },
  'opslag-verlies': {
    snap: `<p>Let op het woord <strong>resterende</strong>. Er gaat niet elke dag evenveel af. Het is steeds een deel van wat er nog in zit. Kijk naar een vat dat sneller afkoelt.</p>
      <div data-uh-anim="duur-etmalen"></div>`
  },
  'opslag-ontladen': { geen: 'De stap geeft de afweging zelf. Vergelijken doe je in het beeld.' },
  'systeem-uur': { geen: 'De stap legt de pijlen en lijnen in het beeld uit.' },
  'systeem-overschot': { geen: 'Wanneer er een overschot is, is een oefenvraag.' },
  'systeem-avond': {
    meer: `<p>Van dag naar nacht bewaren lukt met een accu. Lukt het ook van <strong>zomer naar winter</strong>? De getallen hieronder zijn een voorbeeld voor één huis.</p>
      <div data-uh-anim="duur-seizoen"></div>`
  },
  vervolg: [
    { naar: '../elektrische-voertuigenlab/index.html', tekst: 'Elektrische auto', waarom: 'Bekijk hoe een grote accu wordt geladen en gebruikt.' },
    { naar: '../../natuurkunde/elektriciteitsnetlab/index.html', tekst: 'Stroomnet en transformator', waarom: 'Volg de stroom van de molen naar het stopcontact.' }
  ]
};
