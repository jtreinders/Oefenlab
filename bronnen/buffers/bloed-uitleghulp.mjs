/* Buffer in je bloed — hulpteksten bij de uitlegstappen (uitrol #2275, regels in LABSTIJL.md §7a).
   Sleutel = de vaste stap-ID uit STAPPEN in bloed-uitleg.mjs. De knoppen komen uit gedeeld/uitleghulp.js. */
import {zwembadAnimatie} from './zwembad.mjs';

/* Animatie bij Een nieuw evenwicht (issue #2266). De getallen komen uit bloed-evenwicht.mjs. */
zwembadAnimatie('zwembad');

export const HULP={
  'bl-buffer': {
    snap: `<p>CO₂ heeft geen H-atoom. Hoe kan het dan een zuur zijn? Het reageert eerst met water. Samen vormen ze H₂CO₃, en dat kan wel een H⁺ afstaan. In de vergelijking zijn die twee stappen samengenomen.</p>
<p>Zo lees je hem:</p>
<ul><li>links het zuur: CO₂, met hulp van water;</li><li>rechts de base: HCO₃⁻, wat overblijft als H⁺ weg is;</li><li>H₃O⁺ is de H⁺, opgevangen door water.</li></ul>
<p>Je kent het van bruiswater. Dat is water met veel CO₂ erin, en het smaakt een beetje zuur.</p>`,
    meer: `<p>Er is iets vreemds aan deze buffer. Er zit 20 keer zoveel base in als zuur. Een gewone buffer werkt dan slecht, want het zuur is snel op. Toch werkt deze goed. Dat komt doordat je lichaam beide kanten kan bijregelen.</p>
<ul><li>Je longen regelen de CO₂. Diep en snel ademen haalt het zuur weg, binnen enkele minuten.</li><li>Je nieren regelen het HCO₃⁻. Dat duurt uren tot dagen.</li></ul>
<p>Een bekerglas heeft geen longen. Daarom is een buffer in je lichaam meer dan een mengsel van twee stoffen.</p>`,
    voorkennis: [{ naar: './index.html?tab=uitleg', tekst: 'Buffers', waarom: 'De uitleg daar begint met een gewoon zuur en zijn base.' }]
  },
  'bl-k': {
    snap: `<p>Zie de breuk als een recept dat altijd op hetzelfde getal uitkomt. Vul de waarden van de vorige stap in, allemaal in mol/L:</p>
<ol><li>[H₃O⁺] = 4,0 × 10⁻⁸ (dat hoort bij pH 7,40)</li><li>[HCO₃⁻] = 0,024</li><li>[CO₂*] = 0,0012</li></ol>
<p class="uh-som">4,0 × 10⁻⁸ × 0,024 / 0,0012 = 8,0 × 10⁻⁷</p>
<p>In de stap staat 7,9. Het verschil komt door het afronden van de pH.</p>
<p>Let op de eenheid. Gebruik je mmol/L bij het ene deeltje, doe dat dan ook bij het andere. Water staat er niet in: daarvan is zoveel dat de hoeveelheid niet merkbaar verandert.</p>`,
    meer: `<p>Waarom staat er een streepje bij K′z? Echt H₂CO₃ is een vrij sterk zwak zuur, sterker dan azijnzuur. Maar er is heel weinig van. Van de honderden CO₂-moleculen in water is er steeds maar ongeveer één H₂CO₃.</p>
<p>Je kunt ze in een meting niet goed uit elkaar houden. Daarom telt men ze samen op als CO₂*. De constante die je dan krijgt, is veel kleiner dan de echte Kz van H₂CO₃. Hij heet schijnbaar. Voor het rekenen maakt dat niets uit, zolang je overal CO₂* gebruikt.</p>
<p>De waarde hier hoort bij 37 °C.</p>`,
    voorkennis: [{ naar: '../evenwicht/index.html', tekst: 'Chemisch evenwicht', waarom: 'Daar staat hoe je een evenwichtsvoorwaarde opstelt.' }]
  },
  'bl-erbij': {
    snap: `<p>Q en K gebruiken dezelfde breuk. Het verschil zit in het moment. Q mag je altijd uitrekenen. Alleen bij evenwicht is Q gelijk aan K.</p>
<p>Een verzonnen voorbeeld met kleine getallen:</p>
<ul><li>Eerst is de teller 12 en de noemer 3. De breuk is 4. Dat is K.</li><li>Er komt 3 bij de noemer. Die wordt 6. De breuk is nu 12 / 6 = 2.</li></ul>
<p>De teller is op dat moment nog niet veranderd. De stof is er net bij, en er is nog niets gereageerd. Het is een foto van vlak na het toevoegen.</p>`,
    meer: `<p>In water stelt dit evenwicht zich vrij langzaam in, in seconden. Dat is te langzaam voor je bloed. Een rode bloedcel is in minder dan een seconde door een haarvat.</p>
<p>Daarom zit er in rode bloedcellen een enzym: koolzuuranhydrase. Het is een van de snelste enzymen die we kennen. Eén molecuul verwerkt tot een miljoen CO₂-moleculen per seconde.</p>
<p>Een enzym verandert de waarde van K niet. Het zorgt alleen dat Q sneller weer gelijk is aan K.</p>`,
    voorkennis: [{ stap: 'bl-k', tekst: 'Stap: De evenwichtsvoorwaarde', waarom: 'Daar staat de breuk waar het om gaat.' }]
  },
  'bl-nieuw': {
    snap: `<p>Per omgezet CO₂ ontstaat één H₃O⁺ en één HCO₃⁻. Van allebei komt er dus <b>evenveel</b> bij. Waarom verandert de een dan zo sterk en de ander niet?</p>
<p>Kijk wat er al was, in mmol/L:</p>
<div class="tabelvak"><table><thead><tr><th>deeltje</th><th>was</th><th>erbij</th></tr></thead><tbody>
<tr><td>HCO₃⁻</td><td>24</td><td>0,00033</td></tr><tr><td>H₃O⁺</td><td>0,00004</td><td>0,00033</td></tr></tbody></table></div>
<p>Een druppel in een vol zwembad merk je niet. Dezelfde druppel in een bijna leeg glaasje wel. Het zwembad is HCO₃⁻, het glaasje is H₃O⁺.</p>
<div data-uh-anim="zwembad"></div>`,
    meer: `<p>Precies genomen komt er iets meer HCO₃⁻ bij dan H₃O⁺. Een deel van het nieuwe H₃O⁺ reageert namelijk meteen met OH⁻. Op 24 mmol/L maakt dat niets uit.</p>
<p>Een buffer kan zijn eigen zuur niet goed opvangen. Voeg je CO₂ toe, dan voeg je juist het zuur van deze buffer toe. Daarom daalt de pH in dit model zo sterk.</p>
<p>In echt bloed zijn er meer buffers. De belangrijkste is hemoglobine. Het heeft zijgroepen die H⁺ kunnen opnemen. En er is een slim samenspel: hemoglobine dat zijn zuurstof heeft afgegeven, neemt H⁺ beter op dan hemoglobine met zuurstof. Precies in de spier, waar CO₂ erbij komt, is er dus de meeste ruimte voor H⁺.</p>`,
    voorkennis: [{ stap: 'bl-erbij', tekst: 'Stap: Er komt CO₂ bij', waarom: 'Daar staat waarom het evenwicht verstoord is.' }]
  },
  'bl-gelijk': {
    snap: `<p>Hoe kan de uitkomst gelijk blijven als twee van de drie getallen veranderen? Kijk met welke factor ze veranderen.</p>
<ul><li>De noemer CO₂* gaat van 1,2 naar 11,2 mmol/L. Dat is 9,3 keer zoveel.</li><li>In de teller blijft HCO₃⁻ ongeveer gelijk.</li><li>H₃O⁺ wordt ook 9,3 keer zoveel.</li></ul>
<p>Boven en onder de streep staat dezelfde factor. Die valt weg.</p>
<p>K′z is dus geen gevolg, maar een voorwaarde. De concentraties schuiven net zo lang tot de breuk weer klopt.</p>`,
    meer: `<p>Je kunt het evenwicht ook de andere kant op duwen. Adem je lang heel snel en diep, bijvoorbeeld door paniek, dan verlies je te veel CO₂. Het evenwicht schuift naar links en H₃O⁺ wordt verbruikt. De pH van je bloed stijgt. Je krijgt tintelende vingers en wordt duizelig. Rustig ademen helpt: het CO₂-gehalte herstelt zich.</p>
<p>Bij sommige ziekten maakt het lichaam juist te veel zuur. Dan gaat iemand vanzelf diep ademen, om CO₂ kwijt te raken en de pH te herstellen.</p>`
  },
  'bl-longen': {
    snap: `<p>Wat betekent 97% bezet? Een molecuul hemoglobine heeft vier plaatsen voor O₂. Bij 100 moleculen zijn dat 400 plaatsen. Bij 97% zit er op 388 daarvan zuurstof.</p>
<p>Vergelijk het met een rij bussen. In de longen stappen er veel passagiers in, omdat het bij de halte druk is. Die drukte is de zuurstofdruk. Hoe hoger die is, hoe voller de bussen.</p>
<p>CO₂ stapt in de longen juist uit. In je bloed zit er meer van dan in de lucht in je longen. Daarom gaat het vanzelf die kant op.</p>`,
    meer: `<p>De lijn in de grafiek is geen rechte, maar een S. Dat komt door samenwerking. Zit er op één plaats zuurstof, dan verandert de vorm van het eiwit een beetje. De volgende O₂ bindt dan makkelijker.</p>
<p>Bovenaan is de S bijna vlak. Dat is een reserve. Zakt de zuurstofdruk van 100 naar 60 mmHg, bijvoorbeeld hoog in de bergen, dan is nog ongeveer 90% bezet. Pas daaronder gaat het snel omlaag, en dat is precies het gebied waar je spieren zuurstof nodig hebben.</p>`,
    voorkennis: [{ naar: '../../biologie/ademhaling/ademhaling-vwo.html', tekst: 'Gaswisseling en hemoglobine', waarom: 'Daar staat hoe je de zuurstofgrafiek leest.' }]
  },
  'bl-spier': {
    snap: `<p>Een lager percentage klinkt slecht. Toch is het hier goed nieuws: wat niet meer gebonden is, is <b>afgeleverd</b>. Reken met 400 plaatsen:</p>
<ol><li>Uit de longen komen 388 O₂-moleculen (97%).</li><li>Bij pH 7,40 is in de spier 75% bezet: 300 over. Er zijn er 88 afgeleverd.</li><li>Bij pH 7,20 is 62% bezet: 248 over. Er zijn er 140 afgeleverd.</li></ol>
<p>De zuurstofdruk is in beide gevallen gelijk. Het verschil van 52 moleculen komt alleen door de lagere pH. Een spier die hard werkt, krijgt zo vanzelf meer.</p>`,
    meer: `<p>Hoe weet hemoglobine dat de pH lager is? H⁺ bindt aan een paar zijgroepen van het eiwit. Die worden positief en trekken negatieve groepen aan. Zo wordt de vorm vastgezet die zuurstof slecht bindt.</p>
<p>In de longen gaat het terug. CO₂ verdwijnt, de pH stijgt iets, H⁺ laat los en zuurstof bindt weer goed.</p>
<p>Warmte helpt ook mee. Een werkende spier is warmer dan de rest van je lichaam, en ook daardoor laat zuurstof makkelijker los. Hemoglobine reageert dus op drie signalen tegelijk: weinig O₂, veel H⁺ en warmte.</p>`,
    voorkennis: [{ stap: 'bl-longen', tekst: 'Stap: In de longen', waarom: 'Daar staat wat het percentage bezet betekent.' }]
  },

  vervolg: [
    { naar: '../../biologie/ademhaling/ademhaling-vwo.html', tekst: 'Gaswisseling en hemoglobine', waarom: 'Daar gaat het verder over zuurstof en CO₂ in je lichaam.' },
    { naar: '../evenwicht/index.html', tekst: 'Chemisch evenwicht', waarom: 'Daar verstoor je andere evenwichten.' }
  ]
};
