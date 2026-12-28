// Leerstof en oefenvragen voor Handelsroutes. Alleen gegevens: geen pagina-code.
// Reistijden in de vragen komen uit hetzelfde rekenmodel als Vrij proberen (estimate in routes.js).
import {routes,means,estimate} from './routes.js';

export const at = (route,leg=0,layer='all',perspective=0,delay=0,mode=routes[route].mode) => ({route,leg,layer,perspective,delay,mode});
const R = id => routes.findIndex(route => route.id === id);
const L = (id,label) => routes[R(id)].legs.findIndex(leg => leg.label === label);
const days = (id,label,mode,delay=0) => estimate(routes[R(id)].legs[L(id,label)],mode ?? routes[R(id)].mode,delay).days;
const opt = (text,mis) => [text,mis];
const fmtNl = n => new Intl.NumberFormat('nl-NL',{maximumFractionDigits:1}).format(n);

const place = {
  kampen:[5.9,52.56], lubeck:[10.69,53.87], gdansk:[18.65,54.35],
  middelburg:[3.61,51.5], elmina:[-1.35,5.08], paramaribo:[-55.2,5.83],
  banda:[129.9,-4.5], batavia:[106.85,-6.18], kaap:[18.4,-34]
};

const suezStoom = days('suez','Londen → Bombay via Suez','stoomschip');
const kaapStoom = days('suez','Londen → Bombay rond de Kaap','stoomschip');
const vocUit = days('voc','Amsterdam → Kaap de Goede Hoop');
const vocDoor = days('voc','Kaap de Goede Hoop → Batavia');
const kampen0 = days('hanze','Kampen → Lübeck');
const kampen20 = days('hanze','Kampen → Lübeck',undefined,20);
const vocUit10 = days('voc','Amsterdam → Kaap de Goede Hoop',undefined,10);
const suezZeil = days('suez','Londen → Bombay via Suez','zeilschip');
const koggesNodig = Math.ceil(means.zeilschip.capacity/means.kogge.capacity);
const order = (id) => routes[R(id)].legs.filter(leg => leg.flow === 'goederen')
  .map(leg => [leg.label,estimate(leg,routes[R(id)].mode,0).days]).sort((a,b) => a[1]-b[1]);

const kaartLezen = [
  {title:'Een knooppunt in de Hanze',setup:'Je ziet twee trajecten van de Hanze. Er staan drie letters bij havens.',state:at(R('hanze'),0),
    steps:[{kind:'klik',prompt:'Klik de haven waar de twee trajecten samenkomen.',
      targets:[{id:'lubeck',name:'Lübeck',at:place.lubeck},{id:'kampen',name:'Kampen',at:place.kampen},{id:'gdansk',name:'Gdańsk',at:place.gdansk}],
      correct:'lubeck',mis:{kampen:'Bij Kampen begint maar één traject. Zoek de haven waar een lijn stopt en een nieuwe begint.',
        gdansk:'Bij Gdańsk eindigt maar één traject. Zoek de haven in het midden.'},
      hint:'Volg beide lijnen. Waar raken ze elkaar?',
      why:'In Lübeck kwamen de routes uit de Noordzee en de Oostzee samen. Zo’n plek heet een knooppunt.'}]},
  {title:'Waar begon de gedwongen overtocht?',setup:'Je ziet de Atlantische routes. De streeplijn is de gedwongen overtocht.',state:at(R('atlantic'),1,'all'),
    steps:[{kind:'klik',prompt:'Klik de haven waar de gedwongen overtocht begon.',
      targets:[{id:'elmina',name:'Elmina',at:place.elmina},{id:'paramaribo',name:'Paramaribo',at:place.paramaribo},{id:'middelburg',name:'Middelburg',at:place.middelburg}],
      correct:'elmina',mis:{paramaribo:'In Paramaribo eindigde de overtocht. Daar werden de mensen verkocht aan plantage-eigenaren.',
        middelburg:'Vanuit Middelburg vertrokken de schepen met goederen. De gedwongen overtocht begon in Afrika.'},
      hint:'Zoek het begin van de streeplijn, aan de kust van Afrika.',
      why:'Elmina was een fort van de WIC aan de Goudkust (nu Ghana). Van daaruit werden gevangengenomen Afrikanen naar Amerika gebracht.'}]},
  {title:'Waar groeide de nootmuskaat?',setup:'Je ziet het VOC-netwerk in Azië. Lees ook het bijschrift.',state:at(R('voc'),2),
    steps:[{kind:'klik',prompt:'Klik de plek waar de nootmuskaat vandaan kwam.',
      targets:[{id:'banda',name:'Banda-eilanden',at:place.banda},{id:'batavia',name:'Batavia',at:place.batavia},{id:'kaap',name:'Kaap de Goede Hoop',at:place.kaap}],
      correct:'banda',mis:{batavia:'Batavia was het bestuurscentrum en de grote haven van de VOC. De nootmuskaat werd daar alleen verzameld.',
        kaap:'De Kaap was een verversingsstation onderweg. Daar groeide geen nootmuskaat.'},
      hint:'Het traject heet Banda → Batavia. Waar begint het?',
      why:'Nootmuskaat en foelie groeiden alleen op de Banda-eilanden. Daarom wilde de VOC die eilanden in handen hebben.'}]},
  {title:'Over land door Azië',setup:'Bekijk de schakel bij Samarkand en lees de informatie over de Zijderoutes.',state:at(R('zijde'),1),
    steps:[{kind:'keuze',prompt:'Hoe bereikten goederen verre markten?',
      answers:[opt('Goederen gingen via meerdere plaatsen en handelaren verder.'),
        opt('Eén karavaan reisde van China helemaal naar Europa.','De kaart toont losse schakels. Goederen wisselden onderweg vaak van eigenaar.'),
        opt('Alle goederen kwamen uit Samarkand.','Samarkand was een tussenstation. Zijde kwam bijvoorbeeld uit China.')],correct:0,
      hint:'De kaart toont meerdere schakels. Wat gebeurt er bij elke stad?',
      why:'Goederen konden onderweg wisselen van vervoerder en eigenaar. Daarom heet het een netwerk.'}]},
  {title:'Gedwongen vervoer herkennen',setup:'Bekijk de streeplijn van Elmina naar Paramaribo en lees het bijschrift.',state:at(R('atlantic'),1,'power'),
    alternate:{label:'Bekijk de goederenstromen',state:at(R('atlantic'),2,'goods',2)},
    steps:[{kind:'keuze',prompt:'Waarom staat hier een aparte lijn op de kaart?',
      answers:[opt('De lijn staat voor gevangengenomen mensen die onder dwang zijn vervoerd.'),
        opt('De lijn staat voor suiker en koffie.','Suiker en koffie gingen van Paramaribo naar Europa. Die lijn is doorgetrokken.'),
        opt('De lijn staat voor mensen die vrijwillig verhuisden.','De mensen werden gevangengenomen en met geweld vervoerd. Dat is niet vrijwillig.')],correct:0,
      hint:'Lees in het bijschrift wie er reisden en of ze dat zelf kozen.',
      why:'Het traject is een onderdeel van het systeem van slavernij. Daarom rekent het model er geen reistijd of lading voor uit.'}]},
  {title:'Kampen aan zee',setup:'Je ziet de Hanze rond 1400. Zoom in op Kampen met + en lees het bijschrift.',state:at(R('hanze'),0),
    steps:[{kind:'keuze',prompt:'Kampen lag rond 1400 aan open water. Hoe heette dat water?',
      answers:[opt('De Zuiderzee'),
        opt('Het IJsselmeer','Het IJsselmeer ontstond pas in 1932, toen de Afsluitdijk klaar was. Rond 1400 was het nog zee.'),
        opt('De Oostzee','De Oostzee ligt achter Denemarken. Daar ligt Lübeck aan, niet Kampen.')],correct:0,
      hint:'Het bijschrift onder de kaart noemt het water van toen.',
      why:'Kampen lag aan de Zuiderzee. De kogge voer over de Zuiderzee en door het Vlie naar de Noordzee.'}]}
];

const rekenen = [
  {title:'Hoeveel sneller via Suez?',blind:true,setup:`Een stoomschip vaart van Londen naar Bombay. Het model rekent met ${means.stoomschip.speed} km per dag. Via Suez is het 11.600 km, rond de Kaap 20.000 km.`,
    state:at(R('suez'),0),alternate:{label:'Volg de omweg rond de Kaap',state:at(R('suez'),1)},
    steps:[
      {kind:'getal',hulp:true,prompt:'Stap 1. Hoeveel dagen duurt de reis via Suez? Rond af naar boven.',unit:'dagen',answer:suezStoom,
        typical:[[Math.floor(11600/means.stoomschip.speed),'Je rondde naar beneden af. Het schip is dan nog niet aangekomen: rond naar boven af.']],
        hint:'Deel de afstand door de snelheid: 11.600 : 420.',mis:'Deel de afstand (11.600 km) door de snelheid (420 km per dag).',why:`11.600 : 420 = 27,6. Naar boven afgerond is dat ${suezStoom} dagen.`},
      {kind:'getal',hulp:true,prompt:'Stap 2. Hoeveel dagen duurt de reis rond de Kaap?',unit:'dagen',answer:kaapStoom,
        hint:'Deel 20.000 door 420 en rond naar boven af.',mis:'Deel de afstand rond de Kaap (20.000 km) door 420 km per dag.',typical:[[47,'Je rondde naar beneden af. Rond naar boven af: het schip moet echt aankomen.']],why:`20.000 : 420 = 47,6. Dat is ${kaapStoom} dagen.`},
      {kind:'getal',prompt:'Hoeveel dagen scheelt de route via Suez?',unit:'dagen',answer:kaapStoom-suezStoom,
        typical:[[8400,'Dit is het verschil in kilometers. De vraag gaat over dagen.'],[suezStoom,'Dit is de reistijd via Suez. Je zoekt het verschil met de route rond de Kaap.'],[kaapStoom,'Dit is de reistijd rond de Kaap. Trek de reistijd via Suez ervan af.']],
        hint:'Reken beide reistijden uit. Trek dan de kortste van de langste af.',mis:'Reken eerst beide reistijden uit. Trek dan de kortste van de langste af.',
        why:`${kaapStoom} − ${suezStoom} = ${kaapStoom-suezStoom} dagen. Het Suezkanaal (1869) scheelde bijna drie weken.`}]},
  {title:'Trajecten op volgorde',blind:true,setup:'Je ziet de drie trajecten van de VOC. Het model rekent met een zeilschip zonder oponthoud.',state:at(R('voc'),0),
    steps:[{kind:'volgorde',prompt:'Zet de trajecten op volgorde van reistijd: de kortste bovenaan.',
      items:order('voc').map(([label]) => label),ends:'Bovenaan staat het kortste traject.',
      reversed:'Je zette de langste bovenaan. De vraag is: kortste bovenaan.',
      mis:'Kijk naar de afstand. Bij dezelfde snelheid duurt een langere afstand langer.',
      hint:'Alle trajecten varen even snel. Vergelijk dus alleen de afstand in kilometers. Die staat in de tabel bij Vrij proberen.',
      why:`In het model: ${order('voc').map(([label,n]) => `${label} ${n} dagen`).join(', ')}.`}]},
  {title:'Schakels van de Zijderoutes',blind:true,setup:'Je ziet drie schakels van de Zijderoutes. Een karavaan legt in het model 27 km per dag af.',state:at(R('zijde'),0),
    steps:[{kind:'volgorde',prompt:'Zet de schakels op volgorde van reistijd: de kortste bovenaan.',
      items:order('zijde').map(([label]) => label),ends:'Bovenaan staat de kortste schakel.',
      reversed:'Je zette de langste bovenaan. De vraag is: kortste bovenaan.',
      mis:'Kijk hoe lang elke lijn op de kaart is. Een karavaan gaat overal even snel.',
      hint:'Vergelijk de lengte van de lijnen op de kaart.',
      why:`In het model: ${order('zijde').map(([label,n]) => `${label} ${n} dagen`).join(', ')}.`}]},
  {title:'Oponthoud in de Hanze',blind:true,setup:'Een kogge vaart van Kampen naar Lübeck: 1400 km. Het model rekent met 100 km per dag. Door storm en wachten komt er 20% reistijd bij.',
    state:at(R('hanze'),0,'all',0,20),
    steps:[
      {kind:'getal',hulp:true,prompt:'Stap 1. Hoeveel dagen duurt de reis zonder oponthoud?',unit:'dagen',answer:kampen0,
        hint:'Deel 1400 door 100.',mis:'Deel de afstand (1400 km) door de snelheid (100 km per dag).',why:`1400 : 100 = ${kampen0} dagen.`},
      {kind:'getal',prompt:'Hoeveel dagen duurt de reis met 20% extra reistijd? Rond af naar boven.',unit:'dagen',answer:kampen20,
        typical:[[kampen0+20,'Je telde 20 dagen erbij. Het oponthoud is 20 procent, niet 20 dagen.'],[kampen0*0.2,'Dit is alleen de extra tijd. Tel die op bij de gewone reistijd.'],[Math.round(kampen0*1.2*10)/10,'Bijna goed. Rond af naar boven: een halve dag reizen telt als een hele dag.']],
        tol:0,mis:'Reken eerst 20% van de reistijd uit en tel dat erbij.',hint:'20% van 14 dagen is 2,8 dagen. Tel dat erbij en rond naar boven af.',
        why:`14 × 1,2 = 16,8. Naar boven afgerond: ${kampen20} dagen.`}]},
  {title:'Wat doet oponthoud?',blind:true,setup:'Zet in gedachten het oponthoud van 0% naar 50% bij een reis van 28 dagen.',state:at(R('suez'),0,'all',0,50),
    steps:[{kind:'keuze',prompt:'Wat gebeurt er met de reistijd?',
      answers:[opt('De reis duurt anderhalf keer zo lang: 42 dagen.'),
        opt('Er komen 50 dagen bij: 78 dagen.','50% betekent de helft van de reistijd erbij, niet 50 dagen.'),
        opt('De reistijd blijft gelijk; alleen de afstand verandert.','Oponthoud verandert de afstand niet, maar wel de reistijd.')],correct:0,
      hint:'50% van 28 dagen is de helft van 28.',
      why:'28 + 14 = 42 dagen. Het model vermenigvuldigt de reistijd met 1,5.'}]}
];

rekenen.push(
  {title:'Een VOC-schip naar de Kaap',blind:true,setup:`Een VOC-schip vaart 11.500 km van Amsterdam naar Kaap de Goede Hoop. Het model rekent met ${means.zeilschip.speed} km per dag. Door windstilte en storm komt er 10% reistijd bij.`,
    state:at(R('voc'),0,'all',0,10),
    steps:[
      {kind:'getal',hulp:true,prompt:'Stap 1. Hoeveel dagen duurt de reis zonder oponthoud?',unit:'dagen',answer:vocUit,
        typical:[[1150,'Je deelde door 10. Deel door de snelheid: 100 km per dag.']],
        hint:'Deel 11.500 door 100.',mis:'Deel de afstand (11.500 km) door de snelheid (100 km per dag).',why:`11.500 : 100 = ${vocUit} dagen.`},
      {kind:'getal',prompt:'Hoeveel dagen duurt de reis met 10% extra reistijd? Rond af naar boven.',unit:'dagen',answer:vocUit10,
        typical:[[vocUit+10,'Je telde 10 dagen erbij. Het oponthoud is 10 procent, niet 10 dagen.'],[Math.floor(vocUit*1.1),'Bijna goed. Rond naar boven af: het schip moet echt aankomen.']],
        hint:`10% van ${vocUit} dagen is ${fmtNl(vocUit/10)} dagen. Tel dat erbij en rond naar boven af.`,mis:'Reken 10% van de reistijd uit en tel dat erbij.',
        why:`${vocUit} × 1,1 = ${fmtNl(vocUit*1.1)}. Naar boven afgerond: ${vocUit10} dagen. Echte VOC-schepen deden er 127 tot 129 dagen over.`}]}
);

const bronnen = [
  {title:'Een handelsbedrijf met macht',setup:'Lees het bronfragment over de rechten van de VOC.',state:at(R('voc'),1,'all',0),
    source:{text:'De compagnie mag in naam van de Republiek verdragen sluiten en oorlog voeren. Ze mag ook de gebieden besturen die ze verovert.',
      cite:'In eigen woorden, naar Canon van Nederland, venster VOC en WIC (over de rechten uit het octrooi van 1602).'},
    steps:[{kind:'keuze',prompt:'Wat vertelt deze bron over de VOC?',
      answers:[opt('De VOC was meer dan een handelsbedrijf: ze kon optreden als een staat.'),
        opt('De VOC mocht alleen handel drijven in Nederland.','De bron gaat over verdragen en oorlog in Azië, niet over handel in Nederland.'),
        opt('De VOC was een gewone winkel in Amsterdam.','Een winkel sluit geen verdragen en voert geen oorlog.')],correct:0,
      hint:'Welke rechten heeft normaal alleen een land?',
      why:'Verdragen sluiten en oorlog voeren zijn rechten van een staat. De Republiek gaf die rechten aan de VOC.'}]},
  {title:'Handel en oorlog',setup:'Lees de bekende uitspraak van Jan Pieterszoon Coen. Hij was gouverneur-generaal van de VOC.',state:at(R('voc'),2,'all',1),
    source:{text:'In Azië kun je geen handel drijven zonder oorlog, en geen oorlog voeren zonder handel.',
      cite:'In eigen woorden, naar een brief van J.P. Coen aan de Heren XVII, Bantam, 27 december 1614.',
      quote:{text:'… den handel sonder d’oorloge, noch d’oorloge sonder den handel nyet gemainteneert connen werden.',
        cite:'J.P. Coen aan de Heren XVII, Bantam, 27 december 1614. In: H.T. Colenbrander, Jan Pietersz. Coen. Bescheiden omtrent zijn bedrijf in Indië, deel I (1919), p. 98. „Gemainteneert” betekent: in stand gehouden.'}},
    steps:[{kind:'keuze',prompt:'Wat zegt deze uitspraak over de VOC-handel?',
      answers:[opt('Volgens Coen hoorden geweld en handel bij elkaar.'),
        opt('Coen vond dat de VOC geen soldaten nodig had.','Coen zegt juist dat oorlog nodig is voor de handel.'),
        opt('De uitspraak bewijst dat alle handelaren in Azië oorlog wilden.','Dit is de mening van één man: Coen. Andere mensen dachten er anders over.')],correct:0,
      hint:'Lees de zin twee keer. Welke twee woorden horen volgens Coen samen?',
      why:'Coen vond geweld nodig voor de handel. In 1621 liet hij op de Banda-eilanden veel inwoners doden of verdrijven.'}],
    extra:[{kind:'keuze',prompt:'Waarom is deze bron vooral bruikbaar als bron over Coen zelf?',
      answers:[opt('Het is zijn eigen mening in een brief aan zijn bazen. Je leert vooral hoe hij dacht.'),
        opt('Het is een neutraal verslag van wat er op Banda gebeurde.','Coen was zelf betrokken. Zijn brief is niet neutraal.'),
        opt('Het is een bron van de Bandanezen.','De brief is van Coen, niet van de Bandanezen.')],correct:0,
      hint:'Wie schreef de brief, en voor wie?',why:'Een brief van een bestuurder laat zijn doelen zien. Voor de gevolgen voor de Bandanezen heb je andere bronnen nodig.'}]},
  {title:'Een getuige van de overtocht',setup:'Olaudah Equiano schreef in 1789 over zijn eigen gedwongen overtocht als kind.',state:at(R('atlantic'),1,'power'),
    source:{text:'Benedendeks lagen we zo dicht op elkaar dat bijna niemand zich kon omdraaien. De lucht werd zo slecht dat je bijna niet kon ademen. Veel mensen werden ziek en velen stierven.',
      cite:'In eigen woorden vertaald, naar Olaudah Equiano, The Interesting Narrative (1789), publiek domein.',
      quote:{lang:'en',text:'The closeness of the place, and the heat of the climate, added to the number in the ship, which was so crowded that each had scarcely room to turn himself, almost suffocated us.',
        cite:'Olaudah Equiano, The Interesting Narrative of the Life of Olaudah Equiano, or Gustavus Vassa, the African (Londen, 1789), deel I, hoofdstuk 2. Tekst: Project Gutenberg nr. 15399.'}},
    steps:[{kind:'keuze',prompt:'Wat vertelt deze bron wél, wat een scheepsregister niet vertelt?',
      answers:[opt('Hoe de overtocht voelde voor de mensen die gevangen waren.'),
        opt('Hoeveel schepen er in één jaar vertrokken.','Dat staat juist wél in een register. Equiano schrijft over zijn eigen ervaring.'),
        opt('Hoeveel geld de handelaren verdienden.','Daarover gaat dit fragment niet.')],correct:0,
      hint:'Een register telt schepen en mensen. Wat telt het niet?',
      why:'Een register geeft aantallen. Een getuigenis laat zien wat mensen meemaakten. Je hebt beide nodig.'}]},
  {title:'Wat vertelt een reisregister?',setup:'Denk aan een register met schepen, havens, data en aantallen mensen.',state:at(R('atlantic'),2,'all',2),
    steps:[{kind:'keuze',prompt:'Welke vraag kun je níet beantwoorden met zo’n register?',
      answers:[opt('Hoe organiseerden tot slaaf gemaakte mensen hun verzet?'),
        opt('Welke vertrekhaven had een schip?','Een register noteert de vertrekhaven. Dat kun je er dus wel uit halen.'),
        opt('Hoeveel geregistreerde reizen kwamen in Paramaribo aan?','Aantallen reizen tel je juist met een register.')],correct:0,
      hint:'Denk aan wat een administratie meestal opschrijft: getallen, data en plaatsen.',
      why:'Getuigenissen, rechtbankarchieven en ander onderzoek maken verzet zichtbaar.'}]},
  {title:'Afschaffing in twee stappen',setup:'Lees het bronfragment over het einde van de slavernij in de Nederlandse koloniën.',state:at(R('atlantic'),2,'all',2),
    source:{text:'In Nederlands-Indië werd de slavernij in 1860 afgeschaft. In de koloniën rond de Atlantische Oceaan, zoals Suriname en Curaçao, volgde dat op 1 juli 1863.',
      cite:'In eigen woorden, naar Canon van Nederland, venster Slavernij.'},
    steps:[{kind:'keuze',prompt:'Wat kun je uit deze bron afleiden?',
      answers:[opt('Nederland schafte de slavernij niet overal tegelijk af.'),
        opt('In 1863 was de slavernij overal ter wereld voorbij.','De bron gaat alleen over Nederlandse koloniën. In andere landen gebeurde het op andere momenten.'),
        opt('Na 1863 konden alle vrijgemaakten meteen gaan en staan waar ze wilden.','Dat staat niet in de bron. Lees bij Perspectief “Vrijheid en verzet”: er volgden nog tien jaar staatstoezicht.')],correct:0,
      hint:'Zoek de twee jaartallen in de bron. Horen ze bij hetzelfde gebied?',
      why:'De afschaffing kwam in 1860 in Azië en in 1863 in Suriname en op de Antillen. Voor veel vrijgemaakten in Suriname volgde nog tien jaar verplicht werk onder staatstoezicht.'}]},
  {title:'Een kanaal met strategische waarde',setup:'Lees het bronfragment over het Suezkanaal.',state:at(R('suez'),0,'all',2),
    source:{text:'Het Suezkanaal ging in 1869 open. In 1875 kocht de Britse regering de aandelen van de Egyptische heerser in het kanaal. In 1882 bezette Groot-Brittannië Egypte.',
      cite:'In eigen woorden, naar Britannica, Suez Canal.'},
    steps:[{kind:'keuze',prompt:'Waarom wilde Groot-Brittannië invloed op het kanaal?',
      answers:[opt('Het kanaal maakte de zeeweg naar Brits-Indië veel korter.'),
        opt('Groot-Brittannië had het kanaal zelf gegraven.','Egyptische arbeiders groeven het kanaal, met Frans geld en een Franse leiding. Groot-Brittannië kocht pas later aandelen.'),
        opt('Het kanaal lag in Groot-Brittannië.','Het kanaal ligt in Egypte. Kijk op de kaart.')],correct:0,
      hint:'Reken terug naar de vraag “Hoeveel sneller via Suez?”. Waar lag de belangrijkste Britse kolonie?',
      why:'Via Suez was Bombay bijna drie weken dichterbij. Daarom was het kanaal voor Groot-Brittannië strategisch: belangrijk voor macht en handel.'}]}
];

const modelEnBron = [
  {title:'Model en werkelijkheid: Suez',setup:`Het model rekent voor Londen–Bombay via Suez ${suezStoom} dagen zonder oponthoud.`,state:at(R('suez'),0),
    source:{text:'Het stoomschip Sin Nanzing voer in 1870 van Greenock in Schotland via het Suezkanaal naar Bombay. De hele reis duurde 36 dagen.',
      cite:'In eigen woorden, naar een krantenbericht uit 1870 (overgenomen op de website Old Photos of Bombay).'},
    steps:[{kind:'keuze',prompt:'Waarom duurde de echte reis langer dan het model zonder oponthoud?',
      answers:[opt('Het schip moest onderweg stoppen, bijvoorbeeld om kolen te laden, en voer door het kanaal langzaam.'),
        opt('Het model is fout, want stoomschepen waren veel sneller.','Het model rekent juist met een hoge snelheid. Het verschil komt door stops.'),
        opt('Het Suezkanaal was in 1870 nog niet open.','Het kanaal ging in 1869 open. De Sin Nanzing voer er in 1870 doorheen.')],correct:0,
      hint:'Wat moet een stoomschip onderweg doen om te blijven varen?',
      why:`Met ongeveer 25% oponthoud komt het model op ${Math.ceil(11600/means.stoomschip.speed*1.25)} dagen. Dat ligt dicht bij de echte 36 dagen.`}]},
  {title:'Een echte VOC-reis',setup:`Het model rekent voor Amsterdam–Kaap ${vocUit} dagen en voor Kaap–Batavia ${vocDoor} dagen.`,state:at(R('voc'),0),
    source:{text:'Het VOC-schip Recht door Zee vertrok op 27 november 1787. Het was 129 dagen later bij Kaap de Goede Hoop. Het bleef daar 26 dagen. Daarna voer het nog 112 dagen naar Batavia.',
      cite:'Naar de database Dutch-Asiatic Shipping (Huygens Instituut), reis van de Recht door Zee, 1787–1788.'},
    steps:[
      {kind:'getal',prompt:'Hoeveel dagen duurde de hele reis naar Batavia?',unit:'dagen',answer:267,
        typical:[[241,'Je vergat de 26 dagen bij de Kaap. Die horen ook bij de reis.'],[129,'Dit is alleen het stuk tot de Kaap.']],
        hint:'Tel de drie getallen bij elkaar op: varen, stilliggen en weer varen.',mis:'Tel de drie getallen uit de bron bij elkaar op.',why:'129 + 26 + 112 = 267 dagen. Dat is bijna negen maanden.'},
      {kind:'keuze',prompt:`Het model geeft samen ${vocUit+vocDoor} dagen varen. Wat concludeer je?`,
        answers:[opt('Het model zit in de buurt van de echte vaartijd. Stilliggen bij de Kaap zit er niet in.'),
          opt('Het model is precies goed voor elke VOC-reis.','Reizen verschilden sterk door wind en seizoen. Eén reis is geen bewijs voor alle reizen.'),
          opt('Het model is waardeloos, want het wijkt af.','Het verschil is klein. Een model vereenvoudigt altijd.')],correct:0,
        hint:'Vergelijk 129 + 112 met het model. Wat zit niet in het model?',
        why:`De echte vaartijd was 241 dagen, het model geeft ${vocUit+vocDoor}. Het verblijf bij de Kaap telt het model niet mee.`}]},
  {title:'Kortste route, goedkoopste route?',setup:'Via Suez is de reis naar Bombay korter dan rond de Kaap.',state:at(R('suez'),0),
    steps:[{kind:'keuze',prompt:'Wat heb je nodig om te onderzoeken of de kortste route ook de goedkoopste was?',
      answers:[opt('Historische kosten voor kolen, tol, havens en bemanning op beide routes.'),
        opt('Alleen een moderne kaart.','Een kaart toont afstand, maar geen kosten.'),
        opt('Alleen de afstand tussen de havens.','Afstand is één kostenpost. Kanaaltol en kolen kosten ook geld.')],correct:0,
      hint:'Sommige kosten hangen af van plaats en tijd. Het kanaal kostte bijvoorbeeld tol.',
      why:'Kostenposten verschillen per route. Pas als je ze allemaal kent, kun je routes eerlijk vergelijken.'}]},
  {title:'Zeilen of stomen via Suez?',setup:`Het model rekent een stoomschip via Suez op ${suezStoom} dagen. Kies bij Vrij proberen ook eens het oceaanzeilschip.`,state:at(R('suez'),0,'all',0,0,'zeilschip'),
    steps:[
      {kind:'getal',prompt:`Hoeveel dagen doet een oceaanzeilschip (${means.zeilschip.speed} km per dag) over 11.600 km via Suez?`,unit:'dagen',answer:suezZeil,
        typical:[[suezStoom,'Dit is de reistijd van het stoomschip. Reken met 100 km per dag.']],
        hint:'Deel 11.600 door 100 en rond naar boven af.',mis:'Deel de afstand door de snelheid van het zeilschip.',why:`11.600 : 100 = ${suezZeil} dagen.`},
      {kind:'keuze',prompt:'Wat leer je uit deze vergelijking?',
        answers:[opt('Vooral stoomschepen hadden veel voordeel van het kanaal: ze waren snel en hadden geen wind nodig.'),
          opt('Zeilschepen waren via Suez sneller dan stoomschepen.',`Vergelijk ${suezZeil} met ${suezStoom} dagen.`),
          opt('Het vervoermiddel maakt voor de reistijd niets uit.','Hetzelfde traject duurt met een zeilschip veel langer.')],correct:0,
        hint:'Een stoomschip vaart ook als het niet waait. In een smal kanaal kun je slecht laveren.',
        why:'Het kanaal en de stoomboot versterkten elkaar. Zeilschepen bleven vaak de route rond de Kaap gebruiken.'}]},
  {title:'Kogge of VOC-schip?',setup:`Een kogge laadt in het model ${means.kogge.capacity} ton. Een VOC-retourschip laadt ${means.zeilschip.capacity} ton. Die waarden komen uit bronnen over echte schepen.`,state:at(R('hanze'),0),
    alternate:{label:'Bekijk het VOC-netwerk',state:at(R('voc'),0)},
    steps:[{kind:'getal',prompt:'Hoeveel koggen heb je nodig voor de lading van één VOC-schip?',unit:'koggen',answer:koggesNodig,
      typical:[[Math.floor(means.zeilschip.capacity/means.kogge.capacity),'Bijna goed. Met die koggen blijft er nog lading over: rond naar boven af.']],
      hint:`Deel ${means.zeilschip.capacity} door ${means.kogge.capacity}. Rond naar boven af.`,mis:'Deel de lading van het VOC-schip door de lading van één kogge.',
      why:`${means.zeilschip.capacity} : ${means.kogge.capacity} = ${fmtNl(means.zeilschip.capacity/means.kogge.capacity)}. Je hebt dus ${koggesNodig} koggen nodig. Schepen werden tussen 1400 en 1700 veel groter.`}]},
  {title:'Waarom geen reistijd?',setup:'Kies het traject Elmina → Paramaribo. Het lab toont dan geen reistijd en geen lading.',state:at(R('atlantic'),1,'power'),
    steps:[{kind:'keuze',prompt:'Waarom rekent het model niet met de gedwongen overtocht?',
      answers:[opt('De mensen waren geen lading. Het lab wil hun reis niet behandelen als goederenvervoer.'),
        opt('Er is niets bekend over die reizen.','Er is juist veel bekend, bijvoorbeeld in de database SlaveVoyages. Het gaat om een keuze over hoe je mensen beschrijft.'),
        opt('Die reizen duurden maar één dag.','De overtocht duurde weken tot maanden.')],correct:0,
      hint:'Lees het bijschrift en de uitleg bij de stap Atlantisch.',
      why:'Een rekenmodel voor lading zou de mensen tot handelswaar maken. Voor deze reizen gebruik je getuigenissen en registers, zoals die van Equiano en SlaveVoyages.'}]}
];

export const levels = [
  {id:'kaart',title:'Routes lezen',text:'Wijs havens aan en lees wat er over de lijnen vervoerd werd.',tasks:kaartLezen},
  {id:'rekenen',title:'Rekenen met het model',text:'Reistijd = afstand : snelheid, plus oponthoud. Reken in stappen.',tasks:rekenen},
  {id:'bronnen',title:'Bronnen lezen',text:'Wat vertelt een bronfragment wél, en wat niet?',tasks:bronnen},
  {id:'vergelijken',title:'Model en bron vergelijken',text:'Klopt het model met echte reizen?',tasks:modelEnBron}
];

export const lessons = [
  {id:'hr-netwerk',short:'Netwerk',title:'Kijk naar knooppunten',text:'Een handelsroute is vaak een <strong>netwerk</strong>: lijnen tussen havens. Lübeck was een knooppunt van de <strong>Hanze</strong>, een samenwerking van handelssteden rond 1400. Kampen hoorde er ook bij.',
    look:'De lijn van Kampen gaat om Denemarken heen naar Lübeck. Van daar gaat een tweede lijn naar Gdańsk.',
    term:['Knooppunt','een plek waar meerdere routes samenkomen.'],state:at(R('hanze')),
    advanced:'Een routekaart toont verbindingen. Handelsbrieven en rekeningen geven bewijs over afspraken en goederen.'},
  {id:'hr-schakels',short:'Zijderoutes',title:'Handel in schakels',text:'De <strong>Zijderoutes</strong> liepen over land door Azië. Een karavaan met kamelen reisde van stad naar stad. Goederen wisselden onderweg vaak van eigenaar.',
    look:'Je ziet drie schakels: Xi’an–Kashgar, Kashgar–Samarkand en Samarkand–Tabriz.',
    term:['Karavaan','een groep reizigers met lastdieren, zoals kamelen.'],state:at(R('zijde'),1)},
  {id:'hr-monopolie',short:'VOC',title:'Een bedrijf met de macht van een staat',text:'De <strong>VOC</strong> werd in 1602 opgericht. Ze kreeg het <strong>monopolie</strong> op de handel met Azië. Ze mocht ook verdragen sluiten en oorlog voeren.',
    look:'De route loopt van Amsterdam om Afrika heen naar Batavia op Java. Onderweg stopten de schepen bij Kaap de Goede Hoop.',
    term:['Monopolie','als maar één bedrijf iets mag verkopen of kopen.'],state:at(R('voc'),0)},
  {id:'hr-banda',short:'Banda',title:'Volg de nootmuskaat',text:'Nootmuskaat en foelie groeiden alleen op de Banda-eilanden. In 1621 doodde of verdreef de VOC veel Bandanezen. Daarna werkten tot slaaf gemaakte mensen op de plantages.',
    look:'Het traject Banda–Batavia is gekozen. Onder Perspectief lees je wat de Bandanezen overkwam.',
    term:['Plantage','een groot landbouwbedrijf dat één gewas verbouwt voor de verkoop.'],state:at(R('voc'),2,'all',1),
    advanced:'Een vaste prijs of een handelsrecht krijgt betekenis als je weet wie de regels kon opleggen.'},
  {id:'hr-atlantisch',short:'Atlantisch',title:'Goederen, mensen en dwang',text:'Schepen brachten goederen naar Afrika. Van daar werden gevangengenomen Afrikanen met geweld naar Amerika gebracht. Suiker en koffie gingen terug naar Europa. Dit heet vaak <strong>driehoekshandel</strong>. Dat woord is misleidend: de mensen waren geen handelswaar, en veel schepen voeren niet in een driehoek.',
    look:'De streeplijn tussen Elmina en Paramaribo is de gedwongen overtocht. Voor dat traject rekent het lab geen reistijd uit.',
    term:['Slavenhandel','het gevangennemen, vervoeren en verkopen van mensen als bezit.'],state:at(R('atlantic'),1,'power'),
    advanced:'De database SlaveVoyages bevat gereconstrueerde reizen. Reisgegevens onderbouwen aantallen. Persoonlijke bronnen vertellen andere delen van de geschiedenis.'},
  {id:'hr-verzet',short:'Verzet',title:'Verzet en afschaffing',text:'Tot slaaf gemaakte mensen kwamen op schepen en plantages in verzet. In Suriname vluchtten mensen de bossen in. Zij heten <strong>marrons</strong>. Nederland schafte de slavernij in 1863 af. Daarna moesten veel vrijgemaakten nog tien jaar onder staatstoezicht werken, vaak op een plantage.',
    look:'Kies bij Perspectief “Vrijheid en verzet” om meer te lezen.',
    term:['Abolitionisme','de beweging die de slavernij wilde afschaffen.'],state:at(R('atlantic'),2,'all',2)},
  {id:'hr-suez',short:'Suez',title:'Reken met afstand en snelheid',text:'Het <strong>Suezkanaal</strong> ging in 1869 open. De reis naar India werd veel korter. Het model rekent zo: <strong>reistijd = afstand : snelheid</strong>. Oponthoud komt er als percentage bij.',
    look:`Via Suez: 11.600 km : 420 km per dag = ${suezStoom} dagen. Rond de Kaap: ${kaapStoom} dagen.`,
    term:['Oponthoud','tijd die je onderweg verliest, bijvoorbeeld door wachten, storm of kolen laden.'],state:at(R('suez')),
    advanced:'Kolen, tol, verzekering en havengeld konden het voordeel van een route groter of kleiner maken.'}
];
