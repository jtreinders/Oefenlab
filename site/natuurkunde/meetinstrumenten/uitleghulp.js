/* Hulpteksten bij Uitleg van Meetinstrumenten aflezen (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). Kort: alleen bij een echt struikelpunt. */
import './hulpbeelden.js';
import { sprongAnimatie } from './sprongen.js';
sprongAnimatie('sprongen', { van: 60, tot: 80, stukjes: 4 });
const NOEMT = 'noemt en toont één instrument; het beeld is genoeg';
export const HULP = {
  'kiezen-weten': { geen: 'noemt alleen de vijf grootheden, met beeld' },
  'kiezen-grootheid': {
    snap: `<p>Iemand zegt: <i>het duurt nog 12</i>. Dan vraag je meteen: 12 wat? Seconden, minuten of dagen? Een meting heeft daarom drie delen. Bij <b>tijd = 12 min</b>:</p>
<ul><li><b>Wat</b> meet je? De tijd. Dat is de grootheid.</li><li><b>Hoeveel</b>? 12. Dat is de meetwaarde.</li><li><b>Waarin</b>? In minuten. Dat is de eenheid.</li></ul>
<div data-uh-anim="mi-twaalf"></div>`
  },
  'kiezen-liniaal': { geen: NOEMT },
  'kiezen-stopwatch': { geen: NOEMT },
  'kiezen-thermometer': { geen: NOEMT },
  'kiezen-weegschaal': {
    meer: `<p>Op de maan word je minder hard naar beneden getrokken. Je kunt er veel hoger springen. Toch ben je niet dunner geworden. Er is nog evenveel van jou.</p>
<p>Je <b>massa</b> is dus op de maan hetzelfde als op aarde. Alleen de kracht waarmee je op de grond drukt, is kleiner. Die kracht heet je gewicht.</p>
<div data-uh-anim="mi-maan"></div>`
  },
  'kiezen-maatcilinder': {
    snap: `<p>Volume is hoeveel <b>ruimte</b> iets inneemt. Zo krijg je gevoel voor de eenheden:</p>
<ul><li>In een pak melk zit 1 liter (L). Dat is 1000 milliliter (mL).</li><li>Op een theelepel past ongeveer 5 mL.</li></ul>
<p>Water zet zijn oppervlak een beetje hol. Hoe je dan afleest, zie je bij <i>Precies aflezen</i>.</p>
<div data-uh-anim="mi-melk"></div>`
  },
  'analoog-soorten': { geen: 'het beeld zet de twee soorten naast elkaar' },
  'analoog-wijzer': { geen: 'wordt stap voor stap uitgelegd bij Een schaal aflezen' },
  'analoog-cijfers': {
    snap: `<p>De komma maakt een groot verschil. <b>7,5 g</b> is zeven en een halve gram. <b>75 g</b> is tien keer zoveel.</p>
<p>Op veel schermen staat een punt in plaats van een komma. <b>7.5</b> op het scherm schrijf je op als 7,5.</p>
<div data-uh-anim="mi-komma"></div>`
  },
  'analoog-stopwatch': {
    snap: `<p>In een minuut zitten <b>60</b> seconden, geen 100. Reken daarom in twee stappen. Bij <b>04:20,0</b>:</p>
<ol><li>De minuten: 4 × 60 = 240 s.</li><li>De seconden erbij: 240 + 20 = 260 s.</li></ol>
<div data-uh-anim="mi-rondes"></div>`,
    voorkennis: [{ naar: '../../rekenen/tijd.html', tekst: 'Tijd en kalender', waarom: 'Daar oefen je rekenen met minuten en seconden.' }]
  },
  'analoog-beter': {
    meer: `<p>Een digitale weegschaal toont 103,48 g. Dat ziet er precies uit. Maar iemand vergat hem op nul te zetten. In het echt ligt er 100,48 g op.</p>
<p>Veel cijfers achter de komma betekent dus niet dat de meting <b>klopt</b>. Controleer een instrument daarom met iets waarvan je de waarde al weet.</p>
<div data-uh-anim="mi-nul"></div>`
  },
  'schaal-getallen': { geen: 'één handeling; het beeld wijst de twee getallen aan' },
  'schaal-stukjes': {
    snap: `<p>Denk aan een hek. Vijf palen op een rij hebben vier openingen. Op een schaal tel je de <b>openingen</b>, niet de palen.</p>
<p>Zet je vinger op het ene getal. Spring naar het volgende streepje. Elke sprong is één stukje.</p><div data-uh-anim="sprongen"></div>`
  },
  'schaal-streepje': {
    snap: `<p>Je verdeelt het verschil eerlijk over de stukjes. Tussen 60 en 80 zit 20 mL. Er zijn 4 stukjes. Dus 20 : 4 = 5 mL per streepje.</p>
<p><b>Controleer het.</b> Tel met sprongen van 5: 60, 65, 70, 75, 80. Kom je precies op het volgende getal uit? Dan klopt het.</p>
<div data-uh-anim="mi-verdelen"></div>`,
    voorkennis: [{ stap: 'schaal-stukjes', tekst: 'Stap 2: tel de stukjes', waarom: 'Daar zie je hoe je de stukjes telt.' }]
  },
  'schaal-tel-door': { geen: 'volgt uit de vorige drie stappen; de pijl wijst het aan' },
  'schaal-anders': {
    snap: `<p>De meeste fouten komen hierdoor: je denkt dat één streepje altijd <b>1</b> is. Dat is maar soms zo.</p>
<p>Een grote cilinder moet tot een hoog getal komen. Er is geen plaats voor zoveel streepjes. Daarom is elk streepje daar meer waard. Kijk dus altijd eerst naar de getallen.</p>
<div data-uh-anim="mi-cilinders"></div>`
  },
  'schaal-onder-nul': {
    snap: `<p>Boven nul tel je omhoog. Onder nul tel je <b>omlaag</b>, van de nul af. De nul is het begin, naar twee kanten.</p>
<p>Hoe verder onder nul, hoe kouder. −15 °C is dus kouder dan −5 °C, ook al lijkt 15 een groter getal.</p>
<div data-uh-anim="mi-nulpunt"></div>`,
    voorkennis: [{ naar: '../../rekenen/negatieve-getallen.html', tekst: 'Negatieve getallen', waarom: 'Daar oefen je getallen onder nul.' }]
  },
  'precies-nul': { geen: 'één handeling; het beeld laat het zien' },
  'precies-begin': {
    snap: `<p>Het is net als met tijd. Een film begint om 7 uur en eindigt om 10 uur. Duurt hij dan 10 uur? Nee: 10 − 7 = 3 uur.</p>
<p>Zo ook met een liniaal. Een gum ligt van 3 cm tot 7 cm. Hij is dan 7 − 3 = <b>4 cm</b> lang.</p>
<div data-uh-anim="mi-film"></div>`
  },
  'precies-hol': {
    snap: `<p>Tegen het glas zit een dun randje water dat omhoog kruipt. Daar zit maar heel weinig water in. Bijna al het water staat lager, in het midden.</p>
<p>Lees je bij het randje af, dan tel je water mee dat er niet is.</p>
<div data-uh-anim="mi-rand"></div>`,
    meer: `<p>De deeltjes van water en glas trekken elkaar sterk aan. Daardoor klimt water langs glas omhoog.</p>
<p>Bij kwik is het andersom. Kwikdeeltjes trekken vooral aan elkaar. Het oppervlak is dan <b>bol</b>. Bij kwik lees je daarom juist af bij de bovenkant.</p>
<div data-uh-anim="mi-kwik"></div>`
  },
  'precies-ooghoogte': { geen: 'één handeling; het beeld laat de rechte kijklijn zien' },
  'precies-boven-onder': {
    snap: `<p>Doe één oog dicht. Houd je vinger voor een rij boeken en beweeg je hoofd. Je vinger lijkt van boek naar boek te springen. Toch houd je hem stil.</p>
<p>Zo gaat het ook hier. Het water staat stil, maar door jouw plek lijkt het bij een ander streepje te staan. Volg in het beeld de lijn van het oog naar het water.</p>
<div data-uh-anim="mi-vinger"></div>`
  },
  'precies-weegschaal': {
    snap: `<p>Een bakje weegt 40 g. Doe je er 15 g suiker in, dan toont de weegschaal 55 g. Dat is bakje én suiker samen.</p>
<p>Druk je eerst met het lege bakje erop de nulknop in? Dan begint hij opnieuw te tellen. Na de suiker staat er precies <b>15 g</b>.</p>
<div data-uh-anim="mi-tarra"></div>`
  },
  vervolg: [
    { naar: '../onderzoeken/index.html', tekst: 'Onderzoeken', waarom: 'Daar gebruik je metingen om een vraag te beantwoorden.' },
    { naar: '../../rekenen/maten-omrekenen.html', tekst: 'Maten omrekenen', waarom: 'Daar oefen je bijvoorbeeld van mL naar L.' }
  ]
};
