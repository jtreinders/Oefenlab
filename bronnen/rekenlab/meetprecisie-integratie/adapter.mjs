// Integratie-adapter voor de bestaande rekenkern. Nog niet geregistreerd/actief.
import {generate as sourceGenerate,variantsByTier} from '../bouwronde4h/index.mjs';
import {publicQuestion as runtimePublicQuestion} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {check} from '../../../site/wiskunde/rekenlab/check.mjs';
export function makeCandidate({tier=1,variant='vorm-a',seed=17,structure='lengte',scaleRepresentation='sequential'}={}){
 if(!['vorm-a','vorm-b'].includes(variant)||!['sequential','visual'].includes(scaleRepresentation))throw Error('Ongeldige kandidaatvorm');
 const source=sourceGenerate({tier,variant:variantsByTier[tier-1]?.[variant==='vorm-a'?0:1],seed,structure});
 const fields=source.fields.map(f=>({id:f.id,label:f.kind==='decision'?`${f.label} (1 = ja; 0 = nee)`:f.label,kind:f.kind==='decision'?'decision':'number',feedback:f.help}));
 const values=source.fields.map(f=>f.kind==='decision'?(source.expected[f.id]==='ja'?'1':'0'):source.expected[f.id]);
 return {questionId:`integration-m010-${tier}-${variant}-${seed}`,skillId:'rk.m.010',tier,variant,seed,generatorId:'rekenlab.meetprecisie-candidate',generatorVersion:'ontwerp-integratie-010-1',prompt:source.prompt,instruction:source.instruction+' Beslissingen: 1 is ja, 0 is nee.',presentation:'unit-values',data:{...source.data,labels:fields.map(f=>f.label),legend:'Meetgegevens en afzonderlijke beslissingen',measurement4e:true,measurementPrecision:true,scaleRepresentation,fields},features:{...source.features,coverageKey:variant,coverageSignals:[`meetprecisie:t${tier}:${variant}`],representation:tier===1?`scale-${scaleRepresentation}`:'text',primaryEvidenceEligible:false},answer:{kind:'sequence',values,hints:source.hints,explanation:source.solution.join(' ')},patterns:[],rules:{numeric:'exact-rational',geometricTolerance:0.12},prerequisites:['rk.g.038']};
}
export const publicCandidate=q=>runtimePublicQuestion(q);
export function assessCandidate(q,response){
 const result=check(q,response),xs=String(response??'').split(';');
 const parts=q.data.fields.map((f,i)=>({id:f.id,correct:check({...q,answer:{kind:'number',value:q.answer.values[i]}},xs[i]).correct,feedback:f.feedback}));
 return {...result,parts,primaryEvidenceEligible:false,feedback:result.correct?'Alle gevraagde meetuitkomsten kloppen. Integratiebewijs is nog niet vrijgegeven.':parts.filter(p=>!p.correct).map(p=>p.feedback).join(' ')};
}
