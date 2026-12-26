// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
import {maakMeetVraag,meetRows} from './opgaven5d/runtime.js';
import {makeAlgebraQuestion,algebraIds} from './opgaven5c/runtime.js';
import {makeDataQuestion,dataIds} from './opgaven5b/runtime.js';
import {makeRuimteQuestion,ruimteIds} from './opgaven5a/runtime.js';
import {makeMeetkundeQuestion,meetkundeIds} from './opgaven4z/runtime.js';
import {makeRound4xQuestion,round4xIds} from './opgaven4x/runtime.js';
import {makeRound4vQuestion,round4vVariants} from './opgaven4v/runtime.js';
import {makeRound4uQuestion,round4uIds} from './opgaven4u/runtime.js';
import {makeRound4tQuestion,round4tIds} from './opgaven4t/runtime.js';
import {makeRound4sQuestion,round4sIds} from './opgaven4s/runtime.js';
import {makeStatisticsQuestion,statisticsPolicies} from './gegevens4q/index.js';
import {makeGeometryQuestion,geometryIds} from './meetkunde4p/runtime.js';
import {makeRound4oQuestion,round4oIds} from './breuken4o/runtime.js';
import {makeFractionQuestion,fractionIds} from './breuken4n/runtime.js';
import {makeFoundationQuestion,foundationIds} from './rekenen4m/runtime.js';
import {makeArithmeticQuestion,arithmeticIds} from './rekenen4j/runtime.js';
import {makePrecisionQuestion} from './meetprecisie/runtime.js';
import {makeMeasureQuestion} from './meten4e/runtime.js';
import {makePercentChangeQuestion} from './procentverandering4d/runtime.js';
import {makePercentQuestion} from './procenten4c/runtime.js';
import {makeRatio4bQuestion} from './verhoudingen4b/runtime.js';
import {makeRatioQuestion} from './verhoudingen/runtime.js';
import {makeDecimalQuestion,decimalIds as decimalA,foutpatronen as feedbackA} from './kommagetallen/bouwronde2a/index.js';
import {makeProductQuestion,foutpatronen as feedbackB} from './kommagetallen/bouwronde2b/runtime.js';
import {skills,tableBands,v2Variants,v21Variants,v22Variants,v23Variants,v24Variants,v25Variants,v26Variants,v27Variants,v28Variants,v29Variants,v210Variants,v211Variants,v212Variants,v213Variants,v214Variants,v215Variants,v216Variants,v217Variants,v218Variants,v219Variants,v220Variants,v221Variants,v222Variants,v223Variants,v224Variants,v225Variants,measureIds,percentChangeIds,percentIds,ratio4bIds,readingIds} from './skills.js';
import {generate as legacyGenerate,random} from './generators-v1.js';
import {makeQuestion} from './generators-v2.js';
import {parse,equal} from './rational.js';
import {learnerText,learnerHint} from './language.js';
export {random};
export {register} from './generators-v2.js';
import {generatorVersion,meetVersions} from './versions.js';
import {makeReadingQuestion} from './getallen/reading.js';
import {makeIntegerQuestion} from './getallen/generators.js';
export {generatorVersion};
export function generate(options){
 const {skillId,tier=1,seed=1,questionId,generatorVersion:version=generatorVersion}=options;
 if(version==='1.0.0')return legacyGenerate(options);
 if(!['2.0.0','2.1.0','2.2.0','2.3.0','2.4.0','2.5.0','2.6.0','2.7.0','2.8.0','2.9.0','2.10.0','2.11.0','2.12.0','2.13.0','2.14.0','2.15.0','2.16.0','2.17.0','2.18.0','2.19.0','2.20.0','2.21.0','2.22.0','2.23.0','2.24.0','2.25.0',...meetVersions].includes(version))throw Error('Deze generatorversie wordt niet ondersteund');
 const registered=Object.hasOwn(skills,skillId)?skills[skillId]:null;
 const historical=version==='2.0.0'?v2Variants:version==='2.1.0'?v21Variants:version==='2.2.0'?v22Variants:version==='2.3.0'?v23Variants:version==='2.4.0'?v24Variants:version==='2.5.0'?v25Variants:version==='2.6.0'?v26Variants:version==='2.7.0'?v27Variants:version==='2.8.0'?v28Variants:version==='2.9.0'?v29Variants:version==='2.10.0'?v210Variants:version==='2.11.0'?v211Variants:version==='2.12.0'?v212Variants:version==='2.13.0'?v213Variants:version==='2.14.0'?v214Variants:version==='2.15.0'?v215Variants:version==='2.16.0'?v216Variants:version==='2.17.0'?v217Variants:version==='2.18.0'?v218Variants:version==='2.19.0'?v219Variants:version==='2.20.0'?v220Variants:version==='2.21.0'?v221Variants:version==='2.22.0'?v222Variants:version==='2.23.0'?v223Variants:version==='2.24.0'?v224Variants:version==='2.25.0'?v225Variants:null;
 const skill=registered&&(historical?(historical[skillId]?{...registered,variants:historical[skillId]}:null):registered);if(!skill||!Number.isInteger(tier)||tier<1||tier>5||!Number.isInteger(seed))throw Error('Ongeldige opgaveparameters');
 const variant=options.variant??skill.variants[(seed>>>0)%skill.variants.length];if(!skill.variants.includes(variant))throw Error('Onbekende variant');
 const focusTable=options.focusTable??options.features?.focusTable??undefined;
 if(focusTable!==undefined&&(skillId!=='a.mul'||!Number.isInteger(focusTable)||!tableBands[tier-1].includes(focusTable)))throw Error('Ongeldige gerichte tafel');
 // Versie 2 spreidt ook opeenvolgende seeds; versie 1 blijft bit-voor-bit gelijk.
 let mixed=seed>>>0;mixed=Math.imul(mixed^(mixed>>>16),0x45d9f3b);mixed=Math.imul(mixed^(mixed>>>16),0x45d9f3b);mixed^=mixed>>>16;
 const minor=Number(version.split('.')[1]);
 const herzien=minor>=30;
 const verdiept=minor>=31;
 const decimalNotation=['2.12.0','2.13.0','2.14.0','2.15.0','2.16.0','2.17.0','2.18.0','2.19.0','2.20.0','2.21.0','2.22.0','2.23.0','2.24.0','2.25.0',...meetVersions].includes(version);
 const statistics=Object.hasOwn(statisticsPolicies,skillId);
 const round4s=round4sIds.includes(skillId);
 const round4t=round4tIds.includes(skillId);
 const round4u=round4uIds.includes(skillId);
 const round4v=round4vVariants[skillId]?.includes(variant);
 const round4x=round4xIds.includes(skillId);
 const meetkunde=meetkundeIds.includes(skillId);
 const ruimte=ruimteIds.includes(skillId);
 const verbanden=dataIds.includes(skillId);
 const algebra=algebraIds.includes(skillId);
 const meten5d=meetRows.some(s=>s.id===skillId);
 const q=meten5d?maakMeetVraag(skillId,tier,variant,random(mixed),{samenKiezen:version!=='2.26.0',schattenInContext:!['2.26.0','2.27.0'].includes(version),herzien}):algebra?makeAlgebraQuestion(skillId,tier,variant,random(mixed),herzien):verbanden?makeDataQuestion(skillId,tier,variant,random(mixed),herzien):ruimte?makeRuimteQuestion(skillId,tier,variant,random(mixed),herzien,verdiept):meetkunde?makeMeetkundeQuestion(skillId,tier,variant,random(mixed),herzien,verdiept):round4x?makeRound4xQuestion(skillId,tier,variant,random(mixed),herzien):round4v?makeRound4vQuestion(skillId,tier,variant,random(mixed)):round4u?makeRound4uQuestion(skillId,tier,variant,random(mixed),verdiept):round4t?makeRound4tQuestion(skillId,tier,variant,random(mixed),{metMeetgrafiek:minor>=29,herzien}):round4s?makeRound4sQuestion(skillId,tier,variant,random(mixed),herzien):statistics?makeStatisticsQuestion(skillId,tier,variant,random(mixed)):geometryIds.includes(skillId)?makeGeometryQuestion(skillId,tier,variant,random(mixed)):round4oIds.includes(skillId)?makeRound4oQuestion(skillId,tier,variant,random(mixed)):fractionIds.includes(skillId)?makeFractionQuestion(skillId,tier,variant,random(mixed)):foundationIds.includes(skillId)?makeFoundationQuestion(skillId,tier,variant,random(mixed)):arithmeticIds.includes(skillId)?makeArithmeticQuestion(skillId,tier,variant,seed):skillId==='rk.m.010'?makePrecisionQuestion(tier,variant,seed,herzien):measureIds.includes(skillId)?makeMeasureQuestion(skillId,tier,variant,random(mixed)):percentChangeIds.includes(skillId)?makePercentChangeQuestion(skillId,tier,variant,random(mixed)):percentIds.includes(skillId)?makePercentQuestion(skillId,tier,variant,random(mixed)):ratio4bIds.includes(skillId)?makeRatio4bQuestion(skillId,tier,variant,random(mixed)):skill.module==='V'?makeRatioQuestion(skillId,tier,variant,random(mixed)):skill.module==='D'?(decimalA.includes(skillId)?makeDecimalQuestion(skillId,tier,variant,random(mixed),{independentPlacement:true}):makeProductQuestion(skillId,tier,variant,random(mixed),{decimalNotation})):readingIds.includes(skillId)?makeReadingQuestion(skillId,tier,variant,random(mixed)):skill.module==='G'?makeIntegerQuestion(skillId,tier,variant,random(mixed)):makeQuestion(skill,tier,variant,random(mixed),{focusTable,herzien});
 if(skill.module==='D'){
  q.answer.hints??=q.hints;delete q.hints;
  q.feedbackPatterns=decimalA.includes(skillId)?feedbackA:feedbackB;
  if(!decimalA.includes(skillId)){
   q.features={...q.features,numberRange:[0,[100,100,1000,1000,2000][tier-1]],
    operations:skillId==='rk.g.040'?[variant==='missing'?'divide':'multiply',...(variant==='estimate'?['round']:[])]:skillId==='rk.g.041'?['divide',...(variant==='round'?['round']:[])]:['convert',...(variant==='approximate'?['round']:[])],
    strategy:skillId==='rk.g.040'?'place-value-and-product':skillId==='rk.g.041'?'scale-both-numbers':'fraction-decimal-equivalence',
    steps:2,conceptualComplexity:q.features.coverageKey,contextComplexity:variant==='context'?1:0,
    coverageKey:variant==='context'?(skillId==='rk.g.040'?'product':'exact'):variant};
  }
 }
 if(decimalNotation&&skillId==='rk.g.043'&&['to-decimal','approximate'].includes(variant)){
  q.answer.notation='decimal';
  q.instruction='Schrijf een kommagetal. Je mag een komma of punt gebruiken.';
 }
 if(decimalNotation&&skillId==='rk.v.010'&&variant==='aanvullen'){
  const feedback=['Schrijf deel/geheel als breuk.','Deel het aantal eenheden door het geheel.','Vul het aantal eenheden van het deel in.','Vul het aantal eenheden van het geheel in.','Vermenigvuldig de breukwaarde met 100.'];
  q.data.fields=q.data.labels.map((label,i)=>({id:'v'+i,label,feedback:feedback[i]}));
  q.answer={...q.answer,kind:'composite',parts:q.answer.values.map((value,i)=>({
   id:'v'+i,kind:'number',value,...(i===1?{notation:'decimal'}:{})
  }))};
  delete q.answer.values;
  q.instruction='Vul alle vakken in. Schrijf in het kommagetalvak met een komma of punt. Vul het procentgetal zonder % in.';
 }
 // Een toevallig gelijkwaardige waarde is geen foutpatroon. Dit construeert
 // alleen kandidaatfouten; leerlingantwoorden blijven via check.js lopen.
 q.patterns=(q.patterns||[]).filter(p=>q.answer.kind==='choice'?p.value!==q.answer.value:!equal(parse(p.value),parse(q.answer.value)));
 const numbers=[];function collect(x){if(typeof x==='number')numbers.push(x);else if(x&&typeof x==='object')Object.values(x).forEach(collect);}collect(q.data);
 return {...q,questionId:questionId||`${skillId}:${version}:${tier}:${variant}:${seed>>>0}${focusTable===undefined?'':':table'+focusTable}`,generatorId:meten5d?'rekenlab.opgaven5d':algebra?'rekenlab.opgaven5c':verbanden?'rekenlab.opgaven5b':ruimte?'rekenlab.opgaven5a':meetkunde?'rekenlab.opgaven4z':round4x?'rekenlab.opgaven4x':round4v?'rekenlab.opgaven4v':round4u?'rekenlab.opgaven4u':round4t?'rekenlab.opgaven4t':round4s?'rekenlab.opgaven4s':statistics?'rekenlab.gegevens4q':geometryIds.includes(skillId)?'rekenlab.meetkunde4p':round4oIds.includes(skillId)?'rekenlab.breuken4o':fractionIds.includes(skillId)?'rekenlab.breuken4n':foundationIds.includes(skillId)?'rekenlab.rekenen4m':arithmeticIds.includes(skillId)?'rekenlab.rekenen4j':skillId==='rk.m.010'?'rekenlab.meetprecisie':measureIds.includes(skillId)?'rekenlab.meten4e':skill.module==='V'?'rekenlab.verhoudingen':['G','D'].includes(skill.module)?'rekenlab.getallen':`prototype.${skill.module}`,generatorVersion:version,skillId,variant,tier,seed:seed>>>0,
  prerequisites:skill.prerequisites,features:{numberRange:numbers.length?[Math.min(...numbers),Math.max(...numbers)]:[0,0],...q.features,contentKey:skillId+':'+q.features.contentKey,representation:q.presentation,variant,prerequisiteSkills:q.features.prerequisiteSkills??skill.prerequisites,priorKnowledge:[...(q.features.priorKnowledge??skill.prerequisites),...(!algebra&&!verbanden&&!statistics&&!round4s&&!round4t&&!round4u&&!round4v&&skill.module==='C'&&tier>=3?['negatieve getallen']:[]),...(!algebra&&!verbanden&&!statistics&&!round4s&&!round4t&&!round4u&&!round4v&&skill.module==='C'&&tier===5?['halve eenheden']:[])],tierBasis:'vaardigheidsspecifieke descriptor; geen leerjaar of referentieniveau'},rules:{numeric:'exact-rational',geometricTolerance:0.12}};
}
export function publicQuestion(q){const {answer,patterns,feedbackPatterns,...p}=q;if(q.answer.kind==='fields'||q.answer.kind==='round4s-fields'||['rekenlab.meten4e','rekenlab.meetprecisie','rekenlab.rekenen4j','rekenlab.rekenen4m','rekenlab.breuken4n','rekenlab.breuken4o','rekenlab.gegevens4q'].includes(q.generatorId)){delete p.features;delete p.hint;return structuredClone({...p,...learnerText(q)});}return structuredClone({...p,...learnerText(q),hint:learnerHint(q)});}
