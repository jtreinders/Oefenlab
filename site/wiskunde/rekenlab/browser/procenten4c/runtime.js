// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// Adapter naar de bestaande corrector, planner en presentatie; geen eigen engine.
import * as m9 from './rk-v-009.js';
import * as m10 from './rk-v-010.js';
import * as m11 from './rk-v-011.js';
import * as m12 from './rk-v-012.js';
import * as m13 from './rk-v-013.js';
const makers=[m9,m10,m11,m12,m13];
export const percentRows=makers.map(m=>({...m.meta,module:'V',prerequisites:[]}));
// Verzameling/inhoud en deel-geheel/deel-overig vragen verschillende duiding.
// Aantal/geld/maat zijn contexten: alleen rekenen/beoordelen geven structuurcredit.
export const percentPolicies=Object.fromEntries(makers.map((m,i)=>{const keys=i<2?m.meta.variants.flatMap(v=>m.structures.map(s=>`${v}:${s}`)):[...m.meta.variants];return [m.meta.id,{minContents:6,minStructures:keys.length,allowedStructures:keys}];}));
export function makePercentQuestion(id,tier,variant,random){
 const m=makers.find(m=>m.meta.id===id),q=m.make(tier,variant,random,random(0,1),m.structures[random(0,m.structures.length-1)]);
 q.answer.hints=q.hints;delete q.hints;
 if(q.answer.kind==='sequence'){
  q.presentation='unit-values';
  const labels=id==='rk.v.010'?['Breukwaarde','Kommagetal','Deel: eerste verhoudingsterm','Geheel: tweede verhoudingsterm','Procentgetal (zonder %)']:id==='rk.v.011'?['100%-basis','Gevraagde deel']:id==='rk.v.012'?['100%-basis','Procentgetal (zonder %)']:['Hoeveelheid bij 1%','Oorspronkelijk geheel (100%)'];
  q.data={labels,legend:id==='rk.v.010'?'Vier representaties; twee vakken voor de verhouding':'Bepaal de basis en de rekenrichting'};
 }
 const numbers=[...q.prompt.matchAll(/\d+(?:[.,]\d+)?/g)].map(m=>Number(m[0].replace(',','.')));
 q.features={numberRange:[Math.min(...numbers),Math.max(...numbers)],...q.features,coverageKey:['rk.v.009','rk.v.010'].includes(id)?q.features.coverageKey:variant,evidenceSkills:[id],operations:['divide','multiply','interpret'],steps:id==='rk.v.010'?4:2,strategy:'percent-reference-and-direction',conceptualComplexity:m.meta.tiers[tier-1],contextComplexity:1,prerequisiteSkills:[],priorKnowledge:m.meta.priorKnowledge};
 return q;
}
