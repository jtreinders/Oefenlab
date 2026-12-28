// Hulpteksten bij Uitleg (issue #2276, ronde 10). Sleutel: de id van de stap in WALK in index.html.
// Spaarzaam: alleen een knop bij een echt struikelpunt of bij iets verrassends. Eigen getallen, geen antwoorden van oefenvragen.
// De getallen worden nagerekend in bronnen/tests/uitleghulp-techniek-ronde-10.test.mjs.
import './uitleganimaties.js';
import './hulpanimaties.js';

export const HULP = {
  'wat-is-plc': { geen: 'De stap benoemt ingang, programma en uitgang. Het beeld laat ze zien.' },
  'ingangen-uitgangen': { geen: 'Eén duidelijke regel: I is ingang, Q is uitgang.' },
  scan: {
    meer: `<p>Een PLC kijkt niet de hele tijd naar zijn ingangen. Hij kan een heel kort signaal van een snelle sensor dus <strong>missen</strong>.</p>
      <div data-uh-anim="plc-fotos"></div>
      <p>Voor heel korte pulsen hebben veel PLC's speciale snelle ingangen. Die wachten niet op de scan.</p>`
  },
  contactplan: { geen: 'De stap benoemt de tekens. Hoe je een sport leest, staat bij EN en OF.' },
  'maak-verbreek': {
    snap: `<p>Verwarrend: het woord verbreekcontact gaat soms over de <strong>knop</strong> en soms over het <strong>teken in het programma</strong>. Houd ze uit elkaar. Neem de deur van een machine met een verbreekschakelaar: deur dicht geeft 1.</p>
      <div data-uh-anim="plc-machinedeur"></div>
      <div class="tabelvak"><table><thead><tr><th>Wat gebeurt er?</th><th>Ingang</th><th>Contact | |</th></tr></thead><tbody>
      <tr><td>deur dicht</td><td>1</td><td>dicht: mag draaien</td></tr>
      <tr><td>deur open</td><td>0</td><td>open: stopt</td></tr>
      <tr><td>draad stuk</td><td>0</td><td>open: stopt</td></tr></tbody></table></div>
      <p>In het programma staat hier dus een gewoon maakcontact. Een kapotte draad lijkt op een open deur. De machine stopt, en dat is veilig.</p>`
  },
  aansluiten: { geen: 'De draden zijn in het beeld te volgen.' },
  'en-of': {
    snap: `<p>Zie de sport als een weg van links naar rechts. Elk contact is een ophaalbrug. Een brug die dicht is, kun je over. Een contact dat dicht is, laat stroom door.</p>
      <div data-uh-anim="plc-bruggen"></div>`
  },
  zelfhouding: {
    snap: `<p>Hoe kan een uitgang zichzelf aanhouden? Kijk in de volgorde waarin het gebeurt.</p>
      <div data-uh-anim="plc-zelfhouding"></div>
      <p>Verbreekt de stopknop de stroom, dan gaat Q0.0 uit. Dan gaat ook het contact Q0.0 open. Je moet opnieuw op start drukken.</p>`
  },
  niveauregeling: { geen: 'De stap vertelt zelf waarom er twee sensoren nodig zijn.' },
  timers: {
    snap: `<p>Waarom zit er een <strong>timer</strong> in, als je toch al twee knoppen nodig hebt? Stel dat iemand één knop vastzet, zodat hij een hand vrij heeft.</p>
      <div data-uh-anim="plc-vastgezet"></div>
      <ol><li>Die knop is altijd ingedrukt. T1 is dus allang klaar met tellen.</li>
      <li>In het programma staat van T1 een verbreekcontact. Dat gaat open zodra T1 klaar is.</li>
      <li>De tweede knop komt dan altijd te laat. De pers start niet.</li></ol>
      <p>T1 is hier dus geen wachttijd, maar een uiterste tijd.</p>`
  },
  storing: { geen: 'De stap geeft een vaste zoekvolgorde. Meer voorbeelden zouden oefenvragen verklappen.' },
  noodstop: { geen: 'De stap geeft de regel met de reden erbij.' },
  merker: { geen: 'De stap vergelijkt twee begrippen en geeft een voorbeeld.' },
  vervolg: [
    { naar: '../logische-schakelingen/index.html', tekst: 'Logische schakelingen', waarom: 'Dezelfde EN, OF en NIET, maar dan met poorten in plaats van contacten.' },
    { naar: '../pneumatieklab/index.html', tekst: 'Perslucht en pneumatiek', waarom: 'Daar zie je de kleppen en cilinders die een PLC aanstuurt.' },
    { naar: '../storingsdiagnoselab/index.html', tekst: 'Storingzoeken', waarom: 'Daar oefen je het zoeken met meten aan een hele installatie.' }
  ]
};
