// Inhoud van Basketbal: uitleg (kaarten) en oefenvragen per onderdeel.
// Borden in fracties van het veld (28 × 15 m): x = 0 is de achterlijn links, x = 1 rechts. Blauw (A) valt aan op de basket rechts.
// Eigen formulering op basis van de FIBA Official Basketball Rules 2026 en de NBB.
import {schotWaarde, inBucket, opVoorhelft, vrijeLijnen} from './regels.js';

const L = 28, W = 15;
const afstand = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const vrijVoor = van => actors => vrijeLijnen(actors, van, 1).filter(r => r.vrij).map(r => r.id);

export const modules = [
  {id:'spel', name:'1. Het spel', vrij:'schot'},
  {id:'bal', name:'2. Lopen met de bal', vrij:'passlijnen'},
  {id:'tijd', name:'3. Uit, tijd en ruimte', vrij:'uit'},
  {id:'fouten', name:'4. Fouten', vrij:'fout'},
  {id:'samenspelen', name:'5. Samen spelen', vrij:'passlijnen'}
];
export const rondes = ['Basis', 'Verder'];
export const TACTIEK = '../../natuurkunde/tactieklab/index.html#basketbal/uitleg';

// Een aanval van blauw met vijf spelers en vijf verdedigers.
const aanval = {A1:[.66,.5], A2:[.78,.12], A3:[.78,.88], A4:[.92,.08], A5:[.88,.68], B1:[.72,.46], B2:[.81,.2], B3:[.81,.8], B4:[.92,.2], B5:[.9,.6]};

export const kaarten = {
  spel: [
    {id:'doel-spel', titel:'Het doel van het spel', tekst:'<p>Twee teams van <strong>vijf spelers</strong> proberen de bal door de ring van de tegenstander te gooien. De ring hangt op <strong>3,05 meter</strong>.</p><p>Blauw valt in dit lab aan op de basket rechts. Oranje valt aan op de basket links.</p>',
      bord:{stand:{...aanval, bal:[.67,.53]}, pijlen:[{van:'A1', naar:[.94,.5], soort:'pass', label:'schot'}]},
      alt:'Vijf blauwe aanvallers tegen vijf oranje verdedigers. Blauw 1 schiet op de basket rechts.'},
    {id:'veld', titel:'Het veld', tekst:'<ul><li>Het veld is <strong>28 bij 15 meter</strong>, met een middenlijn en een middencirkel.</li><li>Onder elke basket ligt een rechthoek: de <strong>bucket</strong> (het beperkte gebied).</li><li>De boog op 6,75 meter van de ring is de <strong>driepuntslijn</strong>.</li><li>De streep voor de bucket is de <strong>vrijeworplijn</strong>.</li></ul>',
      bord:{stand:{}, heelVeld:true, labels:[{x:.9,y:.32,t:'bucket'},{x:.69,y:.2,t:'driepuntslijn'},{x:.5,y:.62,t:'middencirkel'},{x:.79,y:.72,t:'vrijeworplijn'}]},
      alt:'Leeg basketbalveld met de bucket, de driepuntslijn, de middencirkel en de vrijeworplijn.'},
    {id:'hoeveel-punten', titel:'Hoeveel punten?', tekst:'<ul><li>Een schot van <strong>binnen</strong> de driepuntslijn telt <strong>2 punten</strong>. Sta je óp de lijn, dan is het ook 2.</li><li>Een schot van <strong>achter</strong> de driepuntslijn telt <strong>3 punten</strong>.</li><li>Een <strong>vrije worp</strong> telt 1 punt.</li></ul>',
      bord:{stand:{A1:[.62,.5], A5:[.86,.45], bal:[.63,.53]}, labels:[{x:.62,y:.35,t:'3 punten'},{x:.86,y:.3,t:'2 punten'}]},
      alt:'Blauw 1 staat achter de driepuntslijn (3 punten), blauw 5 dicht bij de basket (2 punten).'},
    {id:'begin-tijd', titel:'Begin en tijd', tekst:'<p>De wedstrijd begint met een <strong>sprongbal</strong> in de middencirkel. De scheidsrechter gooit de bal op tussen twee spelers.</p><p>Een wedstrijd duurt <strong>vier periodes van 10 minuten</strong>. De klok stopt als de bal dood is, bijvoorbeeld bij een fout of als de bal uit is. Op school speel je vaak korter.</p>',
      bord:{stand:{A4:[.485,.5], B4:[.515,.5], bal:[.5,.46], A1:[.42,.3], B1:[.58,.7]}},
      alt:'Blauw 4 en oranje 4 springen in de middencirkel om de bal.'},
    {id:'na-score', titel:'Na een score', tekst:'<p>Heeft blauw gescoord? Dan brengt <strong>oranje</strong> de bal in, van achter de eigen achterlijn. Oranje valt daarna aan op de andere basket.</p>',
      bord:{stand:{B1:[1.01,.6], bal:[1.004,.58], B2:[.85,.35], A1:[.8,.55]}, pijlen:[{van:'B1', naar:'B2', soort:'pass', label:'inbrengen'}]},
      alt:'Oranje 1 staat achter de achterlijn rechts en brengt de bal in naar oranje 2.'}
  ],
  bal: [
    {id:'dribbelen', titel:'Dribbelen', tekst:'<p>Wil je met de bal doorlopen? Dan <strong>dribbel</strong> je: je stuitert de bal met één hand op de grond. Bij een vangbal in beweging of het beëindigen van een dribbel mag je nog maximaal twee stappen zetten om te stoppen, passen of schieten.</p><p>Je mag van hand wisselen, maar je raakt de bal steeds met één hand tegelijk.</p>',
      bord:{stand:{A1:[.55,.5], bal:[.565,.53], B1:[.68,.5]}, pijlen:[{van:'A1', naar:[.7,.3], soort:'loop', label:'dribbel'}]},
      alt:'Blauw 1 dribbelt langs oranje 1.'},
    {id:'lopen-passen', titel:'Lopen (passen)', tekst:'<p>Vang je de bal <strong>terwijl je beweegt</strong>, of beëindig je in beweging je dribbel? Dan mag je hooguit <strong>twee stappen</strong> zetten om te stoppen, passen of schieten. Stap 1 begint zodra na balcontrole één voet of beide voeten de grond raken. Stap 2 volgt wanneer de andere voet of beide voeten de grond raken. Bij die loopstappen mag je niet twee keer achter elkaar met dezelfde voet landen.</p><p>Wil je na de vangbal beginnen met dribbelen? Laat de bal dan vóór stap 2 los. Vang je de bal terwijl je stilstaat met twee voeten op de grond? Dan geldt de regel van het standbeen, niet de regel van twee stappen. Overtreed je de loopregel, dan krijgt de tegenstander de bal.</p>',
      bord:{stand:{A2:[.72,.3], bal:[.73,.33]}, pijlen:[{van:'A2', naar:[.8,.38], soort:'loop', label:'1'},{van:[.8,.38], naar:[.87,.45], soort:'loop', label:'2'}]},
      alt:'Blauw 2 vangt de bal in beweging. De twee genummerde pijlen tonen de looproute van stap 1 en 2 naar de basket.'},
    {id:'pivot', titel:'De pivot', tekst:'<p>Vang je de bal terwijl je stilstaat met beide voeten op de grond? Zodra je één voet optilt, wordt de andere voet je <strong>standbeen</strong> (pivotvoet). Bij het draaien houd je die voet op dezelfde plek en verzet je alleen de vrije voet.</p><p>Wil je beginnen te dribbelen? Laat de bal los vóór je je standbeen optilt. Bij een pass of schot mag je van je standbeen afspringen, maar geen voet terug op de grond zetten voordat de bal los is. Overtreed je dit, dan is het lopen.</p>',
      bord:{stand:{A3:[.65,.7], bal:[.66,.67], B3:[.7,.65]}, nadruk:['A3']},
      alt:'Blauw 3 staat stil met de bal en draait weg van oranje 3.'},
    {id:'dubbel-dribbelen', titel:'Dubbel dribbelen', tekst:'<p>Heb je gedribbeld en pak je de bal vast? Dan mag je <strong>niet opnieuw dribbelen</strong>. Je moet passen of schieten.</p><p>Ook met twee handen tegelijk dribbelen is fout. Opnieuw dribbelen mag pas als iemand anders de bal heeft geraakt, of na een schot.</p>',
      bord:{stand:{A1:[.6,.5], bal:[.61,.53], B1:[.65,.48], A2:[.75,.2]}, pijlen:[{van:'A1', naar:'A2', soort:'pass', label:'passen of schieten'}]},
      alt:'Blauw 1 heeft de bal vastgepakt en moet nu passen naar blauw 2.'},
    {id:'passen-naar-vrije', titel:'Passen naar een vrije speler', tekst:'<p>Een pass gaat sneller dan een dribbel. Speel de bal naar een medespeler zonder tegenstander in de passlijn.</p><p>Op het bord: groene ring = vrij, rode ring = een tegenstander staat in de weg.</p>',
      bord:{stand:{...aanval, bal:[.67,.53]}, passlijnen:'A1'},
      alt:'Blauw 1 heeft de bal. Het bord laat zien welke medespelers vrij zijn.'}
  ],
  tijd: [
    {id:'lijn-uit', titel:'De lijn is uit', tekst:'<p>Bij basketbal is de <strong>lijn al uit</strong>. Raakt de bal, of een speler met de bal, de lijn of de grond erbuiten? Dan is de bal uit.</p><p>Het andere team brengt de bal in vanaf die plek. Je hebt daarvoor <strong>5 seconden</strong>.</p>',
      bord:{stand:{A2:[.7,.03], bal:[.71,0], B2:[.72,.12]}, labels:[{x:.71,y:.16,t:'op de lijn = uit'}]},
      alt:'Blauw 2 staat met de bal op de zijlijn.'},
    {id:'drie-seconden', titel:'Drie seconden', tekst:'<p>Een aanvaller mag niet langer dan <strong>3 seconden</strong> in de bucket van de tegenstander staan, zolang zijn team de bal heeft op de voorhelft.</p><p>Zo kan niemand steeds onder de basket blijven wachten.</p>',
      bord:{stand:{...aanval, A5:[.9,.5], bal:[.67,.53]}, nadruk:['A5'], labels:[{x:.9,y:.27,t:'max. 3 seconden'}]},
      alt:'Blauw 5 staat in de bucket van oranje.'},
    {id:'acht-seconden', titel:'Acht seconden', tekst:'<p>Krijgt je team de bal op de eigen helft? Dan moet de bal binnen <strong>8 seconden</strong> over de middenlijn naar de voorhelft.</p>',
      bord:{stand:{A1:[.3,.5], bal:[.31,.53], B1:[.38,.5]}, pijlen:[{van:'A1', naar:[.56,.45], soort:'loop', label:'binnen 8 s'}]},
      alt:'Blauw 1 dribbelt vanaf de eigen helft naar de middenlijn.'},
    {id:'vierentwintig-seconden', titel:'Vierentwintig seconden', tekst:'<p>Je team heeft <strong>24 seconden</strong> om te schieten. De bal moet dan de ring raken of erin gaan. Lukt dat niet, dan krijgt de tegenstander de bal.</p><p>Na een schot dat de ring raakt en een aanvallende rebound begint de klok bij 14 seconden.</p>',
      bord:{stand:{...aanval, bal:[.67,.53]}, labels:[{x:.5,y:.08,t:'24 seconden'}]},
      alt:'Blauw valt aan. De schotklok loopt.'},
    {id:'niet-terugspelen', titel:'Niet terugspelen', tekst:'<p>Is de bal op je voorhelft? Dan mag je team hem <strong>niet terugspelen</strong> naar de eigen helft en daar weer aanraken.</p><p>Gebeurt het toch, dan krijgt de tegenstander de bal.</p>',
      bord:{stand:{A1:[.56,.5], A2:[.42,.4], bal:[.57,.53], B1:[.62,.5]}, pijlen:[{van:'A1', naar:'A2', soort:'pass', label:'mag niet'}], labels:[{x:.5,y:.85,t:'middenlijn'}]},
      alt:'Blauw 1 staat op de voorhelft en speelt terug naar blauw 2 op de eigen helft. Dat mag niet.'}
  ],
  fouten: [
    {id:'contact', titel:'Contact', tekst:'<p>Basketbal is een spel <strong>zonder duwen</strong>. Duwen, vasthouden, slaan op de arm of iemand blokkeren is een <strong>persoonlijke fout</strong>.</p><p>De verdediger mag wel de weg afsnijden, als hij er eerst staat.</p>',
      bord:{stand:{A1:[.7,.4], B1:[.72,.43], bal:[.71,.37]}, nadruk:['B1']},
      alt:'Oranje 1 houdt blauw 1 vast.'},
    {id:'vijf-fouten', titel:'Vijf fouten', tekst:'<p>Elke persoonlijke fout wordt genoteerd. Een speler met <strong>vijf fouten</strong> moet eruit en mag niet meer meedoen.</p>',
      bord:{stand:{B3:[.8,.7]}, nadruk:['B3']},
      alt:'Oranje 3 heeft vijf fouten.'},
    {id:'fout-schot', titel:'Fout bij een schot', tekst:'<p>Wordt een schutter geraakt <strong>terwijl hij schiet</strong>?</p><ul><li>Gaat de bal erin? Dan telt het doelpunt, en hij krijgt <strong>1 vrije worp</strong> erbij.</li><li>Gaat de bal mis? Dan krijgt hij evenveel vrije worpen als het schot waard was: <strong>2 of 3</strong>.</li></ul>',
      bord:{stand:{A5:[.86,.45], B5:[.89,.47], bal:[.87,.42]}, nadruk:['B5']},
      alt:'Oranje 5 raakt blauw 5 op de arm terwijl die schiet.'},
    {id:'teamfouten', titel:'Teamfouten', tekst:'<p>Alle fouten van een team in één periode samen heten <strong>teamfouten</strong>.</p><p>Heeft een team al <strong>4 teamfouten</strong> in een periode? Dan krijgt de tegenstander vanaf de 5e fout <strong>2 vrije worpen</strong>, ook bij een fout zonder schot.</p>',
      bord:{stand:{A1:[.6,.5], B1:[.62,.53], bal:[.61,.47]}, nadruk:['B1']},
      alt:'Oranje 1 maakt een fout op blauw 1 op de voorhelft.'},
    {id:'vrije-worp', titel:'De vrije worp', tekst:'<p>Een vrije worp neem je van achter de <strong>vrijeworplijn</strong>, zonder tegenstander. Je hebt 5 seconden. De andere spelers staan langs de bucket en lopen pas mee als de bal is losgelaten.</p><p>Nieuw sinds oktober 2026: de onsportieve fout heet niet meer zo. Er is nu de <strong>verstorende fout</strong> (een snelle aanval bewust stoppen) en de <strong>flagrante fout</strong> (roekeloos of hard contact). Daarvoor krijg je vrije worpen én de bal.</p>',
      bord:{stand:{A5:[.78,.5], bal:[.775,.53], B4:[.84,.36], B5:[.84,.64], A4:[.88,.36], A3:[.88,.64]}, heelVeld:false},
      alt:'Blauw 5 staat bij de vrijeworplijn. De anderen staan langs de bucket.'}
  ],
  samenspelen: [
    {id:'ruimte-maken', titel:'Ruimte maken', tekst:'<p>Sta niet allemaal bij de bal. Verdeel je over de plekken rond de driepuntslijn. Dat heet <strong>spacing</strong>.</p><p>Zo heeft de speler met de bal ruimte, en elke verdediger moet kiezen.</p>',
      bord:{stand:{A1:[.66,.5], A2:[.78,.1], A3:[.78,.9], A4:[.93,.05], A5:[.93,.95], bal:[.67,.53]}},
      alt:'Vijf blauwe spelers staan verspreid rond de driepuntslijn.'},
    {id:'pass-snijd', titel:'Pass en snijd', tekst:'<p>Geef een pass en <strong>snijd</strong> meteen naar de basket. Is je verdediger te laat, dan krijg je de bal terug vlak bij de ring.</p>',
      bord:{stand:{A1:[.66,.5], A2:[.78,.15], B1:[.7,.5], B2:[.8,.22], bal:[.67,.53]}, pijlen:[{van:'A1', naar:'A2', soort:'pass', label:'1'},{van:'A1', naar:[.9,.45], soort:'loop', label:'2: snijden'}]},
      alt:'Blauw 1 passt naar blauw 2 en snijdt dan naar de basket.'},
    {id:'mandekking', titel:'Mandekking', tekst:'<p>Bij <strong>mandekking</strong> heeft elke verdediger zijn eigen tegenstander. Sta tussen je tegenstander en de <strong>basket</strong>, iets naar de bal toe.</p>',
      bord:{stand:{...aanval, bal:[.67,.53]}},
      alt:'Elke oranje verdediger staat tussen zijn blauwe tegenstander en de basket.'},
    {id:'helpen', titel:'Helpen', tekst:'<p>Komt de balbezitter langs zijn verdediger? Dan <strong>helpt</strong> een andere verdediger en stapt in de weg. Daarna gaat hij snel terug naar zijn eigen man.</p>',
      bord:{stand:{A2:[.86,.3], bal:[.87,.33], B2:[.8,.22], A5:[.9,.7], B5:[.88,.45]}, pijlen:[{van:'B5', naar:[.88,.37], soort:'druk', label:'helpen'}]},
      alt:'Blauw 2 rijdt naar de basket. Oranje 5 stapt in de weg.'},
    {id:'verder-tactiek', titel:'Verder met tactiek', tekst:`<p>Ken je de regels en kun je samenspelen? Dan kun je verder met <strong>tactiek</strong>: de 5-out-aanval, backdoor, de 2-3 zone en helpverdediging.</p><p><a class="btn sec" href="${TACTIEK}">Naar Tactiek bij teamsporten →</a></p>`,
      bord:{stand:{...aanval, bal:[.67,.53]}},
      alt:'Blauw valt aan tegen oranje.'}
  ]
};

export const vragen = {
  spel: [
    {ronde:1, type:'kies', vraag:'Hoeveel spelers heeft een basketbalteam in het veld?', bord:{stand:{...aanval}}, alt:'Vijf blauwe en vijf oranje spelers.',
      opties:[['Vijf'], ['Zes','Dat is bij volleybal.'], ['Zeven','Dat is bij handbal.']], hint:'Tel de blauwe spelers.', uitleg:'Vijf spelers per team.'},
    {ronde:1, type:'kies', vraag:'Blauw 1 schiet raak van achter de driepuntslijn. Hoeveel punten?', schot:{plek:[.62,.5]}, bord:{stand:{A1:[.62,.5], bal:[.63,.53]}}, alt:'Blauw 1 staat ver achter de driepuntslijn.',
      opties:[['3 punten'], ['2 punten','Hij staat achter de driepuntslijn.'], ['1 punt','Dat is een vrije worp.']], hint:'Waar staat hij ten opzichte van de boog?', uitleg:'Achter de driepuntslijn telt een schot 3 punten.'},
    {ronde:1, type:'kies', vraag:'Blauw 5 schiet raak vlak bij de basket. Hoeveel punten?', schot:{plek:[.88,.45]}, bord:{stand:{A5:[.88,.45], bal:[.89,.42]}}, alt:'Blauw 5 staat dicht bij de basket.',
      opties:[['2 punten'], ['3 punten','Hij staat binnen de driepuntslijn.'], ['1 punt','Dat is alleen een vrije worp.']], hint:'Binnen of buiten de boog?', uitleg:'Binnen de driepuntslijn: 2 punten.'},
    {ronde:1, type:'kies', vraag:'Hoeveel punten is een raak vrije worp?', bord:{stand:{A5:[.78,.5], bal:[.775,.53]}}, alt:'Blauw 5 staat bij de vrijeworplijn.',
      opties:[['1 punt'], ['2 punten','Een vrije worp is minder waard.'], ['3 punten','Dat is een schot van ver.']], hint:'Het is het kleinste aantal.', uitleg:'Een vrije worp telt 1 punt.'},
    {ronde:1, type:'plek', vraag:'Klik in de bucket waar blauw op aanvalt.', bord:{stand:{}}, alt:'Leeg basketbalveld.',
      goed:p => inBucket(p, 'A'), mis:p => inBucket(p, 'B') ? 'Dat is de bucket bij de basket van blauw zelf. Blauw valt rechts aan.' : 'De bucket is de rechthoek onder de basket.', hint:'De rechthoek onder de basket rechts.', uitleg:'De bucket is de rechthoek onder de basket.'},
    {ronde:1, type:'kies', vraag:'Hoe begint een basketbalwedstrijd?', bord:{stand:{A4:[.485,.5], B4:[.515,.5], bal:[.5,.46]}}, alt:'Twee spelers in de middencirkel.',
      opties:[['Met een sprongbal in de middencirkel'], ['Met inbrengen achter de achterlijn','Dat doe je na een score.'], ['Met een vrije worp','Een vrije worp volgt na een fout.']], hint:'Kijk naar het bord.', uitleg:'De wedstrijd begint met een sprongbal in de middencirkel.'},
    {ronde:2, type:'kies', vraag:'Blauw 1 staat met één voet óp de driepuntslijn en schiet raak. Hoeveel punten?', schot:{plek:[19.675 / 28, .5]}, bord:{stand:{A1:[19.675 / 28, .5], bal:[19.9 / 28, .53]}}, alt:'Blauw 1 staat op de driepuntslijn.',
      opties:[['2 punten'], ['3 punten','De lijn hoort bij het tweepuntsgebied.'], ['Het telt niet','Het schot telt gewoon.']], hint:'Hoort de lijn bij het driepuntsgebied?', uitleg:'Op de driepuntslijn staan telt als 2 punten.'},
    {ronde:2, type:'plek', vraag:'Klik op een plek waar een raak schot van blauw 3 punten waard is.', bord:{stand:{}}, alt:'Leeg basketbalveld.',
      goed:p => p.x > 14 && schotWaarde(p, 'A') === 3, mis:p => p.x <= 14 ? 'Dat is de eigen helft van blauw. Schiet op de voorhelft.' : 'Daar staat je binnen de driepuntslijn: 2 punten.', hint:'Achter de boog, op de helft waar blauw aanvalt.', uitleg:'Achter de driepuntslijn telt een schot 3 punten.'},
    {ronde:2, type:'kies', vraag:'Blauw 4 staat in de hoek, vlak bij de achterlijn, buiten de rechte lijn. Hoeveel punten is een raak schot?', schot:{plek:[.96,.03]}, bord:{stand:{A4:[.96,.03], bal:[.965,.06]}}, alt:'Blauw 4 staat in de hoek van het veld.',
      opties:[['3 punten'], ['2 punten','In de hoek loopt de driepuntslijn recht. Hij staat erbuiten.'], ['Het mag niet vanuit de hoek','Schieten mag overal op het veld.']], hint:'In de hoek is de driepuntslijn een rechte lijn.', uitleg:'In de hoek is de driepuntslijn dichter bij de ring. Hij staat erachter: 3 punten.'},
    {ronde:2, type:'kies', vraag:'Blauw scoort. Wat gebeurt er daarna?', bord:{stand:{B1:[1.01,.6], bal:[1.004,.58], B2:[.85,.35]}}, alt:'Oranje 1 staat achter de achterlijn rechts.',
      opties:[['Oranje brengt de bal in achter de eigen achterlijn'], ['Sprongbal in de middencirkel','Die is alleen aan het begin.'], ['Blauw krijgt de bal terug','Na een score is de tegenstander aan de beurt.']], hint:'Wie is nu aan de beurt?', uitleg:'Na een score brengt de tegenstander de bal in, achter de eigen achterlijn.'},
    {ronde:2, type:'kies', vraag:'Hoe lang duurt een basketbalwedstrijd volgens de FIBA-regels?', bord:{stand:{}}, alt:'Leeg basketbalveld.',
      opties:[['Vier periodes van 10 minuten'], ['Twee helften van 20 minuten','Basketbal speel je in vier periodes.'], ['Vier periodes van 12 minuten','Dat is de NBA.']], hint:'Het zijn vier stukken.', uitleg:'Vier periodes van 10 minuten. De klok stopt als de bal dood is.'}
  ],
  bal: [
    {ronde:1, type:'kies', vraag:'Blauw 2 vangt de bal in beweging. Bij welke actie fluit je voor lopen?', bord:{stand:{A2:[.72,.3], bal:[.73,.33]}, pijlen:[{van:'A2', naar:[.88,.48], soort:'loop'}]}, alt:'Blauw 2 vangt de bal in beweging en loopt richting de basket.',
      opties:[['Hij zet drie stappen met de bal vast'], ['Hij zet een stap met rechts en daarna links, springt en schiet vóór hij landt','Na een vangbal in beweging mag hij twee stappen zetten om te schieten.'], ['Hij laat de bal vóór stap 2 los om te gaan dribbelen','Dat mag na een vangbal in beweging.']], hint:'Hoeveel stappen mag je na een vangbal in beweging zetten om te stoppen, passen of schieten?', uitleg:'Drie stappen na de vangbal in beweging met de bal vast zijn te veel. Twee stappen om te stoppen, passen of schieten mag, of bij het beginnen van een dribbel de bal vóór stap 2 loslaten. Oranje krijgt de bal bij lopen.'},
    {ronde:1, type:'kies', vraag:'Fluit jij? Blauw 1 dribbelt, pakt de bal vast en begint weer te dribbelen.', bord:{stand:{A1:[.6,.5], bal:[.61,.53], B1:[.66,.48]}}, alt:'Blauw 1 heeft de bal en oranje 1 staat voor hem.',
      opties:[['Dubbel dribbelen: oranje krijgt de bal'], ['Doorspelen','Na het vastpakken mag je niet opnieuw dribbelen.'], ['Lopen','Het heet dubbel dribbelen.']], hint:'Mag je na het vastpakken weer dribbelen?', uitleg:'Opnieuw dribbelen na het vastpakken is dubbel dribbelen.'},
    {ronde:1, type:'kies', vraag:'Blauw 1 vangt de bal in stilstand en heeft een standbeen gekozen. Hoe begint hij goed te dribbelen?', bord:{stand:{A1:[.55,.5], bal:[.565,.53]}}, alt:'Blauw 1 met de bal, klaar om te dribbelen.',
      opties:[['Bal los voordat het standbeen omhooggaat; met één hand tegelijk dribbelen'], ['Eerst het standbeen optillen, daarna de bal loslaten','Dat is lopen: vóór het optillen van het standbeen moet de bal al los zijn.'], ['De bal telkens met twee handen tegelijk stuiteren','Je dribbelt met één hand tegelijk; met twee handen tegelijk is fout.']], hint:'Denk aan het moment van loslaten én het aantal handen.', uitleg:'Laat de bal eerst los, til daarna pas het standbeen op en dribbel met één hand tegelijk. Wisselen van hand mag.'},
    {ronde:1, type:'kies', vraag:'Blauw 3 vangt de bal terwijl hij stilstaat met beide voeten op de grond. Hoe mag hij daarna bewegen terwijl hij de bal vasthoudt?', bord:{stand:{A3:[.65,.7], bal:[.66,.67], B3:[.7,.65]}}, alt:'Blauw 3 staat stil met de bal, oranje 3 voor hem.',
      opties:[['Draaien op zijn standbeen'], ['Twee stappen naar voren zetten','De twee-stappenregel geldt niet bij vangen vanuit stilstand.'], ['Zijn beide voeten tijdens het draaien verzetten','Bij het draaien moet zijn standbeen op dezelfde plek blijven.']], hint:'Welke voet wordt het standbeen zodra hij de andere optilt?', uitleg:'Zodra hij één voet optilt, wordt de andere het standbeen. Hij mag om die voet draaien, maar niet zomaar twee stappen zetten.'},
    {ronde:1, type:'speler', vraag:'Blauw 1 heeft de bal. Klik op een medespeler die vrij aanspeelbaar is.', bord:{stand:{A1:[.62,.5], bal:[.63,.53], A2:[.8,.12], B2:[.72,.3], A3:[.78,.85], A5:[.88,.55], B5:[.75,.52]}},
      alt:'Blauw 1 heeft de bal. Oranje 2 staat tussen blauw 1 en blauw 2, oranje 5 tussen blauw 1 en blauw 5. Blauw 3 staat onderaan.',
      goed:vrijVoor('A1'), hint:'Staat er een tegenstander op de lijn tussen blauw 1 en de medespeler?', uitleg:'Alleen een medespeler zonder tegenstander in de passlijn is vrij.', toonLijnen:'A1'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Blauw 1 dribbelt, schiet, mist en pakt zelf de rebound. Mag hij weer dribbelen?', bord:{stand:{A1:[.88,.45], bal:[.9,.45]}}, alt:'Blauw 1 pakt de rebound onder de basket.',
      opties:[['Ja, na een schot mag je opnieuw dribbelen'], ['Nee, dat is dubbel dribbelen','Na een schot op de basket begint het opnieuw.'], ['Nee, dat is lopen','Hij mag opnieuw dribbelen.']], hint:'Wat telt als einde van een dribbel?', uitleg:'Na een schot op de basket mag je opnieuw dribbelen.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Blauw 3 staat stil met de bal, tilt zijn standbeen op en zet het weer neer voordat hij passt.', bord:{stand:{A3:[.65,.7], bal:[.66,.67], B3:[.7,.65]}, nadruk:['A3']}, alt:'Blauw 3 staat met de bal.',
      opties:[['Lopen: oranje krijgt de bal'], ['Doorspelen','Voor een pass mag je je standbeen optillen, maar geen voet terugzetten voordat je de bal loslaat.'], ['Dubbel dribbelen','Hij dribbelde niet.']], hint:'Zet hij zijn standbeen terug vóór of nadat hij de bal loslaat?', uitleg:'Bij een pass of schot mag je afspringen van je standbeen. Je mag geen voet terugzetten voordat de bal los is. Hij doet dat toch: lopen.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Blauw 1 verliest de bal bij het dribbelen. Oranje 1 raakt hem aan. Blauw 1 pakt hem weer en dribbelt verder.', bord:{stand:{A1:[.6,.5], B1:[.63,.52], bal:[.615,.56]}}, alt:'De bal rolt tussen blauw 1 en oranje 1.',
      opties:[['Doorspelen: een tegenstander raakte de bal'], ['Dubbel dribbelen','Na aanraking door een tegenstander mag je opnieuw dribbelen.'], ['Lopen','Hij dribbelde.']], hint:'Wie raakte de bal tussendoor?', uitleg:'Heeft een tegenstander de bal geraakt, dan mag je opnieuw dribbelen.'},
    {ronde:2, type:'sleep', speler:'A2', vraag:'Blauw 2 staat achter oranje 2. Sleep hem naar een plek waar blauw 1 hem vrij kan aanspelen.', bord:{stand:{A1:[.62,.5], bal:[.63,.53], A2:[.82,.3], B2:[.72,.4], B1:[.68,.55]}, toonLijnen:'A1'},
      alt:'Oranje 2 staat tussen blauw 1 en blauw 2.',
      goed:actors => vrijeLijnen(actors, 'A1', 1).find(r => r.id === 'A2').vrij, mis:() => 'Er staat nog een tegenstander in de passlijn.', hint:'Stap opzij, weg van de lijn door oranje 2.', uitleg:'Een paar meter opzij en de passlijn is vrij.'},
    {ronde:2, type:'kies', vraag:'Wat gaat sneller over het veld?', bord:{stand:{A1:[.4,.5], A2:[.7,.3], bal:[.41,.53]}, pijlen:[{van:'A1', naar:'A2', soort:'pass'}]}, alt:'Blauw 1 passt naar blauw 2 ver vooruit.',
      opties:[['Een pass'], ['Een dribbel','Een bal door de lucht is sneller dan lopen.'], ['Allebei even snel','Een pass is sneller.']], hint:'De bal vliegt.', uitleg:'Een pass is sneller dan een dribbel.'}
  ],
  tijd: [
    {ronde:1, type:'kies', vraag:'Fluit jij? Blauw 2 staat met één voet op de zijlijn terwijl hij de bal heeft.', bord:{stand:{A2:[.7,.01], bal:[.71,.04], B2:[.72,.15]}}, alt:'Blauw 2 heeft de bal en staat op de zijlijn.',
      opties:[['Uit: oranje brengt de bal in'], ['Doorspelen, de lijn is nog in','Bij basketbal is de lijn uit.'], ['Sprongbal','Het is gewoon uit.']], hint:'Is de lijn in of uit bij basketbal?', uitleg:'Bij basketbal is de lijn uit. Oranje brengt de bal in.'},
    {ronde:1, type:'kies', vraag:'Hoe lang mag een aanvaller in de bucket van de tegenstander staan?', bord:{stand:{A5:[.9,.5], B5:[.88,.6]}, nadruk:['A5']}, alt:'Blauw 5 staat in de bucket.',
      opties:[['Hooguit 3 seconden'], ['Hooguit 5 seconden','Dat is de tijd om in te brengen.'], ['Zo lang als hij wil','Er is een grens.']], hint:'Het is de kortste tijdregel.', uitleg:'Hooguit 3 seconden.'},
    {ronde:1, type:'kies', vraag:'Hoeveel tijd heeft een team om de bal over de middenlijn te krijgen?', bord:{stand:{A1:[.3,.5], bal:[.31,.53], B1:[.38,.5]}}, alt:'Blauw 1 staat met de bal op de eigen helft.',
      opties:[['8 seconden'], ['24 seconden','Dat is de tijd om te schieten.'], ['3 seconden','Dat is de tijd in de bucket.']], hint:'Het is een korte tijd.', uitleg:'Binnen 8 seconden moet de bal op de voorhelft zijn.'},
    {ronde:1, type:'kies', vraag:'Hoeveel tijd heeft een team om te schieten?', bord:{stand:{...aanval, bal:[.67,.53]}}, alt:'Blauw valt aan.',
      opties:[['24 seconden'], ['30 seconden','Het is minder.'], ['Geen grens','Er is een schotklok.']], hint:'Kijk naar de schotklok.', uitleg:'Een team heeft 24 seconden om te schieten.'},
    {ronde:1, type:'kies', vraag:'Fluit jij? Oranje 2 tikt de bal tegen blauw 2 aan en de bal gaat uit. Wie brengt in?', uit:'A', bord:{stand:{A2:[.7,.05], B2:[.72,.12], bal:[.71,-.03]}}, alt:'De bal gaat via blauw 2 over de zijlijn.',
      opties:[['Oranje'], ['Blauw','Blauw raakte de bal het laatst.'], ['Sprongbal','Het is duidelijk wie hem het laatst raakte.']], hint:'Wie raakte de bal het laatst?', uitleg:'Blauw raakte de bal het laatst. Oranje brengt in.'},
    {ronde:1, type:'plek', vraag:'Klik op een plek waar blauw 5 niet langer dan 3 seconden mag staan.', bord:{stand:{}}, alt:'Leeg basketbalveld.',
      goed:p => inBucket(p, 'A'), mis:() => 'Daar mag hij zo lang staan als hij wil. Zoek de bucket waar blauw aanvalt.', hint:'De bucket rechts.', uitleg:'In de bucket bij de basket van de tegenstander mag een aanvaller hooguit 3 seconden staan.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Blauw 1 staat op de voorhelft en speelt de bal terug naar blauw 2 op de eigen helft.', bord:{stand:{A1:[.56,.5], A2:[.42,.4], bal:[.57,.53], B1:[.62,.5]}, pijlen:[{van:'A1', naar:'A2', soort:'pass'}]}, alt:'Blauw 1 op de voorhelft passt terug naar blauw 2 op de eigen helft.',
      opties:[['Terugspelen: oranje krijgt de bal'], ['Doorspelen','Van de voorhelft terug naar de eigen helft mag niet.'], ['Dat mag, als het binnen 8 seconden is','Terugspelen mag nooit.']], hint:'Mag de bal terug naar de eigen helft?', uitleg:'Terugspelen naar de eigen helft is een overtreding. Oranje krijgt de bal.'},
    {ronde:2, type:'sleep', speler:'A5', vraag:'Blauw 5 staat al 2 seconden in de bucket. Sleep hem eruit.', bord:{stand:{...aanval, A5:[.9,.5], bal:[.67,.53]}}, alt:'Blauw 5 staat in de bucket van oranje.',
      goed:actors => !inBucket(actors.A5, 'A'), mis:() => 'Blauw 5 staat nog in de bucket.', hint:'Uit de rechthoek onder de basket.', uitleg:'Buiten de bucket loopt de tijd niet meer. Daarna mag hij er weer in.'},
    {ronde:2, type:'kies', vraag:'Blauw schiet, de bal raakt de ring en blauw pakt de rebound. Hoeveel tijd heeft blauw nu?', bord:{stand:{...aanval, A5:[.92,.52], bal:[.93,.5]}}, alt:'Blauw 5 pakt de rebound.',
      opties:[['14 seconden'], ['24 seconden','Na een aanvallende rebound is het minder.'], ['8 seconden','Dat is voor de eigen helft.']], hint:'Het is minder dan 24.', uitleg:'Na een schot dat de ring raakt en een aanvallende rebound begint de schotklok bij 14 seconden.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Blauw dribbelt en de bal raakt even de zijlijn.', uit:'A', bord:{stand:{A3:[.7,.95], bal:[.71,1]}}, alt:'De bal stuitert op de zijlijn onderaan.',
      opties:[['Oranje'], ['Blauw','De bal is uit en blauw raakte hem het laatst.'], ['Niemand, de lijn is in','Bij basketbal is de lijn uit.']], hint:'Bij basketbal is de lijn...', uitleg:'De lijn is uit. Oranje brengt in.'},
    {ronde:2, type:'kies', vraag:'Hoeveel tijd heb je om de bal in te brengen?', bord:{stand:{B1:[1.01,.6], bal:[1.004,.58]}}, alt:'Oranje 1 staat achter de achterlijn.',
      opties:[['5 seconden'], ['3 seconden','Dat is de bucketregel.'], ['8 seconden','Dat is om over de middenlijn te komen.']], hint:'Net zo lang als bij een vrije worp.', uitleg:'Je hebt 5 seconden om de bal in te brengen.'}
  ],
  fouten: [
    {ronde:1, type:'kies', vraag:'Fluit jij? Oranje 1 duwt blauw 1 op de voorhelft. Er is geen schot. Oranje heeft 1 teamfout.', foutVan:{schot:'geen', teamfouten:1}, bord:{stand:{A1:[.6,.5], B1:[.62,.53], bal:[.61,.47]}, nadruk:['B1']}, alt:'Oranje 1 duwt blauw 1.',
      opties:[['Inbrengen voor blauw'], ['2 vrije worpen voor blauw','Er was geen schot en oranje heeft nog niet genoeg teamfouten.'], ['Doorspelen','Duwen is een fout.']], hint:'Was er een schot? Hoeveel teamfouten?', uitleg:'Geen schot en nog geen 5 teamfouten: blauw brengt in.'},
    {ronde:1, type:'kies', vraag:'Fluit jij? Blauw 5 schiet een tweepunter, wordt op de arm geslagen en mist.', foutVan:{schot:'2', raak:false}, bord:{stand:{A5:[.86,.45], B5:[.89,.47], bal:[.87,.42]}, nadruk:['B5']}, alt:'Oranje 5 slaat op de arm van blauw 5 die schiet.',
      opties:[['2 vrije worpen'], ['1 vrije worp','Die krijg je alleen als het schot erin gaat.'], ['Inbrengen','Bij een fout op een schot krijg je vrije worpen.']], hint:'Hoeveel was het schot waard?', uitleg:'Gemist schot van 2 punten: 2 vrije worpen.'},
    {ronde:1, type:'kies', vraag:'Fluit jij? Blauw 1 schiet een driepunter, wordt geraakt en mist.', foutVan:{schot:'3', raak:false}, bord:{stand:{A1:[.62,.5], B1:[.65,.52], bal:[.63,.47]}, nadruk:['B1']}, alt:'Oranje 1 raakt blauw 1 bij een driepunter.',
      opties:[['3 vrije worpen'], ['2 vrije worpen','Het schot was 3 punten waard.'], ['1 vrije worp','Het schot ging mis.']], hint:'Hoeveel was het schot waard?', uitleg:'Gemist schot van 3 punten: 3 vrije worpen.'},
    {ronde:1, type:'kies', vraag:'Hoeveel persoonlijke fouten mag een speler maken voordat hij eruit moet?', bord:{stand:{B3:[.8,.7]}, nadruk:['B3']}, alt:'Oranje 3 staat bij de bucket en heeft al een paar fouten.',
      opties:[['Bij de 5e fout moet hij eruit'], ['Bij de 3e fout','Je mag meer fouten maken.'], ['Er is geen grens','Bij vijf moet je eruit.']], hint:'Tel de vingers van één hand.', uitleg:'Met vijf fouten moet een speler eruit.'},
    {ronde:1, type:'kies', vraag:'Fluit jij? Oranje 2 staat stil op zijn plek. Blauw 2 rent met de bal tegen hem aan.', bord:{stand:{A2:[.8,.3], B2:[.83,.33], bal:[.79,.27]}, nadruk:['A2']}, alt:'Blauw 2 botst op oranje 2, die stilstaat.',
      opties:[['Fout van blauw 2: oranje krijgt de bal'], ['Fout van oranje 2','Oranje 2 stond er eerst en stond stil.'], ['Doorspelen','Er is duidelijk contact.']], hint:'Wie stond er eerst?', uitleg:'De verdediger stond er eerst. De aanvaller maakt de fout.'},
    {ronde:1, type:'kies', vraag:'Waar neem je een vrije worp?', bord:{stand:{A5:[.78,.5], bal:[.775,.53]}}, alt:'Blauw 5 staat bij de vrijeworplijn.',
      opties:[['Van achter de vrijeworplijn'], ['Van achter de driepuntslijn','Het is dichterbij.'], ['Onder de basket','Je staat achter een lijn.']], hint:'Kijk naar het bord.', uitleg:'Je neemt een vrije worp van achter de vrijeworplijn.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Blauw 5 schiet een tweepunter, wordt geraakt en scoort toch.', foutVan:{schot:'2', raak:true}, bord:{stand:{A5:[.86,.45], B5:[.89,.47], bal:[.93,.5]}, nadruk:['B5']}, alt:'Blauw 5 scoort terwijl oranje 5 hem raakt.',
      opties:[['Doelpunt + 1 vrije worp'], ['2 vrije worpen','Het doelpunt telt. Je krijgt er nog maar één bij.'], ['Doelpunt, verder niets','Er was een fout: je krijgt er een vrije worp bij.']], hint:'Telt het doelpunt?', uitleg:'Het doelpunt telt en blauw 5 krijgt 1 vrije worp.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Oranje heeft al 4 teamfouten in deze periode. Oranje 1 houdt blauw 1 vast. Er is geen schot.', foutVan:{schot:'geen', teamfouten:4}, bord:{stand:{A1:[.6,.5], B1:[.62,.53], bal:[.61,.47]}, nadruk:['B1']}, alt:'Oranje 1 houdt blauw 1 vast.',
      opties:[['2 vrije worpen'], ['Inbrengen','Dit is de 5e teamfout.'], ['1 vrije worp','Het zijn er 2.']], hint:'Dit is de hoeveelste teamfout?', uitleg:'Vanaf de 5e teamfout in een periode krijgt de tegenstander 2 vrije worpen.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Oranje 3 haalt blauw 3 onderuit van achteren bij een snelle aanval, voordat hij schiet.', bord:{stand:{A3:[.8,.6], B3:[.77,.62], bal:[.82,.58]}, nadruk:['B3']}, alt:'Blauw 3 gaat alleen naar de basket. Oranje 3 komt van achteren.',
      opties:[['Verstorende fout: vrije worpen én de bal voor blauw'], ['Gewone fout: inbrengen','Een snelle aanval bewust stoppen is zwaarder.'], ['Doorspelen','Het is een fout.']], hint:'Deze fout is nieuw sinds oktober 2026.', uitleg:'Een snelle aanval met contact stoppen is een verstorende fout. Blauw krijgt vrije worpen én de bal.'},
    {ronde:2, type:'kies', vraag:'Wanneer lopen de spelers langs de bucket mee bij een vrije worp?', bord:{stand:{A5:[.78,.5], bal:[.775,.53], B4:[.84,.36], B5:[.84,.64], A4:[.88,.36], A3:[.88,.64]}}, alt:'Spelers staan langs de bucket bij een vrije worp.',
      opties:[['Als de bal de hand van de schutter verlaat'], ['Als de bal de ring raakt','Ze mogen al eerder.'], ['Als de scheidsrechter fluit','Het gaat om de bal.']], hint:'Het moment dat de bal weg is.', uitleg:'De spelers langs de bucket mogen bewegen zodra de bal is losgelaten.'},
    {ronde:2, type:'kies', vraag:'Oranje 5 heeft 4 fouten en maakt er nog een. Wat gebeurt er?', bord:{stand:{B5:[.88,.6]}, nadruk:['B5']}, alt:'Oranje 5 staat bij de bucket en maakt zijn vijfde fout.',
      opties:[['Oranje 5 moet eruit en er komt een wissel'], ['Oranje speelt met vier spelers verder','Er mag een wisselspeler in.'], ['Niets','Met vijf fouten moet je eruit.']], hint:'Hoeveel fouten heeft hij nu?', uitleg:'Met vijf fouten moet hij eruit. Een wisselspeler neemt zijn plek in.'}
  ],
  samenspelen: [
    {ronde:1, type:'kies', vraag:'Waarom verdeel je je over het veld?', bord:{stand:{A1:[.66,.5], A2:[.78,.1], A3:[.78,.9], A4:[.93,.05], A5:[.93,.95], bal:[.67,.53]}}, alt:'Blauw staat verspreid.',
      opties:[['Dan heeft de balbezitter ruimte'], ['Dan hoef je minder te lopen','Spacing gaat over ruimte, niet over minder lopen.'], ['Omdat het moet volgens de regels','Het is geen regel, het is slim spelen.']], hint:'Wat gebeurt er als iedereen bij de bal staat?', uitleg:'Spacing geeft de balbezitter ruimte en laat elke verdediger kiezen.'},
    {ronde:1, type:'kies', vraag:'Wat doe je bij "pass en snijd"?', bord:{stand:{A1:[.66,.5], A2:[.78,.15], bal:[.67,.53]}, pijlen:[{van:'A1', naar:'A2', soort:'pass'}]}, alt:'Blauw 1 passt naar blauw 2.',
      opties:[['Na je pass snijd je naar de basket'], ['Na je pass blijf je staan','Dan ben je niet gevaarlijk.'], ['Je loopt achter de balbezitter langs','Je snijdt naar de basket.']], hint:'Waar is de ruimte na je pass?', uitleg:'Na je pass snijd je meteen naar de basket.'},
    {ronde:1, type:'kies', vraag:'Waar sta je als verdediger bij mandekking?', bord:{stand:{A2:[.78,.12], B2:[.81,.2]}}, alt:'Oranje 2 dekt blauw 2.',
      opties:[['Tussen je tegenstander en de basket'], ['Achter je tegenstander','Dan kan hij zo naar de basket.'], ['Onder de basket','Dan is je tegenstander vrij.']], hint:'Wat wil je beschermen?', uitleg:'Tussen je tegenstander en de basket.'},
    {ronde:1, type:'speler', team:'B', vraag:'Blauw 2 rijdt langs zijn verdediger naar de basket. Klik op de oranje speler die het best kan helpen.', bord:{stand:{A2:[.86,.3], bal:[.87,.33], B2:[.8,.22], A5:[.9,.7], B5:[.88,.48], A1:[.62,.5], B1:[.66,.5]}},
      alt:'Blauw 2 rijdt naar de basket. Oranje 5 staat dichtbij, oranje 1 ver weg.',
      goed:['B5'], fout:{B2:'Oranje 2 is al gepasseerd.', B1:'Oranje 1 staat te ver weg.'}, hint:'Wie staat tussen blauw 2 en de basket?', uitleg:'Oranje 5 staat het dichtst bij de rijlijn en kan in de weg stappen.'},
    {ronde:1, type:'speler', vraag:'Blauw 1 heeft de bal. Klik op een medespeler die vrij aanspeelbaar is.', bord:{stand:{...aanval, B3:[.9,.62], B2:[.76,.3], bal:[.67,.53]}},
      alt:'Blauw valt aan met vijf tegen vijf. Oranje 3 is naar de basket gezakt.', goed:vrijVoor('A1'), hint:'Staat er een tegenstander op de lijn?', uitleg:'Vrij = geen tegenstander in de passlijn.', toonLijnen:'A1'},
    {ronde:2, type:'sleep', speler:'A3', vraag:'Blauw 3 staat te dicht bij de bal. Sleep hem naar een plek met ruimte: minstens 4 meter van iedere medespeler.', bord:{stand:{A1:[.66,.5], A3:[.69,.56], A2:[.78,.1], A4:[.93,.05], A5:[.93,.95], bal:[.67,.53]}},
      alt:'Blauw 3 staat vlak naast blauw 1.',
      goed:actors => Object.keys(actors).filter(id => id[0] === 'A' && id !== 'A3').every(id => afstand(actors[id], actors.A3) >= 4) && actors.A3.x > 14,
      mis:actors => actors.A3.x <= 14 ? 'Blijf op de voorhelft.' : 'Blauw 3 staat nog te dicht bij een medespeler.', hint:'Zoek een lege plek, bijvoorbeeld onder in beeld bij de driepuntslijn.', uitleg:'Met afstand tot elkaar heeft iedereen ruimte.'},
    {ronde:2, type:'kies', vraag:'Je hebt net geholpen en de aanval gestopt. Wat doe je dan?', bord:{stand:{A2:[.86,.3], B5:[.88,.37], A5:[.9,.7]}}, alt:'Oranje 5 heeft geholpen. Blauw 5 staat vrij.',
      opties:[['Snel terug naar je eigen tegenstander'], ['Bij de bal blijven staan','Dan staat jouw tegenstander vrij.'], ['Wachten tot je coach roept','Je moet zelf snel terug.']], hint:'Wie staat er nu vrij?', uitleg:'Na het helpen ga je snel terug naar je eigen tegenstander.'},
    {ronde:2, type:'kies', vraag:'Je verdediger staat steeds tussen jou en de bal. Wat kun je doen?', bord:{stand:{A2:[.8,.12], B2:[.76,.2], A1:[.65,.5], bal:[.66,.53]}}, alt:'Oranje 2 staat tussen blauw 1 en blauw 2.',
      opties:[['Achter hem langs naar de basket snijden'], ['Blijven staan en roepen','Hij blijft in de passlijn.'], ['Naar de eigen helft lopen','Daar mag de bal niet meer heen.']], hint:'Waar is ruimte als hij voor je staat?', uitleg:'Staat je verdediger voor je, snijd dan achter hem langs (backdoor).'},
    {ronde:2, type:'speler', team:'B', vraag:'Oranje verdedigt met mandekking. Klik op de verdediger die te ver van zijn tegenstander staat.', bord:{stand:{A1:[.66,.5], A2:[.78,.12], A3:[.78,.88], B1:[.7,.5], B2:[.81,.2], B3:[.92,.5], bal:[.67,.53]}},
      alt:'Oranje 1 en oranje 2 staan bij hun tegenstander. Oranje 3 staat onder de basket.',
      goed:['B3'], hint:'Wie staat niet bij zijn eigen tegenstander?', uitleg:'Oranje 3 staat ver van blauw 3. Blauw 3 staat vrij.'},
    {ronde:2, type:'kies', vraag:'Welke speler is meestal het gevaarlijkst?', bord:{stand:{...aanval, bal:[.67,.53]}}, alt:'Blauw valt aan.',
      opties:[['De speler met de bal, dicht bij de basket'], ['De speler die het verst weg staat','Die is minder gevaarlijk.'], ['De speler op de eigen helft','Die kan niet scoren.']], hint:'Wie kan meteen scoren?', uitleg:'De balbezitter dicht bij de basket is het gevaarlijkst.'}
  ]
};

export const bronnen = [
  ['FIBA · Official Basketball Rules 2026 v1.1 (geldig vanaf 1 oktober 2026), art. 25 op p. 30–31', 'https://www.nz.basketball/wp-content/uploads/2026/07/documents-corporate-fiba-official-rules-2026-v1-1.pdf#page=30'],
  ['FIBA · Toelichting artikel 25.2.1: stappen, standbeen en schot (18 december 2026)', 'https://www.fiba.basketball/en/news/euroleague-women-tough-calls-gameday-7'],
  ['FIBA · Rules changes 2026 (samenvatting)', 'https://assets.fiba.basketball/image/upload/documents-corporate-fiba-official-rules-2026-rule-changes-v10a.pdf'],
  ['NBB · Spelregels', 'https://www.basketball.nl/']
];
