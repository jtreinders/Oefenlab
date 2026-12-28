// Inhoud van Hockey: uitleg (kaarten) en oefenvragen per onderdeel.
// Borden in fracties van het veld (91,4 × 55 m): x = 0 is de achterlijn links (doel van blauw), x = 1 rechts (doel van oranje).
// Blauw (A) valt aan op het doel rechts. A1 en B1 zijn de keepers.
// Eigen formulering op basis van de FIH Rules of Hockey 2026.
import {inCirkel, in23, vrijeLijnen} from './regels.js';
import {doelpuntVergelijking} from './doelpunt-voorbeeld.js';

const L = 91.4, W = 55;
const afstand = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const vrijVoor = van => actors => vrijeLijnen(actors, van, 2).filter(r => r.vrij).map(r => r.id);

export const modules = [
  {id:'spel', name:'1. Het spel', vrij:'doelpunt'},
  {id:'stick', name:'2. Stick, bal en lichaam', vrij:'passlijnen'},
  {id:'uit', name:'3. Bal uit en vrije slag', vrij:'uit'},
  {id:'straf', name:'4. Strafcorner, strafbal en kaarten', vrij:'overtreding'},
  {id:'samenspelen', name:'5. Samen spelen', vrij:'passlijnen'}
];
export const rondes = ['Basis', 'Verder'];
export const TACTIEK = '../../natuurkunde/tactieklab/index.html#hockey/uitleg';

const aanval = {A8:[.62,.5], bal:[.63,.53], A7:[.7,.15], A11:[.72,.85], A9:[.8,.38], A10:[.82,.62], B1:[.985,.5], B2:[.9,.4], B3:[.9,.6], B5:[.78,.2], B4:[.78,.8], B6:[.7,.5]};

export const kaarten = {
  spel: [
    {id:'doel-spel', titel:'Het doel van het spel', tekst:'<p>Twee teams van <strong>elf spelers</strong> (tien veldspelers en een keeper) proberen met de stick de bal in het doel van de tegenstander te spelen.</p><p>Blauw valt in dit lab aan op het doel rechts.</p>',
      bord:{stand:{...aanval}, pijlen:[{van:'A9', naar:[1,.48], soort:'pass', label:'schot'}]},
      alt:'Blauw valt aan op het doel rechts. Blauw 9 schiet.'},
    {id:'veld', titel:'Het veld', tekst:'<ul><li>Het veld is <strong>91,4 bij 55 meter</strong>.</li><li>Voor elk doel ligt de <strong>cirkel</strong> (de slagcirkel), op 14,63 meter.</li><li>Op 22,9 meter van elke achterlijn ligt de <strong>23-meterlijn</strong>.</li><li>Op 6,4 meter voor het doel ligt de <strong>strafbalstip</strong>.</li></ul>',
      bord:{stand:{}, heelVeld:true, labels:[{x:.92,y:.3,t:'cirkel'},{x:.75,y:.1,t:'23-meterlijn'},{x:.5,y:.9,t:'middenlijn'},{x:.93,y:.6,t:'stip'}]},
      alt:'Leeg hockeyveld met de cirkels, de 23-meterlijnen, de middenlijn en de strafbalstip.'},
    {id:'wanneer-telt-doelpunt', titel:'Wanneer telt een doelpunt?', tekst:'<p>Een doelpunt telt alleen als een aanvaller de bal <strong>binnen de cirkel</strong> heeft gespeeld. Een schot van buiten de cirkel telt niet, tenzij een aanvaller de bal daarna binnen de cirkel speelt. Na dat contact mag de bal de cirkel niet meer verlaten vóór het doelpunt.</p><p>De bal moet helemaal over de doellijn, tussen de palen en onder de lat.</p>' + doelpuntVergelijking(),
      bord:{stand:{A9:[.88,.4], bal:[.89,.43], B1:[.985,.5], B2:[.92,.55]}, pijlen:[{van:'A9', naar:[1,.47], soort:'pass', label:'binnen de cirkel = telt'}]},
      alt:'Blauw 9 schiet vanuit de cirkel op het doel van oranje.'},
    {id:'geen-buitenspel', titel:'Geen buitenspel', tekst:'<p>Hockey heeft <strong>geen buitenspel</strong>. Een aanvaller mag dus ook vlak bij het doel van de tegenstander staan als de bal ver weg is.</p>',
      bord:{stand:{A9:[.9,.35], A6:[.45,.5], bal:[.46,.53], B2:[.75,.4], B1:[.985,.5]}, pijlen:[{van:'A6', naar:'A9', soort:'pass'}]},
      alt:'Blauw 9 staat diep bij het doel van oranje. Blauw 6 speelt hem lang aan.'},
    {id:'begin-speeltijd', titel:'Begin en speeltijd', tekst:'<p>Het spel begint met <strong>uitslaan</strong> vanaf het midden. Ook na een doelpunt slaat het andere team uit.</p><p>Een wedstrijd duurt volgens de FIH-regels <strong>vier kwarten van 15 minuten</strong>. In Nederlandse competities en op school kan het anders zijn.</p>',
      bord:{stand:{A10:[.5,.5], bal:[.505,.52], A8:[.45,.35], B10:[.56,.5]}},
      alt:'Blauw 10 slaat uit vanaf het midden.'}
  ],
  stick: [
    {id:'platte-kant', titel:'De platte kant', tekst:'<p>Je speelt de bal alleen met de <strong>platte kant</strong> van je stick (en de randen). Met de <strong>bolle kant</strong> spelen is een overtreding.</p><p>Wil je de bal links van je spelen? Draai je stick dan om: dat heet <strong>backhand</strong>.</p>',
      bord:{stand:{A8:[.55,.5], bal:[.56,.53]}, labels:[{x:.55,y:.35,t:'alleen de platte kant'}]},
      alt:'Blauw 8 dribbelt met de bal.'},
    {id:'niet-voet', titel:'Niet met je voet', tekst:'<p>Je mag de bal niet bewust met je <strong>voet of lichaam</strong> spelen. Raakt de bal je voet en heb je daar voordeel van, dan is het een <strong>voetfout</strong>.</p><p>Alleen de keeper mag in zijn eigen cirkel zijn lichaam gebruiken.</p>',
      bord:{stand:{B6:[.55,.5], bal:[.553,.55], A8:[.5,.52]}, nadruk:['B6'], labels:[{x:.55,y:.7,t:'voetfout'}]},
      alt:'De bal rolt tegen de voet van oranje 6.'},
    {id:'niet-afhouden', titel:'Niet afhouden', tekst:'<p>Je mag je lichaam of stick niet tussen de tegenstander en de bal zetten om hem tegen te houden. Dat heet <strong>afhouden</strong> (obstructie).</p><p>Je mag de bal wel afschermen door met de bal weg te lopen.</p>',
      bord:{stand:{A8:[.6,.5], bal:[.605,.53], B6:[.62,.54]}, nadruk:['A8']},
      alt:'Blauw 8 staat met zijn rug naar oranje 6 en houdt hem af.'},
    {id:'niet-op-stick', titel:'Niet op de stick slaan', tekst:'<p>Je speelt <strong>de bal</strong>, niet de tegenstander. Slaan of haken op de stick van een tegenstander is een overtreding. Afpakken mag alleen als je de bal speelt.</p>',
      bord:{stand:{A8:[.6,.5], bal:[.61,.52], B6:[.63,.5]}, pijlen:[{van:'B6', naar:[.61,.52], soort:'druk', label:'bal spelen'}]},
      alt:'Oranje 6 probeert de bal van blauw 8 af te pakken.'},
    {id:'gevaarlijk-spel', titel:'Gevaarlijk spel', tekst:'<p>Speel nooit <strong>gevaarlijk</strong>. Sla de bal niet hoog en hard naar een speler die vlakbij staat, en zwaai je stick niet gevaarlijk.</p><p>Een hoge bal die valt, mag je niet aanvallen binnen 5 meter van de speler die hem ontvangt.</p>',
      bord:{stand:{A6:[.45,.5], A9:[.65,.4], B6:[.63,.45]}, pijlen:[{van:'A6', naar:'A9', soort:'pass', label:'hoge bal'}], nadruk:['B6']},
      alt:'Blauw 6 speelt een hoge bal naar blauw 9. Oranje 6 staat dichtbij.'}
  ],
  uit: [
    {id:'over-zijlijn', titel:'Over de zijlijn', tekst:'<p>Gaat de bal over de <strong>zijlijn</strong>? Dan krijgt het andere team de bal en <strong>slaat in</strong> op de plek waar hij uit ging. Tegenstanders blijven 5 meter weg.</p>',
      bord:{stand:{A7:[.55,.05], B5:[.57,.08], bal:[.56,-.02]}, labels:[{x:.56,y:.18,t:'inslaan'}]},
      alt:'De bal gaat bij blauw 7 en oranje 5 over de zijlijn.'},
    {id:'achterlijn-aanval', titel:'Over de achterlijn door de aanval', tekst:'<p>Speelt een aanvaller de bal over de achterlijn (niet in het doel)? Dan krijgt de verdediging een <strong>vrije slag</strong>, op maximaal 15 meter van de achterlijn.</p>',
      bord:{stand:{A9:[.92,.3], bal:[1.01,.25], B2:[.93,.35]}, pijlen:[{van:'A9', naar:[1.01,.25], soort:'pass'}]},
      alt:'Blauw 9 speelt de bal over de achterlijn naast het doel.'},
    {id:'achterlijn-verdediging', titel:'Over de achterlijn door de verdediging', tekst:'<p>Speelt een verdediger de bal <strong>per ongeluk</strong> over de eigen achterlijn? Dan krijgt de aanval een <strong>lange corner</strong>: de bal ligt op de 23-meterlijn, in lijn met waar hij uit ging.</p><p>Deed de verdediger het <strong>bewust</strong>, dan is het een <strong>strafcorner</strong>.</p>',
      bord:{stand:{A9:[.9,.25], B2:[.95,.22], bal:[1.01,.18], A7:[.75,.18]}, labels:[{x:.75,y:.05,t:'lange corner'}]},
      alt:'Oranje 2 tikt de bal over de eigen achterlijn. Blauw 7 staat op de 23-meterlijn klaar.'},
    {id:'vrije-slag', titel:'De vrije slag', tekst:'<p>Bij een vrije slag ligt de bal stil. Tegenstanders blijven <strong>5 meter</strong> weg.</p><p>Je mag de bal ook <strong>zelf meenemen</strong> (self-pass). Je hoeft hem dus niet meteen naar een medespeler te spelen.</p>',
      bord:{stand:{A6:[.5,.5], bal:[.505,.53], B6:[.58,.5]}, cirkel:{rond:'bal', r:5}},
      alt:'Blauw 6 neemt een vrije slag. De cirkel van 5 meter is getekend.'},
    {id:'vrije-slag-23', titel:'Vrije slag in het 23-metergebied', tekst:'<p>Krijgt de aanval een vrije slag in het 23-metergebied van de tegenstander? Dan moet de bal eerst <strong>5 meter</strong> rollen, of door een verdediger worden geraakt, voordat hij de cirkel in mag.</p>',
      bord:{stand:{A7:[.8,.2], bal:[.805,.22], B5:[.84,.3], B1:[.985,.5]}, pijlen:[{van:'A7', naar:[.86,.15], soort:'loop', label:'eerst 5 meter'}]},
      alt:'Blauw 7 neemt een vrije slag dicht bij de cirkel van oranje en loopt eerst met de bal weg.'}
  ],
  straf: [
    {id:'strafcorner', titel:'De strafcorner', tekst:'<p>Een <strong>strafcorner</strong> (korte corner) krijgt de aanval bij een overtreding van de verdediging <strong>in de cirkel</strong>, bij een opzettelijke overtreding in het 23-metergebied, bij een opzettelijke overtreding in de cirkel tegen een tegenstander die de bal niet heeft en niet kan spelen, of als de verdediging de bal bewust over de eigen achterlijn speelt.</p>',
      bord:{stand:{A9:[.9,.45], B2:[.92,.48], bal:[.91,.42], B1:[.985,.5]}, nadruk:['B2']},
      alt:'Oranje 2 maakt een overtreding op blauw 9 in de cirkel.'},
    {id:'zo-gaat-strafcorner', titel:'Zo gaat een strafcorner', tekst:'<ul><li>De bal ligt op de achterlijn in de cirkel, minstens 10 meter van de paal.</li><li>Hooguit vijf verdedigers, met de keeper, staan achter de achterlijn. De rest van de verdediging staat achter de middenlijn.</li><li>De aanvallers staan buiten de cirkel. Pas als de bal is gespeeld, mag iedereen bewegen.</li></ul>',
      bord:{stand:{A7:[1.005,.25], bal:[1,.27], A9:[.82,.42], A10:[.83,.5], A11:[.82,.58], B1:[1.005,.5], B2:[1.005,.45], B3:[1.005,.55]}, pijlen:[{van:'A7', naar:'A10', soort:'pass', label:'aangeven'}]},
      alt:'Blauw 7 geeft de bal aan vanaf de achterlijn. Blauw 9, 10 en 11 staan buiten de cirkel. Oranje staat achter de achterlijn.'},
    {id:'strafbal', titel:'De strafbal', tekst:'<p>Een <strong>strafbal</strong> krijgt de aanval als de verdediging in de cirkel een overtreding maakt die een <strong>doelpunt voorkomt</strong>, of in de cirkel een opzettelijke overtreding maakt tegen een tegenstander die de bal heeft of kan spelen.</p><p>Eén aanvaller speelt de bal vanaf de stip op 6,4 meter, alleen tegen de keeper.</p>',
      bord:{stand:{A9:[.925,.5], bal:[.93,.5], B1:[.995,.5]}},
      alt:'Blauw 9 neemt een strafbal vanaf de stip. Alleen de keeper staat in het doel.'},
    {id:'kaarten', titel:'Kaarten', tekst:'<p>Naast de straf voor het team kan een speler een kaart krijgen:</p><ul><li><strong>groen</strong>: 2 minuten eruit;</li><li><strong>geel</strong>: minstens 5 minuten eruit;</li><li><strong>rood</strong>: de rest van de wedstrijd eruit.</li></ul><p>Zolang een speler eruit is, speelt zijn team met één speler minder.</p>',
      bord:{stand:{B6:[.55,.5], A8:[.53,.52], bal:[.54,.47]}, nadruk:['B6']},
      alt:'Oranje 6 krijgt een kaart na een overtreding op blauw 8.'}
  ],
  samenspelen: [
    {id:'breed-diep', titel:'Breed en diep', tekst:'<p>Maak het veld <strong>groot</strong>. Spelers langs de zijlijn maken het breed, aanvallers diep maken het lang. Omdat er geen buitenspel is, kun je heel diep staan.</p>',
      bord:{stand:{A6:[.45,.5], bal:[.46,.53], A7:[.6,.06], A11:[.6,.94], A9:[.82,.45], B6:[.55,.5], B5:[.7,.25], B4:[.7,.75]}, pijlen:[{van:'A6', naar:'A7', soort:'pass'}]},
      alt:'Blauw staat breed langs de zijlijnen en diep bij het doel van oranje.'},
    {id:'vrijlopen', titel:'Vrijlopen', tekst:'<p>Wil je de bal? Zoek een plek waar <strong>geen tegenstander in de passlijn</strong> staat.</p><p>Op het bord: groene ring = vrij, rode ring = een tegenstander staat in de weg.</p>',
      bord:{stand:{...aanval}, passlijnen:'A8'},
      alt:'Blauw 8 heeft de bal. Het bord laat zien welke medespelers vrij zijn.'},
    {id:'verdedigen', titel:'Verdedigen', tekst:'<p>Sta tussen je tegenstander en je <strong>eigen doel</strong>. Zet druk op de speler met de bal en probeer hem naar de zijlijn te dwingen.</p>',
      bord:{stand:{B8:[.4,.4], bal:[.39,.42], A6:[.34,.42], A3:[.22,.3], B9:[.25,.25], A4:[.22,.6], B10:[.26,.65]}, pijlen:[{van:'A6', naar:'B8', soort:'druk', label:'druk'}]},
      alt:'Oranje 8 heeft de bal. Blauw 6 zet druk, blauw 3 en blauw 4 staan tussen hun tegenstander en het eigen doel.'},
    {id:'verder-tactiek', titel:'Verder met tactiek', tekst:`<p>Ken je de regels en kun je samenspelen? Dan kun je verder met <strong>tactiek</strong>: opstellingen als K-1-3-3-3, druk zetten naar de forehand en uitverdedigen.</p><p><a class="btn sec" href="${TACTIEK}">Naar Tactiek bij teamsporten →</a></p>`,
      bord:{stand:{...aanval}},
      alt:'Blauw valt aan tegen oranje.'}
  ]
};

export const vragen = {
  spel: [
    {ronde:1, type:'kies', vraag:'Hoeveel spelers heeft een hockeyteam in het veld?', bord:{stand:{...aanval}}, alt:'Blauw en oranje op het veld.',
      opties:[['Elf, met de keeper erbij'], ['Zeven','Dat is bij handbal.'], ['Tien, met de keeper erbij','Het is er één meer.']], hint:'Net als bij voetbal.', uitleg:'Elf spelers: tien veldspelers en een keeper.'},
    {ronde:1, type:'plek', vraag:'Klik in de cirkel van oranje.', bord:{stand:{}}, alt:'Leeg hockeyveld.',
      goed:p => inCirkel(p, 'B'), mis:p => inCirkel(p, 'A') ? 'Dat is de cirkel van blauw.' : 'De cirkel is de boog voor het doel.', hint:'De boog voor het doel rechts.', uitleg:'De cirkel ligt voor het doel, op 14,63 meter.'},
    {ronde:1, type:'kies', vraag:'Blauw 6 schiet van buiten de cirkel en de bal gaat in het doel. Telt het?', telt:{plek:[.75,.5]}, bord:{stand:{A6:[.75,.5], bal:[1.004,.5], B1:[.985,.55]}, pijlen:[{van:'A6', naar:[1.004,.5], soort:'pass'}]}, alt:'Blauw 6 schiet van ver buiten de cirkel.',
      opties:[['Nee'], ['Ja','Een doelpunt telt alleen als de bal in de cirkel is gespeeld.'], ['Alleen als de keeper hem raakt','Het gaat om waar de aanvaller de bal speelde.']], hint:'Waar moet je de bal spelen om te scoren?', uitleg:'Van buiten de cirkel scoren telt niet.'},
    {ronde:1, type:'kies', vraag:'Blauw 9 schiet binnen de cirkel en de bal gaat in het doel. Telt het?', telt:{plek:[.9,.45]}, bord:{stand:{A9:[.9,.45], bal:[1.004,.5], B1:[.985,.55]}, pijlen:[{van:'A9', naar:[1.004,.5], soort:'pass'}]}, alt:'Blauw 9 schiet vanuit de cirkel.',
      opties:[['Ja'], ['Nee','Hij staat in de cirkel.'], ['Alleen als het een backhand was','Dat maakt niet uit.']], hint:'Staat hij in de cirkel?', uitleg:'Binnen de cirkel gespeeld: het doelpunt telt.'},
    {ronde:1, type:'kies', vraag:'Bestaat er buitenspel bij hockey?', bord:{stand:{A9:[.9,.35], A6:[.45,.5], bal:[.46,.53], B2:[.75,.4]}}, alt:'Blauw 9 staat diep bij het doel van oranje.',
      opties:[['Nee'], ['Ja, net als bij voetbal','Hockey heeft geen buitenspel.'], ['Alleen in de cirkel','Nergens.']], hint:'Kijk naar blauw 9.', uitleg:'Hockey heeft geen buitenspel.'},
    {ronde:1, type:'kies', vraag:'Hoe begint het spel na een doelpunt?', bord:{stand:{B10:[.5,.5], bal:[.495,.52]}}, alt:'De bal ligt op het midden.',
      opties:[['Het andere team slaat uit vanaf het midden'], ['Met een bully','Een bully is iets anders.'], ['Met een strafcorner','Die krijg je na een overtreding.']], hint:'Waar ligt de bal?', uitleg:'Na een doelpunt slaat het andere team uit vanaf het midden.'},
    {ronde:2, type:'plek', vraag:'Klik op een plek waar blauw de bal moet spelen om te kunnen scoren.', bord:{stand:{}}, alt:'Leeg hockeyveld.',
      goed:p => inCirkel(p, 'B'), mis:() => 'Van daar telt een doelpunt niet.', hint:'In de cirkel van oranje.', uitleg:'Alleen vanuit de cirkel van oranje telt een doelpunt van blauw.'},
    {ronde:2, type:'kies', vraag:'Blauw 9 schiet vanaf de cirkellijn. Telt een doelpunt?', telt:{plek:[(91.4 - 14.63) / 91.4, .5]}, bord:{stand:{A9:[(91.4 - 14.63) / 91.4, .5], bal:[1.004,.5]}}, alt:'Blauw 9 staat precies op de cirkellijn.',
      opties:[['Ja, de lijn hoort bij de cirkel'], ['Nee, hij moet echt in de cirkel staan','De lijn hoort bij de cirkel.'], ['Alleen bij een strafcorner','Het geldt altijd.']], hint:'Hoort de lijn bij de cirkel?', uitleg:'De cirkellijn hoort bij de cirkel. Het doelpunt telt.'},
    {ronde:2, type:'plek', vraag:'Klik op de strafbalstip van oranje.', bord:{stand:{}}, alt:'Leeg hockeyveld.',
      goed:p => afstand(p, {x: L - 6.4, y: W / 2}) <= 2.5, mis:() => 'De stip ligt 6,4 meter recht voor het doel.', hint:'Vlak voor het doel van oranje.', uitleg:'De strafbalstip ligt op 6,4 meter voor het midden van het doel.'},
    {ronde:2, type:'kies', vraag:'Een schot van blauw 6 van buiten de cirkel raakt in de cirkel de stick van blauw 9 en gaat erin. Telt het?', telt:{plek:[.9,.45]}, bord:{stand:{A6:[.75,.5], A9:[.9,.45], bal:[1.004,.48]}, pijlen:[{van:'A6', naar:'A9', soort:'pass'},{van:'A9', naar:[1.004,.48], soort:'pass'}]}, alt:'Het schot van blauw 6 wordt in de cirkel door blauw 9 aangeraakt.',
      opties:[['Ja: een aanvaller raakte de bal in de cirkel'], ['Nee: het schot begon buiten de cirkel','Blauw 9 raakte de bal in de cirkel.'], ['Nee: twee aanvallers raakten de bal','Dat mag gewoon.']], hint:'Wie raakte de bal in de cirkel?', uitleg:'Een aanvaller raakte de bal binnen de cirkel. Het doelpunt telt.'},
    {ronde:2, type:'kies', vraag:'Hoeveel kwarten speel je volgens de FIH-regels?', bord:{stand:{}}, alt:'Leeg hockeyveld.',
      opties:[['Vier kwarten van 15 minuten'], ['Twee helften van 35 minuten','Volgens de FIH speel je in kwarten.'], ['Vier kwarten van 10 minuten','Dat is basketbal.']], hint:'Vier keer een kwartier.', uitleg:'Vier kwarten van 15 minuten.'}
  ],
  stick: [
    {ronde:1, type:'kies', vraag:'Met welke kant van de stick mag je de bal spelen?', bord:{stand:{A8:[.55,.5], bal:[.56,.53]}}, alt:'Blauw 8 dribbelt.',
      opties:[['Met de platte kant (en de randen)'], ['Met de bolle kant','Dat mag niet.'], ['Met beide kanten','Alleen de platte kant.']], hint:'Eén kant mag niet.', uitleg:'Je speelt alleen met de platte kant en de randen.'},
    {ronde:1, type:'kies', vraag:'Fluit jij? De bal raakt de voet van oranje 6 en hij neemt hem daarmee mee.', bord:{stand:{B6:[.55,.5], bal:[.553,.55], A8:[.5,.52]}, nadruk:['B6']}, alt:'De bal raakt de voet van oranje 6.',
      opties:[['Voetfout: vrije slag voor blauw'], ['Doorspelen','Hij heeft voordeel van zijn voet.'], ['Strafcorner voor blauw','Het is ver van de cirkel.']], hint:'Heeft oranje 6 voordeel van zijn voet?', uitleg:'Een voetfout met voordeel: vrije slag voor blauw.'},
    {ronde:1, type:'kies', vraag:'Fluit jij? Blauw 8 zet zijn rug tegen oranje 6 om de bal af te schermen.', bord:{stand:{A8:[.6,.5], bal:[.605,.53], B6:[.62,.54]}, nadruk:['A8']}, alt:'Blauw 8 houdt oranje 6 af met zijn lichaam.',
      opties:[['Afhouden: vrije slag voor oranje'], ['Doorspelen, hij heeft de bal','Je mag de tegenstander niet afhouden.'], ['Strafcorner voor oranje','Het is ver van de cirkel.']], hint:'Mag je je lichaam tussen bal en tegenstander zetten?', uitleg:'Afhouden mag niet: vrije slag voor oranje.'},
    {ronde:1, type:'kies', vraag:'Fluit jij? Oranje 6 slaat op de stick van blauw 8 in plaats van op de bal.', bord:{stand:{A8:[.6,.5], bal:[.61,.52], B6:[.63,.5]}, nadruk:['B6']}, alt:'Oranje 6 slaat op de stick van blauw 8.',
      opties:[['Vrije slag voor blauw'], ['Doorspelen','Je speelt de bal, niet de stick.'], ['Bully','Er is een duidelijke overtreding.']], hint:'Wat mag je raken?', uitleg:'Op de stick slaan is een overtreding.'},
    {ronde:1, type:'kies', vraag:'Wat is een backhand?', bord:{stand:{A8:[.55,.5], bal:[.56,.47]}}, alt:'Blauw 8 met de bal aan zijn linkerkant.',
      opties:[['De bal links van je spelen met de stick omgedraaid'], ['De bal spelen met de bolle kant','Dat mag nooit.'], ['De bal met je hand spelen','Dat mag ook niet.']], hint:'Je draait je stick om.', uitleg:'Bij een backhand draai je je stick om, zodat je links ook met de platte kant speelt.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? De bal rolt per ongeluk tegen de voet van oranje 6 en springt naar blauw 8.', bord:{stand:{B6:[.55,.5], bal:[.52,.52], A8:[.5,.52]}}, alt:'De bal kaatst van de voet van oranje 6 naar blauw 8.',
      opties:[['Doorspelen: oranje heeft er geen voordeel van'], ['Voetfout: vrije slag voor blauw','Blauw heeft de bal nu zelf al.'], ['Bully','Doorspelen is beter voor blauw.']], hint:'Wie heeft voordeel?', uitleg:'Een voetfout zonder voordeel voor oranje: doorspelen.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? De keeper van oranje stopt de bal in zijn cirkel met zijn been.', bord:{stand:{B1:[.98,.48], bal:[.97,.52], A9:[.88,.45]}}, alt:'De keeper van oranje stopt een schot met zijn been.',
      opties:[['Doorspelen: dat mag de keeper'], ['Voetfout: strafcorner voor blauw','De keeper mag in zijn cirkel zijn lichaam gebruiken.'], ['Strafbal voor blauw','De keeper deed niets fout.']], hint:'Voor de keeper geldt een uitzondering.', uitleg:'In zijn eigen cirkel mag de keeper zijn lichaam gebruiken.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Blauw 6 speelt een hoge bal naar blauw 9. Oranje 6 rent op blauw 9 af en staat op 2 meter als de bal valt.', bord:{stand:{A6:[.45,.5], A9:[.65,.4], B6:[.665,.43]}, pijlen:[{van:'A6', naar:'A9', soort:'pass'}], nadruk:['B6']}, alt:'Oranje 6 staat vlak bij blauw 9, die een hoge bal ontvangt.',
      opties:[['Overtreding van oranje 6: vrije slag voor blauw'], ['Doorspelen, wie het eerst bij de bal is','Bij een vallende hoge bal houd je 5 meter afstand.'], ['Overtreding van blauw 6','De hoge bal zelf was niet gevaarlijk.']], hint:'Hoeveel ruimte krijgt de ontvanger?', uitleg:'Binnen 5 meter van de ontvanger van een vallende hoge bal komen is een overtreding.'},
    {ronde:2, type:'speler', vraag:'Blauw 8 heeft de bal. Klik op een medespeler die vrij aanspeelbaar is.', bord:{stand:{...aanval}},
      alt:'Blauw 8 heeft de bal. Oranje 6 staat voor hem. Blauw 7 en 11 staan langs de zijlijnen.', goed:vrijVoor('A8'), hint:'Staat er een tegenstander op de lijn?', uitleg:'Vrij = geen tegenstander binnen 2 meter van de passlijn.', toonLijnen:'A8'},
    {ronde:2, type:'kies', vraag:'Mag je de bal afschermen door met de bal weg te lopen?', bord:{stand:{A8:[.6,.5], bal:[.61,.52], B6:[.58,.5]}, pijlen:[{van:'A8', naar:[.7,.45], soort:'loop'}]}, alt:'Blauw 8 loopt met de bal weg van oranje 6.',
      opties:[['Ja, dat is geen afhouden'], ['Nee, dat is afhouden','Weglopen met de bal mag.'], ['Alleen in de cirkel','Het mag overal.']], hint:'Wat is het verschil met afhouden?', uitleg:'Weglopen met de bal mag. Stilstaan en je lichaam ertussen zetten niet.'}
  ],
  uit: [
    {ronde:1, type:'kies', vraag:'Fluit jij? Blauw 7 speelt de bal over de zijlijn.', uit:'A', bord:{stand:{A7:[.55,.06], bal:[.56,-.02], B5:[.58,.1]}}, alt:'De bal van blauw 7 gaat over de zijlijn.',
      opties:[['Inslaan voor oranje'], ['Inslaan voor blauw','Blauw raakte de bal het laatst.'], ['Bully','Bij bal uit is er geen bully.']], hint:'Wie raakte de bal het laatst?', uitleg:'Oranje slaat in op de zijlijn.'},
    {ronde:1, type:'kies', vraag:'Fluit jij? Blauw 9 speelt de bal naast het doel over de achterlijn.', uit:'A', bord:{stand:{A9:[.92,.3], bal:[1.01,.25], B2:[.93,.35]}, pijlen:[{van:'A9', naar:[1.01,.25], soort:'pass'}]}, alt:'Blauw 9 speelt de bal over de achterlijn.',
      opties:[['Vrije slag voor oranje'], ['Lange corner voor blauw','Blauw raakte de bal zelf het laatst.'], ['Strafcorner voor blauw','Er was geen overtreding van oranje.']], hint:'Wie raakte de bal het laatst?', uitleg:'De aanval speelde hem uit: vrije slag voor de verdediging.'},
    {ronde:1, type:'kies', vraag:'Fluit jij? Oranje 2 tikt de bal per ongeluk over de eigen achterlijn.', uit:'B', bord:{stand:{A9:[.9,.25], B2:[.95,.22], bal:[1.01,.18]}}, alt:'Oranje 2 tikt de bal over de eigen achterlijn.',
      opties:[['Lange corner voor blauw'], ['Vrije slag voor oranje','Oranje raakte de bal het laatst.'], ['Strafcorner voor blauw','Het was per ongeluk.']], hint:'Was het per ongeluk of bewust?', uitleg:'Per ongeluk over de eigen achterlijn: lange corner.'},
    {ronde:1, type:'kies', vraag:'Hoeveel afstand houden tegenstanders bij een vrije slag?', bord:{stand:{A6:[.5,.5], bal:[.505,.53], B6:[.58,.5]}, cirkel:{rond:'bal', r:5}}, alt:'Blauw neemt een vrije slag. De cirkel is 5 meter.',
      opties:[['5 meter'], ['9,15 meter','Dat is bij voetbal.'], ['3 meter','Dat is bij handbal.']], hint:'Kijk naar de cirkel.', uitleg:'Bij een vrije slag blijven tegenstanders 5 meter weg.'},
    {ronde:1, type:'kies', vraag:'Blauw krijgt een vrije slag. Mag blauw 6 de bal zelf meenemen?', bord:{stand:{A6:[.5,.5], bal:[.505,.53], B6:[.58,.5]}, pijlen:[{van:'A6', naar:[.56,.4], soort:'loop'}]}, alt:'Blauw 6 loopt met de bal weg bij een vrije slag.',
      opties:[['Ja, dat heet een self-pass'], ['Nee, hij moet passen','Zelf meenemen mag.'], ['Alleen op de eigen helft','Het mag overal, maar in het 23-metergebied gelden extra regels.']], hint:'Hoe heet dat?', uitleg:'Een self-pass mag.'},
    {ronde:1, type:'plek', vraag:'Oranje tikte de bal hier per ongeluk over de eigen achterlijn. Klik waar de bal ligt bij de lange corner.', bord:{stand:{B2:[.95,.22], bal:[1.01,.2]}}, alt:'De bal ging boven het doel van oranje over de achterlijn.',
      goed:p => Math.abs(p.x - (L - 22.9)) < 2.5 && Math.abs(p.y - .2 * W) < 5, mis:() => 'Bij een lange corner ligt de bal op de 23-meterlijn, in lijn met waar hij uit ging.', hint:'Op de 23-meterlijn, recht tegenover de plek waar de bal uit ging.', uitleg:'Op de 23-meterlijn, in lijn met de plek waar de bal over de achterlijn ging.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Oranje 3 slaat de bal bewust over de eigen achterlijn om tijd te winnen.', uit:'B', opzet:true, bord:{stand:{A9:[.9,.4], B3:[.95,.35], bal:[1.01,.3]}, nadruk:['B3']}, alt:'Oranje 3 slaat de bal bewust over de achterlijn.',
      opties:[['Strafcorner voor blauw'], ['Lange corner voor blauw','Het was bewust.'], ['Vrije slag voor oranje','Oranje raakte hem het laatst.']], hint:'Was het per ongeluk?', uitleg:'Bewust over de eigen achterlijn: strafcorner.'},
    {ronde:2, type:'kies', vraag:'Blauw krijgt een vrije slag vlak bij de cirkel van oranje. Mag blauw de bal meteen de cirkel in spelen?', bord:{stand:{A7:[.8,.2], bal:[.805,.22], B5:[.84,.3], A9:[.88,.4]}, pijlen:[{van:'A7', naar:'A9', soort:'pass'}]}, alt:'Blauw 7 neemt een vrije slag vlak bij de cirkel en wil naar blauw 9 spelen.',
      opties:[['Nee, de bal moet eerst 5 meter rollen of door een verdediger geraakt zijn'], ['Ja, gewoon spelen','In het 23-metergebied mag dat niet meteen.'], ['Nee, een vrije slag mag nooit de cirkel in','Het mag wel, na 5 meter.']], hint:'In het 23-metergebied gelden extra regels.', uitleg:'De bal moet eerst 5 meter rollen of door een verdediger geraakt zijn.'},
    {ronde:2, type:'sleep', speler:'B6', team:'B', vraag:'Blauw neemt een vrije slag. Oranje 6 staat te dicht bij de bal. Sleep hem naar een goede plek.', bord:{stand:{A6:[.5,.5], bal:[.505,.53], B6:[.53,.5], B5:[.6,.3]}, cirkel:{rond:'bal', r:5}},
      alt:'Oranje 6 staat binnen 5 meter van de bal.', goed:actors => afstand(actors.B6, actors.bal) >= 5, mis:() => 'Oranje 6 staat nog binnen 5 meter.', hint:'Buiten de cirkel.', uitleg:'Bij een vrije slag staan tegenstanders minstens 5 meter van de bal.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? De keeper van oranje tikt een schot van blauw over de achterlijn.', uit:'B', bord:{stand:{A9:[.88,.42], B1:[.985,.46], bal:[1.01,.42]}, pijlen:[{van:'A9', naar:'B1', soort:'pass'}]}, alt:'De keeper van oranje tikt het schot over de achterlijn.',
      opties:[['Lange corner voor blauw'], ['Vrije slag voor oranje','De verdediging raakte hem het laatst.'], ['Strafcorner voor blauw','Het was niet bewust.']], hint:'Wie raakte de bal het laatst?', uitleg:'Ook de keeper is verdediging. Per ongeluk over de achterlijn: lange corner.'},
    {ronde:2, type:'kies', vraag:'Waar mag de verdediging een vrije slag nemen na een bal over de eigen achterlijn door de aanval?', bord:{stand:{B2:[.93,.3], bal:[.95,.27]}}, alt:'Oranje krijgt de bal vlak bij de eigen achterlijn.',
      opties:[['Binnen 15 meter van de achterlijn'], ['Alleen op de 23-meterlijn','Dat is bij de lange corner voor de aanval.'], ['Alleen in het doel','Je neemt hem op het veld.']], hint:'Het is dicht bij de achterlijn.', uitleg:'Binnen 15 meter van de achterlijn, in lijn met waar de bal uit ging.'}
  ],
  straf: [
    {ronde:1, type:'kies', vraag:'Fluit jij? Oranje 2 haakt per ongeluk de stick van blauw 9 in de cirkel. Een doelpunt was niet waarschijnlijk.', straf:{plek:[.9,.45], door:'B'}, bord:{stand:{A9:[.9,.45], B2:[.92,.48], bal:[.91,.42], B1:[.985,.5]}, nadruk:['B2']}, alt:'Oranje 2 haakt de stick van blauw 9 in de cirkel.',
      opties:[['Strafcorner voor blauw'], ['Strafbal voor blauw','Er werd geen doelpunt voorkomen.'], ['Vrije slag voor blauw','De overtreding was in de cirkel.']], hint:'Waar was de overtreding?', uitleg:'Onopzettelijke overtreding van de verdediging in de cirkel: strafcorner.'},
    {ronde:1, type:'kies', vraag:'Fluit jij? Oranje 6 houdt blauw 8 af op het middenveld.', straf:{plek:[.55,.5], door:'B'}, bord:{stand:{A8:[.55,.5], B6:[.56,.53], bal:[.545,.47]}, nadruk:['B6']}, alt:'Oranje 6 maakt een overtreding op het middenveld.',
      opties:[['Vrije slag voor blauw'], ['Strafcorner voor blauw','Het is ver van de cirkel.'], ['Strafbal voor blauw','Het is ver van de cirkel.']], hint:'Waar was de overtreding?', uitleg:'Op het middenveld: vrije slag.'},
    {ronde:1, type:'kies', vraag:'Fluit jij? Blauw 9 staat alleen voor het lege doel. Oranje 2 slaat op zijn stick, zodat hij niet kan scoren.', straf:{plek:[.93,.48], door:'B', doelVoorkomen:true}, bord:{stand:{A9:[.93,.48], B2:[.92,.5], bal:[.94,.47], B1:[.9,.3]}, nadruk:['B2']}, alt:'Blauw 9 staat voor het lege doel. Oranje 2 slaat op zijn stick.',
      opties:[['Strafbal voor blauw'], ['Strafcorner voor blauw','Er werd een doelpunt voorkomen.'], ['Vrije slag voor blauw','Het was in de cirkel.']], hint:'Wat voorkwam oranje 2?', uitleg:'Een overtreding in de cirkel die een doelpunt voorkomt: strafbal.'},
    {ronde:1, type:'kies', vraag:'Waar neemt blauw de strafbal?', bord:{stand:{A9:[.925,.5], bal:[.93,.5], B1:[.995,.5]}}, alt:'Blauw 9 bij de strafbalstip.',
      opties:[['Vanaf de stip op 6,4 meter'], ['Vanaf de cirkelrand','Het is dichterbij.'], ['Vanaf de achterlijn','Dat is de strafcorner.']], hint:'Kijk naar het bord.', uitleg:'Vanaf de stip op 6,4 meter, alleen tegen de keeper.'},
    {ronde:1, type:'kies', vraag:'Wat betekent een groene kaart?', bord:{stand:{B6:[.55,.5]}}, alt:'Oranje 6 krijgt een kaart van de scheidsrechter.',
      opties:[['2 minuten eruit'], ['Minstens 5 minuten eruit','Dat is geel.'], ['De rest van de wedstrijd eruit','Dat is rood.']], hint:'Het is de lichtste kaart.', uitleg:'Groen: 2 minuten eruit.'},
    {ronde:1, type:'plek', vraag:'Klik op een plek waar een overtreding van oranje een strafcorner geeft, ook als hij per ongeluk is.', bord:{stand:{}}, alt:'Leeg hockeyveld.',
      goed:p => inCirkel(p, 'B'), mis:p => in23(p, 'B') ? 'Daar alleen als hij opzettelijk is.' : 'Daar geeft het een vrije slag.', hint:'In de cirkel van oranje.', uitleg:'Elke overtreding van de verdediging in de eigen cirkel geeft minstens een strafcorner.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Blauw 9 heeft de bal in de cirkel. Oranje 2 haakt opzettelijk zijn stick. Een doelpunt was niet zeker.', straf:{plek:[.88,.42], door:'B', opzet:true, metBal:true}, bord:{stand:{A9:[.88,.42], B2:[.9,.45], bal:[.885,.4], B1:[.985,.5], B3:[.93,.55]}, nadruk:['B2']}, alt:'Oranje 2 haakt opzettelijk de stick van blauw 9, die de bal heeft in de cirkel.',
      opties:[['Strafbal voor blauw'], ['Strafcorner voor blauw','Het was opzettelijk, tegen een speler met de bal.'], ['Vrije slag voor blauw','Het was in de cirkel.']], hint:'Was het opzettelijk, en had blauw 9 de bal?', uitleg:'Opzettelijk in de cirkel tegen een speler die de bal heeft: strafbal.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? In de cirkel duwt oranje 4 opzettelijk blauw 10 weg. Blauw 10 staat ver van de bal en kan hem niet spelen.', straf:{plek:[.86,.62], door:'B', opzet:true, metBal:false}, bord:{stand:{A10:[.86,.62], B4:[.875,.65], A9:[.88,.35], bal:[.885,.33], B1:[.985,.5]}, nadruk:['B4']}, alt:'Oranje 4 duwt blauw 10 weg in de cirkel. De bal is ver weg, bij blauw 9.',
      opties:[['Strafcorner voor blauw'], ['Strafbal voor blauw','Blauw 10 had de bal niet en kon hem niet spelen.'], ['Vrije slag voor blauw','Het was in de cirkel.']], hint:'Kon blauw 10 de bal spelen?', uitleg:'Opzettelijk in de cirkel, maar tegen een speler die de bal niet kan spelen: strafcorner.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Oranje 5 maakt opzettelijk een overtreding in het eigen 23-metergebied, buiten de cirkel.', straf:{plek:[.8,.25], door:'B', opzet:true}, bord:{stand:{A7:[.8,.25], B5:[.81,.28], bal:[.79,.22]}, nadruk:['B5']}, alt:'Oranje 5 haalt blauw 7 opzettelijk neer in het 23-metergebied.',
      opties:[['Strafcorner voor blauw'], ['Vrije slag voor blauw','Opzettelijk in het 23-metergebied is zwaarder.'], ['Strafbal voor blauw','Het was buiten de cirkel.']], hint:'Waar, en was het opzettelijk?', uitleg:'Opzettelijke overtreding van de verdediging in het 23-metergebied: strafcorner.'},
    {ronde:2, type:'speler', team:'B', vraag:'Strafcorner voor blauw. Klik op een oranje speler die verkeerd staat.', bord:{stand:{A7:[1.005,.25], bal:[1,.27], A9:[.82,.42], B1:[1.005,.5], B2:[1.005,.45], B3:[1.005,.55], B4:[.85,.6], B5:[.4,.3]}},
      alt:'Oranje 1, 2 en 3 staan achter de achterlijn. Oranje 4 staat in de cirkel. Oranje 5 staat achter de middenlijn.',
      goed:['B4'], hint:'Waar mogen verdedigers staan bij een strafcorner?', uitleg:'Verdedigers staan achter de achterlijn of achter de middenlijn. Oranje 4 staat in de cirkel.'},
    {ronde:2, type:'kies', vraag:'Hoeveel verdedigers mogen bij een strafcorner achter de achterlijn staan?', bord:{stand:{B1:[1.005,.5], B2:[1.005,.45], B3:[1.005,.55], B4:[1.005,.4], B5:[1.005,.6]}}, alt:'Vijf oranje spelers achter de achterlijn.',
      opties:[['Hooguit vijf, met de keeper'], ['Alle elf','De rest staat achter de middenlijn.'], ['Hooguit drie','Het zijn er meer.']], hint:'Tel de spelers op het bord.', uitleg:'Hooguit vijf verdedigers, de keeper inbegrepen.'},
    {ronde:2, type:'kies', vraag:'Wat betekent een gele kaart?', bord:{stand:{B6:[.55,.5]}}, alt:'Oranje 6 krijgt een kaart.',
      opties:[['Minstens 5 minuten eruit'], ['2 minuten eruit','Dat is groen.'], ['Een waarschuwing, je speelt door','Bij hockey moet je eruit.']], hint:'Het is zwaarder dan groen.', uitleg:'Geel: minstens 5 minuten eruit.'},
    {ronde:2, type:'kies', vraag:'Waar staan de aanvallers als de strafcorner wordt aangegeven?', bord:{stand:{A7:[1.005,.25], bal:[1,.27], A9:[.82,.42], A10:[.83,.5], A11:[.82,.58]}}, alt:'Blauw 9, 10 en 11 staan voor de cirkel.',
      opties:[['Buiten de cirkel'], ['In de cirkel','Pas na het aangeven mogen ze erin.'], ['Achter de middenlijn','Dat zijn de andere verdedigers.']], hint:'Kijk naar het bord.', uitleg:'De aanvallers staan buiten de cirkel tot de bal is aangegeven.'}
  ],
  samenspelen: [
    {ronde:1, type:'kies', vraag:'Waarom kun je bij hockey heel diep staan?', bord:{stand:{A9:[.9,.35], A6:[.45,.5], bal:[.46,.53], B2:[.75,.4]}}, alt:'Blauw 9 staat diep bij het doel van oranje.',
      opties:[['Er is geen buitenspel'], ['De cirkel is groot','Dat is niet de reden.'], ['De keeper mag niet uitkomen','De keeper mag wel uitkomen.']], hint:'Welke regel ontbreekt bij hockey?', uitleg:'Hockey heeft geen buitenspel.'},
    {ronde:1, type:'speler', vraag:'Blauw 6 heeft de bal. Klik op een medespeler die vrij aanspeelbaar is.', bord:{stand:{A6:[.45,.5], bal:[.46,.53], A7:[.6,.06], A11:[.6,.94], A9:[.7,.45], B6:[.57,.48], B5:[.62,.2]}},
      alt:'Blauw 6 heeft de bal. Oranje 6 staat tussen blauw 6 en blauw 9.', goed:vrijVoor('A6'), hint:'Staat er een tegenstander op de lijn?', uitleg:'Vrij = geen tegenstander in de passlijn.', toonLijnen:'A6'},
    {ronde:1, type:'kies', vraag:'Waar sta je als verdediger?', bord:{stand:{B9:[.25,.25], A3:[.2,.3]}}, alt:'Blauw 3 dekt oranje 9.',
      opties:[['Tussen je tegenstander en je eigen doel'], ['Achter je tegenstander','Dan kan hij zo naar je doel.'], ['Bij de middenlijn','Dan staat je tegenstander vrij.']], hint:'Wat wil je beschermen?', uitleg:'Tussen je tegenstander en je eigen doel.'},
    {ronde:1, type:'kies', vraag:'Je zet druk op de balbezitter. Waar stuur je hem heen?', bord:{stand:{B8:[.4,.4], bal:[.39,.42], A6:[.34,.42]}, pijlen:[{van:'A6', naar:'B8', soort:'druk'}]}, alt:'Blauw 6 zet druk op oranje 8.',
      opties:[['Naar de zijlijn'], ['Naar het midden','Daar heeft hij de meeste mogelijkheden.'], ['Naar je eigen doel','Dat is gevaarlijk.']], hint:'Waar heeft hij de minste ruimte?', uitleg:'Langs de zijlijn heeft de balbezitter minder mogelijkheden.'},
    {ronde:1, type:'sleep', speler:'A9', vraag:'Blauw 9 staat achter oranje 6. Sleep hem naar een plek waar blauw 6 hem vrij kan aanspelen.', bord:{stand:{A6:[.45,.5], bal:[.46,.53], A9:[.65,.5], B6:[.55,.5], B5:[.6,.25]}, toonLijnen:'A6'},
      alt:'Oranje 6 staat tussen blauw 6 en blauw 9.', goed:actors => vrijeLijnen(actors, 'A6', 2).find(r => r.id === 'A9').vrij, mis:() => 'Er staat nog een tegenstander in de passlijn.', hint:'Stap opzij.', uitleg:'Een paar meter opzij en de lijn is vrij.'},
    {ronde:2, type:'kies', vraag:'Blauw 6 heeft de bal en alle medespelers staan bij hem. Wat is het probleem?', bord:{stand:{A6:[.5,.5], bal:[.51,.53], A7:[.53,.45], A9:[.54,.55], A11:[.52,.6], B6:[.56,.5], B5:[.58,.4]}}, alt:'Blauw staat dicht op elkaar rond de bal.',
      opties:[['Er is geen ruimte: één verdediger dekt meerdere spelers'], ['Er is geen probleem','Dicht bij elkaar is makkelijk te verdedigen.'], ['Ze staan buitenspel','Hockey heeft geen buitenspel.']], hint:'Wat moet de verdediging dekken?', uitleg:'Dicht op elkaar maakt het veld klein. Ga breed en diep staan.'},
    {ronde:2, type:'sleep', speler:'A7', vraag:'Blauw 7 staat vlak naast blauw 6. Sleep hem breed naar de zijlijn boven, minstens 15 meter van blauw 6.', bord:{stand:{A6:[.5,.5], bal:[.51,.53], A7:[.53,.42]}},
      alt:'Blauw 7 staat vlak naast blauw 6.', goed:actors => actors.A7.y < 8 && afstand(actors.A7, actors.A6) >= 15, mis:() => 'Ga verder naar de zijlijn boven.', hint:'Naar boven, tot bij de zijlijn.', uitleg:'Breed langs de zijlijn maakt het veld groot.'},
    {ronde:2, type:'speler', vraag:'Oranje 8 heeft de bal. Klik op de blauwe speler die druk moet zetten.', bord:{stand:{B8:[.4,.4], bal:[.39,.42], A6:[.34,.42], A3:[.22,.3], A4:[.22,.6], A8:[.45,.75]}},
      alt:'Oranje 8 heeft de bal. Blauw 6 staat het dichtst bij.', goed:actors => [Object.keys(actors).filter(id => id[0] === 'A').sort((a, b) => afstand(actors[a], actors.bal) - afstand(actors[b], actors.bal))[0]],
      hint:'Wie staat het dichtst bij de bal?', uitleg:'De speler die het dichtst bij de bal staat, zet druk.'},
    {ronde:2, type:'kies', vraag:'Blauw 6 heeft de bal op de eigen helft en blauw 9 staat diep en vrij bij de cirkel van oranje. Wat is slim?', bord:{stand:{A6:[.4,.5], bal:[.41,.53], A9:[.82,.35], B6:[.48,.55], B2:[.72,.6]}, pijlen:[{van:'A6', naar:'A9', soort:'pass'}]}, alt:'Blauw 9 staat diep en vrij bij de cirkel van oranje.',
      opties:[['De bal lang naar blauw 9 spelen'], ['Eerst zelf langs oranje 6 dribbelen','Een lange pass naar een vrije speler is sneller.'], ['Wachten tot blauw 9 terugkomt','Hij staat juist goed: er is geen buitenspel.']], hint:'Er is geen buitenspel.', uitleg:'Een vrije, diepe speler aanspelen is snel en gevaarlijk.'},
    {ronde:2, type:'kies', vraag:'Wat doe je bij balverlies?', bord:{stand:{A8:[.6,.5], B6:[.61,.52], bal:[.615,.56]}}, alt:'Oranje 6 pakt de bal af van blauw 8.',
      opties:[['Meteen omschakelen en verdedigen'], ['Wachten tot je de bal terugkrijgt','Dan heeft oranje alle tijd.'], ['Naar de cirkel van oranje lopen','Eerst moet je verdedigen.']], hint:'Wie heeft nu de bal?', uitleg:'Bij balverlies schakel je meteen om naar verdedigen.'}
  ]
};

export const bronnen = [
  ['FIH · Rules of Hockey 2026', 'https://www.fih.hockey/static-assets/pdf/fih-Rules-of-hockey-2026-final.pdf'],
  ['FIH · Rules of Hockey (overzicht, editie 2027 internationaal vanaf 1 november 2026)', 'https://www.fih.hockey/about-fih/official-documents/rules-of-hockey'],
  ['KNHB · Spelregels', 'https://www.knhb.nl/']
];
