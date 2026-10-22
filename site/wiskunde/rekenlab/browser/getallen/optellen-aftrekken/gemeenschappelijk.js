// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// Gedeelde hulpfuncties voor de ontwerpgeneratoren optellen en aftrekken (rk.g.007–rk.g.009).
// Zelfstandig: hergebruikt alleen random() en de rationale vergelijking uit de bestaande kern
// (niets uit bronnen/rekenlab/getalbegrip/, zodat de integratie daarvan hier niets kan breken).
import {random} from '../../generators-v1.js';
import {parse,equal} from '../../rational.js';

export const generatorId='ontwerp.optellen-aftrekken';
export const generatorVersion='0.1.0';
export const status='ontwerp-niet-geactiveerd';

export function seededRandom(seed){
 let m=seed>>>0;m=Math.imul(m^(m>>>16),0x45d9f3b);m=Math.imul(m^(m>>>16),0x45d9f3b);m^=m>>>16;
 return random(m);
}
export const pick=(r,xs)=>xs[r(0,xs.length-1)];
export function shuffle(r,xs){const a=[...xs];for(let i=a.length-1;i>0;i--){const j=r(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;}
export function fmt(n){const s=String(n);return n<10000?s:s.replace(/\B(?=(\d{3})+(?!\d))/g,' ');}
export const zonderScheiding='Typ het getal zonder punt of spatie.';
export const cijfer=(n,k)=>Math.floor(n/10**k)%10;
export const lengte=n=>String(n).length;
export const namen=['Sem','Noa','Ayla','Daan','Fatima','Milan','Lotte','Yusuf'];

// ---------- kolomrekenen: correct en bekende foutprocedures ----------
// Plaatsen (k = 0 eenheden) waar bij optellen een tiental, honderdtal … wordt doorgegeven.
export function overschrijdingen(terms){
 const L=Math.max(...terms.map(lengte))+1,out=[];let carry=0;
 for(let k=0;k<L;k++){const s=terms.reduce((a,t)=>a+cijfer(t,k),0)+carry;carry=Math.floor(s/10);if(carry)out.push(k);}
 return out;
}
// Onthouden vergeten: elke kolom los, alleen het laatste cijfer van de kolomsom.
export function zonderOnthouden(terms){const L=Math.max(...terms.map(lengte));let out=0;for(let k=0;k<L;k++)out+=(terms.reduce((a,t)=>a+cijfer(t,k),0)%10)*10**k;return out;}
// Kolomsommen achter elkaar schrijven: 47 + 28 -> 6|15 -> 615.
export function kolomsommenAchterElkaar(terms){const L=Math.max(...terms.map(lengte)),parts=[];for(let k=L-1;k>=0;k--)parts.push(String(terms.reduce((a,t)=>a+cijfer(t,k),0)));return Number(parts.join(''));}
// Plaatsen waar bij aftrekken (a − b, a ≥ b) geleend moet worden.
export function leningen(a,b){const out=[];let borrow=0;for(let k=0;k<lengte(a);k++){const d=cijfer(a,k)-borrow-cijfer(b,k);borrow=d<0?1:0;if(borrow)out.push(k);}return out;}
// Kleinste cijfer steeds van het grootste aftrekken.
export function kleinsteVanGrootste(a,b){let out=0;for(let k=0;k<lengte(a);k++)out+=Math.abs(cijfer(a,k)-cijfer(b,k))*10**k;return out;}
// Lenen zonder het buurcijfer te verlagen: elke kolom krijgt zo nodig 10 extra.
export function lenenNietVerlaagd(a,b){let out=0;for(let k=0;k<lengte(a);k++){let d=cijfer(a,k)-cijfer(b,k);if(d<0)d+=10;out+=d*10**k;}return out;}
// Nul overslaan: lenen bij het eerste cijfer links dat geen 0 is, maar de nullen ertussen blijven 0 (horen 9 te worden).
export function nulOvergeslagen(a,b){
 const d=String(a).split('').reverse().map(Number);let out=0;
 for(let k=0;k<d.length;k++){
  if(d[k]<cijfer(b,k)){let j=k+1;while(j<d.length&&d[j]===0)j++;if(j<d.length)d[j]--;d[k]+=10;}
  out+=(d[k]-cijfer(b,k))*10**k;
 }
 return out;
}
export const nullenBinnen=n=>(String(n).slice(1).match(/0/g)||[]).length;

// ---------- opgavevorm, gelijk aan generate() in site/wiskunde/rekenlab/generators.js ----------
// FNV-1a, 32 bit: gelijke families geven gelijke sleutels.
export function hash(t){let h=0x811c9dc5;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0;}return h.toString(16).padStart(8,'0');}
const metPunt=v=>{const s=String(v);return s.slice(0,-3)+'.'+s.slice(-3);};
const tierBasis='vaardigheidsspecifieke descriptor; geen leerjaar of referentieniveau';

export function maakOpgave(meta,{tier,variant,seed},q){
 const a=q.answer;let patterns=[...(q.patterns||[])];
 if(a.kind==='number'){const v=Number(a.value);if(v>=1000&&v<1e6)patterns.push({value:metPunt(v),code:'notation-thousands-point'});}
 const kept=[],seen=[];
 for(const p of patterns){
  if(a.kind==='number'){if(!/^\d+$/.test(p.value)&&p.code!=='notation-thousands-point')continue;const pv=parse(p.value);if(!pv||equal(pv,parse(a.value))||seen.some(s=>equal(s,pv)))continue;seen.push(pv);}
  else{if(p.value===a.value||seen.includes(p.value))continue;seen.push(p.value);}
  kept.push(p);
 }
 const numbers=q.numbers.filter(Number.isFinite);
 return {
  questionId:`${meta.id}:${generatorVersion}:${tier}:${variant}:${seed>>>0}`,
  generatorId,generatorVersion,status,skillId:meta.id,variant,tier,seed:seed>>>0,
  prerequisites:meta.prerequisites,
  prompt:q.prompt,presentation:q.presentation,data:q.data,
  answer:a,hint:q.hints[0],hints:q.hints,patterns:kept,
  features:{
   // Inhoud = getalfamilie (2 + 3, 3 + 2, … + 3 = 5 en 5 − 3 zijn één feit), gehasht zodat het antwoord niet leesbaar is.
   coverageKey:q.structure,contentKey:meta.id+':fam-'+hash(JSON.stringify(q.family)),
   fase38Structure:q.fase38??null,
   operations:q.operations,strategy:q.strategy,steps:q.steps||1,
   conceptualComplexity:q.structure,contextComplexity:q.context||0,
   representation:q.presentation,variant,
   prerequisiteSkills:meta.prerequisites,priorKnowledge:meta.prerequisites,
   numberRange:numbers.length?[Math.min(...numbers),Math.max(...numbers)]:[0,0],tierBasis,
   // Drie soorten moeilijkheid apart, zodat beheersing later niet op één getal leunt.
   difficulty:{arithmetic:q.arithmetic,conceptual:q.structure,contextual:q.context||0},
   regrouping:q.regrouping||[],zerosInNumbers:q.zeros||0,missingPosition:q.missing??null,
   automatization:'not-measured'
  },
  rules:{numeric:'exact-rational',geometricTolerance:0.12}
 };
}
