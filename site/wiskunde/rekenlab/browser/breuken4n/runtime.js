// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import * as reference from './rk-g-024.js';
import * as division from './rk-g-054.js';

const makers=new Map([reference,division].map(m=>[m.meta.id,m]));
export const fractionRows=Array.from(makers.values(),({meta})=>({...meta,module:'G',prerequisites:[]}));
export const fractionIds=fractionRows.map(row=>row.id);
export const fractionPolicies=Object.fromEntries(fractionRows.map(({id,variants})=>{
 const signals=Object.fromEntries(variants.map(variant=>[variant,{minTier:1,tier:1,variant}]));
 if(id===reference.meta.id)signals['ongelijke-stukken']={minTier:3,tier:3,variant:'redeneren'};
 return [id,{minContents:4,minStructures:2,allowedStructures:variants,
  signalPolicy:{minContents:2,maxAgeDays:7,requireFreshIssue:true,signals}}];
}));

export function makeFractionQuestion(skillId,tier,variant,random){
 const q=makers.get(skillId).make(tier,variant,random);
 const fields=q.fields.map(({label,feedback,showWhen},i)=>({id:'v'+i,label,feedback,...(showWhen?{showWhen}:{})}));
 const parts=q.fields.map(({value,kind},i)=>({
  id:fields[i].id,kind:value===null?'blank':'number',
  ...(value===null?{}:{value:String(value),notation:kind==='fraction'?'fraction':'integer'})
 }));
 return {
  prompt:q.prompt,instruction:q.instruction,presentation:'unit-values',
  data:{fields,labels:fields.map(f=>f.label),legend:makers.get(skillId).meta.label,fraction4n:true,...(q.visual?{visual:q.visual}:{})},
  features:{
   contentKey:JSON.stringify([variant,q.content]),coverageKey:variant,
   coverageSignals:[variant,...(q.unequal?['ongelijke-stukken']:[])],primaryEvidenceEligible:true,
   operations:[variant],steps:fields.length,conceptualComplexity:`t${tier}`,contextComplexity:1
  },
  answer:{kind:'composite',parts,hints:q.hints,explanation:q.explanation},patterns:[]
 };
}
