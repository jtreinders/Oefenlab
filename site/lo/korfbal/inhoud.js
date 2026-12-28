// Inhoud van Korfbal: uitleg (kaarten) en oefenvragen per onderdeel.
// Borden in fracties van het veld (40 × 20 m): x = 0 is de eindlijn links, x = 1 rechts. De palen staan op x = 1/6 en x = 5/6.
// Blauw (A) valt aan op de paal rechts. Dames: 1, 2, 5, 6. Heren: 3, 4, 7, 8. In het rechtervak: blauw 1–4 tegen oranje 1–4.
// Eigen formulering op basis van de IKF/KNKV-spelregels korfbal (geldig vanaf 1 september 2024).
import {verdedigd, vrijeLijnen, paalVan, puntVan, inAanvalsvak, VELD} from './regels.js';

import {verdedigVergelijking} from './verdedigd-voorbeeld.js';

const afstand = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const vrijVoor = van => actors => vrijeLijnen(actors, van, 1).filter(r => r.vrij).map(r => r.id);
const isVerdedigd = (s, v) => actors => verdedigd(actors, s, v).verdedigd;

export const modules = [
  {id:'spel', name:'1. Het spel', vrij:'uit'},
  {id:'bal', name:'2. Met de bal', vrij:'passlijnen'},
  {id:'verdedigd', name:'3. Verdedigd schieten', vrij:'verdedigd'},
  {id:'straffen', name:'4. Overtredingen en straffen', vrij:'sanctie'},
  {id:'samenspelen', name:'5. Samen spelen', vrij:'passlijnen'}
];
export const rondes = ['Basis', 'Verder'];

// Blauw valt aan in het rechtervak. Elke oranje verdediger staat tussen zijn aanvaller en de paal.
const aanval = {A1:[.66,.28], A2:[.68,.74], A3:[.62,.55], A4:[.86,.6]};
const dekking = {B1:[.69,.32], B2:[.71,.71], B3:[.655,.55], B4:[.85,.56]};
// Het andere vak: oranje valt aan op de paal links, blauw verdedigt.
const links = {B5:[.34,.28], B6:[.32,.74], B7:[.38,.55], B8:[.14,.6], A5:[.31,.32], A6:[.29,.71], A7:[.345,.55], A8:[.15,.56]};
const heel = {...aanval, ...dekking, ...links};

export const kaarten = {
  spel: [
    {id:'doel-spel', titel:'Het doel van het spel', tekst:'<p>Twee teams van <strong>acht spelers</strong>: vier dames en vier heren. Je gooit de bal van boven door de <strong>korf</strong> van de tegenstander.</p><p>De korf hangt aan een paal, <strong>3,5 meter</strong> hoog. Er is geen keeper en geen bord.</p><p>Blauw valt in dit lab aan op de paal rechts.</p>',
      bord:{stand:{...aanval, ...dekking, bal:[.665,.31]}, pijlen:[{van:'A1', naar:[.833,.5], soort:'pass', label:'schot'}]},
      alt:'Vier blauwe aanvallers tegen vier oranje verdedigers bij de paal rechts. Blauw 1 schiet op de korf.'},
    {id:'veld', titel:'Het veld', tekst:'<ul><li>Het veld is <strong>40 bij 20 meter</strong> en bestaat uit <strong>twee vakken</strong>, gescheiden door de middellijn.</li><li>In elk vak staat een paal, op een zesde van de lengte vanaf de eindlijn (ongeveer 6,7 meter). Je kunt dus ook <strong>achter de paal</strong> spelen.</li><li>Het <strong>strafworppunt</strong> ligt 2,5 meter voor de paal, richting het midden.</li><li>De stippelcirkel om het strafworppunt is het <strong>vrije-worpgebied</strong>.</li></ul>',
      bord:{stand:{}, heelVeld:true, labels:[{x:.85,y:.35,t:'paal'},{x:.74,y:.66,t:'strafworppunt'},{x:.5,y:.08,t:'middellijn'},{x:.75,y:.08,t:'aanvalsvak blauw'}]},
      alt:'Leeg korfbalveld met twee vakken, in elk vak een paal met het strafworppunt en de stippelcirkel ervoor.'},
    {id:'twee-dames-twee-heren', titel:'Twee dames en twee heren per vak', tekst:'<p>In elk vak staan <strong>twee dames en twee heren</strong> van elk team. In het ene vak val je aan, in het andere verdedig je.</p><p>Je mag je eigen vak <strong>niet uit</strong>. Je speelt dus alleen mee in het vak waar je staat. Op het bord staat bij elke speler <strong>D</strong> (dame) of <strong>H</strong> (heer).</p>',
      bord:{stand:heel, heelVeld:true, labels:[{x:.25,y:.06,t:'oranje valt aan'},{x:.75,y:.06,t:'blauw valt aan'}]},
      alt:'Heel het veld. In het rechtervak vallen vier blauwe spelers aan tegen vier oranje, in het linkervak vallen vier oranje spelers aan tegen vier blauwe.'},
    {id:'vakwissel', titel:'Vakwissel', tekst:'<p>Na <strong>elke twee doelpunten</strong> (samen geteld) wisselen de vakken. Wie aanviel, gaat verdedigen, en andersom.</p><p>Zo moet iedereen kunnen aanvallen én verdedigen.</p><p>Na de rust speelt elk team de andere kant op. Je taak blijft dan gelijk: wie aanviel, valt weer aan.</p>',
      bord:{stand:heel, heelVeld:true, pijlen:[{van:'A1', naar:[.3,.2], soort:'loop', label:'wissel'},{van:'A5', naar:[.7,.4], soort:'loop', label:'wissel'}]},
      alt:'Blauw 1 loopt van het rechtervak naar het linkervak en blauw 5 andersom: de vakwissel.'},
    {id:'speeltijd-uitworp', titel:'Speeltijd en uitworp', tekst:'<p>Een wedstrijd duurt <strong>2 × 25 minuten</strong>. Op school speel je korter.</p><p>Elke helft begint met een <strong>uitworp</strong> vanaf het midden van het veld. Na een doelpunt neemt het team dat het doelpunt <em>kreeg</em> de uitworp. Uit een uitworp mag je niet meteen scoren.</p>',
      bord:{stand:{A7:[.49,.5], bal:[.495,.53], A6:[.4,.3], B6:[.42,.35]}},
      alt:'Blauw 7 neemt de uitworp in het midden van het veld.'},
    {id:'bal-uit', titel:'Bal uit', tekst:'<p>Bij korfbal is <strong>de lijn al uit</strong>. Raakt de bal de lijn of de grond erachter, dan is hij uit.</p><p>Het andere team krijgt een <strong>spelhervatting</strong> vanaf de plek waar de bal uit ging.</p>',
      bord:{stand:{A2:[.7,.94], B2:[.72,.9], bal:[.71,1.01]}, labels:[{x:.7,y:.78,t:'lijn = uit'}]},
      alt:'De bal gaat bij blauw 2 en oranje 2 over de zijlijn onder.'}
  ],
  bal: [
    {id:'niet-lopen-bal', titel:'Niet lopen met de bal', tekst:'<p>Sta je stil met de bal? Dan mag je <strong>draaien op één voet</strong>: de draaivoet blijft op de grond. Met de andere voet mag je stappen.</p><p>Til je de draaivoet op en zet je hem weer neer voordat de bal weg is, dan is het <strong>lopen met de bal</strong>.</p>',
      bord:{stand:{A3:[.62,.55], bal:[.625,.52], B3:[.655,.55]}, nadruk:['A3'], labels:[{x:.62,y:.72,t:'draaivoet'}]},
      alt:'Blauw 3 staat stil met de bal en draait op één voet.'},
    {id:'vangen-loop', titel:'Vangen in de loop', tekst:'<p>Vang je de bal terwijl je rent, dan mag je <strong>afremmen</strong>. De bal moet weg zijn voordat je voet voor de <strong>derde keer</strong> de grond raakt.</p><p>Zo kun je de bal in de loop vangen en meteen doorspelen of schieten.</p>',
      bord:{stand:{A1:[.7,.3], bal:[.69,.27]}, pijlen:[{van:[.62,.3], naar:'A1', soort:'loop', label:'rennen'}]},
      alt:'Blauw 1 vangt de bal terwijl ze naar de paal rent.'},
    {id:'niet-alleen-spelen', titel:'Niet alleen spelen', tekst:'<p>Je mag de bal niet aan jezelf spelen. <strong>Stuiten, rollen of de bal opgooien</strong> en zelf weer pakken mag niet.</p><p>Korfbal speel je dus altijd samen: om verder te komen moet je <strong>overspelen</strong>.</p>',
      bord:{stand:{A2:[.68,.74], bal:[.69,.7], A4:[.86,.6]}, pijlen:[{van:'A2', naar:'A4', soort:'pass', label:'overspelen'}]},
      alt:'Blauw 2 speelt de bal over naar blauw 4.'},
    {id:'niet-voet-niet', titel:'Niet met voet en niet uit handen slaan', tekst:'<ul><li>Je mag de bal niet <strong>expres</strong> met je voet of onderbeen spelen.</li><li>Je mag de bal <strong>niet uit de handen</strong> van een tegenstander slaan of pakken. Een bal in de lucht onderscheppen mag wel.</li><li>Je mag niet <strong>duwen, vasthouden of afhouden</strong>.</li></ul>',
      bord:{stand:{A1:[.66,.28], B1:[.69,.32], bal:[.665,.31]}, nadruk:['B1'], labels:[{x:.68,y:.12,t:'niet uit handen slaan'}]},
      alt:'Oranje 1 staat vlak bij blauw 1, die de bal vasthoudt.'},
    {id:'overspelen-naar-vrije', titel:'Overspelen naar een vrije speler', tekst:'<p>Speel de bal naar een medespeler zonder tegenstander in de passlijn.</p><p>Op het bord: groene ring = vrij, rode ring = een tegenstander staat binnen 1 meter van de passlijn.</p>',
      bord:{stand:{...aanval, ...dekking, bal:[.625,.52]}, passlijnen:'A3'},
      alt:'Blauw 3 heeft de bal. Het bord laat zien welke medespelers vrij zijn.'}
  ],
  verdedigd: [
    {id:'verdedigd-schieten', titel:'Verdedigd schieten', tekst:'<p>Je mag <strong>niet schieten als je verdedigd staat</strong>. Je staat verdedigd als je verdediger:</p><ol><li><strong>probeert het schot echt te blokkeren</strong> (alleen een arm omhoog is niet genoeg);</li><li>binnen <strong>armlengte</strong> staat;</li><li>met haar of zijn romp <strong>dichter bij de paal</strong> staat dan jij;</li><li>jou <strong>aankijkt</strong>.</li></ol><p>Kloppen bij een gewone stilstaande situatie alle vier de voorwaarden en mag die speler jou verdedigen (dame tegen dame of heer tegen heer)? Dan telt een doelpunt niet en krijgt de verdediging een spelhervatting.</p>' + verdedigVergelijking(),
      bord:{stand:{A1:[.7,.36], B1:[.718,.385], bal:[.697,.33]}, nadruk:['B1'], labels:[{x:.72,y:.2,t:'verdedigd'}]},
      alt:'Oranje 1 staat binnen armlengte voor blauw 1, tussen haar en de paal.'},
    {id:'alleen-dame-tegen', titel:'Alleen dame tegen dame', tekst:'<p>Een <strong>dame verdedigt een dame</strong>, een <strong>heer verdedigt een heer</strong>. Een heer mag een dame niet hinderen, en andersom.</p><p>Staat er een heer voor een schietende dame, dan staat zij dus <strong>niet</strong> verdedigd. Hindert hij haar, dan is dat een overtreding.</p>',
      bord:{stand:{A1:[.7,.36], B3:[.718,.385], bal:[.697,.33]}, nadruk:['B3'], labels:[{x:.72,y:.2,t:'heer voor dame'}]},
      alt:'Oranje 3, een heer, staat voor blauw 1, een dame.'},
    {id:'achter-aanvaller-te', titel:'Achter je aanvaller is te laat', tekst:'<p>Een verdediger <strong>tussen aanvaller en paal</strong> kan het schot hinderen. Sta je achter je aanvaller, verder van de paal, dan kun je niet verdedigen.</p><p>Daarom probeert een aanvaller zijn verdediger kwijt te raken: wegsprinten, een schijnbeweging maken of achter de paal gaan staan.</p>',
      bord:{stand:{A2:[.73,.66], B2:[.7,.72], bal:[.735,.63]}, pijlen:[{van:'A2', naar:[.833,.5], soort:'pass', label:'vrij schot'}]},
      alt:'Blauw 2 staat dichter bij de paal dan haar verdediger oranje 2. Ze mag schieten.'},
    {id:'paal', titel:'De paal', tekst:'<ul><li>Je mag de paal <strong>niet vastpakken</strong> of gebruiken om af te zetten, te draaien of hoger te springen.</li><li>De bal mag wel tegen de paal of de korf komen.</li><li>Raakt de bal de korf, dan begint de <strong>schotklok</strong> opnieuw: je hebt <strong>25 seconden</strong> om te schieten.</li></ul>',
      bord:{stand:{A4:[.845,.53], B4:[.85,.6], bal:[.84,.5]}, nadruk:['A4'], labels:[{x:.86,y:.3,t:'niet vastpakken'}]},
      alt:'Blauw 4 staat vlak bij de paal.'},
    {id:'doorloopbal', titel:'De doorloopbal', tekst:'<p>Bij een <strong>doorloopbal</strong> rent een aanvaller langs de paal, krijgt de bal aangespeeld en schiet vlak bij de korf.</p><p>Omdat hij rent, kan zijn verdediger hem moeilijk bijhouden. Een goede <strong>aangever</strong> bij de paal maakt de doorloopbal mogelijk.</p>',
      bord:{stand:{A3:[.7,.55], B3:[.72,.55], A4:[.86,.45], B4:[.85,.4], bal:[.865,.48]}, pijlen:[{van:'A3', naar:[.81,.52], soort:'loop', label:'doorlopen'},{van:'A4', naar:[.81,.52], soort:'pass', label:'aangeven'}]},
      alt:'Blauw 3 rent naar de paal. Blauw 4 staat bij de paal en geeft hem de bal aan.'}
  ],
  straffen: [
    {id:'spelhervatting', titel:'Spelhervatting', tekst:'<p>Bij de meeste overtredingen krijgt het andere team een <strong>spelhervatting</strong> op de plek van de overtreding.</p><ul><li>Tegenstanders blijven <strong>2,5 meter</strong> van de bal.</li><li>Je hebt <strong>4 seconden</strong> om de bal te spelen.</li><li>Uit een spelhervatting mag je niet meteen scoren.</li></ul><p>Heeft het andere team de bal al? Dan fluit de scheidsrechter niet: <strong>doorspelen</strong>.</p>',
      bord:{stand:{A3:[.62,.55], bal:[.625,.52], B3:[.71,.55]}, cirkel:{rond:'bal', r:2.5}},
      alt:'Blauw 3 neemt een spelhervatting. De cirkel van 2,5 meter laat zien hoe ver oranje wegblijft.'},
    {id:'vrije-worp', titel:'De vrije worp', tekst:'<p>Maakt een verdediger een overtreding <strong>expres</strong>, of met <strong>ongecontroleerd contact</strong>? Dan krijgt de aanval een <strong>vrije worp</strong>.</p><ul><li>Je neemt hem vanaf het <strong>strafworppunt</strong> en speelt de bal naar een medespeler.</li><li>De andere drie aanvallers staan buiten het vrije-worpgebied. Verdedigers ook.</li></ul>',
      bord:{stand:{A1:[.771,.5], bal:[.767,.53], A2:[.7,.25], A3:[.68,.7], A4:[.86,.3], B1:[.69,.5], B2:[.72,.25], B3:[.7,.75], B4:[.88,.55]}, cirkel:{rond:'bal', r:2.5}},
      alt:'Blauw 1 neemt een vrije worp op het strafworppunt. Alle anderen staan buiten de cirkel.'},
    {id:'strafworp', titel:'De strafworp', tekst:'<p>Gaat er door een overtreding een <strong>kans op een doelpunt</strong> verloren? Dan krijgt de aanval een <strong>strafworp</strong>.</p><p>Je schiet direct op de korf vanaf het <strong>strafworppunt</strong>. Alle andere spelers staan buiten het strafworpgebied.</p>',
      bord:{stand:{A3:[.771,.5], bal:[.767,.53]}, pijlen:[{van:'A3', naar:[.833,.5], soort:'pass', label:'strafworp'}]},
      alt:'Blauw 3 schiet een strafworp vanaf het strafworppunt.'},
    {id:'overtredingen-aanval', titel:'Overtredingen van de aanval', tekst:'<p>Maakt een <strong>aanvaller</strong> een fout, zoals lopen met de bal of verdedigd schieten? Dan krijgt de verdediging een <strong>spelhervatting</strong>.</p><p>Een vrije worp of strafworp krijgt alleen de aanval.</p>',
      bord:{stand:{A1:[.7,.36], B1:[.718,.385], bal:[.697,.33]}, nadruk:['A1']},
      alt:'Blauw 1 schiet terwijl oranje 1 haar verdedigt.'},
    {id:'kaarten', titel:'Kaarten', tekst:'<ul><li><strong>Gele kaart</strong>: de speler moet <strong>4 minuten</strong> (zuivere speeltijd) naar de kant. Een tweede gele kaart betekent rood.</li><li><strong>Rode kaart</strong>: de speler mag niet meer meedoen.</li></ul><p>Na de kaart gaat het spel verder met de straf voor de overtreding zelf.</p>',
      bord:{stand:{B2:[.71,.71], A2:[.68,.74], bal:[.675,.7]}, nadruk:['B2']},
      alt:'Oranje 2 maakt een overtreding op blauw 2.'}
  ],
  samenspelen: [
    {id:'taken-aanval', titel:'Taken in de aanval', tekst:'<p>Met z\'n vieren in de aanval heeft iedereen een taak:</p><ul><li><strong>schutter</strong>: probeert vrij te komen en schiet;</li><li><strong>aangever</strong>: staat dicht bij de paal en speelt de schutter aan;</li><li><strong>rebounder</strong>: pakt de bal als het schot mist.</li></ul><p>De taken wisselen steeds tijdens een aanval.</p>',
      bord:{stand:{...aanval, ...dekking}, rollen:{A1:'schutter', A2:'schutter', A3:'opbouw', A4:'aangever'}},
      alt:'Blauw valt aan met twee schutters, een opbouwer en een aangever bij de paal.'},
    {id:'afstandsschot', titel:'Het afstandsschot', tekst:'<p>Een schutter maakt zich <strong>vrij</strong> van zijn verdediger en schiet van een paar meter afstand.</p><p>Kan een team goed van afstand scoren, dan moet de verdediging verder naar voren. Dan ontstaat er ruimte bij de paal voor de doorloopbal.</p>',
      bord:{stand:{A1:[.69,.3], B1:[.66,.27], A4:[.86,.6], B4:[.85,.56], bal:[.693,.33]}, pijlen:[{van:'A1', naar:[.833,.5], soort:'pass', label:'schot'}]},
      alt:'Blauw 1 is vrij: haar verdediger staat achter haar. Ze schiet van afstand.'},
    {id:'rebound', titel:'De rebound', tekst:'<p>Mist het schot? Dan valt de bal vaak vlak bij de paal. De <strong>rebounder</strong> staat daar en pakt de bal.</p><p>Wint de aanval de rebound, dan mag ze opnieuw opzetten. Wint de verdediging hem, dan speelt zij de bal naar haar aanvallers in het andere vak.</p>',
      bord:{stand:{A4:[.85,.6], B4:[.84,.55], bal:[.84,.48]}, nadruk:['A4','B4'], labels:[{x:.86,y:.3,t:'rebound'}]},
      alt:'Bij de paal strijden blauw 4 en oranje 4 om de rebound.'},
    {id:'verdedigen', titel:'Verdedigen', tekst:'<p>Iedere verdediger heeft een eigen aanvaller van <strong>hetzelfde geslacht</strong>.</p><ul><li>Sta <strong>tussen je aanvaller en de paal</strong>, dichtbij.</li><li>Schiet hij? Ga dan verdedigen: arm omhoog en kijk hem aan.</li><li>Staat jouw aanvaller bij de paal? Speel dan om de <strong>rebound</strong>.</li></ul>',
      bord:{stand:{...aanval, ...dekking}, lijnen:[{van:'A1', naar:[.833,.5]},{van:'A2', naar:[.833,.5]},{van:'A3', naar:[.833,.5]}]},
      alt:'Iedere oranje verdediger staat tussen zijn blauwe aanvaller en de paal.'},
    {id:'voor-of-achter', titel:'Voor de paal of achter je aanvaller', tekst:'<p>Er zijn twee manieren om te verdedigen:</p><ul><li><strong>Voorverdedigen</strong>: je staat aan de kant van de bal, zodat jouw aanvaller niet naar de paal kan om aan te geven of door te lopen.</li><li><strong>Achterverdedigen</strong>: je staat tussen aanvaller en paal en stoort zijn schot.</li></ul><p>Voorverdedigen maakt de doorloopbal moeilijker.</p>',
      bord:{stand:{A4:[.86,.6], B4:[.83,.62], A3:[.66,.5], bal:[.665,.47]}, nadruk:['B4'], labels:[{x:.8,y:.82,t:'voor de paal'}]},
      alt:'Oranje 4 staat aan de kant van de bal voor blauw 4, zodat blauw 4 moeilijk aanspeelbaar is.'}
  ]
};

const paalB = paalVan('A'), puntB = puntVan('A');

export const vragen = {
  spel: [
    {ronde:1, type:'kies', vraag:'Hoeveel spelers heeft een korfbalteam in het veld?', bord:{stand:heel, heelVeld:true}, alt:'Heel het veld met beide teams.',
      opties:[['Acht: vier dames en vier heren'], ['Zeven, met een keeper','Korfbal heeft geen keeper.'], ['Vier: twee dames en twee heren','Dat is per vak. Er zijn twee vakken.']], hint:'Tel de blauwe spelers in beide vakken.', uitleg:'Acht spelers: vier dames en vier heren.'},
    {ronde:1, type:'kies', vraag:'Wie staan er van één team in één vak?', bord:{stand:{...aanval, ...dekking}}, alt:'Het rechtervak met vier blauwe en vier oranje spelers.',
      opties:[['Twee dames en twee heren'], ['Vier heren','Elk vak heeft dames en heren.'], ['Drie dames en een heer','Het is gelijk verdeeld.']], hint:'Kijk naar de D en H bij de blauwe spelers.', uitleg:'Twee dames en twee heren per vak.'},
    {ronde:1, type:'plek', vraag:'Klik in het vak waar blauw aanvalt.', bord:{stand:{}}, alt:'Leeg korfbalveld.',
      goed:p => inAanvalsvak(p, 'A'), mis:() => 'Blauw valt aan op de paal rechts.', hint:'Het vak met de paal waar blauw op schiet.', uitleg:'Blauw valt aan in het rechtervak.'},
    {ronde:1, type:'kies', vraag:'Hoe hoog hangt de korf?', bord:{stand:{A4:[.86,.6]}}, alt:'Blauw 4 staat bij de paal.',
      opties:[['3,5 meter'], ['3,05 meter','Dat is de ring bij basketbal.'], ['2,5 meter','Zo laag is het bij de F-jeugd.']], hint:'Iets hoger dan bij basketbal.', uitleg:'De bovenkant van de korf hangt op 3,5 meter.'},
    {ronde:1, type:'kies', vraag:'Wie neemt de uitworp na een doelpunt?', bord:{stand:{A7:[.49,.5], bal:[.495,.53]}}, alt:'De bal ligt in het midden van het veld.',
      opties:[['Het team dat het doelpunt kreeg'], ['Het team dat scoorde','Dan had het scorende team meteen weer de bal.'], ['De scheidsrechter gooit op','Bij korfbal is er een uitworp.']], hint:'Wie moet nu aanvallen?', uitleg:'Het team dat het doelpunt kreeg, neemt de uitworp.'},
    {ronde:1, type:'kies', vraag:'Fluit jij? De bal stuitert precies op de zijlijn.', bord:{stand:{A2:[.7,.9], B2:[.72,.86], bal:[.71,1]}}, alt:'De bal komt neer op de zijlijn.',
      opties:[['Uit: de lijn is uit'], ['In: de lijn hoort bij het veld','Bij korfbal is het anders dan bij voetbal.'], ['Opnieuw','De lijn telt als buiten.']], hint:'Hoort de lijn bij het veld?', uitleg:'Bij korfbal is de lijn uit.'},
    {ronde:2, type:'kies', vraag:'Na hoeveel doelpunten wisselen de vakken?', bord:{stand:heel, heelVeld:true}, alt:'Heel het veld met beide teams.',
      opties:[['Na elke twee doelpunten'], ['Na elk doelpunt','Zo vaak is het niet.'], ['Alleen bij de rust','Ook tijdens een helft wissel je.']], hint:'Je telt de doelpunten van beide teams samen.', uitleg:'Na elke twee doelpunten wisselen de vakken.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Blauw 6 verdedigt in het linkervak, maar rent over de middellijn en vangt daar de bal.', bord:{stand:{A6:[.53,.6], B6:[.4,.7], bal:[.54,.57], A1:[.6,.38]}, pijlen:[{van:[.4,.65], naar:'A6', soort:'loop'}]}, alt:'Blauw 6 staat met de bal net over de middellijn in het rechtervak.',
      opties:[['Overtreding: spelhervatting voor oranje'], ['Doorspelen','Je mag je eigen vak niet uit.'], ['Strafworp voor oranje','Er gaat geen doelkans verloren.']], hint:'Mag je je eigen vak uit?', uitleg:'Buiten je eigen vak mag je de bal of een tegenstander niet aanraken. Doe je dat wel, dan is het een overtreding: spelhervatting voor oranje.'},
    {ronde:2, type:'plek', vraag:'Klik op het strafworppunt bij de paal waar blauw op aanvalt.', bord:{stand:{}}, alt:'Leeg korfbalveld.',
      goed:p => afstand(p, puntB) <= 1, mis:p => afstand(p, puntVan('B')) <= 1 ? 'Dat is het strafworppunt in het andere vak.' : 'Het strafworppunt ligt 2,5 meter voor de paal, richting het midden.', hint:'Voor de paal rechts, naar het midden toe.', uitleg:'Het strafworppunt ligt 2,5 meter voor de paal.'},
    {ronde:2, type:'kies', vraag:'Hoe lang duurt een korfbalwedstrijd bij de senioren?', bord:{stand:{}}, alt:'Leeg korfbalveld.',
      opties:[['2 × 25 minuten'], ['2 × 30 minuten','Dat is handbal.'], ['2 × 45 minuten','Dat is voetbal.']], hint:'Twee helften.', uitleg:'Twee helften van 25 minuten.'},
    {ronde:2, type:'speler', vraag:'Klik op een heer van blauw in het vak waar blauw aanvalt.', bord:{stand:heel, heelVeld:true}, alt:'Heel het veld met beide teams. Bij elke speler staat D of H.',
      goed:['A3','A4'], fout:{A7:'Blauw 7 is een heer, maar hij staat in het verdedigingsvak.', A8:'Blauw 8 is een heer, maar hij staat in het verdedigingsvak.'}, hint:'Kijk in het rechtervak naar de H.', uitleg:'Blauw 3 en blauw 4 zijn de heren in het aanvalsvak.'},
    {ronde:2, type:'kies', vraag:'Blauw 3 neemt de uitworp en gooit de bal direct in de korf. Telt het?', bord:{stand:{A3:[.49,.5], bal:[.495,.53]}, pijlen:[{van:'A3', naar:[.833,.5], soort:'pass'}]}, alt:'Blauw 3 gooit vanaf het midden direct op de korf.',
      opties:[['Nee: uit een uitworp mag je niet direct scoren'], ['Ja, een doelpunt is een doelpunt','Er is een uitzondering voor de uitworp.'], ['Ja, als de bal in één keer door de korf gaat','Ook dan telt het niet.']], hint:'Mag je uit een uitworp direct scoren?', uitleg:'Rechtstreeks uit een uitworp telt een doelpunt niet.'}
  ],
  bal: [
    {ronde:1, type:'kies', vraag:'Blauw 3 staat stil met de bal. Wat mag hij doen?', bord:{stand:{A3:[.62,.55], bal:[.625,.52], B3:[.655,.55]}}, alt:'Blauw 3 staat stil met de bal.',
      opties:[['Draaien op één voet, de draaivoet'], ['Drie passen zetten','Dat is handbal.'], ['De bal laten stuiten en dan lopen','Stuiten is alleen spelen.']], hint:'Eén voet blijft staan.', uitleg:'Hij mag draaien op zijn draaivoet.'},
    {ronde:1, type:'kies', vraag:'Fluit jij? Blauw 2 laat de bal stuiten en pakt hem zelf weer.', bord:{stand:{A2:[.68,.74], bal:[.69,.7], B2:[.71,.71]}}, alt:'Blauw 2 laat de bal stuiten.',
      opties:[['Alleen spelen: spelhervatting voor oranje'], ['Doorspelen','Je mag de bal niet aan jezelf spelen.'], ['Vrije worp voor oranje','Een vrije worp krijgt alleen de aanval.']], hint:'Mag je de bal aan jezelf spelen?', uitleg:'Stuiten en zelf weer pakken is alleen spelen.'},
    {ronde:1, type:'kies', vraag:'Fluit jij? Blauw 1 rent, vangt de bal en zet nog vijf passen.', bord:{stand:{A1:[.7,.3], bal:[.705,.27]}, pijlen:[{van:'A1', naar:[.78,.38], soort:'loop', label:'5 passen'}]}, alt:'Blauw 1 rent met de bal in haar handen naar de paal.',
      opties:[['Lopen met de bal: spelhervatting voor oranje'], ['Doorspelen','Ze loopt te ver met de bal.'], ['Strafworp voor oranje','Die krijgt alleen de aanval.']], hint:'Hoe ver mag je lopen met de bal?', uitleg:'Na het vangen in de loop mag je alleen afremmen. Vijf passen is lopen met de bal.'},
    {ronde:1, type:'kies', vraag:'Fluit jij? Oranje 1 slaat de bal uit de handen van blauw 1.', bord:{stand:{A1:[.66,.28], B1:[.69,.32], bal:[.665,.31]}, nadruk:['B1']}, alt:'Oranje 1 slaat tegen de bal in de handen van blauw 1.',
      opties:[['Overtreding van oranje'], ['Doorspelen: goed verdedigd','De bal uit iemands handen slaan mag niet.'], ['Overtreding van blauw','Blauw doet niets fout.']], hint:'Mag je de bal uit de handen slaan?', uitleg:'De bal uit iemands handen slaan of pakken is een overtreding.'},
    {ronde:1, type:'kies', vraag:'Oranje 2 springt en pakt een pass van blauw in de lucht. Mag dat?', bord:{stand:{A3:[.62,.55], A2:[.68,.74], B2:[.66,.66], bal:[.66,.64]}, pijlen:[{van:'A3', naar:'A2', soort:'pass'}]}, alt:'Oranje 2 onderschept de pass van blauw 3 naar blauw 2.',
      opties:[['Ja, onderscheppen mag'], ['Nee, de bal was voor blauw','Een bal in de lucht mag je pakken.'], ['Alleen als oranje 2 een dame is','Onderscheppen mag iedereen.']], hint:'Is de bal al in de handen van een tegenstander?', uitleg:'Een bal in de lucht onderscheppen mag.'},
    {ronde:1, type:'speler', vraag:'Blauw 3 heeft de bal. Klik op een medespeler die vrij aanspeelbaar is.', bord:{stand:{A3:[.62,.55], bal:[.625,.52], A1:[.66,.28], B1:[.64,.41], A2:[.68,.74], A4:[.86,.6], B4:[.76,.57]}},
      alt:'Blauw 3 heeft de bal. Oranje 1 staat tussen blauw 3 en blauw 1, oranje 4 tussen blauw 3 en blauw 4. Blauw 2 staat onderaan.',
      goed:vrijVoor('A3'), hint:'Staat er een tegenstander op de lijn?', uitleg:'Vrij = geen tegenstander binnen 1 meter van de passlijn.', toonLijnen:'A3'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Blauw 4 schopt de bal per ongeluk weg als hij rent.', bord:{stand:{A4:[.8,.6], bal:[.81,.66]}}, alt:'De bal raakt de voet van blauw 4.',
      opties:[['Doorspelen: het was niet expres'], ['Spelhervatting voor oranje','Alleen expres met de voet spelen is fout.'], ['Strafworp voor oranje','Er was geen doelkans.']], hint:'Deed hij het expres?', uitleg:'Alleen expres met voet of onderbeen spelen is een overtreding.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Blauw 3 staat stil met de bal, tilt zijn draaivoet op en zet hem een meter verder neer.', bord:{stand:{A3:[.62,.55], bal:[.625,.52], B3:[.655,.55]}, nadruk:['A3']}, alt:'Blauw 3 staat met de bal en verplaatst zijn draaivoet.',
      opties:[['Lopen met de bal: spelhervatting voor oranje'], ['Doorspelen','De draaivoet moet blijven staan.'], ['Doorspelen, hij staat stil','Hij verplaatst zijn draaivoet.']], hint:'Wat moet de draaivoet doen?', uitleg:'De draaivoet verplaatsen met de bal is lopen met de bal.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Oranje 3 houdt blauw 3 aan zijn shirt vast.', bord:{stand:{A3:[.62,.55], B3:[.6,.57]}, nadruk:['B3']}, alt:'Oranje 3 staat achter blauw 3 en houdt hem vast.',
      opties:[['Overtreding van oranje'], ['Doorspelen, blauw 3 heeft de bal niet','Vasthouden mag nooit.'], ['Overtreding van blauw','Blauw doet niets fout.']], hint:'Mag je vasthouden?', uitleg:'Vasthouden is altijd een overtreding.'},
    {ronde:2, type:'kies', vraag:'Blauw 2 wil van de middellijn naar de paal. Hoe komt de bal daar?', bord:{stand:{A2:[.55,.7], bal:[.555,.67], A4:[.86,.6], B2:[.6,.68]}}, alt:'Blauw 2 staat met de bal bij de middellijn, blauw 4 bij de paal.',
      opties:[['Door over te spelen naar een medespeler'], ['Door te dribbelen','Dat is alleen spelen.'], ['Door met de bal te lopen','Lopen met de bal mag niet.']], hint:'Je mag niet lopen of stuiten.', uitleg:'Korfbal is overspelen: de bal gaat van hand tot hand.'},
    {ronde:2, type:'sleep', speler:'A1', vraag:'Oranje 1 staat in de passlijn. Sleep blauw 1 naar een plek waar blauw 3 haar vrij kan aanspelen.', bord:{stand:{A3:[.62,.55], bal:[.625,.52], A1:[.7,.3], B1:[.665,.42], B3:[.655,.58]}, toonLijnen:'A3'},
      alt:'Oranje 1 staat tussen blauw 3 en blauw 1.',
      goed:actors => vrijeLijnen(actors, 'A3', 1).find(r => r.id === 'A1').vrij && inAanvalsvak(actors.A1, 'A'), mis:actors => inAanvalsvak(actors.A1, 'A') ? 'Er staat nog een tegenstander in de passlijn.' : 'Blijf in je eigen vak.', hint:'Stap opzij, weg van oranje 1.', uitleg:'Een paar meter opzij en de passlijn is vrij.'}
  ],
  verdedigd: [
    {ronde:1, type:'kies', vraag:'Waar moet een verdediger staan om te kunnen verdedigen?', bord:{stand:{A1:[.7,.36], B1:[.718,.385], bal:[.697,.33]}}, alt:'Oranje 1 staat voor blauw 1, richting de paal.',
      opties:[['Tussen de aanvaller en de paal'], ['Achter de aanvaller','Dan is hij te laat.'], ['Onder de paal','Dan staat hij te ver weg.']], hint:'De paal is het doel.', uitleg:'Tussen de aanvaller en de paal, binnen armlengte.'},
    {ronde:1, type:'kies', vraag:'Oranje 1 staat binnen armlengte voor blauw 1, dichter bij de paal, kijkt haar aan en steekt haar arm op. Blauw 1 schiet raak. Telt het?', bord:{stand:{A1:[.7,.36], B1:[.718,.385], bal:[.697,.33]}}, alt:'Oranje 1 verdedigt blauw 1 van dichtbij met haar arm omhoog.',
      opties:[['Nee: blauw 1 schoot verdedigd'], ['Ja, raak is raak','Een verdedigd schot telt niet.'], ['Ja, want het zijn twee dames','Juist daarom mag oranje 1 haar verdedigen.']], hint:'Kloppen alle vier de voorwaarden?', uitleg:'Alle vier de voorwaarden kloppen: verdedigd. Het doelpunt telt niet.'},
    {ronde:1, type:'kies', vraag:'Oranje 3 (heer) staat vlak voor blauw 1 (dame) als zij schiet. Staat zij verdedigd?', bord:{stand:{A1:[.7,.36], B3:[.718,.385], bal:[.697,.33]}}, alt:'Oranje 3, een heer, staat voor blauw 1, een dame.',
      opties:[['Nee: een heer kan een dame niet verdedigen'], ['Ja, hij staat dichtbij','Alleen een dame kan een dame verdedigen.'], ['Ja, als hij zijn arm opsteekt','Ook dan niet: hij mag haar niet hinderen.']], hint:'Wie verdedigt wie?', uitleg:'Alleen dame tegen dame en heer tegen heer. Een heer mag een dame niet hinderen.'},
    {ronde:1, type:'sleep', speler:'B1', team:'B', vraag:'Blauw 1 wil schieten. Sleep oranje 1 zo dat blauw 1 verdedigd staat. (Oranje 1 kijkt haar aan en steekt haar arm op.)', bord:{stand:{A1:[.7,.36], bal:[.697,.33], B1:[.66,.3]}},
      alt:'Oranje 1 staat achter blauw 1, verder van de paal.',
      goed:isVerdedigd('A1','B1'), mis:actors => afstand(actors.A1, actors.B1) > 1 ? 'Oranje 1 staat verder dan een armlengte van blauw 1.' : 'Oranje 1 staat niet dichter bij de paal dan blauw 1.', hint:'Vlak voor blauw 1, aan de kant van de paal.', uitleg:'Binnen armlengte en dichter bij de paal: verdedigd.'},
    {ronde:1, type:'kies', vraag:'Hoeveel tijd heeft de aanval om te schieten?', bord:{stand:{...aanval, ...dekking}}, alt:'Blauw valt aan.',
      opties:[['25 seconden, daarna opnieuw als de bal de korf raakt'], ['Zo lang als ze wil','Er is een schotklok.'], ['10 seconden','Dat geldt bij de jeugd in de 4Korfbal-vorm, niet bij de gewone wedstrijd.']], hint:'Er loopt een klok.', uitleg:'De schotklok staat op 25 seconden en begint opnieuw als de bal de korf raakt.'},
    {ronde:1, type:'kies', vraag:'Fluit jij? Blauw 4 trekt zich aan de paal op om hoger te springen.', bord:{stand:{A4:[.845,.53], bal:[.84,.5], B4:[.85,.6]}, nadruk:['A4']}, alt:'Blauw 4 houdt de paal vast.',
      opties:[['Overtreding: spelhervatting voor oranje'], ['Doorspelen','De paal gebruiken mag niet.'], ['Strafworp voor blauw','Blauw maakt zelf de fout.']], hint:'Mag je de paal gebruiken?', uitleg:'De paal vastpakken of gebruiken om te springen is een overtreding.'},
    {ronde:2, type:'speler', team:'B', vraag:'Blauw 2 wil schieten. Klik op de oranje speler die haar kan verdedigen.', bord:{stand:{A2:[.72,.66], bal:[.725,.63], B2:[.738,.635], B4:[.745,.68], B1:[.7,.6]}},
      alt:'Rond blauw 2 staan oranje 1, oranje 2 en oranje 4.',
      goed:['B2'], fout:{B4:'Oranje 4 is een heer. Hij kan een dame niet verdedigen.', B1:'Oranje 1 staat verder van de paal dan blauw 2.'}, hint:'Een dame, dichter bij de paal.', uitleg:'Oranje 2 is een dame, staat binnen armlengte en dichter bij de paal.'},
    {ronde:2, type:'sleep', speler:'A2', vraag:'Oranje 2 verdedigt blauw 2. Sleep blauw 2 naar een plek waar ze niet meer verdedigd staat, in haar eigen vak.', bord:{stand:{A2:[.72,.66], bal:[.725,.63], B2:[.735,.635]}},
      alt:'Oranje 2 staat vlak voor blauw 2, tussen haar en de paal.',
      goed:actors => !isVerdedigd('A2','B2')(actors) && inAanvalsvak(actors.A2, 'A'), mis:actors => inAanvalsvak(actors.A2, 'A') ? 'Blauw 2 staat nog verdedigd.' : 'Blijf in je eigen vak.', hint:'Weg van oranje 2, of dichter bij de paal dan zij.', uitleg:'Meer dan een armlengte weg, of dichter bij de paal: niet verdedigd.'},
    {ronde:2, type:'kies', vraag:'Oranje 1 staat vlak voor blauw 1, dichter bij de paal, maar kijkt naar de bal en houdt haar armen omlaag. Blauw 1 schiet raak. Telt het?', bord:{stand:{A1:[.7,.36], B1:[.718,.385], bal:[.697,.33]}}, alt:'Oranje 1 staat voor blauw 1 maar doet niets.',
      opties:[['Ja: niet alle vier de voorwaarden kloppen'], ['Nee, ze staat dichtbij','Ze moet ook actief verdedigen en blauw 1 aankijken.'], ['Nee, oranje 1 is een dame','Het geslacht klopt, maar dat is niet genoeg.']], hint:'Kloppen alle vier de voorwaarden?', uitleg:'Ze verdedigt niet actief en kijkt de schutter niet aan: niet verdedigd, het doelpunt telt.'},
    {ronde:2, type:'kies', vraag:'Waarom is een doorloopbal lastig te verdedigen?', bord:{stand:{A3:[.7,.55], B3:[.72,.55], A4:[.86,.45], B4:[.85,.4], bal:[.865,.48]}, pijlen:[{van:'A3', naar:[.81,.52], soort:'loop'},{van:'A4', naar:[.81,.52], soort:'pass'}]}, alt:'Blauw 3 rent naar de paal en krijgt de bal van blauw 4.',
      opties:[['De schutter rent en is zijn verdediger snel voorbij'], ['Je mag een doorloopbal niet verdedigen','Verdedigen mag altijd.'], ['De bal gaat van onderen door de korf','De bal moet altijd van boven door de korf.']], hint:'Wat doet de schutter?', uitleg:'Door de snelheid komt de verdediger vaak te laat.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Blauw 1 schiet terwijl ze verdedigd staat. Het schot mist.', bord:{stand:{A1:[.7,.36], B1:[.718,.385], bal:[.76,.42]}}, alt:'Blauw 1 schiet terwijl oranje 1 haar verdedigt.',
      opties:[['Spelhervatting voor oranje'], ['Doorspelen, het schot mist toch','Verdedigd schieten is altijd een overtreding.'], ['Strafworp voor oranje','Oranje valt hier niet aan.']], hint:'Ook een gemist schot kan fout zijn.', uitleg:'Verdedigd schieten is een overtreding: spelhervatting voor de verdediging.'}
  ],
  straffen: [
    {ronde:1, type:'kies', vraag:'Hoeveel afstand houden tegenstanders bij een spelhervatting?', bord:{stand:{A3:[.62,.55], bal:[.625,.52], B3:[.71,.55]}, cirkel:{rond:'bal', r:2.5}}, alt:'Blauw 3 neemt een spelhervatting. De cirkel is 2,5 meter.',
      opties:[['2,5 meter'], ['9 meter','Dat is handbal.'], ['Geen afstand','Ze moeten wel afstand houden.']], hint:'Kijk naar de cirkel.', uitleg:'Tegenstanders blijven 2,5 meter van de bal.'},
    {ronde:1, type:'kies', vraag:'Fluit jij? Blauw 3 loopt met de bal. Wat krijgt oranje?', bord:{stand:{A3:[.62,.55], bal:[.625,.52], B3:[.655,.55]}, nadruk:['A3']}, alt:'Blauw 3 loopt met de bal.',
      opties:[['Een spelhervatting'], ['Een vrije worp','Die krijgt alleen de aanval.'], ['Een strafworp','Die krijgt alleen de aanval, bij een verloren kans.']], hint:'Wie maakt de fout: aanval of verdediging?', uitleg:'Een fout van de aanval: spelhervatting voor de verdediging.'},
    {ronde:1, type:'plek', vraag:'Blauw krijgt een vrije worp. Klik waar blauw hem neemt.', bord:{stand:{}}, alt:'Leeg korfbalveld.',
      goed:p => afstand(p, puntB) <= 1, mis:() => 'Een vrije worp neem je vanaf het strafworppunt, 2,5 meter voor de paal waar je op aanvalt.', hint:'Hetzelfde punt als bij een strafworp.', uitleg:'De vrije worp neem je vanaf het strafworppunt.'},
    {ronde:1, type:'kies', vraag:'Blauw 2 gaat vrij op de paal af. Oranje 2 duwt haar om. Wat krijgt blauw?', bord:{stand:{A2:[.76,.6], B2:[.73,.63], bal:[.765,.57]}, pijlen:[{van:'A2', naar:[.81,.52], soort:'loop'}], nadruk:['B2']}, alt:'Blauw 2 rent vrij naar de paal. Oranje 2 duwt haar van achteren.',
      opties:[['Een strafworp'], ['Een spelhervatting','Er ging een kans op een doelpunt verloren.'], ['Niets','Duwen is een overtreding.']], hint:'Ging er een kans verloren?', uitleg:'Een overtreding die een kans op een doelpunt kost: strafworp.'},
    {ronde:1, type:'kies', vraag:'Wat betekent een gele kaart bij korfbal?', bord:{stand:{B2:[.71,.71]}}, alt:'Oranje 2 in het veld.',
      opties:[['4 minuten naar de kant'], ['Alleen een waarschuwing','Bij korfbal moet je ook naar de kant.'], ['Je mag niet meer meedoen','Dat is rood.']], hint:'Je moet even naar de kant.', uitleg:'Geel: 4 minuten zuivere speeltijd naar de kant. Twee keer geel is rood.'},
    {ronde:1, type:'kies', vraag:'Hoeveel tijd heb je om een spelhervatting te nemen?', bord:{stand:{A3:[.62,.55], bal:[.625,.52]}}, alt:'Blauw 3 heeft de bal voor een spelhervatting.',
      opties:[['4 seconden'], ['25 seconden','Dat is de schotklok.'], ['Zo lang als je wilt','Er is een grens.']], hint:'Het is kort.', uitleg:'Je hebt 4 seconden om de bal te spelen.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Oranje 4 raakt blauw 4 expres hard op de arm, ver van de paal. Blauw heeft geen kans om te scoren.', bord:{stand:{A4:[.65,.45], B4:[.67,.47], bal:[.645,.42]}, nadruk:['B4']}, alt:'Oranje 4 slaat blauw 4 op de arm.',
      opties:[['Vrije worp voor blauw'], ['Spelhervatting voor blauw','Het was expres.'], ['Strafworp voor blauw','Er ging geen kans verloren.']], hint:'Expres, maar geen kans.', uitleg:'Een overtreding met opzet door de verdediging, zonder verloren kans: vrije worp.'},
    {ronde:2, type:'sleep', speler:'A3', vraag:'Blauw 1 neemt een vrije worp. Blauw 3 staat in het vrije-worpgebied. Sleep hem eruit.', bord:{stand:{A1:[.771,.5], bal:[.767,.53], A3:[.75,.55], A2:[.7,.25], A4:[.86,.3]}, cirkel:{rond:'bal', r:2.5}},
      alt:'Blauw 3 staat binnen de cirkel rond het strafworppunt.',
      goed:actors => afstand(actors.A3, puntB) > 2.5 && inAanvalsvak(actors.A3, 'A'), mis:actors => inAanvalsvak(actors.A3, 'A') ? 'Blauw 3 staat nog in de cirkel.' : 'Blijf in je eigen vak.', hint:'Buiten de cirkel.', uitleg:'Bij een vrije worp staan de andere aanvallers buiten het vrije-worpgebied.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Oranje 1 maakt een kleine fout, maar blauw 1 heeft de bal en speelt hem net over naar een vrije medespeler.', bord:{stand:{A1:[.66,.28], B1:[.69,.32], A4:[.86,.6], bal:[.78,.45]}, pijlen:[{van:'A1', naar:'A4', soort:'pass'}]}, alt:'Blauw 1 speelt over naar blauw 4, terwijl oranje 1 een kleine fout maakt.',
      opties:[['Doorspelen'], ['Spelhervatting voor blauw','Blauw heeft de bal al: stilleggen helpt oranje.'], ['Vrije worp voor blauw','Het was een kleine fout.']], hint:'Helpt fluiten het team dat de fout niet maakte?', uitleg:'Heeft het andere team voordeel, dan laat de scheidsrechter doorspelen.'},
    {ronde:2, type:'kies', vraag:'Waar staan de andere spelers bij een strafworp?', bord:{stand:{A3:[.771,.5], bal:[.767,.53], B3:[.7,.5]}}, alt:'Blauw 3 staat op het strafworppunt.',
      opties:[['Buiten het strafworpgebied'], ['Overal, het maakt niet uit','Ze moeten afstand houden.'], ['Onder de paal, voor de rebound','Ook daar mag niemand staan.']], hint:'Niemand mag de schutter storen.', uitleg:'Alle andere spelers staan buiten het strafworpgebied.'},
    {ronde:2, type:'kies', vraag:'Oranje 2 krijgt voor de tweede keer geel. Wat gebeurt er?', bord:{stand:{B2:[.71,.71]}}, alt:'Oranje 2 in het veld.',
      opties:[['Rood: ze mag niet meer meedoen'], ['Nog eens 4 minuten','Twee keer geel is rood.'], ['Niets, geel is een waarschuwing','Geel kost bij korfbal ook speeltijd.']], hint:'Twee keer geel...', uitleg:'Een tweede gele kaart betekent rood.'}
  ],
  samenspelen: [
    {ronde:1, type:'kies', vraag:'Wat doet de aangever?', bord:{stand:{...aanval, ...dekking}, nadruk:['A4']}, alt:'Blauw 4 staat dicht bij de paal.',
      opties:[['Hij staat dicht bij de paal en speelt een schutter aan'], ['Hij schiet zelf van grote afstand','Dat doet een schutter.'], ['Hij verdedigt de paal','Hij hoort bij de aanval.']], hint:'Hij staat bij de paal.', uitleg:'De aangever staat dicht bij de paal en geeft de bal aan een schutter.'},
    {ronde:1, type:'speler', vraag:'Blauw 1 schiet. Klik op de blauwe speler die het best kan rebounden.', bord:{stand:{...aanval, ...dekking, bal:[.665,.31]}, pijlen:[{van:'A1', naar:[.833,.5], soort:'pass', label:'schot'}]},
      alt:'Blauw 1 schiet. Blauw 4 staat vlak bij de paal, blauw 2 en 3 verder weg.',
      goed:['A4'], hint:'Wie staat het dichtst bij de paal?', uitleg:'Blauw 4 staat bij de paal en kan de rebound pakken.'},
    {ronde:1, type:'kies', vraag:'Waar staat een goede verdediger?', bord:{stand:{...aanval, ...dekking}}, alt:'Oranje verdedigt.',
      opties:[['Tussen zijn aanvaller en de paal, dichtbij'], ['Bij de middellijn','Dan staat hij te ver weg.'], ['Achter zijn aanvaller','Dan kan hij niet verdedigen.']], hint:'Waar schiet de aanvaller op?', uitleg:'Tussen aanvaller en paal, dichtbij.'},
    {ronde:1, type:'kies', vraag:'Het schot mist. Oranje pakt de rebound. Wat doet oranje daarna?', bord:{stand:{B4:[.84,.55], bal:[.835,.52], A4:[.86,.6]}}, alt:'Oranje 4 heeft de rebound bij de paal.',
      opties:[['De bal naar de oranje aanvallers in het andere vak spelen'], ['Zelf over de middellijn lopen','Je mag je vak niet uit.'], ['Op de korf in dit vak schieten','Dat is de korf waar blauw op aanvalt.']], hint:'Oranje valt aan in het andere vak.', uitleg:'De verdediging speelt de bal naar de eigen aanval in het andere vak.'},
    {ronde:1, type:'speler', team:'B', vraag:'Oranje verdedigt. Klik op de oranje speler die achter zijn aanvaller staat.', bord:{stand:{A1:[.66,.28], A2:[.68,.74], A3:[.62,.55], A4:[.86,.6], B1:[.69,.32], B2:[.71,.71], B3:[.59,.55], B4:[.85,.56]}},
      alt:'Oranje verdedigt. Oranje 3 staat verder van de paal dan blauw 3.',
      goed:['B3'], hint:'Wie staat verder van de paal dan zijn aanvaller?', uitleg:'Oranje 3 staat achter blauw 3. Zo kan hij het schot niet hinderen.'},
    {ronde:2, type:'kies', vraag:'Waarom is een goed afstandsschot ook goed voor de doorloopbal?', bord:{stand:{A1:[.69,.3], B1:[.66,.27], A4:[.86,.6], B4:[.85,.56], bal:[.693,.33]}}, alt:'Blauw 1 schiet van afstand.',
      opties:[['De verdediging moet naar voren en er komt ruimte bij de paal'], ['Een afstandsschot telt dubbel','Elk doelpunt telt één.'], ['Dan mag de verdediging niet meer bij de paal staan','Dat mag altijd.']], hint:'Waar moeten de verdedigers dan staan?', uitleg:'De verdedigers moeten naar voren. Daardoor komt er ruimte bij de paal.'},
    {ronde:2, type:'kies', vraag:'Wat is voorverdedigen?', bord:{stand:{A4:[.86,.6], B4:[.83,.62], A3:[.66,.5], bal:[.665,.47]}, nadruk:['B4']}, alt:'Oranje 4 staat aan de kant van de bal voor blauw 4.',
      opties:[['Aan de kant van de bal staan, zodat je aanvaller moeilijk aanspeelbaar is'], ['Voor de paal gaan staan en blijven staan','Je verdedigt nog steeds je eigen aanvaller.'], ['Verdedigen in het vak van je eigen aanval','Je speelt alleen in je eigen vak.']], hint:'Kijk waar oranje 4 staat.', uitleg:'Bij voorverdedigen sta je tussen de bal en je aanvaller.'},
    {ronde:2, type:'sleep', speler:'B3', team:'B', vraag:'Oranje 3 staat achter blauw 3. Sleep hem naar een goede plek om te verdedigen.', bord:{stand:{A3:[.66,.5], bal:[.665,.47], B3:[.62,.5]}},
      alt:'Oranje 3 staat verder van de paal dan blauw 3.',
      goed:actors => verdedigd(actors, 'A3', 'B3').voorwaarden.dichter && afstand(actors.A3, actors.B3) <= 1.5, mis:() => 'Ga tussen blauw 3 en de paal staan, dichtbij.', hint:'Tussen blauw 3 en de paal.', uitleg:'Dichtbij en tussen aanvaller en paal: zo kun je het schot hinderen.'},
    {ronde:2, type:'speler', vraag:'Blauw 4 heeft de bal bij de paal. Klik op een schutter die vrij staat om te schieten.', bord:{stand:{A4:[.86,.6], bal:[.865,.57], A1:[.72,.35], B1:[.735,.38], A2:[.73,.66], B2:[.7,.72], A3:[.66,.5], B3:[.68,.5], B4:[.85,.66]}},
      alt:'Blauw 4 heeft de bal. Blauw 1 en blauw 3 hebben hun verdediger voor zich, blauw 2 heeft haar verdediger achter zich.',
      goed:actors => ['A1','A2','A3'].filter(id => !verdedigd(actors, id, 'B' + id.slice(1)).voorwaarden.dichter || afstand(actors[id], actors['B' + id.slice(1)]) > 1), hint:'Wie heeft zijn verdediger achter zich?', uitleg:'Blauw 2 staat dichter bij de paal dan oranje 2: zij mag schieten.'},
    {ronde:2, type:'kies', vraag:'Na een vakwissel: wat verandert er voor blauw 1?', bord:{stand:heel, heelVeld:true}, alt:'Heel het veld met beide teams.',
      opties:[['Ze gaat verdedigen in het andere vak'], ['Ze blijft aanvallen, nu in het andere vak','Wie aanviel, gaat verdedigen.'], ['Ze gaat naar de kant','Iedereen blijft meedoen.']], hint:'Wie aanviel, gaat ...', uitleg:'Na de vakwissel verdedigt blauw 1 in het andere vak.'},
    {ronde:2, type:'kies', vraag:'Blauw 1 rent snel weg van haar verdediger en krijgt de bal. Waarom helpt dat?', bord:{stand:{A1:[.72,.3], B1:[.67,.28], bal:[.715,.33]}, pijlen:[{van:[.66,.32], naar:'A1', soort:'loop', label:'vrijlopen'}]}, alt:'Blauw 1 is weggerend van oranje 1 en heeft de bal.',
      opties:[['Ze staat nu niet verdedigd en mag schieten'], ['Hardlopen geeft een strafworp','Een strafworp volgt alleen op een overtreding.'], ['Dan mag ze met de bal lopen','Lopen met de bal mag nooit.']], hint:'Waar staat oranje 1 nu?', uitleg:'Door vrij te lopen staat haar verdediger achter haar: ze mag schieten.'}
  ]
};
