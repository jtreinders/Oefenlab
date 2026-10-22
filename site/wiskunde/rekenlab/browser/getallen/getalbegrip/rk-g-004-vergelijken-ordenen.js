// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// rk.g.004 Gehele getallen vergelijken en ordenen. Kern: waarde vergelijken, niet de cijfers als tekst.
import {pick,shuffle,fmt,meerkeuze,zonderScheiding} from './gemeenschappelijk.js';

export const meta={
 id:'rk.g.004',label:'Gehele getallen vergelijken en ordenen',prerequisites:['rk.g.003'],
 variants:['vergelijken','ordenen','kiezen','context'],
 tiers:{
  1:'Tot 100: omgedraaide cijfers (47 en 74) of verschillende tientallen; drie getallen ordenen.',
  2:'Tot 1 000: dezelfde cijfers in een andere volgorde (904, 940, 409) of gelijke honderdtallen.',
  3:'Tot 10 000: verschillend aantal cijfers (987 en 1 024) of een nul op een andere plaats (3058 en 3508); vier getallen.',
  4:'Tot 1 000 000: vijf tegen zes cijfers, of gelijk begin en verschil pas bij de honderdtallen.',
  5:'Tot 1 miljard: zeven tot negen cijfers, gelijk begin of verschillende lengte; vijf getallen.'
 }
};
const aantal={1:3,2:3,3:4,4:4,5:5};
const digitsNum=ds=>Number(ds.join(''));
function perms(ds){if(ds.length<=1)return [ds];return ds.flatMap((d,i)=>perms([...ds.slice(0,i),...ds.slice(i+1)]).map(p=>[d,...p]));}

// Verzameling verschillende getallen met een bewuste valkuil.
export function verzameling(tier,count,r){
 for(;;){
  let structure,xs=[];
  if(tier===1){
   structure=pick(r,['digits-swapped','tens-differ']);
   if(structure==='digits-swapped'){const a=r(1,9);let b=r(1,8);if(b>=a)b++;xs=[10*a+b,10*b+a];while(xs.length<count){const c=r(1,9);xs.push(pick(r,[10*a+c,10*c+a]));xs=[...new Set(xs)];}}
   else{const ts=shuffle(r,[1,2,3,4,5,6,7,8,9]).slice(0,count);xs=ts.map(t=>10*t+r(0,9));}
  }else if(tier===2){
   structure=pick(r,['same-digits','same-hundreds']);
   if(structure==='same-digits'){const ds=shuffle(r,[0,1,2,3,4,5,6,7,8,9]).slice(0,3);if(ds.filter(Boolean).length<2)continue;xs=shuffle(r,perms(ds).filter(p=>p[0]).map(digitsNum)).slice(0,count);}
   else{const h=r(1,9);xs=shuffle(r,Array.from({length:90},(_,i)=>h*100+10+i)).slice(0,count);}
  }else if(tier===3){
   structure=pick(r,['length-trap','zero-place']);
   if(structure==='length-trap'){const short=Array.from({length:count-Math.floor(count/2)},()=>r(700,999)),long=Array.from({length:Math.floor(count/2)},()=>r(1000,1999));xs=[...short,...long];}
   else{const a=r(1,9),rest=shuffle(r,[1,2,3,4,5,6,7,8,9]).slice(0,2);xs=shuffle(r,perms([0,...rest]).map(p=>digitsNum([a,...p]))).slice(0,count);}
  }else if(tier===4){
   structure=pick(r,['length-trap','same-prefix']);
   if(structure==='length-trap'){const long=Math.max(1,Math.floor(count/2));xs=[...Array.from({length:count-long},()=>r(70000,99999)),...Array.from({length:long},()=>r(100000,199999))];}
   else{const pre=r(100,999);xs=Array.from({length:count},()=>pre*1000+r(0,999));}
  }else{
   structure=pick(r,['length-trap','same-prefix']);
   if(structure==='length-trap'){const long=Math.max(1,Math.floor(count/2));xs=[...Array.from({length:count-long},()=>r(7000000,9999999)),...Array.from({length:long},()=>pick(r,[r(10000000,19999999),r(100000000,199999999)]))];}
   else{const pre=r(1000,9999);xs=Array.from({length:count},()=>pre*100000+r(0,99999));}
  }
  xs=shuffle(r,xs);
  if(new Set(xs).size!==count||xs.length!==count)continue;
  if(structure==='length-trap'&&lexSort(xs).join()===numSort(xs).join())continue;
  return {xs,structure};
 }
}
const numSort=xs=>[...xs].sort((a,b)=>a-b);
const lexSort=xs=>[...xs].map(String).sort().map(Number);
const lexCmp=(a,b)=>String(a)<String(b)?-1:String(a)>String(b)?1:0;
const sym=c=>c<0?'<':c>0?'>':'=';

const hintsAlgemeen=xs=>[
 'Tel eerst hoeveel cijfers elk getal heeft. Meer cijfers betekent een groter getal.',
 'Hebben de getallen evenveel cijfers? Vergelijk dan cijfer voor cijfer van links naar rechts.',
 xs.some(x=>x>=10000)?'Zet de getallen in gedachten onder elkaar, rechts uitgelijnd. Waar zie je het eerste verschil?':'Het eerste cijfer van links dat verschilt, beslist welk getal groter is.'
];

const contexten=[
 [1,3,'scholen','school','statiegeldflessen ingezameld','flessen',['De Linde','Het Kompas','De Wieken','Het Baken','De Esch']],
 [1,3,'teams','team','punten gescoord bij de quiz','punten',['team Rood','team Blauw','team Groen','team Geel','team Paars']],
 [4,5,'pretparken','pretpark','bezoekers per jaar','bezoekers',['Park Noord','Park Oost','Park Zuid','Park West','Park Midden']],
 [4,5,'gemeenten','gemeente','inwoners','inwoners',['Aadorp','Beekveld','Corlo','Dalhem','Eesveen']]
];

export function make(tier,variant,r){
 const pk=['rk.g.003'];
 if(variant==='vergelijken'){
  const {xs:[a,b],structure}=verzameling(tier,2,r),c=sym(Math.sign(a-b)),lex=sym(lexCmp(a,b));
  const patterns=lex!==c?[{value:lex,code:'lexicographic'}]:[{value:c==='<'?'>':'<',code:'symbol-direction'}];
  return {prompt:`Vul <, = of > in: ${fmt(a)} … ${fmt(b)}`,presentation:'choice',data:{a,b,options:['<','=','>'].map(v=>({value:v,label:v}))},answer:{kind:'choice',value:c},patterns,
   hints:hintsAlgemeen([a,b]),structure,content:[a,b].sort((x,y)=>x-y),operations:['compare'],strategy:'compare-length-then-digits',numbers:[a,b],priorKnowledge:pk};
 }
 const count=variant==='context'?Math.min(4,aantal[tier]):aantal[tier];
 const {xs,structure}=verzameling(tier,count,r),asc=numSort(xs),lexAsc=lexSort(xs);
 if(variant==='ordenen'){
  const up=r(0,1)===1,goal=up?asc:[...asc].reverse(),lex=up?lexAsc:[...lexAsc].reverse();
  return {prompt:`Zet ${xs.map(fmt).join(' ; ')} van ${up?'klein naar groot':'groot naar klein'}. Scheid met een puntkomma.${xs.some(x=>x>=10000)?' '+zonderScheiding:''}`,presentation:'text',data:{shown:xs,direction:up?'ascending':'descending'},
   answer:{kind:'sequence',values:goal.map(String)},patterns:[{value:lex.join(';'),code:'lexicographic-order'},{value:[...goal].reverse().join(';'),code:'reversed-order'}],
   hints:hintsAlgemeen(xs),structure,content:[...asc,up?'op':'af'],operations:['compare','order'],strategy:'compare-length-then-digits',steps:2,numbers:xs,priorKnowledge:pk};
 }
 const most=r(0,1)===1,target=most?asc.at(-1):asc[0],lexTarget=most?lexAsc.at(-1):lexAsc[0],opposite=most?asc[0]:asc.at(-1);
 if(variant==='kiezen'){
  return {prompt:`Welk getal is het ${most?'grootst':'kleinst'}: ${xs.map(fmt).join(' – ')}? Typ dat getal.${target>=1000?' '+zonderScheiding:''}`,presentation:'number',data:{shown:xs,most},answer:{kind:'number',value:String(target)},
   patterns:[{value:String(lexTarget),code:'lexicographic'},{value:String(opposite),code:'direction-confusion'}],
   hints:hintsAlgemeen(xs),structure,content:[...asc,most?'max':'min'],operations:['compare'],strategy:'compare-length-then-digits',numbers:xs,priorKnowledge:pk};
 }
 // context: meerkeuze met namen
 const [,,wie,welke,wat,eenheid,namen]=pick(r,contexten.filter(([lo,hi])=>tier>=lo&&tier<=hi));
 const rows=xs.map((value,i)=>({name:namen[i],value}));
 const nameOf=v=>rows.find(x=>x.value===v).name;
 const mc=meerkeuze(r,nameOf(target),[{label:nameOf(lexTarget),code:'lexicographic'},{label:nameOf(opposite),code:'direction-confusion'},...rows.map(x=>({label:x.name,code:null}))],{min:3,max:count});
 return {prompt:`${['','','Twee','Drie','Vier'][count]} ${wie} vergelijken hun ${eenheid}. ${rows.map(x=>`${x.name}: ${fmt(x.value)}`).join('; ')}. Welk${welke==='team'||welke==='pretpark'?'':'e'} ${welke} heeft de ${most?'meeste':'minste'} ${wat}?`,
  presentation:'choice',data:{rows,most,options:mc.options},answer:mc.answer,patterns:mc.patterns,
  hints:hintsAlgemeen(xs),structure,content:[...asc,most?'max':'min','context'],operations:['compare'],strategy:'compare-length-then-digits',context:1,numbers:xs,priorKnowledge:pk};
}

export function explain(q){
 const d=q.data;
 if(q.variant==='vergelijken'){const la=String(d.a).length,lb=String(d.b).length;return la!==lb?`${fmt(d.a)} heeft ${la} cijfers en ${fmt(d.b)} heeft ${lb} cijfers. Meer cijfers is groter, dus ${fmt(d.a)} ${q.answer.value} ${fmt(d.b)}.`:`Beide getallen hebben ${la} cijfers. Vergelijk van links naar rechts: het eerste verschil beslist. Dus ${fmt(d.a)} ${q.answer.value} ${fmt(d.b)}.`;}
 if(q.variant==='ordenen')return `Eerst op aantal cijfers, dan cijfer voor cijfer van links: ${q.answer.values.map(v=>fmt(Number(v))).join(d.direction==='ascending'?' < ':' > ')}.`;
 const shown=d.shown||d.rows.map(x=>x.value),t=d.most?Math.max(...shown):Math.min(...shown);
 if(q.variant==='kiezen')return `Het ${d.most?'grootste':'kleinste'} getal is ${fmt(t)}. Kijk eerst naar het aantal cijfers, dan naar het eerste cijfer dat verschilt.`;
 return `${d.rows.find(x=>x.value===t).name} heeft ${fmt(t)}. Dat is het ${d.most?'grootste':'kleinste'} getal in de lijst.`;
}

export const foutpatronen={
 'lexicographic':'Vergelijk eerst hoeveel cijfers de getallen hebben. Een getal met meer cijfers is groter, ook als het met een kleiner cijfer begint.',
 'symbol-direction':'Controleer het teken. De open kant wijst naar het grotere getal.',
 'lexicographic-order':'Je sorteert op het eerste cijfer. Kijk eerst naar het aantal cijfers.',
 'reversed-order':'Controleer de richting: van klein naar groot of van groot naar klein.',
 'direction-confusion':'Lees de vraag nog eens: zoek je het grootste of het kleinste getal?',
 'notation-thousands-point':'Typ het getal zonder punt of spatie. Een punt leest de app als komma.'
};
