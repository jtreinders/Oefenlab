// Hulpteksten bij Uitleg (issue #2276, ronde 7). Sleutel: de id van de stap in WALK in index.html.
// Spaarzaam: alleen een knop bij een echt struikelpunt of bij iets verrassends. Eigen getallen, geen antwoorden van oefenvragen.
import './uitleganimaties.js';
import './hulpanimaties.js';

export const HULP = {
  druk: {
    snap: `<p>Waar komt de oppervlakte vandaan? Een zuiger is rond. Je rekent met de <strong>straal</strong>: de helft van de diameter. Reken in centimeters, dan komt de druk uit in N/cm².</p>
      <div data-uh-anim="hydr-cirkel"></div>
      <p>Neem een zuiger van 20 mm. De straal is 1 cm.</p>
      <p class="uh-som">A = π × 1 × 1 = 3,14 cm² &nbsp;·&nbsp; p = 314 : 3,14 = 100 N/cm² = 10 bar</p>`
  },
  pascal: {
    snap: `<p>De druk is aan beide kanten gelijk, maar de <strong>kracht</strong> niet. Dat lijkt gek. Druk is de kracht op <em>één</em> cm². Verdeel de zuigers dus eens in vakjes van 1 cm² en tel ze.</p>
      <div data-uh-anim="hydr-vakjes"></div>`,
    voorkennis: [{ naar: '../../natuurkunde/druk.html', tekst: 'Druk', waarom: 'Daar oefen je met kracht per oppervlakte.' }]
  },
  'kracht-maal-weg': {
    snap: `<p>Waarom gaat de grote zuiger maar zo'n klein stukje omhoog? Volg de olie die je wegduwt.</p>
      <div data-uh-anim="hydr-olieblok"></div>
      <p>De kracht is hier 10 keer zo groot en de weg 10 keer zo klein.</p>`
  },
  systeem: { geen: 'De stap benoemt de onderdelen. De namen staan in het beeld.' },
  stuurventiel: { geen: 'Met de knoppen in deze stap bekijk je elke stand van binnen.' },
  'last-bepaalt-druk': {
    snap: `<p>Een pomp die geen druk maakt? Denk aan een spuit met water. Zolang het water weg kan, voel je bijna niets. De druk komt pas als er iets <strong>tegenhoudt</strong>.</p>
      <div data-uh-anim="hydr-spuit"></div>`
  },
  overdrukventiel: { geen: 'Met de knoppen in deze stap zie je het ventiel dichtblijven en opengaan.' },
  'debiet-snelheid': {
    snap: `<p>De formule is kort, de eenheden zijn lastig. Zet alles eerst om naar cm en seconden. Neem 12 L/min en een zuiger van 40 cm².</p>
      <div data-uh-anim="hydr-laag"></div>
      <ol><li>12 L is 12.000 cm³. Per seconde is dat 12.000 : 60 = 200 cm³.</li>
      <li>v = 200 : 40 = 5 cm/s.</li></ol>
      <p>Elke seconde komt er dus een laag olie van 5 cm onder de zuiger bij.</p>`
  },
  vermogen: {
    meer: `<p>Waar komt die <strong>600</strong> vandaan? Reken eens uit wat 1 bar en 1 L/min samen geven.</p>
      <ol><li>1 bar = 100.000 Pa.</li><li>1 L/min = 0,001 m³ : 60 s = 1/60.000 m³/s.</li>
      <li>P = 100.000 : 60.000 = 1,67 W.</li></ol>
      <p>In een kilowatt past dat 1000 : 1,67 = 600 keer. In die 600 zit dus alleen het omrekenen van eenheden.</p>`
  },
  'schema-lezen': { geen: 'De stap benoemt symbolen. Ze staan ook in de tabel onder Samengevat.' },

  vervolg: [
    { naar: '../pompenlab/index.html#tandwielpomp/uitleg', tekst: 'Pompen: tandwielpomp', waarom: 'Hier zie je van binnen hoe de pomp van het hefplatform werkt.' },
    { naar: '../pneumatieklab/index.html', tekst: 'Perslucht en pneumatiek', waarom: 'Hetzelfde idee met lucht in plaats van olie.' }
  ]
};
