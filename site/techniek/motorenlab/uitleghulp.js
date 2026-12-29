// Hulpteksten bij Uitleg (issue #2276, ronde 10). Sleutel: de id van de stap in WALK in index.html.
// Spaarzaam: alleen een knop bij een echt struikelpunt of bij iets verrassends. Eigen getallen, geen antwoorden van oefenvragen.
// De getallen worden nagerekend in bronnen/tests/uitleghulp-techniek-ronde-10.test.mjs.
import './uitleganimaties.js';
import './hulpanimaties.js';

export const HULP = {
  beweging: { geen: 'De stap vat het hele idee samen. Het beeld laat de beweging zien.' },
  onderdelen: { geen: 'De stap benoemt onderdelen. De namen staan in het beeld.' },
  inlaatslag: { geen: 'Eén beweging, die je in het beeld volgt.' },
  compressieslag: { geen: 'Waarom samenpersen heet maakt, staat bij De dieselmotor. Daar is het echt nodig.' },
  arbeidsslag: {
    meer: `<p>Waarom vonkt de bougie al <strong>vóór</strong> het hoogste punt? Verbranden kost tijd. Reken mee met een motor die 3000 omwentelingen per minuut draait.</p>
      <div data-uh-anim="motor-vonk"></div>
      <ol><li>Dat zijn 50 omwentelingen per seconde. Eén omwenteling duurt dus 0,02 s.</li>
      <li>Stel dat het verbranden 0,002 s duurt. Dat is een tiende van een omwenteling.</li>
      <li>In die tijd draait de krukas al 36° verder.</li></ol>
      <p>Zou de vonk pas op het hoogste punt komen, dan is de zuiger al op weg naar beneden als de druk op zijn hoogst is. Dat kost arbeid.</p>`
  },
  uitlaatslag: { geen: 'Eén beweging, die je in het beeld volgt. De 720° staat uitgerekend in de stap.' },
  kleppen: {
    snap: `<p>Waarom draait de nokkenas <strong>half</strong> zo snel? Volg één klep. Tel hoe vaak hij opengaat terwijl de krukas twee keer rondgaat.</p>
      <div data-uh-anim="motor-nokkenas"></div>
      <p>Vergelijk de twee tellers: de krukas staat steeds op het dubbele van de nokkenas.</p>`
  },
  diesel: { voorkennis: [{ naar: '../../natuurkunde/gaslab.html', tekst: 'Gassen en druk', waarom: 'Daar zie je wat er gebeurt als je een gas samenperst.' }],
    snap: `<p>Hoe kan brandstof ontbranden zonder vonk? Denk aan een fietspomp. Pomp je hard, dan wordt de onderkant warm. Een dieselmotor perst de lucht nog veel sterker samen.</p>
      <div data-uh-anim="motor-diesel"></div>`
  },
  'tweetakt-boven': { geen: 'De volgorde van de poorten zie je in het beeld. Meer uitleg zou oefenvragen verklappen.' },
  'tweetakt-onder': {
    snap: `<p>De onderkant van de zuiger doet ook werk. Hij maakt de ruimte in het carter groter en kleiner. Dat kun je voelen met een lege plastic fles.</p>
      <div data-uh-anim="motor-fles"></div>
      <p>Eén verschil: de fles heeft één opening. In het carter komt het mengsel binnen door de membraanklep en gaat het weg door het spoelkanaal.</p>`
  },
  'tweetakt-viertakt': { geen: 'De tabel onder de stap zet de verschillen al naast elkaar.' },
  rekenen: {
    snap: `<p>Waarom deel je bij ε = 10 door <strong>9</strong> en niet door 10? Verdeel de hele cilinder in gelijke stukken ter grootte van Vc. Neem een kleinere ε, bijvoorbeeld 8.</p>
      <div data-uh-anim="motor-stukken"></div>
      <ol><li>Staat de zuiger onderaan, dan passen er 8 stukken in de cilinder.</li>
      <li>Staat hij bovenaan, dan is er nog 1 stuk over. Dat is Vc.</li>
      <li>De zuiger veegt dus 7 stukken weg. Dat is Vs.</li></ol>
      <p class="uh-som">Vs = 280 cm³ → Vc = 280 : 7 = 40 cm³<br>Controle: (280 + 40) : 40 = 8</p>`
  },
  storingen: { geen: 'De stap is zelf een stappenplan met een voorbeeld.' },
  'vier-cilinders': {
    meer: `<p>Waarom niet gewoon 1–2–3–4? Kijk naar de krukas. Zuigers 1 en 4 staan altijd even hoog. Zuigers 2 en 3 ook, maar dan precies andersom.</p>
      <div data-uh-anim="motor-krukas"></div>
      <p>Na een vonk in cilinder 1 draait de krukas een halve omwenteling. Dan staan 2 en 3 bovenaan. Alleen een van die twee kan nu vonken. Daarna staan 1 en 4 weer boven, en is 4 aan de beurt.</p>
      <p>Er blijven twee volgordes over: 1–3–4–2 en 1–2–4–3. Fabrikanten gebruiken ze allebei. De eerste komt het meest voor.</p>`
  },
  vervolg: [
    { naar: 'wankel.html', tekst: 'Wankelmotor', waarom: 'Daar zie je een motor zonder op en neer gaande zuiger.' },
    { naar: '../turbinelab/index.html', tekst: 'Turbines en centrales', waarom: 'Daar brandt de brandstof aan één stuk door in een gasturbine.' }
  ]
};
