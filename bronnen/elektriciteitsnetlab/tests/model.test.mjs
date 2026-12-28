import test from 'node:test';
import assert from 'node:assert/strict';
import {
  transformer, transport, threePhase, phaseInstant, charging, balancingDay, congestionDay,
  DAY_STEPS, STEP_HOURS,
} from '../../../site/natuurkunde/elektriciteitsnetlab/model.mjs';
import { defaults, modules } from '../../../site/natuurkunde/elektriciteitsnetlab/modules.mjs';
import { correctAnswer, makeQuestion } from '../../../site/natuurkunde/elektriciteitsnetlab/questions.mjs';

const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, `${a} ≠ ${b}`);

test('transformator: ideale spannings- en stroomverhouding en faseflux', () => {
  const ideal = transformer({ primary: 500, secondary: 100, voltage: 230, load: 46, losses: false });
  near(ideal.u2, 46);
  near(ideal.i2, 1);
  near(ideal.i1, 0.2);
  near(ideal.input, 46);
  near(ideal.flux * 2 * Math.PI * 50 * 500, Math.SQRT2 * 230);
});

test('transformator: nullast en energiebalans onder belasting', () => {
  const a = { primary: 500, secondary: 750, voltage: 230, load: 0, losses: true };
  const open = transformer(a);
  near(open.i2, 0);
  near(open.u2, 345);
  near(open.copperLoss, 0);
  near(open.input, 2);
  const loaded = transformer({ ...a, load: 30 });
  assert.ok(loaded.u2 < open.u2);
  near(loaded.copperLoss, loaded.i2 ** 2 * (0.4 + 0.8 * 1.5 ** 2));
  near(loaded.input - loaded.output, loaded.copperLoss + loaded.coreLoss);
  near(loaded.input, 230 * loaded.i1);
});

test('transport: dubbele spanning geeft kwart warmteverlies bij gelijke afname', () => {
  const a = { voltage: 110, power: 100, distance: 100, factor: 1 };
  const low = transport(a);
  const high = transport({ ...a, voltage: 220 });
  near(low.current / high.current, 2);
  near(low.loss / high.loss, 4);
  near(low.sendingVoltage, 110 + Math.sqrt(3) * low.current * 8 / 1000);
  near(low.supply, 100 + low.loss);
  const reactive = transport({ ...a, factor: 0.8 });
  near(reactive.current * 0.8, low.current);
  near(reactive.loss * 0.8 ** 2, low.loss);
});

test('driefasen: fasen sommeren tot nul, driehoek levert driemaal stervermogen', () => {
  for (let t = 0; t <= 20; t += 0.5) near(phaseInstant(t, 400).reduce((a, b) => a + b), 0);
  near(phaseInstant(5, 400)[0], phaseInstant(5 + 20 / 3, 400)[1]);
  const a = { voltage: 400, resistance: 80 };
  const star = threePhase({ ...a, connection: 'ster' });
  const delta = threePhase({ ...a, connection: 'driehoek' });
  near(star.lineCurrent, star.windingCurrent);
  near(delta.lineCurrent, Math.sqrt(3) * delta.windingCurrent);
  near(delta.power, 3 * star.power);
});

test('laadpalen: gelijktijdigheid begrenst fase en rendement bepaalt laadtijd', () => {
  const a = { phases: 3, amps: 16, cars: 3, limit: 40, energy: 35, efficiency: 0.9 };
  const shared = charging(a);
  near(shared.requested, 11.04);
  near(shared.lineCurrent, 40);
  near(shared.total, 27.6);
  near(shared.perCar * shared.hours * a.efficiency, 35);
  near(charging({ ...a, phases: 1 }).total, 9.2);
  near(charging({ ...a, cars: 1 }).lineCurrent, 16);
});

test('netbalancering: kwartierbalans, begrensde voorraad, verliezen, import en export', () => {
  const a = { ...defaults(modules.netbalancering), exchange: 8, capacity: 20 };
  const day = balancingDay(a);
  assert.equal(day.length, DAY_STEPS);
  assert.ok(day.some(s => s.transfer > 0) && day.some(s => s.transfer < 0));
  assert.ok(day.some(s => s.residual > 0) && day.some(s => s.residual < 0));
  assert.ok(day.some(s => s.storage.stored === 0) && day.some(s => s.storage.stored === a.capacity));
  let stock = a.capacity / 2;
  for (const s of day) {
    near(s.production + s.transfer + s.storage.power + s.residual, s.load);
    near((s.storage.stored - stock) / STEP_HOURS + s.storage.power + s.storage.loss, 0);
    assert.ok(Math.abs(s.transfer) <= a.exchange && Math.abs(s.storage.power) <= 25);
    assert.ok(s.storage.loss >= 0);
    stock = s.storage.stored;
  }
  assert.ok(balancingDay({ ...a, response: 0 }).every(s => s.storage.power === 0));
  assert.ok(balancingDay({ ...a, capacity: 0 }).every(s => s.storage.power === 0 && s.storage.stored === 0));
});

test('netcongestie: slim laden verlaagt piek en registreert ongeleverde energie', () => {
  const a = defaults(modules.netcongestie);
  const direct = congestionDay(a);
  const smart = congestionDay({ ...a, smart: true });
  assert.ok(smart.peak < direct.peak);
  near(smart.overloadHours, 0);
  near(smart.remaining, 0);
  const squeezed = congestionDay({ ...a, homes: 160, pumps: 160, cars: 80, limit: 160, smart: true });
  assert.ok(squeezed.remaining > 0);
  near(squeezed.remaining + squeezed.samples.reduce((sum, s) => sum + s.carPower * STEP_HOURS, 0), 80 * 24);
  for (const [i, s] of smart.samples.entries()) {
    if (i < 20 || i >= 76) near(s.carPower, 0);
  }
});

test('netcongestie: teruglevering telt ook en lokale opslag bewaart energie met verlies', () => {
  const a = { ...defaults(modules.netcongestie), homes: 40, solar: 160, pumps: 0, capacity: 80, limit: 160 };
  const day = congestionDay(a);
  assert.ok(day.samples[0].grid < 0 && day.samples[0].current > a.limit);
  assert.ok(day.samples[0].storage.stored > 0);
  assert.ok(day.samples.some(s => s.storage.power > 0));
  let stock = 0;
  for (const s of day.samples) {
    near(s.grid, s.housePower + s.heat + s.carPower - s.sun - s.storage.power);
    near((s.storage.stored - stock) / STEP_HOURS + s.storage.power + s.storage.loss, 0);
    assert.ok(s.storage.stored >= 0 && s.storage.stored <= a.capacity);
    stock = s.storage.stored;
  }
});

test('alle gegenereerde oefenvragen hebben een eindig, controleerbaar antwoord', () => {
  for (const id of Object.keys(modules)) {
    for (const level of ['vmbo', 'mbo', 'hbo']) {
      const tasks = Array.from({ length: 6 }, (_, index) => makeQuestion(id, level, index));
      assert.equal(new Set(tasks.map(q => q.given)).size, 6);
      for (const q of tasks) {
        assert.ok(Number.isFinite(q.answer));
        assert.ok(correctAnswer(q.answer.toFixed(2).replace('.', ','), q.answer), q.given);
        assert.ok(!correctAnswer('', q.answer));
        assert.ok(!correctAnswer('x', q.answer));
        assert.ok(!correctAnswer(String(q.answer + 1), q.answer));
      }
    }
  }
  assert.ok(correctAnswer('3 600,5', 3600.5));
});

test('beeld volgt het model: elektronen, warmte, generator en frequentiemeter', async () => {
  const v = await import('../../../site/natuurkunde/elektriciteitsnetlab/visuals.js');
  const m = await import('../../../site/natuurkunde/elektriciteitsnetlab/model.js');
  const lijn = voltage => m.transport({ voltage, power: 100, distance: 100, factor: 1 });
  const laag = lijn(110), hoog = lijn(380);
  assert.ok(Math.abs(v.swing(laag.current) / v.swing(hoog.current) - 380 / 110) < 1e-9);
  assert.ok(v.heatWaves(laag.loss) > v.heatWaves(hoog.loss) && v.heatGlow(laag.loss) > v.heatGlow(hoog.loss));
  // Een spoel onder hoek a krijgt spanning evenredig met sin(stand van de magneet − a).
  for (const ms of [0, 3, 7.5, 16]) {
    const top = 400 * Math.SQRT2 / m.ROOT3;
    m.phaseInstant(ms, 400).forEach((u, i) =>
      assert.ok(Math.abs(u - top * Math.sin((v.rotorAngle(ms) - 120 * i) * Math.PI / 180)) < 1e-6));
    for (const connection of ['ster', 'driehoek']) {
      const som = v.branchCurrents({ time: ms, voltage: 400, connection, resistance: 40 }).reduce((a, b) => a + b, 0);
      assert.ok(Math.abs(som) < 1e-9);
    }
  }
  assert.ok(v.dial({ residual: 5, load: 100 }) < 0 && v.dial({ residual: -5, load: 100 }) > 0);
  assert.equal(v.dial({ residual: 0, load: 100 }), 0);
});
