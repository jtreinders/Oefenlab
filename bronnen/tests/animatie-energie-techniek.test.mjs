// Beeldfouten uit de animatie-audit (#2151): het beeld volgt het mechanisme.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as lucht from '../../site/techniek/pneumatieklab/model.js';
import * as luchtbeeld from '../../site/techniek/pneumatieklab/beeld.js';
import * as mech from '../../site/techniek/mechanismenlab/model.js';
import {losseStappen, poolTand, TRAAG} from '../../site/techniek/mechanismenlab/actuator.js';
import {fluidStand} from '../../site/techniek/storingsdiagnoselab/beeld.js';
import {systems} from '../../site/techniek/storingsdiagnoselab/scenarios.js';
import {centrifugeDeeltje} from '../../site/techniek/procesindustrielab/beeld.js';
import {simulate} from '../../site/techniek/procesindustrielab/model.js';
import {modules as proces} from '../../site/techniek/procesindustrielab/inhoud.js';
import {coriolisUitslag} from '../../site/techniek/industriele-meettechniek/beeld.js';

const dot = (a, b) => a.reduce((som, x, i) => som + x * b[i], 0);

test('schroefcompressor: de kamer vult zich, krimpt en houdt daarna de persdruk', () => {
  const p = {type: 'Schroefcompressor', n: 950, pressure: 6, temp: 20};
  const r = f => lucht.compressor(p, f);
  assert(r(.4).volume > r(.1).volume && r(.7).volume < r(.5).volume);
  assert.equal(r(.3).state, 'Aanzuigen');
  assert.equal(r(.7).state, 'Comprimeren');
  assert.equal(r(.95).state, 'Afvoeren');
  assert(Math.abs(r(.95).pressure - 7.01325) < 1e-9);
});

test('smoor-terugslagventiel: heen door de smoring, terug door de klep', () => {
  const teken = p => luchtbeeld.valveView(p, lucht.valve(p), 0, {flow: true});
  const basis = {type: 'Smoor-terugslag', open: 60};
  assert(teken({...basis, position: 'A'}).includes('data-weg="smoring"'));
  assert(teken({...basis, position: 'A'}).includes('data-kogel="dicht"'));
  assert(teken({...basis, position: 'B'}).includes('data-weg="terugslag"'));
  assert(teken({...basis, position: 'B'}).includes('data-kogel="open"'));
  // Bij 0% raakt de naald de bodem van het kanaal (y = 183 + 16).
  assert(teken({type: 'Smoor', position: 'A', open: 0}).includes('data-punt="199"'));
});

test('vacuüm: na loslaten geen drukverschil en de voeding dicht', () => {
  const p = {object: 'Glasplaat', d: 60, supply: 6, leak: 0, action: 'Laat los'}, r = lucht.vacuum(p);
  assert.equal(r.delta, 0);
  assert(!r.held);
  assert(luchtbeeld.vacuumView(p, r, 0, {flow: true}).includes('data-klep="dicht"'));
});

test('cardan: het kruisstuk staat haaks op beide assen en de uitgaande vork volgt het model', () => {
  for (const knik of [0, 25, 45]) for (let hoek = .1; hoek < 6.2; hoek += .3) {
    const {A, B, u} = mech.kruisstand(hoek, knik);
    assert(Math.abs(dot(A, B)) < 1e-9 && Math.abs(dot(B, u)) < 1e-9 && Math.abs(A[0]) < 1e-9);
    assert(Math.abs(Math.hypot(...A) - 1) < 1e-9 && Math.abs(Math.hypot(...B) - 1) < 1e-9);
    // Hoek van de uitgaande vork om zijn eigen as, vergeleken met de formule in het model.
    const v = [-u[1], u[0], 0], stand = Math.atan2(dot(B, v), -B[2]) , verwacht = mech.cardan(hoek, knik, 1).uit;
    const verschil = Math.abs(Math.sin(stand - verwacht)) < 1e-9 || Math.abs(Math.cos(stand - verwacht)) < 1e-9;
    assert(verschil, `knik ${knik}, hoek ${hoek}`);
  }
});

test('stappenmotor: terug gaan de spoelen in omgekeerde volgorde aan', () => {
  const p = {drive: 'Stappenmotor', rpm: 300, spoed: 4, last: 0}, {stappen, tempo, wacht} = TRAAG;
  const fase = t => losseStappen(p, t + .01).fase;
  const heen = [1, 2, 3, 4].map(i => fase(i / tempo));
  const terug = [1, 2, 3, 4].map(i => fase(stappen / tempo + wacht + i / tempo));
  assert.deepEqual(heen, [1, 2, 3, 0]);
  assert.deepEqual(terug, [3, 2, 1, 0]);
  // De tanden van de bekrachtigde pool vallen samen met de rotortanden (steek 7,2°).
  for (let stap = 0; stap < 8; stap++) {
    const rest = (((poolTand(stap % 4) - stap * 1.8) % 7.2) + 7.2) % 7.2;
    assert(Math.min(rest, 7.2 - rest) < 1e-9, `stap ${stap}`);
  }
});

test('pneumatische storing: slangen schuiven met de zuiger mee en staan stil op het eind', () => {
  const s = systems.find(x => x.id === 'pneumatisch');
  const stand = t => fluidStand(s.normal, t, false, {});
  assert(stand(.6).heen > stand(.3).heen && stand(.6).terug > stand(.3).terug);
  assert(!stand(3).beweegt);
});

test('centrifuge: afgevangen deeltjes gaan naar de wand en blijven daar tot de uitgang', () => {
  const v = {rpm: 2200, capture: 1, flow: 1, solids: .6};
  for (let i = 0; i < 26; i++) {
    let vorige;
    for (let t = 0; t < 30; t += .05) {
      const nu = centrifugeDeeltje(i, t, v);
      assert(nu.r > 0 && nu.r < 51);
      if (vorige?.opWand && nu.opWand) assert(nu.x >= vorige.x);
      if (vorige && !vorige.opWand && !nu.opWand) assert(nu.r >= vorige.r);
      vorige = nu;
    }
  }
});

test('procesinstallatie: bij een extreem hoge afvoer loopt de tank zichtbaar harder leeg', () => {
  const p = Object.fromEntries(proces.find(m => m.id === 'fabriek').controls.map(c => [c.id, c.value]));
  assert(simulate('fabriek', p, 'zware-afvoer', 30).view.outlet > 1.4 * simulate('fabriek', p, '', 30).view.outlet);
});

test('coriolis: de buizen trillen altijd en stroming geeft een tijdverschil', () => {
  const stil = Array.from({length: 20}, (_, i) => coriolisUitslag(0, i / 10));
  assert(stil.every(s => s.links === s.rechts));
  assert(Math.max(...stil.map(s => s.links)) > .9);
  assert(coriolisUitslag(5, 0).verschil > coriolisUitslag(2, 0).verschil);
});
