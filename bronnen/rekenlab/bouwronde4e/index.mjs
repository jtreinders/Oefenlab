import * as m0 from './rk-m-001.mjs';
import * as m1 from './rk-m-002.mjs';
import * as m2 from './rk-m-003.mjs';
import * as m3 from './rk-m-004.mjs';
import * as m4 from './rk-m-005.mjs';
import * as m5 from './rk-m-006.mjs';
import * as m6 from './rk-m-007.mjs';
import * as m7 from './rk-m-010.mjs';
import * as m8 from './rk-m-021.mjs';
import * as m9 from './rk-v-024.mjs';
import * as m10 from './rk-v-025.mjs';
import {random} from '../../../site/wiskunde/rekenlab/random.mjs';
import {check} from '../../../site/wiskunde/rekenlab/check.mjs';
export const generatorVersion='0.1.0',generatorId='ontwerp.bouwronde4e',status='ontwerp-niet-geactiveerd';
export const existingMappings={};
const modules=[m0,m1,m2,m3,m4,m5,m6,m7,m8,m9,m10];
export const skills=Object.fromEntries(modules.map(m=>[m.meta.id,{...m.meta,structures:m.structures,prerequisites:[],evidenceSkills:[m.meta.id],runtimeStatus:'not_activated'}]));
export const coverageKeys=Object.fromEntries(modules.map(m=>[m.meta.id,m.meta.variants.flatMap(v=>m.structures.map(s=>`${v}:${s}`))]));
export function generate({skillId,tier=1,seed=1,variant,context,structure}={}){
 const m=modules.find(m=>m.meta.id===skillId);
 if(!m||!Number.isInteger(tier)||tier<1||tier>5||!Number.isSafeInteger(seed)||seed<0||seed>0xffffffff)throw Error('Ongeldige opgaveparameters');
 variant??=m.meta.variants[seed%m.meta.variants.length];
 if(!m.meta.variants.includes(variant)||(context!==undefined&&![0,1].includes(context))||(structure!==undefined&&!m.structures.includes(structure)))throw Error('Onbekende variant, context of structuur');
 // Dezelfde menging als de actuele generatorfaçade; de RNG zelf blijft gedeeld.
 let mixed=seed>>>0;mixed=Math.imul(mixed^(mixed>>>16),0x45d9f3b);mixed=Math.imul(mixed^(mixed>>>16),0x45d9f3b);mixed^=mixed>>>16;
 const rng=random(mixed);
 const selectedStructure=structure??m.structures[rng(0,m.structures.length-1)];
 const q=m.make(tier,variant,rng,context??seed%2,selectedStructure);
 q.features={contentKey:JSON.stringify([skillId,variant,selectedStructure,q.prompt.replace(/^(Bij een les|Tijdens een practicum|Op een werkblad)/,'Context').replace(/Een (voertuig|fietser) rijdt/,'Iemand rijdt')]),coverageKey:`${variant}:${selectedStructure}`};
 return {...q,skillId,tier,variant,seed,generatorId,generatorVersion,status,questionId:`${skillId}:4e:${generatorVersion}:${tier}:${variant}:${seed}:${context??seed%2}:${structure??'auto'}`,
 features:{...q.features,evidenceSkills:[skillId],prerequisiteSkills:[],priorKnowledge:m.meta.priorKnowledge,difficulty:{arithmetic:tier,conceptual:m.meta.tiers[tier-1],contextual:1},exactness:skillId==='rk.m.002'?'estimate-in-stated-model':skillId==='rk.m.010'?'measurement-interpretation':'exact',tierBasis:'voorlopig; geen leerjaar',automatization:'not-measured'},rules:{numeric:'exact-rational',geometricTolerance:0.12}};
}
// Alleen zichtbare taakgegevens. Geen oplossing, foutmodel, inhoudssleutel of hints vooraf.
export function publicQuestion(q){
 const p=q;
 return structuredClone({questionId:opaqueId(p.questionId),prompt:p.prompt,presentation:p.presentation,data:p.data,answerForm:q.answer.kind,answerInstruction:q.instruction});
}
export function hint(q,level){if(!Number.isInteger(level)||level<1||level>3)throw Error('Hintniveau 1–3 vereist');return q.hints[level-1];}
export function explain(q){return q.answer.explanation;}
// Presentatie aanvullen zonder score, notatie-oordeel of kandidaatcode te wijzigen.
export function feedback(q,raw){
 const result=check(q,raw);
 if(!result.correct&&q.answer.kind==='number'&&typeof raw==='string'&&/[a-z²³]/i.test(raw))return {...result,feedback:`! Vul alleen het getal in. De vaste eenheid is ${q.unit}. Reken eerst naar die eenheid om; schrijf geen eenheid in het getalveld.`};
 return result;
}

// Stabiele, ondoorzichtige presentatiesleutel; geen beveiligde toetsgrens.
function opaqueId(s){let a=2166136261,b=2246822519;for(const ch of s){a=Math.imul(a^ch.charCodeAt(0),16777619);b=Math.imul(b^ch.charCodeAt(0),3266489917);}return '4e-'+(a>>>0).toString(16).padStart(8,'0')+(b>>>0).toString(16).padStart(8,'0');}
