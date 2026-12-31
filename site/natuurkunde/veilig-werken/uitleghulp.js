/* Hulpteksten bij Uitleg van Veilig werken en practicummateriaal (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). Kort: alleen bij een echt struikelpunt. */
import './hulpbeelden.js';
const NOEMT = 'noemt en toont één ding; het beeld is genoeg';
export const HULP = {
  'veilig-kijk': { geen: 'één duidelijke instructie' },
  'veilig-gangpad': { geen: 'één duidelijke regel; het beeld laat het zien' },
  'veilig-bescherm': {
    snap: `<p><i>Ik schrijf alleen op. Moet mijn bril dan ook op?</i> Ja. Je buurman kan ook spatten. Een druppel vliegt sneller dan jij je ogen dichtdoet.</p>
<p>Je huid kun je afspoelen. Een oog is veel kwetsbaarder. Houd de bril dus op tot <b>iedereen</b> klaar is.</p>
<div data-uh-anim="vw-bril"></div>`
  },
  'veilig-proef-nooit': {
    meer: `<p>In 1879 at de scheikundige Constantin Fahlberg een broodje. Het smaakte vreemd zoet. Hij had zijn handen niet goed gewassen na zijn werk. Zo ontdekte hij per ongeluk de zoetstof <b>sacharine</b>.</p>
<p>Hij had geluk. Er zijn ook stoffen waarvan een heel klein beetje al giftig is. Was dus altijd je handen na een practicum.</p>
<div data-uh-anim="vw-handen"></div>`
  },
  'veilig-ruiken': {
    snap: `<p>Boven een glas is de meeste damp. Hang je er met je neus boven, dan adem je veel tegelijk in.</p>
<p>Houd het glas een stukje van je af. Beweeg je hand over de opening naar je toe. Er komt nu een klein beetje damp, gemengd met lucht. Dat is genoeg om iets te ruiken.</p>
<div data-uh-anim="vw-ruiken"></div>`
  },
  'veilig-mis': {
    snap: `<p><i>Moet ik een klein foutje ook melden?</i> Ja. Een ongelukje overkomt iedereen. Wachten maakt het vaak erger: een stof blijft op je huid zitten, of iemand trapt in het glas.</p>
<p>Zeg kort drie dingen: <b>wat</b> er gebeurde, <b>waar</b>, en met <b>welke stof</b>.</p>
<div data-uh-anim="vw-melden"></div>`
  },
  'veilig-gifwijzer': {
    snap: `<p>Overgeven lijkt slim: dan is het gif eruit. Maar een bijtende stof brandt ook op de <b>terugweg</b>. De mond en de slokdarm krijgen dan twee keer schade.</p>
<div data-uh-anim="vw-terugweg"></div>`,
    meer: `<p>Zorg dat het niet zover komt. Zet schoonmaakmiddelen en medicijnen hoog en achter slot. Bewaar ze altijd in hun <b>eigen verpakking</b>. Doe ze nooit in een limonadefles: een kind ziet het verschil niet.</p>`
  },
  'middelen-waar': { geen: 'een zoekopdracht voor je eigen lokaal' },
  'middelen-oogdouche': { geen: NOEMT },
  'middelen-nooddouche': { geen: NOEMT },
  'middelen-branddeken': {
    snap: `<p>Waarom gaat vuur uit onder een deken? Vuur heeft <b>zuurstof</b> uit de lucht nodig. Zonder nieuwe zuurstof dooft het.</p>
<p>Denk aan een waxinelichtje met een glas eroverheen. Eerst brandt het nog even. Dan is er te weinig zuurstof en gaat het uit.</p>
<div data-uh-anim="vw-glas"></div>`,
    voorkennis: [{ naar: '../../scheikunde/verbranding/index.html', tekst: 'Verbranden en blussen', waarom: 'Daar zie je wat vuur nodig heeft om te branden.' }]
  },
  'middelen-brandblusser': {
    meer: `<p>Water blust brandend hout goed. Maar bij brandend vet in een pan is water <b>levensgevaarlijk</b>.</p>
<p>Water zakt door het vet naar beneden. Het vet is zo heet dat het water in één klap damp wordt. Die damp slingert het brandende vet de lucht in. Daarom moet je weten welk blusmiddel bij welke brand past.</p>
<div data-uh-anim="vw-vet"></div>`
  },
  'middelen-noodstop': { geen: NOEMT },
  'middelen-nooduitgang': { geen: NOEMT },
  'materiaal-vorm': {
    snap: `<p>Waarom kun je in smal glas preciezer meten? Giet een klein scheutje water in een brede kom. Je ziet het water bijna niet stijgen. Giet hetzelfde scheutje in een smalle buis. Het water stijgt een heel stuk.</p>
<p>In smal glas zie je een klein verschil dus veel beter.</p>
<div data-uh-anim="vw-smal"></div>`
  },
  'materiaal-maatcilinder': { geen: NOEMT },
  'materiaal-bekerglas': { geen: NOEMT },
  'materiaal-erlenmeyer': { geen: NOEMT },
  'materiaal-kookkolf': { geen: NOEMT },
  'materiaal-reageerbuis': { geen: NOEMT },
  'materiaal-bij-reageerbuis': { geen: NOEMT },
  'materiaal-neerzetten': {
    snap: `<p>De woorden lijken op elkaar. Zo houd je ze uit elkaar:</p>
<ul><li>Een <b>statief</b> is een bouwpakket. Je zet zelf drie delen in elkaar: onderaan de voet, daarin de staaf, daaraan de klem.</li>
<li>Een <b>driepoot</b> is al klaar. Je zet hem neer, zoals een krukje met drie poten.</li></ul>
<div data-uh-anim="vw-statief"></div>`
  },
  'kiezen-taak': { geen: 'één duidelijke instructie' },
  'kiezen-precies': { geen: 'het waarom staat bij Kijk naar de vorm' },
  'kiezen-driepoot': {
    snap: `<p>Wat doet dat gaasje? Zonder gaasje raakt de vlam maar één plek van het glas. Die plek wordt heet, de rest blijft koud.</p>
<p>Heet glas zet uit, koud glas niet. Het glas trekt dan aan zichzelf en kan <b>barsten</b>. Het gaasje verdeelt de warmte over de hele bodem.</p>
<div data-uh-anim="vw-gaasje"></div>`
  },
  'kiezen-reageerbuis': {
    snap: `<p>Waarom schuin en bewegen? Houd je de buis stil, dan wordt alleen de onderkant heet. Daar ontstaat opeens een grote dampbel. Die duwt de hete vloeistof er in één keer uit.</p>
<p>Door te bewegen wordt alles rustig warm. En spuit er toch iets uit, dan staat er niemand voor de opening.</p>
<div data-uh-anim="vw-buis"></div>`
  },
  'kiezen-kolf': { geen: 'één duidelijke regel; het beeld laat het zien' },
  'brander-onderdelen': {
    snap: `<p>Volg het gas. Het maakt een reis van de tafel naar de vlam:</p>
<ol><li>De gaskraan op de tafel gaat open.</li><li>Het gas stroomt door de slang.</li><li>De gasregelknop laat veel of weinig gas door.</li><li>Bij de luchtschijf komt er lucht bij.</li><li>Gas en lucht mengen zich in de schoorsteen. Bovenaan brandt de vlam.</li></ol>
<div data-uh-anim="vw-gasreis"></div>`
  },
  'brander-geel': {
    meer: `<p>Waar komt het geel vandaan? Er is te weinig zuurstof om al het gas goed te verbranden. Er blijven heel kleine <b>roetdeeltjes</b> over. Die worden zo heet dat ze geel licht geven.</p>
<p>Een kaarsvlam is om dezelfde reden geel. Houd je er iets kouds in, dan wordt het zwart van het roet.</p>
<div data-uh-anim="vw-roet"></div>`
  },
  'brander-blauw': { geen: 'één stand van de brander; het beeld laat hem zien' },
  'brander-ruisend': { geen: 'één stand van de brander; het beeld laat hem zien' },
  'brander-gas-lucht': {
    snap: `<p>Haal je gas en lucht door elkaar? Denk aan een kampvuur.</p>
<ul><li>Leg je er hout bij, dan is er meer om te branden. Zo werkt meer <b>gas</b>.</li>
<li>Blaas je erin, dan krijgt het vuur meer zuurstof en gaat het feller branden. Zo werkt meer <b>lucht</b>.</li></ul>
<div data-uh-anim="vw-kampvuur"></div>`
  },
  'brander-uit': {
    snap: `<p>Denk aan een tuinslang. Draai je alleen de sproeier dicht, dan staat er nog water in de hele slang. Raakt de slang los, dan spuit het eruit.</p>
<p>Met gas is dat gevaarlijk. Daarom begin je bij de tafel, waar het gas vandaan komt.</p>
<div data-uh-anim="vw-tuinslang"></div>`
  },
  vervolg: [
    { naar: '../meetinstrumenten/index.html', tekst: 'Meetinstrumenten aflezen', waarom: 'Je kent de maatcilinder nu. Daar leer je hem precies aflezen.' },
    { naar: '../../scheikunde/scheidingslab.html', tekst: 'Scheidingsmethoden', waarom: 'Daar gebruik je het practicummateriaal om mengsels te scheiden.' }
  ]
};
