// Hulpteksten bij Uitleg (issue #2276, ronde 16). Sleutel: het id in `stapIds`, naast `steps` in lessen.js.
// Spaarzaam: alleen een knop bij een echt struikelpunt of bij iets verrassends. Eigen getallen, geen antwoorden van oefenvragen.
import './uitleganimaties.js';

export const HULP = {
  'cv-vraag': { geen: 'De stap beschrijft wat je in het beeld ziet: warmtevraag en dan de pomp.' },
  'cv-ketel': {
    snap: `<p>Hoe verwarmt een vlam water dat in een dichte buis zit? Net zoals bij een pan op het vuur. Het vuur raakt alleen de bodem. De bodem geeft de warmte door.</p>
      <div data-uh-anim="inst-pan"></div>`
  },
  'cv-radiator': { geen: 'Waar de warmte van het water blijft, is een oefenvraag.' },
  'cv-condens': {
    snap: `<p>Waarom moet het water dat terugkomt juist <strong>koel</strong> zijn? Denk aan een bril die beslaat. Dat doet hij alleen als hij koud is.</p>
      <div data-uh-anim="inst-bril"></div>
      <p>Komt het water heet terug, dan is de wand een warme bril. De damp verdwijnt dan door de schoorsteen, met zijn warmte erin.</p>`
  },
  'wis-wand': {
    snap: `<p>Hoe kan warmte van de ene naar de andere vloeistof gaan als ze elkaar niet raken? Dat voel je als je een mok thee vasthoudt.</p>
      <div data-uh-anim="inst-mok"></div>`
  },
  'wis-meestroom': {
    snap: `<p>Warmte stroomt alleen als er <strong>verschil</strong> in temperatuur is. Hoe groter het verschil, hoe meer warmte er door de wand gaat. Volg de getallen van links naar rechts.</p>
      <div data-uh-anim="inst-meestroom"></div>`
  },
  'wis-tegenstroom': {
    snap: `<p>Kan het koude water warmer worden dan het warme water dat eruit komt? Dat voelt vreemd. Kijk daarom steeds naar twee getallen die <strong>recht boven elkaar</strong> staan. Boven is het altijd warmer.</p>
      <div data-uh-anim="inst-tegenstroom"></div>`,
    meer: `<p>Dieren gebruiken dit ook. Een eend staat in de winter met blote poten in ijskoud water. In zijn poot lopen twee bloedvaten vlak langs elkaar, in tegengestelde richting. Het warme bloed dat naar beneden stroomt, warmt het koude bloed op dat naar boven gaat. Zo raakt de eend weinig warmte kwijt.</p>
      <div data-uh-anim="inst-eend"></div>`
  },
  'wis-mantelbuis': {
    meer: `<p>Waarvoor zitten die schotten er? Ze maken de weg juist langer en lastiger. Dat is de bedoeling.</p>
      <div data-uh-anim="inst-slalom"></div>
      <p>Er is ook een nadeel. De pomp moet harder werken om het water door de bochten te duwen.</p>`
  },
  'wis-kruisstroom': { geen: 'Het beeld laat zien hoe de twee stromen elkaar kruisen.' },
  'wis-platen': {
    snap: `<p>Hoe past er zo veel wand in zo'n klein kastje? Snijd een blok in plakken en kijk wat er met de buitenkant gebeurt.</p>
      <div data-uh-anim="inst-plakjes"></div>
      <p>In een platenwisselaar stroomt warm en koud water om en om tussen zulke dunne platen.</p>`
  },
  'net-bron': { geen: 'De stap zegt alleen waar de warmte vandaan komt.' },
  'net-leidingen': { geen: 'Wat een langere leiding doet, voorspel en meet je zelf in Vrij proberen.' },
  'net-afleverset': {
    snap: `<p>Het water van het warmtenet komt niet uit jouw kraan. Het geeft alleen zijn warmte af. Dat werkt als een babyflesje in een pan warm water.</p>
      <div data-uh-anim="inst-flesje"></div>`
  },
  'net-retour': { geen: 'De som van geleverde en verloren warmte is een oefenvraag.' },
  'zon-collector': {
    snap: `<p>Je hebt waarschijnlijk zelf al eens een collector gebruikt. Leg op een zomerdag een tuinslang vol water in de zon.</p>
      <div data-uh-anim="inst-tuinslang"></div>
      <p>Een zonnecollector is dus iets anders dan een zonnepaneel. Een zonnepaneel maakt stroom.</p>`,
    voorkennis: [{ naar: '../duurzame-energielab/index.html#zonnepanelen', tekst: 'Duurzame energie', waarom: 'Daar zie je wat een zonnepaneel met hetzelfde licht doet.' }]
  },
  'zon-pomp': { geen: 'Waarom de pomp stopt, is een oefenvraag.' },
  'zon-spiraal': { geen: 'Wat er wel en niet door de wand gaat, is een oefenvraag.' },
  'zon-vat': {
    snap: `<p>Wordt het vat warmer of kouder? Dat hangt af van twee stromen tegelijk. Vergelijk het vat met een bad waarvan de kraan én de afvoer open kunnen staan.</p>
      <div data-uh-anim="inst-bad"></div>`
  },
  'airco-verdamper': {
    snap: `<p>Verdampen maakt koud. Dat heb je zelf gevoeld toen je nat uit het zwembad kwam.</p>
      <div data-uh-anim="inst-arm"></div>
      <p>Het koudemiddel doet hetzelfde. Om te verdampen heeft het warmte nodig. Die haalt het uit de lucht eromheen.</p>`
  },
  'airco-compressor': {
    snap: `<p>Buiten is het warmer dan binnen. Warmte stroomt vanzelf van warm naar koud, dus niet zomaar naar buiten. Eerst moet het koudemiddel heter worden dan de buitenlucht. Dat lukt door de damp samen te persen, zoals in een fietspomp.</p>
      <div data-uh-anim="inst-aircopomp"></div>`
  },
  'airco-condensor': { geen: 'Hoe de warmte buiten vrijkomt, zie je in het beeld. De rest is een oefenvraag.' },
  'airco-ventiel': {
    snap: `<p>Hoe wordt een vloeistof ineens koud, alleen doordat de druk wegvalt? Je hebt het gevoeld bij een spuitbus.</p>
      <div data-uh-anim="wp-spuitbus"></div>
      <p>Het expansieventiel is het spuitmondje van de airco. Kijk in het lab naar de druk vóór en achter het ventiel.</p>`,
    meer: `<p>Kun je een warme kamer koelen door de koelkast open te zetten? Volg de blokjes warmte.</p>
      <div data-uh-anim="inst-koelkast"></div>
      <p>Een koelkast en een airco maken dus geen kou. Ze verplaatsen warmte.</p>`
  },
  vervolg: [
    { naar: '../warmtepomplab/index.html', tekst: 'Warmtepomp en koelkast', waarom: 'De kringloop van het koudemiddel, stap voor stap.' },
    { naar: '../gebouwinstallatielab/index.html', tekst: 'Ventilatie, riool en isolatie', waarom: 'De andere helft van de installaties in huis.' }
  ]
};
