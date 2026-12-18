// Gedeelde getalcontrole van de techniek-labs: afgeronde antwoorden en kelvin (kwaliteitsronde 3, 14-12-2026).
// Draaien: node --test bronnen/tests/techniek-getal.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import {getalGoed, afgerondGoed} from '../../site/techniek/oefenen/getal.js';
import {controleer} from '../../site/techniek/oefenen/motor.js';

const LABS = ['motorenlab', 'stoomlab', 'hydraulieklab', 'transmissielab', 'warmtepomplab', 'plclab', 'laslab'];

test('273,15 als exact antwoord in kelvin is goed (en 273 ook)', () => {
  for (const s of [{antwoord: 873, tol: 0, eenheid: 'K'}, {antwoord: 303, tol: 0, eenheid: 'K'}]) {
    assert.ok(getalGoed(s, s.antwoord), `${s.antwoord} K`);
    assert.ok(getalGoed(s, s.antwoord + 0.15), `${s.antwoord + 0.15} K`);
    assert.ok(!getalGoed(s, s.antwoord + 1), `${s.antwoord + 1} K mag niet`);
    assert.ok(!getalGoed(s, s.antwoord - 273), 'vergeten om te rekenen mag niet');
  }
});

test('0,11 bij 0,107 en 0,2 bij 0,195 zijn goed', () => {
  assert.ok(getalGoed({antwoord: 0.107, tol: 0.02}, 0.11));
  assert.ok(getalGoed({antwoord: 0.195, tol: 0.02}, 0.2));
  assert.ok(getalGoed({antwoord: 0.107, tol: 0.02}, 0.107));
  assert.ok(afgerondGoed(0.107, 0.11));
  assert.ok(afgerondGoed(0.195, 0.2));
});

test('foute of te grove antwoorden blijven fout', () => {
  assert.ok(!getalGoed({antwoord: 0.107, tol: 0.02}, 0.12));
  assert.ok(!getalGoed({antwoord: 0.107, tol: 0.02}, 0.1), '0,1 bij 0,107 is 2 decimalen fout afgerond');
  assert.ok(!getalGoed({antwoord: 0.0005, tol: 0.01}, 0), 'nul is geen afronding');
  assert.ok(!getalGoed({antwoord: 0.006, tol: 0.02}, 0.01), 'te grof: meer dan 10 % ernaast');
  assert.ok(!getalGoed({antwoord: 0.195, tol: 0.02}, -0.2), 'verkeerd teken');
  assert.ok(!getalGoed({antwoord: 0.107, tol: 0.02}, 1.07), 'factor 10');
  assert.ok(!getalGoed({antwoord: 300, tol: 0}, 301));
  assert.ok(getalGoed({antwoord: 300, tol: 0}, 300));
});

test('elke techniek-kern gebruikt de gedeelde getalcontrole', async () => {
  for (const lab of LABS) {
    const K = await import(`../../site/techniek/${lab}/kern.js`);
    assert.equal(K.getalGoed, getalGoed, `${lab} heeft nog een eigen getalGoed`);
  }
});

test('afgeronde antwoorden in gegenereerde vragen zijn goed (2 decimalen en 3 significante cijfers)', async () => {
  for (const lab of LABS) {
    const K = await import(`../../site/techniek/${lab}/kern.js`);
    let rng = 12345; const rnd = () => ((rng = (rng * 1103515245 + 12345) % 2147483648) / 2147483648);
    for (let niveau = 1; niveau <= 7; niveau++) {
      for (let i = 0; i < 150; i++) {
        let q; try { q = K.maakVraag(niveau, rnd); } catch { continue; }
        for (const s of q?.stappen ?? []) {
          if (s.soort !== 'getal' || !Number.isFinite(s.antwoord) || s.antwoord === 0) continue;
          const twee = Math.round(s.antwoord * 100) / 100;
          const sig = Number(s.antwoord.toPrecision(3));
          if (twee !== 0 && s.tol !== 0) assert.ok(K.getalGoed(s, twee), `${lab} ${q.tag} ${s.titel}: ${s.antwoord} → ${twee}`);
          if (s.tol !== 0) assert.ok(K.getalGoed(s, sig), `${lab} ${q.tag} ${s.titel}: ${s.antwoord} → ${sig}`);
        }
      }
    }
  }
});

test('de oefenmotor rekent een netjes afgerond antwoord goed', () => {
  const stap = {soort: 'getal', antwoord: 0.107, tol: 0.107 * 0.02};
  assert.equal(controleer(stap, '0,11').goed, true);
  assert.equal(controleer(stap, '0,12').goed, false);
});

test('alle zeven kernen geven aanwijzingen voor teken en schaalfactoren', async () => {
  for (const lab of LABS) {
    const {getalDenkfout} = await import(`../../site/techniek/${lab}/kern.js`);
    for (const factor of [10, 100, 1000, 60, 3600]) {
      const stap = {antwoord: 24, eenheid: 'W'};
      assert.match(getalDenkfout(stap, 24 * factor), new RegExp(`${factor} keer te groot`), lab);
      assert.match(getalDenkfout(stap, 24 / factor), new RegExp(`${factor} keer te klein`), lab);
    }
    assert.match(getalDenkfout({antwoord: -13}, 13), /teken/);
    assert.match(getalDenkfout({antwoord: 303.15, eenheid: 'K'}, 30), /kelvin/);
    assert.equal(getalDenkfout({antwoord: 0}, 6), '');
  }
});

test('eenheidsinvoer kan een verwisseling van grootheden herkennen', () => {
  const stap = {soort: 'getal', antwoord: 24, eenheid: 'kW', tol: 0.01};
  assert.equal(controleer(stap, '24 kW').goed, true);
  assert.match(controleer(stap, '24 kWh').tekst, /energie per tijd/);
  assert.match(controleer({...stap, eenheid:'kN'}, '24 bar').tekst, /kracht per oppervlakte/);
  assert.match(controleer({...stap, eenheid:'V'}, '24 A').tekst, /stroomsterkte/);
  assert.match(controleer({...stap, eenheid:'mm'}, '24 cm').tekst, /in mm/);
  assert.equal(controleer(stap, '24,0').goed, true);
  assert.equal(controleer(stap, '2e-2').goed, false);
});

test('een te grof afgeronde waarde krijgt feedback zonder het antwoord te tonen', () => {
  const stap = {soort:'getal', antwoord:0.006, tol:0.0001, digits:3};
  assert.match(controleer(stap, '0,01').tekst, /te grof afgerond/);
  assert.match(controleer(stap, '0').tekst, /te grof afgerond/);
  assert.equal(controleer(stap, '0,006').goed, true);
});
