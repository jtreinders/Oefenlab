import {test} from 'node:test';
import assert from 'node:assert/strict';
import {aanloop} from '../../site/techniek/elektromotorlab/aanloop.js';
import {converter, inverter, rectifier} from '../../site/techniek/vermogenselektronicalab/model.js';
import {gateProef} from '../../site/techniek/vermogenselektronicalab/gate.js';

const close = (actual, expected, tolerance) => assert.ok(
  Math.abs(actual - expected) <= tolerance, `${actual} ≠ ${expected} (±${tolerance})`);

test('Ster en driehoek sluiten nooit tegelijk; stroom en koppel vallen weg tijdens de overgang', () => {
  const values = {stertijd:3,last:0.15};
  const star = aanloop({...values,keuze:'star'});
  const delta = aanloop({...values,keuze:'direct'});
  close(star.metrics[0] * 3, delta.metrics[0], 1e-10);
  close(star.metrics[1] * 3, delta.metrics[1], 1e-10);
  assert.ok(star.frames.some(f => f.ankers[1] > 0 && f.ankers[1] < 0.95));
  for (const f of star.frames) {
    assert.ok(!(f.gesloten[1] && f.gesloten[2]));
    if (f.phase === 'open') assert.equal(f.current + f.torque, 0);
    close(f.slip, 1 - f.speed / 1500, 1e-10);
  }
  assert.ok(star.frames.some(f => f.t > 3 && f.phase === 'open' && f.speed > 500));
  assert.ok(aanloop({...values,keuze:'star',last:0.7}).frames.filter(f => f.phase === 'star').every(f => f.speed === 0));
});

test('Middenaftakking gebruikt één diode; driefasenbrug kent zes geldige paren', () => {
  const p = {voltage:16,frequency:50,resistance:100,capacitance:0};
  const bridge = rectifier(p);
  const center = rectifier({...p,topology:'center'});
  close(Math.max(...center.frames.map(f=>f.output)) - Math.max(...bridge.frames.map(f=>f.output)), 0.7 * 100 / 101, 1e-8);
  assert.equal(center.metrics[3], 100);
  const three = rectifier({...p,topology:'three'});
  assert.equal(three.metrics[3], 300);
  assert.equal(new Set(three.frames.map(f=>f.phase)).size, 6);
  for (const f of three.frames) {
    assert.notEqual(f.high, f.low);
    assert.equal(f.lines[f.high], Math.max(...f.lines));
    assert.equal(f.lines[f.low], Math.min(...f.lines));
  }
  const cap = rectifier({...p,topology:'three',capacitance:470});
  assert.ok(cap.metrics[1] < three.metrics[1]);
  cap.frames.forEach(f=>close(f.charging, f.load + f.capacitor, 1e-10));
});

test('Vier converters: CCM-verhouding, vermogensbalans, rimpel en verlies', () => {
  const p = {voltage:12,frequency:2000,duty:40,inductance:15,capacitance:100,resistance:30};
  for (const [topology, target] of Object.entries({buck:4.8,boost:20,inverting:-8,noninverting:8})) {
    const ideal = converter({...p,topology});
    const real = converter({...p,topology,losses:'real'});
    const [output,ripple,currentRipple,ccm,idle,input,load,loss,eta] = real.metrics;
    close(ideal.metrics[0], target, 0.05);
    close(input, load + loss, 0.004);
    close(ideal.metrics[8], 100, 1e-8);
    assert.ok(ripple > 0 && currentRipple > 0 && idle === 0 && loss > 0 && eta < 100);
    assert.ok(Math.abs(output) < Math.abs(ccm));
  }
  for (const topology of ['inverting','noninverting']) {
    const dcm = converter({...p,topology,frequency:500,inductance:2,resistance:68,duty:20});
    assert.ok(dcm.frames.some(f => f.phase === 'idle' && f.current === 0 && f.capacitor < 0));
    close(dcm.metrics[5], dcm.metrics[6], 0.004);
  }
});

test('Motor en inverter: slip, omkeren, stroomwet, luchtspleetbalans en meetfilter', () => {
  const p = {voltage:24,frequency:40,carrier:1200,modulation:80,capacitance:470,resistance:16,poles:2,machine:'motor'};
  const pwm = inverter({...p,sequence:'forward'});
  const reverse = inverter({...p,sequence:'reverse'});
  const block = inverter({...p,sequence:'forward',waveform:'block'});
  const heavier = inverter({...p,sequence:'forward',shaftLoad:25});
  assert.equal(pwm.metrics[3], 1200);
  assert.ok(pwm.metrics[4] > 0 && pwm.metrics[4] < 1200 && pwm.metrics[5] > 0);
  assert.ok(heavier.metrics[4] < pwm.metrics[4] && heavier.metrics[5] > pwm.metrics[5]);
  close(reverse.metrics[4], -pwm.metrics[4], 0.01);
  assert.equal(new Set(block.frames.map(f=>f.phase)).size, 6);
  const range = (frames,key) => Math.max(...frames.map(f=>f[key])) - Math.min(...frames.map(f=>f[key]));
  assert.ok(range(pwm.frames,'filtered') < range(pwm.frames,'line'));
  for (const f of pwm.frames) {
    close(f.a+f.b+f.c, 0, 1e-9);
    close(f.filterCurrent, (f.line-f.filtered)/1200, 1e-10);
    close(f.airGap, f.shaftPower+f.rotorLoss, 1e-9);
    close(f.slip, 100*(1-f.speed/1200), 1e-8);
  }
});

test('MOSFET: Millerplateau, overgangen, geleiding en thermische weerstand', () => {
  const p = {voltage:24,current:4,gateR:39,frequency:20000,cooling:'sink',losses:'real'};
  const standard = gateProef(p);
  const plateau = standard.frames.filter(f => f.phase === 'miller');
  assert.ok(plateau.every(f => f.gate === 5));
  assert.ok(plateau.at(-1).drain < plateau[0].drain && plateau.at(-1).charge > plateau[0].charge);
  close(gateProef({...p,frequency:40000}).metrics[1], 2*standard.metrics[1], 1e-10);
  close(gateProef({...p,current:8}).metrics[2], 4*standard.metrics[2], 1e-10);
  close(standard.metrics[3]-25, 9*(standard.metrics[1]+standard.metrics[2]), 1e-9);
  assert.ok(gateProef({...p,cooling:'air'}).metrics[3] > standard.metrics[3]);
  assert.equal(gateProef({...p,losses:'ideal'}).metrics[4], 100);
});
