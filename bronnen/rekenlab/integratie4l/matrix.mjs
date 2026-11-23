// Acceptatiematrix koppelt alle 40 broncellen aan de werkelijk aangesloten façade.
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {skills,coveragePolicies} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {generate,generatorVersion} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {arithmeticIds} from './runtime.mjs';
const hash=path=>createHash('sha256').update(readFileSync(new URL(path,import.meta.url))).digest('hex');
const source=JSON.parse(readFileSync(new URL('../bouwronde4j-review/review.json',import.meta.url))),review=JSON.parse(readFileSync(new URL('./bewijsreview.json',import.meta.url)));
const cells=arithmeticIds.flatMap(skillId=>Array.from({length:5},(_,i)=>{
 const tier=i+1,sourceCell=source.skills.find(s=>s.id===skillId).tiers[i],content=review.cells.find(c=>c.skillId===skillId&&c.tier===tier);
 return {skillId,tier,sourceReview:'#419',sourceDecision:sourceCell.source,evidenceReview:'bewijsreview.json',evidenceDecision:content.decision,action:content.action,claimBoundary:content.claimBoundary,
  evidenceSignals:content.requiredSignals,g3:'Twee verschillende verse inhouden per beleidssignaal, juiste review-ID en uitgifte vanaf G3-start; daarnaast zelfstandige prestaties op de referentietier.',
  forms:skills[skillId].variants.map(variant=>{const q=generate({skillId,tier,variant,seed:17});return {variant,maker:'bouwronde4j/index.mjs:generate',adapter:'integratie4l/runtime.mjs:makeArithmeticQuestion',answerKind:q.answer.kind,fields:q.data.fields.map(f=>({id:f.id,label:f.label,kind:f.kind})),model:'integration.test.mjs: zichtbaar orakel; vier ankerseeds; elk verplicht veld fout/leeg/ongeldig; geen onafhankelijk credit na hulp/verbetering',browser:'browser-arithmetic.cjs: Chromium/WebKit × 390/1280; echte UI en worker, alle tiers en vormen; notatie, toetsenbord, drie hints, verbeteren, concept/herladen en voortgang'};})};
}));
const matrix={schemaVersion:1,baseline:source.baselineMain,integrationBaseline:'e8260b89351a885b144febc88e274deceda861b7',generatorVersion,productionGate:'Volledige bestaande workflow op definitieve kandidaat vereist; zie PR voor werkelijke run. Deze matrix alleen verleent geen productie-GO.',sourceHashes:source.sourceHashes,connectedSourceHash:hash('../bouwronde4j/index.mjs'),adapterHash:hash('./runtime.mjs'),distributedMakerHash:hash('../../../site/wiskunde/rekenlab/rekenen4j/index.mjs'),reviewHash:hash('./bewijsreview.json'),cells};
const registry={schemaVersion:1,generatorVersion,activeSkillIds:Object.keys(skills),newSkillIds:arithmeticIds,skills:Object.fromEntries(arithmeticIds.map(id=>[id,{...skills[id],coveragePolicy:coveragePolicies[id]}]))};
for(const [name,obj]of [['acceptatiematrix.json',matrix],['registratie.json',registry]]){
 const dest=new URL(name,import.meta.url),bytes=JSON.stringify(obj,null,2)+'\n';if(process.argv.includes('--check')){if(readFileSync(dest,'utf8')!==bytes)throw Error(name+' verouderd');}else writeFileSync(dest,bytes);
}
console.log(`${cells.length} cellen, ${cells.reduce((n,c)=>n+c.forms.length,0)} vormen, ${Object.keys(skills).length} actieve kandidaatsvaardigheden.`);
