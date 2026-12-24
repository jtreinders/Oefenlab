import test from 'node:test';
import assert from 'node:assert/strict';
import { modules } from '../../../site/techniek/vermogenselektronicalab/lessen.js';

const settings = m => Object.fromEntries(m.controls.map(c => [c.id, c.value]));
const run = (id, changes = {}) => {
  const m = modules.find(m => m.id === id);
  return m.model({...settings(m), ...changes});
};
const near = (a, b, error) => assert.ok(Math.abs(a-b) <= error, `${a} ≈ ${b} (±${error})`);
const absSum = f => Math.abs(f.a + f.b + f.c);

test('enkelzijdig: polariteit, doorlaatspanning, weerstand en spergebied', () => {
  const positive = run('diode');
  const negative = run('diode',{direction:-1});
  near(positive.metrics[1],11.3,1e-10);
  near(positive.metrics[0],-negative.metrics[0],1e-10);
  assert.ok(positive.frames.every(f => f.output >= 0));
  assert.ok(negative.frames.every(f => f.output <= 0));
  assert.ok(positive.frames.some(f => f.input > 0 && f.output === 0 && f.phase === 'threshold'));
  assert.ok(positive.frames.every(f => f.phase !== 'reverse' || (f.current === 0 && f.junction < 0)));
  near(run('diode',{resistance:200}).metrics[2],positive.metrics[2] / 2,1e-10);
});

test('brug: beide diodeparen, laden, ontladen en hogere herhaalfrequentie', () => {
  const bare = run('brug',{capacitance:0});
  const filtered = run('brug');
  const greater = run('brug',{capacitance:1000});
  near(bare.metrics[1],14.6 * 100 / 101,1e-10);
  near(filtered.metrics[3],100,1e-10);
  assert.ok(filtered.metrics[0] > bare.metrics[0] && filtered.metrics[1] < bare.metrics[1]);
  assert.ok(greater.metrics[1] < filtered.metrics[1]);
  assert.ok(run('brug',{resistance:50}).metrics[1] > filtered.metrics[1]);
  assert.ok(run('brug',{frequency:100}).metrics[1] < filtered.metrics[1]);
  for (const f of filtered.frames) {
    near(f.capacitor + f.load,f.charging,1e-12);
    assert.ok(f.output >= 0);
    if (f.phase === 'discharge') assert.equal(f.charging,0);
    else assert.equal(f.phase, f.input > 0 ? 'positive' : 'negative');
  }
});

test('NPN: sperren, stroomversterking, verzadiging en dissipatie', () => {
  const weak = run('schakelaar',{drive:2});
  const strong = run('schakelaar');
  assert.equal(weak.frames[0].phase,'blocked');
  near(weak.metrics[0],80 * (2 - 0.7) / 1000,1e-9);
  near(strong.metrics[1],0.2,1e-9);
  near(strong.metrics[2],strong.metrics[0] * strong.metrics[1],1e-9);
});

test('MOSFET: drempel zonder basisstroom, grotere gate verlaagt de geleidingsweerstand', () => {
  const low = run('schakelaar',{device:'mos',drive:2.5});
  const weak = run('schakelaar',{device:'mos',drive:2.6});
  const strong = run('schakelaar',{device:'mos',drive:8});
  assert.equal(low.metrics[0],0);
  assert.equal(strong.metrics[3],0);
  assert.ok(strong.metrics[0] > weak.metrics[0]);
  assert.ok(strong.metrics[1] < weak.metrics[1]);
});

test('PWM: duty, inductierimpel, lastkoppel en uit-tijd met nulstroom', () => {
  const normal = run('pwm');
  near(normal.metrics[0],4.8,1e-10);
  assert.equal(run('pwm',{duty:50}).metrics[0],6);
  assert.ok(run('pwm',{duty:65}).metrics[3] > normal.metrics[3]);
  assert.ok(run('pwm',{load:24}).metrics[3] < normal.metrics[3]);
  assert.ok(run('pwm',{frequency:800}).metrics[2] < normal.metrics[2]);
  const sparse = run('pwm',{frequency:100,inductance:2,duty:15,load:0});
  assert.ok(sparse.frames.some(f => f.phase === 'flyback' && f.current > 0 && f.terminal === 0));
  assert.ok(sparse.frames.some(f => f.phase === 'idle' && f.current === 0 && f.terminal > 0));
});

test('H-brug: polariteit, tegenkoppel en uitrollen vergelijken na 50 ms', () => {
  const reverse = run('h-brug',{command:'reverse'});
  const braking = run('h-brug');
  const coast = run('h-brug',{command:'coast'});
  assert.ok(reverse.metrics[0] > 0 && reverse.metrics[1] < 0);
  const changed = reverse.frames.find(f => f.phase === 'reverse');
  near(changed.t,0.05,0.0004);
  assert.ok(changed.terminal < 0 && changed.speed > 0);
  assert.ok(braking.frames.some(f => f.phase === 'brake' && f.terminal === 0 && f.current < 0 && f.speed > 0));
  assert.ok(coast.frames.some(f => f.phase === 'return' && f.terminal * f.current < 0));
  assert.ok(coast.frames.some(f => f.phase === 'coast' && f.current === 0 && f.speed > 0));
  assert.ok(coast.metrics[1] > braking.metrics[1]);
  const opposite = run('h-brug',{initial:'reverse',command:'brake'});
  near(opposite.metrics[1],-braking.metrics[1],1e-9);
});

test('buck en boost: continue geleiding en energie tijdens beide schakelfasen', () => {
  for (const [topology, target] of [['buck',4.8],['boost',20]]) {
    const {frames, metrics} = run('converters',{topology});
    near(metrics[0],target,0.05);
    assert.equal(metrics[4],0);
    near(frames[0].energy,500 * 0.015 * frames[0].current ** 2,1e-10);
    near(frames[0].electric,500 * 1e-4 * frames[0].output ** 2,1e-10);
    assert.ok(frames.every(f => f.phase === 'store' ? f.winding > 0 : f.winding < 0));
    if (topology === 'boost') assert.ok(frames.every(f => f.phase !== 'store' || f.capacitor < 0));
  }
});

test('converter met DCM: clamp op nul, condensator levert en formule verschilt', () => {
  const {frames,metrics} = run('converters',{inductance:2,frequency:500,resistance:68});
  assert.ok(metrics[4] > 10);
  assert.ok(Math.abs(metrics[0] - metrics[3]) > 0.5);
  assert.ok(frames.some(f => f.phase === 'idle'));
  assert.ok(frames.every(f => f.current >= 0 && (f.phase !== 'idle' || f.current === 0 && f.capacitor < 0)));
});

test('frequentieregelaar: laadpulsen, sterstromen, lijnniveaus en nulvectoren', () => {
  const vfd = run('frequentieregelaar');
  assert.ok(vfd.metrics[0] < 24 && vfd.metrics[0] > 0 && vfd.metrics[1] > 0);
  assert.ok(vfd.frames.some(f => f.front === 'positive' && f.rectified > 0));
  assert.ok(vfd.frames.some(f => f.front === 'negative' && f.rectified > 0));
  assert.ok(vfd.frames.every(f => absSum(f) < 1e-10 && [0, f.bus, -f.bus].includes(f.line)));
  assert.ok(vfd.frames.some(f => f.phase === '000' && f.line === 0 && Math.abs(f.a) > 0.05));
  const ordered = run('frequentieregelaar',{frequency:30, sequence:'reverse'});
  assert.equal(ordered.metrics[3],-900);
  near(vfd.metrics[2],Math.sqrt(3) * 0.8 * vfd.metrics[0] / (2 * Math.SQRT2),1);
});

test('alle uitlegscenario’s bevatten de bedoelde fase en de grafiekkanalen bestaan', () => {
  for (const m of modules) {
    for (const [title,, phase, overrides, stage] of m.steps) {
      const {frames} = m.model({...settings(m),...m.lessonSettings,...overrides});
      assert.ok(frames.some(f => (stage === 'front' ? f.front : f.phase) === phase), m.id + ': ' + title);
      for (const [, ...channels] of m.traces) {
        assert.ok(frames.every(f => channels.every(c => Number.isFinite(f[c.id]))),m.id);
      }
    }
  }
});

test('grensstanden van alle regelaars leveren eindige waarden en stijgende sampletijden', () => {
  for (const m of modules) {
    const variants = m.controls.flatMap(c => c.options
      ? c.options.map(([value]) => ({[c.id]:value}))
      : [{[c.id]:c.min},{[c.id]:c.max}]);
    for (const changes of variants) {
      const {frames,metrics} = run(m.id,changes);
      assert.ok(metrics.every(Number.isFinite),m.id);
      assert.ok(frames.every((f,k) => Number.isFinite(f.t) && (!k || frames[k-1].t < f.t)),m.id);
    }
  }
});

test('doorsnede van de diode: verarmingslaag wordt breder bij meer sperspanning en smal bij geleiden', async () => {
  const {depletionWidth: w} = await import('../../../site/techniek/vermogenselektronicalab/schema.js');
  const sper = u => w({phase: 'reverse', junction: -u}, 12);
  assert.ok(sper(12) > sper(6) && sper(6) > sper(1) && sper(1) > w({phase: 'threshold', junction: 0.3}, 12));
  assert.ok(w({phase: 'threshold', junction: 0.3}, 12) > w({phase: 'conduct', junction: 0.7}, 12));
});
