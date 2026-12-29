// Hulpteksten bij Uitleg (issue #2276, ronde 10). Sleutel: de id van de stap in WALK in index.html.
// Spaarzaam: alleen een knop bij een echt struikelpunt of bij iets verrassends. Eigen getallen, geen antwoorden van oefenvragen.
// De getallen worden nagerekend in bronnen/tests/uitleghulp-techniek-ronde-10.test.mjs.
import './uitleganimaties.js';
import './hulpanimaties.js';
import './verdiepinganimaties.js';

export const HULP = {
  'wat-is-lassen': { geen: 'De stap legt vier woorden uit. Het beeld laat het smeltbad en de rups zien.' },
  stroomkring: { geen: 'De stroom is in het beeld te volgen. Over de massaklem gaat een oefenvraag.' },
  'mig-mag': { geen: 'De stap beschrijft de methode. De foto laat de toorts zien.' },
  tig: { geen: 'De stap beschrijft de methode. De foto laat de twee handen zien.' },
  elektrode: { geen: 'De stap zegt al wat de bekleding doet en waarom er geen gasfles nodig is.' },
  'plus-min': {
    snap: `<p>Waarom blijft de punt bij TIG koeler aan de <strong>−</strong>? In de boog vliegen elektronen. Waar ze op botsen, wordt het het heetst.</p>
      <div data-uh-anim="las-elektronen"></div>
      <p>Dit geldt voor TIG, waar de elektrode heel moet blijven.</p>`,
    meer: `<p>Waarom is <strong>aluminium</strong> zo lastig? Er zit altijd een dun laagje oxide op. Aluminium smelt bij 660 °C, maar dat oxide pas boven de 2000 °C.</p>
      <div data-uh-anim="las-velletje"></div>
      <p>Het metaal eronder is dus allang vloeibaar terwijl het velletje nog heel is. Zo vloeien de twee kanten niet samen.</p>
      <p>Bij wisselstroom wisselen + en − steeds. Is de elektrode even +, dan breekt de boog het oxide open. Is hij −, dan gaat de warmte het werkstuk in en koelt de punt af.</p>`
  },
  gas: { geen: 'De stap noemt per metaal welk gas je gebruikt.' },
  lasnaden: { geen: 'De stap benoemt naden en posities, met steeds een korte reden.' },
  'steken-trekken': {
    snap: `<p>Twee dingen haal je snel door elkaar: welke kant de toorts op wijst, en waarom dat iets uitmaakt. Let op het vloeibare metaal onder de boog.</p>
      <div data-uh-anim="las-houding"></div>`
  },
  'warmte-inbreng': {
    snap: `<p>De snelheid staat <strong>onder</strong> de deelstreep. Dat betekent: hoe sneller je gaat, hoe minder warmte per millimeter. Dat ken je van strijken.</p>
      <div data-uh-anim="las-strijkijzer"></div>
      <p>Met getallen: k = 0,8, U = 25 V, I = 200 A en v = 4 mm/s.</p>
      <p class="uh-som">Elke seconde: 0,8 × 25 × 200 = 4000 J<br>Per millimeter: 4000 : 4 = 1000 J = 1 kJ</p>`
  },
  boogsoorten: {
    meer: `<p>Je kunt de soort boog <strong>horen</strong>. Een kortsluitboog knettert gelijkmatig, als spek in een pan. Elke knetter is één kortsluiting: de draad raakt het bad, wordt gloeiend heet en smelt door.</p>
      <div data-uh-anim="las-druppels"></div>
      <p>Een sproeiboog sist zacht. De druppels zijn klein en raken het bad niet meer als draad. Dan is er zo veel vloeibaar metaal dat het bij lassen boven je hoofd naar beneden zou vallen.</p>`
  },
  warmtezone: { voorkennis: [{ naar: '../../natuurkunde/warmtelab/index.html', tekst: 'Warmte', waarom: 'Daar zie je hoe warmte zich door een stof verplaatst.' }],
    snap: `<p>Denk aan een pan met een ei. Het ei in het midden stolt en wordt wit. De rand van de pan wordt ook heet, maar er gebeurt iets anders. Zo is het hier ook: heet zijn is niet hetzelfde als smelten.</p>
      <div data-uh-anim="las-warmtezone"></div>
      <p>De strook is vaak maar een paar millimeter breed. Aan de buitenkant zie je hem niet goed. Daarom zaagt een onderzoeker een proefstuk door en etst het.</p>`
  },
  puntlassen: { voorkennis: [{ naar: '../../natuurkunde/schakelingen-berekenen/index.html', tekst: 'Schakelingen berekenen', waarom: 'Daar reken je met stroom, spanning en weerstand.' }],
    snap: `<p>Er loopt overal dezelfde stroom, door het koper en door de platen. Waarom smelt het dan alleen <strong>tussen</strong> de platen?</p>
      <div data-uh-anim="las-contact"></div>
      <p>Kijk naar R in de formule. Koper geleidt goed: kleine weerstand, weinig warmte. Waar de twee platen elkaar raken, is het contact het slechtst. Daar is de weerstand het grootst, dus daar ontstaat de meeste warmte.</p>
      <p>De koperen elektroden voeren ook warmte af. Vaak stroomt er koelwater doorheen.</p>`
  },
  veilig: {
    meer: `<p><strong>Lasogen</strong> voel je niet meteen. Dat maakt ze gevaarlijk. Je kijkt even in de boog en merkt niets. Pas uren later, vaak in de avond of nacht, worden je ogen rood en pijnlijk en gaan ze tranen.</p>
      <div data-uh-anim="las-lasogen"></div>
      <p>Het gebeurt ook bij mensen die er alleen naast staan. Uv-straling weerkaatst op blank metaal en lichte muren. Zet daarom een lasscherm neer en waarschuw voor je begint.</p>
      <p>Heb je klachten? Zeg het tegen je docent of begeleider en bel de huisarts.</p>`
  },
  vervolg: [
    { naar: '../../scheikunde/metalen/index.html', tekst: 'Metalen', waarom: 'Daar zie je waarom metalen oxideren en wat een legering is.' },
    { naar: '../fabricagelab/index.html', tekst: 'Gieten, vormen en 3D-printen', waarom: 'Daar smelt en stolt materiaal ook, maar dan om een vorm te maken.' }
  ]
};
