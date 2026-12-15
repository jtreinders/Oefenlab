import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analysis, bridge, calibration, defaults, disturbances, encoder, flow, imperfections, level, newProbe,
  plant, position, pressure, regulate, spectrum, temperature, transmitter, trigger, vibration, wave
} from '../../site/techniek/industriele-meettechniek/model.mjs';
import { modules, settings } from '../../site/techniek/industriele-meettechniek/lessen.mjs';
import { roundFor } from '../../site/techniek/industriele-meettechniek/oefeningen.mjs';

const near = (a, b, tolerance = 1e-8) => assert.ok(Math.abs(a - b) <= tolerance, `${a} ≠ ${b}`);
const p = plant(defaults);
const k = settings;

test('pomp en leiding snijden bij één debiet, afsluiten stopt debiet', () => {
  near(plant({ ...defaults, speed: defaults.speed / 2 }).flow, p.flow / 2);
  assert.equal(plant(defaults, 0).flow, 0);
  assert.equal(plant({ ...defaults, speed: 0 }).flow, 0);
  assert.ok(p.discharge > p.suction);
  const closed = plant(defaults, 0);
  assert.ok(closed.discharge - closed.suction > p.discharge - p.suction);
});

test('drukreferentie en verwisselde aftappen', () => {
  near(pressure(p, 'absolute', 'discharge') - pressure(p, 'gauge', 'discharge'), p.atmosphere);
  near(pressure(p, 'difference', 'discharge'), -pressure(p, 'difference', 'suction'));
});

test('type K, Pt100, NTC en IR', () => {
  near(temperature('tc', p, k).value, p.temp);
  near(temperature('tc', p, { ...k, compensate: false }).value, p.temp - k.ambient);
  near(temperature('pt', { ...p, temp: 0 }, k).raw[0], 100);
  near(temperature('pt', { ...p, temp: 100 }, k).raw[0], 138.5055);
  assert.ok(temperature('pt', p, { ...k, compensate: false }).value > p.temp);
  near(temperature('ntc', { ...p, temp: 25 }, k).raw[0], 10000);
  near(temperature('ir', p, { ...k, irSetting: k.emissivity }).value, p.temp);
});

test('drukverschil reageert kwadratisch, Coriolis reageert op massa', () => {
  const meter = id => flow(id, p, k);
  near(flow('venturi', { ...p, flow: p.flow * 2 }, k).raw[0], 4 * meter('venturi').raw[0]);
  assert.ok(meter('flange').raw[0] > meter('venturi').raw[0]);
  near(meter('coriolis').raw[0], p.flow * p.density / 1000);
  assert.equal(flow('mag', p, { ...k, conductivity: 4 }).value, null);
  near(flow('mag', p, { ...k, conductivity: 5 }).value, p.flow);
});

test('niveaumeetmodellen en blinde zone', () => {
  near(level('hydro', p, { ...k, rhoSet: p.density }).value, p.level);
  near(level('ultra', p, { ...k, ambient: p.temp }).value, p.level);
  assert.equal(level('ultra', { ...p, level: 1.99 }, k).value, null);
  assert.equal(level('radar', { ...p, level: 1.99 }, k).value, null);
  near(level('radar', { ...p, level: 1.85 }, k).value, 1.85);
  near(level('float', { ...p, level: 0 }, k).value, 0);
});

test('Wheatstonebrug en positie', () => {
  const first = bridge(p, k, 'bridge'), second = bridge(p, { ...k, excite: k.excite * 2 }, 'bridge');
  near(second.raw[0], 2 * first.raw[0]);
  assert.equal(second.value, first.value);
  near(position('pot', { ...p, position: 100 }, k).raw[0], k.excite);
  assert.equal(position('inductive', { ...p, position: 0 }, { ...k, targetMaterial: 'kunststof' }).value, null);
  assert.equal(position('capacitive', { ...p, position: 0 }, { ...k, targetMaterial: 'kunststof' }).raw[0], 1);
});

test('encoder Graycode, flanken en beide richtingen', () => {
  const lines = 16;
  const step = 360 / (lines * 4);
  assert.deepEqual(encoder(1.5 * step, 120, lines, 'incremental').channel, [1, 0]);
  assert.deepEqual(encoder(-0.5 * step, -120, lines, 'incremental').channel, [0, 1]);
  assert.equal(encoder(0, -120, lines, 'incremental').pulses, 32);
  for (let i = 0; i < lines; i++) {
    const a = encoder((i + 0.1) * 360 / lines, 0, lines, 'absolute').gray;
    const b = encoder((i + 1.1) * 360 / lines, 0, lines, 'absolute').gray;
    assert.equal([...a].filter((bit, j) => bit !== b[j]).length, 1);
  }
});

test('resonantie en genormaliseerd eenzijdig spectrum', () => {
  assert.ok(vibration({ ...p, rpm: k.natural * 60 }, k).peak > vibration({ ...p, rpm: 400 }, k).peak);
  const amplitudes = spectrum(Array.from({ length: 128 }, (_, i) =>
    4 + 3 * Math.sin(2 * Math.PI * 10 * i / 128) + 2 * Math.cos(2 * Math.PI * 20 * i / 128)), 128);
  near(amplitudes[0][1], 4); near(amplitudes[10][1], 3); near(amplitudes[20][1], 2);
  near(amplitudes[11][1], 0);
});

test('oscilloscooptrigger volgt dalende flank, fase en golfvorm', () => {
  for (const shape of ['sine', 'triangle', 'saw']) {
    const q = { ...k, shape, triggerLevel: 0.4, triggerChannel: 'b' };
    const x = trigger(q) + q.phase / 360;
    near(q.amplitude * 0.7 * wave(q.shape, x), q.triggerLevel);
  }
  near(trigger({ ...k, falling: true }), 0.5);
  assert.equal(trigger({ ...k, triggerLevel: k.amplitude }), null);
  near(trigger({ ...k, shape: 'block', falling: true }), 0.5);
});

test('stromen, ohmse omzetting, digitale grens en ongeldige span', () => {
  assert.equal(transmitter('ma', 0, k).value, 4);
  assert.equal(transmitter('ma', 2, k).value, 20);
  assert.equal(transmitter('convert', 2, k).value, 5);
  assert.equal(transmitter('volt', 1, k).value, 5);
  assert.equal(transmitter('digital', 0.79, k).value, 0);
  assert.equal(transmitter('digital', 0.8, k).value, 1);
  assert.equal(transmitter('ma', 0, { ...k, high: 0 }).value, null);
});

test('responstijd, quantisatie, drift, hysterese en storingen zijn onafhankelijk', () => {
  const s = newProbe();
  const config = { ...disturbances, lag: 2, noise: 0, resolution: 0 };
  assert.equal(imperfections(s, 0, 100, config, 0), 0);
  near(imperfections(s, 10, 100, config, 2), 10 * (1 - 1 / Math.E));
  const steady = { ...config, lag: 0, hysteresis: 4, offset: 1, drift: 2 };
  const b = newProbe();
  imperfections(b, 5, 100, steady, 0);
  assert.equal(imperfections(b, 10, 100, steady, 60), 11);
  assert.equal(imperfections(b, 9, 100, steady, 0), 14);
  assert.equal(imperfections(b, 18, 100, { ...steady, fault: 'stuck' }, 0), 14);
  assert.equal(imperfections(b, 18, 100, { ...steady, fault: 'open' }, 0), null);
  assert.equal(imperfections(b, 18, 100, { ...steady, fault: 'low' }, 0), 0);
  near(imperfections(newProbe(), 0.14, 1, { ...config, lag: 0, resolution: 0.1 }, 0), 0.1);
});

test('kalibratie spreiding wordt rond herhalingen bepaald en niet over de meetrange', () => {
  const r = calibration([{ reference: 10, indicated: 10 }, { reference: 10, indicated: 12 },
    { reference: 100, indicated: 100 }, { reference: 100, indicated: 102 }], 1);
  near(r.bias, 1); near(r.accuracy, 2); near(r.repeat, Math.sqrt(2));
  near(r.expanded, 2 * Math.sqrt(2 + 1 / 12));
  assert.equal(calibration([{ reference: 10, indicated: 10 }], 1).repeat, null);
  const directional = calibration([
    { reference: 10, indicated: 9, direction: 1 }, { reference: 10, indicated: 9, direction: 1 },
    { reference: 10, indicated: 11, direction: -1 }, { reference: 10, indicated: 11, direction: -1 }
  ], 1);
  near(directional.repeat, 0);
  near(directional.hysteresis, 2);
});

test('regelklep convergeert en valt dicht zonder signaal', () => {
  const setup = { ...defaults, automatic: true };
  let opening = defaults.valve;
  for (let i = 0; i < 250; i++) opening = regulate(setup, opening, plant(setup, opening).flow, 0.1);
  near(plant(setup, opening).flow, setup.setpoint, 0.001);
  for (let i = 0; i < 100; i++) opening = regulate(setup, opening, null, 0.1);
  assert.ok(opening < 0.001);
});

test('optische en chemische maatketens', () => {
  near(analysis('spectro', { ...k, path: 0.5, concentration: 2 * k.concentration }).value, analysis('spectro', k).value);
  assert.equal(analysis('ph', k).raw[0], 0);
  assert.equal(analysis('ec', { ...k, sampleTemp: 50 }).value, k.conductivity);
  near(analysis('optical', { ...k, distance: 0.299792458 }).raw[0], 2);
});

test('alle proefrondes hebben zes geldige vragen op elk niveau', () => {
  for (const m of modules) for (let i = 0; i < 3; i++) {
    const r = roundFor(m.id, i);
    assert.equal(r.length, 6);
    assert.equal(new Set(r.map(q => q.prompt)).size, 6);
    for (const q of r) {
      if (q.options) assert.equal(q.options.filter(o => o === q.correct).length, 1);
      else assert.ok(Number.isFinite(q.correct));
    }
  }
});

test('Oefenen (#1408): drie soorten rekenvragen per ronde, nooit dezelfde soort na elkaar', () => {
  for (const id of ['druk', 'temperatuur', 'debiet', 'niveau', 'kracht', 'positie', 'encoders', 'trilling', 'scope', 'signaal', 'kalibratie', 'pid', 'analyse']) {
    for (const level of [0, 1, 2]) {
      for (let rot = 0; rot < 4; rot++) {
        const r = roundFor(id, level, rot);
        const soort = q => q.prompt.replace(/[\d.,−-]+/g, '#');
        const reken = r.filter(q => !q.options);
        assert.ok(new Set(reken.map(soort)).size >= 3, `${id}/${level}: te weinig verschillende rekenvragen`);
        for (let i = 1; i < r.length; i++) assert.notEqual(soort(r[i]), soort(r[i - 1]), `${id}/${level}: twee keer dezelfde soort na elkaar`);
        for (const q of reken) assert.ok(Number.isFinite(q.correct), `${id}: ${q.prompt}`);
      }
    }
  }
});
