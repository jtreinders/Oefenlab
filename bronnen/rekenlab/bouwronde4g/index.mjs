import * as m1 from './rk-m-001.mjs';
import * as m10 from './rk-m-010.mjs';
import {random} from '../../../site/wiskunde/rekenlab/random.mjs';
import {check} from '../../../site/wiskunde/rekenlab/check.mjs';
import {dimensions} from './gemeenschappelijk.mjs';
const makers=[m1,m10];
export const skills=Object.fromEntries(makers.map(m=>[m.meta.id,{...m.meta,structures:dimensions,runtimeStatus:'not_activated'}]));
export const generatorVersion='ontwerp-4g-1',status='inactief-bron';
export function generate({skillId,tier=1,variant,structure,seed=1}={}){
 const maker=makers.find(m=>m.meta.id===skillId);
 if(!maker||!Number.isInteger(tier)||tier<1||tier>5||!Number.isSafeInteger(seed)||seed<0||seed>0xffffffff)throw Error('Ongeldige opgaveparameters');
 const variants=maker.meta.variantsByTier[tier-1];
 variant??=variants[seed%variants.length];
 if(!variants.includes(variant)||structure!==undefined&&!dimensions.includes(structure))throw Error('Variant past niet bij tier of onbekende dimensie');
 let mixed=seed>>>0;mixed=Math.imul(mixed^(mixed>>>16),0x45d9f3b);mixed=Math.imul(mixed^(mixed>>>16),0x45d9f3b);mixed^=mixed>>>16;
 const rng=random(mixed);structure??=dimensions[rng(0,2)];
 const q=maker.make(tier,variant,rng,structure);
 // De zichtbare taak, niet de seed of antwoordvolgorde, bepaalt inhoudsidentiteit.
 const contentKey=JSON.stringify([skillId,q.contentBasis??[variant,q.prompt,q.calculationPrompt??null]]);
 const review=!!q.requiresReview;
 return {...q,skillId,tier,variant,structure,seed,generatorVersion,status,rules:{numeric:'exact-rational',geometricTolerance:0.12},questionId:`4g-${skillId}-${tier}-${variant}-${structure}-${seed}`,
 features:{contentKey,coverageKey:`${variant}:${structure}`,coverageSignals:[variant,structure,...(q.signals??[])],evidenceSkills:[skillId],prerequisiteSkills:[],primaryEvidenceEligible:!review,requiresTeacherReview:review,operations:[variant]},
 evidencePolicy:{primarySkillId:skillId,firstIndependentOnly:true,noSecondaryCredit:true,automaticMasteryAllowed:!review,teacherReviewRequired:review}};
}
export function publicQuestion(q,{phase='exercise'}={}){
 if(!['exercise','calculation'].includes(phase)||phase==='calculation'&&!q.requiresReview)throw Error('Onbekende fase');
 if(q.requiresReview&&phase==='exercise')return structuredClone({prompt:q.prompt,presentation:'teacher-review',data:{review:q.data.review},answerForm:'open-plan',answerInstruction:'Kies en onderbouw je meetstrategie in eigen woorden. Docentbeoordeling vereist.'});
 return structuredClone({prompt:q.calculationPrompt?`${q.prompt} ${q.calculationPrompt}`:q.prompt,presentation:q.presentation,data:q.requiresReview?{unit:q.unit}:q.data,answerForm:q.answer.kind,answerInstruction:q.instruction});
}
export function feedback(q,raw){const result=check(q,raw);return {...result,feedback:`${result.correct?'✓ Goed.':'! Nog niet goed. '+q.instruction} ${q.answer.explanation}${q.requiresReview?' Het open meetplan wacht op docentbeoordeling.':''}`,scope:q.requiresReview?'deelberekening; open meetplan wacht op docent':'oefenantwoord',primaryEvidenceEligible:q.features.primaryEvidenceEligible};}
export function hint(q,level){if(!Number.isInteger(level)||level<1||level>3)throw Error('Hintniveau 1–3 vereist');return q.hints[level-1];}
