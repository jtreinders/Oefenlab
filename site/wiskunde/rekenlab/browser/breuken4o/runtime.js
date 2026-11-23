// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {lineSkill,makeFractionPlacement} from './rk-g-025.js';
import {scaleSkill,makeScaleTask} from '../verhoudingen4b/rk-v-008.js';

export const round4oRows=[lineSkill,scaleSkill];
const makers={[lineSkill.id]:makeFractionPlacement,[scaleSkill.id]:makeScaleTask};
export const round4oIds=Object.keys(makers);
export const round4oPolicies=Object.fromEntries(round4oRows.map(({id,variants})=>{
 const signals=Object.fromEntries(variants.map(variant=>[variant,{minTier:1,tier:1,variant}]));
 if(id===scaleSkill.id)signals.omkeren={minTier:3,tier:3,variant:'bepalen'};
 if(id===lineSkill.id)signals.gelijkwaardig={minTier:3,tier:3,variant:'ijken'};
 return [id,{
  minContents:4,minStructures:2,allowedStructures:variants,
  signalPolicy:{minContents:2,maxAgeDays:7,requireFreshIssue:true,signals}
 }];
}));

export function makeRound4oQuestion(skillId,tier,variant,random){
 const q=makers[skillId](tier,variant,random);
 const fields=q.fields.map(({value,notation,...field})=>field);
 const parts=q.fields.map(({id,value,notation,options})=>({
  id,value,kind:options?'choice':'fraction',...(notation?{notation}:{})
 }));
 return {
  prompt:q.prompt,
  instruction:q.instruction??'Vul de vakken in met een exact getal. Een breuk of kommagetal mag.',
  presentation:'unit-values',
  data:{fields,labels:fields.map(field=>field.label),legend:round4oRows.find(row=>row.id===skillId).label,
   fraction4o:true,...(q.visual?{placementLine:q.visual}:{})},
  features:{
   contentKey:JSON.stringify(q.content),coverageKey:variant,
   coverageSignals:q.signals,primaryEvidenceEligible:true,numberRange:q.numberRange,
   operations:q.operations,steps:q.steps,conceptualComplexity:`t${tier}`,contextComplexity:q.visual?0:1
  },
  answer:{kind:'composite',parts,hints:q.hints,explanation:q.explanation},
  patterns:[]
 };
}
