// Snelle modeltests voor het Gravitatielab (zonder browser).
// Draaien: node --test bronnen/gravitatielab/tests/model.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../../site/natuurkunde/gravitatielab/model.js';

const terugSup = s => s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]/g, c => c === '⁻' ? '-' : String('⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)));

test('bekende waarden kloppen', () => {
  const a = M.HL.aarde;
  assert.ok(Math.abs(M.gm(a) / a.R ** 2 - 9.82) < 0.01, 'g aarde');
  assert.ok(Math.abs(M.vOntsnap(a, a.R) - 11186) < 30, 'ontsnappingssnelheid aarde');
  const T = 86164, r = Math.cbrt(M.gm(a) * T * T / (4 * Math.PI ** 2));
  assert.ok(Math.abs(r - 4.216e7) < 1e5, 'geostationaire straal');
  assert.ok(Math.abs(M.omloop(a, a.R + 410e3) / 60 - 92.7) < 0.5, 'omlooptijd ISS');
});

test('baansoort volgens de energie', () => {
  const a = M.HL.aarde, r = a.R + 400e3;
  assert.equal(M.baanInfo(a, r, M.vCirkel(a, r)).soort, 'cirkel');
  assert.equal(M.baanInfo(a, r, 9000).soort, 'ellips');
  assert.equal(M.baanInfo(a, r, 5000).soort, 'neer');
  assert.equal(M.baanInfo(a, r, M.vOntsnap(a, r) * 1.01).soort, 'weg');
  assert.equal(M.baanInfo(a, a.R, 8000, 90).soort, 'neer');
});

test('het computermodel houdt een cirkelbaan vast en behoudt energie', () => {
  const a = M.HL.aarde, r = a.R + 400e3, v = M.vCirkel(a, r), mu = M.gm(a), T = M.omloop(a, r);
  const s = { x: 0, y: r, vx: -v, vy: 0, t: 0 }, E0 = v * v / 2 - mu / r;
  while (s.t < T) M.modelStap(s, mu, T / 2000);
  const r1 = Math.hypot(s.x, s.y), v1 = Math.hypot(s.vx, s.vy);
  assert.ok(Math.abs(r1 - r) / r < 0.002, 'straal blijft gelijk');
  assert.ok(Math.abs((v1 * v1 / 2 - mu / r1) - E0) / Math.abs(E0) < 0.002, 'energie blijft gelijk');
});

test('zwaartekrachtslinger: even snel t.o.v. Jupiter, sneller t.o.v. de zon', () => {
  const s = M.maakSlinger();
  const a = s.pf[0], z = s.pf.at(-1);
  assert.ok(Math.abs(Math.hypot(a.vx, a.vy) - Math.hypot(z.vx, z.vy)) / s.u < 0.01);
  assert.ok(s.vUit > s.vIn + 5e3);
});

test('getallen lezen en schrijven', () => {
  for (const [t, v] of [['6,67e-11', 6.67e-11], ['6,67·10^-11', 6.67e-11], ['6,67 × 10⁻¹¹', 6.67e-11], ['1,2*10^3 N', 1200], ['−5,9e9', -5.9e9], ['7,7 km/s', 7.7], ['10^5', 1e5]])
    assert.ok(Math.abs(M.leesGetal(t) - v) <= Math.abs(v) * 1e-12, t);
  assert.ok(Number.isNaN(M.leesGetal('abc')));
  assert.equal(M.fmt(6.674e-11, 4), '6,674 × 10⁻¹¹');
  assert.equal(M.fmt(-6.25e7), '−6,25 × 10⁷');
  assert.equal(M.fmt(9.8123), '9,81');
});

test('foutdiagnose bij bekende denkfouten', () => {
  const stap = { ans: 100, diag: [[25, 'kwadraat']] };
  assert.equal(M.controleer(stap, '101').ok, true);
  assert.equal(M.controleer(stap, '25').melding, 'kwadraat');
  assert.match(M.controleer(stap, '-100').melding, /teken/);
  assert.match(M.controleer(stap, '1e5').melding, /factor 10³/);
});

test('alle generatoren maken geldige vragen (vaste seeds)', () => {
  for (const [naam, gen] of Object.entries(M.GENERATORS)) {
    for (let s = 1; s <= 25; s++) {
      M.zetSeed(s * 7919 + naam.length);
      const q = M.opschonen(naam === 'gKModel' ? gen(s % 2 ? 'coach' : 'excel') : gen());
      assert.ok(q.ask && q.big && q.steps.length && q.scene && q.naScene && q.res, `${naam}: velden`);
      for (const st of q.steps) {
        if (st.t === 'num') {
          assert.ok(Number.isFinite(st.ans), `${naam}: antwoord`);
          const getypt = terugSup(M.fmt(st.ans, 4)).replace(' × 10', 'e');
          assert.ok(M.controleer(st, getypt).ok, `${naam}: eigen antwoord ${getypt}`);
          for (const [w] of st.diag || []) assert.ok(!M.dichtbij(w, st.ans, st.tol ?? 0.03), `${naam}: diagnose gelijk aan antwoord`);
        } else if (st.t === 'teken') {
          assert.ok(st.Fz > 0 && st.schaal > 0 && st.alfa > 0 && st.alfa < 60 && Math.abs(st.Fs * Math.cos(st.alfa * Math.PI / 180) - st.Fz) < 1e-6, `${naam}: tekenstap`);
        } else {
          assert.ok(st.opties.length >= 2 && st.goed >= 0 && st.goed < st.opties.length, `${naam}: opties`);
          assert.equal(new Set(st.opties).size, st.opties.length, `${naam}: dubbele opties`);
        }
      }
    }
  }
  for (const k of Object.keys(M.GENERATORS)) assert.ok(M.LEGUIT[k]?.length, `${k}: Leg uit-tekst`);
  M.zetSeed(1);
  for (const L of M.LEVELS) for (let i = 0; i < 6; i++) assert.ok(M.maakVraag(L.id, i, 'excel').steps.some(s => s.kern));
});

test('modelvraag wisselt tussen Coach en Excel zonder het antwoord te veranderen', () => {
  for (let s = 1; s <= 30; s++) {
    M.zetSeed(s); const q = M.opschonen(M.GENERATORS.gKModel('coach'));
    if (!q.code || q.code.leeg === null) continue;
    q.taal = 'coach'; const st = q.steps[0]; st.isModel = true; const goedIndex = st.goed;
    M.wisselTaal(q, 'excel');
    assert.equal(st.opties[goedIndex], M.MODEL.excel[q.code.leeg][1]);
    assert.ok(st.opties.every(o => !o.includes(':=')), 'alles in Excel-vorm');
    M.wisselTaal(q, 'coach');
    assert.equal(st.opties[goedIndex], M.MODEL.coach[q.code.leeg][1]);
  }
});

test('krachten en versnellingen wijzen bij aantrekken naar elkaar toe en bij duwen van elkaar af', () => {
  assert.deepEqual(M.pijlenPaar(6, 1), { links: 1, rechts: -1, aLinks: 1 / 6, aRechts: -1 });
  assert.deepEqual(M.pijlenPaar(6, 1, true), { links: -1, rechts: 1, aLinks: -1 / 6, aRechts: 1 });
  for (const naam of ['gNStoelen', 'gNLancering', 'gNGewicht']) {
    const { scene, naScene } = M.GENERATORS[naam]();
    assert.equal(scene.duwt, true);
    assert.equal(naScene.duwt, true);
  }
  assert.equal(M.GENERATORS.gFBereken().scene.duwt, undefined);
});

test('havo: geldige vragen, zonder stof die alleen bij vwo hoort', () => {
  M.zetSeed(11);
  for (const l of M.LEVELS_HAVO) for (let n = 0; n < 120; n++) {
    const q = M.maakVraag(l.id, n);
    const tekst = JSON.stringify([q.ask, q.big, q.ctx, q.steps, q.legUit]);
    assert.doesNotMatch(tekst, /ontsnap|gravitatie-energie|Kepler|impuls|ellips|elektron|E<sub>g|NaN|undefined/i, q.gen);
    assert.equal(q.steps.filter(s => s.kern).length, 1, q.gen);
    assert.ok(q.legUit?.length, q.gen);
    for (const s of q.steps) if (s.t === 'num') { assert.ok(Number.isFinite(s.ans)); (s.diag || []).forEach(([w]) => assert.equal(M.controleer(s, String(w)).ok, false, q.gen + ' ' + s.titel)); }
      else { assert.equal(new Set(s.opties).size, s.opties.length, q.gen); assert.ok(s.opties[s.goed]); }
  }
});
