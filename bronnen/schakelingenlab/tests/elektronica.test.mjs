import test from 'node:test';
import assert from 'node:assert/strict';
import { mazen, stap, rlc, opamp, filter, junctie, bjt, mosfet, emc } from '../../../site/natuurkunde/schakelingenlab/elektronica-model.mjs';
import { onbalans } from '../../../site/natuurkunde/elektriciteitsnetlab/onbalans.mjs';
import { proeven } from '../../../site/natuurkunde/schakelingenlab/elektronica-proeven.mjs';
import { circuit, detail, graph } from '../../../site/natuurkunde/schakelingenlab/elektronica-beeld.mjs';
import { vragen } from '../../../site/natuurkunde/schakelingenlab/elektronica-vragen.mjs';

const near = (a, b, tol = 1e-10) => assert.ok(Math.abs(a - b) <= tol, `${a} behoort bij ${b}`);

test('twee mazen en knooppuntmethode geven dezelfde drie stromen, ook bij omkering', () => {
  for (const [e1, e2] of [[12, 0], [0, 12], [12, 12], [0, 0]]) {
    const r = mazen({ e1, e2, r1: 10, r2: 10, shared: 10 });
    near(20 * r.i1 - 10 * r.i2, e1);
    near(-10 * r.i1 + 20 * r.i2, -e2);
    [r.i1, r.i2, r.shared].forEach((current, i) => near(current, r.nodal[i]));
    near(r.i1 * e1 - r.i2 * e2, 10 * (r.i1 ** 2 + r.i2 ** 2 + r.shared ** 2));
  }
  near(mazen({ e1: 12, e2: 0, r1: 10, r2: 10, shared: 10 }).i1, .8);
});

test('RC- en RL-stap tijdconstante, continuïteit en momentane en geïntegreerde energiebalans', () => {
  for (const id of ['rc', 'rl']) {
    const a = { voltage: 6, resistance: 100, component: 100, action: 'op' };
    const { tau } = stap(id, a, 0);
    near(tau, id === 'rc' ? .01 : .001);
    const r = stap(id, a, tau);
    near(id === 'rc' ? r.u / 6 : r.i / .06, 1 - Math.exp(-1));
    for (const action of ['op', 'af']) {
      const settings = { ...a, action };
      const start = stap(id, settings, 0), end = stap(id, settings, 20 * tau);
      const n = 2000, dt = 20 * tau / n;
      let energy = 0;
      for (let k = 0; k < n; k++) {
        const s = stap(id, settings, (k + .5) * dt);
        near(s.source * s.i, s.heat + s.p);
        energy += s.p * dt;
      }
      near(energy, end.energy - start.energy, 1e-7);
      if (action === 'af') {
        assert.ok(id === 'rc' ? start.i < 0 : start.u < 0);
        near(end.energy, 0);
      }
    }
  }
});

test('RLC-resonantie, kwaliteitsfactor, fase en takbehoud', () => {
  const a = { resistance: 25, inductance: 50, capacitance: 20, frequency: 500 / Math.PI, voltage: 6 };
  for (const type of ['rlc-serie', 'rlc-parallel']) {
    const s = rlc(type, a);
    near(s.f0, a.frequency);
    near(s.z, 25);
    near(s.angle, 0);
    near(s.q, type === 'rlc-serie' ? 2 : .5);
    assert.equal(Math.sign(rlc(type, { ...a, frequency: 70 }).angle), type === 'rlc-serie' ? 1 : -1);
    assert.equal(Math.sign(rlc(type, { ...a, frequency: 400 }).angle), type === 'rlc-serie' ? -1 : 1);
    for (const t of [.125, .33, .77, .98]) {
      const w = s.sample(t);
      const d = 1e-6;
      const sum = q => q.electric + q.magnetic;
      const deriv = (sum(s.sample(t + d)) - sum(s.sample(t - d))) * a.frequency / (2 * d);
      near(w.p, deriv + w.iR ** 2 * a.resistance, 1e-6);
      if (type !== 'rlc-serie') near(w.i, w.iR + w.iL + w.iC);
    }
  }
});

test('opamp inclusief rails en comparator, RC-filter op de afsnijfrequentie en gebufferde band', () => {
  const a = { input: 1, reference: 2, ratio: 2, rail: 5 };
  near(opamp({ ...a, kind: 'inv' }).out, -2);
  near(opamp({ ...a, kind: 'niet' }).out, 3);
  near(opamp({ ...a, kind: 'volg', input: -7 }).out, -5);
  near(opamp({ ...a, kind: 'comp' }).out, -5);
  near(opamp({ ...a, kind: 'comp', input: 4 }).out, 5);
  for (const [kind, angle] of [['laag', -Math.PI / 4], ['hoog', Math.PI / 4]]) {
    const r = filter({ kind, frequency: 500, cutoff: 500 });
    near(r.gain, Math.SQRT1_2);
    near(r.angle, angle);
  }
  const band = filter({ kind: 'band', frequency: 500, cutoff: 500 });
  near(band.gain, .9);
  near(band.angle, 0);
  assert.ok(band.response(50).gain < band.gain && band.response(5000).gain < band.gain);
});

test('diodebelastingslijn bij sperren, geleiden en temperatuur; ledkleur via bandafstand', () => {
  for (const voltage of [-5, 0, 1.5, 5]) {
    const r = junctie({ voltage, temp: 25 });
    near(r.u + 330 * r.i, voltage);
    near(r.i, r.current(r.u));
    if (voltage < 0) assert.ok(r.width > 1 && r.i < 0);
    if (voltage > 0) assert.ok(r.width < 1 && r.i > 0);
  }
  assert.ok(junctie({ voltage: 1.5, temp: 65 }).i > junctie({ voltage: 1.5, temp: 25 }).i);
  const led = colour => junctie({ voltage: 4, temp: 25, colour });
  assert.ok(led('blauw').wavelength < led('rood').wavelength);
});

test('BJT en NMOS blijven binnen de lastlijn; gate behoudt lading', () => {
  const a = { supply: 5, resistance: 220, beta: 100 };
  for (const [base, state] of [[0, 'afsnijding'], [1.6, 'actief'], [5, 'verzadiging']]) {
    const r = bjt({ ...a, base });
    assert.equal(r.state, state);
    near(r.ie, r.ib + r.ic);
    near(r.ic * a.resistance + r.u, a.supply);
  }
  const gate = { gate: 5, resistance: 220, threshold: 2, capacitance: 10, action: 'op' };
  const tau = 220 * 10e-9;
  for (const action of ['op', 'af']) {
    for (const t of [0, tau / 2, tau, 5 * tau]) {
      const s = mosfet({ ...gate, action }, t);
      near(s.id * 220 + s.vds, 5);
      near(s.charge, 10e-9 * s.vgs);
      const delta = s.tau / 1e4;
      const next = mosfet({ ...gate, action }, t + delta);
      near((next.charge - s.charge) / delta, s.gateCurrent, 2e-6);
      assert.equal(s.overdrive > 0, s.id > 0);
    }
  }
});

test('EMC maatregelen werken per koppelpad en harmonische', () => {
  for (const kind of ['cap', 'ind', 'geleid']) {
    const a = { kind, frequency: 3000, shield: 'geen', cutoff: 0 };
    const before = emc(a), after = emc({ ...a, cutoff: 1000 });
    near(before.spectrum[3][0], 21000);
    after.spectrum.forEach(([, u], i) => assert.ok(u < before.spectrum[i][1]));
    const shield = emc({ ...a, shield: 'maatregel' });
    if (kind === 'geleid') near(shield.noise, before.noise);
    else assert.ok(shield.noise < before.noise);
  }
});

test('nulleider en zwevend sterpunt sluiten de knoopwet, inclusief nul of één actieve tak', () => {
  const a = { voltage: 400, r1: 80, r2: 80, r3: 80, neutral: 'vast' };
  near(onbalans(a).iN, 0);
  near(onbalans({ ...a, r2: 0, r3: 0 }).iN, 400 / Math.sqrt(3) / 80);
  const loaded = onbalans({ ...a, r1: 40 });
  near(loaded.iN, 400 / Math.sqrt(3) / 80);
  const open = onbalans({ ...a, neutral: 'los', r1: 40 });
  near(open.shift, (400 / Math.sqrt(3)) / 4);
  const allOpen = onbalans({ ...a, neutral: 'los', r1: 0, r2: 0, r3: 0 });
  assert.equal(allOpen.shift, null);
  assert.deepEqual(allOpen.sample(.25).u, [null, null, null]);
  assert.deepEqual(allOpen.sample(.25).i, [0, 0, 0]);
  for (const fraction of [0, .13, .32, .91]) {
    const w = loaded.sample(fraction);
    near(w.neutral, w.i.reduce((total, current) => total + current, 0));
    near(open.sample(fraction).i.reduce((total, current) => total + current, 0), 0);
    near(onbalans({ ...a, neutral: 'los', r2: 0, r3: 0 }).sample(fraction).i[0], 0);
  }
});

test('alle proef-, les- en grensinstellingen hebben geldige waarden, beelden en grafieken', () => {
  for (const [id, p] of Object.entries(proeven)) {
    assert.equal(vragen[id].length, 6);
    assert.equal(new Set(vragen[id].map(v => v[0])).size, 6);
    assert.ok(vragen[id].every(v => v.length === 4 && v[3].length > 20));
    const a = Object.fromEntries(p.fields.map(field => [field.key, field.initial]));
    const scenarios = [[a, .4],
      ...p.steps.map(([, , patch, t]) => [{ ...a, ...patch }, t]),
      ...p.fields.flatMap(f => (f.options ? f.options.map(([value]) => value) : [f.min, f.max]).map(value =>
        [{ ...a, [f.key]: value }, .25]))];
    for (const [settings, t] of scenarios) {
      const r = p.solve(settings, t);
      assert.ok(r.readings.every(([, value]) => typeof value === 'string' || Number.isFinite(value)), id);
      assert.ok(!/NaN|Infinity/.test(circuit(id, settings, r, .4)), id);
      for (const part of p.details) assert.ok(!/NaN|Infinity/.test(detail(id, part, settings, r, .4)), id);
      for (const g of r.graphs) assert.ok(!/NaN|Infinity/.test(graph(g, g.cursor ?? r.cursor)), id);
    }
  }
});
