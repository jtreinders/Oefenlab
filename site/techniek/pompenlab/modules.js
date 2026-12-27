import {pumpCalculations} from '../machines/rekenvragen.js';
import {range as R, choice as C, metric as M} from '../machines/gegevens.js';
import {centrifugal, gear, reciprocating, cavitation} from './model.js';
import {centrifugalView, gearView, pistonView, pumpChart, pulseChart} from './beeld.js';
import {questions} from './vragen.js';
import {oefenvragen} from './oefenvragen.js';
import {netbouw} from './netbouw.js';
import {stromingslessen} from './stromingslessen.js';

const rpm=R('n','Toerental','omw/min',1500,0,2400,50);
const resistance=R('k','Leidingweerstand','m/(m³/h)²',0.033,0.008,0.1,0.001);
const back=R('back','Tegendruk','bar overdruk',4,0,16,0.5);
const strokes=R('n','Slagfrequentie','slagen/min',80,0,180,5);
const pressureOverlay=['Geen','Druk','Snelheid'];
const pumpMetrics=r=>[M('Debiet',r.q,'m³/h'),M('Drukverschil',r.dp,'kPa'),M('Opvoerhoogte',r.head,'m'),M('Hydraulisch vermogen',r.power,'W',0),M('Rendement',r.efficiency*100,'%')];
function strokeModule(diaphragm) {
  return {
    id:diaphragm?'membraanpomp':'zuigerpomp',
    title:diaphragm?'Membraanpomp':'Zuigerpomp',
    summary:diaphragm?'Een flexibel membraan verandert het volume van een afgesloten pompkamer.':'Een kruk en drijfstang veranderen de draaibeweging in een heen-en-weergaande beweging.',
    inputs:[R('s','Slaglengte','mm',45,10,75,5),R('d',diaphragm?'Membraandiameter':'Zuigerdiameter','mm',62,25,100,1),strokes,back,
      ...(diaphragm?[C('fluid','Vloeistof',['Schoon water','Slijphoudende suspensie','Viskeuze olie','Corrosieve vloeistof'])]:[])],
    overlays:['Geen','Druk','Pulsatiegrafiek'],
    stapIds:diaphragm?['membraan-vullen','membraan-persen','membraan-materiaal']:['zuigslag','persslag','pulsaties'],
    steps:diaphragm?[
      ['Pompkamer vullen','De drijfstang trekt het midden van het membraan terug. Het kamervolume groeit, de zuigklep opent en vloeistof stroomt naar binnen.',0.25],
      ['Persslag','De drijfstang duwt het membraan weer naar voren. De zuigklep sluit. Vloeistof gaat langs de persklep naar de afvoer.',0.72],
      ['Vloeistof en materiaal','Het membraan scheidt de vloeistof van de aandrijving. Voor agressieve stoffen moeten membraan, kleppen en pomphuis bestand zijn tegen die stof. Voor slijphoudende suspensies moeten de kleppen ook de deeltjes kunnen doorlaten.',0.75]
    ]:[
      ['Zuigslag','Volg de drijfstang terwijl die de zuiger naar links trekt. Het volume neemt toe. Het drukverschil opent de zuigklep en houdt de persklep dicht.',0.25],
      ['Persslag','De zuiger rijdt naar rechts. De druk in de kamer stijgt en de persklep opent. De terugslagklep aan de zuigzijde sluit.',0.75],
      ['Pulsaties','Zet de weergave op Pulsatiegrafiek. De momentane volumestroom verschilt van het gemiddelde. Bij de dode punten staat de zuiger kort stil.',0.75,'Pulsatiegrafiek']
    ],
    model:(p,t)=>reciprocating(p,t,diaphragm),
    speed:p=>p.n/80*0.68,
    metrics:(r,p)=>[M('Slagvolume',r.volume,'mL'),M('Gemiddeld debiet',r.q,'L/min',2),M('Persdebiet nu',r.instant,'L/min',2),M('Hydraulisch vermogen',r.power,'W'),
      ...(diaphragm?[M('Keuzecheck',{'Schoon water':'Centrifugaalpomp bij groot continu debiet','Slijphoudende suspensie':'Membraan met ruime kleppen','Viskeuze olie':'Tandwielpomp bij kleine en schone volumestroom','Corrosieve vloeistof':'Membraan met geschikt contactmateriaal'}[p.fluid])]:[])],
    draw:(p,r,t,v)=>v.overlay==='Pulsatiegrafiek'?pulseChart(p,r,t,diaphragm):pistonView(p,r,t,v,diaphragm)
  };
}
export const modules = [
  {
    id:'centrifugaalpomp',title:'Centrifugaalpomp',
    summary:'Water komt axiaal in het waaieroog binnen. De draaiende waaier voert het radiaal naar het slakkenhuis.',
    inputs:[rpm,resistance,R('d','Waaierdiameter','mm',180,140,210,1),R('rho','Vloeistofdichtheid','kg/m³',998,800,1250),R('suction','Zuigdruk','kPa absoluut',100,20,180)],
    overlays:pressureOverlay,
    stapIds:['waaieroog','snelheid-druk','energie-toepassing'],
    steps:[
      ['Van het oog naar buiten','Bij het oog komt de vloeistof langs de as binnen. Tussen de waaierbladen beweegt ze naar de buitenrand.',0.2],
      ['Snelheid en druk','De waaier geeft energie aan de vloeistof. In het wijder wordende pomphuis neemt de gemiddelde snelheid plaatselijk af en kan de statische druk stijgen.',0.4,'Druk'],
      ['Energie en toepassing','De motor levert asvermogen. Een deel gaat door wrijving en stromingsverliezen verloren. De centrifugaalpomp past bij een continue, relatief grote volumestroom, bijvoorbeeld in een koelwaterkring.',0.7]
    ],
    model:p=>centrifugal(p),
    speed:p=>0.62*p.n/1500,
    metrics:(r,p)=>[...pumpMetrics(r),M('Persdruk volgens model',p.suction+r.dp,'kPa absoluut')],
    draw:centrifugalView
  },
  {
    id:'tandwielpomp',title:'Tandwielpomp',
    summary:'Twee tegengesteld draaiende tandwielen nemen vloeistof mee in de ruimtes tussen de tanden en de wand.',
    inputs:[rpm,R('v','Verdringingsvolume','cm³/omw',12,2,40),back,R('leak','Lekcoëfficiënt','L/(min·bar)',0.12,0,0.5,0.01)],
    overlays:pressureOverlay.slice(0,2),
    stapIds:['tandruimtes','buitenroutes','lekkage'],
    steps:[
      ['Vullen van tandruimtes','Aan de zuigzijde gaan tanden uit elkaar. Vloeistof vult de vrijgekomen ruimtes bij de wand.',0.1],
      ['Twee buitenroutes','De tanden sluiten in het midden op elkaar aan. De vloeistof wordt in de tandruimtes bovenlangs of onderlangs meegenomen en aan de perszijde verdrongen. De stippellijn toont de route schematisch; de kleine speling bij de wand is in de tekening vergroot.',0.4,'Druk'],
      ['Lekkage onder druk','Een hogere tegendruk drijft meer interne lekstroom terug door de kleine spelingen. Tandwielpompen komen vaak voor in smeer- en hydraulische oliekringen.',0.8]
    ],
    model:gear,
    speed:p=>0.52*p.n/1500,
    metrics:r=>[M('Netto debiet',r.q,'L/min',2),M('Theoretisch debiet',r.theoretical,'L/min',2),M('Interne teruglek',r.slip,'L/min',2),M('Hydraulisch vermogen',r.power,'W',0),M('Volumetrisch rendement',r.efficiency*100,'%')],
    draw:gearView
  },
  strokeModule(false),
  strokeModule(true),
  {
    id:'cavitatie',title:'Cavitatie',
    summary:'Verlaag de absolute zuigdruk of verwarm het water en volg wat er bij het waaieroog gebeurt.',
    inputs:[R('suction','Totale druk vóór zuigleiding','kPa absoluut',61,8,150),R('temp','Watertemperatuur','°C',60,5,90),rpm,R('k','Zuigleidingweerstand','m/(m³/h)²',0.018,0.001,0.075,0.001)],
    overlays:['Druk','Geen'],
    stapIds:['dampvorming','implosie','npsh'],
    steps:[
      ['Dampvorming','De druk daalt in de zuigleiding en bij het waaieroog. Onder de dampdruk verdampt plaatselijk vloeibaar water. De bellen bevatten waterdamp. Aangezogen lucht kan ook bellen geven, maar die ontstaan door lucht die van buiten binnenkomt en staan los van de dampdruk.',0.18,'Druk'],
      ['Implosie en schade','Verder naar buiten stijgt de druk. De damp condenseert en een bel klapt in. Dicht bij metaal kan dit putjes veroorzaken.',0.55],
      ['NPSH-marge','NPSH beschikbaar is de totale zuighoogte boven de dampdruk bij de pomp. Vergelijk met de vereiste NPSH. In de praktijk geeft de fabrikant NPSH₃ bij 3% afname in opvoerhoogte. Gebruik een extra marge.',0.8]
    ],
    model:cavitation,
    speed:p=>0.65*p.n/1500,
    metrics:r=>[M('Dampdruk water',r.vapor,'kPa absoluut'),M('Geschatte druk bij waaieroog',r.eye,'kPa absoluut'),M('NPSH beschikbaar',r.available,'m',2),M('NPSH-drempel in dit model',r.required,'m',2),M('Debiet',r.q,'m³/h'),M('Opvoerhoogte',r.head,'m'),M('Materiaalrisico',r.bulkBoiling?'Toevoer op of onder dampdruk':r.severity>0.45?'Kans op putvorming':r.severity?'Dampvorming':'Geen dampvorming in het model')],
    draw:centrifugalView
  },
  {
    id:'pompkarakteristieken',title:'Pompkarakteristieken',
    summary:'Het snijpunt van de pomp- en systeemkromme bepaalt het werkpunt.',
    inputs:[rpm,resistance,C('arrangement','Opstelling',['Eén pomp','Serie','Parallel'])],
    overlays:['Opvoerhoogte','Rendement','Vermogen','Pompdoorsnede'],
    stapIds:['werkpunt','weerstand-werkpunt','serie-parallel','werkpunt-pomp'],
    steps:[
      ['Werkpunt','De dalende lijn geeft de opvoerhoogte die de pomp levert. De stijgende lijn geeft de hoogte die de leiding vraagt. Beide waarden zijn gelijk bij het werkpunt.',0.1],
      ['Van lijn naar meting','Verhoog de leidingweerstand. De systeemkromme wordt steiler. Volg het werkpunt richting kleiner debiet.',0.3],
      ['Serie en parallel','In serie telt de opvoerhoogte bij gelijk debiet op. Parallel tellen de debieten bij gelijke opvoerhoogte op. Beide opstellingen krijgen door de leidingweerstand een nieuw werkpunt.',0.5],
      ['Van werkpunt naar pomp', 'Open de pompdoorsnede. In serie zie je één van beide pompen met het volledige debiet. Parallel zie je één pomp met de helft van het totale debiet.',0.7,'Pompdoorsnede']
    ],
    model:p=>centrifugal(p),
    speed:p=>0.62*p.n/1500,
    metrics:r=>[...pumpMetrics(r),M('Asvermogen',r.shaft,'W',0)],
    draw:(p,r,t,v)=>v.overlay==='Pompdoorsnede'
      ? centrifugalView(p, p.arrangement==='Parallel'?{...r,q:r.q/2}:r, t, {...v,overlay:'Geen'})
      : pumpChart(p,r,v)
  }
];
modules.forEach((module,index)=>{module.questions=questions[index];module.calculate=pumpCalculations[module.id];module.oefenen=oefenvragen[module.id];});

const onderzoek = {
  "centrifugaalpomp": {
    vraag: "Wat doet het debiet als de waaier sneller draait?",
    invoer: "n", uitvoer: "Debiet", punten: [700, 1000, 1300, 1600, 1900],
    constant: "De pomp, de waaierdiameter, de vloeistof en de leidingweerstand blijven gelijk.",
    tijd: 0.45, weergave: "Snelheid"
  },
  "cavitatie": {
    vraag: "Wat doet verwarmen van het water met de beschikbare zuighoogte boven de dampdruk?",
    invoer: "temp", uitvoer: "NPSH beschikbaar", punten: [10, 25, 40, 55, 70],
    constant: "Houd het toerental, de zuigdruk van 105 kPa absoluut en de zuigleiding gelijk. Vergelijk je meetreeks met de dampvorming in de doorsnede.",
    tijd: 0.8, weergave: "Druk", vast: {suction: 105}
  },
  "pompkarakteristieken": {
    vraag: "Hoe verandert het werkpunt als de weerstand van de leiding groter wordt?",
    invoer: "k", uitvoer: "Debiet", punten: [0.01, 0.02, 0.04, 0.06, 0.09],
    constant: "Gebruik één pomp op hetzelfde toerental. De pomp zelf blijft gelijk.",
    tijd: 0.5, weergave: "Opvoerhoogte"
  }
};
for (const module of modules) {
  if (onderzoek[module.id]) module.onderzoek = onderzoek[module.id];
}

modules.push(...stromingslessen, netbouw);
