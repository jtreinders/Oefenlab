// Hulpteksten bij Uitleg (issue #2276, ronde 10). Sleutel: de id van de stap in WALK in index.html.
// Spaarzaam: alleen een knop bij een echt struikelpunt of bij iets verrassends. Eigen getallen, geen antwoorden van oefenvragen.
// De getallen worden nagerekend in bronnen/tests/uitleghulp-techniek-ronde-10.test.mjs.
import './uitleganimaties.js';
import './hulpanimaties.js';

export const HULP = {
  'omhoog-pompen': { geen: 'De stap geeft zelf al een vergelijking: water omhoog pompen.' },
  koudemiddel: { geen: 'De stap noemt vier namen. Elk onderdeel krijgt hierna een eigen stap.' },
  verdamper: {
    snap: `<p>Hoe kan ijskoude lucht iets verwarmen? Het gaat er niet om of iets koud <strong>voelt</strong>. Het gaat om het verschil: warmte stroomt naar wat nog kouder is.</p>
      <div data-uh-anim="wp-blikje"></div>`
  },
  compressor: {
    snap: `<p>De damp uit de verdamper is kouder dan het water van de verwarming. Zo stroomt er geen warmte naar het huis. Eerst moet de damp heter worden. Dat doet samenpersen, net als in een fietspomp.</p>
      <div data-uh-anim="wp-damppomp"></div>`
  },
  condensor: { geen: 'De stap zegt al waar de warmte vandaan komt; hoeveel het is, volgt bij de energiebalans.' },
  expansieventiel: {
    snap: `<p>Hoe wordt een warme vloeistof ineens koud, zonder koelkast? Je hebt het zelf gevoeld bij een spuitbus.</p>
      <div data-uh-anim="wp-spuitbus"></div>
      <p>De warmte verdwijnt dus niet. Ze zit nu in de damp.</p>`
  },
  'druk-kookpunt': {
    snap: `<p>Hetzelfde koudemiddel verdampt bij kou én condenseert bij warmte. Dat lijkt gek. De druk maakt het verschil. Lees de tabel voor propaan.</p>
      <div data-uh-anim="wp-kookpunt"></div>
      <div class="tabelvak"><table><thead><tr><th>Waar</th><th>Druk</th><th>Kookpunt</th></tr></thead><tbody>
      <tr><td>verdamper</td><td>3,5 bar</td><td>−10 °C</td></tr>
      <tr><td>condensor</td><td>13,7 bar</td><td>40 °C</td></tr></tbody></table></div>
      <p>Is het buiten 0 °C, dan is dat warmer dan −10 °C. Het propaan kookt. Is het water 35 °C, dan is dat kouder dan 40 °C. Het propaan condenseert.</p>`,
    voorkennis: [{ naar: '../stoomlab/index.html#uitleg', tekst: 'Stoom en warmte: Druk en kookpunt (stap 3)', waarom: 'Daar zie je met een dampbel waarom meer druk het kookpunt hoger maakt.' }]
  },
  oververhitting: { geen: 'De stap legt bij beide woorden zelf al uit waarom het nodig is.' },
  energiebalans: {
    snap: `<p>Meer warmte eruit dan stroom erin: is dat niet valsspelen? Nee. Tel alle energie mee die binnenkomt, ook die van buiten.</p>
      <div data-uh-anim="wp-blokjes"></div>
      <p>De stroom is alleen nodig om de warmte van buiten te verplaatsen.</p>`
  },
  cop: { geen: 'De stap geeft al een voorbeeld met getallen. De blokjes bij De energiebalans laten hetzelfde zien.' },
  temperatuurverschil: {
    snap: `<p>Vergelijk het met een emmer water naar boven brengen. Hoe hoger je moet, hoe meer het kost.</p>
      <div data-uh-anim="wp-emmer"></div>
      <p>Met de formule, bij 7 °C buiten (280 K):</p>
      <p class="uh-som">water 37 °C: 310 : 30 = 10,3<br>water 57 °C: 330 : 50 = 6,6</p>
      <p>Dit zijn de hoogst haalbare waarden. Een echte warmtepomp haalt minder.</p>`
  },
  'koelkast-airco': { geen: 'Dezelfde kringloop met een andere nuttige kant. Meer uitleg zou oefenvragen verklappen.' },
  omdraaien: { geen: 'Met de knoppen bij de doorsnede vergelijk je zelf de twee klepstanden.' },
  veilig: { geen: 'De stap noemt drie duidelijke regels met de reden erbij.' },
  vervolg: [
    { naar: '../stoomlab/index.html', tekst: 'Stoom en warmte', waarom: 'Een warmtemotor is een warmtepomp achterstevoren: warmte erin, arbeid eruit.' },
    { naar: '../installatietechnieklab/index.html', tekst: 'Installaties in huis', waarom: 'Daar zie je de verwarming waar de warmtepomp op aangesloten zit.' }
  ]
};
