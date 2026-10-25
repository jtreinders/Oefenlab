import * as taal from './rk-v-001.mjs';
import * as gelijk from './rk-v-002.mjs';
import * as tabel from './rk-v-003.mjs';
import * as eenheid from './rk-v-004.mjs';
import {random} from '../../../site/wiskunde/rekenlab/random.mjs';
import {check} from '../../../site/wiskunde/rekenlab/check.mjs';
import {publicQuestion as centralPublic} from '../../../site/wiskunde/rekenlab/generators.mjs';
export const generatorVersion='0.1.0', generatorId='ontwerp.bouwronde4a',status='ontwerp-niet-geactiveerd';
const modules=[taal,gelijk,tabel,eenheid];
export const skills=Object.fromEntries(modules.map(m=>[m.meta.id,{...m.meta,prerequisites:[],evidenceSkills:[m.meta.id],runtimeStatus:'not_activated'}]));
export const coverageKeys=Object.fromEntries(modules.map(m=>[m.meta.id,m.meta.tiers.flatMap((s,i)=>m.meta.variants.map(v=>`${v}:${s}`))]));
export function generate({skillId,tier=1,seed=1,variant,context}={}){
 const m=modules.find(m=>m.meta.id===skillId);
 if(!m||!Number.isInteger(tier)||tier<1||tier>5||!Number.isSafeInteger(seed)||seed<0||seed>0xffffffff)throw Error('Ongeldige opgaveparameters');
 variant??=m.meta.variants[seed%m.meta.variants.length];
 if(!m.meta.variants.includes(variant)||(context!==undefined&&![0,1].includes(context)))throw Error('Onbekende variant of context');
 const q=m.make(tier,variant,random(seed),context??seed%2);
 return {...q,skillId,tier,variant,seed,generatorId,generatorVersion,status,questionId:`${skillId}:4a:${generatorVersion}:${tier}:${variant}:${seed}:${context??seed%2}`,
 features:{...q.features,coverageKey:`${variant}:${m.meta.tiers[tier-1]}`,evidenceSkills:[skillId],prerequisiteSkills:[],priorKnowledge:skillId==='rk.v.001'?['groepen tellen en optellen']:['vermenigvuldigen en exact delen'],difficulty:{arithmetic:tier,conceptual:m.meta.tiers[tier-1],contextual:1},exactness:'exact',tierBasis:'voorlopig; geen leerjaar',automatization:'not-measured'},rules:{numeric:'exact-rational',geometricTolerance:0.12}};
}
export function publicQuestion(q){return {...centralPublic(q),answerForm:q.answer.kind,answerInstruction:q.instruction};}
export function explain(q){return q.answer.explanation;}
export function feedback(q,raw){
 const result=check(q,raw);
 if(result.correct)return result;
 // De centrale corrector beoordeelt ook de samengestelde foutvoorbeelden.
 const matches=(q.answer.misconceptions||[]).filter(m=>check({...q,answer:{...q.answer,values:m.values}},raw).correct);
 const candidate=matches.length===1?matches[0].code:result.candidate;
 return {...result,candidate,feedback:q.feedbackPatterns?.[candidate]||q.hints[0]};
}
