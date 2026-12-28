/* kern.js – leerstof, proefmodellen, vragen en nakijken van Onderzoeken.
   Geen DOM: te testen met Node (bronnen/tests/onderzoeken-lab.test.mjs). */

import {ontwerpVragen,ONTWERPUITLEG} from './ontwerp.js';
export const ONDERDELEN=[
  {id:'waarnemen',titel:'Waarnemen en concluderen',desc:'Wat zie of meet je echt, en wat bedenk je erbij?',ex:'“ik zie belletjes” is een waarneming'},
  {id:'vraag',titel:'Een goede onderzoeksvraag',desc:'Van “kan het?” naar een vraag die je kunt meten.',ex:'één ding veranderen, één ding meten'},
  {id:'eerlijk',titel:'Eerlijk onderzoeken',desc:'Verander één ding. Houd de rest gelijk.',ex:'zelfde bal, zelfde vloer, andere hoogte'},
  {id:'meten',titel:'Meten en een tabel maken',desc:'Meet vaker, reken het gemiddelde uit en zoek een uitschieter.',ex:'(41 + 43 + 42) : 3 = 42'},
  {id:'grafiek',titel:'Grafiek en conclusie',desc:'Lees de grafiek af en geef antwoord op je vraag.',ex:'lijn loopt vlak → het maakt niets uit'},
  {id:'ontwerpen',titel:'Een ontwerp maken',desc:'Eisen stellen, maken, testen en verbeteren.',ex:'na 20 minuten nog minstens 75 °C'},
];
export const nl=(x,d=0)=>(d?x.toFixed(d):String(Math.round(x*1000)/1000)).replace('.',',').replace('-','−');
export const lees=t=>{const s=String(t).trim().replace('−','-').replace(',','.').replace(/\s*(cm|s|°C|g|korrels)$/,'');return /^[-+]?\d+(\.\d+)?$/.test(s)?Number(s):NaN;};
export const schud=(a,r=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const kies=(a,r)=>a[Math.floor(r()*a.length)];
const hoofd=t=>t[0].toUpperCase()+t.slice(1);
/* rond een gemiddelde af op de decimalen van de meting */
export const toonGem=(p,g)=>nl(Math.round(g*10**p.meet.d)/10**p.meet.d,p.meet.d);
export const gemiddelde=a=>a.reduce((x,y)=>x+y,0)/a.length;
const gauss=r=>{let s=0;for(let i=0;i<6;i++)s+=r();return (s-3)/Math.SQRT1_2;}; // ongeveer normaal, sd 1

/* ---------- meetproeven ---------- model(c) = de waarde zonder meetfout */
const getal=(id,naam,eenheid,min,max,stap,start)=>({id,naam,eenheid,min,max,stap,start,soort:'getal'});
const keus=(id,naam,opties,start)=>({id,naam,opties,start:start||opties[0][0],soort:'keuze'});
/* heliumballon: draagkracht per liter = verschil in dichtheid van lucht en helium */
export const HELIUM={perLiter:1.02,ballon:3,lint:.5,bakje:1,korrel:.022}; // alles in gram
export const ballonInhoud=d=>Math.PI/6*d**3/1000; // diameter in cm → liter
export const draagRuimte=(d,bakjes=1)=>ballonInhoud(d)*HELIUM.perLiter-HELIUM.ballon-HELIUM.lint-bakjes*HELIUM.bakje;
export const PROEVEN=[
  {id:'stuiterbal',naam:'Stuiterbal',meet:{naam:'stuiterhoogte',eenheid:'cm',d:0},hoe:'Laat de bal los. Meet hoe hoog hij na één keer stuiteren komt.',
    factoren:[getal('hoogte','valhoogte','cm',40,200,20,100),keus('bal','soort bal',[['stuiter','stuiterbal'],['tennis','tennisbal'],['tafel','tafeltennisbal']]),keus('vloer','ondergrond',[['tegel','tegels'],['tapijt','tapijt']])],
    model:c=>c.hoogte*{stuiter:.8,tennis:.55,tafel:.66}[c.bal]*(c.vloer==='tapijt'?.7:1),fout:w=>.02*w+.8,
    effect:{hoogte:'omhoog',bal:'verschil',vloer:'verschil'},waarom:{hoogte:'Een bal die van hoger valt, is sneller als hij de vloer raakt. Hij stuitert dan hoger.',bal:'Niet elke bal is even veerkrachtig.',vloer:'Tapijt veert mee en neemt energie op. De bal houdt minder over.'}},
  {id:'slinger',naam:'Slinger',meet:{naam:'tijd van 10 slingeringen',kort:'tijd',eenheid:'s',d:1},hoe:'Laat de slinger los. Meet de tijd van 10 keer heen en weer.',
    factoren:[getal('lengte','lengte van het touw','cm',20,100,10,50),getal('massa','massa van het gewichtje','g',50,250,50,100),getal('hoek','uitwijking','°',5,20,5,10)],
    model:c=>20*Math.PI*Math.sqrt(c.lengte/981)*(1+(c.hoek*Math.PI/180)**2/16),fout:()=>.12,
    effect:{lengte:'omhoog',massa:'gelijk',hoek:'gelijk'},waarom:{lengte:'Een langer touw geeft een langzamere slinger.',massa:'Een zwaarder gewichtje wordt harder getrokken, maar is ook moeilijker in beweging te krijgen. Dat heft elkaar op.',hoek:'Bij een grotere uitwijking is de weg langer, maar gaat de slinger ook sneller. Bij kleine hoeken merk je geen verschil.'}},
  {id:'oplossen',naam:'Suiker oplossen',meet:{naam:'oplostijd',eenheid:'s',d:0},hoe:'Doe de suiker in 200 mL water. Meet de tijd tot je geen suiker meer ziet.',
    factoren:[getal('temperatuur','temperatuur van het water','°C',10,80,10,20),keus('vorm','vorm van de suiker',[['klontje','suikerklontje'],['korrels','losse suiker']]),keus('roeren','roeren',[['nee','niet roeren'],['ja','wel roeren']])],
    model:c=>240*Math.exp(-(c.temperatuur-20)/32)*(c.vorm==='korrels'?.4:1)*(c.roeren==='ja'?.35:1),fout:w=>.05*w+.5,
    effect:{temperatuur:'omlaag',vorm:'verschil',roeren:'verschil'},waarom:{temperatuur:'In warm water bewegen de waterdeeltjes sneller. De suiker lost sneller op.',vorm:'Losse korrels raken op veel meer plekken water dan een klontje.',roeren:'Door roeren komt er steeds vers water bij de suiker.'}},
  {id:'rijst',naam:'Heliumballon en rijst',meet:{naam:'aantal rijstkorrels',kort:'aantal',eenheid:'korrels',d:0},hoe:'Hang een leeg bakje van een waxinelichtje aan de ballon. Doe er rijst in tot de ballon net blijft zweven. Tel de korrels.',
    factoren:[getal('diameter','diameter van de ballon','cm',24,34,2,28),keus('bakjes','aantal bakjes',[['1','1 bakje'],['2','2 bakjes']])],
    model:c=>Math.max(0,draagRuimte(c.diameter,Number(c.bakjes))/HELIUM.korrel),fout:w=>.02*w+2,
    effect:{diameter:'omhoog',bakjes:'verschil'},waarom:{diameter:'In een grotere ballon zit meer helium. De ballon kan dan meer dragen. De lijn loopt steeds steiler.',bakjes:'Het tweede bakje weegt zelf ook iets. Er blijft minder over voor de rijst.'}},
];
export const proef=id=>PROEVEN.find(p=>p.id===id);
export const factor=(p,id)=>p.factoren.find(f=>f.id===id);
export const waarden=f=>f.soort==='keuze'?f.opties.map(o=>o[0]):Array.from({length:Math.round((f.max-f.min)/f.stap)+1},(_,i)=>f.min+i*f.stap);
export const beginstand=p=>Object.fromEntries(p.factoren.map(f=>[f.id,f.start]));
export const toonFactor=(f,w)=>f.soort==='keuze'?f.opties.find(o=>o[0]===w)[1]:`${nl(w)}${f.eenheid==='°'?'':' '}${f.eenheid}`;
const rondMeet=(p,w)=>{const k=10**p.meet.d;return Math.max(0,Math.round(w*k)/k);};
export function meet(p,c,r=Math.random){const w=p.model(c);return rondMeet(p,w+p.fout(w)*Math.max(-2,Math.min(2,gauss(r))));}
export const toonMeet=(p,w,d=p.meet.d)=>`${nl(w,d)} ${p.meet.eenheid}`;
export const kortMeet=p=>p.meet.kort||p.meet.naam;
export function onderzoeksvraag(p,f){return f.soort==='keuze'?`Welk effect heeft ${lid(f.naam)} op ${lid(p.meet.naam)}?`:`Hoe hangt ${lid(p.meet.naam)} af van ${lid(f.naam)}?`;}
const LID={'valhoogte':'de','soort bal':'de','ondergrond':'de','stuiterhoogte':'de','lengte van het touw':'de','massa van het gewichtje':'de','uitwijking':'de','tijd van 10 slingeringen':'de','temperatuur van het water':'de','vorm van de suiker':'de','oplostijd':'de','diameter van de ballon':'de','aantal bakjes':'het','aantal rijstkorrels':'het'};
export const lid=n=>LID[n]?`${LID[n]} ${n}`:n;
/* mogelijke conclusies; het eerste element is de sleutel */
export function conclusies(p,f){
  const m=lid(p.meet.naam);
  if(f.soort==='keuze'){const w=f.opties.map(([id,t])=>({id,t,m:p.model({...beginstand(p),[f.id]:id})}));
    return [...w.map(x=>[`max-${x.id}`,`${hoofd(m)} is het grootst bij: ${x.t}`]),['gelijk',`Het maakt geen verschil voor ${m}`]];}
  const x=f.id==='temperatuur'?'Hoe hoger de temperatuur':f.id==='hoogte'?'Hoe groter de valhoogte':f.id==='lengte'?'Hoe langer het touw':f.id==='massa'?'Hoe groter de massa':f.id==='hoek'?'Hoe groter de uitwijking':'Hoe groter de ballon';
  const y=p.id==='rijst'?['hoe meer rijstkorrels','hoe minder rijstkorrels']:p.id==='stuiterbal'?['hoe hoger de bal stuitert','hoe lager de bal stuitert']:['hoe langer het duurt','hoe korter het duurt'];
  return [['omhoog',`${x}, ${y[0]}`],['omlaag',`${x}, ${y[1]}`],['gelijk',`Het maakt geen verschil voor ${m}`]];
}
export function juisteConclusie(p,f){
  if(f.soort!=='keuze')return p.effect[f.id];
  return 'max-'+f.opties.map(([id])=>[id,p.model({...beginstand(p),[f.id]:id})]).sort((a,b)=>b[1]-a[1])[0][0];
}
/* metingen: {c:{…instellingen},w:waarde}. Eerlijk = alle andere factoren gelijk aan de eerste meting. */
export const isEerlijk=(m,basis,fid)=>Object.keys(basis).every(k=>k===fid||m.c[k]===basis[k]);
export function tabel(metingen,fid,basis){
  const rij=new Map();for(const m of metingen)if(isEerlijk(m,basis,fid)){const x=m.c[fid];if(!rij.has(x))rij.set(x,[]);rij.get(x).push(m.w);}
  return [...rij].map(([x,w])=>({x,w,g:gemiddelde(w)})).sort((a,b)=>typeof a.x==='number'?a.x-b.x:0);
}

/* ---------- ballonproeven: “kan het?” ---------- */
/* druk in een ballon bij uitrekking x (1 = niet uitgerekt): stijgt eerst, daalt dan, stijgt pas bij bijna vol weer */
export const ballonDruk=x=>(1/x)*(1-x**-6)*(1+.07*x*x);
/* twee verbonden ballonnen: lucht stroomt van hoge naar lage druk, de hoeveelheid lucht blijft gelijk */
export function tweeBallonnen(a,b,stappen=4000){
  let x=a,y=b;const pad=[[x,y]];
  for(let i=0;i<stappen;i++){const d=ballonDruk(x)-ballonDruk(y);if(Math.abs(d)<.002||(d>0&&x<=1.03)||(d<0&&y<=1.03))break;const v=.06*Math.sign(d)*Math.min(1,Math.abs(d)*8+.15);x=Math.cbrt(Math.max(1,x**3-v));y=Math.cbrt(Math.max(1,y**3+v));if(i%20===0)pad.push([x,y]);}
  pad.push([x,y]);return pad;
}
export const BALLONNEN=[
  {id:'fles',titel:'Ballon in een fles',vraag:'Kun je een ballon opblazen in een fles?',knop:'Blaas de ballon op',
    keuzes:[['dicht','Gewone fles'],['gat','Fles met een gaatje']],lukt:{dicht:false,gat:true},
    waarom:{dicht:'De fles zit al vol lucht. Die lucht kan nergens heen. Je drukt hem alleen een beetje in elkaar.',gat:'Door het gaatje kan de lucht uit de fles. Nu is er ruimte voor de ballon.'},
    onderzoek:{vraag:'Hoe hangt de grootte van de ballon af van de grootte van het gaatje?',verander:'de grootte van het gaatje',meet:'de omtrek van de ballon na 5 seconden blazen',gelijk:'dezelfde fles, dezelfde ballon, even hard blazen'}},
  {id:'spiek',titel:'Spiekbriefje',vraag:'Kun je een spiekbriefje maken van een ballon?',knop:'Laat de lucht eruit',knoppen:{slap:'Blaas de ballon op'},
    keuzes:[['groot','Schrijf op een opgeblazen ballon'],['slap','Schrijf op een slappe ballon']],lukt:{groot:true,slap:false},
    waarom:{groot:'Het rubber krimpt. De letters krimpen mee en worden heel klein. Blaas je de ballon op, dan kun je ze weer lezen.',slap:'De letters waren al gewoon leesbaar op de slappe ballon. Blaas je hem op, dan worden ze juist groter.'},
    onderzoek:{vraag:'Hoe hangt de hoogte van een letter af van de omtrek van de ballon?',verander:'de omtrek van de ballon',meet:'de hoogte van een letter',gelijk:'dezelfde ballon, dezelfde letter, dezelfde plek'}},
  {id:'twee',titel:'Twee ballonnen',vraag:'Kan een opgeblazen ballon een halflege ballon opblazen?',knop:'Haal de klem eraf',
    keuzes:[['half','Volle en halflege ballon'],['gelijk','Twee even volle ballonnen']],lukt:{half:false,gelijk:false},
    waarom:{half:'Verrassing: meestal gebeurt het omgekeerde. In de kleine ballon is de druk hoger. Denk aan hoe zwaar het eerste stukje opblazen is. De lucht stroomt van de kleine naar de grote ballon.',gelijk:'De druk is in beide ballonnen gelijk. Er stroomt geen lucht.'},
    onderzoek:{vraag:'Hoe hangt de eindomtrek van de kleine ballon af van zijn beginomtrek?',verander:'de beginomtrek van de kleine ballon',meet:'de eindomtrek van de kleine ballon',gelijk:'dezelfde soort ballonnen, de grote ballon steeds even vol, hetzelfde slangetje'}},
  {id:'rijst',titel:'Zwevende rijst',vraag:'Hoeveel rijstkorrels kan een heliumballon laten zweven?',knop:'Laat de ballon los',
    keuzes:[['0','Leeg bakje'],['200','200 korrels'],['600','600 korrels']],lukt:{0:true,200:true,600:false},
    waarom:{0:'De ballon kan het bakje makkelijk dragen. Hij stijgt op.',200:'Het bakje en de rijst zijn samen nog licht genoeg. De ballon stijgt.',600:'Nu is het te zwaar. De ballon blijft op tafel staan.'},
    onderzoek:{vraag:'Hoe hangt het aantal rijstkorrels af van de diameter van de ballon?',verander:'de diameter van de ballon',meet:'het aantal korrels waarbij hij net zweeft',gelijk:'dezelfde soort ballon, hetzelfde bakje, dezelfde rijst'},meetproef:'rijst'},
  {id:'prik',titel:'Doorprikken',vraag:'Kan ik een ballon doorprikken zonder dat hij knapt?',knop:'Prik met een satéprikker',
    keuzes:[['zij','Door de zijkant'],['knoop','Van de knoop naar de top'],['tape','Door een stukje plakband']],lukt:{zij:false,knoop:true,tape:true},
    waarom:{zij:'Aan de zijkant is het rubber strak gespannen. Een klein gaatje scheurt meteen verder.',knoop:'Bij de knoop en bovenaan is het rubber minder uitgerekt. Je ziet dat aan de donkere kleur. Het sluit rond de prikker.',tape:'Het plakband houdt het rubber bij elkaar. Het gaatje scheurt niet verder.'},
    onderzoek:{vraag:'Hoe hangt de kans op knappen af van hoe vol de ballon is?',verander:'de omtrek van de ballon',meet:'hoeveel van de 10 ballonnen knappen',gelijk:'dezelfde soort ballon, dezelfde prikker, dezelfde plek'}},
  {id:'plafond',titel:'Ballon aan het plafond',vraag:'Kan ik een ballon zonder touw aan het plafond plakken?',knop:'Houd de ballon tegen het plafond',
    keuzes:[['niet','Niet wrijven'],['wol','Eerst over een wollen trui wrijven']],lukt:{niet:false,wol:true},
    waarom:{niet:'De ballon heeft geen lading. Hij valt.',wol:'Door wrijven krijgt de ballon een negatieve lading: statische elektriciteit. De ballon en het plafond trekken elkaar aan.'},
    onderzoek:{vraag:'Hoe hangt de tijd dat de ballon blijft hangen af van het aantal keer wrijven?',verander:'het aantal keer wrijven',meet:'de tijd dat de ballon blijft hangen',gelijk:'dezelfde ballon, dezelfde trui, hetzelfde plafond, dezelfde dag'}},
];
export const ballon=id=>BALLONNEN.find(b=>b.id===id);

/* ---------- waarnemen ---------- */
export const UITSPRAKEN=[
  ['Ik zie belletjes in de vloeistof.','waarneming','Dit zie je direct met je ogen.'],
  ['De ballon voelt strak.','waarneming','Dit voel je. Er staat geen verklaring bij.'],
  ['Het bekerglas piept als ik erover wrijf.','waarneming','Dit hoor je.'],
  ['De thermometer geeft 24 °C aan.','meting','Er staat een getal met een eenheid, afgelezen van een instrument.'],
  ['De bal stuitert 63 cm hoog.','meting','Er staat een getal met een eenheid.'],
  ['Tien slingeringen duren 14,2 s.','meting','Er staat een getal met een eenheid.'],
  ['De suiker lost sneller op doordat het water warm is.','conclusie','Hier staat een verklaring (doordat …). Die volgt uit je gegevens.'],
  ['De massa heeft dus geen invloed op de slinger.','conclusie','Dit is een antwoord op je onderzoeksvraag.'],
  ['De vloeistof kookt, want ik zie belletjes.','conclusie','De belletjes zie je. Dat het kookt, leid je eruit af. Bruisend water heeft ook belletjes.'],
  ['Ik denk dat de ballon gaat knappen.','voorspelling','Dit zeg je vóór de proef.'],
  ['Ik verwacht dat de zware slinger sneller gaat.','voorspelling','Dit zeg je vóór de proef. Het mag later fout blijken.'],
];
const SOORT=['waarneming','meting','conclusie','voorspelling'];

/* ---------- vragen ---------- stappen hebben dezelfde vorm als in de andere labs */
const keuze=(titel,opties,hint,waarom,tip,r,vast=false)=>{const o=opties.map((t,v)=>({v,t}));return {soort:'keuze',titel,goed:0,opties:vast?o:schud(o,r),hint,waarom,tip};};
const paren=PROEVEN.flatMap(p=>p.factoren.map(f=>[p,f]));
const ander=(f,w,r)=>kies(waarden(f).filter(x=>x!==w),r);
export function vragenVoor(ond,r=Math.random){
  if(ond==='mix')return ONDERDELEN.flatMap(o=>vragenVoor(o.id,r));
  if(ond==='waarnemen')return [
    ...UITSPRAKEN.map(([t,s,w],i)=>({id:'u-'+i,soort:'u-'+i,ond,label:s==='waarneming'?'a':s,tag:'uitspraak',vraag:'Iemand zegt:',groot:`“${t}”`,beeld:{k:'woorden'},kort:`${t} → ${s}`,stappen:[
      {soort:'keuze',titel:'Wat is dit?',goed:SOORT.indexOf(s),opties:SOORT.map((x,v)=>({v,t:hoofd(x)})),hint:'Staat er een getal met een eenheid? Een verwachting? Een verklaring of antwoord? Of alleen wat je merkt?',waarom:w,tip:'Kijk nog eens naar de woorden in de zin.'}]})),
    {id:'z-lijn',soort:'z-lijn',ond,label:'zintuig',tag:'zintuigen',vraag:'Bekijk de twee rechte lijnen.',groot:'Welke lijn is langer?',beeld:{k:'lijnen'},na:{k:'lijnen',liniaal:true},kort:'De lijnen zijn even lang. Meten is betrouwbaarder dan kijken.',stappen:[
      keuze('Hoe kom je daar betrouwbaar achter?',['Meten met een liniaal','Nog beter kijken','Vragen wat de meeste mensen denken'],'Je ogen kunnen je foppen.','Met de liniaal zie je: ze zijn even lang. De schuine streepjes foppen je ogen.','Ook dan kun je gefopt worden.',r)]},
    {id:'z-temp',soort:'z-temp',ond,label:'zintuig',tag:'zintuigen',vraag:'Eén hand komt uit koud water, de andere uit warm water. Dan gaan ze samen in lauw water.',groot:'Wat voel je?',beeld:{k:'handen',fase:1},na:{k:'handen',fase:2},kort:'Hetzelfde water voelt voor elke hand anders.',stappen:[
      keuze('Kies',['De ene hand voelt warm, de andere koud','Beide handen voelen hetzelfde','Beide handen voelen koud'],'Je huid vergelijkt met wat je net voelde.','De koude hand vindt lauw water warm. De warme hand vindt het koud.','Je huid is geen thermometer.',r),
      keuze('Wat gebruik je om de temperatuur te weten?',['Een thermometer','Je elleboog','Je wang'],'Je wilt een getal met een eenheid.','De thermometer hangt niet af van wat je net voelde.','Ook dat is je huid.',r)]}];
  if(ond==='vraag')return [
    ...BALLONNEN.map(b=>{const o=b.onderzoek,x=schud(BALLONNEN.filter(y=>y!==b),r);return {id:'b-'+b.id,soort:'b-'+b.id,ond,label:'ballon',tag:'van “kan het?” naar meten',vraag:'Maak van deze vraag een echt onderzoek:',groot:b.vraag,beeld:{k:'ballon',id:b.id,keus:b.keuzes[0][0],p:0},kort:o.vraag,stappen:[
      keuze('Welke vraag kun je meten?',[o.vraag,`Vind je ${b.titel.toLowerCase()} een leuke proef?`,`Waarom bestaan er ballonnen?`],'Zoek een vraag met iets dat je verandert en iets dat je meet.',`Je verandert ${o.verander}. Je meet ${o.meet}.`,'Daar kun je niets aan meten.',r),
      keuze('Wat houd je gelijk?',[o.gelijk,`${o.verander} en ${o.meet}`,'niets, want alles mag veranderen'].map(hoofd),'Alles wat je niet onderzoekt, blijft hetzelfde.','Zo weet je zeker waar het verschil door komt.','Dat moet juist veranderen, of je onderzoek is dan niet eerlijk.',r)]};}),
    {id:'s-rijst',soort:'s-rijst',ond,label:'schat',tag:'eerst schatten',vraag:'Een heliumballon van 28 cm draagt een bakje van een waxinelichtje.',groot:'Hoeveel rijstkorrels kan de ballon laten zweven?',beeld:{k:'foto'},kort:'ongeveer 300 korrels; zeker weten doe je door te meten',stappen:[
      keuze('Wat schat jij?',['ongeveer 300 korrels','ongeveer 30 korrels','ongeveer 3000 korrels'],'Een rijstkorrel weegt ongeveer 0,02 gram. De ballon kan ongeveer 7 gram dragen.',`7 : 0,02 = 350. Dat ligt het dichtst bij 300. Het model komt op ${Math.round(proef('rijst').model({diameter:28,bakjes:'1'}))} korrels.`,'Reken het na: hoeveel keer past 0,02 gram in 7 gram?',r),
      keuze('Hoe weet je het zeker?',['Doe de proef en tel de korrels','Vraag het aan een klasgenoot','Neem het getal dat je het eerst dacht'],'Een schatting is nog geen meting.','Een schatting helpt je op weg. Pas als je meet, weet je het.','Zo weet je het nog steeds niet zeker.',r)]},
    ...paren.map(([p,f])=>{const rest=p.factoren.filter(x=>x!==f);return {id:`q-${p.id}-${f.id}`,soort:'q-'+p.id,ond,label:'proef',tag:'wat verander je, wat meet je?',vraag:'Lees de onderzoeksvraag.',groot:onderzoeksvraag(p,f),beeld:{k:'proef',id:p.id,c:beginstand(p),p:0},kort:`Veranderen: ${f.naam}. Meten: ${p.meet.naam}.`,stappen:[
      keuze('Wat verander je?',[f.naam,p.meet.naam,...rest.map(x=>x.naam)].map(hoofd),'Dat is wat jij zelf kiest bij elke meting.',`Jij kiest steeds een andere waarde voor ${lid(f.naam)}.`,'Dat verander je niet zelf in deze proef.',r),
      keuze('Wat meet je?',[p.meet.naam,f.naam,...rest.map(x=>x.naam)].map(hoofd),'Dat weet je pas na de proef.',`${hoofd(lid(p.meet.naam))} lees je af. Dat is je resultaat.`,'Dat stel je in, dat meet je niet.',r)]};})];
  if(ond==='eerlijk')return paren.flatMap(([p,f])=>[true,false].map(ok=>{
    const c1=beginstand(p);const c2={...c1,[f.id]:ander(f,c1[f.id],r)};let g=null;if(!ok){g=kies(p.factoren.filter(x=>x!==f),r);c2[g.id]=ander(g,c1[g.id],r);}
    const gelijk=p.factoren.find(x=>x!==f&&x!==g);
    return {id:`e-${p.id}-${f.id}-${ok}`,soort:`e-${p.id}-${f.id}`,ond,label:p.id+ok,tag:'eerlijk of niet?',vraag:onderzoeksvraag(p,f),groot:'Is dit een eerlijk onderzoek?',beeld:{k:'duo',id:p.id,c:[c1,c2],fid:f.id},kort:ok?`Eerlijk: alleen ${lid(f.naam)} verandert.`:`Niet eerlijk: ook ${lid(g.naam)} verandert.`,stappen:ok?[
      keuze('Kies',['Ja, er verandert maar één ding','Nee, er veranderen twee dingen'],'Vergelijk de twee proeven, regel voor regel.',`Alleen ${lid(f.naam)} is anders.`,'Tel hoeveel dingen er anders zijn.',r,true)]:[
      {soort:'keuze',titel:'Kies',goed:1,opties:[{v:0,t:'Ja, er verandert maar één ding'},{v:1,t:'Nee, er veranderen twee dingen'}],hint:'Vergelijk de twee proeven, regel voor regel.',waarom:`${hoofd(lid(f.naam))} én ${lid(g.naam)} zijn anders.`,tip:'Tel hoeveel dingen er anders zijn.'},
      keuze('Wat moet je gelijk maken?',[g.naam,f.naam,...(gelijk?[gelijk.naam]:[p.meet.naam])].map(hoofd),'Wat je onderzoekt, mag wel verschillen.',`Maak ${lid(g.naam)} bij beide hetzelfde. Dan komt het verschil door ${lid(f.naam)}.`,'Kijk wat er in de onderzoeksvraag staat.',r)]};}));
  if(ond==='meten')return PROEVEN.flatMap(p=>{
    const f=p.factoren.find(x=>x.soort==='getal'),c={...beginstand(p),[f.id]:kies(waarden(f),r)},k=10**p.meet.d,M=Math.round(p.model(c)*k),s=Math.max(2,Math.round(p.fout(p.model(c))*k));
    const a=1+Math.floor(r()*s),b=a===s?1:a+1; // drie verschillende metingen met een mooi gemiddelde
    const drie=schud([M-a-b,M+a,M+b],r).map(x=>x/k),g=M/k,d=p.meet.d,rij=a=>a.map(x=>nl(x,d));
    const uit=Math.round(M*(r()<.5?1.6:.45))/k,vier=schud([...drie,uit],r),waar=`${hoofd(p.naam==='Suiker oplossen'?'suiker oplossen':p.naam.toLowerCase())}, ${f.naam} ${toonFactor(f,c[f.id])}`;
    const G=(titel,hint)=>({soort:'getal',titel,goed:g,marge:.5/k+1e-9,eenheid:p.meet.eenheid,hint,waarom:`${rij(drie).join(' + ')} = ${nl(drie.reduce((x,y)=>x+y,0),d)}. Gedeeld door 3 is dat ${toonMeet(p,g)}.`,tip:'Tel de drie metingen op en deel door 3.'});
    return [
      {id:`g-${p.id}-${M}`,soort:'g-'+p.id,ond,label:'gemiddelde',tag:'gemiddelde',vraag:`${waar}. Je mat drie keer.`,groot:'Wat is het gemiddelde?',beeld:{k:'tabel',kop:`${kortMeet(p)} (${p.meet.eenheid})`,w:rij(drie)},kort:`Gemiddelde van ${rij(drie).join(' · ')} is ${toonMeet(p,g)}`,stappen:[
        keuze('Hoe reken je dat uit?',['Alles optellen en delen door 3','De hoogste en de laagste optellen','De middelste meting opschrijven'],'Elke meting telt even zwaar mee.','Optellen en delen door het aantal metingen.','Dan doet niet elke meting mee.',r),G('Reken het gemiddelde uit','Optellen en dan delen door 3.')]},
      {id:`x-${p.id}-${M}-${uit}`,soort:'x-'+p.id,ond,label:'uitschieter',tag:'uitschieter',vraag:`${waar}. Je mat vier keer.`,groot:'Welke meting klopt waarschijnlijk niet?',beeld:{k:'tabel',kop:`${kortMeet(p)} (${p.meet.eenheid})`,w:rij(vier)},na:{k:'tabel',kop:`${kortMeet(p)} (${p.meet.eenheid})`,w:rij(vier),fout:vier.indexOf(uit)},kort:`${toonMeet(p,uit)} is een uitschieter.`,stappen:[
        {soort:'keuze',titel:'Kies de uitschieter',goed:vier.indexOf(uit),opties:vier.map((x,v)=>({v,t:toonMeet(p,x)})),hint:'Welke waarde ligt ver van de andere drie?',waarom:`De andere metingen liggen rond ${toonMeet(p,g)}.`,tip:'Deze waarde ligt dicht bij twee andere.'},
        keuze('Wat doe je?',['Die meting opnieuw doen en erbij schrijven dat je dat deed','De meting stiekem weglaten','Het getal veranderen zodat het past'],'Wees eerlijk in je verslag.','Je verandert nooit je gegevens. Je meet opnieuw en je schrijft het op.','Dat is niet eerlijk. Een ander kan je onderzoek dan niet vertrouwen.',r)]}];
  });
  if(ond==='grafiek')return paren.map(([p,f])=>{
    const c=beginstand(p),pt=waarden(f).map(x=>({x,y:rondMeet(p,p.model({...c,[f.id]:x}))})),opt=conclusies(p,f),goed=juisteConclusie(p,f),ok=opt.find(o=>o[0]===goed);
    const beeld={k:'grafiek',id:p.id,fid:f.id,c,punten:pt},st=[];
    if(f.soort==='getal'){const q=kies(pt.slice(1,-1),r);const ver=Math.max(...pt.map(x=>x.y));
      st.push({soort:'getal',titel:`Lees af bij ${f.naam} ${toonFactor(f,q.x)}`,goed:q.y,marge:p.effect[f.id]==='gelijk'?.6:Math.max(ver*.05,.5/10**p.meet.d),eenheid:p.meet.eenheid,hint:'Ga vanaf de horizontale as recht omhoog naar het punt. Ga dan naar links.',waarom:`Je leest ongeveer ${toonMeet(p,q.y)} af.`,tip:'Zoek eerst de goede plek op de horizontale as.'});}
    st.push(keuze('Welke conclusie past bij de grafiek?',[ok[1],...opt.filter(o=>o!==ok).map(o=>o[1])],f.soort==='getal'?'Loopt de lijn omhoog, omlaag of vlak?':'Vergelijk de hoogte van de staven.',p.waarom[f.id],'Dat zie je niet in de grafiek.',r));
    if(p.effect[f.id]==='gelijk')st.push(keuze('Je had voorspeld dat het wél uitmaakt. Is je onderzoek mislukt?',['Nee, je hebt nu een antwoord op je vraag','Ja, je moet meten tot je voorspelling klopt','Ja, een onderzoek moet een verschil laten zien'],'Waar gaat een onderzoek om: gelijk hebben of iets te weten komen?','“Het maakt niets uit” is ook een conclusie.','Een voorspelling mag fout zijn.',r));
    return {id:`r-${p.id}-${f.id}`,soort:`r-${p.id}-${f.id}`,ond,label:f.soort,tag:f.soort==='getal'?'lijngrafiek':'staafdiagram',vraag:onderzoeksvraag(p,f),groot:'Wat zegt de grafiek?',beeld,kort:ok[1],stappen:st};});
  if(ond==='ontwerpen')return ontwerpVragen(ond,r,{keuze,schud});
  return [];
}
export const ROUND_LEN=6,MASTER=5;
export function maakRonde(ond,r=Math.random){
  if(ond==='mix'){const l=ONDERDELEN.map(o=>schud(vragenVoor(o.id,r),r)),i=Math.floor(r()*l.length);return schud([...l.map(x=>x[0]),l[i].find(q=>q.soort!==l[i][0].soort)].slice(0,ROUND_LEN),r);}
  const alle=schud(vragenVoor(ond,r),r),uit=[],soort=new Set(),label={};
  for(const max of [2,3,6])for(const q of alle){if(uit.length>=ROUND_LEN)break;if(soort.has(q.soort)||(label[q.label]||0)>=max)continue;uit.push(q);soort.add(q.soort);label[q.label]=(label[q.label]||0)+1;}
  return schud(uit,r);
}
export function klopt(s,a){if(s.soort==='getal'){const v=typeof a==='number'?a:lees(a);return Number.isFinite(v)&&Math.abs(v-s.goed)<=s.marge+1e-9;}return a===s.goed;}

/* verslaghulp: platte tekst om te kopiëren; tabs zorgen dat de tabel in Word en Excel goed komt */
export function verslag(p,f,basis,rijen,voorspelling,conclusie){
  const gelijk=p.factoren.filter(x=>x!==f).map(x=>`- ${x.naam}: ${toonFactor(x,basis[x.id])}`),n=Math.max(1,...rijen.map(r=>r.w.length));
  return [`Onderzoek: ${p.naam.toLowerCase()} (model uit Oefenlab)`,'',`Onderzoeksvraag`,onderzoeksvraag(p,f),'','Voorspelling',voorspelling||'(vul zelf in)','','Werkwijze',p.hoe,`Ik verander: ${f.naam}`,`Ik meet: ${p.meet.naam}`,'Ik houd gelijk:',...gelijk,'','Resultaten',
    [`${f.naam}${f.eenheid?` (${f.eenheid})`:''}`,...Array.from({length:n},(_,i)=>`meting ${i+1} (${p.meet.eenheid})`),'gemiddelde'].join('\t'),
    ...rijen.map(r=>[f.soort==='keuze'?toonFactor(f,r.x):nl(r.x),...Array.from({length:n},(_,i)=>r.w[i]===undefined?'':nl(r.w[i],p.meet.d)),toonGem(p,r.g)].join('\t')),'','Conclusie',conclusie||'(vul zelf in)'].join('\n');
}

/* ---------- Uitleg ---------- één onderzoek als rode draad: de stuiterbal */
const SB=proef('stuiterbal'),sb=(h,x={})=>({hoogte:h,bal:'stuiter',vloer:'tegel',...x});
export const UITLEG={
  waarnemen:[
    {id:'waarnemen-waarneming',h:'Waarnemen',p:'Een <b>waarneming</b> is wat je merkt met je zintuigen. Je ziet, hoort, voelt of ruikt iets. Je zegt er nog geen verklaring bij.',b:{k:'woorden'}},
    {id:'waarnemen-ogen',h:'Je ogen foppen je',p:'De onderste lijn lijkt langer. Meet je ze, dan zijn ze <b>even lang</b>.',b:{k:'lijnen',liniaal:true}},
    {id:'waarnemen-huid',h:'Je huid fopt je ook',p:'Uit koud water voelt lauw water warm. Uit warm water voelt hetzelfde water koud. Een <b>thermometer</b> heeft daar geen last van.',b:{k:'handen',fase:2}},
    {id:'waarnemen-meten',h:'Meten',p:'Een <b>meting</b> geeft een getal met een eenheid, zoals 80 cm. Daarmee kun je eerlijk vergelijken.',b:{k:'proef',id:'stuiterbal',c:sb(100),p:1}},
    {id:'waarnemen-concluderen',h:'Concluderen',p:'Een <b>conclusie</b> bedenk je ná de proef. Die geeft antwoord op je vraag. Een <b>voorspelling</b> doe je ervóór.',b:{k:'stappen'}},
  ],
  vraag:[
    {id:'vraag-nieuwsgierig',h:'Begin met nieuwsgierig zijn',p:'“Kun je een ballon opblazen in een fles?” is een leuke vraag. Het antwoord is alleen <b>ja of nee</b>. Dan ben je snel klaar.',b:{k:'ballon',id:'fles',keus:'dicht',p:1}},
    {id:'vraag-meetbaar',h:'Maak er een meetbare vraag van',p:'Vraag verder: <b>waar hangt het van af?</b> Met een gaatje lukt het wel. Hoe groot moet dat gaatje zijn?',b:{k:'ballon',id:'fles',keus:'gat',p:1}},
    {id:'vraag-veranderen',h:'Eén ding veranderen',p:'In een goede onderzoeksvraag staat <b>één ding dat je verandert</b>. Bijvoorbeeld de valhoogte van een bal.',b:{k:'proef',id:'stuiterbal',c:sb(160),p:0}},
    {id:'vraag-meten',h:'Eén ding meten',p:'En er staat <b>één ding dat je meet</b>. Bijvoorbeeld hoe hoog de bal stuitert.',b:{k:'proef',id:'stuiterbal',c:sb(160),p:1}},
    {id:'vraag-opschrijven',h:'Zo schrijf je hem op',p:'<b>“Hoe hangt de stuiterhoogte af van de valhoogte?”</b> Eerst wat je meet, dan wat je verandert.',b:{k:'grafiek',id:'stuiterbal',fid:'hoogte',c:sb(100),punten:[]}},
  ],
  eerlijk:[
    {id:'eerlijk-niet',h:'Niet eerlijk',p:'Links valt een stuiterbal op tegels. Rechts valt een tennisbal op tapijt. Komt het verschil door de <b>bal</b> of door de <b>vloer</b>? Dat weet je niet.',b:{k:'duo',id:'stuiterbal',c:[sb(100),sb(100,{bal:'tennis',vloer:'tapijt'})],fid:'bal'}},
    {id:'eerlijk-wel',h:'Wel eerlijk',p:'Nu is alleen de <b>bal</b> anders. De hoogte en de vloer zijn gelijk. Het verschil komt dus door de bal.',b:{k:'duo',id:'stuiterbal',c:[sb(100),sb(100,{bal:'tennis'})],fid:'bal'}},
    {id:'eerlijk-gelijk',h:'Wat houd je gelijk?',p:'Maak een lijstje van alles wat invloed kan hebben. Kies er één om te veranderen. <b>De rest houd je gelijk.</b>',b:{k:'proef',id:'oplossen',c:{temperatuur:20,vorm:'klontje',roeren:'nee'},p:.4}},
    {id:'eerlijk-slinger',h:'Verrassing bij de slinger',p:'Veel mensen denken dat een zware slinger sneller gaat. Verander alleen de <b>massa</b> en meet. De tijd blijft gelijk.',b:{k:'duo',id:'slinger',c:[{lengte:50,massa:50,hoek:10},{lengte:50,massa:250,hoek:10}],fid:'massa'}},
  ],
  meten:[
    {id:'meten-vaker',h:'Meet vaker',p:'Meet je drie keer, dan krijg je bijna nooit drie keer precies hetzelfde. Dat is normaal. Het heet <b>meetonzekerheid</b>.',b:{k:'tabel',kop:'stuiterhoogte (cm)',w:['79','82','79']}},
    {id:'meten-gemiddelde',h:'Reken het gemiddelde uit',p:'Tel de metingen op: 79 + 82 + 79 = 240. Deel door 3: 240 : 3 = <b>80 cm</b>.',b:{k:'tabel',kop:'stuiterhoogte (cm)',w:['79','82','79'],gem:'80'}},
    {id:'meten-uitschieter',h:'Een uitschieter',p:'36 cm ligt ver van de rest. Dat is een <b>uitschieter</b>. Misschien keek je verkeerd. Meet opnieuw en schrijf op dat je dat deed.',b:{k:'tabel',kop:'stuiterhoogte (cm)',w:['79','82','36','79'],fout:2}},
    {id:'meten-tabel',h:'Een nette tabel',p:'In de <b>eerste kolom</b> staat wat je verandert. Daarnaast staat wat je meet. De <b>eenheid</b> staat boven de kolom.',b:{k:'meettabel',kop:['valhoogte (cm)','stuiterhoogte (cm)'],rijen:[['40','32'],['80','64'],['120','96'],['160','128']]}},
  ],
  grafiek:[
    {id:'grafiek-assen',h:'De assen',p:'<b>Horizontaal</b> (→) zet je wat je verandert. <b>Verticaal</b> (↑) zet je wat je meet. Schrijf de eenheid erbij.',b:{k:'grafiek',id:'stuiterbal',fid:'hoogte',c:sb(100),punten:[]}},
    {id:'grafiek-punten',h:'De punten',p:'Zet voor elke meting een punt. Bij 80 cm valhoogte hoort 64 cm stuiterhoogte.',b:{k:'grafiek',id:'stuiterbal',fid:'hoogte',c:sb(100),punten:[40,80,120,160,200].map(x=>({x,y:SB.model(sb(x))})),lijn:false}},
    {id:'grafiek-lijn',h:'Een vloeiende lijn',p:'Trek een <b>vloeiende lijn</b> langs de punten. Verbind ze niet van punt naar punt met een liniaal.',b:{k:'grafiek',id:'stuiterbal',fid:'hoogte',c:sb(100),punten:[40,80,120,160,200].map(x=>({x,y:SB.model(sb(x))})),lijn:true}},
    {id:'grafiek-antwoord',h:'De lijn vertelt het antwoord',p:'<b>Omhoog:</b> meer van het één geeft meer van het ander. <b>Omlaag:</b> juist minder. <b>Vlak:</b> het maakt niets uit. Hier duurt oplossen korter in warm water.',b:{k:'grafiek',id:'oplossen',fid:'temperatuur',c:{temperatuur:20,vorm:'klontje',roeren:'nee'},punten:waarden(proef('oplossen').factoren[0]).map(x=>({x,y:proef('oplossen').model({temperatuur:x,vorm:'klontje',roeren:'nee'})})),lijn:true}},
    {id:'grafiek-conclusie',h:'De conclusie',p:'Geef <b>antwoord op je onderzoeksvraag</b>. “Hoe hoger ik de bal laat vallen, hoe hoger hij stuitert.” Vergelijk met je voorspelling. Die mag fout zijn.',b:{k:'stappen'}},
  ],
  ontwerpen:ONTWERPUITLEG,
};
