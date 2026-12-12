import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ventilation, roomCO2, recovery, capacity, drainage, waterColumn, trap, wall, dewPoint, thermalField
} from '../../../site/techniek/gebouwinstallatielab/model.mjs';
import { modules } from '../../../site/techniek/gebouwinstallatielab/lessen.mjs';

const near = (a, b, tol = 1e-8) => assert.ok(Math.abs(a - b) <= tol, `${a} ≈ ${b}, tolerantie ${tol}`);
const p = (id, changes = {}) => ({ ...modules[id].defaults, ...changes });

test('CO₂ volgt productie in stilstaande lucht en verdunning in lege kamer', () => {
  near(roomCO2({ people: 2, volume: 100, start: 600 }, 0, 3), 1680);
  near(roomCO2({ people: 0, volume: 100, start: 1000 }, 100, 1), 420 + 580 / Math.E);
  near(roomCO2({ people: 2, volume: 100, start: 530 }, 60, 100), 1020);
  near(roomCO2({ people: 2, volume: 100, start: 600 }, 1e-9, 3), 1680, 1e-7);
});

test('schoorsteeneffect en wind kunnen omkeren of nul worden', () => {
  const ordinary = ventilation(p('ventilatie', { wind: 0 }));
  const reversed = ventilation(p('ventilatie', { wind: -20 }));
  const equal = ventilation(p('ventilatie', { outside: 20, wind: 0 }));
  assert.ok(ordinary.signedFlow > 0 && reversed.signedFlow < 0);
  near(equal.flow, 0);
  near(ventilation(p('ventilatie', { opening: 0 })).flow, 0);
  near(ventilation(p('ventilatie', { opening: 200 })).flow, 2 * ventilation(p('ventilatie')).flow);
});

test('mechanische afzuiging conserveert debiet en warmte heeft een richting', () => {
  const active = ventilation(p('ventilatie', { system: 'fan', fan: 95 }));
  near(active.ach, 1);
  near(active.power, 1.2 * 1005 * 95 / 3600 * 18);
  assert.ok(ventilation(p('ventilatie', { system: 'fan', outside: 22 })).power < 0);
});

test('WTW sluit de energiebalans en bypass laat CO₂ ongemoeid', () => {
  const active = recovery(p('wtw'));
  const bypass = recovery(p('wtw', { bypass: true }));
  near(active.supply, 16.4);
  near(active.exhaust, 5.6);
  near(active.recovered + active.loss, bypass.loss);
  near(active.co2(4), bypass.co2(4));
  near(active.fanPower, bypass.fanPower);
  near(bypass.recovered, 0);
  const still = recovery(p('wtw', { flow: 0 }));
  near(still.loss, 0);
  near(still.fanPower, 0);
});

test('WTW warmt bij omgekeerd weer de afvoer op en koelt de toevoer', () => {
  const model = recovery(p('wtw', { outside: 30, inside: 20 }));
  near(model.supply, 22);
  near(model.exhaust, 28);
  assert.ok(model.recovered < 0 && model.loss < 0);
});

test('Manning halfvol volgt de cirkelgeometrie en wortel van afschot', () => {
  const d = 0.11;
  const expected = 1000 * (Math.PI * d * d / 8) * (d / 4) ** (2 / 3) * Math.sqrt(0.01) / 0.011;
  near(capacity(d, d / 2, 0.01, 0.011), expected);
  near(capacity(d, d / 2, 0.04, 0.011), 2 * expected);
  assert.ok(capacity(d, d / 2, 0.01, 0.015) < expected);
});

test('water volgt debiet, diepte blijft maximaal halfvol, overschot sluit massabalans', () => {
  const ordinary = drainage(p('riolering'));
  near(capacity(0.11, ordinary.depth, 0.01, 0.011), 2, 1e-7);
  const overloaded = drainage(p('riolering', { diameter: 50, slope: 0.4, inflow: 5 }));
  near(overloaded.depth, 0.025);
  near(overloaded.flow * 4 + overloaded.queued, 20);
  const flat = drainage(p('riolering', { slope: 0 }));
  near(flat.velocity, 0);
  near(flat.queued, 8);
});

test('drukpuls is continu en sterkere beluchting beperkt de piek', () => {
  const open = drainage(p('riolering'));
  const blocked = drainage(p('riolering', { vent: 'blocked' }));
  near(open.flow, blocked.flow);
  assert.ok(0 > open.peak && open.peak > blocked.peak);
  near(blocked.pressure(0), 0);
  near(blocked.pressure(4 - 1e-9), blocked.pressure(4 + 1e-9), 1e-6);
  assert.ok(blocked.pressure(8) > blocked.peak);
  near(drainage(p('riolering', { inflow: 0 })).peak, 0);
});

test('waterslot kan doorslaan vóór het droogvalt, met beide druktekens', () => {
  near(waterColumn(98.1), 10);
  const full = trap(p('sifon', { pressure: -100 }));
  const shallow = trap(p('sifon', { pressure: 100, days: 27 }));
  assert.ok(!full.broken && full.roomSide < full.sewerSide);
  assert.ok(shallow.broken && shallow.depth > 0 && shallow.roomSide > shallow.sewerSide);
  assert.ok(trap(p('sifon', { days: 60, pressure: 0 })).broken);
  assert.equal(trap(p('sifon', { evaporation: 0 })).dryAfter, Infinity);
});

test('wandweerstanden in serie, consistente interface-temperaturen en energieteken', () => {
  const w = wall(p('isolatie'));
  near(w.u * w.resistance, 1);
  near(w.power, 35 * w.u * 18);
  near(w.profile[0][1], 20 - w.flux * 0.13);
  near(w.profile.at(-1)[1], 2 + w.flux * 0.04);
  near(w.energy, w.power * 24 / 1000);
  assert.ok(w.u < wall(p('isolatie', { thickness: 0 })).u);
  assert.ok(wall(p('isolatie', { outside: 26 })).energy < 0);
  assert.equal(wall(p('isolatie', { thickness: 0 })).profile.length, 4);
});

test('Magnus en koudebruggen onderscheiden dauwpunt van warmtestroom', () => {
  near(dewPoint(20, 100), 20);
  near(dewPoint(20, 50), 9.26, 0.03);
  const initial = thermalField(p('koudebruggen'));
  const dry = thermalField(p('koudebruggen', { humidity: 45 }));
  assert.ok(initial.margin < 0 && dry.margin > 0);
  near(initial.min, dry.min);
  near(initial.loss, dry.loss);
});

test('2D-gevel behoudt warmte, convergeert en komt zonder brug overeen met 1D', () => {
  const results = ['through', 'break', 'wrapped', 'plain'].map(detail => thermalField(p('koudebruggen', { detail })));
  results.forEach(m => {
    near(m.loss, m.outsideLoss, 0.008);
    assert.ok(m.correction <= 0.000002);
    assert.ok(m.t.every(t => t >= -5 && t <= 20));
  });
  assert.ok(results.every((m, i) => i === 0 || m.min > results[i - 1].min));
  assert.ok(results.every((m, i) => i === 0 || m.loss < results[i - 1].loss));
  near(results[3].extra, 0, 0.003);
  const equal = thermalField(p('koudebruggen', { outside: 20 }));
  near(equal.loss, 0);
  near(equal.min, 20);
});

test('alle presets en bijbehorende meetreeksen hebben eindige waarden', () => {
  for (const [id, lab] of Object.entries(modules)) {
    for (const [, preset] of lab.presets) {
      const params = p(id, preset);
      const model = lab.solve(params);
      assert.ok(lab.graphs(model, params).every(graph => graph.points.flat().every(Number.isFinite)));
      assert.ok(lab.metrics(model, params).every(([, value]) => value !== 'NaN'));
    }
    for (let variant = 1; variant <= 10; variant++) {
      const [, answer, unit, , approaches] = lab.calculation(variant);
      assert.ok(Number.isFinite(answer) && unit && new Set(approaches).size === 3);
    }
  }
});
