/* Ademhalingslab – de onderdelen van het ademhalingsstelsel: namen en uitleg.
   De tekening zelf staat in ademhaling-plaat2.js (ADEMPLAAT2). De oude eigen tekening die hier stond,
   is opgeruimd (besluit JT 29-11-2026, #691).
   ADEMPLAAT = {D, VOLGORDE}. */
(function () {
'use strict';

var D = {
  neusholte: {naam: 'neusholte', tekst: 'Hier komt de lucht binnen als je door je neus ademt. Neushaartjes en slijm houden stof en ziekteverwekkers tegen. Trilharen bewegen het slijm naar de keelholte. De lucht wordt hier ook warmer en vochtiger. En je ruikt ermee, bijvoorbeeld brand of bedorven eten.'},
  mondholte: {naam: 'mondholte', tekst: 'Je kunt ook door je mond ademen. De lucht legt dan een kortere weg af. Ze wordt minder schoon, minder warm en minder vochtig dan als je door je neus ademt.'},
  keelholte: {naam: 'keelholte', tekst: 'De ruimte achter je neus en je mond. Hier komen lucht en voedsel samen. Lucht gaat verder naar de luchtpijp, voedsel naar de slokdarm.'},
  strottenhoofd: {naam: 'strottenhoofd', tekst: 'Het bovenste deel van de luchtpijp, van kraakbeen. Hierin zitten je stembanden. Als er lucht langs de stembanden stroomt, kun je praten en zingen.'},
  strotklepje: {naam: 'strotklepje', tekst: 'Een klepje boven het strottenhoofd. Als je slikt, gaat het strotklepje over de luchtpijp. Zo gaat het voedsel de slokdarm in en niet de luchtpijp. Gaat dat mis, dan verslik je je en moet je hoesten.'},
  luchtpijp: {naam: 'luchtpijp', tekst: 'De buis van de keelholte naar de longen. In de wand zitten stevige ringen van kraakbeen. Die houden de luchtpijp open, net als bij een stofzuigerslang. De ringen hebben de vorm van een hoefijzer: de open kant ligt tegen de slokdarm.'},
  slokdarm: {naam: 'slokdarm', tekst: 'Hoort niet bij het ademhalingsstelsel, maar bij de vertering. De slokdarm ligt achter de luchtpijp en brengt voedsel naar je maag.'},
  bronchien: {naam: 'bronchiën', tekst: 'De luchtpijp splitst zich in twee bronchiën: één naar elke long. De bronchiën vertakken zich steeds verder, net als de takken van een boom.'},
  longen: {naam: 'longen', tekst: 'Je hebt twee longen in je borstholte. Ze bestaan uit de vertakkingen van de bronchiën en heel veel longblaasjes. De linkerlong is iets kleiner: daar ligt ook het hart.'},
  longblaasjes: {naam: 'longblaasjes', tekst: 'De kleinste vertakkingen van de longen. Ze liggen als een druiventrosje bij elkaar. Om elk longblaasje ligt een netje van haarvaten. Hier vindt de gaswisseling plaats: zuurstof gaat het bloed in, koolstofdioxide gaat eruit.'},
  ribben: {naam: 'ribben', tekst: 'De ribben vormen samen met het borstbeen en de wervelkolom de borstkas. De borstkas beschermt de longen en het hart. Bij de borstademhaling gaan de ribben omhoog en naar buiten.'},
  tussenribspieren: {naam: 'tussenribspieren', tekst: 'Spieren tussen de ribben. Bij de borstademhaling trekken ze samen: de ribben gaan omhoog en naar buiten, de borstholte wordt groter en je ademt in. Ontspannen ze, dan zakken de ribben terug en adem je uit.'},
  middenrif: {naam: 'middenrif', tekst: 'Een stevige, platte pees met spieren, onder de longen. Het scheidt de borstholte van de buikholte. Bij de buikademhaling trekt het middenrif samen en wordt het platter: de borstholte wordt groter en je ademt in. Ontspant het, dan wordt het weer bol en adem je uit.'},
  ademcentrum: {naam: 'ademcentrum', tekst: 'Een deel van je hersenen (in de hersenstam). Het regelt hoe vaak en hoe diep je ademhaalt. Zit er meer koolstofdioxide in je bloed, dan stuurt het ademcentrum meer signalen naar je ademhalingsspieren. Je gaat dan sneller en dieper ademen.'},
  halsslagader: {naam: 'halsslagader', tekst: 'In de halsslagaders zitten zintuigen. Die meten hoeveel koolstofdioxide er in je bloed zit. Ze geven dat door aan je hersenen.'},
  hart: {naam: 'hart', tekst: 'Hoort bij de bloedsomloop. Het ligt tussen de longen, een beetje naar links. Het hart pompt zuurstofrijk bloed uit de longen naar al je cellen. Kijk ook bij Hart en bloedsomloop.'}
};
var VOLGORDE = ['neusholte', 'mondholte', 'keelholte', 'luchtpijp', 'slokdarm', 'bronchien', 'longen', 'longblaasjes', 'ribben', 'tussenribspieren', 'middenrif', 'ademcentrum', 'halsslagader', 'hart'];

window.ADEMPLAAT = {D: D, VOLGORDE: VOLGORDE};
})();
