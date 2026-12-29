/* Hulpteksten bij Uitleg van Water (gedeeld/uitleghulp.js, regels: LABSTIJL.md, Hulpknoppen). Kort: alleen bij een echt struikelpunt. */
import './hulpbeelden.js';
const NOEMT = 'noemt en toont één ding; het beeld is genoeg';
const AFLEZEN = { naar: '../meetinstrumenten/index.html', tekst: 'Meetinstrumenten aflezen', waarom: 'Daar leer je stap voor stap een schaal aflezen.' };
export const HULP = {
  vervolg: [
    { naar: '../warmtelab/index.html', tekst: 'Warmte', waarom: 'Daar zie je wat er met de deeltjes gebeurt als je een stof verwarmt.' },
    { naar: '../../scheikunde/scheidingslab.html', tekst: 'Scheidingsmethoden', waarom: 'Daar gebruik je verdampen en condenseren om een mengsel te scheiden.' }
  ],
  'fasen-drie': { geen: 'overzicht; de fasen komen hierna één voor één' },
  'fasen-ijs': { geen: 'het vergrootglas laat het zien' }, 'fasen-water': { geen: 'het vergrootglas laat het zien' },
  'fasen-damp': {
    snap: `<p>Kijk goed naar een fluitketel die kookt. Vlak bij de tuit zie je <b>niets</b>. Een stukje verder begint het witte wolkje.</p>
<p>In dat lege stukje zit de waterdamp. Daarna koelt hij af tot druppeltjes, en die zie je wel. Er zit dus ook waterdamp in de lucht om je heen, zonder dat je het ziet.</p>
<div data-uh-anim="wt-fluitketel"></div>`
  },
  'fasen-kristal': { geen: 'het beeld laat het patroon zien' },
  'fasen-drijft': {
    meer: `<p>Leg nooit een volle glazen fles in de vriezer. Water dat bevriest, heeft <b>meer ruimte</b> nodig. De fles barst.</p>
<p>Bijna alle andere stoffen krimpen juist als ze stollen. Water is een uitzondering. Daardoor vriest een sloot van boven dicht, en kunnen vissen eronder blijven leven.</p>
<div data-uh-anim="wt-vriezer"></div>`
  },
  'neerslag-regen': { geen: NOEMT },
  'neerslag-dauw': {
    snap: `<p>Dauw valt <b>niet</b> uit de lucht, zoals regen. Het ontstaat op het gras zelf. Je kent het van een koud flesje uit de koelkast. De buitenkant wordt nat, ook al lekt het niet.</p>
<p>Het gras koelt 's nachts sterk af. De waterdamp uit de lucht wordt daar vloeibaar.</p>
<div data-uh-anim="wt-dauw"></div>`
  },
  'neerslag-sneeuw': { geen: NOEMT },
  'neerslag-hagel': {
    meer: `<p>Snijd je een grote hagelsteen door, dan zie je vaak <b>ringen</b>, zoals in een ui. Elke ring is een laag ijs die er in de wolk bij kwam.</p>
<p>Sterke wind blies de steen steeds weer omhoog. Hoe sterker die wind, hoe groter de steen kan worden voordat hij valt.</p>
<div data-uh-anim="wt-hagel"></div>`
  },
  'neerslag-rijp': { geen: 'heeft al een vergelijking met ijzel en een controlevraag' }, 'neerslag-ijzel': { geen: 'heeft al een vergelijking met rijp en een controlevraag' },
  'thermo-reservoir': { geen: NOEMT },
  'thermo-stijgbuis': {
    snap: `<p>Waarom moet dat buisje zo <b>smal</b> zijn? De vloeistof zet maar een heel klein beetje uit. In een wijde buis zou je dat niet zien.</p>
<p>Giet een theelepel water in een emmer en in een rietje. In de emmer zie je niets veranderen. In het rietje stijgt het water ver omhoog.</p>
<div data-uh-anim="wt-rietje"></div>`
  },
  'thermo-schaal': { geen: NOEMT },
  'thermo-warmer': {
    snap: `<p>Er komt <b>geen vloeistof bij</b>. Het is nog steeds dezelfde hoeveelheid. De moleculen bewegen sneller en duwen elkaar iets verder uit elkaar. Samen nemen ze meer ruimte in.</p>
<p>Er is maar één kant op: omhoog door het buisje.</p>
<div data-uh-anim="wt-uitzet"></div>`
  },
  'thermo-kouder': { geen: 'het omgekeerde van de vorige stap' }, 'thermo-andere': { geen: NOEMT },
  'thermo-bimetaal': {
    snap: `<p>Twee mensen lopen hand in hand. De een neemt grote stappen, de ander kleine. Ze kunnen elkaar niet loslaten. Dan lopen ze vanzelf een <b>bocht</b>.</p>
<p>Zo gaat het ook met de strip. Het metaal dat meer uitzet, komt aan de buitenkant van de bocht.</p>
<div data-uh-anim="wt-bocht"></div>`
  },
  'schaal-leeg': { geen: 'stelt alleen de vraag' },
  'schaal-nulpunt': {
    snap: `<p>Waarom <b>smeltend</b> ijs, en niet gewoon ijs uit de vriezer? IJs uit de vriezer kan −18 °C zijn, of −5 °C. Dat weet je niet.</p>
<p>Liggen er ijs en water door elkaar, dan is het altijd 0 °C. Zo heb je een punt waar je zeker van bent.</p>
<div data-uh-anim="wt-nul"></div>`
  },
  'schaal-honderdpunt': { geen: 'zelfde idee als bij het nulpunt' }, 'schaal-tien-delen': { geen: 'het beeld laat het zien' },
  'schaal-aflezen': {
    snap: `<p>Onder nul gaan de getallen de <b>andere kant</b> op. Begin bij de 0 en tel naar beneden. Hoe verder je komt, hoe kouder het is.</p>
<p>−12 °C is dus kouder dan −4 °C, ook al lijkt 12 een groter getal.</p>
<div data-uh-anim="wt-onder"></div>`,
    voorkennis: [AFLEZEN]
  },
  'overgang-smelten': {
    snap: `<p>Warmte <b>erbij</b> of <b>eraf</b>? Leg een ijsblokje op je hand. Het smelt en je hand wordt koud. Het ijs haalt de warmte uit je hand.</p>
<p>Voor smelten is dus warmte nodig. Andersom, bij bevriezen, moet het water juist warmte kwijt.</p>
<div data-uh-anim="wt-hand"></div>`
  },
  'overgang-stollen': { geen: 'het omgekeerde van smelten' },
  'overgang-verdampen': {
    snap: `<p>Kom je nat uit de douche, dan krijg je het koud. Het water op je huid verdampt. Daar is <b>warmte</b> voor nodig, en die komt uit je lichaam.</p>
<p>Zweten werkt ook zo. Het zweet zelf is warm, maar het verdampen koelt je af.</p>
<div data-uh-anim="wt-douche"></div>`
  },
  'overgang-condenseren': { geen: 'het omgekeerde van verdampen' }, 'overgang-rijpen': { geen: 'staat bij Neerslag met een foto' },
  'overgang-vervluchtigen': {
    snap: `<p>De stof slaat een fase <b>over</b>. Er ligt een laagje ijs op een stoep. Het vriest de hele week. Toch is het ijs na een paar dagen dunner. Er is geen water geweest.</p>
<p>Een ander woord is <b>sublimeren</b>. Dat woord kom je ook tegen.</p>
<div data-uh-anim="wt-stoep"></div>`
  },
  'overgang-vriesdrogen': {
    meer: `<p>Er zitten vaak gevriesdroogde aardbeien in muesli. Ze zijn licht en knapperig, maar hebben hun vorm gehouden. Doe je er melk bij, dan nemen ze weer vocht op.</p>
<p>Astronauten eten ook zo. Zonder water weegt voedsel veel minder. Dat scheelt brandstof bij de <b>lancering</b>.</p>
<div data-uh-anim="wt-aardbei"></div>`
  },
  'koken-verwarmen': { geen: 'begin van de proef' },
  'koken-luchtbelletjes': {
    snap: `<p>Zet een glas kraanwater een nacht op je kamer. De volgende ochtend zitten er belletjes tegen het glas. Het water heeft nooit gekookt.</p>
<p>Er zat <b>lucht</b> opgelost in het water. In warmer water kan minder lucht blijven zitten. Die komt er als belletjes uit.</p>
<div data-uh-anim="wt-nacht"></div>`
  },
  'koken-dampbellen': {
    meer: `<p>Luister eens naar een waterkoker. Vlak <b>voordat</b> het water kookt, maakt hij het meeste lawaai. Dat zijn de dampbellen die in het koelere water in elkaar klappen.</p>
<p>Kookt het water echt, dan klappen ze niet meer in. Het geluid wordt dan zachter.</p>
<div data-uh-anim="wt-waterkoker"></div>`
  },
  'koken-kookt': { geen: 'het wolkje staat uitgelegd bij Gas: waterdamp' },
  'koken-vergelijken': { geen: 'heeft al een eigen vergelijking met feedback' },
  'koken-blijft-100': {
    snap: `<p>De brander geeft warmte, maar het water wordt niet heter. Waar blijft die warmte? Die is nodig om de moleculen <b>van elkaar los te trekken</b>. Pas dan kunnen ze weg als gas.</p>
<p>Zet je de brander hoger, dan verdampt het water sneller. Het wordt niet heter.</p>
<div data-uh-anim="wt-los"></div>`
  },
  'punten-kookpunt': {
    meer: `<p>Op een hoge berg kookt water al <b>onder</b> de 100 °C. Er is daar minder lucht die op het water drukt. Boven op de Mount Everest kookt het bij ongeveer 70 °C.</p>
<p>Aardappels worden daar bijna niet gaar. In een snelkookpan is het andersom: daar is de druk juist hoger.</p>
<div data-uh-anim="wt-berg"></div>`
  },
  'punten-smeltpunt': {
    snap: `<p>Smelt ijs bij 0 °C en bevriest water ook bij 0 °C? Ja. Zie het als een deur: je kunt erdoor naar binnen en naar buiten, maar het is <b>één deur</b>.</p>
<p>Gaat er warmte bij, dan smelt het. Gaat er warmte af, dan bevriest het.</p>
<div data-uh-anim="wt-deur"></div>`
  },
  'punten-eigenschap': { geen: 'de tabel laat het zien' },
  'punten-fase': {
    snap: `<p>Teken een lijn van koud naar warm. Zet er twee streepjes op. Een verzonnen stof smelt bij 40 °C en kookt bij 120 °C:</p>
<ul><li>Links van 40: <b>vast</b>.</li><li>Tussen 40 en 120: <b>vloeibaar</b>.</li><li>Rechts van 120: <b>gas</b>.</li></ul>
<p>Bij 90 °C sta je in het midden. De stof is dus vloeibaar.</p>
<div data-uh-anim="wt-lijn"></div>`
  },
  'punten-zout': {
    snap: `<p>Bij het bevriezen gaan watermoleculen netjes in een patroon zitten. Zoutdeeltjes passen daar niet in. Ze zitten <b>in de weg</b>.</p>
<p>Het moet dan kouder worden voordat het toch lukt. Vriest het heel hard, dan helpt strooien dus niet meer.</p>
<div data-uh-anim="wt-zout"></div>`
  },
  'punten-diagram': { geen: 'het waarom van het vlakke stuk staat bij Koken' }
};
