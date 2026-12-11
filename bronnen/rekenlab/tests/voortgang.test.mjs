import test from 'node:test';
import assert from 'node:assert/strict';
import {describeEvidence, progressReport} from '../../../site/wiskunde/rekenlab/voortgang.mjs';

const answer = (fields={}) => ({
 questionId:'oud:q1', correct:true, helped:false, tier:2, at:1, variant:'een', ...fields,
});

test('leeg lokaal profiel heeft geen onderzochte vaardigheden of persoonlijk advies', () => {
 const report = progressReport();
 assert.deepEqual(report.domains.map(domain => domain.id), ['G','V','M','C']);
 assert.equal(report.domains.reduce((total, domain) => total + domain.total, 0), 169);
 assert.ok(report.domains.every(domain => domain.investigated === 0 && domain.unknown === domain.total));
 assert.deepEqual(report.recent, []);
 assert.deepEqual(report.suggestions, []);
});

test('historische vlaggen, duplicaten en verbeterpogingen leveren geen nieuw bewijs', () => {
 const learner = {firstMastery:{'a.mul':{at:0}}, skills:{'a.mul':{mastered:true, history:[
  answer(), answer({at:2}), answer({questionId:'oud:q2', first:false, at:3, contentKey:'x', coverageKey:'x'}),
 ]}}};
 const before = structuredClone(learner);
 const [a] = progressReport(learner).domains;
 assert.equal(a.investigated, 1);
 assert.equal(a.good, 0);
 assert.equal(a.skills[0].answers, 1);
 assert.deepEqual(learner, before);
});

test('genoeg bewijs vereist zelfstandig juiste unieke inhoud en verschillende somtypen', () => {
 const first = answer({contentKey:'x', coverageKey:'x'});
 const second = answer({questionId:'oud:q2', at:2, contentKey:'y', coverageKey:'y'});
 assert.equal(describeEvidence([first, second]).status, 'good');
 assert.equal(describeEvidence([first, {...second, contentKey:'x'}]).status, 'unknown');
 assert.equal(describeEvidence([first, {...second, coverageKey:'x'}]).status, 'unknown');
 assert.equal(describeEvidence([first, {...second, helped:true}]).status, 'practice');
 const highMiss = answer({correct:false, tier:4});
 assert.equal(describeEvidence([highMiss, first, second]).status, 'practice');
 assert.equal(describeEvidence([first, second, highMiss]).status, 'practice');
});

test('advies gebruikt bestaande voorvaardigheid zonder die als tekort te tellen', () => {
 const learner = {skills:{'b.simplify':{history:[answer({correct:false, candidate:'not-simplified'})]}}};
 const report = progressReport(learner);
 const getallen = report.domains.find(domain => domain.id === 'G');
 assert.equal(getallen.investigated, 1);
 assert.equal(getallen.practice, 1);
 assert.deepEqual(report.suggestions.map(row => row.id), ['b.equivalent', 'b.simplify']);
 assert.ok(report.suggestions[0].preparationFor);
 assert.ok(!JSON.stringify(report).includes('oud:q1'));
});
