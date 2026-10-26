import test from 'node:test';import assert from 'node:assert/strict';
import {makeCombinedCase,gradeCombinedStep} from './gecombineerde-casus.mjs';
test('molbalans en pH op 1000 varianten',()=>{for(let i=0;i<1000;i++){
 let seed=i+1;const rng=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
 const c=makeCombinedCase(rng);assert.equal(c.checks.length,7);assert.ok(c.finalAcid>0&&c.finalBase>0);
 assert.ok(Math.abs(c.finalAcid+c.finalBase-c.initialAcid-c.initialBase)<1e-10);
 assert.ok(Math.abs(c.ph-(-Math.log10(c.h)))<1e-12);
 for(const step of c.checks){const answer=step.type==='choice'?0:step.answer;assert.ok(gradeCombinedStep(step,answer).ok);}
}});
test('verkeerde antwoorden afgekeurd',()=>{const c=makeCombinedCase(()=>0);for(const s of c.checks){assert.equal(gradeCombinedStep(s,s.type==='choice'?1:s.answer*2).ok,false)}});
test('Nederlandse en wetenschappelijke notatie',()=>{const s={type:'numeric',answer:3.6e-5,unit:'mol L⁻¹'};assert.ok(gradeCombinedStep(s,'3,6e-5').ok);assert.ok(gradeCombinedStep(s,'3,6×10^-5').ok);assert.equal(gradeCombinedStep(s,'').ok,false)});

test('keuze overslaan niet toegestaan',()=>{const c=makeCombinedCase(()=>0);assert.equal(gradeCombinedStep(c.checks[0],null).ok,false)});
