// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// Gedeelde hulpfuncties voor de ontwerpgeneratoren getalbegrip.
// Hergebruikt de bestaande random() en rationale vergelijking; wijzigt niets in de kern.
import {random} from '../../generators-v1.js';
import {parse,equal} from '../../rational.js';

export const generatorId='ontwerp.getalbegrip';
export const generatorVersion='0.1.0';
export const status='ontwerp-niet-geactiveerd';

// Zelfde seedspreiding als generators.js versie 2, zodat opeenvolgende seeds gespreid zijn.
export function seededRandom(seed){
 let m=seed>>>0;m=Math.imul(m^(m>>>16),0x45d9f3b);m=Math.imul(m^(m>>>16),0x45d9f3b);m^=m>>>16;
 return random(m);
}
export const pick=(r,xs)=>xs[r(0,xs.length-1)];
export function shuffle(r,xs){const a=[...xs];for(let i=a.length-1;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;}

// Weergave: vanaf 10 000 groepjes van drie met een vaste spatie (geen punt: die leest de corrector als komma).
export function fmt(n){const s=String(n);return n<10000?s:s.replace(/\B(?=(\d{3})+(?!\d))/g,' ');}
export const zonderScheiding='Typ het getal zonder punt of spatie.';

export const plaatsen=['eenheden','tientallen','honderdtallen','duizendtallen','tienduizendtallen','honderdduizendtallen','miljoenen'];
export const plaatsEnkel=['eenheid','tiental','honderdtal','duizendtal','tienduizendtal','honderdduizendtal','miljoen'];
export const plaatsWoord=(k,count)=>count===1?plaatsEnkel[k]:plaatsen[k];
export const macht=k=>10**k;
export const cijfer=(n,k)=>Math.floor(n/10**k)%10;
export const aantalCijfers=n=>String(n).length;

// Meerkeuze: afleiders komen uit foutpatronen; de sleutel A–D is het antwoord.
export function meerkeuze(r,correct,afleiders,{min=3,max=4}={}){
 const seen=new Set([correct]),chosen=[];
 for(const d of afleiders){if(chosen.length>=max-1)break;if(d.label==null||seen.has(d.label))continue;seen.add(d.label);chosen.push(d);}
 if(chosen.length<min-1)throw Error('Te weinig afleiders voor meerkeuze');
 const items=shuffle(r,[{label:correct,correct:true},...chosen]),keys='ABCD';
 return {
  options:items.map((it,i)=>({value:keys[i],label:it.label})),
  answer:{kind:'choice',value:keys[items.findIndex(it=>it.correct)]},
  patterns:items.flatMap((it,i)=>it.code?[{value:keys[i],code:it.code}]:[])
 };
}

// Notatiefout die binnen de bestaande corrector herkenbaar is: '12.006' wordt als 12,006 gelezen.
const metPunt=v=>{const s=String(v);return s.slice(0,-3)+'.'+s.slice(-3);};

const tierBasis='vaardigheidsspecifieke descriptor; geen leerjaar of referentieniveau';

export function maakOpgave(meta,{tier,variant,seed},q){
 const a=q.answer;let patterns=[...(q.patterns||[])];
 if(a.kind==='number'){const v=Number(a.value);if(v>=1000&&v<1e6)patterns.push({value:metPunt(v),code:'notation-thousands-point'});}
 // Dubbele waarden en toevallig juiste waarden zijn geen foutpatroon.
 const kept=[],seen=[];
 for(const p of patterns){
  if(a.kind==='number'){const pv=parse(p.value);if(!pv||equal(pv,parse(a.value))||seen.some(s=>equal(s,pv)))continue;seen.push(pv);}
  else if(a.kind==='sequence'){if(p.value===a.values.join(';')||seen.includes(p.value))continue;seen.push(p.value);}
  else{if(p.value===a.value||seen.includes(p.value))continue;seen.push(p.value);}
  kept.push(p);
 }
 const numbers=q.numbers.filter(Number.isFinite);
 const hints=q.hints;
 return {
  questionId:`${meta.id}:${generatorVersion}:${tier}:${variant}:${seed>>>0}`,
  generatorId,generatorVersion,status,skillId:meta.id,variant,tier,seed:seed>>>0,
  prerequisites:meta.prerequisites,
  prompt:q.prompt,presentation:q.presentation,data:q.data,
  answer:a,hint:hints[0],hints,patterns:kept,
  features:{
   coverageKey:q.structure,contentKey:meta.id+':'+JSON.stringify(q.content),
   operations:q.operations,strategy:q.strategy,steps:q.steps||1,
   conceptualComplexity:q.structure,contextComplexity:q.context||0,
   representation:q.presentation,variant,
   prerequisiteSkills:meta.prerequisites,priorKnowledge:q.priorKnowledge||meta.prerequisites,
   numberRange:numbers.length?[Math.min(...numbers),Math.max(...numbers)]:[0,0],tierBasis
  },
  rules:{numeric:'exact-rational',geometricTolerance:0.12}
 };
}
