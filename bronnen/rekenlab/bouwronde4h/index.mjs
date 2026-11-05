// Zelfstandige bronkandidaat. Geen registratie, sessies of resultaat-1.0-export.
import {random} from '../../../site/wiskunde/rekenlab/random.mjs';
import {check} from '../../../site/wiskunde/rekenlab/check.mjs';
import {make,variantsByTier} from './meetprecisie.mjs';
export {variantsByTier};
export const generatorVersion='ontwerp-4h-1';
export function generate({tier=1,variant,structure='lengte',seed=1}={}) {
 if(!Number.isInteger(tier)||tier<1||tier>5||!Number.isInteger(seed)||seed<0||seed>0xffffffff||!['lengte','massa','inhoud'].includes(structure))throw Error('Ongeldige parameters');
 variant??=variantsByTier[tier-1][seed%2];
 if(!variantsByTier[tier-1].includes(variant))throw Error('Variant hoort niet bij tier');
 let mixed=seed>>>0;mixed=Math.imul(mixed^(mixed>>>16),0x45d9f3b);mixed=Math.imul(mixed^(mixed>>>16),0x45d9f3b);mixed^=mixed>>>16;
 const q=make(tier,variant,random(mixed),structure);
 return {...q,skillId:'rk.m.010',tier,variant,structure,seed,generatorVersion,questionId:`4h-${tier}-${variant}-${structure}-${seed}`,features:{contentKey:JSON.stringify([variant,q.data]),coverageKey:variant,coverageSignals:[`t${tier}:${variant}`],primaryEvidenceEligible:false},evidencePolicy:{automaticMasteryAllowed:false,reason:'Inactieve bronkandidaat; afzonderlijke didactische vrijgave vereist'}};
}
export function publicQuestion(q){return structuredClone({prompt:q.prompt,data:q.data,fields:q.fields,instruction:q.instruction});}
export function feedback(q,response={}) {
 const parts=q.fields.map(f=>{
  const raw=response?.[f.id],expected=q.expected[f.id];
  const correct=f.kind==='number'?check({answer:{kind:'number',value:expected},patterns:[],rules:{geometricTolerance:0.12}},raw).correct:typeof raw==='string'&&raw===expected;
  return {id:f.id,correct,feedback:correct?'✓ Goed.':`! Controleer ${f.label.toLowerCase()}. ${f.help}`};
 });
 return {correct:parts.every(x=>x.correct),parts,primaryEvidenceEligible:false,explanation:q.solution.join(' ')};
}
