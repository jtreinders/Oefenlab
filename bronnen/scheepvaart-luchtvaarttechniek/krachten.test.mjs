import {test} from 'node:test';
import assert from 'node:assert/strict';
import {rudderSection} from '../../site/techniek/scheepvaarttechnieklab/model.js';
import {phase, phases, controlsView} from '../../site/techniek/luchtvaarttechnieklab/model.js';

const roer = extra => rudderSection({rudder: 15, speed: 12, prop: 'Staat stil', area: 30, arm: 70, ...extra});
const vlucht = (fase, extra) => phase({fase, mass: 64, factor: 100, ...extra});
const near = (a, b, tol) => assert.ok(Math.abs(a - b) <= tol, `${a} is niet ongeveer ${b}`);

test('Roer: links en rechts gelijk, kwadratisch met snelheid, en voorbij de grenshoek minder kracht', () => {
  assert.equal(roer({rudder: 0}).side, 0);
  near(roer({rudder: -15}).side, -roer().side, 1e-9);
  near(roer({speed: 24}).side / roer().side, 4, 1e-9);
  near(roer({arm: 140}).moment, 2 * roer().moment, 1e-9);
  assert.ok(roer({rudder: 45}).side < roer({rudder: 30}).side);
  assert.ok(roer({rudder: 45}).drag > roer({rudder: 30}).drag);
  assert.equal(roer({speed: 0}).side, 0);
  assert.ok(roer({speed: 0, prop: 'Draait vooruit'}).side > 0);
});

test('Vluchtfasen: krachten zijn in evenwicht langs en dwars op de baan', () => {
  for (const fase of Object.keys(phases)) {
    const r = vlucht(fase), hoek = r.path * Math.PI / 180;
    assert.ok(!r.stalled, fase);
    near(r.lift + r.wheel, r.weight * Math.cos(hoek), .01);
    if (!r.ground) near(r.accel, 0, 1e-9);
  }
  assert.ok(vlucht('Klim').lift < vlucht('Klim').weight);
  assert.ok(vlucht('Klim').thrust > vlucht('Klim').drag);
  assert.ok(vlucht('Daling').thrust < vlucht('Kruisvlucht').thrust);
  assert.ok(vlucht('Startrol').accel > 1.5 && vlucht('Startrol').accel < 3.5);
  assert.ok(vlucht('Uitrol').accel < -1.5 && vlucht('Uitrol').accel > -4);
  const kruis = vlucht('Kruisvlucht').ratio;
  assert.ok(kruis > 14 && kruis < 20, `glijgetal ${kruis}`);
  assert.ok(vlucht('Nadering').margin > 15);
  assert.ok(vlucht('Nadering', {factor: 75}).stalled);
});

test('Stuurvlakken: de aanwijspunten draaien met het toestel mee en blijven in beeld', () => {
  for (const roll of [-60, 0, 60]) for (const pitch of [-30, 0, 30]) for (const yaw of [-40, 0, 40]) {
    const [x, y] = controlsView({roll, pitch, yaw}, [66, 121, -5]);
    assert.ok(x > 0 && x < 640 && y > 0 && y < 360, `${roll}/${pitch}/${yaw}`);
  }
});
