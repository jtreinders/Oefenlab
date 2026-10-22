// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// rk.g.003 Plaatswaarde van gehele getallen: waarde van een cijfer, plaatsnaam, samenstellen en ontbinden.
import {pick,shuffle,fmt,meerkeuze,plaatsen,plaatsWoord,cijfer,aantalCijfers,zonderScheiding} from './gemeenschappelijk.js';

export const meta={
 id:'rk.g.003',label:'Plaatswaarde van gehele getallen',prerequisites:['rk.g.002'],
 variants:['cijferwaarde','plaatsnaam','samenstellen','ontbinden'],
 tiers:{
  1:'Twee cijfers: tientallen en eenheden.',
  2:'Drie cijfers; bij samenstellen ontbreekt soms een plaats (4 honderdtallen en 6 eenheden = 406).',
  3:'Vier cijfers met een nul binnen het getal; ontbinden met een ontbrekende term (4072 = 4000 + … + 2).',
  4:'Vijf of zes cijfers; delen in een andere volgorde; "hoeveel tientallen in totaal" (34 500 heeft 3450 tientallen).',
  5:'Zeven cijfers (miljoenen); hergroeperen (3 duizendtallen en 14 honderdtallen = 4400) en totalen in grotere eenheden.'
 }
};
const lengte={1:[2,2],2:[3,3],3:[4,4],4:[5,6],5:[7,7]};

// Getal met de gevraagde lengte; vanaf tier 3 minstens één nul binnen het getal.
function getal(tier,r){
 const [lo,hi]=lengte[tier],len=r(lo,hi);
 for(;;){
  const d=[r(1,9),...Array.from({length:len-1},()=>r(0,9))];
  if(tier>=3&&!d.slice(1,-1).includes(0))d[r(1,len-2)]=0;
  if(tier===1&&d[1]===0)d[1]=r(1,9);
  return Number(d.join(''));
 }
}
// Kies een plaats met een cijfer dat maar één keer voorkomt en niet 0 is.
function uniekePlaats(n,r,minK){
 const s=String(n),len=s.length,ks=[];
 for(let k=minK;k<len;k++){const c=cijfer(n,k);if(c&&s.split('').filter(x=>x===String(c)).length===1)ks.push(k);}
 return ks.length?pick(r,ks):null;
}

export function make(tier,variant,r){
 const pk=['rk.g.002'];
 if(variant==='cijferwaarde'||variant==='plaatsnaam'){
  let n,k,tries=0;const minK=variant==='plaatsnaam'&&tier<=2?0:1;
  do{n=getal(tier,r);k=uniekePlaats(n,r,tier>=4?2:minK);}while(k==null&&++tries<100);
  if(k==null)throw Error('Geen unieke plaats gevonden');
  const c=cijfer(n,k),len=aantalCijfers(n),left=len-1-k;
  const hints=['Tel de plaatsen vanaf rechts: eenheden, tientallen, honderdtallen, duizendtallen, …','Het laatste cijfer staat op de plaats van de eenheden. Ga steeds één plaats naar links.',variant==='cijferwaarde'?'De waarde is het cijfer met nullen erachter: één nul per plaats rechts ervan.':'Zeg bij elke plaats vanaf rechts de naam, tot je bij het cijfer bent.'];
  if(variant==='cijferwaarde'){
   return {prompt:`Welke waarde heeft het cijfer ${c} in ${fmt(n)}?${c*10**k>=1000?' '+zonderScheiding:''}`,presentation:'number',data:{n,digit:c,place:k},answer:{kind:'number',value:String(c*10**k)},
    patterns:[{value:String(c),code:'digit-not-value'},{value:String(c*10**(k+1)),code:'place-off-by-one'},...(k>0?[{value:String(c*10**(k-1)),code:'place-off-by-one'}]:[]),{value:String(c*10**left),code:'counted-from-left'}],
    hints,structure:'digit-value',content:[n,k],operations:['place-value'],strategy:'count-places-from-right',numbers:[n,c*10**k],priorKnowledge:pk};
  }
  const extra=Math.min(plaatsen.length-1,Math.max(len,3)-1);
  const mc=meerkeuze(r,plaatsen[k],[
   ...(k+1<=extra?[{label:plaatsen[k+1],code:'place-off-by-one'}]:[]),
   ...(k>0?[{label:plaatsen[k-1],code:'place-off-by-one'}]:[]),
   {label:plaatsen[left],code:'counted-from-left'},
   ...plaatsen.slice(0,extra+1).map(label=>({label,code:null}))
  ]);
  return {prompt:`Op welke plaats staat het cijfer ${c} in ${fmt(n)}?`,presentation:'choice',data:{n,digit:c,place:k,options:mc.options},answer:mc.answer,patterns:mc.patterns,
   hints,structure:'place-name',content:[n,k,'naam'],operations:['place-value'],strategy:'count-places-from-right',numbers:[n],priorKnowledge:pk};
 }
 if(variant==='samenstellen'){
  const n=getal(tier,r),len=aantalCijfers(n);
  let parts=[];for(let k=len-1;k>=0;k--){const c=cijfer(n,k);if(c)parts.push({place:k,count:c});}
  let structure=tier<=1?'canonical':parts.length<len?'missing-place':'canonical',regroupAt=null;
  if(tier===5){
   // Hergroeperen: 1 van een plaats wordt 10 van de plaats rechts ervan.
   const ks=parts.filter(p=>p.place>=1&&p.place<len-1).map(p=>p.place);
   if(ks.length){const from=pick(r,ks);regroupAt=from-1;
    parts=parts.map(p=>p.place===from?{...p,count:p.count-1}:p);
    const at=parts.find(p=>p.place===regroupAt);if(at)at.count+=10;else parts.push({place:regroupAt,count:10});
    parts=parts.filter(p=>p.count>0).sort((a,b)=>b.place-a.place);structure='regroup';}
  }
  const shown=tier===4?shuffle(r,parts):parts;
  if(tier===4&&shown.every((p,i)=>p===parts[i])&&shown.length>1)shown.reverse();
  if(tier===4)structure='shuffled';
  const zin=shown.map(p=>`${p.count} ${plaatsWoord(p.place,p.count)}`);
  const lijst=zin.length>1?zin.slice(0,-1).join(', ')+' en '+zin.at(-1):zin[0];
  const concat=xs=>Number(xs.map(p=>p.count).join(''));
  const patterns=[];
  if(structure==='regroup'){patterns.push({value:String(concat(parts)),code:'no-regrouping'});patterns.push({value:String(n-10**(regroupAt+1)),code:'regroup-ignored'});}
  else{patterns.push({value:String(concat(parts)),code:'zero-omitted'});if(tier===4)patterns.push({value:String(concat(shown)),code:'order-as-given'});}
  return {prompt:`Welk getal is ${lijst}?${n>=1000?' '+zonderScheiding:''}`,presentation:'number',data:{n,parts:shown},answer:{kind:'number',value:String(n)},patterns,
   hints:['Maak een plaatswaardeschema: eenheden rechts, daarnaast tientallen, honderdtallen, …','Zet elk aantal op zijn eigen plaats. Een plaats zonder aantal krijgt een 0.',structure==='regroup'?'Heb je 10 of meer op één plaats? Wissel 10 om voor 1 op de plaats links ervan.':'Controleer of elke plaats precies één cijfer heeft.'],
   structure,content:[n,structure],operations:['compose'],strategy:structure==='regroup'?'regroup-then-compose':'place-value-chart',steps:structure==='regroup'?2:1,numbers:[n],priorKnowledge:pk};
 }
 // ontbinden
 let n=getal(tier,r);const len=aantalCijfers(n);
 if(tier<=3){
  let terms;
  for(let i=0;;i++){terms=[];for(let k=len-1;k>=0;k--){const c=cijfer(n,k);if(c)terms.push({k,v:c*10**k});}if(terms.length>=2||i>50)break;n=getal(tier,r);}
  const kandidaten=terms.filter(t=>t.k>=1);const miss=pick(r,kandidaten);const c=miss.v/10**miss.k;
  const expr=terms.map(t=>t===miss?'…':fmt(t.v)).join(' + ');
  return {prompt:`Vul in: ${fmt(n)} = ${expr}`,presentation:'number',data:{n,missingPlace:miss.k,terms:terms.map(t=>t.v)},answer:{kind:'number',value:String(miss.v)},
   patterns:[{value:String(c),code:'digit-not-value'},{value:String(c*10**(miss.k+1)),code:'place-off-by-one'},{value:String(c*10**(miss.k-1)),code:'place-off-by-one'}],
   hints:['Splits het getal in de waarde van elk cijfer.','Welk cijfer van het getal staat nog niet in de som?','Geef dat cijfer zoveel nullen als er plaatsen rechts van staan.'],
   structure:'missing-term',content:[n,miss.k],operations:['decompose'],strategy:'expanded-notation',numbers:[n,miss.v],priorKnowledge:pk};
 }
 const k=tier===4?r(1,3):r(2,4),total=Math.floor(n/10**k),c=cijfer(n,k);
 return {prompt:`Hoeveel ${plaatsen[k]} zitten er in totaal in ${fmt(n)}?${total>=1000?' '+zonderScheiding:''}`,presentation:'number',data:{n,place:k},answer:{kind:'number',value:String(total)},
  patterns:[{value:String(c),code:'digit-not-total'},{value:String(c*10**k),code:'value-not-count'},{value:String(Math.floor(n/10**(k+1))),code:'place-off-by-one'}],
  hints:[`Bedenk hoeveel één ${plaatsWoord(k,1)} is.`,`Kijk naar alle cijfers vanaf de ${plaatsen[k]} naar links, niet alleen naar het cijfer op die plaats.`,`Streep de cijfers rechts van de ${plaatsen[k]} weg. Wat overblijft, is het aantal.`],
  structure:'total-units',content:[n,k,'totaal'],operations:['decompose','divide'],strategy:'regroup-count',steps:2,numbers:[n,total],priorKnowledge:pk};
}

export function explain(q){
 const {n}=q.data,v=q.answer.value;
 if(q.variant==='cijferwaarde')return `In ${fmt(n)} staat ${q.data.digit} op de plaats van de ${plaatsen[q.data.place]}. De waarde is dus ${fmt(Number(v))}.`;
 if(q.variant==='plaatsnaam'){const label=q.data.options.find(o=>o.value===v).label;return `Tel vanaf rechts: ${plaatsen.slice(0,q.data.place+1).join(', ')}. Het cijfer ${q.data.digit} staat op de plaats van de ${label}.`;}
 if(q.variant==='samenstellen')return `Zet elk aantal op zijn plaats en tel op: ${q.data.parts.map(p=>`${p.count} × ${fmt(10**p.place)}`).join(' + ')} = ${fmt(n)}.`;
 if(q.features.coverageKey==='missing-term')return `${fmt(n)} = ${q.data.terms.map(t=>fmt(t)).join(' + ')}. Het ontbrekende deel is ${fmt(Number(v))}.`;
 return `Eén ${plaatsWoord(q.data.place,1)} is ${fmt(10**q.data.place)}. In ${fmt(n)} past dat ${fmt(Number(v))} keer: streep ${q.data.place===1?'het laatste cijfer':`de laatste ${q.data.place} cijfers`} weg.`;
}

export const foutpatronen={
 'digit-not-value':'Je noemt het cijfer. De vraag is welke waarde het cijfer heeft op zijn plaats.',
 'place-off-by-one':'Tel de plaatsen opnieuw vanaf rechts: eenheden, tientallen, honderdtallen, …',
 'counted-from-left':'Tel plaatsen altijd vanaf rechts, bij de eenheden.',
 'zero-omitted':'Een plaats zonder aantal krijgt een 0. Controleer of het getal genoeg cijfers heeft.',
 'order-as-given':'Zet elk deel op zijn eigen plaats, niet in de volgorde van de zin.',
 'no-regrouping':'Op één plaats past maar één cijfer. Wissel 10 om voor 1 op de plaats links ervan.',
 'regroup-ignored':'Bij 10 of meer op één plaats gaat er 1 naar de plaats links ervan. Tel die mee.',
 'digit-not-total':'Je noemt alleen het cijfer op die plaats. Tel ook de plaatsen links ervan mee.',
 'value-not-count':'De vraag is hoe vaak die eenheid in het getal past, niet de waarde van het cijfer.',
 'notation-thousands-point':'Typ het getal zonder punt of spatie. Een punt leest de app als komma.'
};
