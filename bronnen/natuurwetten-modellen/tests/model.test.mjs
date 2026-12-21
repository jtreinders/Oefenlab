// Snelle modeltests voor Natuurwetten en modellen (zonder browser).
// Draaien: node --test bronnen/natuurwetten-modellen/tests/model.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../../site/natuurkunde/natuurwetten-modellen/model.js';

const bijna = (a, b, tol, wat) => assert.ok(Math.abs(a - b) <= tol * Math.abs(b), `${wat}: ${a} ≠ ${b}`);

test('veer: periode volgt T = 2π√(m/C)', () => {
  const Mo = M.modelVan('veer'), p = { C: 0.3, m: 0.5, u0: 2 }, r = M.draai(Mo, p), T = 2 * Math.PI * Math.sqrt(p.m / p.C);
  const nul = []; for (let i = 1; i < r.pts.length; i++) if (r.pts[i - 1].u > 0 && r.pts[i].u <= 0) nul.push(r.pts[i].t);
  bijna(nul[1] - nul[0], T, 0.02, 'periode');
  assert.ok(Math.max(...r.pts.map(q => Math.abs(q.u))) < 2.1, 'amplitude blijft');
});

test('verval: na één halveringstijd de helft', () => {
  const Mo = M.modelVan('verval'), r = M.draai(Mo, { th: 5 }), q = r.pts.reduce((b, x) => Math.abs(x.t - 5) < Math.abs(b.t - 5) ? x : b);
  bijna(q.N, 5e5, 0.01, 'N na t½');
});

test('val: eindsnelheid √(mg/k) en stoppen op de grond', () => {
  const Mo = M.modelVan('val'), p = { m: 0.5, kw: 0.01, h0: 200 }, r = M.draai(Mo, p);
  assert.ok(r.gestopt, 'model stopt');
  bijna(-r.pts.at(-1).v, Math.sqrt(p.m * M.g / p.kw), 0.02, 'eindsnelheid');
});

test('planeet: alleen bij macht −2 een gesloten baan', () => {
  // hoek van het tweede periheliumpunt (kleinste r) ten opzichte van de start
  const draaiing = macht => { const r = M.draai(M.modelVan('planeet'), { macht, vx: 1.2 }), d = r.pts.map(q => Math.hypot(q.x, q.y));
    const min = []; for (let i = 1; i < d.length - 1; i++) if (d[i] < d[i - 1] && d[i] <= d[i + 1] && r.pts[i].t > 20) min.push(i);
    const q = r.pts[min[0]]; return Math.abs(Math.atan2(q.x, q.y)) * 180 / Math.PI; };
  assert.ok(draaiing(-2) < 3, 'macht −2: perihelium blijft op zijn plek');
  assert.ok(draaiing(-1.96) > 5, 'macht −1,96: perihelium schuift op');
});

test('zonneauto rijdt bijna met v = ∛(P/k)', () => {
  const Mo = M.modelVan('zonneauto'), p = { Pm: 300, kw: 0.06, m: 300 }, r = M.draai(Mo, p);
  const mid = r.pts.reduce((b, x) => Math.abs(x.t - 25200) < Math.abs(b.t - 25200) ? x : b);
  bijna(mid.v, Math.cbrt(300 / 0.06), 0.03, 'snelheid op het middaguur');
});

test('uitrijden: meting stopt en echte parameters passen', () => {
  const m = M.uitrijMeting(); assert.ok(m.length > 10 && m.length < 40);
  const r = M.draai(M.modelVan('uitrijden'), M.UITRIJ_ECHT); assert.ok(r.gestopt);
});

test('meetreeksen: goede assen geven een rechte lijn en de juiste grootheid', () => {
  const echt = { slinger: 9.81, koord: 87, licht: 40, water: 0.56, val: 9.81 };
  for (const d of M.DATA) {
    for (const [sleutel, c] of Object.entries(d.combos)) {
      const [tx, ty] = sleutel.split('|'), fit = M.lijnDoorOorsprong(M.transformeer(d, M.meetpunten(d), tx, ty));
      assert.ok(fit.recht, `${d.id} ${sleutel} recht`);
      bijna(c.uit(fit.rc), echt[d.id], 0.05, `${d.id} ${sleutel}`);
    }
    assert.ok(!M.lijnDoorOorsprong(M.transformeer(d, M.meetpunten(d), 'x', 'y')).recht, `${d.id}: ruwe assen niet recht`);
  }
});

test('behoudswetten: botsing, zonnecel en kring', () => {
  assert.deepEqual(M.botsing(1, 1, 3).raak.map(v => +v.toFixed(9)), [0, 3]);
  const o = M.botsing(1, 3, 2), c = M.behoudCheck(1, 3, 2, o.raak[0], o.raak[1]);
  bijna(c.E, 1, 1e-9, 'energie'); bijna(c.p, 1, 1e-9, 'impuls');
  const z = M.zonnecel(0.5); bijna(z.elek, 0.5, 1e-9, 'optimum'); bijna(z.elek + z.warmte + z.nietGeabs, 1, 1e-9, 'som');
  const k = M.kring(12, 20, 30, 60); bijna(k.I2 + k.I3, k.I, 1e-9, 'knooppunt'); bijna(k.U1 + k.Up, 12, 1e-9, 'kring');
  const w = M.worp(12, 0.5, 0), e = w.uit.at(-10); bijna(e.Ek + e.Ez + e.Q, w.E0, 0.02, 'energie in de worp');
});

test('elk Coach-gat bestaat ook in Excel', () => {
  for (const [id, gaten] of Object.entries(M.GAT)) { const Mo = M.modelVan(id);
    for (const [key, f] of Object.entries(gaten)) {
      assert.ok(Mo.coach.some(r => r[0] === key), `${id}.${key} coach`); assert.ok(Mo.excel.regels.some(r => r[0] === key), `${id}.${key} excel`);
      assert.equal(f.coach.length, f.excel.length, `${id}.${key} even veel afleiders`);
    } }
});

test('alle vraaggenerators geven geldige vragen, ook na wisselen van Coach naar Excel', () => {
  for (let seed = 1; seed <= 60; seed++) for (const L of M.LEVELS) for (const taal of ['coach', 'excel']) {
    M.zetSeed(seed * 7 + L.id);
    const q = M.maakVraag(L.id, seed % 6, taal, []);
    assert.ok(q.ask && q.big && q.steps.length && q.scene && q.naScene, q.gen);
    for (const s of q.steps) {
      if (s.t === 'num') assert.ok(Number.isFinite(s.ans), `${q.gen}: ${s.titel}`);
      else { assert.ok(s.opties.length >= 2 && s.goed >= 0, `${q.gen}: ${s.titel}`); assert.equal(new Set(s.opties).size, s.opties.length, `${q.gen}: dubbele opties`); }
    }
    if (q.code || q.gen === 'e6Voorwaarde') { const goed = q.steps[0].opties[q.steps[0].goed]; M.wisselTaal(q, taal === 'coach' ? 'excel' : 'coach'); const st = q.steps[0];
      assert.notEqual(st.opties[st.goed], undefined); if (q.code) assert.ok(st.opties.includes(st.uitw), `${q.gen}: uitwerking hoort bij de opties`); void goed; }
  }
  M.zetSeed(null);
});
