// Alleen synthetische toestand en lokale config; geen registry-/enginewijziging.
import {pathToFileURL} from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const root=path.resolve(process.argv[2]);
const {coverageSatisfied,mastery}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/adaptive.mjs')));
const {defaults}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/skills.mjs')));
const id='rk.m.010',variants=[['stap','waarde'],['afronden','rapportage'],['interval','mogelijk'],['combineren','budget'],['verschil','instrument']];
const row=(tier,i)=>({tier,variant:variants[tier-1][i%2],correct:true,helped:false,contentKey:`${tier}-${i}`,coverageKey:variants[tier-1][i%2],coverageSignals:[variants[tier-1][i%2]]});
const state={skillId:id,tier:5,evidenceVersion:2,history:[1,2,3,4,5].flatMap(t=>[row(t,0),row(t,1)])};
const config={...defaults,coveragePolicies:{[id]:{minContents:4,minStructures:2,requiredSignals:variants.flat()}}};
const lowerSignalsExcluded=coverageSatisfied(state,config);
assert.equal(lowerSignalsExcluded,false);
// Zelfs een lange historie van alle lagere vormen komt niet door de tierfilter.
state.history=[...state.history,...Array.from({length:20},(_,i)=>row(5,i+2))];
assert.equal(coverageSatisfied(state,config),false);
const narrowed={...config,coveragePolicies:{[id]:{minContents:4,minStructures:2,requiredSignals:variants[4]}}};
const onlyTier5={...state,history:Array.from({length:20},(_,i)=>row(5,i))};
const masteryWithoutLowerEvidence=mastery(onlyTier5,narrowed);
assert.equal(masteryWithoutLowerEvidence,true);
const result={scope:'synthetische toekomstige policy, NIET actuele .010-runtime; ID is inactief',defaults:{window:defaults.window,minAnswers:defaults.minAnswers,correctPercent:defaults.correctPercent,independentPercent:defaults.independentPercent,minVariants:defaults.minVariants},allTenSignalsAtTier5:lowerSignalsExcluded,allTenSignalsAfterTwentyFurtherTier5Answers:false,tier5OnlyPolicyMasteryWithoutAnyLowerTierHistory:masteryWithoutLowerEvidence,implication:'Alle tien tiergebonden signalen simpel verplicht maken is onbereikbaar; alleen T5 eisen bewijst de lagere handelingen niet.'};
fs.writeFileSync(new URL('resultaten/g2-proef.json',import.meta.url),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));
