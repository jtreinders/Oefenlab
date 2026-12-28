// Hulpteksten bij Uitleg in verdieping.html. Sleutel: de id uit `stapIds` van de module.
// Spaarzaam: alleen een knop bij een echt struikelpunt. Eigen getallen, geen antwoorden van oefenvragen.
// Getest in bronnen/tests/laslab-verdieping.test.mjs.
import './verdiepinganimaties.js';

const anim = naam => `<div data-uh-anim="${naam}"></div>`;
const geen = reden => ({ geen: reden });

export const HULP = {
  'laser-focus': geen('De stralen en de lens zijn in het beeld te volgen.'),
  'laser-geleiding': geen('De stap beschrijft wat het beeld laat zien.'),
  'laser-diep': {
    snap: `<p>Waarom wordt een las bij veel vermogen ineens zo diep? Denk aan een waterstraal op zand.</p>${anim('las-sleutelgat')}
      <p>Het gat in het metaal zit vol hete damp. Die duwt de wanden opzij. Schuift de laser verder, dan loopt het vloeibare metaal achter het gat weer dicht.</p>`
  },
  'laser-veilig': geen('De stap noemt gebruik en veiligheid.'),
  'autogeen-toevoer': geen('De twee gassen hebben in het beeld elk een kleur.'),
  'autogeen-vlam': geen('De drie vlammen zijn in het beeld te vergelijken.'),
  'autogeen-naad': geen('De stap beschrijft wat het beeld laat zien.'),
  'autogeen-staaf': geen('In het beeld kun je de twee kanten zelf vergelijken.'),
  'autogeen-werkplaats': geen('De stap noemt gebruik en gevaren.'),
  'onderpoeder-draad': geen('De stap beschrijft wat het beeld laat zien.'),
  'onderpoeder-boog': geen('Het beeld laat de verborgen boog zien.'),
  'onderpoeder-lagen': geen('De lagen staan in het beeld en op de foto.'),
  'onderpoeder-toepassing': geen('De stap noemt waar je het gebruikt.'),
  'roer-gereedschap': geen('De stap benoemt twee delen die in het beeld staan.'),
  'roer-materiaal': {
    snap: `<p>Hoe kun je metaal aan elkaar maken zonder het te smelten? Denk aan twee stukken klei en een lepel.</p>${anim('las-deeg')}
      <p>Wrijf je handen hard over elkaar en je voelt waar de warmte vandaan komt. Bij aluminium is die warmte genoeg om het zacht te maken.</p>`
  },
  'roer-voeg': geen('De stap beschrijft wat het beeld laat zien.'),
  'roer-toepassing': geen('De stap noemt waar je het gebruikt.'),
  'vergelijk-lassen-solderen': {
    snap: `<p>Bij allebei smelt er iets. Het verschil is <strong>wat</strong> er smelt.</p>${anim('las-chocola')}
      <p>Soldeer smelt bij een lagere temperatuur dan de werkstukken. Daarom blijven die heel.</p>`
  },
  'vergelijk-zacht-hard': geen('Het gaat om één grens: 450 °C.'),
  'vergelijk-bescherming': geen('Het beeld zet de twee soorten bescherming naast elkaar.'),
  'vergelijk-roer': geen('Bij Wrijvingsroerlassen staat hulp met een animatie.'),
  'vergelijk-snijden': {
    meer: `<p>Waarom lukt snijbranden niet bij roestvast staal? Het ligt aan het laagje dat bij verbranden ontstaat.</p>${anim('las-huidje')}
      <p>In roestvast staal zit chroom. Chroomoxide smelt pas ver boven de temperatuur waarbij het staal zelf smelt. Bij aluminium is het net zo. Een plasmastraal heeft daar geen last van, want die is veel heter.</p>`
  },
  'structuur-gebieden': geen('De gebieden staan in het beeld en bij de foto van een echte las.'),
  'structuur-grof': {
    snap: `<p>Staal bestaat uit <strong>korrels</strong>: kleine kristallen die tegen elkaar aan liggen. Waarom worden die groter als het heet is? Kijk eens naar schuim.</p>${anim('las-schuim')}
      <p>Vlak naast de smeltlijn was het staal het heetst. Daar vind je dus de grootste korrels.</p>`
  },
  'structuur-fijn': geen('Bij de vorige stap staat hulp over het groeien van korrels.'),
  'structuur-martensiet': {
    snap: `<p>Waarom wordt staal hard als het snel afkoelt? Let op de kleine zwarte bolletjes. Dat is koolstof.</p>${anim('las-koolstof')}
      <p>Zit er weinig koolstof in, dan wordt het rooster weinig uitgerekt. Daarom wordt gewoon constructiestaal minder hard dan koolstofstaal.</p>`
  },
  'structuur-voorverwarmen': {
    snap: `<p>Het klinkt gek: je maakt de plaat éérst warm, zodat de las beter wordt. Vergelijk het met een kop thee.</p>${anim('las-theekop')}
      <p>Er is nog een voordeel. In een warme plaat kan waterstof makkelijker ontsnappen.</p>`
  },
  'fout-poreusheid': {
    snap: `<p>Hoe komt er een gaatje in massief metaal? Denk aan belletjes in frisdrank die bevriest.</p>${anim('las-ijsbel')}
      <p>Het gas komt bijvoorbeeld uit vocht, roest, olie of lucht. Daarom maak je de plaat eerst schoon en droog.</p>`
  },
  'fout-slak': geen('De stap zegt wat er achterblijft. Het beeld laat de plek zien.'),
  'fout-doorlassing': geen('Het beeld laat zien waar de voeg open blijft.'),
  'fout-binding': geen('Het beeld laat de grens zien.'),
  'fout-scheur': geen('De oorzaak staat ook bij Staal rond de las.'),
  'fout-inkarteling': geen('Het beeld laat de groef zien.'),
  'fout-vervorming': {
    snap: `<p>Waarom gaan de platen juist <strong>omhoog</strong>? Kijk naar de vorm van de las.</p>${anim('las-krimp')}
      <p>Een V-las trekt altijd naar de brede kant. Daarom lassen ze dikke plaat vaak om en om aan twee kanten.</p>`
  },
  'keuze-kijken': geen('De stap beschrijft een vaste volgorde.'),
  'keuze-oppervlak': geen('Bij de twee methoden zelf staat hulp met een animatie.'),
  'keuze-binnenin': geen('Bij de twee methoden zelf staat hulp met een animatie.'),
  'keuze-grens': {
    snap: `<p>Niets gevonden. Is de las dan goed? Niet altijd. Een onderzoek lijkt op vissen met een net.</p>${anim('las-visnet')}
      <p>Een onderzoeker schrijft daarom altijd op welke methode is gebruikt en welk deel van de las is bekeken.</p>`
  },
  'visueel-a': geen('Je kijkt zelf naar de foto.'),
  'visueel-b': geen('Je kijkt zelf naar de foto.'),
  'visueel-c': geen('Je kijkt zelf naar de foto.'),
  'penetrant-capillair': {
    snap: `<p>Hoe komt vloeistof in een scheur die je bijna niet ziet? Probeer het thuis met keukenpapier.</p>${anim('las-keukenpapier')}
      <p>Dit heet <strong>capillaire werking</strong>. Hoe smaller de ruimte, hoe beter het werkt. Het werkt zelfs ondersteboven.</p>`
  },
  'penetrant-schoon': geen('De stap beschrijft wat het beeld laat zien.'),
  'penetrant-ontwikkelaar': geen('Bij de eerste stap laat de animatie ook de ontwikkelaar zien.'),
  'penetrant-beoordelen': geen('De stap zegt waar je op let.'),
  'magnetisch-veld': geen('De veldlijnen staan in het beeld.'),
  'magnetisch-lekveld': {
    snap: `<p>Waarom blijven de deeltjes precies bij de scheur plakken? Zie de veldlijnen als auto’s op een weg.</p>${anim('las-omleiding')}
      <p>Buiten het staal trekt het veld ijzerpoeder aan. Een onderzoeker meet daarom twee keer, met het veld in twee richtingen.</p>`
  },
  'magnetisch-richting': geen('Bij de vorige stap laat de animatie ook de richting zien.'),
  'magnetisch-materiaal': geen('De stap noemt één voorwaarde.'),
  'ultrasoon-puls': geen('De puls is in het beeld te volgen.'),
  'ultrasoon-echo': {
    snap: `<p>Je meet een tijd en je wilt een afstand weten. Eén stap vergeet bijna iedereen. Denk aan een echo in de bergen.</p>${anim('las-echo')}
      <p>In staal gaat geluid ruim 17 keer zo snel als in lucht. Een echo komt daar al na een paar miljoenste seconde terug.</p>`
  },
  'ultrasoon-achterwand': geen('De echo is in het beeld en in de grafiek te volgen.'),
  'ultrasoon-grens': geen('Je kunt de kop zelf verschuiven.'),
  'hoektaster-schuin': geen('De stap legt uit waarom de taster naast de las staat.'),
  'hoektaster-kaatsen': geen('De stap gebruikt al een vergelijking.'),
  'hoektaster-recht': {
    snap: `<p>Waarom maakt de hoek zo veel uit? Een vlakke lasfout werkt als een spiegel.</p>${anim('las-spiegel')}
      <p>Je weet vooraf vaak hoe schuin de flank van de las is. Daar kies je de taster bij. Vaak meet je met twee verschillende hoeken.</p>`
  },
  'hoektaster-diepte': {
    snap: `<p>Na het kaatsen klopt de diepte niet meer. Een truc helpt: klap de plaat in gedachten open.</p>${anim('las-uitvouwen')}
      <p class="uh-som">Plaat 30 mm, hoek 60°, s = 80 mm<br>80 × 0,5 = 40 mm. Dat is meer dan 30, dus gekaatst.<br>2 × 30 − 40 = 20 mm diep</p>`
  },
  'radio-plaat': geen('Het beeld laat zien welk deel van de straling erdoor komt.'),
  'radio-porie': {
    snap: `<p>Een gat is leeg. Waarom wordt de plek dan juist <strong>donker</strong>? Denk aan een pleister in de zon.</p>${anim('las-zonnen')}
      <p>Donker betekent dus: hier kwam veel straling aan. Bij een foto van je botten is het ook zo. Bot houdt veel tegen en is wit.</p>`
  },
  'radio-insluiting': geen('Bij de vorige stap laat de animatie ook een zwaar deeltje zien.'),
  'radio-grens': geen('De stap noemt grenzen en veiligheid.'),
  vervolg: [
    { naar: '../fabricagelab/index.html', tekst: 'Gieten, vormen en 3D-printen', waarom: 'Daar staan ook solderen, snijbranden en plasmasnijden.' },
    { naar: '../../scheikunde/metalen/index.html', tekst: 'Metalen', waarom: 'Daar zie je hoe atomen in een metaal liggen.' }
  ]
};
