import * as m14 from './rk-v-014.mjs';
import * as m15 from './rk-v-015.mjs';
import * as m16 from './rk-v-016.mjs';
import * as m17 from './rk-v-017.mjs';
import * as m18 from './rk-v-018.mjs';
import {random} from '../../../site/wiskunde/rekenlab/random.mjs';
import {check} from '../../../site/wiskunde/rekenlab/check.mjs';
import {publicQuestion as centralPublic} from '../../../site/wiskunde/rekenlab/generators.mjs';
export const generatorVersion='0.1.0',generatorId='ontwerp.bouwronde4d',status='ontwerp-niet-geactiveerd';
export const existingMappings={};
const modules=[m14,m15,m16,m17,m18];
export const skills=Object.fromEntries(modules.map(m=>[m.meta.id,{...m.meta,structures:m.structures,prerequisites:[],evidenceSkills:[m.meta.id],runtimeStatus:'not_activated'}]));
export const coverageKeys=Object.fromEntries(modules.map(m=>[m.meta.id,m.meta.variants.flatMap(v=>m.structures.map(s=>`${v}:${s}`))]));
export function generate({skillId,tier=1,seed=1,variant,context,structure}={}){
 const m=modules.find(m=>m.meta.id===skillId);
 if(!m||!Number.isInteger(tier)||tier<1||tier>5||!Number.isSafeInteger(seed)||seed<0||seed>0xffffffff)throw Error('Ongeldige opgaveparameters');
 variant??=m.meta.variants[seed%m.meta.variants.length];
 if(!m.meta.variants.includes(variant)||(context!==undefined&&![0,1].includes(context))||(structure!==undefined&&!m.structures.includes(structure)))throw Error('Onbekende variant, context of structuur');
 // Dezelfde menging als de actuele generatorfaçade; de RNG zelf blijft gedeeld.
 let mixed=seed>>>0;mixed=Math.imul(mixed^(mixed>>>16),0x45d9f3b);mixed=Math.imul(mixed^(mixed>>>16),0x45d9f3b);mixed^=mixed>>>16;
 const q=m.make(tier,variant,random(mixed),context??seed%2,structure);
 return {...q,skillId,tier,variant,seed,generatorId,generatorVersion,status,questionId:`${skillId}:4d:${generatorVersion}:${tier}:${variant}:${seed}:${context??seed%2}:${structure??'auto'}`,
 features:{...q.features,evidenceSkills:[skillId],prerequisiteSkills:[],priorKnowledge:m.meta.priorKnowledge,difficulty:{arithmetic:tier,conceptual:m.meta.tiers[tier-1],contextual:1},exactness:'exact',tierBasis:'voorlopig; geen leerjaar',automatization:'not-measured'},rules:{numeric:'exact-rational',geometricTolerance:0.12}};
}
// Alleen zichtbare taakgegevens. Geen oplossing, foutmodel, inhoudssleutel of hints vooraf.
export function publicQuestion(q){
 const p=centralPublic(q);
 return structuredClone({questionId:opaqueId(p.questionId),prompt:p.prompt,presentation:p.presentation,data:p.data,answerForm:q.answer.kind,answerInstruction:q.instruction});
}
export function hint(q,level){if(!Number.isInteger(level)||level<1||level>3)throw Error('Hintniveau 1–3 vereist');return q.hints[level-1];}
export function explain(q){return q.answer.explanation;}
export const feedback=(q,raw)=>check(q,raw);

// Stabiele, ondoorzichtige presentatiesleutel; geen beveiligde toetsgrens.
function opaqueId(s){let a=2166136261,b=2246822519;for(const ch of s){a=Math.imul(a^ch.charCodeAt(0),16777619);b=Math.imul(b^ch.charCodeAt(0),3266489917);}return '4d-'+(a>>>0).toString(16).padStart(8,'0')+(b>>>0).toString(16).padStart(8,'0');}
