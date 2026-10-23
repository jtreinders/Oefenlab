// Niet geregistreerd: geen import vanuit de productieapp, worker of engine.
import * as g040 from './rk-g-040.mjs';
import * as g041 from './rk-g-041.mjs';
import * as g043 from './rk-g-043.mjs';
import {random,text,equal,hash} from './exact.mjs';
import {check} from '../../../site/wiskunde/rekenlab/check.mjs';
import {publicQuestion as centralPublicQuestion} from '../../../site/wiskunde/rekenlab/generators.mjs';
export const generatorId='ontwerp.bouwronde2b';
export const generatorVersion='0.1.0'; // Ontwerpversie; geen nieuwe runtimeversie.
export const status='ontwerp-niet-geactiveerd';
const modules=Object.fromEntries([g040,g041,g043].map(m=>[m.meta.id,m]));
export const coverageKeys=Object.fromEntries(Object.values(modules).map(({meta})=>[meta.id,meta.variants.flatMap(v=>Array.from({length:5},(_,i)=>`${v}:${meta.id==='rk.g.040'?['whole-tenths','tenths-tenths','tenths-hundredths','mixed-scale','hundredths-hundredths'][i]:i+1}`))]));
export const skills=Object.fromEntries(Object.values(modules).map(({meta})=>[meta.id,{
 ...meta,tiers:Object.fromEntries(meta.tiers.map((s,i)=>[i+1,s])),runtimeStatus:'not_activated',
 prerequisites:[],evidenceSkills:[meta.id],tierBasis:'rekenhandeling; geen leerjaarindeling'
}]));
export const foutpatronen={
 'rounding-neighbour':'Vergelijk het product met de halve grens tussen de twee omliggende hele getallen. Rond het product één keer af.',
 'decimal-shift':'Controleer de plaats van de komma met een schatting. Wat verandert er als je een getal tien keer zo groot maakt?',
 'one-sided-shift':'Vermenigvuldig bij delen beide getallen met dezelfde macht van 10. Controleer of je dat bij allebei hebt gedaan.',
 'multiply-add':'Je lijkt op te tellen. Bereken gelijke groepjes met vermenigvuldigen.',
 'wrong-inverse':'Zoek de ontbrekende factor met delen. Vul je factor daarna terug in de keersom in.',
 'divide-as-multiply':'Controleer wat delen door een getal kleiner dan 1 betekent. Hoeveel van zulke delen passen in de hoeveelheid?',
 'truncate':'Kijk naar het eerste weggelaten cijfer. Bij 5 of meer gaat het laatste bewaarde cijfer één omhoog.',
 'fraction-inverted':'Deel de teller door de noemer. Controleer of je de twee getallen hebt omgewisseld.'
};
export function generate({skillId,tier=1,seed=1,variant}={}){
 const m=modules[skillId];
 if(!m||!Number.isInteger(tier)||tier<1||tier>5||!Number.isSafeInteger(seed)||seed<0||seed>0xffffffff)throw Error('Ongeldige opgaveparameters');
 variant??=m.meta.variants[seed%m.meta.variants.length];
 if(!m.meta.variants.includes(variant))throw Error('Onbekende variant');
 const raw=m.make(tier,variant,random(seed)),value=text(raw.target),seen=[];
 const patterns=raw.patterns.filter(p=>!equal(p.x,raw.target)&&!seen.some(x=>equal(x,p.x))&&(seen.push(p.x),true)).map(({x,code})=>({value:text(x),code}));
 const answer={kind:raw.fraction?'fraction':'number',value,explanation:raw.explanation,...(raw.fraction?{simplified:true}:{})};
 return {questionId:`${skillId}:2b-${generatorVersion}:${tier}:${variant}:${seed}`,generatorId,generatorVersion,status,
 skillId,tier,seed,variant,prompt:raw.prompt,presentation:'text',data:{},answer,patterns,
 hint:raw.hints[0],hints:raw.hints,
 features:{contentKey:`${skillId}:fam-${hash(JSON.stringify([variant==='estimate'?'round:0':'value',...raw.family]))}`,coverageKey:raw.structure,
 prerequisiteSkills:raw.prerequisites,priorKnowledge:raw.prerequisites,evidenceSkills:[skillId],
 difficulty:{arithmetic:tier,conceptual:raw.structure,contextual:variant==='context'?1:0},
 exactness:variant==='round'||variant==='approximate'||variant==='estimate'?'rounded':'exact',
 tierBasis:'vaardigheidsspecifiek; geen leerjaar',automatization:'not-measured'},rules:{numeric:'exact-rational',geometricTolerance:0.12}};
}
// Alleen presentatie-aanpassing voor deze losse makers; productie blijft intact.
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
