import {skills,tableBands} from './skills.mjs';
import {generate as legacyGenerate,random} from './generators-v1.mjs';
import {makeQuestion} from './generators-v2.mjs';
import {parse,equal} from './rational.mjs';
export {random};
export {register} from './generators-v2.mjs';
export const generatorVersion='2.0.0';
export function generate(options){
 const {skillId,tier=1,seed=1,questionId,generatorVersion:version=generatorVersion}=options;
 if(version==='1.0.0')return legacyGenerate(options);
 if(version!==generatorVersion)throw Error('Deze generatorversie wordt niet ondersteund');
 const skill=skills[skillId];if(!skill||!Number.isInteger(tier)||tier<1||tier>5||!Number.isInteger(seed))throw Error('Ongeldige opgaveparameters');
 const variant=options.variant??skill.variants[(seed>>>0)%skill.variants.length];if(!skill.variants.includes(variant))throw Error('Onbekende variant');
 const focusTable=options.focusTable??options.features?.focusTable??undefined;
 if(focusTable!==undefined&&(skillId!=='a.mul'||!Number.isInteger(focusTable)||!tableBands[tier-1].includes(focusTable)))throw Error('Ongeldige gerichte tafel');
 // Versie 2 spreidt ook opeenvolgende seeds; versie 1 blijft bit-voor-bit gelijk.
 let mixed=seed>>>0;mixed=Math.imul(mixed^(mixed>>>16),0x45d9f3b);mixed=Math.imul(mixed^(mixed>>>16),0x45d9f3b);mixed^=mixed>>>16;
 const q=makeQuestion(skill,tier,variant,random(mixed),{focusTable});
 // Een toevallig gelijkwaardige waarde is geen foutpatroon. Dit construeert
 // alleen kandidaatfouten; leerlingantwoorden blijven via check.mjs lopen.
 q.patterns=(q.patterns||[]).filter(p=>q.answer.kind==='choice'?p.value!==q.answer.value:!equal(parse(p.value),parse(q.answer.value)));
 const numbers=[];function collect(x){if(typeof x==='number')numbers.push(x);else if(x&&typeof x==='object')Object.values(x).forEach(collect);}collect(q.data);
 return {...q,questionId:questionId||`${skillId}:${generatorVersion}:${tier}:${variant}:${seed>>>0}${focusTable===undefined?'':':table'+focusTable}`,generatorId:`prototype.${skill.module}`,generatorVersion,skillId,variant,tier,seed:seed>>>0,
  prerequisites:skill.prerequisites,features:{numberRange:numbers.length?[Math.min(...numbers),Math.max(...numbers)]:[0,0],...q.features,contentKey:skillId+':'+q.features.contentKey,representation:q.presentation,variant,prerequisiteSkills:skill.prerequisites,priorKnowledge:[...skill.prerequisites,...(skill.module==='C'&&tier>=3?['negatieve getallen']:[]),...(skill.module==='C'&&tier===5?['halve eenheden']:[])],tierBasis:'vaardigheidsspecifieke descriptor; geen leerjaar of referentieniveau'},rules:{numeric:'exact-rational',geometricTolerance:0.12}};
}
export function publicQuestion(q){const {answer,patterns,...p}=q;return structuredClone(p);}
