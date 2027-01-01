// Rekenkern van het lab Warmte (natuurkunde/NaSk 1).
// Opwarmen (Q = m · c · ΔT), warmte uitwisselen (Q_op = Q_af), warmtetransport en isoleren,
// uitzetten (gegevens in de opgave), kelvin (T in K = T in °C + 273),
// warmtepomp en debiet (havo),
// smelten (havo/vwo: Q_s = r_s · m), warmtestroom (havo: P = λ · A · ΔT / d) en verbranden (havo/vwo: E_ch = r_V · V).
// Binaswaarden zoals in Rekenen met formules. Geen DOM: getest met node (bronnen/tests/warmtelab.test.mjs).
import {getalGoed,leesGetal as leesGedeeld,puntAanwijzing} from '../../gedeeld/nakijken.js';
export {puntAanwijzing};

/* ---------- niveaus en schrijfwijze ---------- */
export const NIVEAUS=[
  {id:'bb',naam:'basis',rang:0},
  {id:'kb',naam:'kader',rang:1,extra:'warmte berekenen, warmte uitwisselen en uitzetting berekenen'},
  {id:'gt',naam:'gl/tl',rang:2,extra:'warmte berekenen en terugrekenen, warmte uitwisselen en uitzetting berekenen'},
  {id:'hv',naam:'havo/vwo',rang:3,extra:'rekenen met warmte en uitzetting, smeltwarmte, warmtestroom, verbranden, de warmtepomp en debiet'},
];
const rang=id=>(NIVEAUS.find(n=>n.id===id)||NIVEAUS[2]).rang;
export const vanaf=(nv,min)=>rang(nv)>=rang(min);
const HV=nv=>nv==='hv';
// De vmbo-basis-Binas heeft geen warmteformule. Kgt (tabel 10 nr. 1) en havo/vwo (35C4) wel.
export function formule(soort,nv){
  return {
    warmte:HV(nv)?'Q = c · m · ΔT':'Q = m · c · (T<sub>e</sub> − T<sub>b</sub>)',
    warmteTekst:HV(nv)?'Q = c · m · ΔT':'Q = m · c · (Te − Tb)',
    balans:'Q<sub>op</sub> = Q<sub>af</sub>',
    smelten:'Q<sub>s</sub> = r<sub>s</sub> · m',
    warmtestroom:'P = λ · A · ΔT / d',
    chemisch:'E<sub>ch</sub> = r<sub>V</sub> · V',
    uitzetten:'ΔL = α · L<sub>0</sub> · ΔT',
    kelvin:'T (in K) = T (in °C) + 273',
    pomp:'Q<sub>warm</sub> = Q<sub>koud</sub> + E<sub>elektrisch</sub>',
    cop:'COP = Q<sub>warm</sub> / E<sub>elektrisch</sub>',
    debiet:'Q = V / t = A · v',
  }[soort];
}
export const BINAS={warmte:{kb:'tabel 10, nr. 1',gt:'tabel 10, nr. 1',hv:'tabel 35C4'},balans:{kb:'tabel 10, nr. 2',gt:'tabel 10, nr. 2',hv:'tabel 35A4 (E in = E uit)'},kelvin:{bb:'tabel 1',kb:'tabel 1',gt:'tabel 1',hv:'tabel 35C1'}};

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
  const h=heel.replace(/\B(?=(\d{3})+(?!\d))/g,' ');
  return frac?`${h},${frac}`:h;
}
const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sup=n=>String(n).split('').map(c=>SUP[c]).join('');
// Getallen lezen en nakijken staat voor de hele site in gedeeld/nakijken.js.
// nv = het niveau van de leerling: op het vmbo is de marge minstens 5 %. Een opzoekvraag ('Zoek … op') en een stap met precies houden hun eigen marge.
export const leesGetal=t=>leesGedeeld(t);
export const klopt=(gegeven,goed,rel=0.02,nv)=>getalGoed({antwoord:goed,tol:rel,niveau:nv==='hv'?'havo':nv},gegeven);
export const kloptStap=(st,gegeven,nv)=>klopt(gegeven,st.antwoord,st.rel,st.precies||/^Zoek /.test(st.vraag)?undefined:nv);

/* ---------- stofgegevens (zelfde waarden als Rekenen met formules) ---------- */
// c in J/(g·K) zoals in Binas kgt; havo/vwo: × 1000 in J/(kg·K). Tabelnummers: kgt, havo/vwo.
export const STOFFEN={
  water:{c:4.18,kgt:'16',hv:'11',kleur:'#bfdbfe',soort:'vloeistof'},
  olijfolie:{c:1.65,kgt:'16',hv:'11',kleur:'#fde68a',soort:'vloeistof'},
  alcohol:{c:2.43,kgt:'16',hv:'11',kleur:'#e0f2fe',soort:'vloeistof'},
  aluminium:{c:0.88,kgt:'15',hv:'8',kleur:'#cbd5e1',soort:'vast'},
  koper:{c:0.387,kgt:'15',hv:'8',kleur:'#fdba74',soort:'vast'},
  ijzer:{c:0.46,kgt:'15',hv:'8',kleur:'#94a3b8',soort:'vast'},
};
export function cVan(stof,nv){
  const s=STOFFEN[stof];
  return HV(nv)?{w:s.c*1000,e:'J/(kg·K)',tabel:`tabel ${s.hv}`}:{w:s.c,e:'J/(g·K)',tabel:`tabel ${s.kgt}`};
}
export const RS_IJS=334e3;                 // J/kg, Binas havo/vwo tabel 11
export const RV_AARDGAS=32e6;              // J/m³, Gronings aardgas, Binas havo/vwo tabel 28B
// Warmtegeleidingscoëfficiënt in W/(m·K): in opgaven gegeven (zoals in Rekenen met formules).
export const WANDEN={glas:{naam:'enkel glas',lw:0.93},baksteen:{naam:'baksteen',lw:0.6},piepschuim:{naam:'piepschuim',lw:0.035}};

// Uitzetten: zoveel mm wordt 1 m langer als het 100 °C warmer wordt. Afgeronde waarden, in opgaven gegeven.
export const UITZET={
  aluminium:{u:2.3,kleur:'#cbd5e1'},
  messing:{u:1.9,kleur:'#fcd34d'},
  koper:{u:1.7,kleur:'#fdba74'},
  staal:{u:1.2,kleur:'#94a3b8'},
  beton:{u:1.2,kleur:'#d6d3d1'},
  glas:{u:0.8,kleur:'#bae6fd'},
};
export const ABS_NUL=-273;                 // °C, Binas vmbo tabel 1 (havo/vwo: −273,15)

/* ---------- natuurkunde ---------- */
export const uitzetting=(u,L,dT)=>u*L*dT/100;      // mm, met u in mm per meter per 100 °C en L in m
export const alfa=u=>u*1e-5;                       // lineaire uitzettingscoëfficiënt in K⁻¹
export const kelvin=T=>T-ABS_NUL;
export const warmte=(m,c,dT)=>m*c*dT;
// Eindtemperatuur bij mengen zonder verlies: m1·c1·(T1−Te) = m2·c2·(Te−T2).
export const eindTemp=(m1,c1,T1,m2,c2,T2)=>(m1*c1*T1+m2*c2*T2)/(m1*c1+m2*c2);
export const warmtestroom=(lw,A,dT,d)=>lw*A*dT/d;
export const smeltwarmte=(m)=>RS_IJS*m;
// Warmtepomp: alles wat erin gaat, komt eruit. COP = afgegeven warmte / gebruikte elektrische energie.
export const pomp=(E,cop)=>({warm:E*cop,koud:E*(cop-1)});
// Doorsnede van een ronde buis in m² (d in m) en het debiet in m³/s.
export const doorsnede=d=>Math.PI*d*d/4;
export const debiet=(A,v)=>A*v;
// Temperatuur na t seconden verwarmen met vermogen P (W) van massa m (g) met c in J/(g·K). Water kookt bij 100 °C.
export function opwarmen(P,t,m,c,Tb,kook=Infinity){return Math.min(kook,Tb+P*t/(m*c));}
// Temperatuur van ijs dat vanaf −20 °C wordt verwarmd (massa m in g, vermogen P in W). Geeft ook de fase.
export function ijsCurve(P,t,m){
  const cIJs=2.1,cW=4.18,cDamp=2.0,rs=334,rv=2260;       // J/g(·K); alleen voor de vorm van de grafiek
  let Q=P*t;const stukken=[['vast',m*cIJs*20,T=>-20+T/(m*cIJs)],['smelten',m*rs,()=>0],['vloeibaar',m*cW*100,T=>T/(m*cW)],['koken',m*rv,()=>100],['gas',Infinity,T=>100+T/(m*cDamp)]];
  for(const [fase,q,f] of stukken){if(Q<=q)return {T:f(Q),fase,deel:q===Infinity?1:Q/q};Q-=q;}
}

/* ---------- warmtetransport ---------- */
export const TRANSPORT=[
  {s:'Je houdt een metalen lepel in hete thee. Het handvat wordt warm.',g:'geleiding'},
  {s:'De verwarming onder het raam warmt de hele kamer op.',g:'stroming'},
  {s:'Je voelt de warmte van een kampvuur op je gezicht.',g:'straling'},
  {s:'De zon verwarmt de aarde door de lege ruimte heen.',g:'straling'},
  {s:'Je pakt een hete pan bij het metalen handvat.',g:'geleiding'},
  {s:'Warme lucht stijgt op boven een kaars.',g:'stroming'},
  {s:'Water in een pan op het vuur gaat rondstromen.',g:'stroming'},
  {s:'Een heteluchtballon vult zich met warme lucht van de brander.',g:'stroming'},
  {s:'Een strijkijzer maakt je kleding warm.',g:'geleiding'},
  {s:'Een infraroodlamp houdt de biggetjes warm.',g:'straling'},
];
const FOLIE=[
  ['Welke soort warmtetransport houdt radiatorfolie vooral tegen?','straling',['geleiding','stroming'],'De folie glimt. Denk aan een spiegel.'],
  ['Waarom is radiatorfolie glimmend?','Dan kaatst de straling terug.',['Dan geleidt de folie beter.','Dan stroomt de lucht sneller.'],'Een zwart oppervlak neemt straling op. Wat doet een glimmend oppervlak?'],
  ['Waar helpt radiatorfolie het meest?','bij een buitenmuur zonder isolatie',['bij een muur tussen twee kamers','bij een goed geïsoleerde buitenmuur'],'Waar lekt de meeste warmte weg?'],
  ['Wat gebeurt er zonder folie met de straling die op de muur valt?','De muur neemt de straling op en wordt warm.',['De straling verdwijnt.','De muur kaatst alle straling terug.'],'Energie gaat niet verloren. Waar blijft de warmte?'],
];
export const GELEIDERS=['koper','aluminium','ijzer','zilver'];
export const ISOLATOREN=['hout','piepschuim','lucht','wol','plastic','glaswol'];

/* ---------- Oefenen ---------- */
/* Tussenstappen die bij Zelfstandig vervallen; zie gedeeld/oefensteun.js. */
export const TUSSEN = [/\|Zoek de/, /\|Hoeveel (graden|kelvin) wordt/, /\|Welke formule/, /\|Bereken de warmte die/, /\|Hoeveel warmte neemt het water op/, /\|Soortelijke warmte van/, /\|Bereken de temperatuurstijging/, /\|Bereken de chemische energie/, /\|Hoe dik is de wand/, /\|Wat weet je van de energie/, /\|Bereken eerst/, /\|Welke energieën/, /\|Bereken de elektrische energie/, /\|Hoeveel (elektrische energie )?gebruikt de (kachel|warmtepomp)/, /\|Bereken de doorsnede/, /\|Reken het debiet om/];
export const LEVELS=[
  {id:'begrip',titel:'Temperatuur en warmte',ex:'deeltjes bewegen sneller',desc:'Wat is het verschil tussen temperatuur en warmte?',min:'bb'},
  {id:'transport',titel:'Warmtetransport',ex:'geleiding · stroming · straling',desc:'Hoe gaat warmte van de ene plek naar de andere? En hoe isoleer je?',min:'bb'},
  {id:'opwarmen',titel:'Opwarmen',ex:'soortelijke warmte',desc:'Welke stof wordt het snelst warm, en waarom?',min:'bb',verdieping:true},
  {id:'warmte',titel:'Warmte berekenen',ex:'Q = m · c · (Te − Tb)',desc:'Hoeveel warmte is nodig om iets op te warmen?',min:'kb',verdieping:true},
  {id:'terug',titel:'Terugrekenen',ex:'eindtemperatuur of massa',desc:'Bereken de eindtemperatuur of de massa.',min:'gt',verdieping:true},
  {id:'mengen',titel:'Warmte uitwisselen',ex:'Q op = Q af',desc:'Een warm voorwerp geeft warmte aan een koud voorwerp.',min:'kb',verdieping:true},
  {id:'smelten',titel:'Smelten en koken',ex:'temperatuur blijft gelijk',desc:'Wat gebeurt er met de temperatuur bij smelten en koken?',min:'bb'},
  {id:'uitzetten',titel:'Uitzetten en krimpen',ex:'warm: langer · koud: korter',desc:'Waarom worden dingen langer als ze warm worden?',min:'bb'},
  {id:'kelvin',titel:'Kelvin en het absolute nulpunt',ex:'0 K = −273 °C',desc:'Een temperatuurschaal die begint bij de laagste temperatuur.',min:'bb'},
  {id:'wand',titel:'Warmtestroom en verbranden',ex:'P = λ · A · ΔT / d · E = r · V',desc:'Warmte die door een muur lekt en energie uit aardgas.',min:'hv'},
  {id:'pomp',titel:'Warmtepomp',ex:'Q warm = Q koud + E elektrisch',desc:'Warmte van koud naar warm brengen. Dat kost energie, maar hoeveel?',min:'hv'},
  {id:'debiet',titel:'Debiet',ex:'Q = V / t = A · v',desc:'Hoeveel water of gas er per seconde door een buis stroomt.',min:'hv'},
  {id:'mix',titel:'Alles door elkaar',ex:'alle onderdelen',desc:'Vragen uit alle onderdelen van jouw niveau.',min:'bb'},
];
export const levelsVoor=nv=>LEVELS.filter(l=>vanaf(nv,l.min)).map(l=>l.id==='warmte'&&HV(nv)?{...l,ex:'Q = c · m · ΔT'}:l);

const kies=(r,a)=>a[Math.floor(r()*a.length)];
const schud=(r,a)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const tussen=(r,a,b,s)=>a+s*Math.floor(r()*((b-a)/s+1));
function keuze(r,vraag,goed,fout,extra={}){const o=[goed,...fout.filter((x,i,a)=>x!==goed&&a.indexOf(x)===i)];return {soort:'keuze',vraag,opties:schud(r,o),goed,...extra};}
function getal(vraag,antwoord,eenheid,extra={}){return {soort:'getal',vraag,antwoord,eenheid,rel:0.02,...extra};}
const stofNaam=s=>s==='alcohol'?'alcohol':s;

/* 1. Temperatuur en warmte */
const BEGRIP=[
  {v:'Wat gebeurt er met de deeltjes als een stof warmer wordt?',g:'Ze bewegen sneller.',f:['Ze worden groter.','Ze bewegen langzamer.'],h:'Temperatuur is een maat voor hoe snel de deeltjes bewegen.',b:{scene:'opwarmen',stof:'water'}},
  {v:'Wat meet een thermometer?',g:'de temperatuur',f:['de warmte','de energie per seconde'],h:'Temperatuur meet je in °C met een thermometer.',b:{scene:'opwarmen',stof:'water'}},
  {v:'Een badkuip met water van 40 °C en een kop thee van 80 °C. Waarin zit de meeste warmte (energie)?',g:'in het bad',f:['in de thee','in allebei evenveel'],h:'Warmte hangt ook af van de hoeveelheid stof. Het bad heeft veel meer water.',b:{scene:'opwarmen',stof:'water'}},
  {v:'Een kop thee van 80 °C staat in een kamer van 20 °C. Wat gebeurt er?',g:'De thee geeft warmte af tot hij 20 °C is.',f:['De kamer geeft kou af aan de thee.','De thee blijft 80 °C.'],h:'Warmte gaat altijd van warm naar koud.',b:{scene:'mengen',m1:200,T1:80,m2:2000,T2:20}},
  {v:'In welke eenheid meet je warmte (energie)?',g:'joule (J)',f:['graden Celsius (°C)','watt (W)'],h:'Warmte is energie. Energie meet je in joule.',b:{scene:'opwarmen',stof:'water'}},
  {v:'Hoe bewegen de deeltjes in een vaste stof?',g:'Ze trillen op hun plaats.',f:['Ze bewegen vrij door elkaar.','Ze staan helemaal stil.'],h:'In een vaste stof zitten de deeltjes vast in een rooster, maar ze trillen wel.',b:{scene:'smelten',fase:'vast'}},
];
function genBegrip(r,nv){const b=kies(r,BEGRIP);return {tag:'begrip',prompt:b.v,groot:'',beeld:b.b,stappen:[keuze(r,'Kies het goede antwoord.',b.g,b.f,{hint:b.h})],samen:b.g};}

/* 2. Warmtetransport en isoleren */
function genTransport(r,nv){
  const soort=kies(r,['situatie','situatie','geleider','isoleren','folie']);
  if(soort==='folie'){const [v,g,f,h]=kies(r,FOLIE);return {tag:'radiatorfolie',prompt:'Achter een radiator zit een koude buitenmuur.',groot:v,beeld:{scene:'transport',modus:'radiatorfolie'},stappen:[keuze(r,'Kies het goede antwoord.',g,f,{hint:h,toon:{folie:true}})],samen:g};}
  if(soort==='situatie'){const t=kies(r,TRANSPORT);
    return {tag:'warmtetransport',prompt:t.s,groot:'Hoe gaat de warmte hier?',beeld:{scene:'transport',modus:t.g,verberg:true},
      stappen:[keuze(r,'Welke soort warmtetransport is dit?',t.g,['geleiding','stroming','straling'],
        {hint:'Geleiding: door een stof heen. Stroming: warme lucht of warm water beweegt mee. Straling: zonder stof, zoals zonlicht.',toon:{verberg:false}})],samen:`${t.s} → ${t.g}`};}
  if(soort==='geleider'){const g=kies(r,GELEIDERS),is=schud(r,ISOLATOREN).slice(0,2),vraagGoed=r()<.5;
    return vraagGoed?{tag:'geleiders',prompt:'Een goede warmtegeleider laat warmte snel door.',groot:'Welke stof geleidt warmte het best?',beeld:{scene:'transport',modus:'geleiding'},
      stappen:[keuze(r,'Welke stof?',g,is,{hint:'Metalen zijn goede warmtegeleiders.'})],samen:`${g} is een goede geleider`}:
      {tag:'isolatoren',prompt:'Een isolator laat warmte slecht door.',groot:'Welke stof isoleert het best?',beeld:{scene:'transport',modus:'isoleren'},
      stappen:[keuze(r,'Welke stof?',is[0],[g,schud(r,GELEIDERS.filter(x=>x!==g))[0]],{hint:'Stoffen met veel lucht erin isoleren goed. Metalen niet.'})],samen:`${is[0]} isoleert goed`};}
  const opties=[['Je legt isolatie in het dak.','Warme lucht stijgt op. Door een slecht geïsoleerd dak gaat veel warmte weg.'],
    ['Je plaatst dubbel glas.','De luchtlaag tussen de ruiten geleidt slecht.'],['Je vult de spouwmuur met isolatie.','Dan kan de lucht in de spouw niet meer stromen.']];
  const [goed,uit]=kies(r,opties);
  return {tag:'isoleren',prompt:'Een huis verliest veel warmte.',groot:'Wat helpt het meest om warmte binnen te houden?',beeld:{scene:'transport',modus:'isoleren'},
    stappen:[keuze(r,'Welke maatregel helpt?',goed,['Je zet de ramen open.','Je verft de muren zwart aan de binnenkant.'],{hint:uit})],samen:goed};
}

/* 3. Opwarmen: welke stof wordt het snelst warm? */
function genOpwarmen(r,nv){
  const [a,b]=schud(r,Object.keys(STOFFEN)).slice(0,2);
  const ca=cVan(a,nv),cb=cVan(b,nv),snelst=STOFFEN[a].c<STOFFEN[b].c?a:b;
  const st=[keuze(r,`Je verwarmt 100 g ${a} en 100 g ${b} even lang met dezelfde brander. Welke wordt het snelst warm?`,stofNaam(snelst),[stofNaam(snelst===a?b:a),'allebei even snel'],
    {hint:'De stof met de kleinste soortelijke warmte heeft de minste energie nodig per graad.',toon:{toonT:true}})];
  if(vanaf(nv,'kb'))st.unshift(keuze(r,'Wat zegt de soortelijke warmte c?','Hoeveel energie 1 gram (of 1 kg) nodig heeft om 1 graad warmer te worden.',['Hoe warm een stof kan worden.','Bij welke temperatuur een stof smelt.'],{hint:'Kijk naar de eenheid: J/(g·K) is joule per gram per kelvin.'}));
  return {tag:'soortelijke warmte',prompt:`Soortelijke warmte: ${a} ${komma(ca.w)} ${ca.e}, ${b} ${komma(cb.w)} ${cb.e}.`,groot:'Wat wordt het snelst warm?',
    beeld:{scene:'opwarmen',stof:a,stof2:b,vergelijk:true,toonT:false},stappen:st,samen:`${snelst} (kleinste c) wordt het snelst warm`};
}

/* 4. Warmte berekenen */
function maakSit(r,nv){
  const S=kies(r,[
    {stof:'water',zin:'Je verwarmt water in een waterkoker.',m:[500,1500,250],Tb:[10,20,5],Te:[60,100,10]},
    {stof:'water',zin:'Je verwarmt soep (je mag rekenen met water) in een pan.',m:[400,1000,100],Tb:[15,20,5],Te:[70,90,10]},
    {stof:'olijfolie',zin:'Je verwarmt olijfolie in een pan.',m:[200,600,100],Tb:[20,20,5],Te:[120,180,20]},
    {stof:'aluminium',zin:'Een aluminium pan wordt op het vuur warm.',m:[300,800,100],Tb:[20,20,5],Te:[80,150,10]},
    {stof:'koper',zin:'Een koperen blok wordt verwarmd.',m:[100,500,100],Tb:[20,20,5],Te:[60,120,20]},
    {stof:'ijzer',zin:'Een ijzeren hoefijzer wordt in het vuur verwarmd.',m:[200,600,100],Tb:[15,20,5],Te:[200,500,100]},
    {stof:'alcohol',zin:'Je verwarmt alcohol in een bekerglas.',m:[100,300,50],Tb:[15,20,5],Te:[40,70,10]},
  ]);
  return {...S,m:tussen(r,...S.m),Tb:tussen(r,...S.Tb),Te:tussen(r,...S.Te)};
}
function genWarmte(r,nv){
  const S=maakSit(r,nv),c=cVan(S.stof,nv),hv=HV(nv);
  const m=hv?S.m/1000:S.m,mT=hv?`${komma(m)} kg`:`${komma(m)} g`,dT=S.Te-S.Tb,Q=m*c.w*dT;
  const st=[
    getal(`Zoek de soortelijke warmte van ${S.stof} op (in ${c.e}).`,c.w,c.e,{hint:`Binas ${c.tabel}: ${komma(c.w)} ${c.e}.`}),
    getal(`Hoeveel graden wordt het warmer?`,dT,'°C',{hint:`${hv?'ΔT':'Te − Tb'} = ${S.Te} − ${S.Tb}. Een verschil van 1 °C is ook 1 K.`}),
    keuze(r,'Welke formule gebruik je?',formule('warmteTekst',nv),hv?['Q = c · m / ΔT','Q = c · ΔT / m']:['Q = m · c / (Te − Tb)','Q = m · (Te − Tb) / c'],{hint:`Binas ${BINAS.warmte[nv]}.`}),
    getal('Bereken Q in J.',Q,'J',{hint:`Q = ${hv?`${komma(c.w)} · ${komma(m)} · ${dT}`:`${komma(m)} · ${komma(c.w)} · ${dT}`}`,toon:{toonT:true}}),
  ];
  return {tag:'Q berekenen',prompt:`${S.zin} Er is ${mT} ${S.stof}. De temperatuur gaat van ${S.Tb} °C naar ${S.Te} °C.`,groot:'Bereken de warmte die nodig is',
    beeld:{scene:'opwarmen',stof:S.stof,m:S.m,Tb:S.Tb,Te:S.Te,toonT:false},stappen:st,samen:`Q = ${komma(Q)} J`};
}

/* 5. Terugrekenen: eindtemperatuur of massa */
function genTerug(r,nv){
  const S=maakSit(r,nv),c=cVan(S.stof,nv),hv=HV(nv),m=hv?S.m/1000:S.m,dT=S.Te-S.Tb,Q=m*c.w*dT;
  const Qt=`${komma(Q)} J`;
  if(r()<.5)return {tag:'eindtemperatuur',prompt:`${S.zin} Er is ${komma(m)} ${hv?'kg':'g'} ${S.stof} van ${S.Tb} °C. Er gaat ${Qt} warmte in.`,groot:'Bereken de eindtemperatuur',
    beeld:{scene:'opwarmen',stof:S.stof,m:S.m,Tb:S.Tb,Te:S.Te,toonT:false},
    stappen:[getal(`Soortelijke warmte van ${S.stof} (${c.e}):`,c.w,c.e,{hint:`Binas ${c.tabel}.`}),
      getal('Bereken de temperatuurstijging in °C.',dT,'°C',{hint:`${hv?'ΔT':'Te − Tb'} = Q / (m · c) = ${komma(Q)} / (${komma(m)} · ${komma(c.w)})`}),
      getal('Wat is de eindtemperatuur?',S.Te,'°C',{hint:`Tel de stijging op bij ${S.Tb} °C.`,toon:{toonT:true}})],samen:`Te = ${S.Tb} + ${dT} = ${S.Te} °C`};
  return {tag:'massa',prompt:`${S.zin} De temperatuur gaat van ${S.Tb} °C naar ${S.Te} °C. Daarvoor is ${Qt} nodig.`,groot:`Hoeveel ${S.stof} is het?`,
    beeld:{scene:'opwarmen',stof:S.stof,m:S.m,Tb:S.Tb,Te:S.Te,toonT:false},
    stappen:[getal(`Soortelijke warmte van ${S.stof} (${c.e}):`,c.w,c.e,{hint:`Binas ${c.tabel}.`}),
      getal(`Bereken de massa in ${hv?'kg':'g'}.`,m,hv?'kg':'g',{hint:`m = Q / (c · ${hv?'ΔT':'(Te − Tb)'}) = ${komma(Q)} / (${komma(c.w)} · ${dT})`,toon:{toonT:true}})],samen:`m = ${komma(m)} ${hv?'kg':'g'}`};
}

/* 6. Warmte uitwisselen: een warm blok in koud water */
function genMengen(r,nv){
  const hv=HV(nv);
  for(;;){
    const blok=kies(r,['koper','aluminium','ijzer']),cb=cVan(blok,nv),cw=cVan('water',nv);
    const mb=tussen(r,100,500,50),T1=tussen(r,80,100,10),T2=tussen(r,15,20,5),mw=tussen(r,200,600,100);
    const Te=eindTemp(mb,STOFFEN[blok].c,T1,mw,STOFFEN.water.c,T2),TeR=Math.round(Te*10)/10;
    if(TeR-T2<1)continue;
    const mB=hv?mb/1000:mb,mW=hv?mw/1000:mw,u=hv?'kg':'g';
    const Qaf=mB*cb.w*(T1-TeR);
    const mWater=Qaf/(cw.w*(TeR-T2));
    return {tag:'Q op = Q af',prompt:`Een blok ${blok} van ${komma(mB)} ${u} en ${T1} °C gaat in water van ${T2} °C. De eindtemperatuur is ${komma(TeR)} °C. Er gaat geen warmte verloren.`,groot:'Hoeveel water is het?',
      beeld:{scene:'mengen',blok,m1:mb,T1,m2:mw,T2,verberg:true},
      stappen:[getal(`Bereken de warmte die het ${blok} afstaat (J).`,Qaf,'J',{hint:`Q af = m · c · (T begin − T eind) = ${komma(mB)} · ${komma(cb.w)} · (${T1} − ${komma(TeR)}). c van ${blok}: Binas ${cb.tabel}.`}),
        keuze(r,'Hoeveel warmte neemt het water op?',`ook ${komma(Qaf)} J`,['minder, want water heeft een grote c','meer, want het water is kouder'],{hint:'Zonder verlies geldt Q op = Q af.'}),
        getal(`Bereken de massa van het water (${u}).`,mWater,u,{rel:0.03,hint:`m = Q / (c · ΔT) = ${komma(Qaf)} / (${komma(cw.w)} · (${komma(TeR)} − ${T2}))`,toon:{verberg:false}})],
      samen:`Q af = Q op = ${komma(Qaf)} J → ${komma(mWater)} ${u} water`};
  }
}

/* 7. Smelten en koken */
const FASE=[
  {v:'IJs van −10 °C wordt verwarmd. Wat gebeurt er met de temperatuur terwijl het ijs smelt?',g:'Die blijft 0 °C.',f:['Die stijgt gewoon door.','Die daalt.'],h:'Tijdens het smelten gaat de energie naar het losmaken van de deeltjes, niet naar sneller bewegen.'},
  {v:'Water kookt in een pan. Het vuur blijft aan. Wat doet de temperatuur van het water?',g:'Die blijft 100 °C.',f:['Die stijgt boven 100 °C.','Die daalt.'],h:'Tijdens het koken blijft de temperatuur gelijk. De energie gaat naar het verdampen.'},
  {v:'Hoe heet de overgang van vast naar vloeibaar?',g:'smelten',f:['stollen','verdampen'],h:'Vast → vloeibaar is smelten. Vloeibaar → vast is stollen.'},
  {v:'Wat gebeurt er met de deeltjes als een stof smelt?',g:'Ze komen los uit het rooster en bewegen door elkaar.',f:['Ze worden groter.','Ze verdwijnen.'],h:'In een vloeistof bewegen de deeltjes door elkaar heen.'},
  {v:'Bij welke temperatuur stolt water?',g:'0 °C',f:['100 °C','−10 °C'],h:'Smeltpunt en stolpunt zijn even hoog.'},
];
function genSmelten(r,nv){
  if(HV(nv)&&r()<.55){
    const m=kies(r,[0.05,0.2,0.5,2,5]),Q=smeltwarmte(m);
    return {tag:'smeltwarmte',prompt:`Je hebt ${komma(m)} kg ijs van 0 °C. Het smelt helemaal.`,groot:'Hoeveel energie is daarvoor nodig?',beeld:{scene:'smelten',fase:'smelten'},
      stappen:[getal('Zoek de soortelijke smeltwarmte van ijs op (J/kg).',RS_IJS,'J/kg',{hint:'Binas tabel 11: 334 · 10³ J/kg.'}),
        getal('Bereken de energie in J.',Q,'J',{hint:`Q s = r s · m = 334 · 10³ · ${komma(m)} (Binas tabel 35C4, kolom overige)`})],samen:`Q = 334 000 · ${komma(m)} = ${komma(Q)} J`};
  }
  const f=kies(r,FASE);
  return {tag:'faseovergang',prompt:f.v,groot:'',beeld:{scene:'smelten',fase:f.v.includes('kookt')?'koken':'smelten',verberg:true},stappen:[keuze(r,f.v,f.g,f.f,{hint:f.h})],samen:f.g};
}

/* 8. Uitzetten en krimpen */
const UITZETTEN=[
  {v:'Een metalen staaf wordt warm en zet uit. Wat doen de deeltjes?',g:'Ze trillen harder en nemen meer ruimte in.',f:['Ze worden zelf groter.','Er komen deeltjes bij.'],h:'Er verandert niets aan de deeltjes zelf. Alleen hun beweging en hun afstand veranderen.'},
  {v:'Tussen twee delen van een brug zit een smalle kier. Waarom?',g:'Dan heeft het brugdek ruimte om uit te zetten.',f:['Dan weegt de brug minder.','Dan blijft de brug koel.'],h:'Op een warme dag is het brugdek langer dan op een koude dag.'},
  {v:'Hoogspanningskabels hangen in de zomer lager dan in de winter. Hoe komt dat?',g:'De warme kabels zijn langer.',f:['De warme kabels zijn zwaarder.','Warme lucht duwt de kabels omlaag.'],h:'Metaal zet uit als het warmer wordt.'},
  {v:'Een metalen deksel zit vast op een glazen pot. Onder de hete kraan gaat het deksel los. Hoe komt dat?',g:'Het metaal zet meer uit dan het glas.',f:['Het glas krimpt door de warmte.','Het deksel wordt lichter.'],h:'Niet elke stof zet even veel uit.'},
  {v:'Een staaf wordt warm en daardoor langer. Wat gebeurt er met de massa?',g:'Die blijft gelijk.',f:['Die wordt groter.','Die wordt kleiner.'],h:'Er komen geen deeltjes bij en er gaan geen deeltjes weg.'},
  {v:'Waarom stijgt de vloeistof in een thermometer als het warmer wordt?',g:'De vloeistof zet uit.',f:['De vloeistof wordt lichter en gaat drijven.','Het glas duwt de vloeistof omhoog.'],h:'De vloeistof heeft meer ruimte nodig. Hij kan alleen omhoog in het dunne buisje.'},
  {v:'Een warme stalen balk koelt af. Wat gebeurt er met de lengte?',g:'De balk wordt korter.',f:['De balk wordt langer.','De lengte blijft gelijk.'],h:'Uitzetten en krimpen zijn elkaars omgekeerde.'},
  {v:'Een bimetaal is een strip van twee metalen op elkaar. Wat gebeurt er als de strip warm wordt?',g:'De strip buigt, want het ene metaal zet meer uit.',f:['De strip wordt alleen langer en blijft recht.','De twee metalen laten elkaar los.'],h:'De metalen zitten aan elkaar vast, maar ze worden niet even lang.',b:'bimetaal'},
  {v:'Een warm bimetaal is krom. Waar zit het metaal dat het meest uitzet?',g:'aan de buitenkant van de bocht',f:['aan de binnenkant van de bocht','aan het uiteinde van de strip'],h:'De buitenbocht is langer dan de binnenbocht.',b:'bimetaal'},
];
const LANG=[
  {zin:'Een brugdek van beton',stof:'beton',L:[50,200,10],dT:[20,50,5],waar:'In de zomer is het brugdek'},
  {zin:'Een spoorrail van staal',stof:'staal',L:[20,120,10],dT:[20,60,10],waar:'In de zon wordt de rail'},
  {zin:'Een waterleiding van koper',stof:'koper',L:[4,20,2],dT:[30,60,10],waar:'Met heet water erin wordt de leiding'},
  {zin:'Een dakrand van aluminium',stof:'aluminium',L:[5,20,1],dT:[20,50,10],waar:'In de zon wordt de dakrand'},
];
function genUitzetten(r,nv){
  if(nv==='bb'||r()<.5){const q=kies(r,UITZETTEN);
    return {tag:'uitzetten',prompt:q.v,groot:'',beeld:{scene:'uitzetten',modus:q.b||'staaf',metaal:'koper',T:20,verberg:true},stappen:[keuze(r,'Kies het goede antwoord.',q.g,q.f,{hint:q.h,toon:{T:q.b?100:220}})],samen:q.g};}
  const S=kies(r,LANG),L=tussen(r,...S.L),dT=tussen(r,...S.dT),u=UITZET[S.stof].u,per=u*L,dL=uitzetting(u,L,dT);
  const beeld={scene:'uitzetten',modus:'staaf',metaal:S.stof,L,T:20+dT,vlam:false,verberg:true};
  if(HV(nv))return {tag:'uitzetting',prompt:`${S.zin} is ${L} m lang. ${S.waar} ${dT} °C warmer. De uitzettingscoëfficiënt van ${S.stof} is α = ${komma(u*10)} · 10⁻⁶ K⁻¹.`,groot:'Hoeveel langer wordt het?',beeld,
    stappen:[getal('Hoeveel kelvin wordt het warmer?',dT,'K',{hint:'Een verschil van 1 °C is ook 1 K.'}),
      getal('Bereken de verlenging in mm.',dL,'mm',{hint:`ΔL = α · L₀ · ΔT = ${komma(u*10)} · 10⁻⁶ · ${L} · ${dT}. Dat is in meter. Keer 1000 geeft millimeter.`,toon:{verberg:false}})],samen:`ΔL = ${komma(dL)} mm`};
  return {tag:'uitzetting',prompt:`${S.zin} is ${L} m lang. ${S.waar} ${dT} °C warmer. Eén meter ${S.stof} wordt ${komma(u)} mm langer als het 100 °C warmer wordt.`,groot:'Hoeveel langer wordt het?',beeld,
    stappen:[getal(`Hoeveel mm wordt ${L} m ${S.stof} langer bij 100 °C erbij?`,per,'mm',{hint:`Elke meter wordt ${komma(u)} mm langer: ${L} · ${komma(u)}.`}),
      getal(`Hoeveel mm is dat bij ${dT} °C erbij?`,dL,'mm',{hint:`Deel door 100 en doe dat keer ${dT}: ${komma(per)} / 100 · ${dT}.`,toon:{verberg:false}})],samen:`${komma(dL)} mm langer`};
}

/* 9. Kelvin en het absolute nulpunt */
const KELVIN=[
  {v:'Wat is het absolute nulpunt?',g:'de laagste temperatuur die kan bestaan',f:['de temperatuur waarbij water bevriest','de laagste temperatuur die op aarde is gemeten'],h:'Kouder kan niet: in het deeltjesmodel staan de deeltjes dan stil.'},
  {v:'Wat doen de deeltjes bij het absolute nulpunt, volgens het deeltjesmodel?',g:'Ze staan stil.',f:['Ze trillen heel hard.','Ze verdwijnen.'],h:'Hoe kouder, hoe langzamer de deeltjes bewegen.'},
  {v:'Water wordt 10 °C warmer. Hoeveel kelvin warmer is dat?',g:'10 K',f:['283 K','263 K'],h:'De stappen op beide schalen zijn even groot. Alleen het nulpunt ligt anders.'},
  {v:'Water bevriest bij 0 °C. Hoeveel kelvin is dat?',g:'273 K',f:['0 K','−273 K'],h:'0 K ligt 273 graden lager dan 0 °C.'},
  {v:'Welke temperatuur kan niet bestaan?',g:'−300 °C',f:['−200 °C','3000 °C'],h:'Kouder dan −273 °C kan niet. Heel heet kan wel.'},
  {v:'Waarom kan een temperatuur in kelvin nooit onder nul komen?',g:'0 K is al de laagste temperatuur.',f:['Een thermometer kan niet verder meten.','Alles bevriest bij 0 K.'],h:'De schaal van kelvin begint bij het absolute nulpunt.'},
  {v:'Het is 20 °C in de klas. Hoeveel kelvin is dat?',g:'293 K',f:['20 K','253 K'],h:'Tel 273 op bij de temperatuur in °C.'},
];
const TEMPS=[['Een koelkast is',4],['Je lichaam is',37],['Een vriezer is',-18],['Thee is',70],['Kokend water is',100],['Een bakoven is',180],['Een ijskoude nacht is',-10],['Droogijs is',-78],['Een warme zomerdag is',30],['Vloeibare stikstof is',-196]];
function genKelvin(r,nv){
  if(nv==='bb'||r()<.4){const q=kies(r,KELVIN);
    return {tag:'kelvin',prompt:q.v,groot:'',beeld:{scene:'kelvin',T:20,verberg:true},stappen:[keuze(r,'Kies het goede antwoord.',q.g,q.f,{hint:q.h})],samen:q.g};}
  const [zin,T]=kies(r,TEMPS),K=kelvin(T),precies=x=>({precies:true,rel:0.3/Math.abs(x)});
  if(T<0||r()<.5)return {tag:'°C naar K',prompt:`${zin} ${komma(T)} °C.`,groot:'Hoeveel kelvin is dat?',beeld:{scene:'kelvin',T,verberg:true},
    stappen:[getal('Reken om naar kelvin.',K,'K',{hint:`T (in K) = T (in °C) + 273 = ${komma(T)} + 273`,toon:{verberg:false},...precies(K)})],samen:`${komma(T)} °C = ${K} K`};
  return {tag:'K naar °C',prompt:`${zin} ${K} K.`,groot:'Hoeveel graden Celsius is dat?',beeld:{scene:'kelvin',T,verberg:true},
    stappen:[getal('Reken om naar graden Celsius.',T,'°C',{hint:`Terug gaat met min: ${K} − 273`,toon:{verberg:false},...precies(T)})],samen:`${K} K = ${T} °C`};
}

/* 10. Warmtestroom en verbranden (havo/vwo) */
function genWand(r,nv){
  if(r()<.55){
    const w=kies(r,Object.keys(WANDEN)),W=WANDEN[w];
    const A=w==='glas'?kies(r,[1,1.5,2,3]):w==='baksteen'?kies(r,[8,10,12,15]):kies(r,[2,4,6]);
    const dmm=w==='glas'?kies(r,[3,4,5,6]):w==='baksteen'?kies(r,[200,250,300]):kies(r,[40,60,80,100]),d=dmm/1000,dT=kies(r,[10,15,20,25]);
    const P=warmtestroom(W.lw,A,dT,d);
    return {tag:'warmtestroom',prompt:`Warmte lekt door ${W.naam}: A = ${komma(A)} m², dikte ${komma(dmm)} mm, λ = ${komma(W.lw)} W/(m·K). Binnen is het ${dT} °C warmer dan buiten.`,groot:'Bereken de warmtestroom P',
      beeld:{scene:'wand',wand:w,A,d,dT,verberg:true},
      stappen:[getal('Hoe dik is de wand in meter?',d,'m',{hint:'1 mm = 0,001 m.'}),
        getal('Bereken P in W.',P,'W',{hint:`P = λ · A · ΔT / d = ${komma(W.lw)} · ${komma(A)} · ${dT} / ${komma(d)} (Binas tabel 35C4, alleen havo)`,toon:{verberg:false}})],
      samen:`P = ${komma(P)} W`};
  }
  const V=kies(r,[0.5,1,2,3,5]),E=RV_AARDGAS*V,eta=kies(r,[80,90,95]),nut=E*eta/100;
  return {tag:'verbranden',prompt:`Een cv-ketel verbrandt ${komma(V)} m³ Gronings aardgas. Het rendement is ${eta}%.`,groot:'Hoeveel warmte gaat naar het water?',beeld:{scene:'opwarmen',stof:'water',ketel:true},
    stappen:[getal('Zoek de stookwaarde van Gronings aardgas op (J/m³).',RV_AARDGAS,'J/m³',{hint:'Binas tabel 28B: 32 · 10⁶ J/m³.'}),
      getal('Bereken de chemische energie E ch in J.',E,'J',{hint:`E ch = r V · V = 32 · 10⁶ · ${komma(V)} (Binas tabel 35A4)`}),
      getal('Hoeveel J warmte gaat naar het water?',nut,'J',{hint:`${eta}% van ${komma(E)} J.`})],samen:`${komma(V)} m³ → ${komma(E)} J → ${komma(nut)} J nuttig`};
}

/* 11. Warmtepomp (havo, C2): energie vergelijken en de efficiëntie bepalen */
const POMP=[
  {v:'Een warmtepomp haalt warmte uit koude buitenlucht en brengt die naar een warme kamer. Gaat dat vanzelf?',g:'Nee, daar is elektrische energie voor nodig.',f:['Ja, warmte gaat altijd naar de warmste plek.','Ja, als het buiten hard genoeg waait.'],h:'Vanzelf gaat warmte van warm naar koud. Andersom kost energie.'},
  {v:'Een warmtepomp met COP 4 geeft 4 kWh warmte af. Waar komt de meeste warmte vandaan?',g:'uit de buitenlucht',f:['uit het stopcontact','uit het niets: de pomp maakt extra energie'],h:'Van de 4 kWh komt 1 kWh uit het stopcontact. De rest is opgenomen warmte.'},
  {v:'Je wilt weten hoe zuinig een warmtepomp een huis verwarmt. Welke twee energieën vergelijk je?',g:'de warmte die het huis krijgt en de elektrische energie',f:['de warmte uit de buitenlucht en de warmte die het huis krijgt','de warmte uit de buitenlucht en de energie van de zon'],h:'Vergelijk wat je wilt hebben met waar je voor betaalt.'},
  {v:'Een warmtepomp geeft meer warmte af dan hij aan elektrische energie gebruikt. Klopt dat met de wet van behoud van energie?',g:'Ja, de rest is warmte uit de buitenlucht.',f:['Nee, er ontstaat extra energie.','Nee, daarom kan zo’n pomp niet bestaan.'],h:'Tel alles op wat erin gaat: de warmte van buiten én de elektrische energie.'},
  {v:'Een elektrische kachel zet alle elektrische energie om in warmte. Welke COP heeft hij?',g:'1',f:['0','100'],h:'COP = afgegeven warmte / elektrische energie. Die twee zijn hier gelijk.'},
  {v:'Buiten is het 2 °C. Zit er dan nog warmte in de lucht die een warmtepomp kan opnemen?',g:'Ja, ook de deeltjes in koude lucht bewegen.',f:['Nee, onder 10 °C is er geen warmte meer.','Nee, koude lucht bevat alleen kou.'],h:'Pas bij het absolute nulpunt (−273 °C) valt er niets meer te halen.'},
];
function genPomp(r,nv){
  const E=kies(r,[1.2,1.6,2.4,3.2,4.8]),cop=kies(r,[2.5,3.5,4,4.5]),{warm,koud}=pomp(E,cop),b={scene:'pomp',E,cop,verberg:true},open={toon:{verberg:false}};
  const soort=kies(r,['begrip','begrip','warm','cop','elek','kachel']);
  if(soort==='begrip'){const q=kies(r,POMP);return {tag:'warmtepomp',prompt:q.v,groot:'',beeld:{scene:'pomp',E:1.5,cop:3,letters:true},stappen:[keuze(r,'Kies het goede antwoord.',q.g,q.f,{hint:q.h})],samen:q.g};}
  if(soort==='warm')return {tag:'afgegeven warmte',prompt:`Een warmtepomp neemt in een uur ${komma(koud)} kWh warmte op uit de buitenlucht. Hij gebruikt ${komma(E)} kWh elektrische energie.`,groot:'Hoeveel warmte krijgt het huis?',beeld:b,
    stappen:[keuze(r,'Wat weet je van de energie?','Alles wat erin gaat, komt eruit.',['De elektrische energie gaat verloren.','De warmte uit de lucht telt niet mee.'],{hint:'Er gelden geen uitzonderingen op de wet van behoud van energie.'}),
      getal('Bereken de afgegeven warmte in kWh.',warm,'kWh',{hint:`Q warm = Q koud + E elektrisch = ${komma(koud)} + ${komma(E)}`,...open})],samen:`Q warm = ${komma(warm)} kWh`};
  if(soort==='cop')return {tag:'COP',prompt:`Een warmtepomp neemt ${komma(koud)} kWh warmte op uit de bodem en gebruikt ${komma(E)} kWh elektrische energie.`,groot:'Bereken de COP',beeld:b,
    stappen:[getal('Bereken eerst de afgegeven warmte in kWh.',warm,'kWh',{hint:`Tel op: ${komma(koud)} + ${komma(E)}.`}),
      keuze(r,'Welke energieën vergelijk je voor de COP?','afgegeven warmte en elektrische energie',['opgenomen warmte en elektrische energie','opgenomen warmte en afgegeven warmte'],{hint:'Wat je wilt hebben, gedeeld door waar je voor betaalt.'}),
      getal('Bereken de COP.',cop,'',{hint:`COP = Q warm / E elektrisch = ${komma(warm)} / ${komma(E)}`,...open})],samen:`COP = ${komma(cop)}`};
  if(soort==='elek')return {tag:'elektrische energie',prompt:`Een huis heeft op een koude dag ${komma(warm*10)} kWh warmte nodig. De warmtepomp heeft een COP van ${komma(cop)}.`,groot:'Hoeveel elektrische energie is nodig?',beeld:{...b,E:E*10},
    stappen:[getal('Bereken de elektrische energie in kWh.',E*10,'kWh',{hint:`E elektrisch = Q warm / COP = ${komma(warm*10)} / ${komma(cop)}`}),
      getal('Hoeveel warmte komt uit de buitenlucht (kWh)?',koud*10,'kWh',{hint:`Q koud = Q warm − E elektrisch = ${komma(warm*10)} − ${komma(E*10)}`,...open})],samen:`${komma(E*10)} kWh elektrisch en ${komma(koud*10)} kWh uit de lucht`};
  return {tag:'vergelijken',prompt:`Een kamer heeft ${komma(warm)} kWh warmte nodig. Dat kan met een elektrische kachel of met een warmtepomp met COP ${komma(cop)}.`,groot:'Hoeveel elektrische energie bespaart de warmtepomp?',beeld:b,
    stappen:[getal('Hoeveel elektrische energie gebruikt de kachel (kWh)?',warm,'kWh',{hint:'Een elektrische kachel zet alles om in warmte. Zijn COP is 1.'}),
      getal('Hoeveel gebruikt de warmtepomp (kWh)?',E,'kWh',{hint:`E elektrisch = Q warm / COP = ${komma(warm)} / ${komma(cop)}`}),
      getal('Hoeveel bespaar je (kWh)?',warm-E,'kWh',{hint:`${komma(warm)} − ${komma(E)}`,...open})],samen:`${komma(warm-E)} kWh minder`};
}

/* 12. Debiet (havo, D1): volume per seconde door een buis */
const STROOM=[
  {v:'Wat is het debiet van een waterstroom?',g:'het volume dat per seconde langskomt',f:['de snelheid van het water','al het water dat in de buis past'],h:'Let op de eenheid: m³/s of liter per seconde.'},
  {v:'Water stroomt van een wijde buis in een smalle buis. Er lekt niets weg. Wat gebeurt er met het debiet?',g:'Dat blijft gelijk.',f:['Dat wordt kleiner.','Dat wordt groter.'],h:'Al het water dat de wijde buis in gaat, moet door de smalle buis heen.',smal:true},
  {v:'Water stroomt van een wijde buis in een smalle buis. Wat gebeurt er met de snelheid?',g:'Die wordt groter.',f:['Die wordt kleiner.','Die blijft gelijk.'],h:'Per seconde moet hetzelfde volume door een kleinere doorsnede.',smal:true},
  {v:'De diameter van een buis wordt twee keer zo groot. De snelheid van het water blijft gelijk. Wat gebeurt er met het debiet?',g:'Dat wordt 4 keer zo groot.',f:['Dat wordt 2 keer zo groot.','Dat blijft gelijk.'],h:'De doorsnede A = π · r². De straal staat in het kwadraat.'},
];
const VUL=[['Een kraan vult een emmer van',[8,10,12]],['Een tuinslang vult een gieter van',[9,12,15]],['Een douche vult een bak van',[6,8,10]]];
function genDebiet(r,nv){
  const soort=kies(r,['begrip','vullen','tijd','buis','buis','snelheid']);
  if(soort==='begrip'){const q=kies(r,STROOM);return {tag:'debiet',prompt:q.v,groot:'',beeld:{scene:'leiding',dcm:8,v:.5,smal:!!q.smal,verberg:true},stappen:[keuze(r,'Kies het goede antwoord.',q.g,q.f,{hint:q.h,toon:{verberg:false}})],samen:q.g};}
  if(soort==='vullen'){const [zin,L]=kies(r,VUL),V=kies(r,L),t=kies(r,[40,50,60,80]),q=V/t;
    return {tag:'debiet',prompt:`${zin} ${V} L in ${t} s.`,groot:'Bereken het debiet',beeld:{scene:'leiding',dcm:4,v:.4,los:true},
      stappen:[getal('Bereken het debiet in L/s.',q,'L/s',{hint:`Q = V / t = ${V} / ${t}`}),getal('Reken om naar m³/s.',q/1000,'m³/s',{hint:'1 L = 0,001 m³. Deel dus door 1000.'})],samen:`Q = ${komma(q)} L/s = ${komma(q/1000)} m³/s`};}
  if(soort==='tijd'){const V=kies(r,[90,120,150]),q=kies(r,[0.15,0.2,0.25]),t=V/q;
    return {tag:'tijd',prompt:`Een bad van ${V} L loopt vol. Het debiet van de kraan is ${komma(q)} L/s.`,groot:'Hoelang duurt dat?',beeld:{scene:'leiding',dcm:4,v:.4,los:true},
      stappen:[getal('Bereken de tijd in seconden.',t,'s',{hint:`t = V / Q = ${V} / ${komma(q)}`}),getal('Hoeveel minuten is dat?',t/60,'min',{hint:'Deel door 60.'})],samen:`${komma(t)} s = ${komma(t/60)} min`};}
  const dcm=kies(r,[4,5,6,8,10]),d=dcm/100,A=doorsnede(d),v=kies(r,[0.2,0.3,0.6,0.8]),q=debiet(A,v),qR=+(q*1000).toPrecision(3),b={scene:'leiding',dcm,v,verberg:true};
  const stapA=getal('Bereken de doorsnede A in m².',A,'m²',{hint:`A = π · r², met r = ${komma(d/2)} m (de helft van de diameter).`});
  if(soort==='buis')return {tag:'buis',prompt:`Door een ronde buis met een diameter van ${dcm} cm stroomt water met ${komma(v)} m/s.`,groot:'Bereken het debiet',beeld:{...b,gegevenV:true},
    stappen:[stapA,getal('Bereken het debiet in m³/s.',q,'m³/s',{hint:`In 1 s schuift het water ${komma(v)} m op. Q = A · v = ${komma(A)} · ${komma(v)}`}),getal('Hoeveel liter per seconde is dat?',q*1000,'L/s',{hint:'1 m³ is 1000 L.',toon:{verberg:false}})],samen:`Q = ${komma(q*1000)} L/s`};
  return {tag:'snelheid',prompt:`Door een ronde buis met een diameter van ${dcm} cm stroomt ${komma(qR)} L water per seconde.`,groot:'Hoe snel stroomt het water?',beeld:b,
    stappen:[getal('Reken het debiet om naar m³/s.',qR/1000,'m³/s',{hint:'Deel door 1000.'}),stapA,getal('Bereken de snelheid in m/s.',v,'m/s',{hint:`v = Q / A = ${komma(qR/1000)} / ${komma(A)}`,toon:{verberg:false}})],samen:`v = ${komma(v)} m/s`};
}

const GEN={begrip:genBegrip,transport:genTransport,opwarmen:genOpwarmen,warmte:genWarmte,terug:genTerug,mengen:genMengen,smelten:genSmelten,uitzetten:genUitzetten,kelvin:genKelvin,wand:genWand,pomp:genPomp,debiet:genDebiet};
export function maakVraag(level,nv,r=Math.random){
  let id=level;
  if(level==='mix')id=kies(r,levelsVoor(nv).filter(l=>l.id!=='mix').map(l=>l.id));
  const q=GEN[id](r,nv);q.level=id;return q;
}
