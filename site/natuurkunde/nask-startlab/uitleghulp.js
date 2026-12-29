/* Hulpteksten bij Uitleg van Starten met NaSk (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). Kort: alleen bij een echt struikelpunt. */
import './hulpbeelden.js';
export const HULP = {
  vervolg: [
    { naar: '../veilig-werken/index.html', tekst: 'Veilig werken en practicummateriaal', waarom: 'Daar leer je hoe je veilig proeven doet en hoe het glaswerk heet.' },
    { naar: '../meetinstrumenten/index.html', tekst: 'Meetinstrumenten aflezen', waarom: 'Daar leer je een thermometer, een maatcilinder en andere meters aflezen.' }
  ],
  'vak-nask': { geen: 'zegt alleen wat het vak is' },
  'vak-natuurkunde': { geen: 'noemt de onderwerpen; het kiezen komt bij Eén foto, drie vakken' },
  'vak-scheikunde': {
    snap: `<p>Een <b>stof</b> is hier niet de stof van je trui. En ook niet het stof onder je bed. Het is waar iets uit bestaat: water, zout, ijzer, zuurstof.</p>
<p>Laat je melk te lang staan, dan wordt hij zuur. Er is een stof bij gekomen die er eerst niet in zat. Daar gaat scheikunde over.</p>
<div data-uh-anim="ns-melk"></div>`
  },
  'vak-biologie': { geen: 'noemt alleen waar het vak over gaat' },
  'vak-drie-vakken': {
    snap: `<p>De foto kiest het vak niet. <b>De vraag</b> kiest het vak. Neem een foto van een zwembad:</p>
<ul><li>Waarom krijg je spierpijn van zwemmen? Dat gaat over je lichaam: <b>biologie</b>.</li>
<li>Hoe hard duwt het water je omhoog? Dat gaat over kracht: <b>natuurkunde</b>.</li>
<li>Welke stof maakt het water schoon? Dat gaat over stoffen: <b>scheikunde</b>.</li></ul>
<div data-uh-anim="ns-zwembad"></div>`,
    meer: `<p>Sommige vragen passen bij twee vakken. <i>Waarom is bloed rood?</i> Bloed hoort bij een levend lichaam. Maar de kleur komt door een stof met ijzer erin. Dat is biologie én scheikunde.</p>
<p>Er bestaat zelfs een vak voor: <b>biochemie</b>. De natuur kent geen schoolvakken. Die hebben mensen bedacht.</p>
<div data-uh-anim="ns-bloed"></div>`
  },
  'materiaal-voorwerp': {
    snap: `<p>Let op het woordje <b>van</b>. Neem: <i>een beker van karton</i>.</p>
<ul><li>Vóór <i>van</i> staat het ding: de beker. Dat is het <b>voorwerp</b>.</li>
<li>Achter <i>van</i> staat waar het uit bestaat: karton. Dat is het <b>materiaal</b>.</li></ul>
<p>Maak je er een doos van? Dan is het voorwerp anders, maar het materiaal is hetzelfde.</p>
<div data-uh-anim="ns-beker"></div>`
  },
  'materiaal-eigenschap': {
    snap: `<p>Een eigenschap zegt hoe een materiaal <b>is</b> of wat het <b>kan</b>. Rubber rekt mee, houdt water tegen en is stroef. Daarom maak je er laarzen van.</p>
<p><i>Groot</i> of <i>rond</i> is geen eigenschap van rubber. Dat zegt iets over het voorwerp. Een klein stukje rubber rekt ook.</p>
<div data-uh-anim="ns-laars"></div>`
  },
  'materiaal-kies': {
    snap: `<p><b>Geleiden</b> betekent: doorgeven. Zet een metalen lepel in hete thee. Na een tijdje is ook de bovenkant heet. Het metaal geeft de warmte door.</p>
<p>Een houten lepel blijft bovenaan koel. Hout geeft de warmte slecht door.</p>
<div data-uh-anim="ns-lepel"></div>`,
    meer: `<p>Leg je hand op een metalen tafelpoot en daarna op het houten blad. Het metaal voelt kouder. Toch zijn ze <b>even warm</b>: ze staan in dezelfde kamer.</p>
<p>Metaal geeft de warmte van je hand snel door. Je hand koelt af, en dat voel je als kou.</p>
<div data-uh-anim="ns-tafel"></div>`
  },
  'materiaal-meer-materialen': { geen: 'zelfde idee als de vorige stap; het beeld laat het zien' },
  'verandering-zelfde-stof': {
    snap: `<p>Chocola smelt in je hand. Hij wordt zacht en krijgt een andere vorm. Maar het is nog steeds chocola. Leg je hem in de koelkast, dan wordt hij weer hard.</p>
<p>Alleen de <b>vorm</b> is dus veranderd. De stof niet.</p>
<div data-uh-anim="ns-chocola"></div>`
  },
  'verandering-deeltjes': {
    snap: `<p>Denk aan je klas. In de les zit iedereen op een vaste plek. In de pauze loopt iedereen door elkaar. Het ziet er heel anders uit, maar het zijn <b>dezelfde leerlingen</b>.</p>
<p>Zo is het ook met de deeltjes. Ze krijgen een andere plek. Ze worden geen andere deeltjes.</p>
<div data-uh-anim="ns-klas"></div>`
  },
  'verandering-nieuwe-stof': {
    snap: `<p>IJs dat smelt, kun je weer laten bevriezen. Met roest lukt zoiets niet. Koel je een roestige spijker af, dan blijft hij roestig.</p>
<p>Het ijzer heeft zich verbonden met zuurstof en water. Samen vormen ze iets anders. Roest is bruin en brokkelig. IJzer is glanzend en sterk.</p>
<div data-uh-anim="ns-roest"></div>`,
    meer: `<p>Wat weegt meer: een spijker, of diezelfde spijker met alle roest erbij? De roestige spijker. Er is zuurstof uit de lucht en water <b>bij gekomen</b>.</p>
<p>Je ziet dus alleen ijzer dat kapotgaat. Maar er komt juist stof bij.</p>
<div data-uh-anim="ns-spijker"></div>`
  },
  'verandering-verdwenen': {
    snap: `<p>Hang een nat T-shirt aan de lijn. Na een paar uur is het droog. Het water zit nu in de lucht.</p>
<p>Je kunt het ook terugkrijgen. Haal op een warme dag een koude fles uit de koelkast. De buitenkant wordt nat. Dat water komt <b>uit de lucht</b>, niet uit de fles.</p>
<div data-uh-anim="ns-shirt"></div>`
  },
  'verandering-beslis': {
    snap: `<p>Vergelijk twee dingen die je met papier kunt doen.</p>
<ul><li>Je <b>knipt</b> het. Je hebt snippers. Dat is nog papier. Dus: natuurkundig.</li>
<li>Je <b>verbrandt</b> het. Er ligt as en er gaat rook weg. Het papier is er niet meer. Dus: scheikundig.</li></ul>
<p>Kijk dus niet of iets er anders uitziet. Kijk of de stof er nog is.</p>
<div data-uh-anim="ns-papier"></div>`
  }
};
