import {les, choice, range, metric, begrens} from '../productietechniek/les.js';
import {bed, bolt, chart, metLabels, r, text, werkvloer} from '../productietechniek/beeld.js';

import {draadDetail, klinkDetail, lijmDetail, soldeerDetail} from './verbindingsdetails.js';

const typen=['Bout','Klinknagel','Lijm','Zachtsoldeer','Hardsoldeer','Blindklinknagel','Schroef'];
const isBout = type=>type==='Bout'||type==='Schroef';
const isKlink = type=>type==='Klinknagel'||type==='Blindklinknagel';
const isSoldeer = type=>type==='Zachtsoldeer'||type==='Hardsoldeer';
const richtTijd=10;
const staal='url(#staal)';

export function verbinding(p,t){
  const voortgang=begrens(t/5);
  const bout=isBout(p.type), klink=isKlink(p.type), lijm=p.type==='Lijm';
  const schoon=p.oppervlak==='Schoon';
  const g=p.spleet;
  const A=p.overlap*20; // overlapbreedte = 20 mm
  const diameter=6;
  const voorspanning=bout?p.kracht*voortgang/(0.22*diameter/1000):0;
  const sluitkop=klink?1+Math.min(0.7,p.kracht/34)*voortgang:1;
  const mengtijd=1-Math.exp(-t/2.5);
  const uitgehard=lijm?mengtijd:0;
  const hard=p.type==='Hardsoldeer';
  const smeltgrens=hard?650:217;
  const verwarming=hard?730+p.kracht*3:210+p.kracht*3;
  const smeltbegin=-1.1*Math.log(1-(smeltgrens-20)/verwarming);
  const vloeibaar=Math.max(0,Math.min(t,5)-smeltbegin);
  const thermisch = t<5 ? 20+verwarming*(1-Math.exp(-t/1.1)) : 20+verwarming*(1-Math.exp(-5/1.1))*Math.exp(-(t-5)/2);
  const stoltijd = 5+2*Math.log((verwarming*(1-Math.exp(-5/1.1)))/(smeltgrens-20));
  const gestold = t>=stoltijd;
  const bevochtigd=bout||klink? 0 : lijm ? (schoon?0.98:0.45)*begrens(0.4/g)*begrens(t/1.5) :
    (schoon?1:0.2)*begrens(5*Math.sqrt(g*vloeibaar)/p.overlap);
  const breuk = schoon&&uitgehard>=.48?'Cohesief':'Adhesief';
  const belastingsfactor = p.belasting==='Pel'?.18:p.belasting==='Trek'?.65:1;
  const capaciteit=bout ? (schoon?0.23:0.09)*voorspanning :
    klink ? 38*Math.PI*(diameter/2)**2*begrens((sluitkop-1)*1.9)*(p.type==='Blindklinknagel'?.74:1) :
    lijm ? A*3.2*bevochtigd*uitgehard*belastingsfactor : A*(hard?4.8:2.7)*bevochtigd*(1-Math.exp(-Math.max(0,t-stoltijd)/1.4));
  return {voortgang,voorspanning,sluitkop,uitgehard,thermisch,bevochtigd,capaciteit,gestold,breuk,
    verschuift:p.last>capaciteit && t>=6};
}

function meet(p,t){
  const klok=t%richtTijd;
  return {...verbinding(p,klok),klok};
}

// Krachtenschaal zoals in Druk: een vast lijntje van 1, 2 of 5 × 10^n newton; de langste pijl past in de ruimte.
function schaal(F,ruimte){
  const ruw=F/2,m=10**Math.floor(Math.log10(ruw)),per=[1,2,5,10].map(k=>k*m).find(v=>v>=ruw*(1-1e-9)),lijn=ruimte/2;
  return {L:F/per*lijn,lijntje:(x,y)=>`<g class="krachtenschaal"><path d="M${x} ${y-6}V${y+6}M${x} ${y}H${x+lijn}M${x+lijn} ${y-6}V${y+6}" fill="none" stroke="#22354a" stroke-width="3"/>${text(per.toLocaleString('nl-NL')+' N',x+lijn+8,y+5,'start')}</g>`};
}
function teken(p,s,t,v){
  if(v.overlay==='Proefgrafiek'){
    const waarden=Array.from({length:51},(_,i)=>[i/5,verbinding(p,i/5).capaciteit]);
    return chart('Proeftijd (s)','Modelkracht (N)',[
      {name:'Grens voor slip of loslaten',color:'#af471e',points:waarden},
      {name:'Proeflast',color:'#17668c',points:[[0,p.last],[10,p.last]]}
    ],[s.klok,s.capaciteit],{x:10});
  }
  if(v.overlay==='Schroefdraad vergroot'||p.type==='Schroef')return draadDetail(p,s);
  if(isKlink(p.type))return klinkDetail(p,s);
  if(p.type==='Lijm')return lijmDetail(p,s);
  if(isSoldeer(p.type))return soldeerDetail(p,s);
  const F=schaal(p.last,86);
  const L=50+p.overlap*6, x1=320-L/2, x2=320+L/2;
  const dy=6*(1-s.voortgang);
  const dx=s.verschuift?4*begrens((s.klok-6)/2):0;
  const plaat=r(87-dx,143+dy,219,34,'url(#snede)',3)+r(334-dx,143+dy,x2-334,34,'url(#snede)',3)+
    r(x1+dx,109,306-x1,34,staal,3)+r(334+dx,109,214,34,staal,3);
  const bevestiger=r(309,96,22,82+dy,'url(#gietwerk)',2)+r(304,90,32,17,staal,4)+
    r(297,177+dy,46,22,'url(#koper)',4)+bolt(320,96,13);
  return werkvloer()+bed(76,272,490)+plaat+bevestiger+
    (s.klok>=6?[`M170 226H${170-F.L}`,`M467 96H${467+F.L}`].map(d=>`<path d="${d}" fill="none" stroke="#af471e" stroke-width="${Math.min(4,F.L/8)}" marker-end="url(#pijl)"/>`).join('')+F.lijntje(40,38):'')+
    metLabels([['Bovenplaat',533,71,478,116,'end'],['Onderplaat',78,243,156,163+dy],
      ['Bout met moer',338,62,320,108]])+
    text(s.verschuift?'De verbinding verschuift of laat los':s.klok>=6?'De verbinding houdt de proeflast':'De verbinding wordt gevormd',320,333);
}

export const verbindingModule=les({
  id:'verbinden',title:'Bouten, klinken, lijmen en solderen',
  summary:'Vorm een overlapverbinding in doorsnede. Onderzoek waarom ze kan schuiven of loslaten onder last.',
  overlays:['Doorsnede','Proefgrafiek'],
  overlayOptions:p=>isBout(p.type)?['Doorsnede','Schroefdraad vergroot','Proefgrafiek']:['Doorsnede','Proefgrafiek'],model:meet,draw:teken,
  inputs:[choice('type','Verbinding',typen),choice('oppervlak','Oppervlak',['Schoon','Vervuild']),
    choice('belasting','Belastingsrichting lijmlaag',['Afschuif','Trek','Pel']),
    range('overlap','Overlaplengte','mm',25,8,36),range('spleet','Laagdikte of spleet','mm',0.3,0.1,1.5,0.1),
    range('kracht','Aandraaimoment of procesinvoer','modelwaarde',12,4,30),range('last','Afschuiflast','N',600,50,1800,50)],
  metrics:(s,p)=>[metric('Grens voor slip of loslaten',s.capaciteit,'N',0),
    metric('Voorspanning bout',isBout(p.type)?s.voorspanning:'—',isBout(p.type)?'N':'',0),
    metric('Relatieve vorming',isKlink(p.type)?100*(s.sluitkop-1):p.type==='Lijm'?100*s.uitgehard:100*(isBout(p.type)?s.voortgang:s.bevochtigd),'%',0),
    metric('Voegtemperatuur (model)',isSoldeer(p.type)?s.thermisch:'—',isSoldeer(p.type)?'°C':'',0),
    metric('Uitkomst proeflast',s.klok<6?'Nog niet belast':s.verschuift?(p.type==='Lijm'?s.breuk+' breuk':'Schuift of laat los'):'Houdt')],
  stapIds:['bout','schroef','klinknagel','blindklinken','lijmen','lijmbreuk','zachtsolderen','hardsolderen','verbind-veiligheid','verbind-onderzoek'],
  steps:[
    ['Bout','Een schroefdraad loopt als een schroeflijn om de bout. Bij draaien verplaatst de moer zich langs de as. Na contact rekt de bout. De bout trekt en de platen worden samengedrukt. Wrijving draagt de afschuiflast tot de platen slippen.',4,'Schroefdraad vergroot'],
    ['Schroef','Een schroef kan in draad in het basismateriaal grijpen. Vergelijk met de losse moer bij een bout. Combineer dit met <a href="../../natuurkunde/materialenlab.html">rek en spanning in Materiaaleigenschappen</a>.',4,'Doorsnede',{type:'Schroef'}],
    ['Klinknagel','Een tweede kop ontstaat door blijvende vormverandering. Die kop houdt de platen op elkaar.',4,'Doorsnede',{type:'Klinknagel'}],
    ['Blindklinken','De trekpen zet de holle huls aan de onbereikbare zijde uit. De pen breekt na het vormen. De vervormde huls houdt de platen op elkaar.',6,'Doorsnede',{type:'Blindklinknagel'}],
    ['Lijmen','Een dunne lijmlaag spreidt de last over de overlap. Oppervlak en uitharding beïnvloeden de grenslast.',4,'Doorsnede',{type:'Lijm'}],
    ['Lijmbreuk','In afschuiving werkt de last parallel aan de voeg, in trek loodrecht erop. Bij pellen wordt één rand opengetrokken. Cohesieve breuk zit in de lijm, adhesieve breuk op de grens met de plaat.',8,'Doorsnede',{type:'Lijm',belasting:'Pel',last:1700}],
    ['Zachtsolderen','Het toevoegmetaal smelt, bevochtigt beide platen en trekt de nauwe spleet in. De platen blijven vast. Na afkoelen kan de voeg de proeflast dragen.',3,'Doorsnede',{type:'Zachtsoldeer'}],
    ['Hardsolderen','Ook bij hardsolderen smelt alleen het toevoegmetaal. Bij hardsolderen ligt de liquidus van het toevoegmetaal boven 450 °C. Bij lassen kunnen beide basismaterialen plaatselijk smelten, zoals in <a href="../laslab/verdieping.html#laser/vrij">Laserlassen</a>.',3,'Doorsnede',{type:'Hardsoldeer'}],
    ['Veiligheid in de werkplaats','Hete delen en damp zijn risico’s bij solderen. Voorkom huidcontact met niet-uitgeharde lijm en houd handen uit de buurt van een klinkgereedschap. Gebruik in de werkplaats de productinformatie en lokale instructies.',7],
    ['Onderzoek het oppervlak','Vergelijk bij dezelfde instellingen schoon en vervuild. Zoek de verbinding waarvoor de proeflast de grens overschrijdt.',7,'Proefgrafiek',{type:'Lijm'}],
  ],
},`
Waar ontstaat de klemkracht van een bout?|Door de rek van de bout|Door het smelten van de plaat|Door de lijmlaag|De aangespannen bout trekt kop en moer naar elkaar.
Wat krijgt een klinknagel tijdens het vormen?|Een tweede kop|Een boutdraad in de plaat|Een lijmlaag|De stift wordt plaatselijk blijvend vervormd.
Wat smelt bij zachtsolderen?|Het toevoegmetaal|De twee platen|De stalen ondergrond|De soldeerlegering heeft een lager smeltpunt.
Wat gebeurt er met lijm na uitharding?|De verbinding kan meer last dragen|De platen verdwijnen|De overlap wordt kleiner|De stijgende grens in de grafiek toont uitharding.
Waarom beïnvloedt vuil een soldeernaad?|Het belemmert de bevochtiging|Het maakt de spleet altijd kleiner|Het verdubbelt de naadbreedte|Vuil belemmert contact tussen vloeibaar soldeer en het oppervlak.
Wanneer begint in dit boutmodel slip?|Als de proeflast groter is dan de wrijvingsgrens|Als de bout net is aangeraakt|Altijd bij de eerste newton|De wrijvingsgrens volgt uit de voorspanning en de wrijving.
Bereken de wrijvingsgrens bij voorspanning 3000 N en wrijvingscoëfficiënt 0,23.|#690|N|1|Vermenigvuldig de voorspanning met de wrijvingscoëfficiënt: 0,23 × 3000 = 690 N.
Waarom draagt een vervuilde boutverbinding in dit model minder afschuiflast?|De wrijvingscoëfficiënt is lager|De bout wordt korter|De voorspanning wordt groter|De grens is wrijvingscoëfficiënt × voorspanning. Vuil verlaagt de coëfficiënt van 0,23 naar 0,09.
Welk deel zet de blinde huls uit?|De kop van de trekpen|Een moer tussen de platen|Een capillaire vloeistof|De trekpen trekt zijn kop in de huls. De huls wordt achter de plaat breder.
Waarom is een blindklinknagel handig in een gesloten profiel?|Je hoeft maar aan één zijde bij de verbinding|Er ontstaat geen sluitkop|Er is een stempel aan beide zijden nodig|De huls vormt ook een kop aan de zijde waar je niet bij kunt.
Hoe verschilt massief klinken van blindklinken?|Een stempel stuikt de massieve steel|Beide klinknagels hebben een breekpen|Alleen massief klinken vervormt materiaal|De massieve klinknagel heeft een ononderbroken steel. De blinde variant zet een huls uit.
Wat houdt de platen samen nadat de pen is gebroken?|De gezette huls en de flenskop|Alleen de losse trekpen|Een gestolde lijmlaag|De twee verbrede kanten van de huls sluiten de platen op.
Waarom is een brede sluitkop nodig?|De klinknagel kan dan niet door het gat trekken|De kop wordt een schroefdraad|De kop maakt de platen vloeibaar|De kop grijpt voorbij de rand van het plaatgat.
Welke breuk laat lijmresten op beide helften achter?|Cohesieve breuk in de lijmlaag|Adhesieve breuk langs een plaat|Verlies van boutvoorspanning|Bij cohesieve breuk scheurt de lijm zelf.
Hoe lijkt de breuk als de lijm van één oppervlak loskomt?|Adhesief|Cohesief|Plastisch gestuikt|De breuk volgt de grens tussen lijm en plaat.
Wat maakt pelbelasting ongunstig?|De last komt vooral bij de losgetrokken rand|De last verdeelt zich volledig gelijkmatig|De lijm vloeit steeds terug|Pellen concentreert spanning bij een voortschrijdend front.
Waar wijst afschuifbelasting heen?|Parallel aan de lijmlaag|Loodrecht uit de hele overlap|Naar het midden van de boutdraad|De platen bewegen in tegengestelde richting langs de voeg.
Waarom mag je de rangorde van proeflasten niet als universele lijmdata zien?|Het model gebruikt voorbeeldfactoren zonder materiaalproef|De proef meet al elke lijmsoort|Elke lijm heeft dezelfde pelsterkte|Geometrie, lijm en voorbereiding bepalen de praktijkwaarden.
Welk toevoegmetaal heeft in de indeling een liquidus boven 450 graden?|Hardsoldeer|Zachtsoldeer|Beide altijd|De grens onderscheidt de soldeerprocessen. Het basismetaal blijft bij beide vast.
Wat beweegt het vloeibare soldeer in de overlap?|Bevochtiging en capillaire werking|Een elektrische boog|De moer duwt het soldeer|In een geschikte nauwe voeg trekt de vloeistof langs beide oppervlakken naar binnen.
Waarom heeft een soldeernaad tijd nodig vóór belasting?|Het vloeibare toevoegmetaal moet stollen|Ook het basismetaal moet volledig stollen|Alle gaten worden geklonken|De overgang naar vast materiaal maakt overdracht van last mogelijk.
Waar ligt het belangrijkste verschil tussen hardsolderen en smeltlassen?|Bij solderen blijven de basismaterialen vast|Alleen hardsolderen gebruikt een smeltbad in de platen|Smeltlassen gebruikt altijd een moer|Bij smeltlassen maakt plaatselijk gesmolten basismateriaal deel uit van de verbinding.
Wat veroorzaakt de helix bij het draaien van een moer?|Axiale verplaatsing|Een steeds bredere plaat|Smelten van de draadflank|Per omwenteling verplaatst de moer zich langs de boutas.
Hoe verschilt een schroef in getapte plaat van een bout met moer?|De plaat draagt zelf de binnendraad|De schroef heeft geen schroefdraad|De bout rekt nooit|Een afzonderlijke moer is niet nodig als het basismateriaal de passende binnendraad heeft.
Welke kracht ontstaat na het bereiken van de plaat bij aandraaien?|Trek in de bout en druk op de platen|Druk in de bout en trek op beide platen|Alleen pelkracht|Kop en moer trekken naar elkaar en klemmen de platen.
Waarom kan hetzelfde aandraaimoment verschillende voorspanning geven?|Wrijving in draad en draagvlak kan verschillen|Moment en kracht hebben dezelfde eenheid|De elasticiteitsmodulus hangt uitsluitend af van het moment|De momentfactor is hier vast. In de praktijk beïnvloedt wrijving hoeveel moment in boutrek resulteert.
`);
