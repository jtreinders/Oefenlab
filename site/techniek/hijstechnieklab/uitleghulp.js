// Hulpteksten bij Uitleg (issue #2276, ronde 7). Sleutel: het vijfde element (id) van een stap in `examples` in content.js.
// Spaarzaam: alleen een knop bij een echt struikelpunt of bij iets verrassends. Eigen getallen, geen antwoorden van oefenvragen.
import './uitleganimaties.js';
import './hulpanimaties.js';

export const HULP = {
  'last-dichtbij': { geen: 'De stap benoemt de kracht en de arm. Wat de arm doet, staat bij de volgende stap.' },
  'loopkat-buiten': {
    snap: `<p>De last wordt niet zwaarder. Toch krijgt de kraan het zwaarder. Dat voel je ook met een tas in je hand. Vlak bij je lichaam houd je hem lang vast, met gestrekte arm maar even.</p>
      <div data-uh-anim="hijs-tas"></div>`,
    voorkennis: [{ naar: '../../natuurkunde/hefbomen-katrollen.html', tekst: 'Hefbomen en katrollen', waarom: 'Daar oefen je kracht × arm met een gewone hefboom.' }]
  },
  'haak-hoger': { geen: 'De stap laat één ding zien: de arm verandert niet.' },
  'weinig-contragewicht': {
    snap: `<p><strong>Gewogen gemiddelde</strong> betekent: een zware massa telt vaker mee. Neem 1 ton op 6 m en 3 ton op 2 m van de mast.</p>
      <div data-uh-anim="hijs-plank"></div>
      <p class="uh-som">(1 × 6 + 3 × 2) ÷ (1 + 3) = 12 ÷ 4 = 3 m</p>
      <p>Het zwaartepunt ligt op 3 m. Dat is dichter bij de 3 ton dan bij de 1 ton. Een zware massa trekt Z dus naar zich toe.</p>`
  },
  'meer-contragewicht': { geen: 'Het beeld toont het verschuivende zwaartepunt en de meetwaarden de steunkrachten.' },
  lastdiagram: {
    snap: `<p>Een kraan kan op <strong>twee</strong> manieren falen. Hij kan <strong>omvallen</strong>: daartegen helpt ballast. En de giek kan te ver <strong>buigen</strong>: daartegen helpt ballast niet.</p>
      <div data-uh-anim="hijs-boekenplank"></div>
      <p>Denk aan een boekenplank. Extra schroeven in de muur houden de plank vast. Maar met te veel boeken op het uiteinde buigt de plank zelf nog steeds door.</p>`
  },

  bereik: {
    snap: `<p>De giek is 18 m lang, maar de last hangt minder dan 18 m van de kraan. Het <strong>bereik</strong> is alleen het stuk over de grond. Je kunt het zien als een schaduw.</p>
      <div data-uh-anim="hijs-schaduw"></div>`,
    voorkennis: [{ naar: '../../wiskunde/goniometrielab.html', tekst: 'Sinus, cosinus, tangens', waarom: 'Daar oefen je met de cosinus in een rechthoekige driehoek.' }]
  },
  'giek-uitschuiven': { geen: 'Bereik en lastmoment zijn hiervoor al uitgelegd.' },
  'giek-steiler': { geen: 'De animatie bij Meet het bereik laat dit al zien.' },
  'stempels-rand': { geen: 'De stap is een begintoestand om vanaf te vergelijken.' },
  'stempels-in': { geen: 'Het beeld toont de kantellijn en Z. Meer uitleg zou een oefenvraag verklappen.' },
  'stempels-breed': { geen: 'De twee grenzen (omvallen en buigen) staan uitgelegd bij Lees het lastdiagram.' },

  'een-kabeldeel': { geen: 'Het eenvoudigste geval: de kracht blijft gelijk.' },
  'vier-kabeldelen': { geen: 'Het beeld kleurt de dragende delen. De weg van de kabel komt bij de volgende stap.' },
  'halve-meter-hoger': {
    snap: `<p>Waarom trek je zoveel meer kabel dan de last omhoog gaat? Kijk naar een takel met <strong>drie</strong> dragende delen. Elk deel moet korter worden, want anders blijft er een deel slap hangen.</p>
      <div data-uh-anim="hijs-kabels"></div>`
  },
  'ideale-takel': { geen: 'De stap wijst de dragende kabeldelen aan.' },
  rendement: {
    snap: `<p>Moet je delen of vermenigvuldigen met het rendement? Vraag je af: moet ik er <strong>meer</strong> in stoppen dan eruit komt? Ja, altijd.</p>
      <div data-uh-anim="hijs-blokjes"></div>
      <p>De last krijgt er 300 J bij. Dat is 75% van wat jij erin stopt.</p>
      <p class="uh-som">300 ÷ 0,75 = 400 J. Dus 300 J voor de last en 100 J warmte.</p>`
  },
  'lijnen-vergelijken': { geen: 'De stap leest een grafiek af. De legenda staat eronder.' },

  'laag-1': { geen: 'De stap geeft één regel. De volgende stap laat zien wat de straal doet.' },
  'laag-5': {
    snap: `<p>Op laag 5 zit er meer kabel op de trommel. De trommel is dan dikker, net als een volle wc-rol. Let op twee dingen: hoeveel er per rondje bij komt en hoe lang de arm is.</p>
      <div data-uh-anim="hijs-wcrol"></div>`
  },
  'lijnen-lier': { geen: 'De stap leest een grafiek af.' },
  'weinig-vertraging': { geen: 'Het lastblok blijft staan: dat zie je in het beeld.' },
  'grotere-verhouding': { geen: 'Hoe een overbrenging koppel wint, staat in het lab Overbrengingen.' },
  'snelheid-lier': { geen: 'Twee verbanden die je met de meetwaarden kunt controleren.' },

  klimtandwiel: { geen: 'De stap benoemt de onderdelen van de bouwlift.' },
  'snelheid-lift': { geen: 'De grafiek volgt precies de beweging in het beeld.' },
  'dalen-bouwlift': { geen: 'De meetwaarden tonen de warmte.' },
  'even-zwaar': {
    snap: `<p>De kooi gaat omhoog. Dat kost toch energie? Ja, maar het tegengewicht gaat <strong>even ver omlaag</strong> en geeft precies zoveel terug.</p>
      <div data-uh-anim="hijs-ruil"></div>
      <p>Neem links en rechts 500 kg en een rit van 4 m. De kooi krijgt er 500 × 9,81 × 4 = 19.620 J bij. Het tegengewicht raakt 19.620 J kwijt. Samen is dat nul. De motor hoeft alleen op gang te brengen en de verliezen aan te vullen.</p>`
  },
  'meer-belading': { geen: 'De motor tilt het verschil in gewicht. Dat volgt uit de vorige stap.' },
  terugleveren: {
    meer: `<p>Een lift kan ook stroom terugleveren terwijl hij <strong>omhoog</strong> gaat. Dat gebeurt als de kooi bijna leeg is.</p>
      <div data-uh-anim="hijs-leeg"></div>
      <p>Het tegengewicht is dan zwaarder dan de kooi. Het zakt en trekt de kooi omhoog. De motor hoeft niet te tillen, maar moet afremmen. Hij werkt dan als dynamo.</p>
      <p>Probeer het bij <em>Vrij proberen</em>: zet de belading op 0 kg en rij naar boven. Kijk naar <em>Elektrisch teruggeleverd</em>.</p>`
  },

  vervolg: [
    { naar: '../transmissielab/index.html', tekst: 'Overbrengingen', waarom: 'Zo wint de tandwielkast van een lier koppel.' },
    { naar: '../../natuurkunde/constructielab/index.html', tekst: 'Bruggen en constructies', waarom: 'Hier zie je welke delen van een giek trekken en duwen.' }
  ]
};
