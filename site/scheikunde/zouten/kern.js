/* =====================================================================
   Zoutenlab – kern: ionen, oplosbaarheidstabel, namen en formules,
   vergelijkingen, waterzuivering, vlamkleuren en vraaggenerators.
   Geen DOM. Getest met node --test bronnen/tests/zouten.test.mjs.
   Inhoud volgt de leerdoelen van NaSk2 4 vmbo-TL, hoofdstuk Zouten.
   ===================================================================== */

/* ---------- ionen ---------- */
// t = type in gedeeld/deeltjes.js · q = lading · s = symbool zonder lading · kleur = kleur van de oplossing
export const POS=[
  {id:'na',s:'Na',q:1,naam:'natrium'},{id:'k',s:'K',q:1,naam:'kalium'},{id:'nh4',s:'NH₄',q:1,naam:'ammonium',samengesteld:true},
  {id:'ag',s:'Ag',q:1,naam:'zilver'},{id:'mg',s:'Mg',q:2,naam:'magnesium'},{id:'ca',s:'Ca',q:2,naam:'calcium'},
  {id:'ba',s:'Ba',q:2,naam:'barium'},{id:'cu',s:'Cu',q:2,naam:'koper',kleur:'blauw'},{id:'fe',s:'Fe',q:2,naam:'ijzer(II)',kleur:'lichtgroen'},
  {id:'fe3',s:'Fe',q:3,naam:'ijzer(III)',kleur:'bruingeel'},{id:'zn',s:'Zn',q:2,naam:'zink'},{id:'pb',s:'Pb',q:2,naam:'lood',zwaar:true},
  {id:'hg',s:'Hg',q:2,naam:'kwik(II)',zwaar:true},{id:'cd',s:'Cd',q:2,naam:'cadmium',zwaar:true},{id:'al',s:'Al',q:3,naam:'aluminium'},
];
export const NEG=[
  {id:'cl',s:'Cl',q:1,naam:'chloride'},{id:'br',s:'Br',q:1,naam:'bromide'},{id:'i',s:'I',q:1,naam:'jodide'},
  {id:'no3',s:'NO₃',q:1,naam:'nitraat',samengesteld:true},{id:'so4',s:'SO₄',q:2,naam:'sulfaat',samengesteld:true},
  {id:'co3',s:'CO₃',q:2,naam:'carbonaat',samengesteld:true},{id:'po4',s:'PO₄',q:3,naam:'fosfaat',samengesteld:true},
  {id:'oh',s:'OH',q:1,naam:'hydroxide',samengesteld:true},{id:'s2',s:'S',q:2,naam:'sulfide'},
];
export const pos=id=>POS.find(x=>x.id===id),neg=id=>NEG.find(x=>x.id===id);

/* ---------- oplosbaarheidstabel ---------- */
// g = goed, m = matig, s = slecht oplosbaar, – = bestaat niet of reageert met water.
// Volgt Binas vmbo-kgt tabel 35 (nagekeken 16-12-2026). Cadmium staat daar niet in. Bij ammonium staat in Binas een – bij
// carbonaat, fosfaat en sulfide; hier staat g, volgens de regel dat ammoniumzouten goed oplossen. Kolommen in de volgorde van NEG.
const T={
  na: 'g g g g g g g g g', k:'g g g g g g g g g', nh4:'g g g g g g g – g',
  ag: 's s s g m s s – s', mg:'g g g g g s s s s', ca:'g g g g m s s m m',
  ba: 'g g g g s s s g m', cu:'g g – g g s s s s', fe:'g g g g g s s s s',
  fe3:'g g – g g – s s s', zn:'g g g g g s s s s', pb:'m m s g s s s s s',
  hg: 'g m s g – s s – s', cd:'g g g g g s s s s', al:'g g g g g – s s –',
};
export function oplosbaarheid(p,n){const r=T[p];if(!r)throw new RangeError('Onbekend ion '+p);const i=NEG.findIndex(x=>x.id===n);if(i<0)throw new RangeError('Onbekend ion '+n);return r.split(' ')[i];}
export const altijdGoed=id=>['na','k','nh4','no3'].includes(id);

/* ---------- formules, namen, vergelijkingen ---------- */
const SUB='₀₁₂₃₄₅₆₇₈₉',SUP={1:'',2:'²',3:'³'};
const sub=n=>n===1?'':String(n).split('').map(d=>SUB[d]).join('');
const ggd=(a,b)=>b?ggd(b,a%b):a;
export const lading=(ion,teken)=>`${SUP[ion.q]}${teken}`;
export const ionF=(ion,isPos)=>`${ion.s}${lading(ion,isPos?'⁺':'⁻')}`;
export function verhouding(p,n){const P=pos(p),N=neg(n),g=ggd(P.q,N.q);return [N.q/g,P.q/g];}
export function formule(p,n){
  const P=pos(p),N=neg(n),[a,b]=verhouding(p,n);
  const deel=(ion,k)=>k>1&&ion.samengesteld?`(${ion.s})${sub(k)}`:`${ion.s}${sub(k)}`;
  return deel(P,a)+deel(N,b);
}
export function zoutNaam(p,n){return pos(p).naam+neg(n).naam;}
export function oplossingNaam(p,n){const z=zoutNaam(p,n);return /[aeiou]$/.test(z)?z+'-oplossing':z+'oplossing';}
const coef=k=>k===1?'':k+' ';
export function ionenNotatie(p,n){const [a,b]=verhouding(p,n);return `${coef(a)}${ionF(pos(p),true)}(aq) + ${coef(b)}${ionF(neg(n),false)}(aq)`;}
export const oplosVgl=(p,n)=>`${formule(p,n)}(s) → ${ionenNotatie(p,n)}`;
export const indampVgl=(p,n)=>`${ionenNotatie(p,n)} → ${formule(p,n)}(s)`;
export const neerslagVergelijking=(p,n)=>indampVgl(p,n);

/* ---------- kleuren ---------- */
const NEERSLAGKLEUR={'cu-oh':'lichtblauw','cu-co3':'blauwgroen','cu-po4':'lichtblauw','fe-oh':'donkergroen','fe-co3':'grijsgroen','fe-po4':'grijsgroen',
  'fe3-oh':'roestbruin','fe3-po4':'geelwit','pb-i':'geel','ag-br':'lichtgeel','ag-i':'geel','ag-co3':'lichtgeel','ag-po4':'geel',
  'cu-s2':'zwart','pb-s2':'zwart','ag-s2':'zwart','fe-s2':'zwart','hg-s2':'zwart','cd-s2':'geel','zn-s2':'wit','fe3-s2':'zwart','hg-co3':'roestbruin','hg-i':'rood'};
export const neerslagKleur=(p,n)=>NEERSLAGKLEUR[`${p}-${n}`]||'wit';
export const KLEURHEX={wit:'#f4f4ef',lichtblauw:'#9cc9ec',blauwgroen:'#5fb3a6',donkergroen:'#3f6b45',grijsgroen:'#8fa38a',roestbruin:'#a3521f',geelwit:'#efe6b8',
  geel:'#f2cf1d',lichtgeel:'#f5e7a0',bruin:'#6e4a2f',zwart:'#2b2b2b',rood:'#c8322a',blauw:'#4d8fd6',lichtgroen:'#cfe7b8',bruingeel:'#d6a34a',kleurloos:'#dcecf7'};
export const oplossingKleur=p=>pos(p)?.kleur||'kleurloos';

/* ---------- zoutoplossingen voor de mengtafel ---------- */
// alleen goed oplosbare zouten; kalkwater is een (matig oplosbare) uitzondering die je in het lab vaak gebruikt
export const OPLOSSINGEN=[
  ['na','cl'],['na','co3'],['na','so4'],['na','po4'],['na','oh'],['k','i'],['k','br'],['k','no3'],
  ['ag','no3'],['ba','cl'],['ba','no3'],['ca','cl'],['ca','oh'],['mg','so4'],['cu','so4'],['fe','so4'],['fe3','cl'],['zn','so4'],['pb','no3'],['al','cl'],
].map(([p,n])=>({id:`${p}-${n}`,p,n,naam:p==='ca'&&n==='oh'?'kalkwater':p==='na'&&n==='oh'?'natronloog':oplossingNaam(p,n),f:formule(p,n)}));
export const oplossing=id=>{const o=OPLOSSINGEN.find(x=>x.id===id);if(!o)throw new RangeError('Onbekende oplossing '+id);return o;};

// Een – in de tabel: er ontstaat geen gewoon neerslag van dat zout, maar er gebeurt wel iets anders.
export const ANDERS={
  'ag-oh':{kleur:'bruin',t:'Zilverhydroxide bestaat niet. Er ontstaat een bruine neerslag van zilveroxide, Ag₂O.'},
  'fe3-co3':{kleur:'roestbruin',t:'IJzer(III)carbonaat bestaat niet. Er ontstaan een roestbruine neerslag van ijzer(III)hydroxide en koolstofdioxide.'},
  'al-co3':{kleur:'wit',t:'Aluminiumcarbonaat bestaat niet. Er ontstaan een witte neerslag van aluminiumhydroxide en koolstofdioxide.'},
  'cu-i':{kleur:'bruin',t:'Koper(II)jodide bestaat niet. Er ontstaan een neerslag van koper(I)jodide en bruin jood.'},
  'fe3-i':{vloeistof:'bruin',t:'IJzer(III)jodide bestaat niet. Er ontstaat jood. Daardoor wordt de oplossing bruin.'},
};

// Wat gebeurt er als je twee oplossingen samenvoegt?
export function samenvoegen(a,b){
  const A=oplossing(a),B=oplossing(b);
  const ionen=[...new Set([A.p,B.p])].map(x=>({id:x,pos:true})).concat([...new Set([A.n,B.n])].map(x=>({id:x,pos:false})));
  const combis=[[A.p,B.n],[B.p,A.n]].filter(([p,n])=>!(p===A.p&&n===A.n)&&!(p===B.p&&n===B.n));
  const neerslagen=combis.filter(([p,n])=>oplosbaarheid(p,n)==='s').map(([p,n])=>({p,n,f:formule(p,n),naam:zoutNaam(p,n),kleur:neerslagKleur(p,n),vgl:neerslagVergelijking(p,n)}));
  const matig=combis.filter(([p,n])=>oplosbaarheid(p,n)==='m').map(([p,n])=>({p,n,f:formule(p,n)}));
  const inNeerslag=new Set(neerslagen.flatMap(x=>[x.p,x.n]));
  const tribune=ionen.filter(x=>!inNeerslag.has(x.id)).map(x=>x.id);
  const anders=combis.filter(([p,n])=>oplosbaarheid(p,n)==='–').map(([p,n])=>({p,n,...ANDERS[`${p}-${n}`]}));
  return {A,B,ionen,combis,neerslagen,matig,anders,tribune};
}

/* ---------- echte opnames uit de mediabibliotheek ---------- */
export const VIDEO={'mg-so4+ca-oh':'neerslag-mgso4-kalkwater','na-co3+mg-so4':'neerslag-na2co3-mgso4','ca-cl+fe-so4':'neerslag-cacl2-feso4',
  'cu-so4+na-po4':'neerslag-cuso4-na3po4','mg-so4+na-po4':'neerslag-mgso4-na3po4','ca-cl+na-po4':'neerslag-cacl2-na3po4',
  'cu-so4+na-co3':'neerslag-na2co3-cuso4-opname1','ca-oh+fe-so4':'neerslag-feso4-kalkwater','fe-so4+na-co3':'neerslag-feso4-na2co3'};
const VIDEOSLEUTEL=Object.fromEntries(Object.entries(VIDEO).map(([k,v])=>[k.split('+').sort().join('+'),v]));
export const videoVoor=(a,b)=>VIDEOSLEUTEL[[a,b].sort().join('+')]||null;

/* ---------- vlamkleuren (Binas) ---------- */
export const VLAM=[
  {id:'na',ion:'Na⁺',kleur:'geel',hex:'#ffc21a'},{id:'k',ion:'K⁺',kleur:'violet (paarsblauw)',hex:'#9b6cf0'},{id:'li',ion:'Li⁺',kleur:'rood',hex:'#e8324a'},
  {id:'sr',ion:'Sr²⁺',kleur:'rood',hex:'#e2302b'},{id:'ca',ion:'Ca²⁺',kleur:'oranjerood',hex:'#f26a2b'},{id:'ba',ion:'Ba²⁺',kleur:'geelgroen',hex:'#b5d334'},
  {id:'cu',ion:'Cu²⁺',kleur:'groen',hex:'#2fbf6a'},
];
export const vlamVan=id=>VLAM.find(v=>v.id===id)||null;
export const VLAMZOUTEN=[['na','cl','natriumchloride'],['k','cl','kaliumchloride'],['li','cl','lithiumchloride'],['sr','no3','strontiumnitraat'],['ca','cl','calciumchloride'],['ba','cl','bariumchloride'],['cu','so4','kopersulfaat']];

/* ---------- drinkwater en ontharden ---------- */
export const GRONDWATER=['grondwater oppompen','beluchten (lucht erbij)','filtreren (filter 1 en 2)','opslaan in de reinwaterkelder','naar de huishoudens pompen'];
export const OPPERVLAKTEWATER=['water uit het spaarbekken','zeven','hulpstoffen toevoegen en roeren','slib laten bezinken','desinfecteren (ozon, chloor of uv)','filtreren','actiefkoolfilter','drinkwater'];
export const ONTHARDEN=[
  {naam:'vooraf verhitten',hoe:'Je kookt het water. Er ontstaat kalkaanslag, maar het water wordt zachter.'},
  {naam:'ontharder toevoegen',hoe:'De ontharder bevat een negatief ion dat met Ca²⁺ een slecht oplosbaar zout vormt. De neerslag filtreer je af.'},
  {naam:'ionenwisselaar',hoe:'Ca²⁺-ionen worden vastgehouden en omgewisseld tegen Na⁺-ionen. Natriumzouten lossen altijd goed op.'},
  {naam:'groene zeep',hoe:'Ca²⁺ reageert met de zeep-ionen tot kalkzeep (neerslag). Weinig gebruikt: kalkzeep is vettig.'},
];

/* ---------- getallen en random ---------- */
let RNG=Math.random;
export const zetRandom=f=>{RNG=f;};
const kies=a=>a[Math.floor(RNG()*a.length)];
const hussel=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(RNG()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
function mk(goed,afl,fb={}){const uniek=[...new Set([goed,...afl.filter(x=>x!==goed)])].slice(0,5),o=hussel(uniek);return {opties:o,goed:o.indexOf(goed),fb:Object.fromEntries(o.map((x,i)=>[i,fb[x]]).filter(([,v])=>v))};}
const keuze=(titel,goed,afl,{hint='',fb={},kern=false,na=null,uitleg=''}={})=>({titel,type:'keuze',...mk(goed,afl,fb),hint,kern,na,uitleg});
const groot=s=>s[0].toUpperCase()+s.slice(1);

export const LEVELS=[
  {id:1,title:'Zouten en oplosbaarheid',ex:'g · m · s',desc:'Lees de oplosbaarheidstabel en gebruik de oplosbaarheidsregel.'},
  {id:2,title:'Oplossen en indampen',ex:'NaCl(s) → Na⁺(aq) + Cl⁻(aq)',desc:'Stel oplos- en indampvergelijkingen op.'},
  {id:3,title:'Neerslagreacties',ex:'Ag⁺(aq) + Cl⁻(aq) → AgCl(s)',desc:'Voeg twee zoutoplossingen samen: neerslag of niet? Welke ionen zijn tribune-ionen?'},
  {id:4,title:'Een zout maken',ex:'mengen → filtreren',desc:'Kies twee oplossingen en haal de neerslag eruit.'},
  {id:5,title:'Ionen verwijderen',ex:'Pb²⁺ + 2 I⁻ → PbI₂(s)',desc:'Haal zware metalen en andere ionen uit water.'},
  {id:6,title:'Drinkwater en ontharden',ex:'beluchten · filtreren · ontharden',desc:'Grondwater, oppervlaktewater, hard water en MAC-waarden.'},
  {id:7,title:'Een zout herkennen',ex:'kleur · neerslag · vlam',desc:'Herken een zout aan de kleur, een neerslagreactie of de vlamkleur.'},
  {id:8,title:'Alles door elkaar',ex:'zout of oplossing?',desc:'Vragen uit alle onderdelen.'},
];

const PAREN=POS.flatMap(p=>NEG.map(n=>[p.id,n.id])).filter(([p,n])=>oplosbaarheid(p,n)!=='–');
const slechtPaar=()=>kies(PAREN.filter(([p,n])=>oplosbaarheid(p,n)==='s'&&!['s2'].includes(n)));
const goedPaar=()=>kies(PAREN.filter(([p,n])=>oplosbaarheid(p,n)==='g'&&n!=='s2'));

/* L1 tabel en regel */
function l1(){
  const v=kies(['lees','lees','regel','eigenschap']);
  if(v==='lees'){
    const [p,n]=RNG()<.5?slechtPaar():RNG()<.7?goedPaar():kies(PAREN.filter(([p,n])=>oplosbaarheid(p,n)==='m'));
    const o=oplosbaarheid(p,n),naam={g:'goed oplosbaar',m:'matig oplosbaar',s:'slecht oplosbaar'}[o];
    return {tag:'tabel aflezen',ask:`Je zoekt in de oplosbaarheidstabel het zout ${zoutNaam(p,n)} op.`,big:`Hoe lost ${formule(p,n)} op in water?`,tabel:{p,n},beeld:{zout:[p,n],vast:true},
      stappen:[keuze('Welke twee ionen zoek je op?',`${ionF(pos(p),true)} en ${ionF(neg(n),false)}`,[`${ionF(pos(p),true)} en ${ionF(neg(n),false)}`,`${pos(p).s} en ${neg(n).s}`,`${ionF(pos(p),true)} en Na⁺`],{hint:'Een zout bestaat uit een positief ion (rij) en een negatief ion (kolom).'}),
        keuze('Wat staat er in de tabel?',naam,['goed oplosbaar','matig oplosbaar','slecht oplosbaar'],{kern:true,hint:'Zoek de rij van het positieve ion en de kolom van het negatieve ion. Kijk in de tabel bij Uitleg.',na:{oplossen:true}})]};
  }
  if(v==='regel'){
    const n=kies(['po4','co3','oh','s2']);const goed=kies(n==='oh'?['natrium','kalium']:['natrium','kalium','ammonium']);
    const goedZout=`${goed}${neg(n).naam}`;
    const afl=['calcium','magnesium','koper','zilver','lood'].map(x=>x+neg(n).naam).filter(z=>{const pid=POS.find(q=>q.naam===z.replace(neg(n).naam,''))?.id;return pid&&oplosbaarheid(pid,n)!=='g';});
    return {tag:'oplosbaarheidsregel',ask:`Je hebt een oplossing met ${neg(n).naam}-ionen nodig.`,big:'Welk zout lost zeker goed op?',beeld:{zout:[{natrium:'na',kalium:'k',ammonium:'nh4'}[goed],n],vast:true},
      stappen:[keuze('Kies het zout.',goedZout,afl,{kern:true,hint:'Zouten met Na⁺, K⁺, NH₄⁺ of NO₃⁻ lossen altijd goed op.',na:{oplossen:true}})]};
  }
  const e=kies([['Een vast zout geleidt geen stroom, een zoutoplossing wel.',['Een vast zout geleidt stroom, een oplossing niet.','Zouten geleiden nooit stroom.']],
                ['Zouten zijn bij kamertemperatuur vaste stoffen zonder geur.',['Zouten zijn meestal vloeibaar.','Zouten ruik je goed.']],
                ['De oplosbaarheid in water verschilt per zout.',['Alle zouten lossen goed op in water.','Geen enkel zout lost op in water.']]]);
  return {tag:'eigenschappen',ask:'Keukenzout, kopersulfaat en kalk zijn allemaal zouten.',big:'Wat klopt voor zouten?',beeld:{zout:['na','cl'],vast:true},
    stappen:[keuze('Kies de juiste bewering.',e[0],e[1],{kern:true,hint:'Zouten bestaan uit ionen. Opgelost of gesmolten kunnen die vrij bewegen.'})]};
}

/* L2 oplos- en indampvergelijking */
function l2(){
  const [p,n]=goedPaar(),P=pos(p),N=neg(n),[a,b]=verhouding(p,n),indamp=RNG()<.4;
  const fout=[`${formule(p,n)}(s) → ${coef(a)}${P.s}(aq) + ${coef(b)}${N.s}(aq)`,`${formule(p,n)}(s) → ${ionF(P,true)}(aq) + ${ionF(N,false)}(aq)`,`${formule(p,n)}(s) → ${formule(p,n)}(aq)`];
  if(a===1&&b===1)fout[1]=`${formule(p,n)}(s) → 2 ${ionF(P,true)}(aq) + ${ionF(N,false)}(aq)`;
  const om=s=>{const [l,r]=s.split(' → ');return `${r} → ${l}`;};
  const goed=indamp?indampVgl(p,n):oplosVgl(p,n);
  return {tag:indamp?'indampvergelijking':'oplosvergelijking',ask:indamp?`Je dampt een ${oplossingNaam(p,n)} in.`:`Je lost ${zoutNaam(p,n)} (${formule(p,n)}) op in water.`,big:indamp?'Welke indampvergelijking klopt?':'Welke oplosvergelijking klopt?',
    beeld:{zout:[p,n],vast:!indamp},
    stappen:[keuze('Hoeveel positieve en negatieve ionen zitten er in één eenheid van het zout?',`${a} × ${ionF(P,true)} en ${b} × ${ionF(N,false)}`,[`${a} × ${ionF(P,true)} en ${b} × ${ionF(N,false)}`,`1 × ${ionF(P,true)} en 1 × ${ionF(N,false)}`,`${b} × ${ionF(P,true)} en ${a} × ${ionF(N,false)}`,`${a+1} × ${ionF(P,true)} en ${b} × ${ionF(N,false)}`],{hint:`Een zout is neutraal. ${ionF(P,true)} heeft lading ${P.q}+ en ${ionF(N,false)} ${N.q}−. Zorg dat plus en min even groot zijn.`}),
      keuze(indamp?'Kies de indampvergelijking.':'Kies de oplosvergelijking.',goed,indamp?fout.map(om).concat([oplosVgl(p,n)]):fout.concat([indampVgl(p,n)]),{kern:true,hint:indamp?'Indampen: de losse ionen (aq) worden weer een vast zout (s).':'Oplossen: het vaste zout (s) splitst in losse ionen (aq). Vergeet de ladingen niet.',na:indamp?{indampen:true}:{oplossen:true},fb:{[indamp?oplosVgl(p,n):indampVgl(p,n)]:'Die is precies andersom.'}})]};
}
/* L3 neerslagreacties */
export function paarVoorMengen(metNeerslag){
  for(let t=0;t<400;t++){const [a,b]=hussel(OPLOSSINGEN).slice(0,2);if(a.p===b.p||a.n===b.n)continue;const r=samenvoegen(a.id,b.id);
    if(r.matig.length||r.combis.some(([p,n])=>oplosbaarheid(p,n)==='–'))continue;if(metNeerslag?r.neerslagen.length===1:r.neerslagen.length===0)return r;}
  return samenvoegen('ag-no3','na-cl');
}
function l3(){
  const r=paarVoorMengen(RNG()<.7),ns=r.neerslagen[0];
  const ionTxt=r.ionen.map(x=>x.pos?ionF(pos(x.id),true):ionF(neg(x.id),false));
  const combiTxt=r.combis.map(([p,n])=>formule(p,n));
  const st=[
    keuze('Welke ionen zitten er in het mengsel?',ionTxt.join(', '),[ionTxt.join(', '),ionTxt.slice(0,2).join(', '),`${r.A.f}, ${r.B.f}`],{hint:'Elke zoutoplossing bevat een positief en een negatief ion. Na het samenvoegen zitten ze allemaal in hetzelfde bekerglas.'}),
    keuze('Welke nieuwe combinatie lost slecht op?',ns?ns.f:'geen: alles lost goed op',[...combiTxt,'geen: alles lost goed op'],{hint:'Zoek de twee nieuwe combinaties op in de oplosbaarheidstabel (bij Uitleg).'}),
    keuze('Welke neerslagvergelijking klopt?',ns?ns.vgl:'Er ontstaat geen neerslag.',ns?[ns.vgl,`${ionenNotatie(r.A.p,r.A.n)} + ${ionenNotatie(r.B.p,r.B.n)} → ${ns.f}(s)`,`${ns.vgl.split(' → ')[0]} → ${ns.f}(aq)`,'Er ontstaat geen neerslag.']:['Er ontstaat geen neerslag.',...r.combis.map(([p,n])=>neerslagVergelijking(p,n))],{kern:true,hint:'In een neerslagvergelijking staan alleen de ionen die samen het slecht oplosbare zout vormen.',fb:ns?{[`${ionenNotatie(r.A.p,r.A.n)} + ${ionenNotatie(r.B.p,r.B.n)} → ${ns.f}(s)`]:'Tribune-ionen schrijf je niet op.'}:{} ,na:{mengen:true}}),
  ];
  if(ns){const trib=r.tribune.map(id=>pos(id)?ionF(pos(id),true):ionF(neg(id),false));
    st.push(keuze('Welke ionen zijn tribune-ionen?',trib.join(' en '),[trib.join(' en '),`${ionF(pos(ns.p),true)} en ${ionF(neg(ns.n),false)}`,ionTxt.join(', ')],{kern:true,hint:'Tribune-ionen doen niet mee aan de neerslag. Ze blijven opgelost.'}));}
  return {tag:'twee oplossingen',ask:`Je voegt een ${r.A.naam} en een ${r.B.naam} bij elkaar.`,big:'Ontstaat er een neerslag?',beeld:{mengen:[r.A.id,r.B.id]},stappen:st,mengsel:r,
    tabelIonen:{pos:[r.A.p,r.B.p],neg:[r.A.n,r.B.n]}};
}

/* L4 een zout maken en afscheiden */
function l4(){
  const [p,n]=kies(PAREN.filter(([p,n])=>oplosbaarheid(p,n)==='s'&&!altijdGoed(p)&&n!=='s2'&&n!=='oh'));
  const goedA=`${oplossingNaam(p,'no3')} + ${oplossingNaam('na',n)}`;
  const afl=[`vast ${zoutNaam(p,n)} + water`,`${oplossingNaam(p,'no3')} + ${oplossingNaam('na','no3')}`,`${oplossingNaam('na','cl')} + ${oplossingNaam('na',n)}`,`${oplossingNaam('ag','no3')} + ${oplossingNaam('na',n)}`];
  return {tag:'zout maken',tabelIonen:{pos:[p,'na','ag'],neg:[n,'no3','cl']},ask:`Je wilt het slecht oplosbare zout ${zoutNaam(p,n)} (${formule(p,n)}) maken.`,big:'Welke twee oplossingen kies je?',beeld:{water:true},
    stappen:[
      keuze('Welke twee oplossingen kies je?',goedA,afl,{kern:true,hint:`Je hebt ${ionF(pos(p),true)} en ${ionF(neg(n),false)} nodig, elk in een goed oplosbaar zout. Nitraat- en natriumzouten lossen altijd goed op. Let op: er mag geen ander neerslag ontstaan.`,na:{neerslag:[p,n]}}),
      keuze('Hoe haal je de neerslag uit het mengsel?','filtreren (of laten bezinken en afschenken)',['filtreren (of laten bezinken en afschenken)','indampen','destilleren','er nog meer water bij doen'],{hint:'De neerslag is een vaste stof in een vloeistof: een suspensie.',na:{filtreren:true}}),
      keuze('Waar zit je zout na het filtreren?','in het residu (in het filter)',['in het residu (in het filter)','in het filtraat (onder het filter)','het is opgelost'],{kern:true,hint:'Het residu blijft in het filter achter, het filtraat loopt erdoorheen.'}),
    ]};
}

/* L5 ionen verwijderen */
function l5(){
  const v=kies(['verwijder','verwijder','verwijder','zwaar']);
  if(v==='zwaar'){
    const z=kies(POS.filter(x=>x.zwaar));
    return {tag:'zware metalen',ask:'In afvalwater van een fabriek zitten verschillende ionen.',big:'Welk ion is een ion van een zwaar metaal?',beeld:{zout:[z.id,'no3']},
      stappen:[keuze('Kies het ion van een zwaar metaal.',`${ionF(z,true)} (${z.naam.replace('(II)','')})`,[`${ionF(z,true)} (${z.naam.replace('(II)','')})`,'Na⁺ (natrium)','Ca²⁺ (calcium)','K⁺ (kalium)','Mg²⁺ (magnesium)'],{kern:true,hint:'Zware metalen zijn giftig en hebben een hoge dichtheid: vooral kwik, lood en cadmium.'})]};
  }
  const doelen=[['pb',true],['hg',true],['cd',true],['ag',true],['ba',true],['cu',true],['so4',false],['po4',false],['co3',false],['cl',false]];
  const [d,isPos]=kies(doelen);
  const partners=isPos?NEG.filter(n=>n.id!=='s2'&&oplosbaarheid(d,n.id)==='s'):POS.filter(p=>!altijdGoed(p.id)&&oplosbaarheid(p.id,d)==='s'&&!p.zwaar);
  const partner=kies(partners);
  const ionNaam=isPos?ionF(pos(d),true):ionF(neg(d),false),partnerF=isPos?ionF(partner,false):ionF(partner,true);
  const oplos=isPos?oplossingNaam('na',partner.id):oplossingNaam(partner.id,'no3');
  const fout=isPos?[oplossingNaam('na','no3'),`vast ${zoutNaam(d,partner.id)}`,oplossingNaam(d,'no3')]:[oplossingNaam('na','no3'),`vast ${zoutNaam(partner.id,d)}`,oplossingNaam('na',d)];
  const geenPartner=isPos?NEG.filter(n=>oplosbaarheid(d,n.id)==='g').map(n=>ionF(n,false)):POS.filter(p=>oplosbaarheid(p.id,d)==='g').map(p=>ionF(p,true));
  const p=isPos?d:partner.id,n=isPos?partner.id:d;
  return {tag:'ion verwijderen',tabelIonen:isPos?{pos:[d],neg:NEG.map(x=>x.id)}:{pos:POS.map(x=>x.id),neg:[d]},ask:`In een oplossing zitten ongewenste ${ionNaam}-ionen. Je wilt ze eruit halen.`,big:'Welke oplossing voeg je toe?',beeld:{zout:isPos?[d,'no3']:['na',d]},
    stappen:[
      keuze(`Welk ion vormt met ${ionNaam} een slecht oplosbaar zout?`,partnerF,[partnerF,...geenPartner.slice(0,3)],{hint:`Zoek in de oplosbaarheidstabel een s in de ${isPos?'rij':'kolom'} van ${ionNaam}.`}),
      keuze('Welke oplossing voeg je toe?',oplos,fout,{kern:true,hint:'Maak van het partner-ion een complete, goed oplosbare zoutoplossing. Gebruik de oplosbaarheidsregel: natrium-, kalium- en nitraatzouten lossen altijd goed op.',na:{neerslag:[p,n]}}),
      keuze('Hoe haal je het ontstane zout eruit?','filtreren',['filtreren','indampen','beluchten'],{kern:true,hint:'Het slecht oplosbare zout is een vaste stof in de vloeistof.',na:{filtreren:true}}),
    ]};
}

/* L6 drinkwater en ontharden */
function l6(){
  const v=kies(['grond','opper','opper','ontharden','ontharden','mac']);
  if(v==='grond'||v==='opper'){
    const lijst=v==='grond'?GRONDWATER:OPPERVLAKTEWATER,i=Math.floor(RNG()*(lijst.length-1));
    return {tag:v==='grond'?'grondwater':'oppervlaktewater',ask:`Zuivering van ${v==='grond'?'grondwater':'oppervlaktewater'}. De stap “${lijst[i]}” is klaar.`,big:'Wat is de volgende stap?',beeld:{schema:v,stap:i},
      stappen:[keuze('Kies de volgende stap.',lijst[i+1],[...GRONDWATER,...OPPERVLAKTEWATER].filter(x=>x!==lijst[i]&&x!==lijst[i+1]).slice(0,30).sort(()=>RNG()-.5).slice(0,3),{kern:true,hint:v==='grond'?'Grondwater: oppompen → beluchten → filtreren → opslaan → naar de huishoudens.':'Oppervlaktewater: zeven → hulpstoffen → slib bezinken → desinfecteren → filtreren → actieve kool.',na:{schemaStap:i+1}})]};
  }
  if(v==='ontharden'){
    const m=kies(ONTHARDEN);
    return {tag:'ontharden',ask:m.hoe,big:'Welke manier van ontharden is dit?',beeld:{hard:true},
      stappen:[keuze('Kies de manier van ontharden.',m.naam,ONTHARDEN.map(x=>x.naam),{kern:true,hint:'Vier manieren: verhitten, ontharder, ionenwisselaar en groene zeep.'}),
        keuze('Welke ionen maken water hard?','Ca²⁺ en Mg²⁺',['Ca²⁺ en Mg²⁺','Na⁺ en K⁺','Cl⁻ en NO₃⁻','H⁺ en OH⁻'],{hint:'Hard water bevat veel kalk: calcium- en magnesium-ionen.'})]};
  }
  return {tag:'MAC-waarde',ask:'In drinkwater mag per liter 150 mg natrium-ionen zitten, maar maar 0,0001 mg van een bestrijdingsmiddel.',big:'Waarom verschillen die grenzen zo?',beeld:{schema:'opper'},
    stappen:[keuze('Kies de beste uitleg.','Hoe giftiger de stof, hoe lager de toegestane concentratie.',['Hoe giftiger de stof, hoe lager de toegestane concentratie.','Bestrijdingsmiddelen lossen slechter op.','Natrium is duurder om te verwijderen.','Er zit altijd meer natrium in water, dus dat mag.'],{kern:true,hint:'MAC = maximaal aanvaardbare concentratie. Die hangt af van hoe schadelijk een stof is.'})]};
}

/* L7 een zout herkennen */
function l7(){
  const v=kies(['vlam','vlam','kleur','onderscheid','onderscheid']);
  if(v==='vlam'){
    const [p,n,naam]=kies(VLAMZOUTEN),V=vlamVan(p);
    const r=RNG()<.5;
    return r?{tag:'vlamkleur',ask:`Je houdt een staafje met ${naam} in de vlam.`,big:'Welke kleur krijgt de vlam?',beeld:{vlam:'',zoutNaam:naam},
        stappen:[keuze('Welke vlamkleur verwacht je?',V.kleur,VLAM.map(x=>x.kleur),{kern:true,hint:`Zoek de vlamkleur van ${V.ion} op in Binas (of bij Uitleg).`,na:{vlam:p}})]}
      :{tag:'vlamkleur',ask:`Een onbekend zout kleurt de vlam ${V.kleur}.`,big:'Welk ion zit erin?',beeld:{vlam:p,zoutNaam:'?'},
        stappen:[keuze('Welk ion zit in het zout?',V.ion,[...new Set(VLAM.filter(x=>x.kleur!==V.kleur).map(x=>x.ion))].concat([V.ion]),{kern:true,hint:'Natrium geel, kalium violet, lithium en strontium rood, calcium oranjerood, barium geelgroen, koper groen.'})]};
  }
  if(v==='kleur'){
    const c=kies([['cu','so4','blauw'],['fe3','cl','bruingeel'],['na','cl','kleurloos'],['zn','so4','kleurloos']]);
    return {tag:'kleur',ask:`Je lost ${zoutNaam(c[0],c[1])} op in water.`,big:'Welke kleur heeft de oplossing?',beeld:{zout:[c[0],c[1]],vast:true},
      stappen:[keuze('Kies de kleur.',c[2],['blauw','bruingeel','kleurloos','rood'],{kern:true,hint:'Cu²⁺ maakt een oplossing blauw, Fe³⁺ bruingeel. De meeste andere zoutoplossingen zijn kleurloos.',na:{oplossen:true}})]};
  }
  // twee kleurloze oplossingen onderscheiden met een reagens
  for(let t=0;t<200;t++){
    const [a,b]=hussel(OPLOSSINGEN.filter(o=>o.p==='na'||o.p==='k')).slice(0,2);if(!a||!b||a.n===b.n)continue;
    const reag=OPLOSSINGEN.filter(r=>r.p!=='na'&&r.p!=='k'&&!pos(r.p).kleur);
    const goed=reag.filter(r=>{const x=oplosbaarheid(r.p,a.n),y=oplosbaarheid(r.p,b.n);return (x==='s')!==(y==='s')&&!['m','–'].includes(x)&&!['m','–'].includes(y);});
    const slecht=reag.filter(r=>{const x=oplosbaarheid(r.p,a.n),y=oplosbaarheid(r.p,b.n);return x===y&&x==='g';});
    if(!goed.length||slecht.length<2)continue;
    const g=kies(goed),welke=oplosbaarheid(g.p,a.n)==='s'?a:b;
    return {tag:'zout herkennen',tabelIonen:{pos:[...new Set([a.p,b.p,...reag.map(x=>x.p)])],neg:[a.n,b.n]},ask:`Twee flesjes met een kleurloze oplossing: een ${a.naam} en een ${b.naam}. De etiketten zijn eraf.`,big:'Welke oplossing druppel je erbij om ze te onderscheiden?',beeld:{zout:[a.p,a.n]},
      stappen:[keuze('Kies de oplossing die je toevoegt.',g.naam,[g.naam,...hussel(slecht).slice(0,3).map(x=>x.naam)],{kern:true,hint:`Je zoekt een ion dat met ${ionF(neg(a.n),false)} wel een neerslag geeft en met ${ionF(neg(b.n),false)} niet (of andersom).`}),
        keuze('In welk flesje ontstaat dan een neerslag?',`in de ${welke.naam}`,[`in de ${a.naam}`,`in de ${b.naam}`,'in allebei','in geen van beide'],{kern:true,hint:'Zoek beide combinaties op in de oplosbaarheidstabel.',na:{mengPaar:[welke.id,g.id]}})]};
  }
  return l7();
}

const GEN={1:l1,2:l2,3:l3,4:l4,5:l5,6:l6,7:l7};
function maakEen(level){const id=level===8?kies([1,2,3,4,5,6,7]):level;const q=GEN[id]();q.level=id;return q;}
/* Geen directe herhaling: dezelfde vraag komt niet twee keer achter elkaar (zoals R.vorige in evenwicht/app.js). */
export const vraagSleutel=q=>JSON.stringify([q.level,q.tag,q.ask,q.big]);
export function maakVraag(level,vorige){let q,n=0;do{q=maakEen(level);n++;}while(n<20&&vorige&&vraagSleutel(q)===vorige);return q;}
export function stappenBijHulp(q,hulp){return hulp==='none'?q.stappen.filter(s=>s.kern):q.stappen;}
