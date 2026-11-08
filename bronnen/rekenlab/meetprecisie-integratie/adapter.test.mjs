import test from 'node:test';import assert from 'node:assert/strict';import {makeCandidate,publicCandidate,assessCandidate} from './adapter.mjs';import {solve} from '../bouwronde4h/tests/orakel.mjs';import {tierGate} from './poort.mjs';
test('Meetintegratie: tien vormen gebruiken bestaande exacte sequence-corrector zonder primaire credit',()=>{
 for(let tier=1;tier<=5;tier++)for(const variant of ['vorm-a','vorm-b'])for(const scaleRepresentation of ['visual','sequential']){
  const q=makeCandidate({tier,variant,scaleRepresentation}),p=publicCandidate(q),sourceShape={...p,fields:q.data.fields.map(f=>({...f,kind:f.kind==='decision'?'decision':'number'}))};
  const independent=solve(sourceShape),raw=q.data.fields.map(f=>f.kind==='decision'?(independent[f.id]==='ja'?'1':'0'):independent[f.id]).join(';');
  assert.equal(assessCandidate(q,raw).correct,true);assert.equal(assessCandidate(q,raw).primaryEvidenceEligible,false);assert.equal(assessCandidate(q,'1').correct,false);assert.equal('answer' in p,false);assert.equal('expected' in p,false);assert.equal(p.data.scaleRepresentation,scaleRepresentation);
 }
});
test('Meetintegratie: bestaande tierfilterpoort aantoonbaar nog gesloten; productie blijft uit',()=>{
 const gate=tierGate();assert.equal(gate.productionActive,false);assert.equal(gate.allFiveTierEvidencePresent,true);assert.equal(gate.productionCoverageAcceptsAllEvidence,false);assert.equal(gate.integrationGo,false);
});
