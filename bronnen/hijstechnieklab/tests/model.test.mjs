import test from 'node:test';
import assert from 'node:assert/strict';
import { crane, hoist, winch, lift, G } from '../../../site/techniek/hijstechnieklab/model.mjs';
import { labs, makeTask, calculate, START_HEIGHT } from '../../../site/techniek/hijstechnieklab/content.mjs';

const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-8, `${actual} ≠ ${expected}`);

test('torenkraan: lastmoment, gecombineerde zwaartepunt en evenwicht van reacties', () => {
  const c = { mass: 2, reach: 10, ballast: 7 };
  const r = crane('tower', c);
  close(r.payloadMoment, 20 * G);
  close(r.center, (4.5 * 9 - 7 * 7 + 2 * 10) / (20 + 4.5 + 7 + 2));
  close(r.left + r.right, r.weight);
  close(r.halfSpan * (r.right - r.left), r.weight * r.center);
  close(2 * r.halfSpan * r.left, r.rightReserve);
  close(crane('tower', { ...c, reach: 20 }).payloadMoment, 2 * r.payloadMoment);
  assert.ok(crane('tower', { ...c, ballast: 9 }).rightReserve > r.rightReserve);
});

test('mobiele kraan: cosinus, stempelbreedte en overgang naar kantelen', () => {
  const c = { mass: 2.1, length: 24, angle: 30, span: 4.2 };
  const r = crane('mobile', c);
  close(r.reach, 12 * Math.sqrt(3));
  assert.ok(r.stable);
  const narrow = crane('mobile', { ...c, span: 3.2 });
  assert.ok(!narrow.stable && narrow.left < 0 && narrow.center > narrow.halfSpan);
  assert.ok(crane('mobile', { ...c, angle: 60 }).reach < r.reach);
});

test('virtuele lastgrens kiest de kleinste van de twee grenzen', () => {
  for (const [id, config] of [
    ['tower', { mass: 1, reach: 24, ballast: 2 }],
    ['tower', { mass: 1, reach: 24, ballast: 10 }],
    ['mobile', { mass: 1, length: 24, angle: 30, span: 3.2 }],
    ['mobile', { mass: 1, length: 24, angle: 30, span: 8 }],
  ]) {
    const r = crane(id, config);
    close(r.limit, Math.min(r.tippingMass, r.bendingMass));
    const at = crane(id, { ...config, mass: r.limit });
    if (r.limiting === 'Kantelen') close(at.rightReserve, 0);
    else close(at.payloadMoment, id === 'tower' ? 780 : 440);
    assert.ok(!crane(id, { ...config, mass: r.limit - 0.01 }).overloaded);
    assert.ok(crane(id, { ...config, mass: r.limit + 0.01 }).overloaded);
  }
});

test('takel: kabelweg groeit evenredig, ideaal blijft arbeid behouden', () => {
  for (let parts = 1; parts <= 6; parts++) {
    const c = { mass: 80, height: 1.2, parts, efficiency: 1 };
    const r = hoist(c);
    close(r.rope, 1.2 * parts);
    close(r.pull, 80 * G / parts);
    close(r.input, r.output);
    const losses = hoist({ ...c, efficiency: 0.75 });
    close(losses.input * 0.75, losses.output);
    close(losses.advantage, 0.75 * parts);
  }
});

test('lier: grotere laag vraagt koppel, meer reductie maakt hijsen mogelijk', () => {
  const c = { mass: 180, radius: 0.12, layer: 1, ratio: 10, rpm: 60, torque: 35, efficiency: 0.8, height: 0.7 };
  const r = winch(c);
  const outer = winch({ ...c, layer: 5 });
  close(r.drumTorque, c.mass * G * c.radius);
  close(r.power * c.efficiency, r.weight * r.speed);
  close(r.turns * 2 * Math.PI * r.effective, c.height);
  assert.ok(outer.speed > r.speed && outer.motorTorque > r.motorTorque && outer.maxPull < r.maxPull);
  assert.ok(!r.blocked && outer.blocked);
  assert.ok(!winch({ ...c, layer: 5, ratio: 18 }).blocked);
});

test('lift: stilstand, drie ritfasen, korte driehoeksrit en correcte eindposities', () => {
  const c = labs.lift.initial;
  assert.equal(lift(c, 1, 1).duration, 0);
  assert.equal(lift(c, 1, 1).height, 3);
  const r = lift(c, 0, 3);
  close(lift(c, 0, 3, r.duration / 2).velocity, c.speed);
  close(lift(c, 0, 3, r.duration).height, 9);
  close(lift(c, 3, 0, r.duration).height, 0);
  assert.ok(lift(c, 3, 0, r.duration / 2).velocity < 0);
  const short = lift({ ...c, speed: 3 }, 0, 1);
  close(short.peak, Math.sqrt(0.8 * 3));
  close(short.duration, 2 * short.peak / 0.8);
});

test('lift: energiebalans op elk moment, inclusief regeneratie en tegengesteld gewicht', () => {
  for (const drive of ['rack', 'traction']) for (const regen of [true, false]) {
    const c = { ...labs.lift.initial, drive, regen, mass: 300, counter: 1100 };
    for (const [from, to] of [[0, 3], [3, 0]]) {
      const result = lift(c, from, to);
      for (let i = 0; i <= 12; i++) {
        const r = lift(c, from, to, result.duration * i / 12);
        close(r.drawn - r.returned, r.potential + r.kinetic + r.heat);
        assert.ok(r.drawn >= 0 && r.returned >= 0 && r.heat >= 0);
      }
      const end = lift(c, from, to, 999);
      if (drive === 'traction') {
        close(end.potential, 0);
        assert.equal(end.returned > 0, regen);
      } else {
        close(end.potential, (600 + c.mass) * G * (to - from) * 3);
        assert.equal(end.returned, 0);
      }
    }
  }
  const returning = lift({ ...labs.lift.initial, mass: 450 }, 3, 0, 999);
  assert.ok(returning.returned > 0 && returning.potential < 0);
});

test('alle opdrachtvarianten zijn eindig of via het invoerbereik oplosbaar', () => {
  for (const [id, lab] of Object.entries(labs)) {
    for (let variant = 0; variant < 4; variant++) {
      for (let index = 0; index < 6; index++) {
        const task = makeTask(id, index, variant);
        const motion = { height: START_HEIGHT[id], from: 0, to: 0, elapsed: 0 };
        const r = calculate(id, task.settings, motion);
        assert.ok(lab.report(task.settings, r).every(m => typeof m.value === 'string' || Number.isFinite(m.value)));
        if (task.choices) {
          assert.ok(task.choices.includes(task.answer));
          continue;
        }
        if (!task.key) {
          assert.ok(Number.isFinite(task.answer));
          continue;
        }
        const field = lab.fields.find(f => f.key === task.key);
        const values = field.options?.map(([v]) => v) ?? Array.from(
          { length: Math.round((field.max - field.min) / field.step) + 1 },
          (_, i) => Number((field.min + i * field.step).toFixed(3)),
        );
        assert.ok(values.some(task.check), `${id}, ${index}, ${variant}`);
        assert.ok(!task.check(task.initial));
      }
    }
  }
});

test('Oefenen (#1423): eerst instellen, dan voorspellen, dan rekenen; voorspellingen kloppen met het model', () => {
  for (const id of Object.keys(labs)) {
    for (let variant = 0; variant < 4; variant++) {
      const soorten = [0, 1, 2, 3, 4, 5].map(i => { const t = makeTask(id, i, variant); return t.key ? 'stel' : t.choices ? 'voorspel' : 'reken'; });
      assert.equal(soorten[0], 'stel', `${id}: begint met instellen`);
      assert.equal(soorten[1], 'voorspel', `${id}: daarna voorspellen`);
      for (let i = 0; i < 6; i++) {
        const t = makeTask(id, i, variant), volgende = makeTask(id, i + 1, variant);
        if (i < 5) assert.ok(t.text !== volgende.text || t.answer !== volgende.answer, `${id}: twee keer dezelfde vraag na elkaar`);
        if (t.choices) {
          assert.equal(t.choices.filter(k => k === t.answer).length, 1);
          for (const k of t.choices.filter(k => k !== t.answer)) assert.ok(t.wrongs[k], `${id}: geen feedback bij ${k}`);
        }
        for (const s of t.tussen ?? []) assert.ok(Number.isFinite(s.answer) && s.tolerance > 0);
        for (const [w] of t.fouten ?? []) assert.ok(Math.abs(w - t.answer) > t.tolerance, `${id}: denkfout valt samen met het goede antwoord`);
      }
    }
  }
});
