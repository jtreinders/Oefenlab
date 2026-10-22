// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// Productie-adapter 2.1.0 voor uitsluitend de zes goedgekeurde fase-38-handelingen.
// De losse 0.1.0-makers blijven reproduceerbaar; gedeelde reken-/foutprocedures
// komen uit PR65/67. De nieuwe constructies volgen de beperktere fase-38-tiers.
import {make as placeMaker} from './getalbegrip/rk-g-003-plaatswaarde.js';
import {verzameling} from './getalbegrip/rk-g-004-vergelijken-ordenen.js';
import {rondAf} from './getalbegrip/rk-g-006-afronden.js';
import {shuffle,cijfer,plaatsen,plaatsWoord} from './getalbegrip/gemeenschappelijk.js';
import {hash,overschrijdingen,leningen,zonderOnthouden,kleinsteVanGrootste,lenenNietVerlaagd,nulOvergeslagen} from './optellen-aftrekken/gemeenschappelijk.js';

const pick=(r,xs)=>xs[r(0,xs.length-1)],unit=k=>10**k;
const key=xs=>hash(JSON.stringify(xs));
const number=value=>({kind:'number',value:String(value)});
const family=(a,b)=>[Math.min(a,b),Math.max(a,b),a+b];
const missingHint='Vul je antwoord terug in de som in. Klopt de gelijkheid?';
const placeLimit=[99,999,9999,99999,999999];
const numberLimit=[100,100,1000,10000,100000];
const zeroDigits=n=>(String(n).match(/0/g)||[]).length;
function result(prompt,answer,data,coverage,content,extra={}){
 return {prompt,presentation:answer.kind==='choice'?'choice':'number',answer,data,patterns:[],hint:missingHint,
  features:{coverageKey:coverage,contentKey:key(content),operations:[],strategy:'vrij',steps:1,conceptualComplexity:coverage,contextComplexity:0,automatization:'not-measured'},...extra};
}
function place(t,v,r){
 const max=placeLimit[t-1];
 if(v==='digit-value'){
  // Hergebruik van de bestaande maker voor ondubbelzinnige niet-nulcijfers.
  if(r(0,3)>0){
   const rawTier=Math.min(t,4),rr=(lo,hi)=>rawTier===4&&t===4&&lo===5&&hi===6?5:r(lo,hi);
   const q=placeMaker(rawTier,'cijferwaarde',rr);
   return result(q.prompt,q.answer,q.data,'digit-value',[q.data.n,q.data.place],{hint:q.hints[0],patterns:q.patterns});
  }
  // Ook nul/eenheden/herhaalde cijfers zijn geldig; benoem de positie expliciet.
  const n=r(0,max),k=r(0,Math.max(0,String(n).length-1)),digit=cijfer(n,k);
  return result(`Welke waarde heeft het cijfer op de plaats van de ${plaatsen[k]} in ${n}?`,number(digit*unit(k)),{n,place:k},'digit-value',[n,k],{hint:'Tel de plaatsen vanaf rechts. De waarde is het cijfer maal de waarde van zijn plaats.',patterns:[{value:String(digit),code:'digit-not-value'},{value:String(digit*unit(k+1)),code:'place-off-by-one'}]});
 }
 const structures=t>=3?['decompose','compose','regroup']:['decompose','compose'],structure=pick(r,structures);
 const n=r(0,max),length=String(n).length;
 if(structure==='decompose'){
  const powers=Array.from({length},(_,i)=>length-1-i),values=powers.map(k=>String(cijfer(n,k)*unit(k)));
  return result(`Ontbind ${n}. Geef de waarden van ${powers.map(k=>plaatsen[k]).join(', ')} in die volgorde, gescheiden door puntkomma's.`,{kind:'sequence',values},{n,powers},structure,[n],{presentation:'text',hint:'Geef per plaats de waarde van het cijfer. Een lege plaats krijgt 0.'});
 }
 let parts=Array.from({length},(_,i)=>({place:length-1-i,count:cijfer(n,length-1-i)}));
 if(structure==='regroup'){
  // Constructie vóór de getallen: ook op tier 3 voldoende hergroeperingsgevallen.
  const k=t===3?1:r(1,Math.min(t-1,4)),base=r(1,8),lower=r(10,19);
  parts=[{place:k,count:base},{place:k-1,count:lower}];
  if(t===5)parts.push({place:Math.max(0,k-2),count:r(10,19)});
 }
 const shown=t>=4?shuffle(r,parts):parts,goal=parts.reduce((s,p)=>s+p.count*unit(p.place),0);
 const text=shown.map(p=>`${p.count} ${plaatsWoord(p.place,p.count)}`).join(' en ');
 return result(`Welk getal is ${text}? Typ zonder punt of spatie.`,number(goal),{parts:shown},structure,[goal],{hint:structure==='regroup'?'Wissel 10 van één plaats voor 1 op de plaats links ervan.':'Zet elk aantal op zijn plaats. Een ontbrekende plaats krijgt 0.',patterns:[{value:String(Number(shown.map(p=>p.count).join(''))),code:'no-regrouping'}]});
}
function comparisonValues(t,count,max,r){
 if(t>=2){
  // Hergebruik PR65, met begrensd toevalsbudget voor de oorspronkelijke maker.
  const exhausted=Symbol('budget');let calls=0;
  try{return verzameling(t-1,count,(lo,hi)=>{if(++calls>300)throw exhausted;return r(lo,hi);}).xs;}
  catch(error){if(error!==exhausted)throw error;}
 }
 const start=r(0,max-(count-1)*3);
 return Array.from({length:count},(_,i)=>start+i*(t>=3?1:3));
}
function compare(t,v,r){
 const max=[20,100,1000,10000,1000000][t-1];
 if(v==='compare'){
  const relation=pick(r,['less','greater','equal']);let a=r(0,max),b;
  if(relation==='equal')b=a;
  else{let [lo,hi]=comparisonValues(t,2,max,r).sort((x,y)=>x-y);[a,b]=relation==='less'?[lo,hi]:[hi,lo];}
  const value=relation==='less'?'<':relation==='greater'?'>':'=';
  return result(`Vergelijk ${a} en ${b}. Typ <, > of =: ${a} … ${b}`,{kind:'choice',value},{a,b},relation,[Math.min(a,b),Math.max(a,b)],{hint:'Vergelijk eerst de plaats met de grootste waarde. Zijn alle cijfers gelijk?',patterns:[...['<','>','='].filter(x=>x!==value).map(x=>({value:x,code:'symbol-direction'}))]});
 }
 const ascending=!!r(0,1),count=t<=2?3:t===3?r(3,4):t===4?r(4,5):r(4,6);
 const values=comparisonValues(t,count,max,r).sort((a,b)=>a-b),shown=shuffle(r,values),expected=ascending?values:[...values].reverse();
 return result(`Zet ${shown.join(', ')} van ${ascending?'klein naar groot':'groot naar klein'}. Scheid de getallen met puntkomma's.`,{kind:'sequence',values:expected.map(String)},{shown,ascending},ascending?'ascending':'descending',values,{presentation:'text',hint:'Zoek eerst het kleinste of grootste getal. Vergelijk steeds de eerste plaats waar de cijfers verschillen.'});
}
function round(t,v,r){
 const coverage=pick(r,['lower','upper','tie']),max=[100,1000,10000,100000,1000000][t-1],k=r(1,Math.min(t,5)),P=unit(k);
 const base=r(0,Math.floor(max/P)-1)*P;
 let rem=coverage==='tie'?P/2:coverage==='lower'?r(0,P/2-1):r(P/2+1,P-1);
 // Expliciete veelvouden, ook nul, blijven een lower-geval.
 if(coverage==='lower'&&r(0,3)===0)rem=0;
 const n=base+rem,goal=rondAf(n,P),data={n,unit:P};
 const prompt=`${t>=4?'Een teller geeft '+n+' aan. ':''}Rond ${n} af op ${plaatsen[k]}.`;
 const wrong=[Math.floor(n/P)*P,Math.ceil(n/P)*P,goal+P,goal>=P?goal-P:goal+2*P];
 // Vier opties beginnen altijd met goal vóór het schudden; geen correct antwoord wegsnijden.
 const choices=shuffle(r,[...new Set([goal,...wrong])].slice(0,4)).map(String);
 return result(v==='choose-rounded'?prompt+' Typ één van de getoonde waarden.':prompt+' Typ zonder punt of spatie.',v==='choose-rounded'?{kind:'choice',value:String(goal)}:number(goal),v==='choose-rounded'?{...data,options:choices.map(x=>({value:x,label:x}))}:data,coverage,[n,P],{hint:'Kijk naar het cijfer direct rechts van de gevraagde plaats: bij 5 of meer naar boven.',patterns:[{value:String(base),code:'truncate'},{value:String(base+P),code:'always-up'},{value:String(rondAf(rondAf(n,P/10),P)),code:'chain-rounding'}],features:{coverageKey:coverage,contentKey:key([n,P]),remainder:rem,operations:['round'],strategy:'look-right-digit',steps:1,conceptualComplexity:coverage,contextComplexity:t>=4?1:0}});
}
function arithmeticCase(t,structure,r,subtract=false){
 const max=numberLimit[t-1],unitMax=Math.min(t,4);
 if(structure==='zero-chain-borrow'){
  const p=unit(r(2,unitMax)),a=r(1,Math.min(9,Math.floor(max/p)))*p,b=10*r(0,Math.floor((p-10)/10))+r(1,9);return [a,b];
 }
 if(structure==='chain-carry'){
  const p=unit(r(2,unitMax)),sum=r(1,Math.min(9,Math.floor(max/p)))*p,a=sum-r(1,8),b=r(sum-a,Math.min(9,sum-a+max-sum));return [a,b];
 }
 if(structure==='one-carry'||structure==='one-borrow'){
  const tens=r(2,8),low=r(1,8),b=r(low+1,9),high=t>=3?r(0,Math.floor((max-100)/100))*100:0;
  return subtract?[high+10*tens+low,b]:[high+10*tens+low,10-low+r(0,Math.min(low-1,9))];
 }
 // Geen overdracht/lenen: per kolom construeren, zonder rejectionloop.
 if(subtract){
  const a=r(21,max),b=Array.from(String(a),(d,i)=>r(0,Number(d))*unit(String(a).length-1-i)).reduce((x,y)=>x+y,0);return [a,b];
 }
 const sum=r(21,max),a=Array.from(String(sum),(d,i)=>r(0,Number(d))*unit(String(sum).length-1-i)).reduce((x,y)=>x+y,0);return [a,sum-a];
}
function arithmetic(id,t,v,r){
 const small=id==='rk.g.007',sub=id==='rk.g.009',missing=v==='missing-number'||v==='missing-addend';let a,b,operation,coverage,role;
 if(small){
  const max=[5,10,20,20,20][t-1];
  if(t===4){a=r(2,9);b=r(11-a,Math.min(9,20-a));}
  else if(t===3){const tens=r(0,1)*10;a=tens+r(0,9);b=r(0,Math.min(9-a%10,20-a));}
  else{a=r(0,max);b=r(0,max-a);}
  role=missing?pick(r,['missing-addend','missing-minuend','missing-subtrahend']):pick(r,['sum','difference']);coverage=role;
  operation=role==='sum'||role==='missing-addend'?'add':'subtract';
 }else{
  const structures=sub?(t>=3?['no-borrow','one-borrow','zero-chain-borrow']:t===2?['no-borrow','one-borrow']:['no-borrow']):(t>=3?['no-carry','one-carry','chain-carry']:t===2?['no-carry','one-carry']:['no-carry']);
  const structure=pick(r,structures);[a,b]=arithmeticCase(t,structure,r,sub);
  role=missing?sub?pick(r,['missing-minuend','missing-subtrahend']):'missing-addend':sub?'difference':'sum';
  coverage=missing?role:structure;operation=sub?'subtract':'add';
 }
 // a,b are parts of one canonical family; for subtraction the visible minuend
 // is a+b for small facts, while the larger-case constructor returns minuend,aftrekker.
 const minuend=small?a+b:a;
 const total=operation==='add'?a+b:minuend,difference=total-b;
 let prompt,goal,data;
 if(operation==='add'){
  if(role==='missing-addend'){
   const left=!!r(0,1);prompt=left?`? + ${b} = ${total}`:`${b} + ? = ${total}`;goal=a;data={operation:'add',left:left?null:b,right:left?b:null,total};
  }else{const flip=!!r(0,1);prompt=`${flip?b:a} + ${flip?a:b} = ?`;goal=total;data={operation:'add',left:flip?b:a,right:flip?a:b,total:null};}
 }else{
  if(role==='missing-minuend'){prompt=`? − ${b} = ${difference}`;goal=total;data={operation:'subtract',left:null,right:b,total:difference};}
  else if(role==='missing-subtrahend'){prompt=`${total} − ? = ${difference}`;goal=b;data={operation:'subtract',left:total,right:null,total:difference};}
  else{prompt=`${total} − ${b} = ?`;goal=difference;data={operation:'subtract',left:total,right:b,total:null};}
 }
 const fam=operation==='add'?family(a,b):family(total-b,b),carry=operation==='add'?overschrijdingen([a,b]):leningen(total,b);
 const patterns=[{value:String(goal+1),code:'counting-off-by-one'}];
 if(!missing&&operation==='add')patterns.push({value:String(zonderOnthouden([a,b])),code:'carry-forgotten'});
 if(!missing&&operation==='subtract')patterns.push({value:String(kleinsteVanGrootste(total,b)),code:'smaller-from-larger'},{value:String(lenenNietVerlaagd(total,b)),code:'borrow-not-reduced'},{value:String(nulOvergeslagen(total,b)),code:'zero-skipped'});
 if(missing)patterns.push({value:String(operation==='add'?total+b:total+b),code:'wrong-inverse'});
 const context=t===5&&!small&&r(0,1)===1;
 if(context){
  if(operation==='add')prompt=missing?`Er waren ${b} kaarten. Na een levering zijn er ${total}. Hoeveel kaarten kwamen erbij?`:`Een drukkerij heeft ${a} kaarten klaar. Er komen ${b} bij. Hoeveel zijn het samen?`;
  else prompt=role==='missing-minuend'?`Na het versturen van ${b} kaarten blijven er ${difference} over. Hoeveel waren er eerst?`:role==='missing-subtrahend'?`Van ${total} kaarten blijven er ${difference} over. Hoeveel kaarten zijn verstuurd?`:`Van ${total} kaarten worden er ${b} verstuurd. Hoeveel blijven er over?`;
 }
 const q=result(prompt+' Typ zonder punt of spatie.',number(goal),data,coverage,fam,{hint:missing?missingHint:operation==='add'?'Splits het getal dat erbij komt. Je mag via een rond tiental rekenen.':'Vul aan of trek in stappen af. Controleer met optellen.',patterns});
 q.features={...q.features,contextComplexity:context?1:0,operations:[operation,...(missing?['inverse']:[])],strategy:missing?'inverse':'vrij',steps:carry.length>1?2:1,regrouping:carry,zerosInNumbers:zeroDigits(operation==='add'?a:total),missingPosition:role,automatization:'not-measured'};
 return q;
}
export function makeIntegerQuestion(id,tier,variant,r){
 const q=id==='rk.g.003'?place(tier,variant,r):id==='rk.g.004'?compare(tier,variant,r):id==='rk.g.006'?round(tier,variant,r):arithmetic(id,tier,variant,r);
 if(q.features.coverageKey==='regroup')q.features.steps=tier===5?3:2;
 const f=q.features,numbers=[];function collect(x){if(typeof x==='number')numbers.push(x);else if(Array.isArray(x))x.forEach(collect);else if(x&&typeof x==='object')Object.values(x).forEach(collect);}collect(q.data);if(q.data.parts)numbers.push(...q.data.parts.map(p=>p.count*10**p.place));
 // Rekenkundige hints/representatie zijn beschrijvend, geen tweede tiersysteem.
 q.features={...f,numberRange:numbers.length?[Math.min(...numbers),Math.max(...numbers)]:[0,0],operations:f.operations.length?f.operations:id==='rk.g.003'?['place-value']:['compare'],strategy:f.strategy||'vrij',steps:f.steps||1,conceptualComplexity:f.conceptualComplexity||f.coverageKey,contextComplexity:f.contextComplexity||0};
 return q;
}
