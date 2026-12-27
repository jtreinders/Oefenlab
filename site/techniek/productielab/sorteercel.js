import {les, choice, range, metric} from '../productietechniek/les.js';
import {bed, c, chart, lijn, metLabels, pad, r, repeat, text, werkvloer} from '../productietechniek/beeld.js';

const dt=0.1, duur=24;
const stappen=['Wachten','Aanvoeren','Controleren','Uitwerpen','Afvoeren'];
const rood='#b23e24', blauw='#186889';

function ingang(p,t){
  const ingreep=p.gebeurtenis!=='Geen' && t>=p.ingreep && t<p.ingreep+4;
  return {hek:!(ingreep && p.gebeurtenis==='Hek open'),
    nood:ingreep && p.gebeurtenis==='Noodstop',
    sensor:p.sensor==='Sensor blijft laag' && t>=p.ingreep};
}

/** Afzonderlijke veiligheidstoestand en processtappen van één virtuele werkcel. */
export function celmodel(p,tijd,log=false){
  const stopTijd=Math.min(Math.round(duur/dt),Math.floor(tijd/dt+1e-8));
  let vergrendeld=false, gestart=false, diagnose=false, pos=0, dwars=0;
  let stap=0, fase=0, aantal=0, groen=true;
  const historie=[];
  const resetStap=Math.round(p.reset/dt), startStap=Math.round(p.start/dt);
  for(let i=0;i<=stopTijd;i++){
    const t=i*dt, io=ingang(p,t);
    if(!io.hek || io.nood){
      vergrendeld=true; gestart=false;
    }
    const veilig=io.hek && !io.nood;
    if(i===resetStap && veilig && !io.sensor){
      vergrendeld=false; diagnose=false;
    }
    if((i===0||(i===startStap && i!==resetStap)) && veilig && !vergrendeld && !diagnose){
      gestart=true;
      if(stap===0)stap=1;
    }
    const band=gestart && (stap===1 || stap===4);
    const stoter=gestart && stap===3;
    if(log && i%2===0)historie.push({t,band:+band,stoter:+stoter,veilig:+(veilig && !vergrendeld),stap});
    if(i===stopTijd){
      return {t,io,stap,vergrendeld,gestart,diagnose,pos,dwars,aantal,groen,band,stoter,historie};
    }
    if(!gestart)continue;
    fase+=dt;
    if(stap===1){
      pos=Math.min(0.52,pos+dt*p.band/100);
      if(pos>=0.52 && !io.sensor){stap=2;fase=0;}
      else if(fase>6){gestart=false;diagnose=true;}
    } else if(stap===2 && fase>=0.5){
      stap=groen?4:3;fase=0;
    } else if(stap===3){
      dwars=Math.min(1.0,dwars+dt/1.1);
      if(dwars>=1){stap=4;fase=0;}
    } else if(stap===4){
      pos+=dt*p.band/100;
      if(pos>=1){aantal++;groen=aantal%2===0;pos=0;dwars=0;stap=1;fase=0;}
    }
  }
}

function huidig(p,t){return celmodel(p,t%duur);}

function teken(p,s,t,v){
  if(v.overlay==='Signaaltijdlijn'){
    const {historie}=celmodel(p,duur,true);
    const punt=(naam,m,kleur)=>({name:naam,color:kleur,points:historie.map(a=>[a.t,m(a)])});
    return chart('Proeftijd (s)','Signaallanen',[
      punt('Vrijgave kring',a=>4+a.veilig,'#247652'),punt('Band',a=>2+a.band,blauw),punt('Stoter',a=>a.stoter,rood)
    ],null,{x:duur,y:5})+lijn(`M${84+500*s.t/duur} 84V292`,'#22354a',1.8);
  }
  const x=111+429*s.pos, y=206+59*s.dwars;
  const stoter=s.stoter?s.dwars:!s.gestart&&s.stap===3?s.dwars:0;
  return werkvloer()+bed(73,299,494)+
    r(92,184,464,55,'url(#gietwerk)',16)+r(92,244,464,45,'url(#staal)',8)+
    repeat(21,i=>lijn(`M${105+i*21+(s.band?s.t*30%14:0)} 192v38`,'#8fa6b6',3))+
    r(306,112,37,57,'url(#gietwerk)',7)+r(314,167,20,27+stoter*56,'url(#staal)',2)+
    r(306,188+stoter*56,36,9,'url(#koper)',2)+
    r(x-17,y-13,34,26,s.groen?'#287653':'#c47b3d',5)+`<text x="${x}" y="${y+5}" text-anchor="middle" fill="white" font-weight="700">${s.groen?'A':'B'}</text>`+
    c(311,231,6,s.pos>=0.52&&!s.io.sensor?'#247652':'#8195a5')+
    pad(s.io.hek?'M188 101H443V293H188Z':'M188 101L143 111V303L188 293Z','none','#4e6378',3)+
    (s.io.hek?repeat(6,i=>lijn(`M${219+i*37} 101v70`,'#a4b2be',3)):'')+
    c(443,103,10,s.io.hek&&!s.io.nood?'#247652':'#b23e24')+
    metLabels([['Transportband',98,166,141,188],['Afbuigstoter',361,71,331,121],['Eindcontrole',552,165,530,188,'end']])+
    text(s.diagnose?'Processtop · sensor reageert niet':s.vergrendeld?'Veiligheidsstop · reset en start zijn apart':`Processtap · ${stappen[s.stap]}`,320,330);
}

export const sorteercel=les({
  id:'sorteercel',title:'Beveiligde sorteercel en PLC-volgorde',
  summary:'Volg de band en stoter per processtap. Onderzoek waarom alleen het sluiten van het hek de machine niet herstart.',
  overlays:['Doorsnede','Signaaltijdlijn'],model:huidig,draw:teken,speed:()=>1.4,
  inputs:[range('band','Bandsnelheid','cm/s',27,10,45),choice('gebeurtenis','Ingreep',['Hek open','Noodstop','Geen']),
    range('ingreep','Tijdstip ingreep','s',6,2,12),range('reset','Tijdstip resetpuls','s',12,4,21),
    range('start','Tijdstip startpuls','s',15,4,23),choice('sensor','Productdetectie',['Normaal','Sensor blijft laag'])],
  metrics:s=>[metric('Processtap',stappen[s.stap]),metric('Vrijgave veiligheidskring',s.vergrendeld?'Vergrendeld':'Vrij'),
    metric('Band',s.band?'Loopt':'Staat stil'),metric('Stoter',s.stoter?'Actief':'Uit'),
    metric('Procesdiagnose',s.diagnose?'Productsensor gaf geen signaal':'Geen time-out'),metric('Afgevoerde producten',s.aantal,'',0)],
  stapIds:['cel-volgorde','cel-stop','cel-reset','cel-onderzoek'],
  steps:[
    ['Procesvolgorde','Het product komt tot de sensor. Daarna kiest de volgorde stoter of doorloop. Aanvoeren en uitstoten zijn aparte stappen.',2,'Doorsnede'],
    ['Veiligheidsstop','Open het hek. De beweging stopt. Sluit het hek. De veiligheidsstop blijft vergrendeld.',9,'Doorsnede'],
    ['Reset en start','Een reset geeft de kring vrij wanneer de voorwaarden kloppen. De band krijgt pas een nieuwe opdracht bij een afzonderlijk startmoment.',12.5,'Signaaltijdlijn'],
    ['Onderzoek de signaalvolgorde','Plan een startpuls vóór reset en vergelijk met start na reset. Herhaal met een productsensor die laag blijft.',17,'Signaaltijdlijn',{start:8}],
  ]
},`
Wat doet een open hek in deze proef?|Band en stoter stoppen|Alleen het lampje verandert|De band versnelt|De veiligheidsvoorwaarde schakelt beide virtuele aandrijvingen uit.
Wat gebeurt er bij het sluiten van het hek?|De vergrendeling blijft staan|De band start altijd vanzelf|De stoter gooit een product weg|Een aparte reset is nodig voor vrijgave.
Welk signaal komt na een geldige reset voor hervatten?|Een nieuwe startpuls|Nog een noodstop|Fout in de productsensor|De reset geeft slechts toestemming. Een aparte start laat het proces lopen.
Wat gebeurt er met reset zolang het hek open is?|De reset wordt geweigerd|De lijn start|Het hek wordt virtueel dichtgedrukt|De veiligheidsvoorwaarde is nog niet waar.
Wat veroorzaakt de ingestelde vastzittende productsensor?|De aanvoerstap loopt tegen een time-out aan|Het hek gaat fysiek open|De stoter beweegt sneller|De volgende processtap wacht op een detectiesignaal.
Waarom staan band en stoter in aparte stappen?|Elke uitgaande beweging krijgt eigen voorwaarden|Om geen sensor te hoeven gebruiken|Om beide motoren altijd tegelijk te laten lopen|Opeenvolgende stappen leggen de gewenste volgorde vast.
Het hek gaat open bij 6 s, blijft 4 s open en reset komt op 12 s. Op welke vroegste hele seconde ná reset kun je hervatten?|#13|s|0.1|Het hek is dicht en de reset is op 12 s. De nieuwe startpuls moet volgen.
Waarom start de lijn na een reset niet vanzelf?|Een machine mag niet onverwacht opnieuw starten|De productsensor is na een reset altijd defect|De band moet eerst afkoelen|Iemand kan nog bij de machine staan. Een bewuste startpuls voorkomt dat de lijn onverwacht gaat lopen.
`);
