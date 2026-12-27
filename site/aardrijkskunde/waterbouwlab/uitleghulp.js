// Hulpknoppen bij Sluizen, dijken en polders (LABSTIJL §7a). snap = Ik snap het nog niet, meer = Leg me meer uit, geen = waarom er geen knop is.
// De sleutel is de id van de stap: het derde veld van een stap in inhoud.js.
import '../../gedeeld/uitleghulp.js';
import '../../biologie/hulpbeeld.js';
import './hulpbeelden.js';
const anim = n => `<div data-uh-anim="${n}"></div>`;
export const HULP = {
  'wb-laag': { geen: 'NAP wordt in de stap zelf uitgelegd en staat als stippellijn in het beeld' },
  'wb-tegenhouden': { geen: 'noemt twee onderdelen; het beeld wijst ze aan' },
  'wb-wegpompen': { geen: 'één duidelijke regel; hoe een pomp werkt staat bij Hoe gaat het water weg?' },
  'wb-verder': { geen: 'wijst de weg naar de andere onderdelen' },
  'wb-invaren': { geen: 'beschrijft het begin; het beeld laat de sluis zien' },
  'wb-deur-dicht': { geen: 'stelt een voorspelvraag; hulp zou het antwoord verklappen' },
  'wb-vullen': {
    snap: `<p>Komt er een pomp aan te pas? Nee. Denk aan twee <b>emmers met een slang</b> ertussen.</p>${anim('waterbouw-slang')}<p>De slang is de schuif in de sluis. De ene emmer is de kolk, de andere het water ernaast.</p>`
  },
  'wb-gelijk': {
    meer: `<p>Waarom trekt niemand de deur gewoon eerder open? Eén meter verschil klinkt niet als veel.</p>${anim('waterbouw-olifanten')}<p>Zolang het water niet gelijk staat, houdt het de deur dus zelf dicht.</p>`
  },
  'wb-terug': { geen: 'dezelfde stappen in de andere richting' },
  'wb-druk': {
    snap: `<p>Waarom is de blauwe driehoek onderaan breder? Je hebt het zelf wel eens gevoeld in het <b>zwembad</b>.</p>${anim('waterbouw-duik')}<p>De driehoek is dus een tekening van die druk: smal bij het oppervlak, breed bij de bodem.</p>`,
    voorkennis: [{ naar: '../../natuurkunde/druk.html', tekst: 'Druk', waarom: 'Daar leer je wat druk is.' }]
  },
  'wb-kwel': {
    snap: `<p><b>Verhang</b> is een moeilijk woord voor: hoe steil is de weg van het water? Kijk naar twee glijbanen.</p>${anim('waterbouw-glijbaan')}<p>Water onder de dijk doet hetzelfde. Bij een lange weg stroomt het langzamer.</p>`
  },
  'wb-zand': {
    snap: `<p>Een rivierdijk is vaak van stevige klei. Toch kan hij verzakken. Het gevaar zit <b>eronder</b>. Denk aan een muurtje op het strand met een plas ervoor.</p>${anim('waterbouw-tunneltje')}<p>Zo’n kanaaltje onder een dijk heet <i>piping</i>, van het Engelse woord voor pijp.</p>`
  },
  'wb-remmen': { geen: 'noemt twee maatregelen; het beeld laat zien wat ze doen' },
  'wb-lage-peil': { geen: 'beschrijft de plek; het beeld laat de hoogtes zien' },
  'wb-optellen': { geen: 'twee stromen erbij, één eraf; de som staat uitgelegd bij Vergelijk een zwaardere bui' },
  'wb-aanslaan': { geen: 'één duidelijke regel; de metingen laten in en uit zien' },
  'wb-zware-bui': {
    snap: `<p>De pompen draaien, en tóch stijgt het water. Is er iets kapot? Nee. Denk aan een <b>lekke boot</b> die je leegschept.</p>${anim('waterbouw-boot')}<p>Het lek is de regen en de kwel. Jij bent het gemaal.</p>`
  },
  'wb-veen-hoog': { geen: 'vertelt hoe het begon; het beeld laat de hoogtes zien' },
  'wb-veen-zakt': {
    snap: `<p>Hoe kan grond verdwijnen? Veen is geen zand of klei. Het zijn oude <b>plantenresten</b>. Die verteren, net als op een composthoop.</p>${anim('waterbouw-compost')}<p>Zolang veen nat blijft, komt er geen lucht bij.</p>`,
    voorkennis: [{ naar: '../hoe-nederland-ontstond/index.html', tekst: 'Hoe Nederland ontstond', waarom: 'Daar zie je hoe het veen is ontstaan.' }]
  },
  'wb-droogmakerij': {
    snap: `<p>Is de grond in een droogmakerij gezakt? Nee, die lag er altijd al: het was de <b>bodem van een meer</b>.</p>${anim('waterbouw-zwembad')}<p>De ringdijk is de rand van het bad. Het gemaal moet blijven pompen, anders loopt het weer vol.</p>`
  },
  'wb-zeeklei': { geen: 'oorzaak en gevolg staan er al in korte zinnen' },
  'wb-eb': {
    snap: `<p>Niemand hoeft de klep te bedienen. Het water doet het zelf, zoals een kat bij een <b>kattenluik</b>.</p>${anim('waterbouw-kattenluik')}<p>De kat is het water. Duwt het van binnen, dan gaat de klep open. Duwt het van buiten, dan gaat hij dicht.</p>`
  },
  'wb-vloed': { geen: 'het kattenluik bij de vorige stap laat ook vloed zien' },
  'wb-scheprad': { geen: 'het beeld laat zien hoe de schoepen het water optillen' },
  'wb-pomp': {
    snap: `<p>Hoe krijgt een draaiend wiel water omhoog? Het slingert het water weg. Dat ken je van een <b>slacentrifuge</b>.</p>${anim('waterbouw-slacentrifuge')}<p>Achter elke druppel komt een nieuwe. Zo wordt het water in de buis omhoog geduwd.</p>`,
    meer: '<p>In veel gemalen zit geen pompwiel, maar een <b>vijzel</b>: een grote schroef in een schuine goot. Draait hij, dan schuift het water tussen de bladen omhoog. Het idee is meer dan tweeduizend jaar oud en staat bekend als de schroef van Archimedes.</p>'
  },
  'wb-rooster': { geen: 'benoemt één onderdeel en zegt waarom het er is' },
  'wb-bezinken': { geen: 'één duidelijke regel; het beeld laat het slib zakken' },
  'wb-beluchting': {
    snap: `<p>Het lastige woord is <b>verblijftijd</b>: hoelang het water in de tank blijft. Denk aan een auto in de wasstraat.</p>${anim('waterbouw-wasstraat')}<p>De auto is het water, de borstels zijn de micro-organismen. Zij hebben tijd nodig om het vuil op te eten.</p>`
  },
  'wb-slib': { geen: 'legt de nieuwe woorden in de stap zelf uit' },
  vervolg: [
    { naar: '../hoogwater/index.html', tekst: 'Hoogwater', waarom: 'Kijk wat er gebeurt als een rivier te veel water krijgt.' },
    { naar: '../hoe-nederland-ontstond/index.html', tekst: 'Hoe Nederland ontstond', waarom: 'Zie waar het zand, de klei en het veen vandaan komen.' },
    { naar: '../waterbalans/index.html', tekst: 'Waterbalans en watertekort', waarom: 'Het omgekeerde probleem: te weinig water.' }
  ]
};
