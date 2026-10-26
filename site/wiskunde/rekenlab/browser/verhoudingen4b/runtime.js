// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// Alleen de twee goedgekeurde vaardigheden; .008 blijft een ontwerpmaker.
import * as evenredig from './rk-v-005.js';
import * as geheel from './rk-v-007.js';
const makers=[evenredig,geheel];
export const ratio4bRows=makers.map(m=>({...m.meta,module:'V',prerequisites:[]}));
export const ratio4bPolicies=Object.fromEntries(makers.map(m=>[m.meta.id,{minContents:6,minStructures:m.meta.id==='rk.v.007'?2:6,allowedStructures:m.meta.id==='rk.v.007'?[...m.meta.variants]:m.meta.variants.flatMap(v=>m.structures.map(s=>`${v}:${s}`))}]));
export function makeRatio4bQuestion(id,tier,variant,random){
 const maker=makers.find(m=>m.meta.id===id),q=maker.make(tier,variant,random,random(0,1),maker.structures[random(0,2)]);
 q.answer.hints=q.hints;delete q.hints;
 if(id==='rk.v.007'){
  q.presentation='unit-values';
  q.data={labels:variant==='aanvullen'?['Oorspronkelijk geheel','Nog toe te voegen']:['Oorspronkelijk geheel'],legend:'Van het bekende deel naar het geheel'};
 }
 const numbers=[...q.prompt.matchAll(/\d+(?:[.,]\d+)?/g)].map(m=>Number(m[0].replace(',','.')));
 q.features={numberRange:[Math.min(...numbers),Math.max(...numbers)],...q.features,coverageKey:id==='rk.v.007'?variant:q.features.coverageKey,evidenceSkills:[id],operations:id==='rk.v.005'?['compare','divide']:['divide','multiply',...(variant==='aanvullen'?['subtract']:[])],steps:id==='rk.v.007'?variant==='aanvullen'?3:2:1,strategy:id==='rk.v.005'?'compare-unit-ratios':'recover-whole',conceptualComplexity:maker.meta.tiers[tier-1],contextComplexity:1,prerequisiteSkills:[],priorKnowledge:maker.meta.priorKnowledge};
 return q;
}
