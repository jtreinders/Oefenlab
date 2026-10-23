// Zelfstandige ontwerpfaçade voor de makersuite; productie gebruikt runtime.mjs via de bestaande generatorfaçade.
import {random} from './exact.mjs';
import {check} from '../../../site/wiskunde/rekenlab/check.mjs';
import {publicQuestion as centralPublicQuestion} from '../../../site/wiskunde/rekenlab/generators.mjs';
export const generatorId='ontwerp.bouwronde2b';
export const generatorVersion='0.1.0'; // Ontwerpversie; geen nieuwe runtimeversie.
export const status='ontwerp-niet-geactiveerd';
import {modules,makeProductQuestion,skills,coverageKeys,foutpatronen} from './runtime.mjs';
export {skills,coverageKeys,foutpatronen};
export function generate({skillId,tier=1,seed=1,variant}={}){
 const m=modules[skillId];
 if(!m||!Number.isInteger(tier)||tier<1||tier>5||!Number.isSafeInteger(seed)||seed<0||seed>0xffffffff)throw Error('Ongeldige opgaveparameters');
 variant??=m.meta.variants[seed%m.meta.variants.length];
 if(!m.meta.variants.includes(variant))throw Error('Onbekende variant');
 const q=makeProductQuestion(skillId,tier,variant,random(seed));
 return {...q,questionId:`${skillId}:2b-${generatorVersion}:${tier}:${variant}:${seed}`,generatorId,generatorVersion,status,skillId,tier,seed,variant};
}
// Presentatie voor de zelfstandige makersuite; runtimepresentatie loopt via language.mjs.
export function publicQuestion(q){
 const p=centralPublicQuestion(q);
 if(q.answer.kind==='number'){p.answerForm='number';p.answerInstruction='Gebruik een komma voor decimalen. Een gelijkwaardige exacte breuk mag ook.';}
 return p;
}
export function explain(q){return q.answer.explanation;}
// Eén centrale beoordeling; uitsluitend de feedbackpresentatie wordt taakspecifiek.
export function feedback(q,raw){
 const result=check(q,raw);
 if(!result.correct&&result.category!=='notation'&&result.candidate&&foutpatronen[result.candidate]){
 const message=result.candidate==='divide-as-multiply'?`Controleer wat delen door de deler betekent. Hoeveel van zulke delen passen in de hoeveelheid?`:foutpatronen[result.candidate];
 return {...result,feedback:'! '+message,hint:message};
 }
 return result;
}
