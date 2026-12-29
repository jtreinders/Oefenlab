/* Hulpteksten bij Uitleg van Rijzen (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). */
import './hulpbeelden.js';
const beeld = n => `<div data-uh-anim="${n}"></div>`;
export const HULP = {
  vervolg: [
    {naar: '../../scheikunde/enzymen/index.html', tekst: 'Enzymen', waarom: 'Enzymen in meel knippen zetmeel in suiker. Daar zie je hoe een enzym werkt.'},
    {naar: '../bruin-bakken/index.html', tekst: 'Bruin bakken', waarom: 'Daar zie je hoe de korst van je brood bruin wordt.'}
  ],
  bellen: {snap: `<p>Blaas met een rietje in water. De bellen knappen meteen. Doe er afwasmiddel bij en blaas opnieuw. Nu blijft er schuim staan. Er is dus gas nodig én iets dat het gas vasthoudt. In brood doet het deeg dat.</p>${beeld('rz-rietje')}`},
  gist: {snap: `<p>Zie een gistcel als een klein fabriekje. Aan de ene kant gaat er suiker in. Aan de andere kant komen gas en alcohol eruit. De cel gebruikt de energie die daarbij vrijkomt om te leven en zich te delen.</p>${beeld('rz-fabriek')}`,
    voorkennis: [{naar: '../../scheikunde/reactielab.html', tekst: 'Reactievergelijkingen', waarom: 'Daar oefen je met beginstoffen en producten van een reactie.'}],
    meer: '<p>De vergelijking is C₆H₁₂O₆ → 2 C₂H₆O + 2 CO₂. Dit gebeurt zonder zuurstof. Is er wel genoeg zuurstof, dan verbrandt gist de suiker helemaal tot CO₂ en water. Dat geeft veel meer energie. Bij bier en wijn gebruik je dezelfde gistsoort, <em>Saccharomyces cerevisiae</em>.</p>'},
  warm: {snap: `<p>Een gistcel is net een sporter. In de vrieskou beweegt hij stijf en traag. Op een warme dag gaat het soepel. In een hete sauna valt hij om. Te koud is dus langzaam, te heet is einde oefening.</p>${beeld('rz-sporter')}`,
    meer: '<p>In de gistcel werken <strong>enzymen</strong>. Die werken sneller als het warmer is. Boven een bepaalde temperatuur rollen de eiwitten van het enzym uit. Dan werkt het niet meer. Bakkers kiezen vaak voor 24 tot 28 °C. Dat gaat iets langzamer, maar geeft een betere smaak.</p>'},
  kneden: {snap: `<p>Losse touwtjes houden geen bal tegen. Knoop ze aan elkaar tot een net, en de bal blijft liggen. Kneden doet dat met de eiwitten in het deeg. Hoe beter het net, hoe meer gasbellen er blijven zitten.</p>${beeld('rz-net')}`,
    meer: '<p>Het netwerk bestaat uit twee eiwitten. <strong>Glutenine</strong> maakt het deeg sterk en veerkrachtig. <strong>Gliadine</strong> maakt het rekbaar. Test het met een stukje deeg: trek het voorzichtig uit. Kun je er bijna doorheen kijken zonder dat het scheurt, dan is het goed gekneed.</p>'},
  tijd: {snap: `<p>Blaas een ballon rustig op en hij wordt mooi groot. Blijf je doorblazen, dan wordt het rubber te dun en knapt hij. In deeg zitten duizenden kleine ballonnen. Te lang rijzen laat ze een voor een knappen.</p>${beeld('rz-ballon')}`,
    meer: '<p>Bij langzaam rijzen maken gist en bacteriën ook zuren en andere geurstoffen. <strong>Zuurdesem</strong> gebruikt dat het meest. Daar groeien wilde gisten samen met melkzuurbacteriën. Het zuur geeft smaak en zorgt dat het brood minder snel schimmelt.</p>'},
  poeder: {snap: `<p>Twee mensen willen elkaar een hand geven, maar er zit een dichte deur tussen. Zolang het poeder droog is, gebeurt er niets. Water zet de deur open. Dan vinden het zuur en de base elkaar en ontstaat er gas.</p>${beeld('rz-deur')}`,
    voorkennis: [{naar: '../../scheikunde/zuren-basen/index.html', tekst: 'Zuren en basen', waarom: 'Daar zie je wat er gebeurt als een zuur en een base reageren.'}],
    meer: '<p>Zuiveringszout is natriumwaterstofcarbonaat, NaHCO₃. De reactie is HCO₃⁻ + H⁺ → H₂O + CO₂. Boven ongeveer 60 °C valt het ook zonder zuur langzaam uiteen: 2 NaHCO₃ → Na₂CO₃ + H₂O + CO₂. Dan blijft er soda over. Dat smaakt naar zeep.</p>'},
  oven: {snap: `<p>Leg een half opgeblazen ballon in warm water. Hij wordt boller, zonder dat er lucht bij komt. Warm gas neemt meer ruimte in. Hetzelfde gebeurt met elke bel in het brood.</p>${beeld('rz-warm')}`,
    meer: '<p>Van 20 naar 95 °C zet een gas ongeveer 26% uit. Dat is te weinig om de hele groei te verklaren. De rest komt door waterdamp, door alcohol die verdampt en door CO₂ dat uit het water in het deeg komt. De eerste tien minuten heten bij bakkers de <strong>ovenrijs</strong>.</p>'},
  damp: {snap: `<p>In een maiskorrel zit een druppel water. In de hete pan wordt die druppel damp. De damp duwt de korrel open: pop! In een soes gebeurt hetzelfde, maar dan rustig. De damp blaast het deeg van binnen op.</p>${beeld('rz-popcorn')}`,
    voorkennis: [{naar: '../../scheikunde/stoffenlab.html?onderdeel=zm', tekst: 'Stoffen', waarom: 'Daar zie je waarom een gas veel meer ruimte inneemt dan een vloeistof.'}],
    meer: '<p>Bladerdeeg bestaat uit honderden dunne lagen deeg met boter ertussen. Het vet smelt en houdt de lagen uit elkaar. De damp tilt elke laag een beetje op. In een soufflé en in biscuit werken damp en lucht samen: de geklopte luchtbellen groeien door de warmte.</p>'}
};
