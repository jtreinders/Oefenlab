import {text} from '../machines/beeld.js';
import {airCalculations} from '../machines/rekenvragen.js';
import {range as R, choice as C, metric as M} from '../machines/gegevens.js';
import {compressor,treatment,cylinder,valve,vacuum,objects,faults,diagnoseMotion} from './model.js';
import {compressorView,treatmentView,cylinderView,valveView,vacuumView} from './beeld.js';
import {builder} from './schakeling.js';
import {questions} from './vragen.js';
import {oefenvragen} from './oefenvragen.js';

const supply=R('supply','Toevoerdruk','bar overdruk',6,0,10,0.1);
const pressure=R('pressure','Luchtdruk','bar overdruk',6,0,10,0.1);
const cylinderTypes=['Dubbelwerkend','Enkelwerkend','Met einddemping'];
const diagnosticParams={type:'Dubbelwerkend',direction:'Uitschuiven',pressure:6,d:50,load:150,q:90,stroke:270};
export const modules = [
  {
    id:'compressor',title:'Compressor',
    summary:'Een compressor verkleint het volume van ingesloten lucht en verhoogt zo de druk en temperatuur.',
    inputs:[C('type','Compressortype',['Zuigercompressor','Schroefcompressor']),R('n','Toerental','omw/min',950,0,2200,50),pressure,R('temp','Temperatuur inlaatlucht','°C',20,0,40)],
    overlays:['Geen','Temperatuur'],
    stapIds:['aanzuigen','comprimeren','afvoeren'],
    steps:[
      ['Aanzuigen','Tijdens de aanzuigfase neemt het beschikbare kamervolume toe. De zuigercompressor krijgt lucht via een inlaatklep. Bij de schroefcompressor vullen de ruimtes tussen de rotoren zich aan de inlaatzijde.',0.36],
      ['Comprimeren','De kamer vernauwt terwijl de lucht opgesloten zit. Druk en temperatuur stijgen. In de cilinder bewegen de zuiger en drijfstang, tussen de schroefrotoren schuift de kamer naar de perszijde en wordt daar korter.',0.72,'Temperatuur'],
      ['Afvoeren','Aan het einde opent een klep of bereikt de kamer een perspoort. Vergelijk liters aangezogen lucht met liters aan de perszijde. Dezelfde luchtmassa neemt daar minder ruimte in.',0.92]
    ],
    model:compressor,
    speed:p=>p.n/950*0.48,
    metrics:r=>[M('Fase',r.state),M('Kamerdruk',r.pressure,'bar absoluut',2),M('Kamervolume',r.volume,'L',3),M('Gastemperatuur',r.temperature,'°C'),M('Aangezogen vrije lucht',r.intake,'L/min')],
    draw:compressorView
  },
  {
    id:'persluchtbehandeling',title:'Persluchtbehandeling',
    summary:'Filter vuil uit de lucht, verwijder vocht, buffer de toevoer en stel de werkdruk in.',
    inputs:[supply,R('set','Regelaarinstelling','bar overdruk',5,0,8,0.1),R('use','Verbruik','L/min vrije lucht',280,0,600,10),R('leak','Lekkage','L/min vrije lucht',0,0,200,5),R('dirt','Filtervervuiling','%',12,0,100),R('wet','Vochtindex bij inlaat','%',75,0,100),C('dryer','Droger',['Aan','Uit']),C('application','Toepassing',['Verfspuitlijn','Nevelgesmeerde luchtmotor'])],
    overlays:['Geen','Druk'],
    stapIds:['filter-afscheider','reservoir-regelaar','werkvloer'],
    steps:[
      ['Filter en afscheider','Het filter houdt vaste deeltjes tegen. Een waterafscheider verwijdert vloeibare druppels. Een droger verlaagt ook het gehalte aan waterdamp.',0.1],
      ['Reservoir en regelaar','Het reservoir buffert vraagpieken. De drukregelaar verlaagt de druk. Als de toevoerdruk te laag is of het filter verstopt raakt, zakt de werkdruk onder de instelling.',0.5,'Druk'],
      ['Gebruik op de werkvloer','In een verfspuitlijn zijn water en olie vaak ongewenst. Gebruik een olienevelaar alleen als een onderdeel verderop in de leiding volgens de fabrikant smering met nevel nodig heeft.',0.8,undefined,{application:'Nevelgesmeerde luchtmotor'}]
    ],
    model:treatment,
    speed:p=>(p.use+p.leak)/600,
    metrics:(r,p)=>[M('Olienevelaar',p.application==='Nevelgesmeerde luchtmotor'?'Aanwezig bij verbruiker':'Weggelaten bij verfspuiten'),M('Beschikbare werkdruk',r.pressure,'bar overdruk',2),M('Totale vraag',r.q,'L/min vrije lucht'),M('Vochtindex na behandeling',r.moisture,'%'),M('Ideale leeglooptijd tot omgevingsdruk',r.buffer,'s')],
    draw:treatmentView
  },
  {
    id:'cilinders',title:'Pneumatische cilinders',
    summary:'Luchtdruk op de zuiger geeft kracht. De instromende lucht bepaalt mede hoe snel de zuiger beweegt.',
    inputs:[C('type','Cilindertype',cylinderTypes),C('direction','Beweging',['Uitschuiven','Inschuiven']),pressure,R('d','Zuigerdiameter','mm',50,20,100),R('load','Tegenwerkende belasting','N',150,0,2000,25),R('q','Volumestroom in de kamer','L/min',48,0,120),R('stroke','Slaglengte','mm',300,50,500,10)],
    overlays:['Geen','Druk'],
    stapIds:['cilinder-soorten','twee-oppervlakken','einddemping'],
    steps:[
      ['Enkelwerkend en dubbelwerkend','Een enkelwerkende cilinder krijgt lucht aan één kant en keert terug met een veer. De veerkamer kan lucht aanzuigen en uitblazen via een ontluchting. Een dubbelwerkende cilinder gebruikt perslucht voor beide richtingen: terwijl de ene kamer wordt gevuld, loopt de andere leeg.',0.12,undefined,{type:'Enkelwerkend',load:50}],
      ['Twee werkzame oppervlakken','Aan de stangkant neemt de stang oppervlak in. Bij gelijke druk is de intrekkracht kleiner. Bij gelijke volumestroom in de kamer kan de snelheid daar juist groter zijn.',0.3,'Druk'],
      ['Einddemping','Met einddemping wordt lucht vlak voor de eindstand afgeremd via een nauwere uitlaat. Zo komt de zuiger zachter tot stilstand.',0.8,undefined,{type:'Met einddemping'}]
    ],
    model:cylinder,
    speed:()=>1,
    resetOnInput:true,
    metrics:r=>[M('Zuigeroppervlak',r.area,'cm²',2),M('Ringoppervlak',r.annulus,'cm²',2),M('Beschikbare kracht',r.force,'N'),M('Netto krachtreserve',r.net,'N'),M('Snelheid',r.speed,'m/s',2),M('Positie vanaf ingeschoven stand',r.position,'mm')],
    draw:cylinderView
  },
  {
    id:'ventielen',title:'Pneumatische ventielen',
    summary:'Verschuif de schuif of keer het drukverschil om. Volg de actieve verbindingen en vergelijk ze met het symbool.',
    inputs:[C('type','Ventieltype',['2/2 (NC)','3/2 (NC)','5/2','5/3 (gesloten midden)','Terugslag','Smoor','Smoor-terugslag']),C('position','Stand of stroomrichting',['A','B','Midden']),R('open','Smooropening','%',60,0,100)],
    overlays:['Geen','Druk'],
    stapIds:['poortnummers','schakelstanden','richting-smoring'],
    steps:[
      ['Poortnummers','Poort 1 is de toevoer. Poorten 2 en 4 zijn werkaansluitingen. Poorten 3 en 5 voeren lucht af naar de omgeving. Volg in de doorsnede de lucht langs de schuif, door de open kamers. De schuifafdichtingen sluiten de andere routes af.',0.2],
      ['Schakelstanden','Elk vak in het richtingssymbool is een stand. Een lijn toont een doorgang en een afgesloten uiteinde blokkeert een poort. Bij een 5/3-ventiel met gesloten midden zijn alle aansluitingen in de middelste stand geblokkeerd.',0.5,undefined,{type:'5/3 (gesloten midden)',position:'Midden'}],
      ['Richting en smoring','Een terugslagventiel opent in één richting. Een smoor-terugslagventiel laat in de ene richting lucht via de smoring en in de andere richting via de vrije bypass.',0.8,undefined,{type:'Smoor-terugslag',position:'A'}]
    ],
    change:(p,id)=>{
      if(id!=='type')return false;
      if(p.position==='Midden'&&!p.type.startsWith('5/3'))p.position='A';
      return true;
    },
    options:(field,p)=>field.id==='position'&&!p.type.startsWith('5/3')?['A','B']:field.values,
    model:valve,
    speed:()=>0.8,
    metrics:(r,p)=>[M('Open verbindingen',r.length?r.map(pair=>pair.join(' → ')).join(' · '):'Geen'),M('Actieve stand',p.type.startsWith('5/3')?p.position:p.position==='B'?'B':'A')],
    draw:valveView
  },
  {
    id:'vacuum',title:'Vacuümtechniek',
    summary:'Een ejector zuigt lucht uit de nap. Het drukverschil met de omgeving geeft de grijpkracht.',
    inputs:[supply,R('d','Effectieve napdiameter','mm',60,20,120),R('leak','Extra lekfactor','',0,0,3,0.1),C('object','Voorwerp',Object.keys(objects)),C('action','Bediening',['Laat los','Grijp'])],
    overlays:['Geen','Druk'],
    stapIds:['ejector','vacuum-kracht','vacuum-lekkage'],
    steps:[
      ['Venturi-ejector','Perslucht versnelt door een vernauwing. Bij de mengkamer is de statische druk laag en stroomt lucht uit de zuignap mee naar de uitlaat.',0.2,undefined,{action:'Grijp'}],
      ['Drukverschil maal oppervlak','De theoretische houdkracht is het drukverschil maal het effectieve oppervlak. De omgeving drukt op het werkstuk en houdt het tegen de nap.',0.5,'Druk',{action:'Grijp'}],
      ['Lekkage en praktijk','Poreus karton en ruwe steen lekken. Een scheef belast voorwerp kan loslaten. Het model vergelijkt het gewicht met de helft van de theoretische houdkracht.',0.7,undefined,{action:'Grijp',object:'Karton'}]
    ],
    model:vacuum,
    speed:p=>p.supply/10,
    metrics:(r,p)=>[M('Drukverschil',r.delta,'kPa'),M('Druk in de nap',r.absolute,'kPa absoluut'),M('Theoretische houdkracht',r.theory,'N'),M('Modelgrens met factor 2',r.practical,'N'),M('Gewicht',r.weight,'N'),M('Grijper',p.action==='Laat los'?'Los':r.held?'Voorwerp hangt':'Voorwerp blijft liggen')],
    draw:vacuumView
  },
  {
    id:'schakelingen',title:'Schakelingen bouwen',
    summary:'Maak een pneumatische schakeling, schakel de ventielen en lees de poortdrukken af.',
    inputs:[], overlays:['Geen'],
    stapIds:['schakeling-voeding','schakeling-werkpoorten','schakeling-meten'],
    steps:[
      ['Voeding','Bouw eerst een route van de bron naar een regelaar of ventiel. Poort 1 is de voeding.',0],
      ['Werkpoorten en uitlaat','Werkpoorten 2 en 4 gaan naar de kamers van de cilinder. Laat de uitlaatpoorten vrij. Een uitlaat op de bronleiding geeft kortsluiting naar de omgeving.',0],
      ['Meten en observeren','Verbind een drukmeter op dezelfde poort als een leiding om de druk te meten. Een eindstandsensor geeft een signaal als een cilinder volledig is uitgeschoven.',0]
    ],
    model:()=>null,speed:()=>1,metrics:()=>[],builder
  },
  {
    id:'diagnose',title:'Storingen en diagnose',
    summary:'Meet op verschillende plaatsen, vergelijk druk en debiet en kies daarna een oorzaak.',
    inputs:[],overlays:['Geen'],
    stapIds:['diagnose-bron','diagnose-cilinder','diagnose-eindstand'],
    steps:[
      ['Begin bij de bron','Meet eerst de toevoerdruk. Als die te laag is, heeft het ventiel al te weinig druk om door te geven.',0],
      ['Meet aan de cilinder','Meet vervolgens druk en debiet tijdens het commando. Een hoog debiet en lage kamerdruk kan op een lek wijzen. Hoge druk zonder beweging kan op mechanische blokkade wijzen.',0],
      ['Controleer eindstand','Kijk naar de echte stand en lees het sensorsignaal uit. Een cilinder helemaal uit terwijl de sensor uit blijft, wijst op een probleem rond de sensor.',0]
    ],
    model:()=>null,speed:()=>1,metrics:()=>[],
    builder:(panel,refresh)=>{
      let caseId=0, clock=0, startTime=null;
      const measured=new Set();
      const sensors=['Toevoerdruk','Kamerdruk','Luchtvraag bij commando','Cilinderpositie','Sensorsignaal'];
      const units=[' bar overdruk',' bar overdruk',' L/min vrije lucht','',''];
      panel.innerHTML=`<h2>Storingsonderzoek</h2><label>Praktijkgeval <select id="fault-case">${faults.map((_,i)=>`<option value="${i}">Geval ${i+1}</option>`).join('')}</select></label>
        <div class="machine-row"><button type="button" class="btn" id="fault-start">Start uitschuifproef</button><button type="button" class="btn sec" id="fault-return">Cilinder terug</button></div>
        <p>Lees per meetpunt het resultaat van de uitschuifproef.</p>
        <div class="machine-row">${sensors.map((name,i)=>`<button class="btn sec" data-measure="${i}">${name}</button>`).join('')}</div>
        <ul id="measurements" aria-live="polite"></ul>
        <form><label>Vermoedelijke oorzaak <select name="cause" required><option value="">Kies na het meten</option>${faults.map(({cause},i)=>`<option value="${i}">${cause}</option>`).join('')}</select></label><button class="btn">Controleer</button></form>
        <p id="diagnosis-feedback" role="status"></p>`;
      const display=()=>{
        const readings=faults[caseId].meters;
        panel.querySelector('#measurements').innerHTML=[...measured].sort().map(i=>`<li><strong>${sensors[i]}</strong> · ${readings[i]}${units[i]}</li>`).join('');
      };
      panel.querySelector('#fault-case').onchange=e=>{caseId=+e.target.value;startTime=null;measured.clear();panel.querySelector('form').reset();panel.querySelector('#diagnosis-feedback').textContent='';display();refresh();};
      panel.querySelectorAll('[data-measure]').forEach(button=>button.onclick=()=>{measured.add(+button.dataset.measure);display();refresh();});
      panel.querySelector('form').onsubmit=e=>{
        e.preventDefault();
        panel.querySelector('#diagnosis-feedback').textContent=measured.size<2?'Meet op minimaal twee plaatsen om je diagnose te onderbouwen.':+e.target.elements.cause.value===caseId?'✓ De diagnose past bij de metingen. Leg uit welke twee metingen doorslaggevend waren.':'✗ Deze oorzaak verklaart de combinatie nog niet. Vergelijk toevoer, kamerdruk, beweging en eindstand.';
      };
      panel.querySelector('#fault-start').onclick=()=>{startTime=clock;refresh();};
      panel.querySelector('#fault-return').onclick=()=>{startTime=null;refresh();};
      return {
        reset(){startTime=null;},
        draw(time,view){
          clock=time;
          const elapsed=startTime===null?0:Math.min(8.5,Math.max(0,time-startTime));
          const {position,speed}=diagnoseMotion(caseId,elapsed,diagnosticParams.stroke);
          const pressure=startTime===null?0:faults[caseId].meters[1];
          return cylinderView({...diagnosticParams,pressure},{position,extend:true,speed,net:1},time,view)
            +text(startTime===null?'Gereed voor een proef':`Uitschuifproef · ${elapsed.toLocaleString('nl-NL',{maximumFractionDigits:1})} s`,320,351);
        }
      };
    }
  }
];
modules.forEach((module,index)=>{module.questions=questions[index];module.calculate=airCalculations[module.id];module.oefenen=oefenvragen[module.id];});

const onderzoek = {
  "compressor": {
    vraag: "Hoe verandert het aangezogen luchtdebiet als de compressor sneller draait?",
    invoer: "n", uitvoer: "Aangezogen vrije lucht", punten: [400, 800, 1200, 1600, 2000],
    constant: "Dezelfde zuigercompressor met dezelfde persdruk en inlaattemperatuur.",
    tijd: 0.72, weergave: "Temperatuur"
  },
  "cilinders": {
    vraag: "Hoe beïnvloedt luchtdruk de kracht tijdens het uitschuiven?",
    invoer: "pressure", uitvoer: "Beschikbare kracht", punten: [1, 2, 4, 6, 8],
    constant: "Gebruik dezelfde cilinder, diameter, belasting en volumestroom. Meet steeds aan het begin van dezelfde slag.",
    tijd: 0.2, weergave: "Druk", vast: {type: "Dubbelwerkend"}
  }
};
for (const module of modules) {
  if (onderzoek[module.id]) module.onderzoek = onderzoek[module.id];
}
