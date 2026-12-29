/* Hulpteksten bij Uitleg van Onderzoeken (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). Kort: alleen bij een echt struikelpunt.
   Rode draad in de voorbeelden: een plant water geven. Die proef komt niet voor in Oefenen. */
import './hulpbeelden.js';
import { verdeelAnimatie } from './verdelen.js';
verdeelAnimatie('verdelen', [7, 3, 5]);
export const HULP = {
  'waarnemen-waarneming': {
    snap: `<p>Doe alsof je een camera bent. Een camera ziet en hoort, maar bedenkt niets.</p>
<ul><li><i>De hond blaft.</i> Dat hoort de camera ook. Dat is een waarneming.</li><li><i>De hond is boos.</i> Dat bedenk jij erbij. Misschien is hij juist blij.</li></ul>
<div data-uh-anim="oz-camera"></div>`
  },
  'waarnemen-ogen': { geen: 'het beeld met de liniaal laat het zelf zien' },
  'waarnemen-huid': {
    snap: `<p>Je huid meet geen graden. Ze merkt vooral een <b>verschil</b>: wordt het hier warmer of kouder dan net?</p>
<p>Daarom voelt een zwembad ijskoud na een hete douche. Kom je uit de regen, dan voelt hetzelfde water best lekker.</p>
<div data-uh-anim="oz-zwembad"></div>`
  },
  'waarnemen-meten': { geen: 'één begrip met een voorbeeld' },
  'waarnemen-concluderen': {
    snap: `<p>Kijk <b>wanneer</b> je het zegt. Neem een plant die geen water krijgt:</p>
<ul><li><b>Vóór</b> de proef: <i>ik denk dat hij slap wordt.</i> Voorspelling.</li><li><b>Tijdens</b> de proef: <i>de bladeren hangen.</i> Waarneming.</li><li><b>Na</b> de proef: <i>een plant heeft water nodig om stevig te blijven.</i> Conclusie.</li></ul>
<div data-uh-anim="oz-plant"></div>`
  },
  'vraag-nieuwsgierig': { geen: 'een voorbeeld als begin; de volgende stap legt het uit' },
  'vraag-meetbaar': {
    snap: `<p>Begint je vraag met <i>kan</i> of <i>is</i>? Dan is het antwoord meestal ja of nee. Vraag dan verder: <b>wat maakt het meer of minder?</b></p>
<p><i>Kan ik ver springen?</i> wordt: <i>hoe ver spring ik met een korte, een gewone en een lange aanloop?</i> Nu heb je iets om te meten.</p>
<div data-uh-anim="oz-sprong"></div>`
  },
  'vraag-veranderen': {
    snap: `<p>Noem het de <b>knop</b> waar jij aan draait. Bij een plant kan dat het water zijn: 10, 20 of 30 mL per dag. Jij kiest die getallen, vóór de proef.</p>
<p>Draai je ook aan een tweede knop, zoals licht? Dan weet je straks niet welke knop het deed.</p>
<div data-uh-anim="oz-knop"></div>`
  },
  'vraag-meten': {
    snap: `<p>Meten geeft een getal. <i>Hoe mooi is de plant?</i> kun je niet meten. <i>Hoe hoog is de plant?</i> wel: in centimeters.</p>
<p>Dit getal kies je niet zelf. Het is het <b>resultaat</b>. Je weet het pas na de proef.</p>
<div data-uh-anim="oz-lat"></div>`
  },
  'vraag-opschrijven': {
    snap: `<p>Vul twee gaten in: hoe hangt <b>… (wat ik meet)</b> af van <b>… (wat ik verander)</b>?</p>
<p>Bij de plant: hoe hangt <i>de hoogte van de plant</i> af van <i>de hoeveelheid water</i>?</p>
<p>Draai je ze om, dan staat er onzin: het water hangt niet af van de plant. Zo controleer je jezelf.</p>
<div data-uh-anim="oz-gaten"></div>`
  },
  'eerlijk-niet': { geen: 'het beeld laat twee proeven zien om te vergelijken; de volgende stap legt het uit' },
  'eerlijk-wel': { geen: 'het beeld laat het verschil met de vorige stap zien' },
  'eerlijk-gelijk': {
    snap: `<p>Je wilt weten wat water doet met een plant. Loop dan alles na wat verder nog kan meedoen:</p>
<ul><li>het soort plant: gelijk</li><li>de grond en de pot: gelijk</li><li>de plek bij het raam: gelijk</li><li>het water: <b>dat verander je</b></li></ul>
<p>Is er maar één ding anders? Dan is je proef eerlijk.</p>
<div data-uh-anim="oz-potten"></div>`
  },
  'eerlijk-slinger': {
    meer: `<p>Hoe kan dat? Aan een zwaar gewicht trekt de aarde harder. Maar een zwaar gewicht is ook moeilijker in beweging te krijgen. Die twee heffen elkaar <b>precies</b> op.</p>
<p>Om dezelfde reden vallen een zware en een lichte steen even snel.</p>
<div data-uh-anim="oz-vallen"></div>`
  },
  'meten-vaker': {
    snap: `<p>Je hebt niets fout gedaan. Je laat de bal elke keer een beetje anders los. En je leest elke keer een beetje anders af.</p>
<p>Het is als pijltjes gooien. Ze komen niet allemaal in hetzelfde gaatje, maar wel bij elkaar in de buurt. Met meer pijltjes zie je beter waar het midden zit.</p>
<div data-uh-anim="oz-pijltjes"></div>`
  },
  'meten-gemiddelde': {
    snap: `<p>Het gemiddelde is: <b>eerlijk verdelen</b>. Je haalt wat weg bij de hoge metingen en legt het bij de lage, tot alles gelijk is.</p>
<div data-uh-anim="verdelen"></div><p>Optellen en delen doet hetzelfde, maar sneller.</p>`,
    voorkennis: [{ naar: '../../rekenen/gemiddelde.html', tekst: 'Gemiddelde, mediaan en spreiding', waarom: 'Daar oefen je het gemiddelde met andere getallen.' }]
  },
  'meten-uitschieter': {
    snap: `<p>Zet je metingen op volgorde. Bijvoorbeeld: 11, 12, 12, 25. Drie getallen staan dicht bij elkaar. Eén staat er ver vandaan.</p>
<p>Een klein verschil is <b>geen</b> uitschieter. 11 en 12 verschillen ook, maar dat hoort bij meten.</p>
<div data-uh-anim="oz-uitschieter"></div>`
  },
  'meten-tabel': { geen: 'het beeld laat zien waar alles staat' },
  'grafiek-assen': {
    snap: `<p>De <b>horizon</b> ligt plat. Horizontaal is dus de platte lijn, onderaan.</p>
<p>Wat jij kiest, komt daar te staan. Bij de plant: het water. Wat eruit komt, gaat omhoog. Bij de plant: de hoogte. Een plant groeit ook omhoog.</p>
<div data-uh-anim="oz-assen"></div>`
  },
  'grafiek-punten': {
    snap: `<p>Het werkt als zeeslag. Elke meting heeft twee getallen. Een plant kreeg 20 mL water en werd 12 cm hoog:</p>
<ol><li>Ga eerst <b>opzij</b> naar 20.</li><li>Ga dan recht <b>omhoog</b> tot 12.</li><li>Zet daar je punt.</li></ol>
<div data-uh-anim="oz-zeeslag"></div>`,
    voorkennis: [{ naar: '../../rekenen/grafieken.html', tekst: 'Assenstelsel en grafieken', waarom: 'Daar oefen je punten zetten en aflezen.' }]
  },
  'grafiek-lijn': {
    snap: `<p>Waarom niet van punt naar punt? Elke meting zit er een klein beetje naast. Verbind je alle punten, dan teken je ook die foutjes. Je krijgt een kartelige lijn.</p>
<p>Een vloeiende lijn gaat er <b>netjes tussendoor</b>. Sommige punten liggen er iets boven, andere iets onder. Dat is goed.</p>
<div data-uh-anim="oz-kartel"></div>`
  },
  'grafiek-antwoord': {
    snap: `<p>Loop in gedachten van <b>links naar rechts</b> over de lijn. Naar rechts betekent: je geeft meer.</p>
<ul><li>Klim je? Dan wordt ook het andere meer.</li><li>Daal je? Dan wordt het andere minder.</li><li>Loop je vlak? Dan verandert het andere niet.</li></ul>
<div data-uh-anim="oz-lopen"></div>`,
    meer: `<p>Op dagen dat er meer ijsjes worden verkocht, verbranden ook meer mensen in de zon. Krijg je dan zonnebrand van ijs?</p>
<p>Nee. Er is iets anders dat beide doet stijgen: <b>zonnig weer</b>. Twee dingen die samen stijgen, hoeven elkaar dus niet te veroorzaken. Daarom doe je een eerlijke proef.</p>
<div data-uh-anim="oz-ijsjes"></div>`
  },
  'grafiek-conclusie': {
    snap: `<p>Leg je onderzoeksvraag ernaast. Gebruik dezelfde woorden in je antwoord:</p>
<ul><li>Vraag: hoe hangt de hoogte van de plant af van de hoeveelheid water?</li><li>Conclusie: hoe meer water, hoe hoger de plant.</li></ul>
<p>Schrijf alleen op wat je gemeten hebt. Gaf je hoogstens 30 mL? Dan weet je niets over 1000 mL.</p>
<div data-uh-anim="oz-naast"></div>`
  },
  vervolg: [
    { naar: '../dichtheid/index.html', tekst: 'Dichtheid', waarom: 'Daar vergelijk je stoffen eerlijk: met even grote stukjes.' },
    { naar: '../krachten/veren-krachtmeters.html', tekst: 'Veren en krachtmeters', waarom: 'Daar meet je zelf aan een veer en maak je een grafiek van je metingen.' }
  ],
  /* Ontwerpen: rode draad is een bruggetje van karton voor een speelgoedauto. De theebeker staat in de uitleg zelf. */
  'ontwerpen-verschil': {
    snap: `<p>Vraag je af: <b>wat heb ik aan het eind in mijn handen?</b></p>
<ul><li><i>Hoeveel draagt een strook karton?</i> Aan het eind heb je een getal: een antwoord. Dat is onderzoeken.</li><li><i>Maak een brug voor mijn speelgoedauto.</i> Aan het eind heb je een brug. Dat is ontwerpen.</li></ul>
<div data-uh-anim="oz-antwoord-of-ding"></div>`,
    meer: `<p>De twee helpen elkaar. Weet je niet welk karton het sterkst is? Dan doe je eerst een klein onderzoek. Met de uitkomst maak je daarna een betere brug.</p>
<div data-uh-anim="oz-samen"></div>`
  },
  'ontwerpen-eisen': {
    snap: `<p>Doe alsof een ander jouw brug gaat maken. Wat moet die ander weten? Zeg je alleen <i>maak een brug</i>, dan krijg je misschien een te korte brug.</p>
<p><b>Eis:</b> de brug overspant 30 cm. Dat moet de brug kunnen.<br><b>Randvoorwaarde:</b> je hebt één vel karton. Dat is een grens bij het maken.</p>
<div data-uh-anim="oz-eis-brug"></div>`
  },
  'ontwerpen-toetsbaar': {
    snap: `<p>Doe de <b>ruzietest</b>. Kunnen twee mensen ruzie krijgen over de vraag of het gelukt is? Dan is de eis niet toetsbaar.</p>
<ul><li><i>De brug is stevig.</i> De een zegt ja, de ander nee.</li><li><i>De brug buigt met 500 g erop hoogstens 1 cm door.</i> Je meet het. Klaar.</li></ul>
<div data-uh-anim="oz-ruzie"></div>`
  },
  'ontwerpen-maken': {
    snap: `<p>Een prototype is een <b>probeerversie</b>. Je maakt hem snel en goedkoop. Hij mag dus mislukken: daar leer je van.</p>
<p>Teken eerst een paar ideeën. Loop per idee je eisen langs. Kies dan pas.</p>
<div data-uh-anim="oz-schetsen"></div>`
  },
  'ontwerpen-testen': {
    snap: `<p>Testen is meten, net als bij een onderzoek. Neem je lijst met eisen. Doe per eis een proef en schrijf op wat je meet, ook als het tegenvalt.</p>
<div data-uh-anim="oz-belasten"></div>`
  },
  'ontwerpen-verbeteren': {
    snap: `<p>Zoek eerst <b>waarom</b> een eis niet gehaald is. De brug buigt door omdat een plat vel slap is. Vouw je het karton, dan wordt het veel stijver.</p>
<p>Laat de rest gelijk. Test je opnieuw en is het beter? Dan weet je dat het vouwen hielp.</p>
<div data-uh-anim="oz-vouwen"></div>`
  }
};
