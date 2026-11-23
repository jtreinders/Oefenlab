import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TOPICS, makeQuestion, checkAnswer, evaluate, saveResult, roundSchedule, number } from '../../../site/aardrijkskunde/bevolkingslab/questions.mjs';
import { LESSONS } from '../../../site/aardrijkskunde/bevolkingslab/lessons.mjs';

const answerFor = ({ topic, type, context: c }) => {
  const percentage = (x, y) => Math.round(1000 * x / y) / 10;
  const direction = change => change > 0 ? 0 : change < 0 ? 1 : 2;
  const natural = c.births - c.deaths;
  const migration = c.immigration - c.emigration;
  const end = c.start + c.births + c.immigration - c.deaths - c.emigration;
  const timeDifference = c.b.total - c.a.total;
  const data = [
    [c.men, c.women, c.men + c.women, Math.abs(c.men - c.women),
      c.advanced ? percentage(c.men + c.women, c.a.total) : direction(c.men - c.women)],
    [natural, c.deaths + c.draw, c.births + c.draw, direction(natural),
      c.advanced ? percentage(natural, c.start) : c.start + natural],
    [migration, c.emigration + c.draw, c.immigration + c.draw, direction(migration),
      c.advanced ? percentage(migration, c.start) : c.start + migration],
    [end - c.start, end, c.start, migration, c.advanced ? percentage(end - c.start, c.start) : 2],
    [percentage(c.a.ages[2], c.a.total), percentage(c.a.ages[0], c.a.total), 0, 1, c.advanced ? 1 : 0],
    [c.band * 5 + 2 + c.decade, 1, 150, c.births, c.advanced ? 1 : 0],
    [c.a.total, timeDifference, direction(timeDifference),
      c.advanced ? percentage(timeDifference, c.a.total) : c.b.year - c.a.year, 1],
    [0, 0, 0, 1, c.advanced ? 0 : 1]
  ];
  return data[topic][type];
};

test('2.560 vraaginstanties leveren geldige invoer, onafhankelijke antwoorden, hints en feedback', () => {
  let checked = 0;
  for (const level of ['vmbo', 'havo']) {
    const prompts = new Set();
    for (const topic of TOPICS.keys()) for (let type = 0; type < 5; type++) {
      for (let i = 0; i < 32; i++) {
        const seed = Math.imul(i + 1, 0x9e3779b1) + topic * 9817 + type * 179;
        const q = makeQuestion(topic, type, seed, level);
        prompts.add(q.prompt);
        assert.ok(q.hint.length > 10 && q.reason.length > 10);
        assert.doesNotMatch(q.prompt + q.hint + q.reason, /undefined|NaN|Infinity/);
        assert.equal(q.answer, answerFor(q), q.prompt);
        assert.ok(Number.isFinite(q.answer));
        if (q.options) {
          assert.ok(q.options.every(value => typeof value === 'string' && value.length));
          assert.equal(new Set(q.options).size, q.options.length);
          assert.ok(q.answer >= 0 && q.answer < q.options.length);
        }
        const good = q.options ? String(q.answer) : number(q.answer);
        const bad = q.options ? String((q.answer + 1) % q.options.length) : String(q.answer + 1);
        assert.deepEqual(checkAnswer(q, good), { valid: true, correct: true });
        assert.equal(evaluate(q, good).message, q.reason);
        const badResult = evaluate(q, bad);
        assert.deepEqual([badResult.correct, badResult.attempts], [false, 1]);
        assert.ok(badResult.message.includes(q.hint));
        assert.equal(evaluate(q, good, badResult.attempts).firstTime, false);
        assert.equal(evaluate(q, '', badResult.attempts).attempts, 1);
        checked++;
      }
    }
    assert.ok(prompts.size > 600);
  }
  assert.equal(checked, 2560);
});

test('Niveaus verschillen in rekenstappen en de ronde bevat elk vraagtype twee keer', () => {
  const vmbo = makeQuestion(3, 4, 97, 'vmbo');
  const havo = makeQuestion(3, 4, 97, 'havo');
  assert.ok(vmbo.options);
  assert.equal(havo.unit, '%');
  assert.equal(makeQuestion(5, 0, 42, 'havo').answer - makeQuestion(5, 0, 42, 'vmbo').answer, 5);
  for (let start = 0; start < 5; start++) {
    for (let type = 0; type < 5; type++) assert.equal(roundSchedule(start).filter(item => item === type).length, 2);
  }
});

test('Beheersing blijft behouden na een latere lagere score en niveaus tellen apart', () => {
  const results = count => Array.from({ length: 10 }, (_, index) => ({ firstTime: index < count }));
  const start = saveResult({}, 'vmbo-0', results(7));
  assert.deepEqual(start['vmbo-0'], { best: 7, mastered: false });
  const finished = saveResult(start, 'vmbo-0', results(8));
  assert.deepEqual(finished['vmbo-0'], { best: 8, mastered: true });
  const second = saveResult(finished, 'havo-0', results(4));
  assert.deepEqual(second['havo-0'], { best: 4, mastered: false });
  assert.deepEqual(saveResult(second, 'vmbo-0', results(5)), second);
});

test('Acht uitleganimaties hebben uitleg, resultaat en een geldig doeljaar', () => {
  assert.equal(LESSONS.length, 8);
  for (const step of LESSONS) {
    assert.ok(step.title && step.text && step.result);
    assert.ok(step.year > 0 && step.year <= 30);
  }
  assert.equal(LESSONS.filter(step => step.track).length, 1);
});
