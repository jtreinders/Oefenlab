// Hulpteksten bij Uitleg (issue #2276, ronde 11). Sleutel: een ID uit `stapIds` naast `steps` in de modules van dit lab.
// Spaarzaam: alleen een knop bij een echt struikelpunt of bij iets verrassends. Eigen getallen, geen antwoorden van oefenvragen.
import './uitleganimaties.js';
import './hulpanimaties.js';

export const HULP = {
  aanzuigen: { geen: 'Het beeld laat zien hoe de kamer zich vult.' },
  comprimeren: { voorkennis: [{ naar: '../../natuurkunde/gaslab.html', tekst: 'Gassen en druk', waarom: 'Daar zie je wat er gebeurt als je een gas samenperst.' }],
    snap: `<p>Wat een compressor doet, kun je zelf voelen met een <strong>fietspomp</strong>.</p>
      <div data-uh-anim="pneu-fietspomp"></div>
      <p>Een compressor doet hetzelfde, maar dan met een motor in plaats van jouw arm.</p>`
  },
  afvoeren: {
    snap: `<p>Hoe kan er minder lucht uitkomen dan erin gaat? Er verdwijnt niets. Je telt <strong>liters</strong>, en samengeperste lucht heeft minder liters nodig.</p>
      <div data-uh-anim="pneu-samenpersen"></div>
      <p>Neem 4 L buitenlucht van 1 bar. Pers je die samen tot 4 bar absoluut, dan past alles in 1 L (bij dezelfde temperatuur). Het zijn nog evenveel deeltjes. Daarom rekent men in <em>vrije lucht</em>: het aantal liters dat de lucht buiten zou innemen.</p>`
  },
  'filter-afscheider': {
    snap: `<p>Druppels en waterdamp zijn allebei water, maar je haalt ze anders weg. <strong>Druppels</strong> kun je opvangen. <strong>Waterdamp</strong> is een gas. Het zweeft tussen de lucht en gaat gewoon door het filter heen.</p>
      <div data-uh-anim="pneu-damp"></div>
      <p>Je merkt pas dat er damp in de lucht zit als het afkoelt, zoals op een koud glas frisdrank. In een persluchtleiding gebeurt dat ook: verderop koelt de lucht af en ontstaan er toch druppels.</p>`
  },
  'reservoir-regelaar': { geen: 'Over het filter en de regelaar gaan oefenvragen.' },
  werkvloer: { geen: 'De stap geeft één regel over de olienevelaar.' },
  'cilinder-soorten': { geen: 'Het beeld laat het verschil zien: een veer, of lucht aan twee kanten.' },
  'twee-oppervlakken': {
    snap: `<p>Aan de stangkant kan de lucht niet overal duwen: daar zit de stang in de weg. Neem een zuiger van 50 cm² en een stang van 10 cm², bij 4 bar. Elke bar duwt met 10 N op elke cm².</p>
      <div data-uh-anim="pneu-stangkant"></div>
      <div class="tabelvak"><table><thead><tr><th>Kant</th><th>Oppervlak</th><th>Kracht</th><th>Snelheid bij 400 cm³/s</th></tr></thead><tbody>
      <tr><td>volle kant</td><td>50 cm²</td><td>2000 N</td><td>8 cm/s</td></tr>
      <tr><td>stangkant</td><td>50 − 10 = 40 cm²</td><td>1600 N</td><td>10 cm/s</td></tr></tbody></table></div>
      <p>Minder ruimte om te vullen, dus sneller vol. Maar ook minder kracht.</p>`
  },
  einddemping: { geen: 'De stap zegt al waarom de zuiger afremt.' },
  poortnummers: { geen: 'De stap noemt de nummers. Het beeld toont ze.' },
  schakelstanden: {
    snap: `<p>Het symbool lijkt twee of drie ventielen naast elkaar. Het is er <strong>één</strong>. Lees het als een schuifraampje. We nemen een ventiel dat niet in dit lab zit.</p>
      <div data-uh-anim="pneu-symbool"></div>`,
    voorkennis: [{ stap: 'poortnummers', tekst: 'Poortnummers', waarom: 'Daar staat wat de nummers betekenen.' }]
  },
  'richting-smoring': {
    snap: `<p>Een smoor-terugslagventiel bestaat uit <strong>twee wegen naast elkaar</strong>. Vergelijk het met een smal gat naast een deur.</p>
      <div data-uh-anim="pneu-deur"></div>
      <p>Het smalle gat is de smoring. De deur is de terugslagklep.</p>`
  },
  ejector: {
    snap: `<p>Hoe kun je zuigen door te <strong>blazen</strong>? Een snelle luchtstraal neemt de lucht ernaast mee. Dat voel je als er een vrachtwagen vlak langs je rijdt: de lucht wordt meegetrokken.</p>
      <div data-uh-anim="pneu-blazen"></div>
      <p>In de mengkamer gebeurt dat ook. De straal sleept lucht mee naar de uitlaat. In de kamer blijft minder lucht over, dus de druk daalt daar. De lucht uit de zuignap stroomt ernaartoe.</p>`
  },
  'vacuum-kracht': { voorkennis: [{ naar: '../../natuurkunde/druk.html', tekst: 'Druk', waarom: 'Daar leer je rekenen met druk en oppervlakte.' }],
    snap: `<p>Een zuignap trekt niet. De <strong>buitenlucht duwt</strong>.</p>
      <div data-uh-anim="pneu-zuignap"></div>
      <p>Het verschil is hier 60 kPa. Dat is 6 N op elke cm². Bij een nap van 20 cm² is de kracht 6 × 20 = 120 N.</p>`,
    meer: `<p>In de zeventiende eeuw liet Otto von Guericke in Duitsland zien hoe sterk de buitenlucht is. Hij legde twee holle halve bollen tegen elkaar en pompte de lucht eruit. Twee teams <strong>paarden</strong> kregen ze niet uit elkaar.</p>
      <div data-uh-anim="pneu-paarden"></div>
      <p>Reken maar mee. Bij een bol van 50 cm breed duwt de lucht op ongeveer 2000 cm². Met 10 N per cm² is dat 20 000 N, het gewicht van ongeveer 2000 kg. Liet hij er weer lucht in, dan vielen de helften vanzelf uit elkaar.</p>`
  },
  'vacuum-lekkage': { geen: 'De stap noemt oorzaken van lekken. Daar gaan ook oefenvragen over.' },
  'schakeling-voeding': { geen: 'De stap geeft één bouwregel.' },
  'schakeling-werkpoorten': { geen: 'De stap geeft bouwregels. Wat een kortsluiting doet, is een oefenvraag.' },
  'schakeling-meten': { geen: 'De stap zegt waar je de meter aansluit.' },
  'diagnose-bron': { geen: 'De stap geeft één regel: begin bij de bron.' },
  'diagnose-cilinder': { geen: 'Het koppelen van meting en oorzaak is precies wat je bij Oefenen doet.' },
  'diagnose-eindstand': { geen: 'Het koppelen van meting en oorzaak is precies wat je bij Oefenen doet.' },
  vervolg: [
    { naar: '../storingsdiagnoselab/index.html', tekst: 'Storingzoeken', waarom: 'Daar zoek je stap voor stap de fout in een installatie.' }
  ]
};
