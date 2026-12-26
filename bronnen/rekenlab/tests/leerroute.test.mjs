import test from 'node:test';
import assert from 'node:assert/strict';
import {LearningPractice} from '../../../site/wiskunde/rekenlab/leerroute.mjs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {recover, validateSummary} from '../../../site/wiskunde/rekenlab/recovery.mjs';
import {generate} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {repetitionChoices, repetitionSkills} from '../../../site/wiskunde/rekenlab/slimme-herhaling.mjs';
import {progressReport} from '../../../site/wiskunde/rekenlab/voortgang.mjs';
import {newGame} from '../../../site/wiskunde/rekenhuis/storage.mjs';
import {reward} from '../../../site/wiskunde/rekenhuis/rewards.mjs';
import {oracle} from './oracle-v2.mjs';

const opts = (mode, extra={}) => ({mode, sessionId:mode, now:110, seed:37, ...extra});
const reload = practice => {
 const restored = recover(JSON.parse(JSON.stringify(practice.snapshot())));
 assert.equal(restored.warning, null);
 return restored.practice;
};
const correct = practice => {
 const q = generate(practice.session.pending);
 // De uitvoercontrole test hier de route. Losse generatoren hebben eigen orakels.
 return practice.session.mode === 'diagnostic' ? q.answer.value : oracle(q);
};
const submit = (practice, answer) => practice.submit(practice.question().questionId, answer, 120 + practice.session.results.length);

for (const succeeds of [true,false]) {
 test(`starttoets bewaart ${succeeds ? '10 zelfstandige juiste' : '14 onjuiste'} antwoorden zonder munten of promotie`, () => {
  let practice = new LearningPractice();
  practice.start(opts('diagnostic'));
  assert.throws(() => submit(practice,'  '), /Vul eerst/);
  const initial = practice.question();
  const planner = structuredClone(practice.learner.planner);
  practice = reload(practice);
  assert.deepEqual(practice.question(), initial);
  for (let i=0; practice.session.status==='active'; i++) {
   if (i===3) practice = reload(practice);
   practice.next();
   const row = submit(practice, succeeds ? correct(practice) : 'onjuist');
   assert.equal(row.correct, succeeds);
   assert.deepEqual(practice.submit(row.questionId, 'ander antwoord'), row);
   assert.ok(i<14);
  }
  practice = reload(practice);
  const summary = practice.summary();
  assert.equal(summary.results.length, succeeds ? 10 : 14);
  assert.equal(summary.status, 'completed');
  assert.deepEqual(practice.learner.planner, planner);
  assert.deepEqual(practice.learner.firstMastery, {});
  assert.ok(Object.values(practice.learner.skills).every(state => state.tier===1 && !state.mastered && !state.history.length));
  assert.equal(progressReport(practice.learner).domains.reduce((count,row)=>count+row.investigated,0), 7);
  assert.throws(() => reward(newGame(), summary), /Ongeldig/);
 });
}

test('starttoets met hulp en stoppen bewaart alleen ingediende observaties', () => {
 let practice = new LearningPractice();
 practice.start(opts('diagnostic'));
 const questionId = practice.question().questionId;
 practice.hint();
 practice = reload(practice);
 const result = submit(practice, correct(practice));
 assert.equal(result.helped, true);
 assert.throws(() => practice.retry({questionId}, 'antwoord'), /eerste antwoord/);
 practice.next();
 practice.abort();
 practice = reload(practice);
 const summary = practice.summary();
 assert.equal(summary.status, 'aborted');
 assert.equal(summary.results.length, 1);
 assert.equal(progressReport(practice.learner).domains[0].practice, 1);
});

test('slim herhalen wisselt vaardigheden af en de muntontvanger telt een verbetering niet mee', () => {
 let practice = new LearningPractice();
 assert.throws(() => practice.start(opts('repeat')), /nog geen/);
 practice.start(opts('adaptive', {skillIds:['a.mul','b.recognize']}));
 submit(practice,'onjuist');
 practice.next();
 submit(practice,'onjuist');
 practice.abort();
 assert.deepEqual(new Set(repetitionSkills(practice.learner)), new Set(['a.mul','b.recognize']));
 const first = practice.start(opts('repeat'));
 const improvement = correct(practice);
 const missed = submit(practice,'onjuist');
 assert.equal(practice.retry(first,improvement).correct,true);
 practice = reload(practice);
 assert.equal(practice.session.improvements.length,1);
 assert.equal(practice.learner.skills[first.skillId].history.at(-1).correct,false);
 const second = practice.next();
 assert.notEqual(second.skillId,first.skillId);
 while (practice.session.status==='active') {
  practice.next();
  assert.equal(submit(practice, correct(practice)).correct,true);
 }
 const summary = validateSummary(reload(practice).summary());
 assert.equal(summary.results.length,10);
 assert.equal(summary.results.filter(row => row.correct).length,9);
 assert.equal(summary.results[0].questionId,missed.questionId);
 assert.equal(summary.allTenCorrect,false);
 const game = newGame(), receipt = reward(game,summary);
 assert.equal(receipt.total,23);
 assert.equal(game.earnedCoins,23);
 assert.throws(() => reward(game,summary), /al beloond/);
 assert.equal(game.receipts.length,1);
 assert.ok(Object.values(practice.learner.skills).every(state => !state.mastered));
});

test('oude sessie zonder nieuwe observatievelden hervat met dezelfde vraag en voortgang', () => {
 const old = new Practice();
 old.start(opts('lesson', {skillIds:['a.mul']}));
 old.submit(old.question().questionId, 'onjuist', 120);
 const expected = old.next(130);
 const saved = old.snapshot();
 delete saved.session.generatorVersion;
 delete saved.session.identityVersion;
 delete saved.session.improvements;
 const restored = recover(saved);
 assert.equal(restored.warning,null);
 assert.deepEqual(restored.practice.question(), expected);
 assert.equal(restored.practice.learner.skills['a.mul'].history.length,1);
});

test('Slim herhalen kiest eerst een onopgeloste fout en keert na twee verschillende treffers naar de andere vaardigheid', () => {
 const observation = (at, extra = {}) => ({at, tier:2, correct:true, helped:false, ...extra});
 const failed = at => observation(at, {correct:false});
 const solved = [failed(1),
  observation(2, {contentKey:'andere-opgave-1', coverageKey:'vorm-1'}),
  observation(3, {contentKey:'andere-opgave-2', coverageKey:'vorm-2'})];
 const learner = {skills:{
  'a.mul': {history:[failed(1), failed(2), observation(3, {tier:1})]},
  'b.recognize': {history:[observation(2, {helped:true})]},
 }};
 const selected = ['b.recognize', 'a.mul'];
 assert.deepEqual(repetitionSkills(learner, selected), ['a.mul', 'b.recognize']);
 assert.deepEqual(repetitionChoices(learner, selected, [{skillId:'a.mul'}]), ['b.recognize']);
 learner.skills['a.mul'].history = solved;
 assert.deepEqual(repetitionChoices(learner, selected, [{skillId:'b.recognize'}]), ['b.recognize']);
 assert.deepEqual(learner.skills['a.mul'].history, solved);
});

test('Slim herhalen zoekt nieuwe inhoud ook bij een vaste meetstructuur en hervat dezelfde opgave', () => {
 const skillId = 'rk.m.028';
 const practice = new LearningPractice();
 practice.start(opts('repeat', {mode:'adaptive', skillIds:[skillId]}));
 const initial = generate(practice.session.pending);
 practice.submit(initial.questionId, 'onjuist', 120);
 practice.abort();
 const historical = structuredClone(practice.learner.skills[skillId].history);
 practice.learner.skills[skillId].nextVariant = 0;
 const proposed = practice.start(opts('repeat', {sessionId:'herhaal-meten'}));
 assert.equal(proposed.variant, initial.variant);
 assert.notEqual(proposed.seed, initial.seed);
 assert.notEqual(generate(practice.session.pending).features.contentKey, initial.features.contentKey);
 assert.deepEqual(reload(practice).question(), proposed);
 assert.deepEqual(reload(practice).learner.skills[skillId].history, historical);
});
