/* kern.js – leerstof, schalen, vragen en nakijken van Meetinstrumenten aflezen.
   Geen DOM: te testen met Node (bronnen/tests/meetinstrumenten.test.mjs). */

export const ONDERDELEN=[
  {id:'kiezen',titel:'Het juiste instrument kiezen',desc:'Wat meet je, waarmee en in welke eenheid?',ex:'hoe lang duurt het? → stopwatch, in seconden'},
  {id:'analoog',titel:'Analoog en digitaal',desc:'Een wijzer of schaal lees je anders dan cijfers.',ex:'wijzer → analoog, cijfers → digitaal'},
  {id:'schaal',titel:'Een schaal aflezen',desc:'Zoek uit hoeveel één streepje is. Lees daarna af.',ex:'van 20 naar 30 in 5 stukjes → 2 per streepje'},
  {id:'precies',titel:'Precies aflezen',desc:'Let op de nul, je ooghoogte en de holle waterspiegel.',ex:'van boven kijken → te hoog aflezen'},
];

/* ---------- grootheden en instrumenten ---------- */
export const GROOTHEDEN=[
  {id:'lengte',eenheden:'mm, cm, m en km',eenheid:'cm',ins:'liniaal'},
  {id:'tijd',eenheden:'s, min en h',eenheid:'s',ins:'stopwatch'},
  {id:'temperatuur',eenheden:'°C',eenheid:'°C',ins:'thermometer'},
  {id:'massa',eenheden:'g en kg',eenheid:'g',ins:'weegschaal'},
  {id:'volume',eenheden:'mL en L',eenheid:'mL',ins:'maatcilinder'},
];
export const INSTRUMENTEN=[
  {id:'liniaal',naam:'Liniaal',meet:'lengte',uitleg:'Een liniaal meet lengte. De grote getallen zijn centimeters. Elk klein streepje is 1 millimeter.',digitaal:false},
  {id:'stopwatch',naam:'Stopwatch',meet:'tijd',uitleg:'Een stopwatch meet hoe lang iets duurt. Er zijn stopwatches met een wijzer en met cijfers.',digitaal:true},
  {id:'thermometer',naam:'Thermometer',meet:'temperatuur',uitleg:'Een thermometer meet hoe warm of koud iets is. Lees af bij de bovenkant van de vloeistof.',digitaal:true},
  {id:'weegschaal',naam:'Weegschaal',meet:'massa',uitleg:'Een weegschaal meet massa. Massa is hoeveel stof er is. Zet de weegschaal eerst op nul.',digitaal:true},
  {id:'maatcilinder',naam:'Maatcilinder',meet:'volume',uitleg:'Een maatcilinder meet het volume van een vloeistof. Lees af op ooghoogte, bij de onderkant van de holle waterspiegel.',digitaal:false},
];
export const ins=id=>INSTRUMENTEN.find(i=>i.id===id);
export const groot=id=>GROOTHEDEN.find(g=>g.id===id);
export const SITUATIES=[
  ['Je wilt weten hoe lang een potlood is.','lengte'],['Je meet hoe breed je schrift is.','lengte'],
  ['Je wilt weten hoe lang het duurt tot water kookt.','tijd'],['Je meet hoe snel een knikker van een helling rolt.','tijd'],
  ['Je wilt weten hoe warm het water in een bekerglas is.','temperatuur'],['Je kijkt of de koelkast koud genoeg is.','temperatuur'],
  ['Je hebt precies 12 g zout nodig.','massa'],['Je wilt weten of twee steentjes even zwaar zijn.','massa'],
  ['Je hebt 25 mL water nodig voor een proef.','volume'],['Je wilt weten hoeveel olie er in een flesje zit.','volume'],
];
/* grootheid = meetwaarde + eenheid */
export const METINGEN=[['lengte','24','cm'],['tijd','90','s'],['temperatuur','21','°C'],['massa','350','g'],['volume','60','mL'],['lengte','3','km'],['massa','2','kg']];

/* ---------- schalen ---------- stap = één streepje, getal = afstand tussen twee getallen */
export const SCHALEN=[
  {id:'mc100',ins:'maatcilinder',naam:'Maatcilinder tot 100 mL',min:0,max:100,stap:2,getal:10,eenheid:'mL'},
  {id:'mc50',ins:'maatcilinder',naam:'Maatcilinder tot 50 mL',min:0,max:50,stap:1,getal:10,eenheid:'mL'},
  {id:'mc250',ins:'maatcilinder',naam:'Maatcilinder tot 250 mL',min:0,max:250,stap:10,getal:50,eenheid:'mL'},
  {id:'mc10',ins:'maatcilinder',naam:'Maatcilinder tot 10 mL',min:0,max:10,stap:.2,getal:1,eenheid:'mL'},
  {id:'buiten',ins:'thermometer',naam:'Buitenthermometer',min:-20,max:40,stap:2,getal:10,eenheid:'°C'},
  {id:'lab',ins:'thermometer',naam:'Thermometer voor proeven',min:0,max:100,stap:2,getal:20,eenheid:'°C'},
  {id:'koorts',ins:'thermometer',naam:'Koortsthermometer',min:35,max:42,stap:.1,getal:1,eenheid:'°C'},
  {id:'liniaal',ins:'liniaal',naam:'Liniaal',min:0,max:8,stap:.1,getal:1,eenheid:'cm'},
  {id:'stopwatch',ins:'stopwatch',naam:'Stopwatch met wijzer',min:0,max:60,stap:1,getal:5,eenheid:'s'},
  {id:'keuken',ins:'weegschaal',naam:'Keukenweegschaal met wijzer',min:0,max:500,stap:10,getal:100,eenheid:'g'},
];
export const schaal=id=>SCHALEN.find(s=>s.id===id);
const rond=x=>Math.round(x*1000)/1000;
export const decimalen=s=>s.stap<1?1:0;
export const nl=(x,d=0)=>(d?x.toFixed(d):String(rond(x))).replace('.',',').replace('-','−');
export const toonWaarde=(s,w)=>`${nl(w,decimalen(s))} ${s.eenheid}`;
export const lees=t=>{const s=String(t).trim().replace('−','-').replace(',','.').replace(/\s*(mL|ml|°C|cm|s|g)$/,'');return /^[-+]?\d+(\.\d+)?$/.test(s)?Number(s):NaN;};
/* een waarde op een streepje, nooit bij een getal (dat is te makkelijk) en niet aan de rand */
export function kiesWaarde(s,r=Math.random){
  const n=Math.round((s.max-s.min)/s.stap),per=Math.round(s.getal/s.stap);let k;
  do{k=1+Math.floor(r()*(n-1));}while(k%per===0||k<n*.08||k>n*.94);
  return rond(s.min+k*s.stap);
}
export const goedAfgelezen=(s,w,a)=>Math.abs(a-w)<s.stap*.5-1e-9;
/* aanwijzing die past bij de fout */
export function leesTip(s,w,a){
  if(!Number.isFinite(a))return 'Vul een getal in, bijvoorbeeld 12 of 3,4.';
  const onder=rond(Math.floor(rond((w-s.min)/s.getal))*s.getal+s.min),boven=rond(onder+s.getal),streepjes=Math.round((w-onder)/s.stap);
  if(s.stap!==1&&Math.abs(a-(onder+streepjes))<1e-6)return `Je telde elk streepje als 1. Hier is één streepje ${nl(s.stap,decimalen(s))} ${s.eenheid}.`;
  if(s.stap<1&&Math.abs(a-(onder+streepjes/10))<1e-6)return `Je telde elk streepje als 0,1. Hier is één streepje ${nl(s.stap,1)} ${s.eenheid}.`;
  if(w<0&&Math.abs(a+w)<s.stap/2)return 'De temperatuur is onder nul. Zet er een minteken voor.';
  if(w<0&&a<0)return 'Onder nul tel je naar beneden: −2, −4, −6 …';
  if(Math.abs(a-(boven-streepjes*s.stap))<1e-6)return 'Je telde de verkeerde kant op. Begin bij het laagste getal.';
  if(Math.abs(Math.abs(a-w)-s.stap)<1e-6)return 'Je zit er één streepje naast. Tel nog eens rustig.';
  if(a<onder||a>boven)return `De stand zit tussen ${nl(onder)} en ${nl(boven)}.`;
  return `Begin bij ${nl(onder)} en tel de streepjes erbij. Eén streepje is ${nl(s.stap,decimalen(s))} ${s.eenheid}.`;
}
const stapHint=s=>`Van ${nl(s.min+s.getal)} naar ${nl(s.min+2*s.getal)} zijn ${Math.round(s.getal/s.stap)} stukjes. Reken uit: ${nl(s.getal)}\u00a0:\u00a0${Math.round(s.getal/s.stap)}.`;

/* digitale schermen */
export const DIGITAAL=[
  {ins:'stopwatch',scherm:'00:24,6',antwoord:24.6,eenheid:'s',hint:'Vóór de dubbele punt staan de minuten. Daarna komen de seconden.'},
  {ins:'stopwatch',scherm:'01:15,0',antwoord:75,eenheid:'s',hint:'Reken de minuut om: 1 minuut is 60 seconden.'},
  {ins:'stopwatch',scherm:'02:05,0',antwoord:125,eenheid:'s',hint:'Reken de minuten om: 2 minuten is 120 seconden.'},
  {ins:'thermometer',scherm:'36,8',antwoord:36.8,eenheid:'°C',hint:'Je leest de cijfers over, met de komma.'},
  {ins:'thermometer',scherm:'−4,5',antwoord:-4.5,eenheid:'°C',hint:'Let op het minteken.'},
  {ins:'weegschaal',scherm:'248',antwoord:248,eenheid:'g',hint:'Je leest de cijfers over.'},
  {ins:'weegschaal',scherm:'12,4',antwoord:12.4,eenheid:'g',hint:'Je leest de cijfers over, met de komma.'},
];

/* ---------- precies aflezen: het oog ----------
   hoogte: -1 (onder) … 0 (ooghoogte) … 1 (boven). De schaal staat op de wand aan de kant van het oog.
   De kijklijn gaat van het oog naar het midden van de waterspiegel; waar hij de wand kruist lees je af. */
export const OOG={afstandOog:230,straal:34,opslag:150}; // pixels in de tekening
export function schijnbaar(hoogte){ // verschuiving op de schaal in pixels, omhoog is positief
  return hoogte*OOG.opslag*OOG.straal/(OOG.afstandOog+OOG.straal);
}

/* ---------- vragen ---------- */
export const schud=(a,r=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const kies=(a,r)=>a[Math.floor(r()*a.length)];
const keuze=(titel,opties,hint,waarom,tip,r)=>({soort:'keuze',titel,goed:0,opties:schud(opties.map((t,v)=>({v,t})),r),hint,waarom,tip});
const hoofd=t=>t[0].toUpperCase()+t.slice(1);
const de={liniaal:'een liniaal',stopwatch:'een stopwatch',thermometer:'een thermometer',weegschaal:'een weegschaal',maatcilinder:'een maatcilinder'};

function schaalVraag(s,w,r){
  const d=decimalen(s),per=Math.round(s.getal/s.stap),onder=rond(Math.floor(rond((w-s.min)/s.getal))*s.getal+s.min);
  const fout=[...new Set([1,s.getal,per,rond(s.stap*5),rond(s.stap/2),.1,.5])].filter(x=>x!==s.stap&&x>=.1&&(x<1||Number.isInteger(x)));
  return {id:`s-${s.id}-${w}`,soort:'s-'+s.id,ond:'schaal',label:s.ins,vraag:`Bekijk de ${s.ins}.`,groot:'Hoeveel lees je af?',beeld:{k:'schaal',id:s.id,waarde:w},kort:`${s.naam}: ${toonWaarde(s,w)}`,stappen:[
    keuze('Hoeveel is één streepje?',[s.stap,...schud(fout,r).slice(0,3)].map(x=>`${nl(x,x<1?1:0)} ${s.eenheid}`),stapHint(s),`Van ${nl(s.min+s.getal)} naar ${nl(s.min+2*s.getal)} zijn ${per} stukjes: ${nl(s.getal)}\u00a0:\u00a0${per}\u00a0=\u00a0${nl(s.stap,d)}.`,'Tel de stukjes tussen twee getallen.',r),
    {soort:'getal',titel:'Lees de stand af',goed:w,schaal:s.id,eenheid:s.eenheid,hint:`Zoek het getal eronder en tel door met stappen van ${nl(s.stap,d)}.`,waarom:`Vanaf ${nl(onder)} tel je ${Math.round((w-onder)/s.stap)} streepjes van ${nl(s.stap,d)}: ${toonWaarde(s,w)}.`,tip:''}]};
}
export function vragenVoor(ond,r=Math.random){
  if(ond==='mix')return ONDERDELEN.flatMap(o=>vragenVoor(o.id,r));
  if(ond==='kiezen')return [
    ...SITUATIES.map(([t,g],i)=>{const G=groot(g),I=ins(G.ins);return {id:'k-'+i,soort:'k-'+g,ond,label:'situatie → instrument',vraag:'Waarmee meet je dit?',groot:t,beeld:{k:'raster',ids:schud(INSTRUMENTEN.map(x=>x.id),r)},na:{k:'instrument',id:I.id},kort:`${hoofd(g)} → ${I.naam.toLowerCase()}, in ${G.eenheid}`,stappen:[
      {soort:'plaatje',titel:'Kies het instrument',goed:I.id,ids:schud([I.id,...schud(INSTRUMENTEN.filter(x=>x!==I),r).slice(0,3).map(x=>x.id)],r),hint:'Bedenk eerst wat je wilt weten: lengte, tijd, temperatuur, massa of volume.',waarom:`Je meet ${g}. Dat doe je met ${de[I.id]}.`,tip:'Daarmee meet je iets anders.'},
      keuze('Welke eenheden horen erbij?',[G.eenheden,...schud(GROOTHEDEN.filter(x=>x!==G),r).slice(0,2).map(x=>x.eenheden)],`Je meet ${g}. Welke eenheid ken je daarvan?`,`${hoofd(g)} meet je in ${G.eenheden}.`,`Dat is geen eenheid van ${g}.`,r)]};}),
    ...METINGEN.map(([g,m,e],i)=>({id:'m-'+i,soort:'m-'+i,ond,label:'grootheid en eenheid',vraag:'Bekijk deze meting.',groot:`${g} = ${m} ${e}`,beeld:{k:'meting',delen:[g,m,e]},na:{k:'meting',delen:[g,m,e],namen:true},kort:`${g} (grootheid) = ${m} (meetwaarde) ${e} (eenheid)`,stappen:[
      keuze('Wat is de grootheid?',[g,m,e],'De grootheid is wat je meet.',`${hoofd(g)} is wat je meet.`,'De grootheid is een woord, geen getal of afkorting.',r),
      keuze('Wat is de eenheid?',[e,g,m],'De eenheid staat achter het getal.',`${e} is de eenheid. Het getal ${m} is de meetwaarde.`,'De eenheid is de maat waarin je meet.',r)]}))];
  if(ond==='analoog'){
    const A=['keuken','stopwatch','buiten','lab'].map(id=>{const s=schaal(id),w=kiesWaarde(s,r);return {id:`a-${id}-${w}`,soort:'a-'+id,s,w};});
    return [
      ...A.map(({id,soort,s,w})=>({id,soort,ond,label:'aflezen',vraag:'Bekijk het instrument.',groot:'Analoog of digitaal? En wat lees je af?',beeld:{k:'schaal',id:s.id,waarde:w},kort:`Analoog: ${toonWaarde(s,w)}`,stappen:[
        keuze('Welke soort is het?',['Analoog','Digitaal'],'Zie je een schaal met streepjes, of cijfers op een scherm?','Analoog: je leest zelf af op een schaal.','Kijk of je streepjes ziet of cijfers.',r),
        {soort:'getal',titel:'Lees de stand af',goed:w,schaal:s.id,eenheid:s.eenheid,hint:`Eén streepje is ${nl(s.stap)} ${s.eenheid}.`,waarom:`Je leest af: ${toonWaarde(s,w)}.`,tip:''}]})),
      ...DIGITAAL.map((d,i)=>({id:'d-'+i,soort:'d-'+i,ond,label:'aflezen',vraag:'Bekijk het instrument.',groot:'Analoog of digitaal? En wat lees je af?',beeld:{k:'digitaal',ins:d.ins,scherm:d.scherm},kort:`Digitaal: ${nl(d.antwoord)} ${d.eenheid}`,stappen:[
        keuze('Welke soort is het?',['Digitaal','Analoog'],'Zie je een schaal met streepjes, of cijfers op een scherm?','Digitaal: de meetwaarde staat in cijfers op het scherm.','Kijk of je streepjes ziet of cijfers.',r),
        {soort:'getal',titel:`Hoeveel ${d.eenheid==='s'?'seconden':d.eenheid==='g'?'gram':'graden'} is dat?`,goed:d.antwoord,eenheid:d.eenheid,hint:d.hint,waarom:`${d.scherm} op het scherm is ${nl(d.antwoord)} ${d.eenheid}.`,tip:d.hint}]})),
      {id:'w-nauw',soort:'w',ond,label:'waar of niet',vraag:'Is dit waar?',groot:'Een digitaal instrument meet altijd nauwkeuriger dan een analoog instrument.',beeld:{k:'paar'},kort:'Digitaal is niet altijd nauwkeuriger.',stappen:[keuze('Kies',['Niet waar','Waar'],'Denk aan een weegschaal die alleen hele kilogrammen toont.','Het hangt af van het instrument en van hoe klein de stapjes zijn.','Veel cijfers zeggen nog niets over hoe goed het instrument is.',r)]}];
  }
  if(ond==='schaal')return SCHALEN.map(s=>schaalVraag(s,kiesWaarde(s,r),r));
  if(ond==='precies'){
    const oog=[[.9,'Te hoog','Het oog zit te hoog. De kijklijn kruist de schaal boven de waterspiegel.'],[0,'Precies goed','Het oog zit op ooghoogte. De kijklijn loopt recht.'],[-.9,'Te laag','Het oog zit te laag. De kijklijn kruist de schaal onder de waterspiegel.']];
    const L=schaal('liniaal');
    const nul=[.5,1,1.5,2].map(b=>{const l=rond(2+Math.floor(r()*35)/10);return {id:`n-${b}-${l}`,soort:'n-'+b,ond,label:'nulpunt',vraag:`Het potlood begint niet bij 0, maar bij ${nl(b,1)} cm.`,groot:'Hoe lang is het potlood?',beeld:{k:'liniaal',begin:b,lengte:l},kort:`Van ${nl(b,1)} tot ${nl(b+l,1)} cm is ${nl(l,1)} cm lang.`,stappen:[
      {soort:'getal',titel:'Waar eindigt het potlood?',goed:rond(b+l),schaal:'liniaal',eenheid:'cm',hint:'Lees af bij de punt. Elk klein streepje is 0,1 cm.',waarom:`De punt is bij ${nl(b+l,1)} cm.`,tip:''},
      {soort:'getal',titel:'Hoe lang is het potlood?',goed:l,schaal:'liniaal',eenheid:'cm',hint:'Reken uit: eind min begin.',waarom:`${nl(b+l,1)} − ${nl(b,1)} = ${nl(l,1)} cm.`,tip:`Trek het begin (${nl(b,1)} cm) ervan af.`,eigenTip:true}]};});
    const men=['mc100','mc50','mc250'].map(id=>{const s=schaal(id),w=kiesWaarde(s,r);return {id:`h-${id}-${w}`,soort:'h-'+id,ond,label:'waterspiegel',vraag:'De waterspiegel is hol.',groot:'Waar lees je af, en hoeveel is het?',beeld:{k:'schaal',id,waarde:w,bol:true},kort:`Onderkant van de waterspiegel: ${toonWaarde(s,w)}`,stappen:[
      keuze('Waar lees je af?',['Bij de onderkant van de holle waterspiegel','Bij de hoge rand tegen het glas','Halverwege de rand en de onderkant'],'Water kruipt langs het glas een beetje omhoog.','Lees altijd af bij het laagste punt.','Dat punt staat te hoog.',r),
      {soort:'getal',titel:'Hoeveel lees je af?',goed:w,schaal:id,eenheid:s.eenheid,hint:`Eén streepje is ${nl(s.stap)} ${s.eenheid}.`,waarom:`De onderkant staat bij ${toonWaarde(s,w)}.`,tip:''}]};});
    return [
      ...oog.map(([h,a,w],i)=>({id:'o-'+i,soort:'o-'+i,ond,label:'ooghoogte',vraag:'Bekijk waar het oog zit.',groot:'Iemand leest de maatcilinder af. Wat leest deze persoon?',beeld:{k:'oog',hoogte:h},na:{k:'oog',hoogte:h,lijn:true},kort:w,stappen:[
        keuze('Deze persoon leest …',[a,...oog.map(x=>x[1]).filter(x=>x!==a)],'Trek in gedachten een lijn van het oog naar de waterspiegel. Waar gaat die door de schaal?',w,'Let op waar de lijn de schaal kruist.',r),
        ...(h?[keuze('Wat moet deze persoon doen?',[h>0?'Door de knieën gaan tot ooghoogte':'De maatcilinder op tafel zetten en op ooghoogte kijken',h>0?'Op een stoel gaan staan':'Nog lager gaan zitten','De maatcilinder schuin houden'],'De kijklijn moet recht lopen.','Op ooghoogte loopt de kijklijn recht en lees je de goede waarde af.','Dan loopt de kijklijn nog steeds schuin.',r)]:[])]})),
      ...men,...nul,
      {id:'t-nul',soort:'t',ond,label:'op nul zetten',vraag:'Je wilt 20 g zout afwegen in een bakje.',groot:'Het lege bakje weegt 35 g. Wat doe je eerst?',beeld:{k:'digitaal',ins:'weegschaal',scherm:'35'},na:{k:'digitaal',ins:'weegschaal',scherm:'0'},kort:'Eerst het bakje erop, dan op nul zetten.',stappen:[
        keuze('Kies',['Het bakje erop zetten en op nul zetten','Het zout erin doen tot er 20 g staat','Het bakje weglaten en het zout op de weegschaal strooien'],'Je wilt alleen het zout wegen.','Daarna telt de weegschaal alleen het zout. Deze knop heet vaak TARE.','Dan weeg je het bakje mee, of je maakt de weegschaal vies.',r)]}];
  }
  return [];
}
export const ROUND_LEN=6,MASTER=5;
export function maakRonde(ond,r=Math.random){
  if(ond==='mix'){const l=ONDERDELEN.map(o=>schud(vragenVoor(o.id,r),r)),uit=l.map(x=>x[0]);
    for(const i of schud([0,1,2,3],r).slice(0,2))uit.push(l[i].find(q=>q.soort!==l[i][0].soort));return schud(uit,r);}
  const alle=schud(vragenVoor(ond,r),r),uit=[],soort=new Set(),label={};
  for(const max of [2,3,6])for(const q of alle){if(uit.length>=ROUND_LEN)break;if(soort.has(q.soort)||(label[q.label]||0)>=max)continue;uit.push(q);soort.add(q.soort);label[q.label]=(label[q.label]||0)+1;}
  return schud(uit,r);
}
export function klopt(stap,a){
  if(stap.soort==='getal'){const v=typeof a==='number'?a:lees(a);if(!Number.isFinite(v))return false;return stap.schaal?goedAfgelezen(schaal(stap.schaal),stap.goed,v):Math.abs(v-stap.goed)<1e-6;}
  return a===stap.goed;
}
export function tipVoor(stap,a){return stap.soort==='getal'&&stap.schaal&&!stap.eigenTip?leesTip(schaal(stap.schaal),stap.goed,lees(a)):stap.tip;}

/* ---------- Uitleg ---------- */
export const UITLEG={
  kiezen:[
    {id:'kiezen-weten',h:'Wat wil je weten?',p:'Bedenk eerst wat je meet. Dat heet de <b>grootheid</b>: lengte, tijd, temperatuur, massa of volume.',b:{k:'raster',ids:INSTRUMENTEN.map(i=>i.id),namen:true}},
    {id:'kiezen-grootheid',h:'Grootheid, meetwaarde, eenheid',p:'In <b>lengte = 24 cm</b> is lengte de grootheid, 24 de <b>meetwaarde</b> en cm de <b>eenheid</b>. Zonder eenheid zegt het getal niets.',b:{k:'meting',delen:['lengte','24','cm'],namen:true}},
    ...INSTRUMENTEN.map(i=>({id:`kiezen-${i.id}`,h:`${i.naam}: ${i.meet}`,p:`${i.uitleg} <b>Eenheden:</b> ${groot(i.meet).eenheden}.`,b:{k:'instrument',id:i.id}})),
  ],
  analoog:[
    {id:'analoog-soorten',h:'Twee soorten',p:'Een <b>analoog</b> instrument heeft een schaal met streepjes. Jij leest af waar de wijzer of de vloeistof staat. Een <b>digitaal</b> instrument toont cijfers.',b:{k:'paar'}},
    {id:'analoog-wijzer',h:'Een wijzer aflezen',p:'Kijk recht voor de wijzer. Zoek eerst het getal dat hij net voorbij is. Tel daarna de streepjes.',b:{k:'schaal',id:'keuken',waarde:240}},
    {id:'analoog-cijfers',h:'Cijfers aflezen',p:'Bij een digitaal instrument lees je de cijfers over. Vergeet de <b>eenheid</b> niet en let op de <b>komma</b>.',b:{k:'digitaal',ins:'weegschaal',scherm:'12,4'}},
    {id:'analoog-stopwatch',h:'De digitale stopwatch',p:'<b>01:15,0</b> betekent 1 minuut en 15 seconden. Samen is dat 60 + 15 = <b>75 s</b>. Het is dus geen 115 seconden.',b:{k:'digitaal',ins:'stopwatch',scherm:'01:15,0'}},
    {id:'analoog-beter',h:'Is digitaal beter?',p:'Niet altijd. Een digitaal instrument leest makkelijker af. Hoe <b>nauwkeurig</b> het is, hangt af van het instrument en van de kleinste stap.',b:{k:'paar'}},
  ],
  schaal:[
    {id:'schaal-getallen',h:'Stap 1: zoek twee getallen',p:'Kijk eerst naar de getallen op de schaal. Hier staan <b>20</b> en <b>30</b> naast elkaar. Daartussen zit 10 mL.',b:{k:'schaal',id:'mc100',waarde:26,tussen:[20,30]}},
    {id:'schaal-stukjes',h:'Stap 2: tel de stukjes',p:'Tel de <b>stukjes</b> tussen 20 en 30. Het zijn er <b>5</b>. Tel dus de ruimtes, niet de streepjes.',b:{k:'schaal',id:'mc100',waarde:26,tussen:[20,30],tel:true}},
    {id:'schaal-streepje',h:'Stap 3: reken één streepje uit',p:'10 mL verdeeld over 5 stukjes: 10 : 5 = 2. <b>Eén streepje is 2 mL.</b>',b:{k:'schaal',id:'mc100',waarde:26,tussen:[20,30],tel:true}},
    {id:'schaal-tel-door',h:'Stap 4: tel door',p:'Begin bij het getal eronder en tel door: 20, 22, 24, <b>26</b>. Er zit <b>26 mL</b> in.',b:{k:'schaal',id:'mc100',waarde:26,pijl:true}},
    {id:'schaal-anders',h:'Elke schaal is anders',p:'Op deze maatcilinder is één streepje <b>10 mL</b>: van 100 naar 150 zijn 5 stukjes. Reken het dus elke keer opnieuw uit.',b:{k:'schaal',id:'mc250',waarde:130,tussen:[100,150],tel:true}},
    {id:'schaal-onder-nul',h:'Onder nul',p:'Onder nul tel je naar beneden: 0, −2, −4, −6, <b>−8</b>. Het is dus <b>−8 °C</b>.',b:{k:'schaal',id:'buiten',waarde:-8,pijl:true}},
  ],
  precies:[
    {id:'precies-nul',h:'Begin bij nul',p:'Leg de <b>nul</b> van de liniaal bij het begin van het voorwerp. De nul zit vaak niet precies op de rand van de liniaal.',b:{k:'liniaal',begin:0,lengte:5.4}},
    {id:'precies-begin',h:'Begint het niet bij nul?',p:'Dan reken je: <b>eind min begin</b>. Dit potlood loopt van 1,0 tot 6,4 cm. Het is 6,4 − 1,0 = <b>5,4 cm</b> lang.',b:{k:'liniaal',begin:1,lengte:5.4}},
    {id:'precies-hol',h:'De holle waterspiegel',p:'Water kruipt langs glas een beetje omhoog. De waterspiegel is daardoor <b>hol</b>. Lees af bij de <b>onderkant</b>.',b:{k:'schaal',id:'mc50',waarde:33,bol:true,pijl:true}},
    {id:'precies-ooghoogte',h:'Op ooghoogte',p:'Zet de maatcilinder op tafel en breng je ogen op de hoogte van de waterspiegel. De kijklijn loopt dan recht.',b:{k:'oog',hoogte:0,lijn:true}},
    {id:'precies-boven-onder',h:'Van boven of onder kijken',p:'Kijk je van <b>boven</b>, dan lees je te <b>hoog</b> af. Kijk je van <b>onder</b>, dan lees je te <b>laag</b> af. De kijklijn gaat dan schuin door de schaal.',b:{k:'oog',hoogte:.9,lijn:true}},
    {id:'precies-weegschaal',h:'De weegschaal op nul',p:'Weeg je iets in een bakje? Zet eerst het lege bakje erop en zet de weegschaal op <b>nul</b>. Daarna weeg je alleen de stof.',b:{k:'digitaal',ins:'weegschaal',scherm:'0'}},
  ],
};
