// Rekenkern van het lab Energie en vermogen (natuurkunde/NaSk 1).
// Bevat: apparaten in huis, energie en kosten, elektrisch vermogen, rendement, windvermogen en spanning,
// en de opgavengenerators voor Oefenen. Geen DOM: getest met node (bronnen/tests/energielab.test.mjs).

import {getalGoed,leesGetal as leesGedeeld,puntAanwijzing} from '../../gedeeld/nakijken.js';
export {puntAanwijzing};

/* ---------- niveaus en schrijfwijze ---------- */
export const NIVEAUS=[
  {id:'bb',naam:'basis',rang:0},
  {id:'kb',naam:'kader',rang:1,extra:'kWh en joule omrekenen, groepen en zekeringen'},
  {id:'gt',naam:'gl/tl',rang:2,extra:'kWh en joule omrekenen, groepen en zekeringen'},
  {id:'hv',naam:'havo/vwo',rang:3,extra:'kWh en joule omrekenen, groepen en zekeringen, spanning als energie per lading en windvermogen'},
];
const rang=id=>(NIVEAUS.find(n=>n.id===id)||NIVEAUS[2]).rang;
export const vanaf=(nv,min)=>rang(nv)>=rang(min);
// Zoals in Rekenen met formules: Binas vmbo-basis schrijft ":" en "×", de andere Binassen "/" en "·".
export const deel=nv=>nv==='bb'?' : ':' / ';
export const maal=nv=>nv==='bb'?' × ':' · ';
export const BINAS={
  energie:{bb:'tabel 9 en 10',kb:'tabel 12, nr. 3',gt:'tabel 12, nr. 3',hv:'tabel 35A4'},
  elvermogen:{bb:'tabel 10',kb:'tabel 12, nr. 2',gt:'tabel 12, nr. 2',hv:'tabel 35D1'},
  rendement:{bb:'tabel 9',kb:'tabel 10, nr. 5',gt:'tabel 10, nr. 5',hv:'tabel 35A4'},
};
// Formules in de schrijfwijze van het niveau.
export function formule(soort,nv){
  const d=deel(nv),m=maal(nv);
  return {
    energie:`E = P${m}t`,
    vermogen:`P = E${d}t`,
    elvermogen:`P = U${m}I`,
    stroom:`I = P${d}U`,
    rendement:nv==='bb'?'η = (E nuttig : E totaal) × 100%':nv==='hv'?'η = E nuttig / E in × 100%':'η = E af / E op × 100%',
    kosten:`kosten = E${m}prijs per kWh`,
  }[soort];
}

/* ---------- getallen ---------- */
export function komma(x,dec){
  if(!Number.isFinite(x))return '∞';
  let s;
  if(dec===undefined){
    const a=Math.abs(x);
    if(a!==0&&(a<0.001||a>=1e7)){const e=Math.floor(Math.log10(a)),mm=x/10**e;return `${komma(+mm.toFixed(2))} × 10${sup(e)}`;}
    s=a>=1000?String(Math.abs(x-Math.round(x))<1e-9?Math.round(x):+x.toPrecision(4)):String(+x.toPrecision(3));
  }else s=x.toFixed(dec);
  const [heel,frac]=s.replace('-','−').split('.');
  const h=heel.replace(/\B(?=(\d{3})+(?!\d))/g,' ');   // duizendtallen met een spatie: 3 600 000
  return frac?`${h},${frac}`:h;
}
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sup=n=>String(n).split('').map(c=>SUP[c]).join('');
export const euro=x=>'€ '+komma(Math.round(x*100+1e-6)/100,2);
// Leest "1,5", "1.5", "3 600 000", "3,6e6", "3,6 × 10^6", "3,6·10⁶", "€ 2,40".
// Getallen lezen en nakijken staat voor de hele site in gedeeld/nakijken.js.
// nv = het niveau van de leerling: op het vmbo is de marge minstens 5 %. Een opzoekvraag ('Zoek … op') houdt zijn eigen marge.
export const leesGetal=t=>leesGedeeld(t);
export const klopt=(gegeven,goed,rel=0.02,nv)=>getalGoed({antwoord:goed,tol:rel,niveau:nv==='hv'?'havo':nv},gegeven);
export const kloptStap=(st,gegeven,nv)=>klopt(gegeven,st.antwoord,st.rel,/^Zoek /.test(st.vraag)?undefined:nv);
// Bedragen: ook goed als het op hele centen is afgerond (€ 0,0256 → € 0,03).
export const kloptEuro=(gegeven,goed)=>getalGoed({antwoord:goed,tol:0.02,minMarge:0,afrond:2},gegeven);

/* ---------- natuurkunde ---------- */
export const NET=230;              // V, stopcontact
export const GROEP=16;             // A, gewone groep in de meterkast
export const KWH=3.6e6;            // J
export const energie=(P,t)=>P*t;
export const stroom=(P,U=NET)=>P/U;
export const rendement=(nuttig,totaal)=>nuttig/totaal*100;
export const kwh=(PW,uren)=>PW/1000*uren;
export const windvermogen=(rho,A,v)=>0.5*rho*A*v**3;
export const RHO_LUCHT=1.2;        // kg/m³ (rond 20 °C), in opgaven altijd gegeven

/* ---------- apparaten (voorbeeldwaarden, geen metingen) ---------- */
// nut: wat de nuttige energie is; eta: rendement in % als voorbeeld (alleen waar dat zinvol is).
export const APPARATEN=[
  {id:'led',naam:'ledlamp',P:8,uren:5,nut:'licht',eta:30,icoon:'lamp'},
  {id:'gloei',naam:'gloeilamp',P:60,uren:5,nut:'licht',eta:5,icoon:'lamp'},
  {id:'waterkoker',naam:'waterkoker',P:2200,uren:0.2,nut:'warmte in het water',eta:85,icoon:'koker'},
  {id:'fohn',naam:'föhn',P:1800,uren:0.15,nut:'warmte en beweging van lucht',eta:90,icoon:'fohn'},
  {id:'tv',naam:'televisie',P:100,uren:3,nut:'licht en geluid',eta:null,icoon:'tv'},
  {id:'laptop',naam:'laptop',P:65,uren:4,nut:'het werk van de computer',eta:null,icoon:'laptop'},
  {id:'telefoon',naam:'telefoonlader',P:10,uren:2,nut:'chemische energie in de accu',eta:80,icoon:'telefoon'},
  {id:'wasmachine',naam:'wasmachine',P:2000,uren:1,nut:'warmte en beweging',eta:null,icoon:'was'},
  {id:'magnetron',naam:'magnetron',P:800,uren:0.25,nut:'warmte in het eten',eta:60,icoon:'magnetron'},
  {id:'stofzuiger',naam:'stofzuiger',P:900,uren:0.3,nut:'beweging van lucht',eta:null,icoon:'stofzuiger'},
];
export const apparaat=id=>APPARATEN.find(a=>a.id===id);
// Energiestroom-voorbeelden voor rendement (ongeveer, alleen als model).
export const STROMEN=[
  {id:'gloei',naam:'Gloeilamp',in:'elektrische energie',nut:'licht',verlies:'warmte',eta:5},
  {id:'led',naam:'Ledlamp',in:'elektrische energie',nut:'licht',verlies:'warmte',eta:30},
  {id:'spaar',naam:'Spaarlamp',in:'elektrische energie',nut:'licht',verlies:'warmte',eta:20},
  {id:'motor',naam:'Elektromotor',in:'elektrische energie',nut:'bewegingsenergie',verlies:'warmte',eta:80},
  {id:'auto',naam:'Benzinemotor',in:'chemische energie',nut:'bewegingsenergie',verlies:'warmte',eta:25},
  {id:'centrale',naam:'Gascentrale',in:'chemische energie',nut:'elektrische energie',verlies:'warmte',eta:50},
  {id:'zonnepaneel',naam:'Zonnepaneel',in:'stralingsenergie',nut:'elektrische energie',verlies:'warmte',eta:20},
];
// Drie lampen die ongeveer evenveel licht geven. leven = branduren; eta = deel dat licht wordt (ongeveer).
export const LAMPEN=[
  {id:'gloei',naam:'gloeilamp',P:60,leven:1000,eta:5},
  {id:'spaar',naam:'spaarlamp',P:13,leven:8000,eta:20},
  {id:'led',naam:'ledlamp',P:8,leven:15000,eta:30},
];
export const lampJaar=(l,uren)=>({kwh:kwh(l.P,uren*365),lampen:uren*365/l.leven});
// Totaal van een rij aan/uit-apparaten.
export function huishouden(lijst){
  const aan=lijst.filter(a=>a.aan);
  const P=aan.reduce((s,a)=>s+a.P,0),dag=aan.reduce((s,a)=>s+kwh(a.P,a.uren),0);
  return {P,I:stroom(P),dag,jaar:dag*365,teVeel:stroom(P)>GROEP};
}

/* ---------- Oefenen ---------- */
/* Tussenstappen die bij Zelfstandig vervallen; zie gedeeld/oefensteun.js. */
export const TUSSEN = [/\|Welke formule/, /\|In welke eenheden/, /\|Hoeveel seconden is dat/, /\|Hoe schrijf je/, /^kosten\|Hoeveel kWh/, /^mix\|Hoeveel kWh gebruikt .* (in die tijd|per dag)/, /\|Hoeveel kWh is dat per jaar/, /\|Hoeveel kWh gebruikt de \S*lamp\?/, /\|Welke lamp is het zuinigst/, /\|Hoeveel J .* komt eruit/];
export const LEVELS=[
  {id:'omzetting',titel:'Energie omzetten',ex:'elektrisch → licht + warmte',desc:'Welke energie gaat erin, welke is nuttig?',min:'bb'},
  {id:'vermogen',titel:'Vermogen',ex:'W en kW',desc:'Lees het vermogen af en reken watt om naar kilowatt.',min:'bb'},
  {id:'energie',titel:'Energie berekenen',ex:'E = P × t',desc:'Hoeveel energie gebruikt een apparaat?',min:'bb'},
  {id:'omrekenen',titel:'kWh en joule',ex:'1 kWh = 3 600 000 J',desc:'Reken kilowattuur om naar joule en terug.',min:'kb'},
  {id:'kosten',titel:'Energiekosten',ex:'kWh × prijs',desc:'Wat kost het gebruik van een apparaat?',min:'bb'},
  {id:'elvermogen',titel:'Spanning, stroom en vermogen',ex:'P = U × I',desc:'Reken met het vermogen en de stroomsterkte. Past het op één groep?',min:'bb'},
  {id:'rendement',titel:'Rendement',ex:'η = nuttig : totaal × 100%',desc:'Welk deel van de energie is nuttig?',min:'bb'},
  {id:'lampen',titel:'Lampen vergelijken',ex:'gloeilamp · spaarlamp · ledlamp',desc:'Welke lamp is zuinig en gaat lang mee?',min:'bb'},
  {id:'extra',titel:'Windvermogen en spanning',ex:'P = ½ · ρ · A · v³',desc:'Windmolens en de spanning als energie per lading.',min:'hv'},
  {id:'mix',titel:'Alles door elkaar',ex:'alle onderdelen',desc:'Vragen uit alle onderdelen van jouw niveau.',min:'bb'},
];
export const levelsVoor=nv=>LEVELS.filter(l=>vanaf(nv,l.min)).map(l=>nv==='bb'?l:{...l,ex:l.ex.replace(/ × /g,' · ').replace(' : ',' / ')});

const kies=(r,a)=>a[Math.floor(r()*a.length)];
const schud=(r,a)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function keuze(r,vraag,goed,fout,extra={}){const o=[goed,...fout.filter((x,i,a)=>x!==goed&&a.indexOf(x)===i)];return {soort:'keuze',vraag,opties:schud(r,o),goed,...extra};}
function getal(vraag,antwoord,eenheid,extra={}){return {soort:'getal',vraag,antwoord,eenheid,rel:0.02,...extra};}
// Gebruiksduur die bij het apparaat past: een magnetron of föhn staat minuten aan, geen uren.
const urenVoor=(r,a,lijst)=>{const max=a.uren<1?0.5:Math.max(2,a.uren*2),pas=lijst.filter(u=>u<=max);return kies(r,pas.length?pas:[0.25,0.5]);};
const tijd=u=>u>=1?`${komma(u)} uur`:`${komma(Math.round(u*60))} minuten`;

/* 1. Energie omzetten */
const OMZET=[
  {d:'een ledlamp',in:'elektrische energie',nut:'licht',verlies:'warmte'},
  {d:'een waterkoker',in:'elektrische energie',nut:'warmte in het water',verlies:'warmte naar de omgeving'},
  {d:'een elektrische fiets',in:'elektrische energie',nut:'bewegingsenergie',verlies:'warmte'},
  {d:'een benzinemotor',in:'chemische energie',nut:'bewegingsenergie',verlies:'warmte'},
  {d:'een zonnepaneel',in:'stralingsenergie',nut:'elektrische energie',verlies:'warmte'},
  {d:'een windmolen',in:'bewegingsenergie van de wind',nut:'elektrische energie',verlies:'warmte'},
  {d:'een telefoon die je oplaadt',in:'elektrische energie',nut:'chemische energie in de accu',verlies:'warmte'},
  {d:'een gascentrale',in:'chemische energie',nut:'elektrische energie',verlies:'warmte'},
  {d:'een luidspreker',in:'elektrische energie',nut:'geluid',verlies:'warmte'},
];
const SOORTEN=['elektrische energie','chemische energie','bewegingsenergie','stralingsenergie','warmte','licht','geluid','bewegingsenergie van de wind'];
function genOmzetting(r,nv){
  const o=kies(r,OMZET);
  const st=[keuze(r,`Welke energie gaat ${o.d} in?`,o.in,schud(r,SOORTEN.filter(s=>s!==o.in)).slice(0,2),{hint:'Waar werkt het apparaat op: stroom, brandstof, zonlicht of wind?',toon:{in:true}}),
    keuze(r,'Welke energie is nuttig?',o.nut,schud(r,['warmte','licht','bewegingsenergie','elektrische energie','geluid','chemische energie'].filter(s=>!o.nut.startsWith(s)&&s!==o.in)).slice(0,2),
      {hint:'Nuttig is de energie waarvoor je het apparaat gebruikt.',toon:{nut:true}})];
  if(vanaf(nv,'kb'))st.push(keuze(r,'Waar gaat de rest van de energie heen?',o.verlies==='warmte'?'naar warmte':o.verlies.startsWith('warmte')?'als '+o.verlies:'naar '+o.verlies,['het verdwijnt','het wordt opgeslagen in het apparaat'],
    {hint:'Energie gaat nooit verloren. Wat niet nuttig is, wordt meestal warmte.',toon:{verlies:true}}));
  return {tag:'omzetting',prompt:`Kijk naar ${o.d}.`,groot:'Welke energie gaat erin en eruit?',beeld:{scene:'stroom',stroom:{naam:o.d,in:o.in,nut:o.nut,verlies:o.verlies,eta:null},verberg:true},
    stappen:st,samen:`${o.d}: ${o.in} → ${o.nut} + ${o.verlies}`};
}

/* 2. Vermogen */
function genVermogen(r,nv){
  const soort=kies(r,['grootste','omrekenen','omrekenen','betekenis']);
  if(soort==='grootste'){
    const drie=schud(r,APPARATEN).slice(0,3),max=drie.reduce((a,b)=>a.P>b.P?a:b);
    return {tag:'vergelijken',prompt:drie.map(a=>`${a.naam}: ${komma(a.P)} W`).join(' · '),groot:'Welk apparaat gebruikt per seconde de meeste energie?',
      beeld:{scene:'huis',aan:drie.map(a=>a.id)},
      stappen:[keuze(r,'Welk apparaat?',max.naam,drie.filter(a=>a!==max).map(a=>a.naam),{hint:'Het vermogen zegt hoeveel energie per seconde. Groter vermogen = meer energie per seconde.'})],
      samen:`${max.naam}: ${komma(max.P)} W`};
  }
  if(soort==='betekenis'){
    const a=kies(r,APPARATEN.filter(x=>x.P>=60));
    return {tag:'betekenis',prompt:`Op ${a.naam==='föhn'?'de':'de'} ${a.naam} staat ${komma(a.P)} W.`,groot:'Wat betekent dat?',beeld:{scene:'huis',aan:[a.id]},
      stappen:[keuze(r,'Wat betekent dit getal?',`Hij gebruikt ${komma(a.P)} J energie per seconde.`,[`Hij gebruikt ${komma(a.P)} J energie per uur.`,`Hij gebruikt in totaal ${komma(a.P)} J.`],{hint:'1 watt is 1 joule per seconde.'})],
      samen:`${komma(a.P)} W = ${komma(a.P)} J per seconde`};
  }
  const a=kies(r,APPARATEN.filter(x=>x.P>=100)),naarKW=r()<.6;
  return naarKW?{tag:'W → kW',prompt:`De ${a.naam} heeft een vermogen van ${komma(a.P)} W.`,groot:'Hoeveel kW is dat?',beeld:{scene:'huis',aan:[a.id]},
      stappen:[getal('Vermogen in kW:',a.P/1000,'kW',{hint:'1 kW = 1000 W. Deel door 1000.'})],samen:`${komma(a.P)} W = ${komma(a.P/1000)} kW`}:
    {tag:'kW → W',prompt:`De ${a.naam} heeft een vermogen van ${komma(a.P/1000)} kW.`,groot:'Hoeveel W is dat?',beeld:{scene:'huis',aan:[a.id]},
      stappen:[getal('Vermogen in W:',a.P,'W',{hint:'1 kW = 1000 W. Vermenigvuldig met 1000.'})],samen:`${komma(a.P/1000)} kW = ${komma(a.P)} W`};
}

/* 3. Energie E = P × t */
function genEnergie(r,nv){
  const a=kies(r,APPARATEN),inKWh=r()<.55;
  const d=deel(nv),m=maal(nv);
  if(inKWh){
    const uren=urenVoor(r,a,[0.25,0.5,1,1.5,2,3,4,6]),P=a.P,E=kwh(P,uren);
    return {tag:'in kWh',prompt:`De ${a.naam} (${komma(P)} W) staat ${tijd(uren)} aan.`,groot:'Hoeveel energie in kWh?',beeld:{scene:'huis',aan:[a.id],meter:true},
      stappen:[keuze(r,'Welke formule gebruik je?',formule('energie',nv),[`E = P${d}t`,`P = E${m}t`],{hint:`Kijk in Binas ${BINAS.energie[nv]}.`}),
        keuze(r,'In welke eenheden reken je, als je kWh wilt?','P in kW en t in uur',['P in W en t in s','P in W en t in uur'],{hint:'kWh betekent kilowatt maal uur.'}),
        getal('Bereken E in kWh.',E,'kWh',{hint:`E = ${komma(P/1000)} kW${m}${komma(uren)} h`})],
      samen:`E = ${komma(P/1000)} kW × ${komma(uren)} h = ${komma(E)} kWh`};
  }
  const s=kies(r,[30,60,120,300,600]),P=a.P,E=P*s;
  return {tag:'in joule',prompt:`De ${a.naam} (${komma(P)} W) staat ${s>=60?(s===60?'1 minuut':komma(s/60)+' minuten'):s+' seconden'} aan.`,groot:'Hoeveel energie in joule?',beeld:{scene:'huis',aan:[a.id]},
    stappen:[keuze(r,'Welke formule gebruik je?',formule('energie',nv),[`E = P${d}t`,`P = E${m}t`],{hint:`Kijk in Binas ${BINAS.energie[nv]}.`}),
      ...(s>=60?[getal('Hoeveel seconden is dat?',s,'s',{hint:'1 minuut = 60 s.'})]:[]),
      getal('Bereken E in joule.',E,'J',{hint:`E = ${komma(P)} W${m}${komma(s)} s. Watt maal seconde geeft joule.`})],
    samen:`E = ${komma(P)} W × ${komma(s)} s = ${komma(E)} J`};
}

/* 4. kWh en joule */
function genOmrekenen(r,nv){
  const naarJ=r()<.5;
  if(naarJ){const k=kies(r,[0.5,1,2,2.5,4,10]);
    return {tag:'kWh → J',prompt:`Een apparaat gebruikt ${komma(k)} kWh.`,groot:'Hoeveel joule is dat?',beeld:{scene:'huis',meter:true},
      stappen:[keuze(r,'Hoeveel joule is 1 kWh?','3 600 000 J',['1000 J','3600 J','60 000 J'],{hint:'1 kW = 1000 W en 1 h = 3600 s. Dus 1 kWh = 1000 × 3600 J.'}),
        getal(`Hoeveel joule is ${komma(k)} kWh?`,k*KWH,'J',{hint:`${komma(k)} × 3 600 000 J. Je mag ook schrijven: ${komma(k*3.6)} MJ = ${komma(k*3.6)} × 10⁶ J.`})],
      samen:`${komma(k)} kWh = ${komma(k*KWH)} J`};}
  const MJ=kies(r,[1.8,3.6,7.2,18,36,90]);
  return {tag:'J → kWh',prompt:`Een apparaat gebruikt ${komma(MJ)} MJ (= ${komma(MJ*1e6)} J).`,groot:'Hoeveel kWh is dat?',beeld:{scene:'huis',meter:true},
    stappen:[getal('Energie in kWh:',MJ*1e6/KWH,'kWh',{hint:'Deel het aantal joule door 3 600 000.'})],samen:`${komma(MJ)} MJ = ${komma(MJ/3.6)} kWh`};
}

/* 5. Kosten */
function genKosten(r,nv){
  let a=kies(r,APPARATEN);const prijs=kies(r,[0.25,0.3,0.35,0.4]);
  const jaar=vanaf(nv,'kb')&&r()<.45;
  // geen bedrag van minder dan een cent: kleine apparaten alleen per jaar
  if(!jaar&&a.P<60)a=kies(r,APPARATEN.filter(x=>x.P>=60));
  const uren=urenVoor(r,a,[1,2,3,4,5,8]),E=kwh(a.P,uren),dagen=jaar?365:1,K=E*dagen*prijs;
  const st=[getal(`Hoeveel kWh gebruikt de ${a.naam} ${jaar?'per dag':'in die tijd'}?`,E,'kWh',{hint:`E = ${komma(a.P/1000)} kW${maal(nv)}${komma(uren)} h`})];
  if(jaar)st.push(getal('Hoeveel kWh is dat per jaar (365 dagen)?',E*365,'kWh',{hint:'Vermenigvuldig met 365.',toon:{meter:true}}));
  st.push(getal(`Wat kost dat ${jaar?'per jaar':''} bij ${euro(prijs)} per kWh?`,K,'euro',{rel:0.02,hint:`kosten = ${komma(E*dagen)} kWh${maal(nv)}${euro(prijs)}`,euro:true}));
  return {tag:jaar?'per jaar':'kosten',prompt:`De ${a.naam} (${komma(a.P)} W) staat ${jaar?`elke dag ${tijd(uren)}`:tijd(uren)} aan. Stroom kost ${euro(prijs)} per kWh.`,groot:'Wat kost dat?',
    beeld:{scene:'huis',aan:[a.id],meter:true},stappen:st,samen:`${komma(E*dagen)} kWh × ${euro(prijs)} = ${euro(K)}`};
}

/* 6. Spanning, stroom en vermogen */
function genElvermogen(r,nv){
  const soort=kies(r,vanaf(nv,'kb')?['P','I','I','groep']:['P','I']);
  const d=deel(nv),m=maal(nv);
  if(soort==='P'){
    const [U,I,ctx]=kies(r,[[230,8,'een waterkoker'],[230,4,'een stofzuiger'],[12,5,'een autolamp'],[230,0.5,'een tv'],[4.5,0.3,'een fietslamp'],[230,10,'een wasmachine die verwarmt']]);
    return {tag:'P berekenen',prompt:`Door ${ctx} gaat ${komma(I)} A bij ${komma(U)} V.`,groot:'Bereken het vermogen',beeld:{scene:'kring',U,I},
      stappen:[keuze(r,'Welke formule gebruik je?',formule('elvermogen',nv),[`P = U${d}I`,`P = I${d}U`],{hint:`Binas ${BINAS.elvermogen[nv]}.`}),
        getal('Bereken P in W.',U*I,'W',{hint:`P = ${komma(U)} V${m}${komma(I)} A`})],samen:`P = ${komma(U)} × ${komma(I)} = ${komma(U*I)} W`};
  }
  if(soort==='I'){
    const a=kies(r,APPARATEN.filter(x=>x.P>=60));
    return {tag:'I berekenen',prompt:`De ${a.naam} (${komma(a.P)} W) zit in het stopcontact (230 V).`,groot:'Bereken de stroomsterkte',beeld:{scene:'kring',U:NET,I:a.P/NET,naam:a.naam},
      stappen:[keuze(r,'Hoe schrijf je P = U × I om naar I?'.replace(' × ',m),formule('stroom',nv),[`I = P${m}U`,`I = U${d}P`],{hint:'Deel het vermogen door de spanning.'}),
        getal('Bereken I in A.',a.P/NET,'A',{rel:0.03,hint:`I = ${komma(a.P)} W${d}230 V`})],samen:`I = ${komma(a.P)} : 230 = ${komma(a.P/NET)} A`};
  }
  // groep: passen deze apparaten samen op één groep van 16 A?
  for(;;){
    const twee=schud(r,APPARATEN.filter(x=>x.P>=800)).slice(0,2),extra=r()<.5?kies(r,APPARATEN.filter(x=>x.P<800)):null;
    const lijst=extra?[...twee,extra]:twee,P=lijst.reduce((s,a)=>s+a.P,0),I=P/NET;
    if(Math.abs(I-GROEP)<0.6)continue;
    return {tag:'groep van 16 A',prompt:`Op één groep staan tegelijk aan: ${lijst.map(a=>`${a.naam} (${komma(a.P)} W)`).join(', ')}. De groep kan 16 A aan.`,groot:'Slaat de zekering door?',
      beeld:{scene:'huis',aan:lijst.map(a=>a.id)},
      stappen:[getal('Hoe groot is het totale vermogen in W?',P,'W',{hint:'Tel de vermogens op.'}),
        getal('Bereken de stroomsterkte in A.',I,'A',{rel:0.03,hint:`I = ${komma(P)} W${d}230 V`}),
        keuze(r,'Slaat de zekering van 16 A door?',I>GROEP?'Ja, de stroom is groter dan 16 A.':'Nee, de stroom is kleiner dan 16 A.',[I>GROEP?'Nee, de stroom is kleiner dan 16 A.':'Ja, de stroom is groter dan 16 A.'],{hint:'Vergelijk je stroom met 16 A.'})],
      samen:`${komma(P)} W : 230 V = ${komma(I)} A → ${I>GROEP?'zekering slaat door':'past'}`};
  }
}

/* 7. Rendement */
function genRendement(r,nv){
  const s=kies(r,STROMEN),Ein=kies(r,[200,500,1000,1500,2000,4000]),Enut=Ein*s.eta/100;
  const omgekeerd=vanaf(nv,'kb')&&r()<.35;
  const stroomBeeld={...s,Ein,eta:s.eta};
  if(omgekeerd){
    return {tag:'nuttige energie',prompt:`${s.naam}: er gaat ${komma(Ein)} J ${s.in} in. Het rendement is ${s.eta}%.`,groot:'Hoeveel energie is nuttig?',
      beeld:{scene:'stroom',stroom:stroomBeeld,verberg:true},
      stappen:[getal(`Hoeveel J ${s.nut} komt eruit?`,Enut,'J',{hint:`${s.eta}% van ${komma(Ein)} J = ${s.eta} : 100 × ${komma(Ein)} J`,toon:{verberg:false}}),
        getal('Hoeveel J warmte gaat verloren?',Ein-Enut,'J',{hint:'Wat niet nuttig is, is verlies: totaal min nuttig.'})],
      samen:`${s.eta}% van ${komma(Ein)} J = ${komma(Enut)} J nuttig`};
  }
  return {tag:'rendement',prompt:`${s.naam}: er gaat ${komma(Ein)} J ${s.in} in. Er komt ${komma(Enut)} J ${s.nut} uit.`,groot:'Bereken het rendement',
    beeld:{scene:'stroom',stroom:stroomBeeld,verberg:true},
    stappen:[keuze(r,'Welke formule gebruik je?',formule('rendement',nv),
        [nv==='bb'?'η = (E totaal : E nuttig) × 100%':nv==='hv'?'η = E in / E nuttig × 100%':'η = E op / E af × 100%',nv==='bb'?'η = E nuttig × E totaal × 100%':nv==='hv'?'η = E nuttig · E in × 100%':'η = E af · E op × 100%'],
        {hint:`Nuttig gedeeld door totaal. Binas ${BINAS.rendement[nv]}.`}),
      getal('Bereken het rendement in %.',s.eta,'%',{hint:`η = ${komma(Enut)}${deel(nv)}${komma(Ein)} × 100%`,toon:{verberg:false}})],
    samen:`η = ${komma(Enut)} : ${komma(Ein)} × 100% = ${s.eta}%`};
}

/* 8. Lampen vergelijken */
const LAMPVRAAG=[
  ['Welke lamp gaat het langst mee?','de ledlamp',['de gloeilamp','de spaarlamp'],'Vergelijk de branduren in het beeld.'],
  ['Waarom is een gloeilamp niet zuinig?','Bijna alle energie wordt warmte.',['Hij geeft te veel licht.','Hij werkt niet op 230 V.'],'Voel je wel eens dat een lamp heet is?'],
  ['Een gloeilamp en een spaarlamp geven evenveel licht. Wat is het verschil?','De spaarlamp gebruikt minder energie.',['De spaarlamp wordt heter.','De spaarlamp heeft een groter vermogen.'],'Vergelijk het vermogen van de twee lampen.'],
  ['Waar breng je een kapotte spaarlamp heen?','naar een inzamelpunt, want er zit wat kwik in',['bij het glas in de glasbak','bij het restafval'],'In een spaarlamp zit een klein beetje van een giftig metaal.'],
];
function genLampen(r,nv){
  const d=deel(nv),m=maal(nv);
  if(r()<.4){const [v,g,f,h]=kies(r,LAMPVRAAG);return {tag:'lampen',prompt:'Drie lampen geven ongeveer evenveel licht.',groot:v,beeld:{scene:'lampen',lampUren:4},stappen:[keuze(r,'Kies het goede antwoord.',g,f,{hint:h})],samen:g};}
  const [a,b]=kies(r,[[0,1],[0,2],[1,2]]).map(i=>LAMPEN[i]),u=kies(r,[500,1000,2000]),Ea=kwh(a.P,u),Eb=kwh(b.P,u);
  return {tag:'zuinig',prompt:`Een ${a.naam} (${a.P} W) en een ${b.naam} (${b.P} W) geven evenveel licht. Allebei branden ze ${komma(u)} uur.`,groot:'Hoeveel energie bespaar je met de zuinige lamp?',beeld:{scene:'lampen',lampUren:4},
    stappen:[keuze(r,'Welke lamp is het zuinigst?',`de ${b.naam}`,[`de ${a.naam}`],{hint:'Zuinig betekent: weinig energie voor evenveel licht. Kijk naar het vermogen.'}),
      getal(`Hoeveel kWh gebruikt de ${a.naam}?`,Ea,'kWh',{hint:`E = ${komma(a.P/1000)} kW${m}${komma(u)} h`}),
      getal(`Hoeveel kWh gebruikt de ${b.naam}?`,Eb,'kWh',{hint:`E = ${komma(b.P/1000)} kW${m}${komma(u)} h`}),
      getal('Hoeveel kWh bespaar je?',Ea-Eb,'kWh',{hint:'Trek de twee antwoorden van elkaar af.'})],
    samen:`${komma(Ea)} − ${komma(Eb)} = ${komma(Ea-Eb)} kWh minder`};
}

/* 9. Windvermogen en spanning (havo/vwo) */
function genExtra(r,nv){
  if(r()<.55){
    const d=kies(r,[2,20,40,80]),v=kies(r,[4,6,8,10,12]),A=Math.PI*(d/2)**2,P=windvermogen(RHO_LUCHT,A,v);
    const st=[getal('Bereken de oppervlakte A die de wieken bestrijken (m²).',A,'m²',{hint:`A = π · r² met r = ${komma(d/2)} m.`}),
      getal('Bereken het vermogen van de wind (W).',P,'W',{rel:0.03,hint:`P = ½ · ${komma(RHO_LUCHT)} · ${komma(A)} · ${v}³ (Binas tabel 35A4, kolom overige)`})];
    st.push(keuze(r,'De wind waait twee keer zo hard. Hoeveel keer zo groot wordt P?','8 keer',['2 keer','4 keer'],{hint:'v staat tot de derde macht: 2³ = 8.'}));
    return {tag:'windvermogen',prompt:`Een windmolen heeft wieken met een diameter van ${d} m. De wind waait ${v} m/s. De dichtheid van lucht is ${komma(RHO_LUCHT)} kg/m³.`,groot:'Hoeveel vermogen heeft de wind?',
      beeld:{scene:'wind',v,d},stappen:st,samen:`P = ½ · ρ · A · v³ = ${komma(P)} W`};
  }
  const U=kies(r,[1.5,3,4.5,9,12]),Q=kies(r,[2,5,10,20,100]),E=U*Q,vraagE=r()<.5;
  return vraagE?{tag:'spanning',prompt:`Een batterij van ${komma(U)} V verplaatst ${komma(Q)} C lading door een lampje.`,groot:'Hoeveel energie krijgt het lampje?',beeld:{scene:'kring',U,I:0.5,lading:true},
      stappen:[keuze(r,'Wat betekent een spanning van 1 V?','Elke coulomb lading krijgt 1 J energie.',['Er gaat 1 C per seconde.','Er gaat 1 J per seconde.'],{hint:'Spanning is energie per lading: U = ΔE / Q.'}),
        getal('Bereken ΔE in J.',E,'J',{hint:`ΔE = U · Q = ${komma(U)} · ${komma(Q)}`})],samen:`ΔE = ${komma(U)} V · ${komma(Q)} C = ${komma(E)} J`}:
    {tag:'spanning',prompt:`Bij een lampje krijgt ${komma(Q)} C lading samen ${komma(E)} J energie.`,groot:'Hoe groot is de spanning?',beeld:{scene:'kring',U,I:0.5,lading:true},
      stappen:[getal('Bereken U in V.',U,'V',{hint:`U = ΔE / Q = ${komma(E)} / ${komma(Q)} (Binas tabel 35D1)`})],samen:`U = ${komma(E)} J / ${komma(Q)} C = ${komma(U)} V`};
}

const GEN={omzetting:genOmzetting,vermogen:genVermogen,energie:genEnergie,omrekenen:genOmrekenen,kosten:genKosten,elvermogen:genElvermogen,rendement:genRendement,lampen:genLampen,extra:genExtra};
export function maakVraag(level,nv,r=Math.random){
  let id=level;
  if(level==='mix')id=kies(r,levelsVoor(nv).filter(l=>l.id!=='mix').map(l=>l.id));
  const q=GEN[id](r,nv);q.level=id;return q;
}
