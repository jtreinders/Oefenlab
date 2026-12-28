// Hulpteksten bij Uitleg (issue #2276, ronde 16). Sleutel: het id in `stapIds`, naast `les` in lesstof.js.
// Spaarzaam: alleen een knop bij een echt struikelpunt of bij iets verrassends. Eigen getallen, geen antwoorden van oefenvragen.
import './uitleganimaties.js';

export const HULP = {
  'beton-buigen': {
    snap: `<p>Hoe kan een balk tegelijk korter én langer worden? Aan een harde balk zie je dat niet. Aan een <strong>spons</strong> met strepen wel.</p>
      <div data-uh-anim="bouw-spons"></div>
      <p>Een betonnen balk doet dit ook, maar zo weinig dat je het niet ziet.</p>`
  },
  'beton-scheur': {
    snap: `<p>Beton is ijzersterk als je erop drukt. Trek je eraan, dan is het zwak. Je kent dat van een <strong>schoolkrijtje</strong>.</p>
      <div data-uh-anim="bouw-krijt"></div>
      <p>Zoek in het lab dus steeds de kant waar aan het beton getrokken wordt.</p>`
  },
  'beton-staal': {
    snap: `<p>Voorkomt het staal dat het beton scheurt? Nee. Het beton scheurt ook met staal erin. Het verschil zit in wat er <strong>daarna</strong> gebeurt.</p>
      <div data-uh-anim="bouw-chocola"></div>
      <p>Het staal neemt de trek over op de plek van de scheur.</p>`
  },
  'beton-grens': {
    meer: `<p>Dan stop je er toch gewoon extra veel staal in? Dat is juist gevaarlijk. Een constructeur wil dat een balk eerst <strong>waarschuwt</strong>.</p>
      <div data-uh-anim="bouw-waarschuwing"></div>
      <p>Daarom zoekt een constructeur een hoeveelheid staal die eerst rekt, voordat het beton stukgaat.</p>`
  },
  'vsp-voordruk': {
    snap: `<p>Waarom zou je beton al indrukken voordat er iets op staat? Pak een rij <strong>boeken</strong> op zonder dat er een valt.</p>
      <div data-uh-anim="bouw-boeken"></div>
      <p>De kabel doet hetzelfde met het beton. Hij drukt alles vooraf tegen elkaar.</p>`
  },
  'vsp-omlaag': {
    snap: `<p>De kabel trekt aan de uiteinden, en toch gaat het midden <strong>omhoog</strong>. Dat zie je ook bij een handboog.</p>
      <div data-uh-anim="bouw-handboog"></div>
      <p>De kabel ligt daarom niet in het midden van de balk, maar lager.</p>`
  },
  'vsp-last': {
    snap: `<p><strong>Decompressie</strong> betekent: de druk is op. Denk aan een voorraad druk die de kabel heeft meegegeven. Elke last haalt er iets af.</p>
      <div data-uh-anim="bouw-voorraad"></div>
      <p>Is de voorraad op, dan komt er trek in het beton. Dan kan het scheuren.</p>`
  },
  'vsp-verlies': {
    meer: `<p>Waarom zakt de kracht in de kabel, terwijl niemand hem losser draait? Dat komt vooral door het beton zelf.</p>
      <div data-uh-anim="bouw-verlies"></div>
      <p>Ook het staal geeft in de loop van de jaren een klein beetje mee.</p>`
  },
  'fund-strook': {
    snap: `<p>De last wordt niet kleiner. De grond heeft er toch minder last van. Dat werkt als <strong>sneeuwschoenen</strong>.</p>
      <div data-uh-anim="bouw-sneeuw"></div>
      <p>Een funderingsstrook doet dit met een muur. Dezelfde last staat op meer grond, dus de druk op de grond is lager.</p>`
  },
  'fund-plaat': {
    snap: `<p>Waarom helpt breder maken bij een plaat meer dan bij een strook? Tel de tegels.</p>
      <div data-uh-anim="bouw-tegels"></div>
      <p>De last wordt verdeeld over alle tegels. Meer tegels betekent minder druk op elke tegel.</p>`
  },
  'fund-paal': {
    snap: `<p>Een paal wordt op <strong>twee</strong> plekken gedragen. Je voelt ze allebei als je een stok in het zand duwt.</p>
      <div data-uh-anim="bouw-stok"></div>
      <p>Bij een heipaal heten die twee het puntdraagvermogen en de schachtwrijving.</p>`
  },
  'fund-laag': { geen: 'Een vergelijkingsopdracht. Hulp zou de uitkomst verklappen.' },
  'balk-reacties': {
    snap: `<p>Een <strong>reactie</strong> is de kracht waarmee een steun terugduwt. Je voelt hem zelf als je samen iets draagt.</p>
      <div data-uh-anim="bouw-plank"></div>
      <p>De twee steunen onder een balk zijn Sam en Noor. Samen dragen ze altijd de hele last.</p>`,
    voorkennis: [{ naar: '../../natuurkunde/hefbomen-katrollen.html', tekst: 'Hefbomen en katrollen', waarom: 'Daar oefen je met kracht en afstand.' }]
  },
  'balk-snede': {
    snap: `<p>V en M zie je niet aan een balk. Ze zitten binnenin. Je kunt ze wel <strong>voelen</strong>, als je de balk in gedachten doorzaagt.</p>
      <div data-uh-anim="bouw-snede"></div>`
  },
  'balk-doorsnede': {
    snap: `<p>Hoogte telt veel zwaarder dan breedte. Probeer het met een <strong>liniaal</strong>.</p>
      <div data-uh-anim="bouw-liniaal"></div>
      <p>Reken je het na, dan doet de hoogte drie keer mee: 2 × 2 × 2 = 8. Drie keer zo hoog geeft 3 × 3 × 3 = 27.</p>`
  },
  'balk-uitkraging': {
    snap: `<p>Een uitkraging steunt maar aan één kant. Hoe kan hij dan blijven hangen? Kijk naar een <strong>duikplank</strong>.</p>
      <div data-uh-anim="bouw-duikplank"></div>
      <p>Een balkon werkt ook zo. De muur moet het balkon dragen én tegenhouden dat het kantelt.</p>`
  },
  'vak-driehoek': {
    snap: `<p>Waarom juist driehoeken? Bouw ze na met strips en splitpennen en duw ertegen.</p>
      <div data-uh-anim="bouw-strips"></div>
      <p>Daarom zie je in bruggen, kranen en daken steeds weer driehoeken. De staven hoeven dan alleen te trekken of te duwen.</p>`
  },
  'vak-schoor': { geen: 'Wat er zonder schoor gebeurt, is een oefenvraag. De proef met strips staat bij de vorige stap.' },
  'vak-verplaatsen': { geen: 'Het beeld laat zien welke staven van kleur wisselen.' },
  'vak-knik': {
    snap: `<p>Het staal is sterk genoeg, en toch gaat het mis. Dat ligt aan de <strong>vorm</strong>. Duw maar eens op een lange liniaal.</p>
      <div data-uh-anim="bouw-knik"></div>
      <p>Dit wegbuigen heet knik. Kijk in het lab wat de lengte en de dikte van een staaf ermee doen.</p>`
  },
  'brug-ligger': { geen: 'Het buigen van een balk staat bij Beton en betonwapening uitgelegd.' },
  'brug-boog': {
    snap: `<p>Een boog duwt niet alleen omlaag, maar ook <strong>opzij</strong>. Dat merk je als je een boog van karton op tafel zet.</p>
      <div data-uh-anim="bouw-papierboog"></div>
      <p>Bij een echte boogbrug houden de rotsen of zware blokken aan de zijkant de boog op zijn plek.</p>`
  },
  'brug-vakwerk': { geen: 'Welke rand trekt en welke drukt, is een oefenvraag.' },
  'brug-hang': {
    snap: `<p>Een vlakke kabel lijkt makkelijker, maar hij trekt juist harder. Kijk naar een <strong>waslijn</strong>.</p>
      <div data-uh-anim="bouw-waslijn"></div>
      <p>Een hangbrug krijgt daarom hoge torens. Dan kan de kabel ver genoeg doorhangen.</p>`
  },
  vervolg: [
    { naar: '../hijstechnieklab/index.html', tekst: 'Kranen, takels en liften', waarom: 'Daar draagt een kraan de last, met dezelfde krachten.' },
    { naar: '../../natuurkunde/krachten/krachten-samenstellen.html', tekst: 'Krachten samenstellen', waarom: 'Oefen met krachten optellen en ontbinden.' }
  ]
};
