// Rekenkern van het lab Drijven en zinken (natuurkunde/NaSk 1).
// Dichtheid en drijven (ρ = m : V), vloeistofdruk (kgt: p = ρ · h · g; havo/vwo: p = ρ · g · h),
// kracht door druk (F = p · A) en de wet van Archimedes (havo/vwo: F_opw = ρ · g · V).
// Binaswaarden zoals in Rekenen met formules. Geen DOM: getest met node (bronnen/tests/drijvenlab.test.mjs).
import {getalGoed,leesGetal as leesGedeeld,puntAanwijzing} from '../../gedeeld/nakijken.js';
export {puntAanwijzing};

export const NIVEAUS=[{id:'bb',naam:'basis',rang:0},{id:'kb',naam:'kader',rang:1,extra:'vloeistofdruk en de kracht door druk berekenen'},{id:'gt',naam:'gl/tl',rang:2,extra:'vloeistofdruk en de kracht door druk berekenen'},{id:'hv',naam:'havo/vwo',rang:3,extra:'vloeistofdruk, kracht door druk en de opwaartse kracht berekenen'}];
const rang=id=>(NIVEAUS.find(n=>n.id===id)||NIVEAUS[2]).rang;
export const vanaf=(nv,min)=>rang(nv)>=rang(min);
const HV=nv=>nv==='hv';
export const gVan=nv=>HV(nv)?9.81:10;   // vmbo rekent met 10 N/kg (Binas tabel 1), havo/vwo met 9,81 (tabel 7A)
export function formule(soort,nv){
  return {
    dichtheid:nv==='bb'?'ρ = m : V':'ρ = m / V',
    vloeistofdruk:HV(nv)?'p = ρ · g · h':'p = ρ · h · g',
    druk:nv==='bb'?'p = F : A':'p = F / A',
    kracht:nv==='bb'?'F = p × A':'F = p · A',
    archimedes:'F<sub>opw</sub> = ρ · g · V',
  }[soort];
}
export const BINAS={
  dichtheid:{bb:'tabel 7',kb:'tabel 9, nr. 1',gt:'tabel 9, nr. 1',hv:'tabel 35C1'},
  vloeistofdruk:{kb:'tabel 9, nr. 3',gt:'tabel 9, nr. 3',hv:'tabel 35C2'},
  druk:{bb:'tabel 7',kb:'tabel 7, nr. 10',gt:'tabel 7, nr. 10',hv:'tabel 35C1'},
};

/* ---------- getallen ---------- */
export function komma(x,dec){
  if(!Number.isFinite(x))return '∞';
  let s;
  if(dec===undefined){
    const a=Math.abs(x);
    if(a!==0&&(a<0.001||a>=1e7)){const e=Math.floor(Math.log10(a)),m=x/10**e;return `${komma(+m.toFixed(2))} · 10${sup(e)}`;}
    s=a>=1000?String(Math.abs(x-Math.round(x))<1e-9?Math.round(x):+x.toPrecision(4)):String(+x.toPrecision(3));
  }else s=x.toFixed(dec);
  const [heel,frac]=s.replace('-','−').split('.');
  return frac?`${heel.replace(/\B(?=(\d{3})+(?!\d))/g,' ')},${frac}`:heel.replace(/\B(?=(\d{3})+(?!\d))/g,' ');
}
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sup=n=>String(n).split('').map(c=>SUP[c]).join('');
// Getallen lezen en nakijken staat voor de hele site in gedeeld/nakijken.js.
// nv = het niveau van de leerling: op het vmbo is de marge minstens 5 %. Een opzoekvraag ('Zoek … op') houdt zijn eigen marge.
export const leesGetal=t=>leesGedeeld(t);
export const klopt=(gegeven,goed,rel=0.02,nv)=>getalGoed({antwoord:goed,tol:rel,niveau:nv==='hv'?'havo':nv},gegeven);
export const kloptStap=(st,gegeven,nv)=>klopt(gegeven,st.antwoord,st.rel,/^Zoek /.test(st.vraag)?undefined:nv);

/* ---------- stoffen ---------- */
// Metalen: dezelfde waarden als Rekenen met formules (basis tabel 13, kgt tabel 15, havo/vwo tabel 8).
export const METALEN={aluminium:[2.70,2.70,2.70],koper:[8.96,8.96,8.96],ijzer:[7.87,7.87,7.87],lood:[11.35,11.35,11.3],goud:[19.30,19.30,19.3],zilver:[10.50,10.50,10.50]};
// Vloeistoffen: water en zeewater zoals Rekenen met formules (kgt tabel 16, havo/vwo tabel 11).
export const VLOEISTOFFEN={water:{k:1.00,b:998.2,kleur:'#bfdbfe'},zeewater:{k:1.02,b:1024,kleur:'#a5d8d8'},spiritus:{k:0.80,b:800,kleur:'#ede9fe',voorbeeld:true}};
// Overige voorwerpen: ronde voorbeeldwaarden (in opgaven altijd gegeven).
export const VOORWERPEN={
  kurk:{rho:0.25,kleur:'#d6a76b',naam:'kurk'},
  hout:{rho:0.6,kleur:'#b45309',naam:'hout'},
  kaars:{rho:0.9,kleur:'#fef3c7',naam:'kaarsvet'},
  ijs:{rho:0.92,kleur:'#e0f2fe',naam:'ijs'},
  pvc:{rho:1.4,kleur:'#cbd5e1',naam:'pvc (plastic)'},
  aluminium:{rho:2.70,kleur:'#94a3b8',naam:'aluminium',metaal:true},
  ijzer:{rho:7.87,kleur:'#475569',naam:'ijzer',metaal:true},
};
export const rhoVloeistof=(naam,nv)=>{const v=VLOEISTOFFEN[naam];return HV(nv)?{w:v.b,e:'kg/m³',tabel:'tabel 11'}:{w:v.k,e:'g/cm³',tabel:'tabel 16'};};
export const rhoMetaal=(naam,nv)=>{const w=METALEN[naam][nv==='bb'?0:HV(nv)?2:1];return HV(nv)?{w:w*1000,e:'kg/m³',tabel:'tabel 8'}:{w,e:'g/cm³',tabel:nv==='bb'?'tabel 13':'tabel 15'};};

/* ---------- natuurkunde ---------- */
// Een voorwerp drijft als zijn dichtheid kleiner is dan die van de vloeistof. Deel onder de vloeistof = ρ_v / ρ_fl.
export function drijft(rv,rfl){if(Math.abs(rv-rfl)<1e-9)return 'zweeft';return rv<rfl?'drijft':'zinkt';}
export const deelOnder=(rv,rfl)=>Math.min(1,rv/rfl);
// Eén kaarsvetblok, drie modelvloeistoffen. Bij zinken tonen we een moment
// vóór het raken van de bodem, volledig ondergedompeld; weerstand niet meegerekend.
// De factoren Fz/Fopw zijn evenredig met de krachten bij gelijk volume en g.
export const MODEL_VLOEISTOFFEN={drijven:1.50,zweven:0.90,zinken:0.60};
export function vergelijkDrijven(situatie){
  const rv=VOORWERPEN.kaars.rho,rf=MODEL_VLOEISTOFFEN[situatie],onder=deelOnder(rv,rf);
  const Fz=rv,Fopw=rf*onder;
  return {rv,rf,onder,Fz,Fopw,uit:drijft(rv,rf)};
}

export const vloeistofdruk=(rho,g,h)=>rho*g*h;       // rho in kg/m³, h in m → Pa
export const opwaarts=(rho,g,V)=>rho*g*V;            // V in m³ → N
export const LUCHTDRUK=1.013e5;                      // Pa (Binas havo/vwo tabel 7A; vmbo ongeveer 1 bar)

/* ---------- Oefenen ---------- */
/* Tussenstappen die bij Zelfstandig vervallen; zie gedeeld/oefensteun.js. */
export const TUSSEN = [/\|Zoek de dichtheid/, /\|Reken de dichtheid om/, /\|Welke formule/, /\|Bereken eerst de vloeistofdruk/, /\|Hoe bereken je de kracht/, /\|Wat geldt voor een drijvend/, /\|Bereken de opwaartse kracht/, /\|Hoeveel m³ is dat/];
export const LEVELS=[
  {id:'drijven',titel:'Drijven, zweven of zinken',ex:'ρ voorwerp ↔ ρ vloeistof',desc:'Vergelijk de dichtheid van het voorwerp met die van de vloeistof.',min:'bb'},
  {id:'dichtheid',titel:'Dichtheid berekenen',ex:'ρ = m : V',desc:'Bereken de dichtheid. Drijft het voorwerp?',min:'bb'},
  {id:'diepte',titel:'Dieper is meer druk',ex:'druk en diepte',desc:'Hoe hangt de druk in een vloeistof af van de diepte?',min:'bb'},
  {id:'vloeistofdruk',titel:'Vloeistofdruk berekenen',ex:'p = ρ · h · g',desc:'Bereken de druk op een bepaalde diepte.',min:'kb',verdieping:true},
  {id:'kracht',titel:'Kracht door druk',ex:'F = p · A',desc:'Hoe groot is de kracht van het water op een duikbril of een luik?',min:'kb',verdieping:true},
  {id:'archimedes',titel:'Opwaartse kracht',ex:'F opw = ρ · g · V',desc:'De wet van Archimedes en drijven.',min:'hv'},
  {id:'mix',titel:'Alles door elkaar',ex:'alle onderdelen',desc:'Vragen uit alle onderdelen van jouw niveau.',min:'bb'},
];
export const levelsVoor=nv=>LEVELS.filter(l=>vanaf(nv,l.min)).map(l=>{
  if(l.id==='dichtheid'&&nv!=='bb')return {...l,ex:'ρ = m / V'};
  if(l.id==='vloeistofdruk'&&HV(nv))return {...l,ex:'p = ρ · g · h'};
  return l;});

const kies=(r,a)=>a[Math.floor(r()*a.length)];
const schud=(r,a)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const tussen=(r,a,b,s)=>+(a+s*Math.floor(r()*((b-a)/s+1))).toFixed(6);
function keuze(r,vraag,goed,fout,extra={}){const o=[goed,...fout.filter((x,i,a)=>x!==goed&&a.indexOf(x)===i)];return {soort:'keuze',vraag,opties:schud(r,o),goed,...extra};}
function getal(vraag,antwoord,eenheid,extra={}){return {soort:'getal',vraag,antwoord,eenheid,rel:0.02,...extra};}
const rhoTekst=(w,nv)=>HV(nv)?`${komma(w*1000)} kg/m³`:`${komma(w)} g/cm³`;
// vloeistof: op havo/vwo de waarde uit Binas tabel 11 (water 998,2 kg/m³), net als bij vloeistofdruk
const flTekst=(fl,nv)=>HV(nv)?`${komma(VLOEISTOFFEN[fl].b)} kg/m³`:`${komma(VLOEISTOFFEN[fl].k)} g/cm³`;
// getal precies zoals het in de opgave staat (geen extra afronding), bijvoorbeeld 113,5
const precies=x=>komma(x,(String(x).split('.')[1]||'').length);

/* 1. Drijven, zweven of zinken */
function genDrijven(r,nv){
  const soort=kies(r,['een','een','twee']);
  if(soort==='een'){
    const vw=kies(r,Object.keys(VOORWERPEN)),fl=kies(r,['water','water','zeewater','spiritus']);
    const rv=VOORWERPEN[vw].rho,rf=VLOEISTOFFEN[fl].k,uit=drijft(rv,rf);
    return {tag:'drijven',prompt:`Een blok ${VOORWERPEN[vw].naam} (${rhoTekst(rv,nv)}) gaat in ${fl} (${flTekst(fl,nv)}).`,groot:'Drijft, zweeft of zinkt het?',
      beeld:{scene:'bak',voorwerp:vw,vloeistof:fl,los:false},
      stappen:[keuze(r,'Wat doet het blok?',uit,['drijft','zweeft','zinkt'],{hint:'Kleinere dichtheid dan de vloeistof: drijven. Groter: zinken. Even groot: zweven.',toon:{los:true}})],
      samen:`${rhoTekst(rv,nv)} ${rv<rf?'<':'>'} ${flTekst(fl,nv)}: ${uit}`};
  }
  const [a,b]=schud(r,Object.keys(VOORWERPEN).filter(x=>VOORWERPEN[x].rho<1)).slice(0,2),ra=VOORWERPEN[a].rho,rb=VOORWERPEN[b].rho,diep=ra>rb?a:b;
  return {tag:'hoe diep',prompt:`Een blok ${VOORWERPEN[a].naam} (${rhoTekst(ra,nv)}) en een even groot blok ${VOORWERPEN[b].naam} (${rhoTekst(rb,nv)}) drijven in water.`,groot:'Welk blok steekt het diepst in het water?',
    beeld:{scene:'bak',voorwerp:a,voorwerp2:b,vloeistof:'water',los:false},
    stappen:[keuze(r,'Welk blok steekt het diepst in het water?',VOORWERPEN[diep].naam,[VOORWERPEN[diep===a?b:a].naam,'allebei even diep'],{hint:'Hoe dichter de dichtheid bij die van water ligt, hoe dieper het blok zakt.',toon:{los:true}})],
    samen:`${VOORWERPEN[diep].naam} heeft de grootste dichtheid en steekt het diepst`};
}

/* 2. Dichtheid berekenen */
function genDichtheid(r,nv){
  const metaal=r()<.45;
  let naam,rho;
  if(metaal){naam=kies(r,['aluminium','ijzer','koper','lood']);rho=METALEN[naam][nv==='bb'?0:HV(nv)?2:1];}
  else{naam=kies(r,['kurk','hout','kaars','pvc','ijs']);rho=VOORWERPEN[naam].rho;}
  const V=kies(r,[10,20,25,40,50,80,100,125,200]),m=+(rho*V).toPrecision(4);
  const d=nv==='bb'?' : ':' / ';
  const st=[keuze(r,'Welke formule gebruik je?',formule('dichtheid',nv),[`ρ = V${d}m`,nv==='bb'?'ρ = m × V':'ρ = m · V'],{hint:`Binas ${BINAS.dichtheid[nv]}.`}),
    getal('Bereken de dichtheid in g/cm³.',rho,'g/cm³',{rel:0.015,hint:`ρ = ${precies(m)} g${d}${komma(V)} cm³`})];
  st.push(keuze(r,'Drijft dit blok in water (1,00 g/cm³)?',rho<1?'Ja, het drijft.':'Nee, het zinkt.',[rho<1?'Nee, het zinkt.':'Ja, het drijft.'],{hint:'Vergelijk met de dichtheid van water.',toon:{los:true}}));
  if(metaal&&vanaf(nv,'kb'))st.push(keuze(r,'Van welk metaal is het blok gemaakt? Kijk in Binas.',naam,schud(r,Object.keys(METALEN).filter(x=>x!==naam)).slice(0,2),{hint:`Zoek ${precies(rho)} g/cm³ op in Binas ${nv==='bb'?'tabel 13':'tabel 15'}.`}));
  return {tag:'dichtheid',prompt:`Een blok heeft een massa van ${precies(m)} g en een volume van ${komma(V)} cm³.`,groot:'Bereken de dichtheid',
    beeld:{scene:'bak',voorwerp:metaal?(naam==='aluminium'?'aluminium':'ijzer'):naam,vloeistof:'water',los:false,naamVerborgen:true},stappen:st,samen:`ρ = ${precies(m)}${d}${komma(V)} = ${precies(rho)} g/cm³`};
}

/* 3. Dieper is meer druk */
const DIEPTE=[
  {v:'In een bak water zitten drie gaatjes boven elkaar. Uit welk gaatje spuit het water het verst?',g:'uit het onderste',f:['uit het bovenste','uit alle drie even ver'],h:'Hoe dieper, hoe groter de druk.',b:{scene:'druk',gaatjes:true}},
  {v:'Waarom is een stuwdam onderaan dikker dan bovenaan?',g:'Onderaan is de waterdruk het grootst.',f:['Zo is hij mooier.','Bovenaan staat er meer water op.'],h:'De druk neemt toe met de diepte.',b:{scene:'druk',gaatjes:false}},
  {v:'Een duiker gaat van 5 m naar 10 m diepte. Wat gebeurt er met de waterdruk op de duiker?',g:'Die wordt groter.',f:['Die wordt kleiner.','Die blijft gelijk.'],h:'Hoe dieper, hoe meer water er boven je zit.',b:{scene:'druk',duiker:5}},
  {v:'Waarom doen je oren pijn op de bodem van een diep zwembad?',g:'Het water drukt hard op je trommelvlies.',f:['Het water is daar kouder.','Er is daar minder lucht.'],h:'Op de bodem is de waterdruk het grootst.',b:{scene:'druk',duiker:3}},
  {v:'Twee bakken zijn even diep. In de ene zit water, in de andere zeewater. Waar is de druk op de bodem het grootst?',g:'bij het zeewater',f:['bij het water','even groot'],h:'Zeewater heeft een grotere dichtheid. Meer dichtheid geeft meer druk.',b:{scene:'druk',vloeistof:'zeewater'}},
];
function genDiepte(r,nv){const d=kies(r,DIEPTE);return {tag:'druk en diepte',prompt:d.v,groot:'',beeld:d.b,stappen:[keuze(r,d.v,d.g,d.f,{hint:d.h})],samen:d.g};}

/* 4. Vloeistofdruk berekenen */
const PLEKKEN=[
  {fl:'water',zin:'Een duikring ligt op de bodem van een zwembad van {h} diep.',h:[1.8,4,0.2]},
  {fl:'zeewater',zin:'Een duiker zwemt in zee op {h} diepte.',h:[5,30,1]},
  {fl:'water',zin:'Een vis zwemt in een meer op {h} diepte.',h:[2,15,1]},
  {fl:'zeewater',zin:'Een duikboot vaart op {h} diepte.',h:[50,200,10]},
];
function genVloeistofdruk(r,nv){
  const P=kies(r,PLEKKEN),h=tussen(r,...P.h),rho=rhoVloeistof(P.fl,nv),g=gVan(nv),rhoSI=HV(nv)?rho.w:rho.w*1000,p=vloeistofdruk(rhoSI,g,h);
  const st=[];
  st.push(getal(`Zoek de dichtheid van ${P.fl} op (${rho.e}).`,rho.w,rho.e,{rel:0.01,hint:`Binas ${rho.tabel}: ${komma(rho.w)} ${rho.e}.`}));
  if(!HV(nv))st.push(getal('Reken de dichtheid om naar kg/m³.',rhoSI,'kg/m³',{hint:'1 g/cm³ = 1000 kg/m³. Vermenigvuldig met 1000.'}));
  st.push(keuze(r,'Welke formule gebruik je?',formule('vloeistofdruk',nv).replace(/<[^>]+>/g,''),HV(nv)?['p = ρ · g / h','p = ρ / (g · h)']:['p = ρ · g / h','p = h / (ρ · g)'],{hint:`Binas ${BINAS.vloeistofdruk[nv]}.`}));
  st.push(getal('Bereken de vloeistofdruk in Pa.',p,'Pa',{hint:HV(nv)?`p = ${komma(rhoSI)} · ${komma(g)} · ${komma(h)}`:`p = ${komma(rhoSI)} · ${komma(h)} · ${komma(g)}`,toon:{toonP:true}}));
  if(vanaf(nv,'gt')&&r()<.4)st.push(getal('Hoeveel kPa is dat?',p/1000,'kPa',{hint:'1 kPa = 1000 Pa.'}));
  return {tag:'vloeistofdruk',prompt:P.zin.replace('{h}',`${komma(h)} m`),groot:'Bereken de vloeistofdruk',beeld:{scene:'druk',vloeistof:P.fl,duiker:Math.min(h,30),toonP:false},
    stappen:st,samen:HV(nv)?`p = ${komma(rhoSI)} · ${komma(g)} · ${komma(h)} = ${komma(p)} Pa`:`p = ${komma(rhoSI)} · ${komma(h)} · ${komma(g)} = ${komma(p)} Pa`};
}

/* 5. Kracht door druk: F = p · A */
function genKracht(r,nv){
  const S=kies(r,[{wat:'de duikbril',A:[0.006,0.012,0.002],fl:'zeewater',h:[5,20,1]},{wat:'het luik van een duikboot',A:[0.3,0.8,0.1],fl:'zeewater',h:[50,150,10]},{wat:'de stop in de bodem van een zwembad',A:[0.002,0.006,0.001],fl:'water',h:[2,4,0.5]}]);
  const A=tussen(r,...S.A),h=tussen(r,...S.h),rho=rhoVloeistof(S.fl,nv),g=gVan(nv),rhoSI=HV(nv)?rho.w:rho.w*1000,p=vloeistofdruk(rhoSI,g,h),F=p*A;
  return {tag:'kracht',prompt:`${S.wat[0].toUpperCase()+S.wat.slice(1)} heeft een oppervlakte van ${komma(A)} m². Hij zit op ${komma(h)} m diepte in ${S.fl} (${komma(rhoSI)} kg/m³).`,groot:`Hoe groot is de kracht van het water op ${S.wat}?`,
    beeld:{scene:'druk',vloeistof:S.fl,duiker:Math.min(h,30),toonP:false},
    stappen:[getal('Bereken eerst de vloeistofdruk in Pa.',p,'Pa',{hint:`${formule('vloeistofdruk',nv)} met g = ${komma(g)} N/kg.`}),
      keuze(r,'Hoe bereken je de kracht?',formule('kracht',nv),[nv==='bb'?'F = p : A':'F = p / A',nv==='bb'?'F = A : p':'F = A / p'],{hint:`Uit ${formule('druk',nv)} volgt F = p · A (Binas ${BINAS.druk[nv]}).`}),
      getal('Bereken F in N.',F,'N',{hint:`F = ${komma(p)} Pa · ${komma(A)} m²`,toon:{toonP:true}})],samen:`F = ${komma(p)} · ${komma(A)} = ${komma(F)} N`};
}

/* 6. Opwaartse kracht (havo/vwo) */
function genArchimedes(r,nv){
  const soort=kies(r,['F','F','meter','drijft']),g=9.81;
  if(soort==='F'){
    const fl=kies(r,['water','zeewater']),rho=rhoVloeistof(fl,nv).w,Vdm=kies(r,[0.5,1,2,5,10,75]),V=Vdm/1000,F=opwaarts(rho,g,V);
    return {tag:'opwaartse kracht',prompt:`Een voorwerp is voor ${komma(Vdm)} dm³ ondergedompeld in ${fl}.`,groot:'Bereken de opwaartse kracht',beeld:{scene:'meter',vloeistof:fl,diep:1,meterSchematisch:true},
      stappen:[getal('Hoeveel m³ is dat?',V,'m³',{hint:'1 dm³ = 0,001 m³.'}),getal(`Zoek de dichtheid van ${fl} op (kg/m³).`,rho,'kg/m³',{rel:0.01,hint:`Binas tabel 11: ${komma(rho)} kg/m³.`}),
        getal('Bereken F opw in N.',F,'N',{hint:`F opw = ρ · g · V = ${komma(rho)} · 9,81 · ${komma(V)} (Binas 35C2, kolom overige)`})],samen:`F opw = ${komma(F)} N`};
  }
  if(soort==='meter'){
    const naam=kies(r,['aluminium','ijzer','koper']),rv=METALEN[naam][2]*1000,Vcm=kies(r,[50,100,200,250]),V=Vcm*1e-6,Fz=rv*V*g,Fo=998.2*g*V;
    return {tag:'krachtmeter',prompt:`Een blok ${naam} van ${Vcm} cm³ hangt aan een krachtmeter. In de lucht wijst de meter ${komma(Fz)} N aan. Dan zak je het blok helemaal in water.`,groot:'Wat wijst de krachtmeter dan aan?',
      beeld:{scene:'meter',vloeistof:'water',diep:0,metaal:naam,Vcm},
      stappen:[getal('Bereken de opwaartse kracht in N.',Fo,'N',{hint:`F opw = 998,2 · 9,81 · ${komma(V)} m³`}),getal('Wat wijst de krachtmeter aan (N)?',Fz-Fo,'N',{hint:'Trek de opwaartse kracht af van het gewicht in de lucht.',toon:{diep:1}})],
      samen:`${komma(Fz)} − ${komma(Fo)} = ${komma(Fz-Fo)} N`};
  }
  const m=kies(r,[0.5,1,2,4]),V=m/998.2;
  return {tag:'drijven',prompt:`Een houten blok van ${komma(m)} kg drijft in water.`,groot:'Hoeveel volume zit er onder water?',beeld:{scene:'bak',voorwerp:'hout',vloeistof:'water',los:true,krachten:true},
    stappen:[keuze(r,'Wat geldt voor een drijvend voorwerp?','F opw = F z',['F opw > F z','F opw < F z'],{hint:'Het blok staat stil: de krachten zijn in evenwicht.'}),
      getal('Bereken de opwaartse kracht in N.',m*g,'N',{hint:`F opw = F z = m · g = ${komma(m)} · 9,81`}),
      getal('Bereken het volume onder water in dm³.',V*1000,'dm³',{hint:'V = F opw / (ρ · g), daarna × 1000 voor dm³.'})],samen:`V = ${komma(V*1000)} dm³`};
}

const GEN={drijven:genDrijven,dichtheid:genDichtheid,diepte:genDiepte,vloeistofdruk:genVloeistofdruk,kracht:genKracht,archimedes:genArchimedes};
export function maakVraag(level,nv,r=Math.random){
  let id=level;
  if(level==='mix')id=kies(r,levelsVoor(nv).filter(l=>l.id!=='mix').map(l=>l.id));
  const q=GEN[id](r,nv);q.level=id;return q;
}
