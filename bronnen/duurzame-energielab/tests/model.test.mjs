import test from 'node:test';
import assert from 'node:assert/strict';
import { electrolysis, FARADAY, H2_LHV, INVERTER_LIMIT, solar, pv, storage, STORE, system, wind } from '../../../site/techniek/duurzame-energielab/model.mjs';
import { makeQuestion, modules } from '../../../site/techniek/duurzame-energielab/lessen.mjs';
import { lossData, reactions } from '../../../site/techniek/duurzame-energielab/beeld.mjs';

const near = (a, b, tol = 1e-8) => assert.ok(Math.abs(a - b) <= tol, `${a} ≠ ${b}`);
const panel = { sun: 1000, temperature: 25, shade: 0, area: 2, hours: 3 };
const array = { ...modules['pv-installaties'].defaults, ...panel };
const turbine = { speed: 6, diameter: 40, pitch: 0 };

test('Zonnepanelen: referentiepunten, schaduw, celtemperatuur en kWh', () => {
  const clean = solar(panel);
  near(clean.power, 420);
  near(clean.energy, 1.26);
  near(solar({ ...panel, shade: 50 }).power, 210);
  near(solar({ ...panel, temperature: 50 }).eta, 0.19005);
  near(solar({ ...panel, hours: 0 }).energy, 0);
  near(solar({ ...panel, sun: 0 }).power, 0);
  near(solar({ ...panel, shade: 100 }).power, 0);
  near(clean.power + clean.conversionLoss + clean.shadeLoss, clean.incident);
});
test('PV: serie en parallel hebben gelijke opbrengst bij identieke belichting', () => {
  const a = pv(array);
  const b = pv({ ...array, wiring: 'parallel' });
  near(a.open, b.open * 2);
  near(a.peak.x, b.peak.x * 2, 1e-4);
  near(a.peak.current * 2, b.peak.current, 1e-5);
  near(a.peak.power, b.peak.power, 1e-5);
  near(a.work.power, a.work.x * a.work.current);
  assert.ok(a.curve.every((point, i, points) => !i || point.current <= points[i - 1].current + 1e-8));
});
test('PV: twee lokale toppen, bypass, handmatig werkpunt en clipping', () => {
  const p = { ...array, shade: 65 };
  const enabled = pv(p);
  assert.ok(enabled.diode);
  assert.ok(enabled.peak.power > pv({ ...p, bypass: 'uit' }).peak.power);
  assert.ok(enabled.curve.filter((x, i, all) =>
    i && i < all.length - 1 && x.power > all[i - 1].power && x.power > all[i + 1].power).length >= 2);
  const poor = pv({ ...p, tracking: 'vast', voltage: 15 });
  assert.ok(poor.mismatch > 0);
  near(enabled.peak.power, poor.ac + poor.clipping + poor.inverterLoss + poor.mismatch);
  const cold = pv({ ...array, sun: 1200, temperature: -10 });
  near(cold.ac, INVERTER_LIMIT);
  assert.ok(cold.clipping > 0);
  near(pv({ ...p, sun: 0 }).ac, 0);
  near(pv({ ...p, shade: 100, bypass: 'uit' }).ac, 0);
  assert.ok(pv({ ...p, shade: 100, wiring: 'parallel', bypass: 'uit' }).ac > 0);
});
test('Wind: v³, rotoroppervlakte, bladhoek, omzetting en afschakeling', () => {
  const base = wind(turbine);
  near(wind({ ...turbine, speed: 12 }).power, base.power * 8);
  near(wind({ ...turbine, diameter: 80 }).power, base.power * 4);
  const turned = wind({ ...turbine, pitch: 60 });
  near(turned.power, base.power / 8);
  near(turned.efficiency, 0.44 * .125 * .92);
  const high = wind({ ...turbine, speed: 21 });
  near(high.power, high.rated);
  assert.ok(high.bladeAngle > base.bladeAngle);
  assert.ok(high.power < high.available);
  for (const speed of [0, 2.99, 25, 30]) {
    const stopped = wind({ ...turbine, speed });
    near(stopped.power, 0);
    near(stopped.rpm, 0);
  }
});
test('Elektrolyse: Faraday, reactieproducten, voeding en onderwaarde', () => {
  const r = electrolysis({ current: 100, hours: 2, faradaic: 100 });
  const mol = 20 * 100 * 7200 / (2 * FARADAY);
  near(r.hydrogen, mol * 0.002016);
  near(r.oxygen, mol / 2 * 0.031998);
  near(r.water, r.hydrogen + r.oxygen);
  near(r.hydrogenPower, r.hydrogenRate * H2_LHV);
  near(r.hydrogenPower + r.sourceLoss + r.stackLoss, r.input);
  assert.ok(r.eta > 0 && r.eta < 1);
  assert.equal(reactions.at(-1)[1], '2 H₂O → 2 H₂ + O₂');
  const idle = electrolysis({ current: 0, hours: 24, faradaic: 100 });
  near(idle.eta, 0);
  near(idle.hydrogen, 0);
});
test('Elektrolyse: ladingsefficiëntie wijzigt de productie, celspanning wijzigt het verbruik', () => {
  const r = electrolysis({ current: 60, hours: 2, faradaic: 100 });
  const lower = electrolysis({ current: 60, hours: 2, faradaic: 85 });
  near(lower.hydrogen, r.hydrogen * .85);
  near(lower.energy, r.energy);
  const higher = electrolysis({ current: 120, hours: 2, faradaic: 100 });
  near(higher.hydrogen, r.hydrogen * 2);
  assert.ok(higher.energy > r.energy * 2 && higher.eta < r.eta);
});
test('Opslag: vier gesloten energiebalansen en verschillende uitvoervormen', () => {
  for (const [technology, spec] of Object.entries(STORE)) {
    const values = { technology, input: 100, hours: 48, head: 50, temperatureLift: 35 };
    const r = storage(values);
    near(r.useful, 100 * spec.charge * spec.retention ** 2 * spec.discharge);
    near(r.useful + r.chargeLoss + r.idleLoss + r.dischargeLoss, 100);
    assert.ok(r.useful < storage({ ...values, hours: 24 }).useful);
    assert.equal(r.spec.output, technology === 'warmte' ? 'warmte' : 'elektriciteit');
    near(storage({ ...values, input: 0 }).eta, 0);
  }
});
test('Opslag: waterhoogte, warm water en gasmassa gebruiken de juiste eenheden', () => {
  const values = { input: 100, hours: 24, head: 50, temperatureLift: 40 };
  const pumped = storage({ ...values, technology: 'pomp' });
  const heat = storage({ ...values, technology: 'warmte' });
  const gas = storage({ ...values, technology: 'waterstof' });
  near(pumped.waterVolume * 1000 * 9.81 * 50 / 3.6e6, pumped.charged);
  near(heat.waterVolume * 1000 * 4186 * 40 / 3.6e6, heat.charged);
  near(gas.hydrogen * H2_LHV, gas.stored);
});
test('Etmaal: uur- en etmaalbalansen over alle profielen en opslagroutes', () => {
  const base = modules.energiesysteem.defaults;
  for (const day of ['helder', 'bewolkt', 'windstil']) {
    for (const technology of ['accu', 'waterstof', 'pomp']) {
      const r = system({ ...base, day, technology });
      assert.equal(r.rows.length, 24);
      r.rows.forEach(t => {
        near(t.generation + t.discharge + t.shortage, t.demand + t.charge + t.excess);
        near(t.before + t.charge, t.soc + t.discharge + t.idleLoss + t.conversionLoss);
        assert.ok(t.soc >= 0 && t.soc <= base.capacity && t.charge <= base.limit && t.discharge <= base.limit);
        assert.ok(!t.charge || !t.discharge);
      });
      near(r.total.generation + r.start,
        r.delivered + r.total.excess + r.end + r.total.idleLoss + r.total.conversionLoss);
    }
  }
});
test('Etmaal: lege of volle opslag, vermogen begrensd en uitsluitend terugleverbare uitvoer', () => {
  const base = modules.energiesysteem.defaults;
  const empty = system({ ...base, capacity: 0 });
  assert.ok(empty.total.excess > 0 && empty.total.shortage > 0);
  assert.ok(empty.rows.every(t => !t.charge && !t.discharge && !t.soc));
  const capped = system({ ...base, limit: 0.25, initial: 100 });
  assert.ok(capped.rows.some(t => t.charge === 0.25));
  assert.ok(capped.rows.some(t => t.discharge === 0.25));
  assert.throws(() => system({ ...base, technology: 'warmte' }), RangeError);
});
test('Meetweergaven: alle verliesposten tellen op tot de gekozen referentie', () => {
  const references = {
    zonnepanelen: r => r.incident,
    'pv-installaties': r => r.peak.power,
    windenergie: r => r.available,
    elektrolyse: r => r.energy,
    energieopslag: (_, p) => p.input,
    energiesysteem: r => r.start + r.total.generation,
  };
  for (const [id, m] of Object.entries(modules)) {
    for (const changes of [{}, ...m.examples.map(([, setup]) => setup)]) {
      const params = { ...m.defaults, ...changes };
      const r = m.run(params);
      const [, values] = lossData(id, params, r);
      assert.ok(values.every(([, n]) => n >= -1e-8));
      near(values.reduce((acc, [, value]) => acc + value, 0), references[id](r, params));
    }
  }
});
test('Oefenopgaven: zes taken met bruikbare scenario’s en geldige antwoorden per ronde', () => {
  for (const [id, m] of Object.entries(modules)) {
    for (let variant = 0; variant < 8; variant++) {
      const questions = Array.from({ length: 6 }, (_, index) => makeQuestion(id, index, variant));
      questions.forEach(q => {
        assert.ok(Number.isFinite(q.answer) && q.answer >= 0, q.prompt);
        assert.ok(q.options[q.correct] && q.conceptFeedback && q.explain);
        for (const setting of m.settings) {
          const value = q.params[setting.key];
          assert.ok(setting.options ? setting.options.some(([option]) => value === option)
            : value >= setting.min && value <= setting.max, setting.key);
        }
      });
      for (let index = 0; index < 3; index++) assert.notDeepEqual(questions[index].params, questions[index + 3].params);
    }
  }
});
