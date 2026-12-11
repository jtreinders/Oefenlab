import test from 'node:test';
import assert from 'node:assert/strict';
import { CP, STEP, initial, models } from '../../../site/techniek/installatietechnieklab/model.js';
import { modules, questions } from '../../../site/techniek/installatietechnieklab/lessen.js';
import { energie, toestel } from '../../../site/techniek/warmtepomplab/kern.js';

const close = (actual, expected, tolerance = 1e-8) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} ≈ ${expected}`);
const params = (id, patch = {}) => ({ ...modules[id].defaults, ...patch });
const measure = (id, patch, fault, state) => {
  const p = params(id, patch);
  return models[id](p, state ?? initial(id, p), STEP, fault);
};

test('cv: water, radiator en kamer sluiten energetisch; hoge retour voorkomt condensatie', () => {
  const m = measure('cv');
  close(CP * m.flow * (m.supply - m.ret), m.heat);
  close((m.next.room - m.room) * 850 / STEP, m.heat - m.loss);
  assert.ok(m.room < m.ret && m.ret < m.supply);
  const low = measure('cv', { supply: 45 });
  const high = measure('cv', { flow: 0.32, supply: 75 });
  const conventional = measure('cv', { hr: false });
  assert.equal(low.condensing, true);
  assert.equal(high.condensing, false);
  assert.equal(conventional.condensing, false);
  assert.ok(m.gas < conventional.gas);
  close(m.heat, conventional.heat);
});

test('cv: hysterese, gesloten kraan en verminderde pompcapaciteit', () => {
  const off = measure('cv', { target: 18 }, '', { room: 18, on: false });
  const on = measure('cv', { target: 18 }, '', { room: 18, on: true });
  assert.equal(off.flow, 0);
  assert.ok(on.flow > 0);
  const obstructed = measure('cv', { valve: 0 });
  assert.equal(obstructed.flow, 0);
  assert.equal(obstructed.heat, 0);
  const faulty = measure('cv', {}, 'pump');
  close(faulty.flow, on.flow / 4);
  assert.ok(faulty.heat < on.heat);
});

test('wisselaars: energiebehoud, profielrichting, effectiviteit en lijn bij gelijke C', () => {
  const p = params('wisselaar');
  for (const kind of ['parallel', 'counter', 'plate']) {
    const m = measure('wisselaar', { kind });
    close(CP * p.hotFlow * (p.hot - m.hotOut), m.heat);
    close(CP * p.coldFlow * (m.coldOut - p.cold), m.heat);
    assert.ok(m.effect > 0 && m.effect < 100);
    assert.ok(m.profile.every(({ hot, cold }) => hot >= cold));
    close(m.profile[0].hot, p.hot);
    close(m.profile.at(-1).hot, m.hotOut);
    close(m.profile[0].cold, kind === 'parallel' ? p.cold : m.coldOut);
    close(m.profile.at(-1).cold, kind === 'parallel' ? m.coldOut : p.cold);
  }
  const equal = measure('wisselaar', { kind: 'counter', coldFlow: p.hotFlow });
  close(equal.effect, 100 * equal.ntu / (1 + equal.ntu));
  close(equal.profile[8].hot, (p.hot + equal.hotOut) / 2);
  assert.ok(measure('wisselaar', { kind: 'plate' }).heat > measure('wisselaar', { kind: 'counter' }).heat);
  assert.ok(measure('wisselaar', { kind: 'counter' }).heat > measure('wisselaar').heat);
  assert.ok(measure('wisselaar', {}, 'fouling').heat < measure('wisselaar').heat);
});

test('warmtenet: verlies in beide leidingen, warmtetekort en isolatiestoring', () => {
  const p = params('warmtenet');
  const m = measure('warmtenet');
  close(m.sourceHeat, m.delivered + m.loss);
  close(m.loss, p.flow * CP * (p.source - m.arrival + m.remoteReturn - m.sourceReturn));
  close(m.profile[0].supply, p.source);
  close(m.profile.at(-1).supply, m.arrival);
  close(m.profile[0].return, m.sourceReturn);
  close(m.profile.at(-1).return, m.remoteReturn);
  assert.ok(m.loss > 0 && m.delivered > 0);
  assert.ok(measure('warmtenet', { length: 4 }).arrival < m.arrival);
  assert.ok(measure('warmtenet', {}, 'insulation').arrival < m.arrival);
  assert.ok(measure('warmtenet', { source: 50, flow: 0.25, demand: 120 }).shortage > 0);
  close(measure('warmtenet', { loss: 0 }).loss, 0);
});

test('zonneboiler: collector- en vatbalans, donker, stilstand en thermische massa', () => {
  const p = params('zonneboiler');
  const m = measure('zonneboiler');
  assert.ok(m.collector > m.ret && m.ret > m.tank);
  close(m.absorbed - 0.006 * p.area * (m.collector - p.outside), m.collected);
  close(CP * m.flow * (m.collector - m.ret), m.collected);
  close((m.next.tank - m.tank) * CP * p.volume / STEP, m.collected - m.standingLoss - m.draw);
  const half = measure('zonneboiler', { volume: p.volume / 2 });
  close(half.next.tank - half.tank, 2 * (m.next.tank - m.tank));
  const night = measure('zonneboiler', { sun: 0 });
  assert.equal(night.flow, 0);
  assert.equal(night.collected, 0);
  assert.ok(night.next.tank < night.tank);
  const stalled = measure('zonneboiler', {}, 'circulation');
  assert.equal(stalled.flow, 0);
  assert.ok(stalled.collector > m.collector);
  assert.equal(measure('zonneboiler', { sun: 1000 }, '', { tank: 81, on: true }).flow, 0);
});

test('airco: hergebruik Carnotmodel, energiebalans en warmere buitenwisselaar bij storingsproef', () => {
  const p = params('airco');
  const m = measure('airco');
  const existing = energie(toestel('airco'), m.room, p.outside, p.power);
  close(m.heatIn, 0.3 * existing.Qkoud);
  close(m.heatOut, m.heatIn + m.power);
  close((m.next.room - m.room) * 540 / STEP, m.load - m.heatIn);
  assert.ok(measure('airco', { outside: 42 }).cop < m.cop);
  const faulty = measure('airco', {}, 'airflow');
  assert.ok(faulty.heatIn < m.heatIn && faulty.condenser > m.condenser);
  close(faulty.power, m.power);
  const stopped = measure('airco', { target: 28 });
  assert.equal(stopped.power, 0);
  assert.equal(stopped.heatOut, 0);
});

test('alle instelgrenzen leveren eindige meetwaarden, ook met storing', () => {
  for (const [id, module] of Object.entries(modules)) {
    const edges = module.controls.reduce((cases, control) => cases.flatMap(p => (
      control.options?.map(([value]) => value) ?? [control.min, control.max]
    ).map(value => ({ ...p, [control.key]: value }))), [{}]);
    for (const p of edges) {
      for (const fault of ['', module.fault.id]) {
        let state = initial(id, p);
        for (let i = 0; i < 10; i++) {
          const m = models[id](p, state, STEP, fault);
          assert.ok(module.meters.every(({ key }) => Number.isFinite(m[key])), `${id} ${JSON.stringify(p)}`);
          state = m.next;
        }
      }
    }
  }
});

test('oefenrondes hebben zes vragen, diagnose en geldige afleiders', () => {
  for (const module of Object.values(modules)) {
    for (let variant = 1; variant <= 5; variant++) {
      const round = questions(module, variant);
      assert.equal(round.length, 6);
      assert.equal(round.filter(q => q.diagnosis).length, 1);
      assert.ok(round.every(q => q.prompt && q.hint && q.why && (q.wrong ? !q.wrong.includes(q.good) : Number.isFinite(q.good))));
    }
  }
});
