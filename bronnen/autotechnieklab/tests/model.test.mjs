import test from 'node:test';
import assert from 'node:assert/strict';
import {
  absRun, axleRun, brakeDemo, brakeMechanism, espRun, linkage, sampleStep,
  steeringRun, stoppingComparison, surfaces, suspensionRun, tireGrip,
} from '../../../site/techniek/autotechnieklab/model.mjs';
import { lessons, settingsFor } from '../../../site/techniek/autotechnieklab/lessen.mjs';
import { graphs, readings, simulation, spatialContext } from '../../../site/techniek/autotechnieklab/meting.mjs';
import { draw } from '../../../site/techniek/autotechnieklab/beeld.mjs';
import { makeRound, roundLength } from '../../../site/techniek/autotechnieklab/vragen.mjs';

const near = (a, b, delta = 1e-8) => assert.ok(Math.abs(a - b) <= delta, `${a} ≠ ${b}`);
const max = (rows, key) => Math.max(...rows.map(s => Math.abs(s[key])));

test('schijfrem gebruikt F = pA, twee gelijke blokken en de effectieve straal', () => {
  const low = brakeMechanism('schijfrem', 20, 40, 0.35);
  const high = brakeMechanism('schijfrem', 40, 40, 0.35);
  near(low.pistonForce, 800 * Math.PI);
  near(low.normal, low.pistonForce * 2);
  near(low.torque, 0.35 * low.normal * 0.12);
  near(high.torque, 2 * low.torque);
  near(brakeMechanism('schijfrem', 20, 20, 0.35).pistonForce, low.pistonForce / 4);
  const noPedal = brakeDemo('schijfrem', { pressure: 0, diameter: 48, friction: 0.35 });
  assert.ok(noPedal.every(s => s.bar === 0 && s.omega === 19 && s.torque === 0));
  const run = brakeDemo('schijfrem', settingsFor(lessons.schijfrem));
  assert.equal(run[50].omega, 0);
  assert.ok(run.at(-1).omega > 0 && run.at(-1).bar === 0);
});

test('trommelrem bekrachtigt de oplopende schoen bij dezelfde zuigerkracht', () => {
  const loose = brakeMechanism('trommelrem', 65, 26, 0.15);
  const grippy = brakeMechanism('trommelrem', 65, 26, 0.55);
  assert.ok(loose.trailing < loose.pistonForce && loose.leading > loose.pistonForce);
  assert.ok(grippy.leading > loose.leading && grippy.trailing < loose.trailing);
  near(grippy.normal, grippy.leading + grippy.trailing);
  assert.equal(brakeMechanism('trommelrem', 0, 60, 0.55).torque, 0);
});

test('ABS wisselt drukfasen; de remwegvolgorde hangt van de ondergrond af', () => {
  const run = surface => stoppingComparison({ surface, speed: 80, pedal: 100 });
  const wet = run('nat');
  const gravel = run('grind');
  assert.ok(wet.at(-1).on.x < wet.at(-1).off.x);
  assert.ok(gravel.at(-1).on.x > gravel.at(-1).off.x);
  assert.ok(wet.some(({ off }) => off.omega === 0 && off.v > 0));
  assert.ok(wet.some(({ on }) => on.v > 3 && on.valve === 'Afbouwen'));
  assert.ok(wet.some(({ on }) => on.valve === 'Vasthouden'));
  assert.ok(wet.some(({ on }, i) => i && on.valve === 'Afbouwen' && on.bar < wet[i - 1].on.bar));
  assert.ok(wet.some(({ on }, i) => i && on.valve === 'Opbouwen' && on.bar > wet[i - 1].on.bar));
  for (const surface of Object.values(surfaces)) {
    assert.equal(tireGrip(0, surface), 0);
    near(tireGrip(surface.peakSlip, surface), surface.peak);
    near(tireGrip(1, surface), surface.locked);
  }
  const gentle = stoppingComparison({ surface: 'droog', speed: 25, pedal: 10 });
  assert.ok(gentle.every(({ on, off }) => on.bar === off.bar && on.x === off.x));
});

test('ABS blijft begrensd bij lang en glad remmen en kan starten vanuit stilstand', () => {
  for (const surface of Object.keys(surfaces)) {
    const run = stoppingComparison({ surface, speed: 100, pedal: 100 });
    for (const key of ['on', 'off']) {
      assert.ok(run.at(-1)[key].stopTime > 0);
      assert.equal(run.at(-1)[key].slip, 0);
      assert.equal(run[0][key].slip, 0);
      assert.ok(run.every((s, i) => {
        const { v, x, slip, omega, bar } = s[key];
        return v >= 0 && slip >= 0 && slip <= 1 && omega >= 0 && bar >= 0 && bar <= 110 &&
          (!i || (v <= run[i - 1][key].v && x >= run[i - 1][key].x));
      }));
    }
  }
  assert.ok(absRun({ speed: 0, surface: 'nat', pedal: 100 }, true).every(s => s.x === 0 && s.slip === 0));
  const noBrake = absRun({ speed: 36, surface: 'nat', pedal: 0 }, false);
  near(noBrake.at(-1).x, 420, 1e-6);
  assert.equal(noBrake.at(-1).stopTime, null);
});

test('ESP remt binnen achter bij onderstuur en buiten voor bij overstuur', () => {
  const base = settingsFor(lessons.esp);
  const sample = Math.round(1.9 / sampleStep);
  for (const [balance, leftWheel, rightWheel] of [
    ['onderstuur', 'linksachter', 'rechtsachter'], ['overstuur', 'rechtsvoor', 'linksvoor'],
  ]) {
    const params = { ...base, balance };
    const left = espRun(params, true);
    const right = espRun({ ...params, steer: -params.steer }, true);
    const off = espRun(params, false);
    assert.equal(left[sample].wheel, leftWheel);
    assert.equal(right[sample].wheel, rightWheel);
    const sign = balance === 'onderstuur' ? -1 : 1;
    assert.ok(sign * (off[sample].yaw - off[sample].desired) > 0);
    assert.ok(Math.abs(left[sample].yaw - left[sample].target) < Math.abs(off[sample].yaw - off[sample].target));
    assert.ok(off.every(s => s.brake === 0 && s.wheel === ''));
    near(left[sample].yaw, -right[sample].yaw);
    near(left[sample].y, -right[sample].y);
  }
  assert.ok(espRun({ ...base, steer: 0 }, true).every(s => s.y === 0 && s.brake === 0 && s.yaw === 0));
});

test('stuurhulp verdeelt dezelfde tandheugelkracht en de richting keert om', () => {
  const settings = { speed: 0, load: 3500, assist: 100 };
  const without = steeringRun({ ...settings, type: 'uit' });
  for (const type of ['hydraulisch', 'elektrisch']) {
    const run = steeringRun({ ...settings, type });
    run.forEach((s, i) => {
      near(s.demand, s.driver + s.help);
      near(s.position, without[i].position);
      assert.ok(s.handTorque <= without[i].handTorque);
    });
    const plus = run[62];
    assert.ok(plus.position > 0 && run[187].position < 0);
    if (type === 'hydraulisch') near(plus.bar * 1e5 * 0.00055, plus.help);
    else near(plus.current * 65, plus.help);
    const fast = steeringRun({ ...settings, speed: 120, type });
    assert.ok(max(fast, 'help') < max(run, 'help'));
    assert.ok(steeringRun({ ...settings, type, assist: 0 }).every(s => s.help === 0));
  }
});

test('kwartauto veert op vlakke weg niet en demping vermindert natrillen', () => {
  const base = settingsFor(lessons.vering);
  assert.ok(suspensionRun({ ...base, profile: 'vlak' }).every(s => s.body === 0 && s.wheel === 0));
  const damping = (damping, spring = base.spring) => suspensionRun({ ...base, spring, damping });
  assert.ok(max(damping(1400).slice(200), 'body') < max(damping(0).slice(200), 'body') * 0.1);
  assert.ok(damping(1000, 36)[0].naturalHz > damping(1000, 18)[0].naturalHz);
  const wave = frequency => suspensionRun({ ...base, profile: 'golvend', height: 20, damping: 300, frequency }).slice(200);
  assert.ok(max(wave(1.3), 'body') > 2 * max(wave(3.2), 'body'));
});

test('draagarmen behouden hun lengte en symmetrie bij beide wielen omhoog', () => {
  for (const geometry of ['kort', 'parallel']) {
    for (const travel of [-0.1, 0, 0.1]) {
      const { lower, upper, topPivot, lowPivot, camber } = linkage(travel, geometry);
      near(Math.hypot(lower.x - lowPivot.x, lower.z - lowPivot.z), 0.34);
      near(Math.hypot(upper.x - topPivot.x, upper.z - topPivot.z), 0.76 - topPivot.x);
      near(Math.hypot(upper.x - lower.x, upper.z - lower.z), 0.25);
      if (geometry === 'parallel') near(camber, 0);
    }
  }
  assert.ok(linkage(0.09, 'kort').camber < 0);
  const base = settingsFor(lessons.ophanging);
  const both = axleRun({ ...base, side: 'beide' });
  assert.ok(both.every(s => s.roll === 0 && s.leftCamber === s.rightCamber));
  const left = axleRun({ ...base, side: 'links' })[36];
  const right = axleRun({ ...base, side: 'rechts' })[36];
  near(left.roll, -right.roll);
  near(left.leftCamber, right.rightCamber);
  const fixed = axleRun({ ...base, coupling: 0 })[36];
  assert.ok(fixed.rightCamber < 0);
  assert.equal(fixed.roll, 0);
});

test('grensstanden leveren eindige waarden en tekengeometrie voor alle modules', () => {
  for (const [id, lesson] of Object.entries(lessons)) {
    const standard = settingsFor(lesson);
    const sets = [standard, ...lesson.presets.map(([, p]) => ({ ...standard, ...p }))];
    for (const end of ['min', 'max']) {
      sets.push(Object.fromEntries(lesson.controls.map(input => [input.key,
        input.entries ? input.entries.at(end === 'min' ? 0 : -1)[0] : input[end]])));
    }
    for (const settings of sets) {
      const frames = simulation(id, settings);
      const view = spatialContext(id, frames);
      const values = graphs[id].flatMap(graph => graph.lines);
      frames.forEach((frame, i) => {
        assert.ok(values.every(series => Number.isFinite(series.value(frame))), id);
        if (i % 31 === 0 || i === frames.length - 1) {
          assert.doesNotMatch(draw(id, frame, { ...view, index: i }), /NaN|Infinity|height="-|width="-/, id);
          assert.ok(readings(id, frame).every(([, v]) => typeof v === 'string' || Number.isFinite(v)), id);
        }
      });
    }
  }
});

test('iedere oefenronde telt zes vragen met precies één antwoord', () => {
  for (const key of Object.keys(lessons)) {
    for (const seed of [0, 0.24, 0.74, 0.99]) {
      const questions = makeRound(key, () => seed);
      assert.equal(questions.length, roundLength);
      assert.equal(new Set(questions.map(q => q.prompt)).size, roundLength);
      for (const q of questions) {
        assert.equal(new Set(q.choices).size, q.choices.length);
        assert.equal(q.choices.filter(c => c === q.correct).length, 1);
        assert.ok(q.hint && q.feedback);
      }
    }
  }
});

test('gewichtsverplaatsing: totaal blijft gelijk, krachten en momenten kloppen', async () => {
  const { wheelLoads, loadRun, gripLimit, auto } = await import('../../../site/techniek/autotechnieklab/model.mjs');
  const basis = { manoeuvre: 'remmen', speed: 72, demand: 5, surface: 'droog', height: 60, mass: 1300, reaction: 1 };
  const g = 9.81, dicht = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) <= e, `${a} ≠ ${b}`);
  for (const manoeuvre of ['remmen', 'optrekken', 'bocht']) for (const surface of ['droog', 'nat', 'ijs']) for (const height of [40, 100]) for (const f of loadRun({ ...basis, manoeuvre, surface, height, demand: 10 })) {
    dicht(f.front + f.rear, 1300 * g, 1e-6); dicht(f.left + f.right, 1300 * g, 1e-6);
    assert.ok(Math.min(f.front, f.rear, f.left, f.right) >= -1e-6 && f.used <= 100 + 1e-9);
    // de aangedreven vooras levert nooit meer dan zijn eigen grip
    if (f.ax > 0) assert.ok(f.mass * f.ax <= f.mu * f.front + 1e-6);
  }
  dicht(wheelLoads(basis, -5, 0).front - wheelLoads(basis, 0, 0).front, 1300 * 5 * .6 / auto.wielbasis);
  const eind = s => loadRun({ ...basis, ...s }).at(-1);
  dicht(eind({}).x, 20 * 1 + 400 / 10, 1e-6);                                   // v·t + v²/(2a)
  dicht(eind({ speed: 144 }).brakeDistance / eind({}).brakeDistance, 4);
  dicht(eind({ speed: 144 }).reactionDistance / eind({}).reactionDistance, 2);
  dicht(eind({ mass: 2500, demand: 10 }).x, eind({ demand: 10 }).x);              // massa valt weg
  assert.ok(eind({ surface: 'ijs', demand: 10 }).x > eind({ surface: 'nat', demand: 10 }).x);
  dicht(gripLimit({ ...basis, manoeuvre: 'bocht', height: 100 }), g * 1.54 / 2);   // kantelen vóór glijden
  assert.ok(loadRun({ ...basis, manoeuvre: 'bocht', height: 100, demand: 10 }).at(-1).left < 1e-6);
});

test('elk aanklikbaar onderdeel heeft uitleg en staat in beeld', async () => {
  const { lessons, settingsFor } = await import('../../../site/techniek/autotechnieklab/lessen.mjs');
  const { simulation, spatialContext } = await import('../../../site/techniek/autotechnieklab/meting.mjs');
  const { onderdelenOp, viewBox } = await import('../../../site/techniek/autotechnieklab/beeld.mjs');
  const { onderdelen } = await import('../../../site/techniek/autotechnieklab/onderdelen.js');
  for (const id of Object.keys(lessons)) {
    const gezien = new Set(), [, , b, h] = viewBox(id).split(' ').map(Number);
    for (const [, extra] of [['', {}], ...lessons[id].presets]) {
      const frames = simulation(id, { ...settingsFor(lessons[id]), ...extra }), context = spatialContext(id, frames);
      for (let i = 0; i < frames.length; i += 20) for (const p of onderdelenOp(id, frames[i], { ...context, index: i })) {
        gezien.add(p.naam); assert.ok(p.x >= 0 && p.x <= b && p.y >= 0 && p.y <= h, `${id}: ${p.naam} op ${p.x}, ${p.y}`);
      }
    }
    assert.deepEqual([...gezien].sort(), Object.keys(onderdelen[id]).sort(), id);
  }
});
