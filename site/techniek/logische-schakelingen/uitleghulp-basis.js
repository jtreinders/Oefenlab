// Hulpteksten bij Uitleg (issue #2276, ronde 10). Sleutel: de id van de stap in WALK[1] en WALK[2] in index.html; niveau 3 staat in uitleghulp.js.
// Spaarzaam: alleen een knop bij een echt struikelpunt of bij iets verrassends. Eigen getallen, geen antwoorden van oefenvragen.
// De getallen worden nagerekend in bronnen/tests/uitleghulp-techniek-ronde-10.test.mjs.
import './uitleganimaties.js';
import './hulpanimaties.js';

/* Niveau 1 · Systeembord */
export const HULP1 = {
  'sb-hoog-laag': { geen: 'De stap spreekt twee woorden af: hoog is 1, laag is 0.' },
  'sb-invoer-uitvoer': { geen: 'De stap benoemt drie groepen. In het beeld staan ze van links naar rechts.' },
  'sb-comparator': { voorkennis: [{ naar: '../instap-elektriciteit/index.html', tekst: 'Eerste stroomkringen', waarom: 'Daar zie je wat spanning is en hoe je die meet.' }],
    snap: `<p>Een sensor geeft allerlei spanningen, maar een poort kent alleen hoog en laag. De comparator maakt er een ja of een nee van. Net als de meetlat bij een achtbaan.</p>
      <div data-uh-anim="log-meetlat"></div>`
  },
  'sb-en': { geen: 'Eén duidelijke regel, die je in het beeld ziet.' },
  'sb-of': {
    snap: `<p>In gewone taal betekent of vaak: het een of het ander, niet allebei. Bij de OF-poort mag <strong>allebei ook</strong>. Zie de ingangen als twee bruggen naast elkaar. Dicht is hoog.</p>
      <div data-uh-anim="log-of"></div>`
  },
  'sb-nor': { geen: 'De stap bouwt de NOR uit twee blokken die al bekend zijn. De tabel is een oefenvraag.' },
  'sb-geheugencel': {
    snap: `<p>Bij een poort verdwijnt de uitgang zodra je loslaat. Bij een geheugencel niet. Dat verschil ken je van huis.</p>
      <div data-uh-anim="log-bel"></div>
      <p>Druk je nog een keer op set, dan verandert er niets: de uitgang was al hoog.</p>`
  },
  'sb-teller': {
    snap: `<p>Hoe weet je welke leds branden? Doe alsof je betaalt. Van elke munt heb je er maar één.</p>
      <div data-uh-anim="log-munten"></div>
      <p>Zo hoort bij elke stand van 0 tot en met 15 precies één rijtje leds.</p>`
  },
  vervolg: [
    { naar: '../plclab/index.html', tekst: 'Besturen met een PLC', waarom: 'Dezelfde logica, maar dan in de besturing van een echte machine.' }
  ]
};

/* Niveau 2 · Booleaanse algebra (havo/vwo) */
export const HULP2 = {
  'ba-notatie': { voorkennis: [{ naar: '../../wiskunde/logica-bewijzen.html', tekst: 'Logica, verzamelingen en bewijzen', waarom: 'Daar oefen je met en, of en niet in gewone taal.' }],
    snap: `<p>De tekens lijken op rekenen, maar je rekent niet met getallen. 0 en 1 betekenen <strong>niet waar</strong> en <strong>waar</strong>.</p>
      <p>Bij · merk je geen verschil: 1·1 = 1 en 1·0 = 0, net als bij vermenigvuldigen. Bij + wel:</p>
      <p class="uh-som">1 + 1 = 1</p>
      <p>Lees het als: waar OF waar is waar. Een uitkomst 2 bestaat hier niet.</p>`
  },
  'ba-volgorde': {
    snap: `<p>De ¬ hoort alleen bij de letter of de haakjes die er <strong>direct</strong> achter staan. Neem ¬A·B + C met A = 0, B = 1 en C = 0.</p>
      <ol><li>Eerst ¬: ¬A = 1.</li><li>Dan ·: 1·1 = 1.</li><li>Dan +: 1 + 0 = 1.</li></ol>
      <p>Let op het verschil met haakjes. Neem A = 1 en B = 0:</p>
      <p class="uh-som">¬A·B = 0·0 = 0<br>¬(A·B) = ¬0 = 1</p>`
  },
  'ba-symbolen': { geen: 'De stap is een lijst met symbolen. Je kunt hem ernaast houden bij het beeld.' },
  'ba-nand-nor': {
    meer: `<p>Kun je echt <strong>alles</strong> met NAND bouwen? Dan moet je NIET, EN en OF kunnen maken. Dat gaat zo:</p>
      <div class="tabelvak"><table><thead><tr><th>Doel</th><th>Zo maak je het</th><th>NAND's</th></tr></thead><tbody>
      <tr><td>¬A</td><td>¬(A·A)</td><td>1</td></tr>
      <tr><td>A·B</td><td>NAND, en daarna NIET</td><td>2</td></tr>
      <tr><td>A + B</td><td>eerst ¬A en ¬B, dan NAND</td><td>3</td></tr></tbody></table></div>
      <p>Controleer de laatste met A = 0 en B = 0. Dan zijn ¬A en ¬B allebei 1, en geeft de NAND een 0. In elk ander geval is er minstens één 0 bij en geeft hij 1. Dat is precies OF.</p>
      <p>Handig voor een fabriek: met één soort poort op een chip kun je elke schakeling maken. Met alleen NOR lukt dat ook.</p>`
  },
  'ba-xor': {
    meer: `<p>Je gebruikt thuis misschien elke dag een XOR: de lamp bij de trap met twee schakelaars.</p>
      <div data-uh-anim="log-traplamp"></div>
      <p>Daarom kun je de lamp overal bedienen. Zet je één schakelaar om, dan verandert gelijk in verschillend of andersom. De lamp wisselt dus altijd.</p>`
  },
  'ba-de-morgan': {
    snap: `<p>Waarom verandert · in + als je de streep breekt? Zeg het in gewone taal. Twee mensen, twee stoelen.</p>
      <div data-uh-anim="log-stoelen"></div>
      <p>De fout die je vaak ziet, is ¬(S·N) = ¬S·¬N. Dat zou betekenen: Sam niet én Noor niet. Maar als alleen Sam weg is, zijn ze er ook niet allebei.</p>`
  },
  'ba-opteller': {
    snap: `<p>De carry is het onthouden dat je kent van optellen onder elkaar. Gewoon: 5 + 8 = 13, schrijf 3 op en onthoud 1. Binair is 1 + 1 = 10: schrijf 0 op en onthoud 1.</p>
      <div data-uh-anim="log-onthouden"></div>
      <p>Tel 0110 (6) en 0111 (7) op, van rechts naar links:</p>
      <div class="tabelvak"><table><thead><tr><th>Kolom</th><th>A</th><th>B</th><th>Cᵢₙ</th><th>S</th><th>Cᵤᵢₜ</th></tr></thead><tbody>
      <tr><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td></tr>
      <tr><td>2</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td></tr>
      <tr><td>4</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td></tr>
      <tr><td>8</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr></tbody></table></div>
      <p>Van onder naar boven staat bij S: 1101. Dat is 8 + 4 + 1 = 13. Elke rij is één volle opteller.</p>`
  },
  vervolg: [
    { naar: '../plclab/index.html', tekst: 'Besturen met een PLC', waarom: 'Daar worden EN, OF en NIET contacten in een programma.' },
    { naar: '../../natuurkunde/energiebanden/index.html', tekst: 'Energiebanden en halfgeleiders', waarom: 'Poorten zijn gemaakt van transistors. Daar zie je waarom een halfgeleider kan schakelen.' }
  ]
};
