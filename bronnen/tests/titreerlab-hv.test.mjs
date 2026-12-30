import test from 'node:test';
import assert from 'node:assert/strict';
import '../../site/scheikunde/titreerlab-hv.js';
const HV = globalThis.TitreerHV, getal = t => +t.replace(',', '.'), kaal = s => s.replace(/[₀-₉]/g, d => '₀₁₂₃₄₅₆₇₈₉'.indexOf(d));
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
function atomen(f) { let q = 0; f = f.replace(/([⁰¹²³⁴-⁹]*)([⁺⁻])$/, (_, n, t) => { q = (n ? +[...n].map(x => SUP.indexOf(x)).join('') : 1) * (t === '⁺' ? 1 : -1); return ''; }); f = kaal(f).replace(/\(([A-Za-z0-9]+)\)(\d+)/g, (_, g, n) => g.repeat(+n));
  const m = { q }; for (const [, e, n] of f.matchAll(/([A-Z][a-z]?)(\d*)/g)) m[e] = (m[e] || 0) + (+n || 1); return m; }
const kant = t => t.split(' + ').reduce((s, x) => { const [, n, f] = x.trim().match(/^(\d+)? ?(\S+)$/), a = atomen(f); for (const e in a) s[e] = (s[e] || 0) + a[e] * (+n || 1); return s; }, { q: 0 });

test('molaire massa klopt met de atoommassa', () => {
  for (const s of [...HV.STOFFEN, ...HV.MAKEN]) { const M = Object.entries(s.atomen).reduce((t, [e, n]) => t + HV.MASSA[e] * n, 0); assert.ok(Math.abs(M - s.M) < .02, `${s.f} ${M}`); const a = atomen(s.f); delete a.q; assert.deepEqual(a, s.atomen); }
  const F = { ...Object.fromEntries(Object.values(HV.REACTIES).map(r => [r.f, r.M])), 'Na₂CO₃': 105.99 }; delete F['CO₃²⁻'];
  for (const [f, M] of Object.entries(F)) { const a = atomen(f); delete a.q; const m = Object.entries(a).reduce((t, [e, n]) => t + HV.MASSA[e] * n, 0); assert.ok(Math.abs(m - M) < .05, `${f} ${m} ${M}`); }
});
test('reacties kloppen in atomen en lading, en de molverhouding staat erin', () => {
  for (const r of Object.values(HV.REACTIES)) { const [l, k] = r.rx.split(' → '); assert.deepEqual(kant(l), kant(k), r.rx);
    const co = f => { const t = l.split(' + ').find(x => x.endsWith(f) && x.replace(/^\d+ /, '') === f); return +(t.match(/^\d+ /) || [1])[0]; }; assert.equal(co(r.f), r.a); assert.equal(co(r.deel), r.b); }
});
test('elke opgave rekent met het getoonde antwoord goed, en geen fout vangt een goed antwoord', () => {
  for (const soort of Object.keys(HV.SOORT)) for (let i = 0; i < 600; i++) { const q = HV.maak(soort, i % 6);
    for (const x of q.regels) { assert.ok(Number.isFinite(x.goed) && x.goed > 0); assert.ok(x.ok(getal(x.tekst)), `${soort} ${x.label} ${x.tekst} ${x.goed}`); }
    assert.doesNotMatch(q.som + q.vraag + q.feiten.join(), /NaN|undefined|Infinity/); assert.ok(q.v === undefined || (q.v >= 5 && q.v <= 45), `${q.p?.naam} ${q.v}`); }
});
test('bekende fouten worden niet goed gerekend', () => {
  const q = HV.maakVerh(0, { k: 'zwavelzuur', cB: .1, vt: 25, v: 17.4, b: .3 }); assert.equal(q.regels[3].tekst, '0,0348');
  assert.ok(!q.regels[2].ok(1.74)); assert.match(q.regels[2].fouten.find(([t]) => t(1.74))[1], /1 : 2/); assert.match(q.regels[2].fouten.find(([t]) => t(3.48))[1], /omgedraaid/);
  const m = HV.maakMol(0, { s: HV.STOFFEN[1], V: 250, m: 1.2, type: 'maken' }); assert.equal(m.regels[0].tekst, '0,0300'); assert.equal(m.regels[1].tekst, '0,120'); assert.match(m.regels[1].fouten.find(([t]) => t(.00012))[1], /1000/);
});
test('gehalte ligt in het verwachte gebied', () => { for (let i = 0; i < 300; i++) { const q = HV.maak('gehalte', i % 3), x = q.regels.at(-1).goed, [a, b] = q.p.pct || q.p.mg; assert.ok(x > a * .97 && x < b * 1.03, `${q.p.naam} ${x}`); } });
