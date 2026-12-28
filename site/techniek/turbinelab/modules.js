import {phaseExchanger} from './fasewisselaar.js';
import {rankineLesson} from './rankinedetail.js';
import {gasproceslessen} from './gasproceslessen.js';
import {wkkModule} from './wkk.js';
import {turbineCalculations} from '../machines/rekenvragen.js';
import {range as R,choice as C,metric as M} from '../machines/gegevens.js';
import {steam,brayton,propulsion,water,plant} from './model.js';
import {steamView,gasView,waterView,cycleChart,plantView} from './beeld.js';
import {schoepView} from './schoepbeeld.js';
import {raketlessen} from './raketles.js';
import {questions} from './vragen.js';
import {oefenvragen} from './oefenvragen.js';

const ratio=R('ratio','Drukverhouding','',9,3,18,0.5);
const cycle=C('cycle','Kringloopmodel',['Werkelijk','Ideaal']);
const ambient=R('ambient','Omgevingstemperatuur','°C',15,-25,40);
const ambientPressure=R('ambientPressure','Omgevingsdruk','kPa absoluut',101,55,105);
const air=R('flow','Luchtmassastroom totaal','kg/s',75,0,180);
const fuel=R('fuel','Brandstof per kg kernlucht','g/kg',21,0,32);
const speed=R('speed','Vliegsnelheid','m/s',95,0,260);
const locations={
  'Bergreservoir':{head:320,flow:5},
  'Stuwdam':{head:75,flow:16},
  'Riviercentrale':{head:8,flow:40}
};
const waterMetrics=r=>[M('Doorstromend debiet',r.flow,'m³/s',2),M('Hydraulisch vermogen',r.hydraulic,'kW'),M('Mechanisch vermogen',r.mechanical,'kW'),M('Rendement in dit model',100*r.efficiency,'%')];
const schoepen=(p,t,v)=>v.overlay==='Compressorschoepen'?schoepView('compressor',t,v,p.flow>0):v.overlay==='Turbineschoepen'?schoepView('reactie',t,v,p.flow>0):null;
function aircraft(propeller) {
  return {
    id:propeller?'turboprop':'straalmotor',title:propeller?'Turboprop':'Straalmotor',
    summary:propeller?'De gasturbine levert asvermogen aan de propeller via een reductiekast.':'Een turbojet versnelt vooral de kernlucht. De turbofan versnelt daarnaast een grotere massa bypasslucht.',
    inputs:[...(propeller?[]:[C('type','Motortype',['Turbojet','Turbofan']),R('bypass','Bypassverhouding','kg/kg',5,0,12,0.5)]),air,fuel,ambient,ambientPressure,speed],
    overlays:['Geen','Temperatuur','Compressorschoepen','Turbineschoepen'],
    stapIds:propeller?['prop-aandrijving','prop-reductiekast','prop-bijdragen']:['jet-kern','jet-bypass','jet-stuwkracht'],
    steps:propeller?[
      ['Aandrijfvermogen','Na de compressie en verbranding zet gas uit in de turbine. Een deel van het turbinevermogen gaat naar de compressor. Een aparte vermogenturbine drijft via een as de reductiekast aan.',0.2],
      ['Reductiekast en propeller','De reductiekast verlaagt het toerental en verhoogt het beschikbare koppel aan de propelleras. De propeller versnelt een grote hoeveelheid omgevingslucht.',0.52],
      ['Twee bijdragen','De propeller levert het grootste deel van de stuwkracht. De uitlaatstroom kan ook een kleinere bijdrage leveren. Meet beide bij verschillende vliegsnelheden.',0.85]
    ]:[
      ['Kernstroom','Compressor, verbrandingskamer en turbine verwerken de kernstroom. Het gas stroomt bij hoge snelheid uit het mondstuk.',0.2],
      ['Bypass','De fan duwt lucht om de motorkern heen. Bij een hogere bypassverhouding gaat een groter deel van de inlaatlucht via dat kanaal.',0.55],
      ['Stuwkracht','Bij gelijke uitlaat- en omgevingsdruk volgt stuwkracht uit de verandering in impuls per seconde. Wissel van motortype en vergelijk de uitstroomsnelheden.',0.88]
    ],
    model:p=>propulsion(p,propeller),speed:p=>p.flow/130,
    metrics:r=>[M('Kernlucht',r.core,'kg/s'),M('Dichtheid inlaatlucht',r.rho,'kg/m³',2),M('Brandstof',r.fuel,'kg/s',2),M('Uitlaatsnelheid kern',r.coreExit,'m/s'),
      M(propeller?'Stuwkracht propeller':'Stuwkracht bypass',r.secondaryThrust/1000,'kN',2),M('Totale stuwkracht',r.thrust/1000,'kN',2),
      ...(propeller?[M('Luchtvermogen propeller',r.propPower/1000,'kW')]:[M('Uitlaatsnelheid bypass',r.secondaryExit,'m/s')]),
      M('Chemisch vermogen',r.thermal/1000,'kW')],
    draw:(p,r,t,v)=>schoepen(p,t,v)??gasView(p,r,t,v,propeller?'prop':'jet')
  };
}
export const modules = [
  {
    id:'stoomturbine',title:'Stoomturbine',
    summary:'Stoom zet uit over vier trappen. Leidschoepen richten de stoom op de rotor, die asvermogen levert.',
    inputs:[C('type','Trappenprincipe',['Impuls','Reactie']),R('inlet','Inlaatdruk','bar absoluut',18,6,36,0.5),R('outlet','Uitlaatdruk','bar absoluut',2,1.1,5,0.1),R('temp','Inlaattemperatuur','°C',490,440,620,5),R('flow','Stoommassastroom','kg/s',18,0,36)],
    overlays:['Geen','Druk','Temperatuur','Schoepen'],
    stapIds:['stoom-inlaat','impuls-reactie','schoep-driehoek','stoom-generator'],
    steps:[
      ['Inlaat en uitlaat','De inlaat voert warme stoom aan onder hoge druk. De doorsnede wordt ruimer per trap, omdat de stoom bij expansie meer ruimte inneemt. De stoom passeert de schoepkanalen rond de as en verlaat de behuizing via de uitlaat; de massieve aandrijfas voert zelf geen stoom.',0.2,'Druk'],
      ['Impuls en reactie','In een impulstrap valt de druk vooral over de vaste leidschoepen. In een reactietrap zet stoom ook verder uit in de rotorkanalen. Bij beide ontwerpen verandert de impuls van de stoom.',0.6],
      ['Kijken langs de schoepen','Hier zijn de schoepen van één trap uitgerold tot een plat vlak. De vaste leidschoepen buigen de stoom en maken hem sneller. De draaiende schoepen buigen de stoom weer terug. Daardoor duwt de stoom de rotor vooruit. Wissel van trappenprincipe en vergelijk de vorm.',0.75,'Schoepen'],
      ['Naar de generator','Het stromende gas levert koppel op de rotor. De aandrijfas brengt het vermogen naar de generator. De stoom verlaat de laatste trap met een lagere temperatuur en druk.',0.9,'Temperatuur']
    ],
    model:steam,speed:p=>p.flow/24,
    metrics:r=>[M('Temperatuur uitlaat',r.temperatures.at(-1)-273.15,'°C'),M('Uitlaatdruk',r.pressures.at(-1),'bar absoluut',2),M('Asvermogen',r.power,'kW',0),M('Elektrisch vermogen',r.electric,'kW',0)],
    draw:(p,r,t,v)=>v.overlay==='Schoepen'?schoepView(p.type==='Reactie'?'reactie':'impuls',t,v,p.flow>0):steamView(p,r,t,v)
  },
  {
    id:'gasturbine',title:'Gasturbine',
    summary:'De turbine drijft de compressor aan via dezelfde as. Het overblijvende vermogen is voor de generator.',
    inputs:[ambient,R('hot','Inlaattemperatuur turbine','°C',1150,940,1400,10),ratio,R('flow','Luchtmassastroom','kg/s',48,0,100),cycle],
    overlays:['Geen','Temperatuur','Compressorschoepen','Turbineschoepen','T-s-diagram'],
    stapIds:['gas-verbranding','schoep-compressor','turbine-as','brayton'],
    steps:[
      ['Compressor en verbranding','De compressor verhoogt de lucht­druk. In de verbrandingskamer wordt energie toegevoegd bij ongeveer constante druk.',0.2,'Temperatuur'],
      ['Schoepen in de compressor','Een compressor werkt andersom dan een turbine. De as drijft hier de draaiende schoepen aan. Die geven de lucht snelheid en energie. De vaste schoepen erachter remmen de lucht af. Daarbij stijgt de druk. Eén trap geeft maar een klein beetje druk, dus zitten er veel achter elkaar.',0.35,'Compressorschoepen'],
      ['Turbine en as','De turbine onttrekt arbeid aan de hete gassen. Trek het compressorvermogen af van het turbinevermogen om het netto asvermogen te vinden.',0.5],
      ['Braytoncyclus','In het ideale T-s-diagram zijn compressie en expansie isentropisch. Bij werkelijke trappen groeit de entropie tijdens die veranderingen. Het diagram verbindt berekende toestandspunten.',0.7,'T-s-diagram']
    ],
    model:brayton,speed:p=>p.flow/75,
    metrics:r=>[M('Compressorvermogen',r.compressor,'kW',0),M('Turbinevermogen',r.turbine,'kW',0),M('Netto asvermogen',r.net,'kW',0),M('Toegevoerde warmte',r.input,'kW',0),M('Rendement',r.efficiency*100,'%')],
    draw:(p,r,t,v)=>v.overlay==='T-s-diagram'?cycleChart(r):schoepen(p,t,v)??gasView(p,r,t,v)
  },
  aircraft(false),
  aircraft(true),
  {
    id:'waterturbines',title:'Waterturbines',
    summary:'Kies Pelton, Francis of Kaplan en vergelijk hun stromingsrichting, schoepen en geschikte vervalhoogte.',
    inputs:[C('site','Locatie',['Eigen instellingen',...Object.keys(locations)]),C('type','Turbinetype',['Pelton','Francis','Kaplan']),R('head','Vervalhoogte','m',80,3,500),R('flow','Beschikbaar debiet','m³/s',6,0,50,0.1),R('blade','Schoepopening of stand','%',100,15,100),R('load','Belasting','%',85,0,100)],
    overlays:['Geen'],
    stapIds:['pelton','francis','kaplan'],
    steps:[
      ['Pelton','Een straalpijp zet druk om in snelheid. De vrije waterstraal raakt de dubbele bakjes en wordt afgebogen. Het water valt daarna naar de bodemafvoer. Pelton past bij groot verval en relatief klein debiet.',0.25,undefined,{type:'Pelton',head:260}],
      ['Francis','Het spiraalhuis verdeelt water rondom de loper. De twee zijkanten in de doorsnede horen bij dezelfde ringvormige toevoer. Het stroomt ongeveer radiaal naar binnen en axiaal weg via de zuigbuis. Francis past bij middelgroot verval.',0.55,undefined,{type:'Francis',head:75}],
      ['Kaplan','Water stroomt langs de as door de propellervormige loper, niet door de as zelf. Beide zichtbare kanten zijn één ringvormig waterkanaal. Verstelbare schoepen verbeteren de werking bij wisselend debiet. Kaplan past bij klein verval en groot debiet.',0.8,undefined,{type:'Kaplan',head:12}]
    ],
    change:(p,id)=>{
      if(id==='site'&&locations[p.site]) {Object.assign(p,locations[p.site]);return true;}
      if((id==='head'||id==='flow')&&p.site!=='Eigen instellingen'){p.site='Eigen instellingen';return true;}
      return false;
    },
    model:water,speed:(p,r)=>r.flow?0.36+0.36*(1-p.load/100):0,
    metrics:(r,p)=>[...waterMetrics(r),...(locations[p.site]?[M('Keuze bij dit verval',r.fit>=0.8?'Passend':r.fit>=0.45?'Vergelijk met een ander type':'Zoek een ander type')]:[])],draw:waterView
  },
  {
    id:'centrales',title:'Turbinecentrales en energiecycli',
    summary:'Vergelijk vier centrales met hetzelfde ingangsvermogen. Volg de energie en kies tussen ideale en werkelijke modellen.',
    inputs:[C('type','Type centrale',['Stoomcentrale','Gasturbinecentrale','Combinatiecentrale','Waterkrachtcentrale']),cycle,ratio,R('input','Ingangsvermogen','MW',100,0,300,5)],
    overlays:['Installatie','Sankey','T-s-diagram'],
    overlayOptions:p=>['Installatie','Sankey',...(p.type==='Waterkrachtcentrale'?[]:p.type==='Combinatiecentrale'?['Brayton T-s','Rankine T-s']:['T-s-diagram'])],
    stapIds:['centrale-rankine','afgassen','ideaal-werkelijk'],
    steps:[
      ['Stoomcentrale en Rankine','Ketelwarmte verdampt het water. De turbine levert arbeid en de condensor voert warmte af. De voedingspomp brengt het vloeibare water terug op keteldruk.',0.18],
      ['Afgassen benutten','De gasturbine levert al vermogen. De hete uitlaatgassen verwarmen in een combinatiecentrale een tweede kringloop met stoom. Daardoor kan meer van dezelfde warmte in elektriciteit worden omgezet.',0.4,'Sankey',{type:'Combinatiecentrale'}],
      ['Ideaal en werkelijk','Wissel tussen ideaal en werkelijk. De modellen gebruiken verschillende uitlaatenthalpie of traprendementen. Ook de ideale warmtekringloop blijft een deel van de warmte afvoeren.',0.7,'T-s-diagram']
    ],
    model:plant,speed:p=>p.input/130,
    metrics:(r,p)=>[M('Ingangsvermogen',r.input,'MW'),M('Elektriciteit',r.electrical,'MW'),M('Warmte en overige verliezen',r.loss,'MW'),M('Netto rendement',r.efficiency*100,'%'),
      ...(p.type==='Combinatiecentrale'?[M('Elektriciteit uit gasturbine',r.input*r.gas.efficiency,'MW'),M('Elektriciteit uit stoomturbine',r.electrical-r.input*r.gas.efficiency,'MW')]:[])],
    draw:plantView
  }
];
modules.forEach((module,index)=>{module.questions=questions[index];module.calculate=turbineCalculations[module.id];module.oefenen=oefenvragen[module.id];});

modules.push(wkkModule, ...gasproceslessen, phaseExchanger, rankineLesson, ...raketlessen);

const onderzoek = {
  "stoomturbine": {
    vraag: "Hoe verandert het elektrisch vermogen als er per seconde meer stoom door de turbine gaat?",
    invoer: "flow", uitvoer: "Elektrisch vermogen", punten: [6, 12, 18, 24, 30],
    constant: "Houd de inlaatdruk, uitlaatdruk en inlaattemperatuur gelijk.",
    tijd: 0.4
  },
  "wkk": {
    vraag: "Reageert de afgegeven warmte steeds even sterk als de warmtevraag groter wordt?",
    invoer: "vraag", uitvoer: "Afgenomen warmte", punten: [4, 12, 24, 40, 60],
    constant: "Gebruik dezelfde turbinebelasting en een schone warmtewisselaar. Houd de retourtemperatuur gelijk.",
    tijd: 0.8, weergave: "Doorsnede"
  }
};
for (const module of modules) {
  if (onderzoek[module.id]) module.onderzoek = onderzoek[module.id];
}
