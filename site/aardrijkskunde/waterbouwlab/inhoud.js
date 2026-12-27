import { newLock, lockAction, lockAt, soil, dike, pipeGrowth, newPolder, polderAt, polderTypes, polderLand, polderTool, lozers, newLozing, lozingAt } from './model.js';
import { lockView, dikeView, polderView, treatmentView, treatmentPosition, overviewView, polderTypesView, lozingView, delen } from './beeld.js';
import { levels } from './vragen.js';
export { levels };
// Een stap in `steps` is [titel, tekst, id]. De hulpteksten bij een id staan in uitleghulp.js.

const range = (id,label,value,min,max,step,unit,reset=false)=>({id,label,value,min,max,step,unit,reset});
const choice = (id,label,value,options,reset=false)=>({id,label,value,options,reset});

const shipTarget = (p, ship) => ship === 'chamber' ? 300 :
  (ship === 'start') === (p.direction === 'low') ? 83 : 517;
const approach = (value, target, step) => value + Math.sign(target-value) * Math.min(Math.abs(target-value),step);

function lockInit(p) {
  return {...newLock(p), shipX:shipTarget(p,'start'), lowGate:0, highGate:0, phase:0};
}

function lockReady(p,s) {
  return s.target !== null || s.shipX !== shipTarget(p,s.ship) ||
    s.lowGate !== Number(s.gate==='low') || s.highGate !== Number(s.gate==='high');
}

const lock = {
  id:'sluis',title:'Schutsluis · van peil naar peil',
  intro:'Breng het schip van laag naar hoog of andersom. Bedien de deuren en de schuiven. Een tijdstap verandert het peil over 45 modelseconden.',
  research:'Voorspel wat een groter peilverschil doet met de schuttijd. Test daarna of je met dubbel debiet de vultijd kunt halveren.',
  recap:'Een schip vaart een kolk in. Na het sluiten van de deur verandert het kolkpeil door instroom of uitstroom. De deur aan de andere kant gaat pas open bij gelijk peil.',
  limit:'Schematische kolk met vaste oppervlakte van 2.500 m². Echte zeesluizen zijn vaak veel groter. Debiet blijft constant tot de niveaus gelijk zijn. Zout, getij, scheepsverdringing en bewegende wateroppervlakken ontbreken.',
  fields:[
    choice('direction','Vaarrichting','low',[['low','Laag → hoog'],['high','Hoog → laag']],true),
    range('lift','Verschil buitenpeilen',3,1,6,.5,'m',true),
    range('flow','Debiet bij geopende schuif',16,4,36,2,'m³/s'),
  ],
  controls:[
    ['openLow','Open linkerdeur'],['openHigh','Open rechterdeur'],['close','Sluit deur'],
    ['sail','Vaar schip'],['fill','Vul kolk'],['empty','Laat kolk leeglopen'],
  ],
  steps:[
    ['Vaar naar de kolk','Een schutsluis verbindt twee wateren met een verschillend peil. Bij een zeesluis kan wisselen welk peil hoger is, door eb en vloed.','wb-invaren'],
    ['Sluit de deur en voorspel','Na het invaren sluit de deur aan de lage kant. De kolk staat nog laag. Kijk naar het peilverschil met rechts. Voorspel: welke kant stroomt het water op als je de rechter schuif opent? Gaat het schip dan omhoog of omlaag?','wb-deur-dicht'],
    ['Breng water in de kolk','De rechter schuif maakt een verbinding met de hoge kant. Water stroomt vanzelf van hoog naar laag, dus de kolk in. Het schip stijgt met het water. Volg de pijl in het onderwaterkanaal.','wb-vullen'],
    ['Open bij gelijk peil','De kolk en de rechterkant staan nu even hoog. Bij gelijke peilen is er geen netto stroming meer door die verbinding, ook als die open zou staan (in dit eenvoudige model). De schuif sluit en de rechterdeur kan open.','wb-gelijk'],
    ['Schut terug naar laag','Nu vaart het schip van hoog naar laag. Bij geopende linker schuif stroomt water van de hogere kolk naar de lagere linkerkant. Het schip zakt met het water. Welke deur mag pas open als de peilen weer gelijk zijn? De linkerdeur.','wb-terug'],
  ],
  init:lockInit,ready:lockReady,view:lockView,
  act(p,s,action) {
    if (s.shipX !== shipTarget(p,s.ship) || s.lowGate !== Number(s.gate==='low') || s.highGate !== Number(s.gate==='high')) {
      return {message:'Laat het schip of de deur eerst uitbewegen. Gebruik zo nodig Afspelen of Tijdstap.'};
    }
    const { message, ...change } = lockAction(p,s,action);
    const sim = {...s,...change};
    return {sim,message,play:lockReady(p,sim)};
  },
  tick(p,s,seconds) {
    const { message, ...next } = lockAt(p,{...s,message:''},seconds*45);
    const sim = {...next,
      shipX:approach(s.shipX,shipTarget(p,s.ship),150*seconds),
      lowGate:approach(s.lowGate,Number(s.gate==='low'),2.1*seconds),
      highGate:approach(s.highGate,Number(s.gate==='high'),2.1*seconds),
      phase:s.phase+seconds,
    };
    return {sim,message,done:!lockReady(p,sim)};
  },
  example(p,i) {
    if (i===4) {
      p.direction='high';
      return {...lockInit(p),ship:'chamber',shipX:300,level:p.lift*.62,target:'low',phase:.43};
    }
    return [
      {...lockInit(p),gate:'low',lowGate:1},
      {...lockInit(p),ship:'chamber',shipX:300},
      {...lockInit(p),ship:'chamber',shipX:300,level:p.lift*.62,target:'high',phase:.43},
      {...lockInit(p),ship:'end',shipX:517,level:p.lift,gate:'high',highGate:1},
    ][i];
  },
};

const levee = {
  id:'dijk',title:'Dijk · kwel langs de Lek',
  intro:'Rivierwater drukt tegen de dijk. Een deel kan door een zandlaag onder de dijk naar de landzijde stromen. Dat heet kwel. Een tijdstap duurt één modeluur.',
  research:'Zoek een situatie waarbij zand meekomen kan. Houd de rivierstand gelijk. Vergelijk een dieper scherm, een bredere dijk en een filter bij de uittrede.',
  recap:'Het peilverschil drijft grondwaterstroming aan. Bij piping stroomt er water onder de dijk door. Het neemt zand mee. Zo ontstaat een kanaaltje onder de dijk. In het model zie je het kanaaltje vanaf de uittrede terug naar de rivier groeien.',
  limit:'De rekenkern gebruikt één laag, een vaste laagdikte van 4 m en een gemiddeld verhang. De grens 0,12 is alleen voor de les. Ook de groeisnelheid van het kanaaltje en de maximale getoonde lengte zijn gekozen voor de les. Piping hangt in het echt ook af van korrelgrootte, lokale druk en laagopbouw.',
  fields:[
    range('river','Waterdiepte rivier bij de teen',4.5,2,7,.25,'m'),
    range('inside','Waterhoogte aan landzijde',.5,0,1.5,.1,'m'),
    range('width','Afstand van rivier tot uittrede',32,25,60,1,'m'),
    range('cutoff','Diepte kwelscherm',0,0,9,1,'m'),
    choice('soil','Zandlaag','coarse',Object.entries(soil).map(([id,s])=>[id,s.label])),
    choice('exit','Uittrede aan landzijde','open',[['open','Open zand'],['filter','Zandkerend filter']]),
  ],
  steps:[
    ['Bekijk de druk','De waterdruk neemt toe met de diepte. De blauwe driehoek toont waar het water harder drukt.','wb-druk'],
    ['Volg de kwel','Het water gaat langs een doorlatende laag naar de lage kant. Een langere weg verlaagt het gemiddelde verhang.','wb-kwel'],
    ['Zie het begin van zandtransport','Bij een open uittrede kan grondwater zand uittillen. In het echt is een zandmeevoerende wel een signaal om te onderzoeken.','wb-zand'],
    ['Rem de grondwaterstroming','Een scherm verlengt de stromingsweg. Een zandkerend filter houdt korrels tegen, terwijl water nog kan uitstromen.','wb-remmen'],
  ],
  init:()=>({phase:0,channelLength:0}),view:dikeView,
  tick(p,s,seconds){
    const speed=Math.min(.59,dike(p).discharge*1.35);
    return {sim:{phase:(s.phase+seconds*speed)%1,channelLength:pipeGrowth(p,s.channelLength,seconds)}};
  },
  example(p,i){
    p.river=[3,4,6,6][i];
    p.cutoff=i===3?8:0;
    p.exit=i===3?'filter':'open';
    return {phase:[0,.12,.32,.54][i],channelLength:i===2?10:0};
  },
};

const polder = {
  id:'polder',title:'Polder · Haarlemmermeer',
  intro:'Regen en kwel vullen het polderwater. Een gemaal slaat aan bij 5 cm boven het streefpeil en stopt bij 5 cm eronder. Een tijdstap is één uur.',
  research:'Zoek eerst een bui waarbij het gemaal het peil kan herstellen. Verhoog daarna alleen de regen. Wanneer blijft het peil stijgen met alle pompen aan?',
  recap:'Het gemaal verplaatst polderwater naar hoger boezemwater. Als toevoer langdurig groter is dan afvoer, loopt de waterstand op.',
  limit:'Het streefpeil ligt rond 6 m onder NAP, zoals gemiddeld in de Haarlemmermeer. De echte polder is veel groter (ongeveer 180 km²). Vast modelgebied van 2 km² met een constant deel van de regen dat direct bijdraagt aan de afvoer. Eén peil en één buffer, zonder bodemopslag, kanaalnetwerk, noodberging of wisselende boezemstand.',
  fields:[
    range('rain','Neerslag',4,0,12,.5,'mm/uur'),
    range('catchment','Fractie regen die snel toestroomt',.4,.1,.8,.05,''),
    range('seepage','Kwel',.15,0,1,.05,'m³/s'),
    range('target','Streefpeil',-6,-6.3,-5.7,.05,'m NAP'),
    range('pumps','Aantal beschikbare pompen',2,0,3,1,''),
    range('capacity','Capaciteit per pomp',.95,.35,1.5,.05,'m³/s'),
  ],
  steps:[
    ['Zoek het lage peil','In de Haarlemmermeer houden gemalen water op peil. De polder ligt lager dan het water waar het gemaal op loost.','wb-lage-peil'],
    ['Tel regen en kwel op','Een deel van de regen komt snel in het water. Kwel komt van onderen. Zolang de afvoer lager is, stijgt het peil.','wb-optellen'],
    ['Laat het gemaal aanslaan','Bij de bovengrens gaan de beschikbare pompen aan. Als hun gezamenlijke debiet groter is dan de toevoer, daalt het polderpeil.','wb-aanslaan'],
    ['Vergelijk een zwaardere bui','Bij veel regen kan zelfs met draaiende pompen de toevoer groter blijven. Het verschil tussen in en uit maakt de stijging zichtbaar.','wb-zware-bui'],
  ],
  init:newPolder,view:polderView,onInput:(p,s)=>polderAt(p,s,0),ready:(_p,s)=>s.hours<24,
  tick(p,s,seconds) {
    const next=polderAt(p,s,Math.min(seconds,24-s.hours));
    return {sim:next,done:next.hours>=24};
  },
  example(p,i){
    if(i===3)p.rain=12;
    return polderAt(p,newPolder(),[0,2,7,24][i]);
  },
};

const types = {
  id:'soorten',title:'Soorten polders · de bodem zakt',
  intro:'Er zijn drie soorten polders. Kies er een en laat de tijd lopen. Kijk wat er met de hoogte van het land gebeurt. Een tijdstap is 50 jaar.',
  research:'Welke polder zakt het meest? Zet daarna bij de veenpolder het waterpeil vanaf nu hoog. Wat verandert er tot 2100?',
  recap:'Een veenpolder is ontgonnen veen en zakt nog steeds. Een droogmakerij is een leeggepompt meer en ligt het diepst. Een zeekleipolder is bedijkte klei en ligt het hoogst.',
  limit:'Afgeronde lesmodellen, geen echte polders. Veen daalt nu gemiddeld ongeveer 8 mm per jaar, met grote verschillen. Dat een hoog peil de daling halveert, is een aanname. De stijging van het water buiten na 2025 is gekozen, niet voorspeld.',
  fields:[
    choice('soort','Soort polder','veen',Object.entries(polderTypes).map(([id,{naam}])=>[id,naam]),true),
    {...choice('peil','Waterpeil in de sloten vanaf nu','laag',[['laag','Laag: droog land, goed voor zware machines'],['hoog','Hoog: nat land, het veen blijft langer goed']]),show:p=>p.soort==='veen'},
  ],
  steps:[
    ['Veenpolder: van hoog naar laag','Rond het jaar 1000 lag het veen hoger dan de rivier. Boeren groeven sloten. Het water liep weg en er kwam lucht bij het veen.','wb-veen-hoog'],
    ['Het veen zakt','Veen bestaat uit plantenresten. In de lucht verteren ze en komt CO₂ vrij. Het droge veen klinkt ook in. Het land komt lager te liggen dan het water. Eerst pompten windmolens, nu gemalen.','wb-veen-zakt'],
    ['Droogmakerij: een leeg meer','Mensen legden een ringdijk en een ringvaart om een meer. Molens pompten het leeg. De bodem van het meer werd land. Daarom ligt een droogmakerij diep.','wb-droogmakerij'],
    ['Zeekleipolder: land van de zee','De zee legde klei neer. Was dat hoog genoeg, dan kwam er een dijk omheen. Klei zakt weinig. Daarom ligt deze polder hoger dan de andere twee.','wb-zeeklei'],
  ],
  detail:(p,s)=>{
    const { land, sea, lake } = polderLand(p,s.year), tool = polderTool(p,s.year);
    if (lake) return null;
    const werk = {sluisje:'sluis',windmolen:'molen',gemaal:'gemaal'}[tool];
    return {module:'lozen',knop:`Kijk in ${{sluis:'het sluisje',molen:'de windmolen',gemaal:'het gemaal'}[werk]}`,p:{werk,buiten:Math.max(-.5,Math.min(3,Math.round((sea-land+.4)*10)/10))}};
  },
  init:p=>({year:polderTypes[p.soort].start}),view:polderTypesView,ready:(_p,s)=>s.year<2100,
  tick(_p,s,seconds){ const year=Math.min(2100,s.year+seconds*50); return {sim:{year},done:year>=2100}; },
  example(p,i){ p.soort=['veen','veen','droog','klei'][i]; return {year:[1000,2025,2025,2025][i]}; },
};

const lozen = {
  id:'lozen',title:'Hoe gaat het water weg?',
  intro:'Kijk van opzij in de dijk. Laat de tijd lopen en verander het water buiten. Een tijdstap is één uur.',
  research:'Zet het water buiten steeds hoger. Welk werktuig houdt het langst vol? En wat gebeurt er bij het sluisje als het eb wordt?',
  recap:'Een sluisje werkt alleen als het water buiten lager staat. Een scheprad tilt water een klein stuk omhoog, als het waait. Een pomp kan altijd en veel hoger, maar kost energie.',
  limit:'Lesmodel. De hoogtes, de regen en de snelheden zijn gekozen. Eb en vloed zijn alleen bij het sluisje te zien, met een verschil van 2 meter. Eén scheprad tilt water in het echt ongeveer anderhalve meter op. Voor diepe meren stonden daarom meer molens achter elkaar.',
  fields:[
    choice('werk','Werktuig','sluis',Object.entries(lozers),true),
    range('buiten','Gemiddeld water buiten, boven de normale sloot',.4,-.5,3,.1,'m'),
    range('regen','Regen en kwel',2,0,8,.5,'cm per uur'),
    {...range('wind','Wind',5,0,10,1,'(0 = windstil, 10 = storm)'),show:p=>p.werk==='molen'},
    {...choice('pomp','Pomp','aan',[['aan','aan'],['uit','uit']]),show:p=>p.werk==='gemaal'},
  ],
  steps:[
    ['Eb: de klep gaat open','Buiten staat het water lager dan in de sloot. Het water in de sloot duwt de klep open en stroomt vanzelf weg.','wb-eb'],
    ['Vloed: de klep gaat dicht','Nu staat het water buiten hoger. Dat water drukt de klep dicht. Zo loopt de polder niet vol. Zakt het land te diep, dan gaat de klep bijna nooit meer open.','wb-vloed'],
    ['Het scheprad tilt water op','De wieken draaien het scheprad. De schoepen duwen het water langs de ronde bodem omhoog. Het rad kan het water maar een klein stuk optillen.','wb-scheprad'],
    ['De pomp in een gemaal','Een motor draait het pompwiel snel rond. Het water komt in het midden binnen en wordt naar de rand geslingerd. Daar gaat het de buis in, over de dijk. De klep houdt het buitenwater tegen als de pomp stopt.','wb-pomp'],
  ],
  detail:()=>({module:'soorten',knop:'Terug naar de polder'}),
  init:newLozing,view:lozingView,
  tick(p,s,seconds){ return {sim:lozingAt(p,s,seconds)}; },
  example(p,i){ Object.assign(p,[{werk:'sluis',buiten:.4},{werk:'sluis',buiten:.4},{werk:'molen',buiten:1.2,wind:6},{werk:'gemaal',buiten:2.6}][i]); return {...newLozing(),...[{t:6.2,peil:.3,weg:3},{t:0,peil:.3},{peil:.1,hoek:20,weg:2},{peil:.1,hoek:15,weg:2}][i]}; },
};

const wastewater = {
  id:'zuivering',title:'Verdieping · afvalwaterzuivering',
  intro:'Volg afvalwater door vier zuiveringsstappen zoals bij een Nederlandse rioolwaterzuivering. De stapgrootte is één modeluur.',
  research:'Verdubbel het debiet en houd de vracht per liter gelijk. Wat gebeurt met de tijd voor beluchting? Onderzoek of extra lucht de uitstroom verbetert.',
  recap:'Een rooster houdt grof vuil tegen. Bij bezinking zakken deeltjes. In de beluchting breken micro-organismen organisch materiaal af. Na bezinking gaat een deel van het slib terug.',
  limit:'De waarden zijn gekozen voor de les. We rekenen met één organische vracht, vaste tankvolumes en een vereenvoudigde afbraak. Ziekteverwekkers, stikstof, fosfaat en microverontreinigingen ontbreken. Effluent is geen drinkwater.',
  fields:[
    range('flow','Instroomdebiet',700,350,1700,50,'m³/uur',true),
    range('concentration','Organische stof in instroom',390,100,800,10,'mg/L'),
    range('air','Luchttoevoer (verhouding)',1,0,1.5,.1,'×'),
  ],
  steps:[
    ['Vang grof vuil af','Een rooster haalt bijvoorbeeld doekjes uit het water. Het voorkomt dat grof vuil de volgende installatieonderdelen verstopt.','wb-rooster'],
    ['Laat deeltjes bezinken','In de voorbezinktank stroomt het water rustig. Zwaarder materiaal zakt en wordt als slib afgevoerd.','wb-bezinken'],
    ['Geef micro-organismen lucht','In de beluchting verbruiken micro-organismen zuurstof bij het afbreken van organische stoffen. Veel water in korte tijd betekent minder verblijftijd.','wb-beluchting'],
    ['Scheid water en actief slib','In de nabezinking zakken vlokken naar de bodem. Een deel gaat als actief slib terug. Het behandelde water heet effluent.','wb-slib'],
  ],
  init:()=>({elapsed:0}),view:treatmentView,ready:(p,s)=>treatmentPosition(p,s.elapsed).index<4,
  tick(p,s,seconds){
    const { end } = treatmentPosition(p,s.elapsed);
    const elapsed=Math.min(end,s.elapsed+seconds);
    return {sim:{elapsed},done:elapsed>=end};
  },
  example(p,i){
    return {elapsed:[.08,.2+420/p.flow,.2+2300/p.flow,.2+5850/p.flow][i]};
  },
};

const overview = {
  id:'overzicht',title:'Waarom loopt Nederland niet onder? · start hier',
  intro:'Een groot deel van Nederland ligt onder zeeniveau. Bekijk de doorsnede van zee tot rivier. Kies een onderdeel om te zien wat het doet.',
  research:'Zoek alle delen die onder de stippellijn van NAP liggen. Welke delen houden het water tegen? Welk deel brengt water omhoog?',
  recap:'Duinen en dijken houden zee en rivier tegen. Gemalen pompen water uit de lage polders naar de hogere boezem. Daarna kan het naar rivier of zee.',
  limit:'Schematische doorsnede. De hoogtes zijn voorbeelden; elke polder en dijk is anders. De breedte is niet op schaal.',
  fields:[choice('deel','Bekijk een onderdeel','polder',Object.entries(delen).map(([id,[naam]])=>[id,naam]))],
  steps:[
    ['Nederland ligt laag','De stippellijn is NAP: de nullijn voor hoogtes in Nederland. De zee staat gemiddeld rond NAP. Veel polders liggen eronder.','wb-laag'],
    ['Water tegenhouden','Aan de kust houden duinen de zee tegen. Langs rivieren liggen dijken. Bij hoog water staat de rivier hoger dan het land.','wb-tegenhouden'],
    ['Water wegpompen','In een polder komt water bij door regen en kwel. Het stroomt niet vanzelf omhoog. Een gemaal pompt het naar de boezem.','wb-wegpompen'],
    ['Verder onderzoeken','Kies daarna Schutsluis, Dijk of Polder. Daar bedien je zelf een sluis, onderzoek je kwel en houd je het polderpeil op orde.','wb-verder'],
  ],
  init:()=>({}),view:overviewView,
  example(_p,i){ return {focus:['polder','dijk','gemaal',''][i]}; },
};

export const modules = [overview,lock,levee,polder,types,lozen,wastewater];
