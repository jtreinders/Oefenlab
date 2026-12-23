import {les, choice, range, metric, begrens} from '../productietechniek/les.js';
import {bed, bolt, chart, lijn, metLabels, pad, r, text, werkvloer} from '../productietechniek/beeld.js';

const typen=['Bout','Klinknagel','Lijm','Zachtsoldeer'];
const richtTijd=10;
const staal='url(#staal)';

export function verbinding(p,t){
  const voortgang=begrens(t/5);
  const bout=p.type==='Bout', klink=p.type==='Klinknagel', lijm=p.type==='Lijm';
  const schoon=p.oppervlak==='Schoon';
  const g=p.spleet;
  const A=p.overlap*20; // overlapbreedte = 20 mm
  const diameter=6;
  const voorspanning=bout?p.kracht*voortgang/(0.22*diameter/1000):0;
  const sluitkop=klink?1+Math.min(0.7,p.kracht/34)*voortgang:1;
  const mengtijd=1-Math.exp(-t/2.5);
  const uitgehard=lijm?mengtijd:0;
  const verwarming=210+p.kracht*3;
  const smeltbegin=-1.1*Math.log(1-197/verwarming);
  const vloeibaar=Math.max(0,Math.min(t,5)-smeltbegin);
  const thermisch = t<5 ? 20+verwarming*(1-Math.exp(-t/1.1)) : 20+verwarming*(1-Math.exp(-5/1.1))*Math.exp(-(t-5)/2);
  const bevochtigd=bout||klink? 0 : lijm ? (schoon?0.98:0.45)*begrens(0.4/g) :
    (schoon?1:0.2)*begrens(5*Math.sqrt(g*vloeibaar)/p.overlap);
  const capaciteit=bout ? (schoon?0.23:0.09)*voorspanning :
    klink ? 38*Math.PI*(diameter/2)**2*begrens((sluitkop-1)*1.9) :
    lijm ? A*3.2*bevochtigd*uitgehard : A*2.7*bevochtigd*(1-Math.exp(-Math.max(0,t-5)/1.4));
  return {voortgang,voorspanning,sluitkop,uitgehard,thermisch,bevochtigd,capaciteit,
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
  const F=schaal(p.last,86);
  const bout=p.type==='Bout', klink=p.type==='Klinknagel', lijm=p.type==='Lijm';
  const L=50+p.overlap*6, x1=320-L/2, x2=320+L/2;
  const dy=15+p.spleet*7;
  const dx=s.verschuift?18*begrens((s.klok-6)/2):0;
  const plaat=r(87-dx,143+dy,x2-87,34,'url(#snede)',3)+r(x1+dx,109,548-x1,34,staal,3);
  const kopH=klink?9+16*(1-s.voortgang):17;
  const kopW=klink?25*s.sluitkop:33;
  const bevestiger=bout||klink?
    r(309,96,22,82+dy,'url(#gietwerk)',2)+r(320-kopW/2,90, kopW,17,staal,4)+
    r(320-kopW/2,173+dy,kopW,kopH,'url(#koper)',4)+
    (bout?bolt(320,96,13):r(273,226-s.voortgang*18,94,29,'url(#gietwerk)',5)) :
    pad(`M${x1} 143h${L*s.bevochtigd}v${dy}H${x1}q-11 -${dy/2} 0 -${dy}Z`,lijm?'#287653':s.klok<5?'url(#heet)':'#ac704d')+
    (!lijm&&s.klok<5?pad(`M119 62l18 -9 63 48 -9 11Z`,staal)+lijn(`M191 108L${x1} 143`,'#a9471e',3):'');
  return werkvloer()+bed(76,272,490)+plaat+bevestiger+
    (s.klok>=6?[`M170 226H${170-F.L}`,`M467 96H${467+F.L}`].map(d=>`<path d="${d}" fill="none" stroke="#af471e" stroke-width="${Math.min(4,F.L/8)}" marker-end="url(#pijl)"/>`).join('')+F.lijntje(40,38):'')+
    metLabels([['Bovenplaat',533,71,478,116,'end'],['Onderplaat',78,243,156,163+dy],
      [bout?'Bout met moer':klink?'Vervormende sluitkop':lijm?'Lijmlaag':'Capillaire spleet',338,62,320,bout||klink?108:142+dy/2]])+
    text(s.verschuift?'De verbinding verschuift of laat los':s.klok>=6?'De verbinding houdt de proeflast':'De verbinding wordt gevormd',320,333);
}

export const verbindingModule=les({
  id:'verbinden',title:'Bouten, klinken, lijmen en solderen',
  summary:'Vorm een overlapverbinding in doorsnede. Onderzoek waarom ze kan schuiven of loslaten onder last.',
  overlays:['Doorsnede','Proefgrafiek'],model:meet,draw:teken,
  inputs:[choice('type','Verbinding',typen),choice('oppervlak','Oppervlak',['Schoon','Vervuild']),
    range('overlap','Overlaplengte','mm',25,8,36),range('spleet','Laagdikte of spleet','mm',0.3,0.1,1.5,0.1),
    range('kracht','Aandraaimoment of procesinvoer','modelwaarde',12,4,30),range('last','Afschuiflast','N',600,50,1800,50)],
  metrics:(s,p)=>[metric('Grens voor slip of loslaten',s.capaciteit,'N',0),
    metric('Voorspanning bout',p.type==='Bout'?s.voorspanning:'—',p.type==='Bout'?'N':'',0),
    metric('Relatieve vorming',p.type==='Klinknagel'?100*(s.sluitkop-1):p.type==='Lijm'?100*s.uitgehard:100*(p.type==='Bout'?s.voortgang:s.bevochtigd),'%',0),
    metric('Voegtemperatuur (model)',p.type==='Zachtsoldeer'?s.thermisch:'—',p.type==='Zachtsoldeer'?'°C':'',0),
    metric('Uitkomst proeflast',s.klok<6?'Nog niet belast':s.verschuift?'Schuift of laat los':'Houdt')],
  steps:[
    ['Bout','Bij aandraaien rekt de bout. De bout drukt de platen tegen elkaar. Wrijving draagt de afschuiflast zolang de platen niet glijden.',4],
    ['Klinknagel','Een tweede kop ontstaat door blijvende vormverandering. Die kop houdt de platen op elkaar.',4,'Doorsnede',{type:'Klinknagel'}],
    ['Lijmen','Een dunne lijmlaag spreidt de last over de overlap. Oppervlak en uitharding beïnvloeden de grenslast.',4,'Doorsnede',{type:'Lijm'}],
    ['Zachtsolderen','Het toevoegmetaal smelt, bevochtigt beide platen en trekt de nauwe spleet in. De platen blijven vast. Na afkoelen kan de voeg de proeflast dragen.',3,'Doorsnede',{type:'Zachtsoldeer'}],
    ['Onderzoek het oppervlak','Vergelijk bij dezelfde instellingen schoon en vervuild. Zoek de verbinding waarvoor de proeflast de grens overschrijdt.',7,'Proefgrafiek',{type:'Lijm'}],
  ],
},`
Waar ontstaat de klemkracht van een bout?|Door de rek van de bout|Door het smelten van de plaat|Door de lijmlaag|De aangespannen bout trekt kop en moer naar elkaar.
Wat krijgt een klinknagel tijdens het vormen?|Een tweede kop|Een boutdraad in de plaat|Een lijmlaag|De stift wordt plaatselijk blijvend vervormd.
Wat smelt bij zachtsolderen?|Het toevoegmetaal|De twee platen|De stalen ondergrond|De soldeerlegering heeft een lager smeltpunt.
Wat gebeurt er met lijm na uitharding?|De verbinding kan meer last dragen|De platen verdwijnen|De overlap wordt kleiner|De stijgende grens in de grafiek toont uitharding.
Waarom beïnvloedt vuil een soldeernaad?|Het belemmert de bevochtiging|Het maakt de spleet altijd kleiner|Het verdubbelt de naadbreedte|Vuil belemmert contact tussen vloeibaar soldeer en het oppervlak.
Wanneer begint in dit boutmodel slip?|Als de proeflast groter is dan de wrijvingsgrens|Als de bout net is aangeraakt|Altijd bij de eerste newton|De wrijvingsgrens volgt uit de voorspanning en de wrijving.
Bereken de wrijvingsgrens bij voorspanning 3000 N en wrijvingscoëfficiënt 0,23.|#690|N|1|0,23 × 3000.
Waarom draagt een vervuilde boutverbinding in dit model minder afschuiflast?|De wrijvingscoëfficiënt is lager|De bout wordt korter|De voorspanning wordt groter|De grens is wrijvingscoëfficiënt × voorspanning. Vuil verlaagt de coëfficiënt van 0,23 naar 0,09.
`);
