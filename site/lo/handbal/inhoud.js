// Inhoud van Handbal: uitleg (kaarten) en oefenvragen per onderdeel.
// Borden in fracties van het veld (40 × 20 m): x = 0 is de doellijn links (doel van blauw), x = 1 rechts (doel van oranje).
// Blauw (A) valt aan op het doel rechts. A1 en B1 zijn de keepers.
// Eigen formulering op basis van de NHV-spelregels zaal (uitgave 1 juli 2025, IHF).
import {inDoelgebied, binnenNegen, vrijeLijnen} from './regels.js';
import {sprongworpVergelijking} from './sprongworp.js';

const afstand = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const vrijVoor = van => actors => vrijeLijnen(actors, van, 1.5).filter(r => r.vrij).map(r => r.id);

export const modules = [
  {id:'spel', name:'1. Het spel', vrij:'uit'},
  {id:'bal', name:'2. Met de bal', vrij:'passlijnen'},
  {id:'doelgebied', name:'3. Het doelgebied en de keeper', vrij:'doelgebied'},
  {id:'overtredingen', name:'4. Overtredingen en straffen', vrij:'vrijeworp'},
  {id:'samenspelen', name:'5. Samen spelen', vrij:'passlijnen'}
];
export const rondes = ['Basis', 'Verder'];
export const TACTIEK = '../../natuurkunde/tactieklab/index.html#handbal/uitleg';

// Aanval van blauw tegen een 6-0-verdediging van oranje.
const aanval = {A2:[.93,.06], A3:[.7,.25], A4:[.68,.5], A5:[.7,.75], A6:[.93,.94], A7:[.84,.5]};
const dekking = {B1:[.985,.5], B2:[.83,.12], B3:[.81,.32], B4:[.81,.45], B5:[.81,.58], B6:[.81,.72], B7:[.83,.9]};

export const kaarten = {
  spel: [
    {id:'doel-spel', titel:'Het doel van het spel', tekst:'<p>Twee teams van <strong>zeven spelers</strong>: zes veldspelers en een keeper. Je gooit de bal in het doel van de tegenstander.</p><p>Blauw valt in dit lab aan op het doel rechts.</p>',
      bord:{stand:{...aanval, ...dekking, bal:[.69,.52]}, pijlen:[{van:'A4', naar:[1,.45], soort:'pass', label:'schot'}]},
      alt:'Zes blauwe aanvallers tegen zes oranje verdedigers en de keeper. Blauw 4 schiet op het doel rechts.'},
    {id:'veld', titel:'Het veld', tekst:'<ul><li>Het veld is <strong>40 bij 20 meter</strong>. Het doel is 3 meter breed en 2 meter hoog.</li><li>Rond het doel ligt het <strong>doelgebied</strong>: de doorgetrokken lijn op 6 meter.</li><li>De stippellijn op 9 meter is de <strong>vrijeworplijn</strong>.</li><li>Recht voor het doel, op 7 meter, neem je de <strong>7-meterworp</strong>.</li></ul>',
      bord:{stand:{}, heelVeld:true, labels:[{x:.9,y:.3,t:'doelgebied (6 m)'},{x:.74,y:.18,t:'vrijeworplijn (9 m)'},{x:.82,y:.6,t:'7 m'},{x:.5,y:.1,t:'middenlijn'}]},
      alt:'Leeg handbalveld met het doelgebied, de vrijeworplijn, de 7-meterstreep en de middenlijn.'},
    {id:'speeltijd-beginworp', titel:'Speeltijd en beginworp', tekst:'<p>Een wedstrijd duurt bij de senioren <strong>2 × 30 minuten</strong>. Op school speel je korter.</p><p>Elke helft begint met een <strong>beginworp</strong> vanaf het midden. Na een doelpunt neemt het team dat het doelpunt <em>kreeg</em> de beginworp. Tegenstanders blijven 3 meter weg.</p>',
      bord:{stand:{A4:[.5,.5], bal:[.505,.53], A3:[.45,.3], B4:[.56,.45]}},
      alt:'Blauw 4 neemt de beginworp op de middenlijn.'},
    {id:'posities', titel:'Posities', tekst:'<p>In de aanval heb je meestal:</p><ul><li>twee <strong>hoekspelers</strong> langs de zijlijnen;</li><li>drie <strong>opbouwers</strong> (links, midden, rechts) op ongeveer 9 meter;</li><li>een <strong>cirkelspeler</strong> tussen de verdedigers bij het doelgebied.</li></ul>',
      bord:{stand:{...aanval, ...dekking}, rollen:{A2:'hoek', A6:'hoek', A3:'opbouw', A4:'opbouw', A5:'opbouw', A7:'cirkel'}},
      alt:'Blauw in de aanval met twee hoekspelers, drie opbouwers en een cirkelspeler.'},
    {id:'bal-uit', titel:'Bal uit', tekst:'<ul><li>Over de <strong>zijlijn</strong>: inworp voor het andere team, met één voet op de zijlijn.</li><li>Over de <strong>achterlijn</strong>, laatst geraakt door de aanval of de keeper: <strong>uitworp</strong> door de keeper vanuit het doelgebied.</li><li>Over de achterlijn, laatst geraakt door een <strong>veldspeler van de verdediging</strong>: inworp vanuit de <strong>hoek</strong>.</li></ul>',
      bord:{stand:{A3:[.78,.08], B2:[.82,.06], bal:[.8,-.02]}, labels:[{x:.8,y:.2,t:'inworp'}]},
      alt:'De bal gaat bij blauw 3 en oranje 2 over de zijlijn.'}
  ],
  bal: [
    {id:'drie-passen', titel:'Drie passen', tekst:'<p>Met de bal in je hand mag je <strong>hooguit drie passen</strong> zetten.</p><p>Wil je verder? Laat de bal dan <strong>stuiten</strong> (dribbelen). Pak je hem daarna weer vast, dan mag je opnieuw drie passen zetten.</p>',
      bord:{stand:{A4:[.6,.5], bal:[.61,.53]}, pijlen:[{van:'A4', naar:[.65,.48], soort:'loop', label:'1'},{van:[.65,.48], naar:[.7,.46], soort:'loop', label:'2'},{van:[.7,.46], naar:[.75,.44], soort:'loop', label:'3'}]},
      alt:'Blauw 4 zet drie passen met de bal in de hand.'},
    {id:'drie-seconden', titel:'Drie seconden', tekst:'<p>Je mag de bal hooguit <strong>drie seconden</strong> vasthouden. Daarna moet je gooien, schieten of stuiten.</p>',
      bord:{stand:{A3:[.7,.25], bal:[.71,.28], B3:[.79,.3]}, nadruk:['A3'], labels:[{x:.7,y:.1,t:'max. 3 seconden'}]},
      alt:'Blauw 3 houdt de bal vast.'},
    {id:'niet-dubbel-dribbelen', titel:'Niet dubbel dribbelen', tekst:'<p>Heb je de bal gestuit en weer gevangen? Dan mag je <strong>niet opnieuw stuiten</strong>. Je moet gooien of schieten.</p>',
      bord:{stand:{A5:[.7,.75], bal:[.71,.72], A4:[.68,.5]}, pijlen:[{van:'A5', naar:'A4', soort:'pass', label:'gooien'}]},
      alt:'Blauw 5 heeft gestuit en gooit nu naar blauw 4.'},
    {id:'niet-voet', titel:'Niet met je voet', tekst:'<p>Je mag de bal niet met je <strong>voet of onderbeen</strong> spelen. Gooit een tegenstander de bal tegen je been, dan is het geen overtreding.</p><p>Alleen de keeper mag in zijn doelgebied ook zijn benen gebruiken.</p>',
      bord:{stand:{B4:[.6,.5], bal:[.6,.55]}, nadruk:['B4'], labels:[{x:.6,y:.7,t:'voet = fout'}]},
      alt:'De bal rolt naar de voet van oranje 4.'},
    {id:'gooien-naar-vrije', titel:'Gooien naar een vrije speler', tekst:'<p>Gooi de bal naar een medespeler zonder tegenstander in de passlijn.</p><p>Op het bord: groene ring = vrij, rode ring = een tegenstander staat in de weg.</p>',
      bord:{stand:{...aanval, ...dekking, bal:[.69,.52]}, passlijnen:'A4'},
      alt:'Blauw 4 heeft de bal. Het bord laat zien welke medespelers vrij zijn.'}
  ],
  doelgebied: [
    {id:'alleen-keeper', titel:'Alleen de keeper', tekst:'<p>In het doelgebied mag <strong>alleen de keeper</strong> staan.</p><ul><li>Stapt een <strong>aanvaller met de bal</strong> erin, of heeft hij er voordeel van? Dan krijgt de keeper de bal: uitworp. Na een sprongworp mag hij er landen als de bal los is en hij de tegenstander niet benadeelt.</li><li>Stapt een <strong>verdediger</strong> erin om te verdedigen? Dan krijgt de aanval een vrije worp. Verhindert hij zo een vrije doelkans, dan is het een <strong>7-meterworp</strong>.</li></ul>',
      bord:{stand:{A7:[.88,.5], B1:[.985,.5], B4:[.81,.45]}, nadruk:['A7'], labels:[{x:.92,y:.3,t:'alleen de keeper'}]},
      alt:'Blauw 7 staat in het doelgebied van oranje. Dat mag niet.'},
    {id:'springen-boven-doelgebied', titel:'Springen boven het doelgebied', tekst:'<p>Een aanvaller mag wel <strong>boven</strong> het doelgebied springen. Hij zet af buiten de lijn en laat de bal los voordat hij in het doelgebied landt, zonder de tegenstander te benadelen.</p><p>Zo scoren hoekspelers en cirkelspelers vaak.</p>' + sprongworpVergelijking(),
      bord:{stand:{A6:[.86,.78], bal:[.87,.75], B1:[.985,.55], B7:[.84,.9]}, pijlen:[{van:'A6', naar:[.91,.65], soort:'loop', label:'sprong'},{van:[.91,.65], naar:[1,.53], soort:'pass', label:'schot'}]},
      alt:'Blauw 6 springt van buiten het doelgebied en schiet in de lucht.'},
    {id:'keeper', titel:'De keeper', tekst:'<p>De keeper mag in zijn doelgebied de bal met zijn <strong>hele lichaam</strong> tegenhouden, ook met zijn benen.</p><p>Hij mag het doelgebied <strong>niet met de bal</strong> verlaten. Zonder bal mag hij eruit en meespelen.</p>',
      bord:{stand:{B1:[.985,.5], bal:[.97,.46]}, nadruk:['B1']},
      alt:'De keeper van oranje stopt de bal.'},
    {id:'uitworp', titel:'De uitworp', tekst:'<p>Gaat de bal over de achterlijn en raakte de aanval of de keeper hem het laatst? Dan neemt de keeper een <strong>uitworp</strong>: hij gooit de bal vanuit het doelgebied over de lijn naar een medespeler.</p><p>Er hoeft niet voor gefloten te worden.</p>',
      bord:{stand:{B1:[.95,.5], bal:[.94,.47], B3:[.7,.3]}, pijlen:[{van:'B1', naar:'B3', soort:'pass', label:'uitworp'}]},
      alt:'De keeper van oranje gooit de bal uit naar oranje 3.'},
    {id:'7-meterworp', titel:'De 7-meterworp', tekst:'<p>Een <strong>7-meterworp</strong> is een strafworp van 7 meter, alleen tegen de keeper. Je krijgt hem als een vrije doelkans onreglementair wordt verhinderd.</p><p>Na het fluitsignaal heb je 3 seconden. De keeper blijft achter zijn streep op 4 meter tot de bal is losgelaten.</p>',
      bord:{stand:{A4:[.825,.5], bal:[.82,.53], B1:[.97,.5], A3:[.7,.3], B4:[.7,.6]}},
      alt:'Blauw 4 neemt een 7-meterworp. De anderen staan achter de vrijeworplijn.'}
  ],
  overtredingen: [
    {id:'wat-mag-wel', titel:'Wat mag wel?', tekst:'<p>In de verdediging mag je een aanvaller <strong>afblokken met je romp</strong>, van voren. Je mag de bal met open hand uit zijn hand spelen.</p><p>Niet: <strong>vasthouden, duwen, slaan op de arm, van achteren aanvallen</strong> of iemand laten struikelen.</p>',
      bord:{stand:{A4:[.76,.5], B4:[.8,.5], bal:[.765,.46]}, pijlen:[{van:'B4', naar:'A4', soort:'druk', label:'afblokken'}]},
      alt:'Oranje 4 blokt blauw 4 af van voren.'},
    {id:'vrije-worp', titel:'De vrije worp', tekst:'<p>Na een overtreding krijgt het andere team een <strong>vrije worp</strong> op de plek van de overtreding. Tegenstanders blijven <strong>3 meter</strong> van de bal.</p><p>Was de overtreding <strong>binnen de 9 meter</strong>? Dan neem je de vrije worp op de stippellijn.</p>',
      bord:{stand:{A4:[.775,.5], bal:[.77,.53], B3:[.85,.4], B4:[.85,.5], B5:[.85,.6]}, cirkel:{rond:'bal', r:3}},
      alt:'Blauw 4 neemt een vrije worp op de stippellijn. Oranje staat 3 meter verderop.'},
    {id:'passief-spel', titel:'Passief spel', tekst:'<p>Een team mag niet eindeloos de bal rondspelen zonder te proberen te scoren. Ziet de scheidsrechter dat, dan steekt hij zijn arm op: <strong>passief spel</strong>.</p><p>Na die waarschuwing heb je nog hooguit <strong>4 passes</strong>. Wordt er dan niet geschoten, dan krijgt de tegenstander de bal.</p>',
      bord:{stand:{...aanval, ...dekking, bal:[.69,.52]}, labels:[{x:.55,y:.08,t:'nog 4 passes'}]},
      alt:'Blauw speelt de bal rond voor de verdediging van oranje.'},
    {id:'straffen', titel:'Straffen', tekst:'<ul><li><strong>Gele kaart</strong>: een waarschuwing.</li><li><strong>2 minuten</strong>: de speler moet 2 minuten naar de kant. Zijn team speelt met één speler minder. Bij de derde keer 2 minuten volgt rood.</li><li><strong>Rode kaart</strong>: de speler mag niet meer meedoen, bijvoorbeeld na gevaarlijk spel. Na 2 minuten mag er wel een ander voor in.</li></ul>',
      bord:{stand:{A4:[.76,.5], B4:[.74,.53], bal:[.765,.46]}, nadruk:['B4'], labels:[{x:.74,y:.35,t:'van achteren'}]},
      alt:'Oranje 4 valt blauw 4 van achteren aan.'}
  ],
  samenspelen: [
    {id:'breed-spelen', titel:'Breed spelen', tekst:'<p>Gebruik de hele breedte. Spelen de opbouwers de bal snel door naar de hoeken, dan moet de verdediging steeds opschuiven. Daar ontstaan gaten.</p>',
      bord:{stand:{...aanval, ...dekking, bal:[.69,.52]}, pijlen:[{van:'A4', naar:'A3', soort:'pass'},{van:'A3', naar:'A2', soort:'pass'}]},
      alt:'Blauw 4 speelt via blauw 3 naar de hoek, naar blauw 2.'},
    {id:'cirkelspeler', titel:'De cirkelspeler', tekst:'<p>De <strong>cirkelspeler</strong> staat tussen de verdedigers. Hij maakt ruimte door verdedigers af te blokken, en kan de bal krijgen vlak voor het doelgebied.</p>',
      bord:{stand:{...aanval, ...dekking, bal:[.69,.52]}, pijlen:[{van:'A4', naar:'A7', soort:'pass', label:'naar de cirkel'}], nadruk:['A7']},
      alt:'Blauw 4 speelt naar de cirkelspeler, blauw 7.'},
    {id:'terug-verdedigen', titel:'Terug verdedigen', tekst:'<p>Verlies je de bal? Ren dan meteen <strong>terug</strong> naar je eigen doelgebied. Daar stel je de verdediging op, rond de 6 meter.</p>',
      bord:{stand:{A3:[.55,.3], A4:[.6,.5], B4:[.55,.55], bal:[.54,.57]}, pijlen:[{van:'A3', naar:[.2,.35], soort:'loop', label:'terug'},{van:'A4', naar:[.2,.5], soort:'loop', label:'terug'}]},
      alt:'Oranje pakt de bal af. Blauw 3 en blauw 4 rennen terug naar het eigen doel.'},
    {id:'verder-tactiek', titel:'Verder met tactiek', tekst:`<p>Ken je de regels en kun je samenspelen? Dan kun je verder met <strong>tactiek</strong>: verdedigen in 6-0, 5-1 of 3-2-1 en kruisen in de aanval.</p><p><a class="btn sec" href="${TACTIEK}">Naar Tactiek bij teamsporten →</a></p>`,
      bord:{stand:{...aanval, ...dekking}},
      alt:'Blauw valt aan tegen de 6-0-verdediging van oranje.'}
  ]
};

export const vragen = {
  spel: [
    {ronde:1, type:'kies', vraag:'Hoeveel spelers heeft een handbalteam in het veld?', bord:{stand:{...aanval, A1:[.02,.5]}}, alt:'Blauw met zes veldspelers en een keeper.',
      opties:[['Zeven: zes veldspelers en een keeper'], ['Zes, met de keeper erbij','Tel de spelers van blauw.'], ['Elf','Dat is bij voetbal.']], hint:'Tel de blauwe spelers.', uitleg:'Zeven spelers: zes veldspelers en een keeper.'},
    {ronde:1, type:'plek', vraag:'Klik in het doelgebied van oranje.', bord:{stand:{}}, alt:'Leeg handbalveld.',
      goed:p => inDoelgebied(p, 'B'), mis:p => inDoelgebied(p, 'A') ? 'Dat is het doelgebied van blauw.' : 'Het doelgebied is het gebied binnen de doorgetrokken lijn op 6 meter.', hint:'Rond het doel rechts, binnen de doorgetrokken lijn.', uitleg:'Het doelgebied ligt binnen de lijn op 6 meter.'},
    {ronde:1, type:'kies', vraag:'Welke lijn is de stippellijn op 9 meter?', bord:{stand:{}, labels:[{x:.775,y:.2,t:'?'}]}, alt:'De stippellijn rond het doel rechts.',
      opties:[['De vrijeworplijn'], ['De doelgebiedlijn','Die is doorgetrokken en ligt op 6 meter.'], ['De 7-meterlijn','De 7-meterworp neem je recht voor het doel, niet vanaf een lange stippellijn.']], hint:'Hij hoort bij een bepaalde worp.', uitleg:'De stippellijn op 9 meter is de vrijeworplijn.'},
    {ronde:1, type:'kies', vraag:'Wie neemt de beginworp na een doelpunt?', bord:{stand:{A4:[.5,.5], bal:[.505,.53]}}, alt:'De bal ligt op de middenlijn.',
      opties:[['Het team dat het doelpunt kreeg'], ['Het team dat scoorde','Dan zou het scorende team meteen weer de bal hebben.'], ['De keeper van het team dat scoorde','De beginworp is in het midden.']], hint:'Wie moet nu aanvallen?', uitleg:'Het team dat het doelpunt kreeg, neemt de beginworp.'},
    {ronde:1, type:'kies', vraag:'Fluit jij? Blauw 3 gooit de bal over de zijlijn.', uit:'A', bord:{stand:{A3:[.7,.06], bal:[.71,-.03], B3:[.73,.12]}}, alt:'Blauw 3 gooit de bal over de zijlijn boven.',
      opties:[['Inworp voor oranje'], ['Inworp voor blauw','Blauw raakte de bal het laatst.'], ['Uitworp','Dat is bij de achterlijn.']], hint:'Wie raakte de bal het laatst? Over welke lijn?', uitleg:'Over de zijlijn: inworp voor het andere team.'},
    {ronde:1, type:'kies', vraag:'Hoe lang duurt een wedstrijd bij de senioren?', bord:{stand:{}}, alt:'Leeg handbalveld.',
      opties:[['2 × 30 minuten'], ['2 × 45 minuten','Dat is voetbal.'], ['4 × 10 minuten','Dat is basketbal.']], hint:'Twee helften.', uitleg:'Twee helften van 30 minuten.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Blauw 4 schiet naast het doel van oranje.', uit:'A', bord:{stand:{A4:[.78,.4], bal:[1.02,.3], B1:[.985,.5]}, pijlen:[{van:'A4', naar:[1.02,.3], soort:'pass'}]}, alt:'Het schot van blauw 4 gaat naast het doel over de achterlijn.',
      opties:[['Uitworp voor oranje'], ['Inworp in de hoek voor blauw','De aanval raakte de bal het laatst.'], ['Inworp voor oranje','Over de achterlijn is het een uitworp.']], hint:'Wie raakte de bal het laatst?', uitleg:'De aanval schoot naast: uitworp door de keeper van oranje.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Oranje 2 (veldspeler) tikt de bal over zijn eigen achterlijn.', uit:'B', bord:{stand:{A2:[.93,.12], B2:[.96,.15], bal:[1.02,.15], B1:[.985,.5]}}, alt:'Oranje 2 tikt de bal naast het doel over de achterlijn.',
      opties:[['Inworp in de hoek voor blauw'], ['Uitworp voor oranje','Een veldspeler van de verdediging raakte hem het laatst.'], ['Inworp voor blauw vanaf de zijlijn','Het is een inworp vanuit de hoek.']], hint:'Een veldspeler van de verdediging raakte hem.', uitleg:'Over de eigen achterlijn door een verdediger (geen keeper): inworp in de hoek.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? De keeper van oranje tikt een schot over de achterlijn.', uit:'Bk', bord:{stand:{A4:[.78,.4], B1:[.985,.42], bal:[1.02,.35]}, pijlen:[{van:'A4', naar:'B1', soort:'pass'}]}, alt:'De keeper van oranje tikt het schot van blauw 4 over de achterlijn.',
      opties:[['Uitworp voor oranje'], ['Inworp in de hoek voor blauw','Bij de keeper is het anders dan bij een veldspeler.'], ['Strafworp voor blauw','Er was geen overtreding.']], hint:'Bij de keeper geldt een uitzondering.', uitleg:'Raakt de keeper de bal het laatst, dan is het een uitworp.'},
    {ronde:2, type:'plek', vraag:'Klik waar blauw een 7-meterworp neemt.', bord:{stand:{}}, alt:'Leeg handbalveld.',
      goed:p => afstand(p, {x:33, y:10}) <= 1.5, mis:() => 'De 7-meterstreep ligt recht voor het doel, tussen de 6 en de 9 meter.', hint:'Recht voor het doel van oranje, 7 meter.', uitleg:'De 7-meterworp neem je vanaf de streep op 7 meter recht voor het doel.'},
    {ronde:2, type:'kies', vraag:'Hoeveel afstand houden tegenstanders bij een inworp?', bord:{stand:{A3:[.7,0], bal:[.71,-.02], B3:[.71,.1]}}, alt:'Blauw 3 neemt een inworp. Oranje 3 staat dichtbij.',
      opties:[['3 meter'], ['9 meter','Dat is de vrijeworplijn.'], ['Geen afstand','Ze moeten wel afstand houden.']], hint:'Het is evenveel als bij een vrije worp.', uitleg:'Bij inworp en vrije worp blijven tegenstanders 3 meter weg.'}
  ],
  bal: [
    {ronde:1, type:'kies', vraag:'Hoeveel passen mag je zetten met de bal in je hand?', bord:{stand:{A4:[.6,.5], bal:[.61,.53]}}, alt:'Blauw 4 heeft de bal.',
      opties:[['Hooguit drie'], ['Hooguit twee','Dat is bij basketbal.'], ['Zo veel als je wilt','Er is een grens.']], hint:'Het is meer dan bij basketbal.', uitleg:'Hooguit drie passen.'},
    {ronde:1, type:'kies', vraag:'Hoe lang mag je de bal vasthouden?', bord:{stand:{A3:[.7,.25], bal:[.71,.28]}}, alt:'Blauw 3 houdt de bal vast.',
      opties:[['Hooguit 3 seconden'], ['Hooguit 5 seconden','Het is korter.'], ['Zo lang als je wilt','Er is een grens.']], hint:'Hetzelfde getal als bij de passen.', uitleg:'Hooguit 3 seconden.'},
    {ronde:1, type:'kies', vraag:'Fluit jij? Blauw 4 zet vier passen met de bal in zijn hand.', bord:{stand:{A4:[.6,.5], bal:[.61,.53]}, pijlen:[{van:'A4', naar:[.78,.44], soort:'loop'}]}, alt:'Blauw 4 loopt met de bal in zijn hand naar het doel.',
      opties:[['Overtreding: vrije worp voor oranje'], ['Doorspelen','Vier passen is te veel.'], ['7-meterworp voor oranje','Een 7-meterworp krijg je bij een verhinderde doelkans.']], hint:'Hoeveel passen mag het?', uitleg:'Meer dan drie passen is een overtreding. Oranje krijgt een vrije worp.'},
    {ronde:1, type:'kies', vraag:'Blauw 4 heeft drie passen gezet en wil verder. Wat mag hij doen?', bord:{stand:{A4:[.7,.46], bal:[.71,.49]}}, alt:'Blauw 4 heeft de bal na drie passen.',
      opties:[['De bal laten stuiten'], ['Nog één pas zetten','Dan zet hij er vier.'], ['De bal even op de grond leggen','Dat helpt niet.']], hint:'Hoe ga je verder met de bal?', uitleg:'Hij mag stuiten. Pakt hij de bal weer vast, dan mag hij opnieuw drie passen zetten.'},
    {ronde:1, type:'kies', vraag:'Fluit jij? Oranje 4 schopt de bal weg.', bord:{stand:{B4:[.6,.5], bal:[.6,.55]}, nadruk:['B4']}, alt:'Oranje 4 schopt de bal.',
      opties:[['Overtreding: vrije worp voor blauw'], ['Doorspelen','Met je voet spelen mag niet.'], ['Doorspelen, als hij de bal raakt','Met je voet spelen mag nooit, behalve de keeper in zijn doelgebied.']], hint:'Mag je de bal met je voet spelen?', uitleg:'Bewust met de voet spelen is een overtreding.'},
    {ronde:1, type:'speler', vraag:'Blauw 4 heeft de bal. Klik op een medespeler die vrij aanspeelbaar is.', bord:{stand:{A4:[.66,.5], bal:[.67,.53], A3:[.72,.22], B3:[.7,.35], A5:[.72,.78], A7:[.84,.5], B4:[.76,.5]}},
      alt:'Blauw 4 heeft de bal. Oranje 3 staat tussen blauw 4 en blauw 3, oranje 4 voor blauw 7. Blauw 5 staat onderaan.',
      goed:vrijVoor('A4'), hint:'Staat er een tegenstander op de lijn?', uitleg:'Vrij = geen tegenstander in de passlijn.', toonLijnen:'A4'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Blauw 5 stuit, vangt de bal en stuit opnieuw.', bord:{stand:{A5:[.7,.75], bal:[.71,.72], B5:[.78,.7]}}, alt:'Blauw 5 stuit de bal.',
      opties:[['Dubbel dribbelen: vrije worp voor oranje'], ['Doorspelen','Na het vangen mag je niet opnieuw stuiten.'], ['Doorspelen, als hij binnen 3 seconden blijft','De tijd maakt niet uit.']], hint:'Mag je na het vangen opnieuw stuiten?', uitleg:'Opnieuw stuiten na het vangen is dubbel dribbelen.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Blauw 3 gooit de bal hard tegen het been van oranje 3.', bord:{stand:{A3:[.7,.25], B3:[.74,.28], bal:[.735,.32]}}, alt:'De bal van blauw 3 raakt het been van oranje 3.',
      opties:[['Doorspelen: oranje 3 speelde de bal niet bewust met zijn been'], ['Vrije worp voor blauw','Hij speelde de bal niet bewust.'], ['Vrije worp voor oranje','Blauw maakte geen fout.']], hint:'Speelde oranje 3 de bal bewust?', uitleg:'Gooit een tegenstander de bal tegen je been, dan is het geen overtreding.'},
    {ronde:2, type:'kies', vraag:'Blauw 4 zet drie passen, stuit, vangt en zet weer drie passen. Mag dat?', bord:{stand:{A4:[.55,.5], bal:[.56,.53]}, pijlen:[{van:'A4', naar:[.7,.48], soort:'loop', label:'3 + stuit + 3'}]}, alt:'Blauw 4 loopt met de bal naar het doel.',
      opties:[['Ja'], ['Nee, hooguit drie passen in totaal','Na het stuiten mag je opnieuw drie passen.'], ['Nee, na stuiten mag je niet meer lopen','Je mag opnieuw drie passen zetten.']], hint:'Wat mag na het stuiten?', uitleg:'Ja: drie passen, stuiten, vangen en weer drie passen. Daarna moet hij gooien.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Blauw 3 staat stil en houdt de bal 5 seconden vast.', bord:{stand:{A3:[.7,.25], bal:[.71,.28], B3:[.76,.3]}, nadruk:['A3']}, alt:'Blauw 3 staat stil met de bal in zijn hand.',
      opties:[['Vrije worp voor oranje'], ['Doorspelen, hij loopt niet','Ook stilstaand mag je de bal hooguit 3 seconden vasthouden.'], ['Passief spel','Dat gaat over het hele team. Hier houdt één speler de bal te lang vast.']], hint:'Hoe lang mag je de bal vasthouden?', uitleg:'Langer dan 3 seconden vasthouden is een overtreding: vrije worp voor oranje.'},
    {ronde:2, type:'sleep', speler:'A3', vraag:'Blauw 3 staat achter oranje 3. Sleep hem naar een plek waar blauw 4 hem vrij kan aanspelen.', bord:{stand:{A4:[.66,.5], bal:[.67,.53], A3:[.78,.3], B3:[.73,.4], B4:[.76,.52]}, toonLijnen:'A4'},
      alt:'Oranje 3 staat tussen blauw 4 en blauw 3.',
      goed:actors => vrijeLijnen(actors, 'A4', 1.5).find(r => r.id === 'A3').vrij, mis:() => 'Er staat nog een tegenstander in de passlijn.', hint:'Stap opzij, weg van oranje 3.', uitleg:'Een paar meter opzij en de passlijn is vrij.'}
  ],
  doelgebied: [
    {ronde:1, type:'kies', vraag:'Wie mag in het doelgebied staan?', bord:{stand:{B1:[.985,.5]}}, alt:'De keeper van oranje in zijn doelgebied.',
      opties:[['Alleen de keeper'], ['Alle verdedigers','Ook verdedigers mogen er niet in.'], ['Iedereen, als hij de bal niet heeft','Alleen de keeper mag erin.']], hint:'Kijk naar het bord.', uitleg:'Alleen de keeper mag in het doelgebied staan.'},
    {ronde:1, type:'kies', vraag:'Fluit jij? Blauw 7 stapt met de bal in het doelgebied van oranje.', bord:{stand:{A7:[.88,.5], bal:[.89,.47], B1:[.985,.5]}, nadruk:['A7']}, alt:'Blauw 7 staat met de bal in het doelgebied van oranje.',
      opties:[['Uitworp voor oranje'], ['Doorspelen','Een aanvaller mag niet in het doelgebied.'], ['7-meterworp voor blauw','Blauw maakt zelf de fout.']], hint:'Wie maakt hier de fout?', uitleg:'Een aanvaller in het doelgebied: uitworp voor de keeper.'},
    {ronde:1, type:'kies', vraag:'Blauw 6 zet af buiten het doelgebied, springt erboven en laat de bal los voordat hij landt. Telt het doelpunt?', bord:{stand:{A6:[.9,.75], B1:[.985,.55], bal:[1.01,.52]}, pijlen:[{van:'A6', naar:[1.01,.52], soort:'pass'}]}, alt:'Blauw 6 schiet in de sprong boven het doelgebied.',
      opties:[['Ja'], ['Nee, hij was boven het doelgebied','Boven het doelgebied springen mag.'], ['Nee, hij landde in het doelgebied','Landen mag, als de bal al weg is.']], hint:'Waar zette hij af, en wanneer liet hij de bal los?', uitleg:'Afzetten buiten de lijn en de bal loslaten vóór de landing mag. Het doelpunt telt.'},
    {ronde:1, type:'plek', vraag:'Waar mag een aanvaller van blauw staan? Klik op een plek vlak voor het doel van oranje, waar het mag.', bord:{stand:{B1:[.985,.5]}}, alt:'Het doel van oranje met de keeper.',
      goed:p => !inDoelgebied(p, 'B') && p.x > 30, mis:p => inDoelgebied(p, 'B') ? 'Dat is in het doelgebied. Daar mag alleen de keeper staan.' : 'Dat is niet vlak voor het doel van oranje.', hint:'Net buiten de doorgetrokken lijn op 6 meter.', uitleg:'Net buiten de 6-meterlijn mag een aanvaller staan.'},
    {ronde:1, type:'kies', vraag:'Mag de keeper de bal in zijn doelgebied met zijn voet tegenhouden?', bord:{stand:{B1:[.985,.5], bal:[.97,.6]}}, alt:'Een schot op de keeper van oranje, laag bij zijn voet.',
      opties:[['Ja'], ['Nee, nooit met de voet','De keeper mag dat in zijn doelgebied wel.'], ['Alleen als hij de bal daarna pakt','Hij mag het gewoon.']], hint:'Voor de keeper geldt een uitzondering.', uitleg:'In zijn doelgebied mag de keeper zijn hele lichaam gebruiken.'},
    {ronde:1, type:'sleep', speler:'A7', vraag:'Blauw 7 staat in het doelgebied. Sleep hem naar een plek waar hij mag staan, vlak bij de verdedigers.', bord:{stand:{A7:[.88,.5], B1:[.985,.5], B4:[.8,.45], B5:[.8,.58]}},
      alt:'Blauw 7 staat in het doelgebied van oranje, achter oranje 4 en oranje 5.',
      goed:actors => !inDoelgebied(actors.A7, 'B') && actors.A7.x > 29, mis:actors => inDoelgebied(actors.A7, 'B') ? 'Blauw 7 staat nog in het doelgebied.' : 'Blijf dicht bij de verdedigers, voor het doel.', hint:'Net buiten de 6-meterlijn.', uitleg:'De cirkelspeler staat net buiten het doelgebied, tussen de verdedigers.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Oranje 4 stapt in zijn doelgebied om een schot te blokken. Daardoor verhindert hij een vrije doelkans.', bord:{stand:{B4:[.87,.5], A4:[.78,.48], bal:[.79,.45], B1:[.985,.55]}, nadruk:['B4']}, alt:'Oranje 4 staat in zijn eigen doelgebied tegenover blauw 4.',
      opties:[['7-meterworp voor blauw'], ['Vrije worp voor blauw','Er was een vrije doelkans.'], ['Uitworp voor oranje','Oranje maakt de fout.']], hint:'Wat werd er verhinderd?', uitleg:'Een verdediger in het doelgebied die een vrije doelkans verhindert: 7-meterworp.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? De keeper van oranje loopt met de bal in zijn hand het doelgebied uit.', bord:{stand:{B1:[.83,.5], bal:[.825,.47]}, nadruk:['B1']}, alt:'De keeper van oranje staat met de bal buiten zijn doelgebied.',
      opties:[['Vrije worp voor blauw'], ['Doorspelen','Met de bal het doelgebied uit lopen mag niet.'], ['7-meterworp voor blauw','Er was geen doelkans.']], hint:'Mag de keeper met de bal naar buiten?', uitleg:'De keeper mag het doelgebied niet met de bal in handen verlaten.'},
    {ronde:2, type:'kies', vraag:'Wanneer moet de keeper bij een 7-meterworp op zijn plek blijven?', bord:{stand:{A4:[.825,.5], bal:[.82,.53], B1:[.97,.5]}}, alt:'Blauw 4 neemt een 7-meterworp.',
      opties:[['Tot de bal is losgelaten'], ['Tot de bal over de doellijn is','Hij mag al eerder bewegen.'], ['Hij mag altijd bewegen','Hij moet achter zijn 4-meterstreep blijven.']], hint:'Het moment dat de bal weg is.', uitleg:'De keeper blijft achter de 4-meterstreep tot de bal is losgelaten.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Blauw 7 staat in het doelgebied, maar heeft de bal niet en doet niet mee aan de aanval.', bord:{stand:{A7:[.88,.6], B1:[.985,.5], A4:[.7,.5], bal:[.71,.53]}}, alt:'Blauw 7 staat in het doelgebied, de bal is ver weg bij blauw 4.',
      opties:[['Doorspelen: hij heeft er geen voordeel van'], ['Uitworp voor oranje','Alleen bestraft als hij de bal heeft of er voordeel van heeft.'], ['7-meterworp voor oranje','Die bestaat niet voor de verdediging.']], hint:'Heeft blauw er voordeel van?', uitleg:'Zonder bal en zonder voordeel wordt het betreden van het doelgebied niet bestraft.'},
    {ronde:2, type:'kies', vraag:'De keeper van oranje stopt een schot en de bal blijft in het doelgebied liggen. Wie mag hem pakken?', bord:{stand:{B1:[.97,.5], bal:[.92,.45], A7:[.84,.5]}}, alt:'De bal ligt in het doelgebied van oranje. Blauw 7 staat erbuiten.',
      opties:[['Alleen de keeper'], ['Iedereen die er het eerst bij is','Alleen de keeper mag in het doelgebied.'], ['Blauw 7 als hij snel is','Hij mag het doelgebied niet in.']], hint:'Wie mag in het doelgebied?', uitleg:'Een bal die in het doelgebied ligt, is voor de keeper.'}
  ],
  overtredingen: [
    {ronde:1, type:'kies', vraag:'Fluit jij? Oranje 4 houdt blauw 4 vast op 12 meter van het doel.', vw:{plek:[.7,.5], door:'B'}, bord:{stand:{A4:[.7,.5], B4:[.72,.53], bal:[.705,.46]}, nadruk:['B4']}, alt:'Oranje 4 houdt blauw 4 vast, ver voor het doel.',
      opties:[['Vrije worp voor blauw'], ['7-meterworp voor blauw','Er was geen vrije doelkans.'], ['Doorspelen','Vasthouden is een overtreding.']], hint:'Is er een vrije doelkans?', uitleg:'Vasthouden: vrije worp op de plek van de overtreding.'},
    {ronde:1, type:'kies', vraag:'Wat mag een verdediger wel?', bord:{stand:{A4:[.76,.5], B4:[.8,.5], bal:[.765,.46]}}, alt:'Oranje 4 staat voor blauw 4.',
      opties:[['De aanvaller van voren afblokken met zijn romp'], ['De aanvaller vasthouden aan zijn shirt','Vasthouden mag nooit.'], ['De aanvaller van achteren duwen','Van achteren aanvallen mag niet.']], hint:'Het mag van voren.', uitleg:'Je mag van voren afblokken met je romp.'},
    {ronde:1, type:'kies', vraag:'Hoeveel afstand houden tegenstanders bij een vrije worp?', bord:{stand:{A4:[.7,.5], bal:[.705,.53], B4:[.78,.5]}, cirkel:{rond:'bal', r:3}}, alt:'Blauw neemt een vrije worp. De cirkel is 3 meter.',
      opties:[['3 meter'], ['9 meter','Dat is de vrijeworplijn.'], ['1 meter','Het is meer.']], hint:'Kijk naar de cirkel.', uitleg:'Tegenstanders blijven 3 meter van de bal.'},
    {ronde:1, type:'kies', vraag:'Wat betekent "2 minuten"?', bord:{stand:{B4:[.6,1.0]}}, alt:'Oranje 4 staat langs de zijlijn.',
      opties:[['De speler moet 2 minuten naar de kant en zijn team speelt met één minder'], ['De wedstrijd ligt 2 minuten stil','Het spel gaat door.'], ['Het team krijgt 2 minuten extra','Het is een straf.']], hint:'Het is een straf voor een speler.', uitleg:'De speler moet 2 minuten naar de kant. Zijn team speelt zo lang met één speler minder.'},
    {ronde:1, type:'plek', vraag:'Oranje maakt een overtreding op 7 meter van het eigen doel. Waar neemt blauw de vrije worp? Klik op die plek.', bord:{stand:{A4:[.825,.45], B4:[.84,.48]}}, alt:'De overtreding is op 7 meter van het doel van oranje.',
      goed:p => Math.abs(Math.hypot(p.x - 40, p.y - Math.min(11.5, Math.max(8.5, p.y))) - 9) < 1.2 && p.x > 29, mis:() => 'Een overtreding binnen de 9 meter neem je op de stippellijn.', hint:'Op de stippellijn.', uitleg:'Binnen de 9 meter gaat de vrije worp naar de stippellijn op 9 meter.'},
    {ronde:1, type:'kies', vraag:'Wat gebeurt er bij een derde keer 2 minuten voor dezelfde speler?', bord:{stand:{B4:[.6,1.0]}}, alt:'Oranje 4 aan de zijlijn.',
      opties:[['Rode kaart: hij mag niet meer meedoen'], ['Nog eens 2 minuten','Bij de derde keer is het rood.'], ['Een gele kaart','Geel komt eerder.']], hint:'Drie keer...', uitleg:'De derde keer 2 minuten betekent rood.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Blauw 4 gaat alleen op de keeper af. Oranje 3 trekt hem van achteren aan zijn arm.', vw:{plek:[.82,.5], door:'B', kans:true}, bord:{stand:{A4:[.82,.5], B3:[.79,.52], B1:[.985,.5], bal:[.83,.47]}, nadruk:['B3']}, alt:'Blauw 4 gaat alleen op het doel af. Oranje 3 trekt hem van achteren terug.',
      opties:[['7-meterworp voor blauw'], ['Vrije worp voor blauw','Er was een vrije doelkans.'], ['Doorspelen','Het is een duidelijke overtreding.']], hint:'Wat werd er verhinderd?', uitleg:'Een vrije doelkans onreglementair verhinderen: 7-meterworp. Van achteren trekken levert ook een persoonlijke straf op.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? De scheidsrechter heeft zijn arm opgestoken voor passief spel. Blauw speelt nog 5 passes en schiet niet.', bord:{stand:{...aanval, ...dekking, bal:[.69,.52]}}, alt:'Blauw speelt de bal rond voor de verdediging.',
      opties:[['Vrije worp voor oranje'], ['Doorspelen','Na de waarschuwing heb je nog hooguit 4 passes.'], ['7-meterworp voor oranje','Die bestaat alleen bij een verhinderde doelkans.']], hint:'Hoeveel passes heb je nog na de waarschuwing?', uitleg:'Na de waarschuwing heb je nog 4 passes. De 5e pass is een overtreding.'},
    {ronde:2, type:'kies', vraag:'Fluit jij? Oranje 5 slaat blauw 5 hard op de arm terwijl hij schiet.', bord:{stand:{A5:[.75,.7], B5:[.78,.68], bal:[.76,.66]}, nadruk:['B5']}, alt:'Oranje 5 slaat op de werparm van blauw 5.',
      opties:[['Vrije worp voor blauw en een straf voor oranje 5'], ['Doorspelen','Slaan op de arm mag niet.'], ['Uitworp voor oranje','De fout is van oranje.']], hint:'Mag je op de arm slaan?', uitleg:'Slaan op de arm is een overtreding. Blauw krijgt een vrije worp, en oranje 5 kan een straf krijgen.'},
    {ronde:2, type:'sleep', speler:'B4', team:'B', vraag:'Blauw neemt een vrije worp. Oranje 4 staat te dicht bij de bal. Sleep hem naar een goede plek.', bord:{stand:{A4:[.7,.5], bal:[.705,.53], B4:[.73,.5], B3:[.8,.35]}, cirkel:{rond:'bal', r:3}},
      alt:'Oranje 4 staat binnen 3 meter van de bal.',
      goed:actors => afstand(actors.B4, actors.bal) >= 3, mis:() => 'Oranje 4 staat nog binnen 3 meter van de bal.', hint:'Buiten de cirkel.', uitleg:'Tegenstanders staan minstens 3 meter van de bal.'},
    {ronde:2, type:'kies', vraag:'Wat is een gele kaart bij handbal?', bord:{stand:{B4:[.6,.5]}}, alt:'Oranje 4 in het veld.',
      opties:[['Een waarschuwing'], ['2 minuten eruit','Dat is een zwaardere straf.'], ['Een rode kaart','Rood is het zwaarst.']], hint:'Het is de lichtste straf.', uitleg:'Geel is een waarschuwing.'}
  ],
  samenspelen: [
    {ronde:1, type:'kies', vraag:'Waarom speel je de bal snel naar de hoeken?', bord:{stand:{...aanval, ...dekking, bal:[.69,.52]}, pijlen:[{van:'A4', naar:'A3', soort:'pass'},{van:'A3', naar:'A2', soort:'pass'}]}, alt:'Blauw speelt naar de hoek.',
      opties:[['Dan moet de verdediging opschuiven en ontstaan er gaten'], ['Omdat je vanuit de hoek altijd scoort','Ook vanuit de hoek is scoren lastig.'], ['Om tijd te rekken','Dan krijg je passief spel.']], hint:'Wat moet de verdediging doen?', uitleg:'Snel breed spelen laat de verdediging schuiven. Daar ontstaan gaten.'},
    {ronde:1, type:'speler', vraag:'Klik op de cirkelspeler van blauw.', bord:{stand:{...aanval, ...dekking}}, alt:'Blauw valt aan met zes spelers.',
      goed:['A7'], hint:'Hij staat tussen de verdedigers bij het doelgebied.', uitleg:'Blauw 7 staat tussen de verdedigers: de cirkelspeler.'},
    {ronde:1, type:'kies', vraag:'Blauw verliest de bal. Wat doe je?', bord:{stand:{A3:[.55,.3], A4:[.6,.5], B4:[.55,.55], bal:[.54,.57]}}, alt:'Oranje pakt de bal af.',
      opties:[['Meteen terugrennen naar je eigen doelgebied'], ['Blijven staan voor het doel van oranje','Dan staat je eigen doel open.'], ['Scheidsrechter roepen','Je moet zelf verdedigen.']], hint:'Wie verdedigt nu?', uitleg:'Bij balverlies ren je meteen terug.'},
    {ronde:1, type:'speler', team:'B', vraag:'Oranje verdedigt. Klik op een oranje speler die te ver van het doelgebied staat.', bord:{stand:{B1:[.985,.5], B2:[.83,.12], B3:[.81,.32], B4:[.6,.45], B5:[.81,.58], B6:[.81,.72], B7:[.83,.9]}}, alt:'Oranje verdedigt rond de 6 meter. Oranje 4 staat ver naar voren.',
      goed:['B4'], hint:'Wie staat niet bij de anderen?', uitleg:'Oranje 4 staat ver weg. Daardoor ontstaat er een gat in het midden.'},
    {ronde:1, type:'kies', vraag:'Wat doet een cirkelspeler vaak?', bord:{stand:{...aanval, ...dekking}, nadruk:['A7']}, alt:'Blauw 7 staat tussen de verdedigers.',
      opties:[['Verdedigers afblokken en ruimte maken'], ['Ballen uit de hoek gooien','Dat doen hoekspelers.'], ['Het doel verdedigen','Dat doet de keeper.']], hint:'Hij staat tussen de verdedigers.', uitleg:'De cirkelspeler blokt af en maakt ruimte.'},
    {ronde:2, type:'sleep', speler:'A6', vraag:'Blauw 6 staat dicht bij blauw 5. Sleep hem naar zijn plek in de hoek, minstens 6 meter van iedere medespeler.', bord:{stand:{...aanval, A6:[.74,.82]}},
      alt:'Blauw 6 staat vlak bij blauw 5 in plaats van in de hoek.',
      goed:actors => Object.keys(actors).filter(id => id[0] === 'A' && id !== 'A6').every(id => afstand(actors[id], actors.A6) >= 6) && actors.A6.x > 30 && actors.A6.y > 15,
      mis:() => 'Blauw 6 hoort in de hoek, onder in beeld, ver van de anderen.', hint:'Onder in beeld, bij het doel van oranje.', uitleg:'De hoekspeler staat breed in de hoek en maakt het veld groot.'},
    {ronde:2, type:'speler', vraag:'Blauw 4 heeft de bal. Klik op een medespeler die vrij aanspeelbaar is.', bord:{stand:{...aanval, ...dekking, B3:[.76,.2], bal:[.69,.52]}},
      alt:'Blauw 4 heeft de bal. Oranje 3 is naar voren gestapt.', goed:vrijVoor('A4'), hint:'Staat er een tegenstander op de lijn?', uitleg:'Vrij = geen tegenstander in de passlijn.', toonLijnen:'A4'},
    {ronde:2, type:'kies', vraag:'Blauw 4 krijgt de bal op 9 meter en er staat geen verdediger voor hem. Wat doet hij?', bord:{stand:{...aanval, ...dekking, B4:[.86,.4], B5:[.86,.62], A4:[.76,.5], bal:[.77,.53]}}, alt:'Blauw 4 staat vrij op 9 meter voor het doel.',
      opties:[['Meteen schieten of doorbreken'], ['Terugspelen naar de middenlijn','Dan laat je een kans liggen.'], ['Wachten op de cirkelspeler','Dan sluit de verdediging het gat weer.']], hint:'Wat doe je met een vrije kans?', uitleg:'Een vrije kans gebruik je meteen: schieten of doorbreken.'},
    {ronde:2, type:'kies', vraag:'Waar stelt de verdediging zich meestal op?', bord:{stand:{...dekking}}, alt:'Oranje verdedigt rond het doelgebied.',
      opties:[['Rond de 6 meter, voor het doelgebied'], ['Op de middenlijn','Dan staat het doel open.'], ['In het doelgebied','Daar mag alleen de keeper.']], hint:'Kijk naar het bord.', uitleg:'De verdediging staat rond de 6 meter.'},
    {ronde:2, type:'kies', vraag:'Een verdediger stapt uit naar de opbouwer met de bal. Wat kan de aanval doen?', bord:{stand:{...aanval, ...dekking, B4:[.74,.48], bal:[.69,.52]}, pijlen:[{van:'B4', naar:'A4', soort:'druk'}]}, alt:'Oranje 4 stapt uit naar blauw 4.',
      opties:[['Snel de bal naar de cirkelspeler achter hem spelen'], ['De bal vasthouden tot hij terug is','Dan is de ruimte weg.'], ['Terug naar de middenlijn','Dan laat je de kans liggen.']], hint:'Waar is nu ruimte?', uitleg:'Achter een verdediger die uitstapt, ontstaat ruimte voor de cirkelspeler.'}
  ]
};

export const bronnen = [
  ['NHV · Spelregels zaal (uitgave 1 juli 2025, afgeleid van de IHF-regels)', 'https://handbal.nl/app/uploads/2025/08/Spelregels-zaal-2025-1.pdf'],
  ['IHF · Rules of the Game', 'https://www.ihf.info/regulations-documents/361']
];
