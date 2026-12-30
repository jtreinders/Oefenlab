import test from 'node:test';
import assert from 'node:assert/strict';
import * as HV from '../../site/scheikunde/reactielab-hv.js';
import { STOF, lesReactiebank } from '../../site/gedeeld/chemiegegevens.js';

/* aantal atomen en lading van een formule */
function tel(f) {
  const m = { lading: HV.lading(f) }, s = f.split('^')[0]; let i = 0;
  const groep = () => { const o = {}; while (i < s.length && s[i] !== ')') { let sub;
    if (s[i] === '(') { i++; sub = groep(); i++; } else { const e = s.slice(i).match(/^[A-Z][a-z]?/)[0]; i += e.length; sub = { [e]: 1 }; }
    const n = (s.slice(i).match(/^\d+/) || [''])[0]; i += n.length;
    for (const e in sub) o[e] = (o[e] || 0) + sub[e] * (n ? +n : 1); } return o; };
  return Object.assign(groep(), m);
}
const kant = t => t.split(' + ').reduce((som, x) => { const [, n, f] = x.trim().match(/^(\d+)?\s*(\S+?)(?:\s*\((?:s|l|g|aq)\))?$/), a = tel(f); for (const e in a) som[e] = (som[e] || 0) + a[e] * (n ? +n : 1); return som; }, {});
const alle = Object.entries(HV.REACTIES).flatMap(([set, r]) => r.map(([e]) => [set, e]));

test('elke vergelijking klopt in atomen en in lading', () => {
  for (const [, e] of alle) { const [L, R] = e.split(' -> ').map(kant); assert.deepEqual(L, R, e); }
});
test('de getallen zijn zo klein mogelijk', () => {
  const ggd = (a, b) => b ? ggd(b, a % b) : a;
  for (const [, e] of alle) assert.equal(e.split(/ -> | \+ /).map(x => +(x.match(/^\d+ /) || [1])[0]).reduce(ggd), 1, e);
});
test('elke stof is bekend en geen reactie staat dubbel', () => {
  const bank = Object.values(lesReactiebank()).flat().map(a => a[0].replace(/\s*\((s|l|g|aq)\)/g, ''));
  const kent = new Set([...HV.IONEN.map(i => i[0]), ...HV.ZOUTEN.map(z => z.f), ...HV.BRANDSTOF.map(b => b[0]), ...Object.keys(STOF), ...bank.flatMap(e => e.split(/ -> | \+ /).map(x => x.trim().replace(/^\d+ /, '')))]);
  for (const [, e] of alle) for (const x of e.split(/ -> | \+ /)) { const f = x.trim().replace(/^\d+ /, '').replace(/\s*\(\w+\)$/, m => /^\s*\((s|l|g|aq)\)$/.test(m) ? '' : m); assert.ok(kent.has(f), f); }
  const s = alle.map(a => a[1]); assert.equal(new Set(s).size, s.length);
  for (const e of s) assert.ok(!bank.includes(e), e);
});
test('verbrandingen: producten staan bij de keuzes', () => {
  const k = HV.PRODUCTEN.map(p => p.join('+'));
  for (const [e, ctx] of HV.REACTIES.v) { const p = e.split(' -> ')[1].split(' + ').map(x => x.replace(/^\d+ /, '')).join('+'); assert.ok(k.includes(p), e); assert.equal(/onvolledige/.test(ctx), p !== 'CO2+H2O'); }
});
test('lading lezen en tonen', () => {
  assert.deepEqual(['2+', '+2', '2−', '-2', '0', '+', '−', '3'].map(HV.leesLading), [2, 2, -2, -2, 0, 1, -1, 3]);
  assert.ok(Number.isNaN(HV.leesLading('')) && Number.isNaN(HV.leesLading('+2+')) && Number.isNaN(HV.leesLading('x')));
  assert.deepEqual(['Al^3+', 'SO4^2-', 'Ag^+', 'Cl^-', 'H2O'].map(HV.lading), [3, -2, 1, -1, 0]);
});
