/* Hulpteksten bij Uitleg van Gereedschap en machines (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). Kort: alleen bij een echt struikelpunt. */
const NOEMT = 'noemt en toont één ding; het beeld is genoeg';
import './uitleganimaties.js';

export const HULP = {
  'herkennen-groepen': { geen: 'overzicht; de groepen komen hierna één voor één' },
  'herkennen-meten': { voorkennis: [{ naar: '../../rekenen/maten-omrekenen.html', tekst: 'Maten omrekenen', waarom: 'Daar oefen je met millimeters en centimeters.' }],
    snap: `<p>Hoe klein is een tiende van een millimeter? Ongeveer zo dik als <b>één vel papier</b>. Dat zie je niet op een duimstok, want daar zitten de streepjes 1 mm uit elkaar.</p>
      <div data-uh-anim="ger-papier"></div>
<p>Bij een plank maakt een vel papier niet uit. Bij een as die precies in een gat moet draaien wel.</p>`
  },
  'herkennen-aftekenen': {
    snap: `<p><b>Haaks</b> betekent: een rechte hoek van 90 graden, zoals de hoek van een vel papier.</p>
      <div data-uh-anim="ger-winkelhaak"></div>
<p>Je drukt de dikke kant van de winkelhaak tegen de rand van het hout. Het dunne deel ligt dan vanzelf haaks. Langs dat deel trek je de lijn. Doe je het op het oog, dan staat de lijn bijna altijd scheef.</p>`
  },
  'herkennen-vastzetten': { geen: 'het waarom staat er al en het beeld toont de twee klemmen' },
  'herkennen-zagen': { geen: 'het kiezen van een zaag komt terug bij Het juiste gereedschap' },
  'herkennen-vijlen': {
    snap: `<p>De vijl en de rasp lijken op elkaar. Kijk goed naar het metaal:</p>
      <div data-uh-anim="ger-rasp"></div>
<ul><li>Een <b>rasp</b> heeft losse puntjes, zoals een kaasrasp. Die happen stukjes weg.</li><li>Een <b>vijl</b> heeft lange, fijne lijnen. Die schaven heel dunne laagjes weg.</li></ul>`
  },
  'herkennen-verbinden': { geen: NOEMT },
  'kiezen-klus': { geen: 'één duidelijke instructie' },
  'kiezen-materiaal': {
    snap: `<p>Waarom kan niet alles met hetzelfde gereedschap? Metaal is veel <b>harder</b> dan hout.</p>
      <div data-uh-anim="ger-tanden"></div>
<ul><li>Grove tanden blijven in dun metaal haken. Fijne tanden niet.</li><li>In hout zouden heel fijne tanden vol zaagsel lopen.</li><li>Een potloodlijn veeg je zo van glad metaal af. Een kras blijft staan.</li></ul>`
  },
  'kiezen-precies': { geen: 'herhaalt wat eerder is uitgelegd, met beeld' },
  'kiezen-bocht': {
    snap: `<p>Een zaagblad zit in de gleuf die het zelf maakt. Een <b>breed</b> blad kan in die gleuf niet draaien. Het klemt, of het zaagt gewoon rechtdoor.</p>
      <div data-uh-anim="ger-steeg"></div>
<p>Een heel <b>smal</b> blad heeft ruimte om te draaien. Vergelijk het met een steegje: een fiets kan er keren, een vrachtwagen niet.</p>`
  },
  'volgorde-denken': {
    snap: `<p>Elke stap heeft de stap ervoor nodig. Weet je het niet meer? Vraag dan: <b>wat moet er al klaar zijn?</b></p>
      <div data-uh-anim="ger-volgorde"></div>
<ul><li>Je kunt geen lijn zetten als je de maat niet weet.</li><li>Je kunt niet zagen als er geen lijn staat.</li><li>Je kunt niet netjes zagen als het werkstuk wegschuift.</li></ul>`
  },
  'volgorde-naast-de-lijn': {
    snap: `<p>Een zaag maakt een gleuf. Die is bijvoorbeeld 2 mm breed. Dat hout wordt zaagsel.</p>
      <div data-uh-anim="ger-gleuf"></div>
<p>Je hebt een plankje van 300 mm nodig. Zaag je de gleuf aan de <b>afvalkant</b>, dan houd je 300 mm over. Zaag je hem aan de andere kant van de lijn, dan is het nog maar 298 mm. Te kort kun je niet meer herstellen.</p>`
  },
  'volgorde-boren': {
    snap: `<p>Metaal is glad en hard. Een draaiende boor zoekt geen houvast, maar <b>glijdt weg</b>. Je gat komt dan naast het kruisje.</p>
      <div data-uh-anim="ger-kuiltje"></div>
<p>Een putje is een klein kuiltje. De punt van de boor zakt erin en blijft daar, zoals een knikker in een kuiltje.</p>`
  },
  'volgorde-voorboren': {
    snap: `<p>Een schroef duwt het hout opzij. Dicht bij de rand kan het hout nergens heen. Dan scheurt het, net als bij een bijl.</p>
      <div data-uh-anim="ger-splijten"></div>
<p>Door voor te boren maak je alvast ruimte. Het gaatje is iets <b>dunner</b> dan de schroef. Zo kan de schroefdraad zich nog in het hout vastbijten.</p>`
  },
  'volgorde-meet-opnieuw': { geen: 'één duidelijke instructie' },
  'machines-sterk': { geen: 'één duidelijke regel' },
  'machines-kolomboor': { geen: 'gevaar en regel staan er al bij elkaar' },
  'machines-lintzaag': {
    snap: `<p>Wat doet de <b>bovengeleiding</b>? Die houdt het blad recht en dekt het af. Zet je hem hoog, dan draait er een lang stuk blad open en bloot rond.</p>
      <div data-uh-anim="ger-geleiding"></div>
<p>Zet je hem vlak boven het hout, dan is er bijna geen blad meer om aan te raken. Met een <b>duwhout</b> blijft je hand op afstand.</p>`
  },
  'machines-decoupeerzaag': { geen: 'gevaar en regel staan er al bij elkaar' },
  'machines-schuurmachine': {
    snap: `<p>Waarom de helft die naar <b>beneden</b> draait? De schijf neemt het hout een beetje mee. Aan die kant duwt hij het op de tafel. Daar ligt het stevig.</p>
      <div data-uh-anim="ger-schijf"></div>
<p>Aan de andere kant draait de schijf omhoog. Daar tilt hij het hout op en slaat het uit je handen.</p>`
  },
  'machines-slijpmachine': {
    snap: `<p>Tussen de steun en de steen zit een spleet. Is die <b>groot</b>, dan kan de draaiende steen je werkstuk naar beneden trekken. Het klemt vast en de steen kan zelfs breken.</p>
      <div data-uh-anim="ger-spleet"></div>
<p>Bij een kleine spleet past het werkstuk er niet tussen. Je docent stelt de steun af, niet jij.</p>`
  },
  'machines-draaibank': {
    snap: `<p>De <b>klauwplaat</b> is het ronde blok dat het werkstuk vasthoudt. Met een losse sleutel draai je hem vast.</p>
      <div data-uh-anim="ger-sleutel"></div>
<p>Blijft die sleutel zitten en zet je de machine aan? Dan draait hij eerst mee en vliegt daarna door de werkplaats. Laat de sleutel dus nooit los zolang hij in de klauwplaat zit.</p>`
  },
  'machines-soldeerstation': { geen: 'gevaar en regel staan er al bij elkaar' },
  'machines-handschoenen': {
    snap: `<p>Dat klinkt gek: een handschoen beschermt je toch? Tegen scherpe randen wel. Bij iets dat <b>draait</b> juist niet.</p>
      <div data-uh-anim="ger-mouw"></div>
<p>Raakt een draaiend deel een los stukje stof, dan wikkelt het zich eromheen. Je hand zit in die handschoen en gaat mee. De machine is sterker en sneller dan jij.</p>`
  },
  'veilig-werkplaats': { geen: 'duidelijke regels; het beeld laat ze zien' },
  'veilig-borden': {
    snap: `<p>Kijk eerst naar kleur en vorm, dan pas naar het plaatje:</p>
      <div data-uh-anim="ger-borden"></div>
<ul><li><b>Blauw en rond:</b> dit moet je doen.</li><li><b>Rood en rond, met een streep erdoor:</b> dit mag je niet doen.</li><li><b>Geel en driehoekig:</b> pas op, hier is gevaar.</li></ul>
<p>In het verkeer betekent blauw en rond ook dat iets moet, zoals bij een fietspad.</p>`
  },
  'veilig-bril': { geen: NOEMT },
  'veilig-gehoor': {
    meer: `<p>Diep in je oor zitten heel kleine <b>haarcellen</b>. Die vangen het geluid op. Door te veel lawaai gaan ze kapot, en ze groeien niet meer aan.</p>
      <div data-uh-anim="ger-haartjes"></div>
<p>Een piep in je oren na lawaai is een waarschuwing. Soms gaat die piep nooit meer weg. Daarom draag je oorkappen ook als het <i>maar even</i> duurt.</p>`
  },
  'veilig-stof': { geen: NOEMT },
  'veilig-handschoen': { geen: 'het waarom staat bij Geen handschoenen bij draaiende delen' },
  'veilig-noodstop': {
    snap: `<p><i>Mag ik daar zelf op drukken?</i> Ja. Bij gevaar mag <b>iedereen</b> op de noodstop drukken. Je hoeft het niet eerst te vragen. Liever een keer voor niets dan een keer te laat.</p>
      <div data-uh-anim="ger-noodstop"></div>
<p>Zet de machines daarna niet zelf weer aan. Dat doet je docent, als alles veilig is.</p>`
  },
  'veilig-mis': { geen: 'één duidelijke instructie' },
  vervolg: [
    { naar: '../verspaningslab/index.html', tekst: 'Draaien, frezen en CNC', waarom: 'Daar werk je met een draaibank en een computergestuurde freesmachine. Dit gaat verder dan de onderbouw.' },
    { naar: '../laslab/index.html', tekst: 'Lassen', waarom: 'Daar verbind je metaal door het te smelten. Dit gaat verder dan de onderbouw.' }
  ]
};
