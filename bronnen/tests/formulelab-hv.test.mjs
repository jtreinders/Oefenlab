// Formules en namen op havo/vwo: gegevens en structuurformules.
// Draai: node --test bronnen/tests/formulelab-hv.test.mjs
import test from 'node:test'; import assert from 'node:assert/strict';
import * as H from '../../site/scheikunde/formulelab-hv.js';
const tel = f => { const u = {}; f.replace(/([A-Z][a-z]?)(\d*)/g, (_, e, n) => { u[e] = (u[e] || 0) + (+n || 1); return ''; }); return u; };
const telEls = els => els.reduce((u, e) => ({ ...u, [e]: (u[e] || 0) + 1 }), {});
const L = (a, b) => (a === 'H' || b === 'H' ? 1.1 : 1.5);

test('elke structuurformule heeft precies één goede tekening en klopt met de molecuulformule', () => {
  for (const s of H.STRUCTUREN) {
    assert.deepEqual(telEls(H.plan(s).atomen.map(a => a.el)), tel(s.f), s.naam);
    assert.equal(H.oplossingen(s).length, 1, `${s.naam}: ${JSON.stringify(H.oplossingen(s))}`);
    assert.ok(H.controleer(s, H.goed(s)).ok);
    assert.ok(!H.controleer(s, H.goed(s).map(() => 0)).ok);
  }
});
test('dubbele en drievoudige bindingen zitten waar ze horen', () => {
  const max = n => Math.max(...H.goed(H.STRUCTUREN.find(s => s.naam === n)));
  for (const n of ['zuurstof', 'koolstofdioxide', 'etheen', 'methanal', 'ethaanzuur', 'propeen']) assert.equal(max(n), 2, n);
  for (const n of ['stikstof', 'ethyn', 'waterstofcyanide']) assert.equal(max(n), 3, n);
  for (const n of ['ethanol', 'water', 'propaan', 'waterstofperoxide']) assert.equal(max(n), 1, n);
});
test('fouten krijgen een passende melding', () => {
  const w = H.STRUCTUREN.find(s => s.naam === 'water');
  assert.match(H.controleer(w, [2, 1]).msg, /te veel/); assert.match(H.controleer(w, [1, 0]).msg, /nog 1 bij/);
  const e = H.STRUCTUREN.find(s => s.naam === 'etheen'), p = H.plan(e), o = p.plekken.map(() => 0);
  p.plekken.forEach(([a, b], k) => { const h = [p.atomen[a].el, p.atomen[b].el].join(''); if (h === 'HH') o[k] = 1; if (h === 'CC') o[k] = 3; });
  assert.ok(!H.controleer(e, o).ok);
});
test('3D-vormen: geen atomen door elkaar, hoeken kloppen', () => {
  const alle = [...H.STRUCTUREN.map(s => [s.naam, H.vormVan(s, L)]), ...H.EIGEN.map(e => [e.n, H.vormEigen(e, L)]), ...Object.entries(H.ION_GRAAF).map(([k, g]) => [k, H.vorm(...g, L)])];
  for (const [n, g] of alle) for (let i = 0; i < g.atoms.length; i++) for (let j = i + 1; j < g.atoms.length; j++) {
    const d = Math.hypot(...g.atoms[i].p.map((v, k) => v - g.atoms[j].p[k])); assert.ok(d > .95, `${n}: ${i}-${j} ${d.toFixed(2)}`); }
  const hoek = (g, i, a, b) => { const v = [a, b].map(x => g.atoms[x].p.map((q, k) => q - g.atoms[i].p[k])), l = v.map(x => Math.hypot(...x)); return Math.acos((v[0][0] * v[1][0] + v[0][1] * v[1][1] + v[0][2] * v[1][2]) / l[0] / l[1]) * 180 / Math.PI; };
  const v = n => H.vormVan(H.STRUCTUREN.find(s => s.naam === n), L);
  assert.ok(Math.abs(hoek(v('koolstofdioxide'), 1, 0, 2) - 180) < 1); assert.ok(Math.abs(hoek(v('water'), 1, 0, 2) - 109.5) < 1); assert.ok(Math.abs(hoek(v('methanal'), 2, 0, 1) - 120) < 1);
});
test('eigen namen en hydraten', () => {
  for (const e of H.EIGEN) assert.deepEqual(telEls(H.vormEigen(e, L).atoms.map(a => a.el)), tel(e.f), e.n);
  for (const [c, a, n] of H.HYDRATEN) assert.ok(H.TEL[n], c + a);
  assert.equal(new Set(H.EIGEN.map(e => e.n)).size, H.EIGEN.length); assert.ok(H.STRUCTUREN.length >= 30 && H.HYDRATEN.length >= 20);
});
test('zouten met extra ionen: alleen toegestane paren, neutraal', () => {
  const I = Object.fromEntries(H.IONEN_HV.map(i => [i.id, i]));
  assert.ok(H.magHV(I.Li, I.NO2)); assert.ok(!H.magHV(I.Li, I.MnO4)); assert.ok(!H.magHV(I.U6, I.Ac)); assert.ok(H.magHV({ id: 'Na' }, { id: 'Cl' }));
});
