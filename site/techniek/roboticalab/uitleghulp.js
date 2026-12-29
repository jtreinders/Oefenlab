// Hulpteksten bij Uitleg (issue #2276, ronde 17). Sleutel: het id in `stapIds`, naast `steps` in lessen.js.
// Spaarzaam: alleen een knop bij een echt struikelpunt of bij iets verrassends. Eigen getallen, geen antwoorden van oefenvragen.
import './uitleganimaties.js';

export const HULP = {
  'typen-delen': {
    snap: `<p><strong>Translatie</strong> en <strong>rotatie</strong> klinken moeilijk. Je doet ze allebei als je een kast opent: de la trek je open, de deur draai je open.</p>
      <div data-uh-anim="robot-kast"></div>
      <p>In het lab zie je aan het gewricht zelf welke van de twee het is.</p>`
  },
  'typen-bereik': {
    snap: `<p>Het <strong>werkbereik</strong> is alles waar de robot bij kan zonder zelf te verplaatsen. Jij hebt er ook een. Ga maar aan tafel zitten en pak iets.</p>
      <div data-uh-anim="robot-reik"></div>`
  },
  'typen-cobot': { geen: 'Zie issue #2641: de zin over het hek en de norm wordt eerst nagekeken.' },
  'bed-voet': {
    snap: `<p>De gewrichten van een robotarm hebben gewone namen: <strong>schouder</strong> en <strong>elleboog</strong>. Doe de bewegingen maar mee met je eigen arm.</p>
      <div data-uh-anim="robot-eigenarm"></div>
      <p>De schouder en de elleboog van de robot doen hetzelfde, maar dan met motoren.</p>`
  },
  'bed-uiteinde': {
    snap: `<p>Waarom heeft een robot naast een schouder en een elleboog ook nog <strong>polsassen</strong> nodig? Til een vol glas water op en let op je pols.</p>
      <div data-uh-anim="robot-glas"></div>`
  },
  'bed-pak': { geen: 'Een doe-opdracht met de volgorde er al in.' },
  'bed-optillen': { geen: 'De stap legt zelf uit wat er anders misgaat.' },
  'dir-armdelen': {
    snap: `<p>De hoek van de elleboog meet je niet vanaf de grond, maar vanaf het <strong>eerste</strong> armdeel. Daarom tel je hoeken op. Je ziet het met een duimstok.</p>
      <div data-uh-anim="robot-duimstok"></div>`
  },
  'dir-drie': {
    snap: `<p><strong>Ontbinden</strong> betekent: één lengte verdelen over twee richtingen. Leg een stok schuin op een tegelvloer en tel de tegels.</p>
      <div data-uh-anim="robot-schaduw"></div>
      <p>De stok is hier de reikwijdte van de robot, van bovenaf gezien.</p>`,
    voorkennis: [{ naar: '../../natuurkunde/krachten/krachten-samenstellen.html', tekst: 'Krachten samenstellen', waarom: 'Daar oefen je met het verdelen van een pijl in twee richtingen.' }]
  },
  'inv-terug': {
    snap: `<p>Direct en invers gaan over dezelfde arm, maar je begint aan een andere kant. Vergelijk het met twee soorten <strong>schatkaarten</strong>.</p>
      <div data-uh-anim="robot-schat"></div>
      <p>De stappen zijn de hoeken van de gewrichten. De schat is de plek van de grijper.</p>`
  },
  'inv-controle': { geen: 'Een onderzoeksopdracht. De uitkomst zie je in het beeld.' },
  'traj-pad': {
    snap: `<p>Van A naar B kan op twee manieren. Je kunt de <strong>lijn</strong> netjes houden, of de beweging van de <strong>gewrichten</strong>. Probeer het met een krijtje op een schoolbord.</p>
      <div data-uh-anim="robot-krijt"></div>`
  },
  'traj-snelheid': {
    snap: `<p>Waarom zou een robot niet gewoon meteen op volle snelheid vertrekken? Zet er een kom <strong>soep</strong> op en je weet het.</p>
      <div data-uh-anim="robot-soep"></div>
      <p>Kijk in de grafiek: de snelheid begint bij nul en eindigt ook weer bij nul.</p>`
  },
  'grip-contact': { geen: 'De stap noemt per grijper waar hij bij past. Dat oefen je daarna.' },
  'grip-kracht': {
    snap: `<p>De bekken duwen opzij, maar het gewicht trekt omlaag. Hoe houdt een grijper dan iets vast? Klem zelf een <strong>boek</strong> tussen je handen.</p>
      <div data-uh-anim="robot-boek"></div>
      <p>De bekken van de grijper zijn jouw handen, het werkstuk is het boek.</p>`,
    voorkennis: [{ naar: '../../natuurkunde/krachten/krachten-samenstellen.html', tekst: 'Krachten samenstellen', waarom: 'Daar zie je hoe krachten elkaar opheffen.' }]
  },
  'prog-reeks': {
    snap: `<p>Een robot doet precies wat er staat. Dat klinkt handig, maar het gaat ook vaak mis. Laat hem een glas <strong>melk</strong> inschenken.</p>
      <div data-uh-anim="robot-recept"></div>
      <p>Lees je programma daarom regel voor regel, alsof je zelf de robot bent.</p>`
  },
  'prog-blokken': {
    snap: `<p>Met HERHAAL schrijf je iets één keer op en laat je het vaker gebeuren. Het programma springt daarvoor <strong>terug</strong>. Loop mee de trap op.</p>
      <div data-uh-anim="robot-herhaal"></div>`
  },
  'cel-gebieden': {
    snap: `<p>Ergens bij <strong>kunnen</strong> komen is niet hetzelfde als er <strong>mogen</strong> komen. Een hond aan een lange lijn laat het verschil zien.</p>
      <div data-uh-anim="robot-hond"></div>
      <p>De lijn is het werkbereik van de arm. Het hekje is de verboden zone.</p>`
  },
  'cel-pad': {
    snap: `<p>Je hand komt goed aan, en toch gaat het mis. Dat merk je als je met een lange <strong>ladder</strong> door een gang loopt.</p>
      <div data-uh-anim="robot-ladder"></div>
      <p>De ladder is hier de arm met alles wat eraan vastzit.</p>`
  },
  vervolg: [
    { naar: '../plclab/index.html', tekst: 'Besturen met een PLC', waarom: 'Daar programmeer je de besturing van een machine.' },
    { naar: '../productielab/index.html', tekst: 'Productielijn en kwaliteit', waarom: 'Daar werken machines samen in een productielijn.' }
  ]
};
