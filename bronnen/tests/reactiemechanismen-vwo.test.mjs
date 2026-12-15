// Tests voor het model van het lab Reactiemechanismen (node --test)
import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../../site/scheikunde/reactiemechanismen/model.js';

const SUB = '₀₁₂₃₄₅₆₇₈₉';
/* Tel elementen in een deeltje uit de labels (H₂C, CH₃, Br …) */
function telling(naam) {
  const t = {}, d = M.DEELTJES[naam];
  for (const a of d.atomen) {
    const l = a.l.replace(/[₀-₉]/g, c => SUB.indexOf(c));
    for (const [, el, n] of l.matchAll(/([A-Z][a-z]?)(\d*)/g)) t[el] = (t[el] || 0) + (n ? +n : 1);
  }
  return t;
}
const lading = naam => M.DEELTJES[naam].atomen.reduce((s, a) => s + (a.q === '+' ? 1 : a.q === '−' ? -1 : 0), 0);
const som = namen => namen.reduce((t, n) => { for (const [k, v] of Object.entries(telling(n))) t[k] = (t[k] || 0) + v; return t; }, {});

test('elke stap: atomen en lading blijven behouden', () => {
  for (const m of M.MECHANISMEN) for (const st of m.stappen) {
    assert.deepEqual(som(st.voor), som(st.na), `${m.id} ${st.fase}: atomen`);
    assert.equal(st.voor.reduce((s, n) => s + lading(n), 0), st.na.reduce((s, n) => s + lading(n), 0), `${m.id} ${st.fase}: lading`);
  }
});

test('elke stap: radicalen alleen in de radicaalreactie, ionen alleen in de ionaire', () => {
  const rad = n => M.DEELTJES[n].atomen.some(a => a.rad != null);
  for (const m of M.MECHANISMEN) for (const st of m.stappen) {
    const r = [...st.voor, ...st.na].some(rad);
    assert.equal(r, m.soort === 'radicaal', `${m.id} ${st.fase}`);
  }
});

test('vrije elektronenparen: oktet bij halogeen en zuurstof', () => {
  for (const [naam, d] of Object.entries(M.DEELTJES)) for (const a of d.atomen) {
    if (!/^(Cl|Br|O)$/.test(a.l)) continue;
    const bind = d.bindingen.filter(b => b[0] === a.id || b[1] === a.id).reduce((s, b) => s + b[2], 0);
    const e = 2 * (a.lp?.length || 0) + 2 * bind + (a.rad != null ? 1 : 0);
    assert.equal(e, a.rad != null ? 7 : 8, `${naam} ${a.l}`);
  }
});

test('elektronenpijlen verwijzen naar bestaande atomen en bindingen', () => {
  for (const m of M.MECHANISMEN) for (const st of m.stappen) for (const p of st.pijlen) {
    const d = i => M.DEELTJES[st.voor[i]];
    const [vs, vd, v1, v2] = p.van, [ns, nd, n1, nd2, n2] = p.naar;
    assert.ok(d(vd), m.id);
    if (vs === 'bind') assert.ok(d(vd).bindingen.some(b => (b[0] === v1 && b[1] === v2) || (b[0] === v2 && b[1] === v1)), `${m.id}: binding ${v1}-${v2}`);
    if (vs === 'rad') assert.ok(d(vd).atomen.find(a => a.id === v1).rad != null, `${m.id}: los elektron`);
    if (vs === 'lp') assert.ok(d(vd).atomen.find(a => a.id === v1).lp.includes(v2), `${m.id}: vrij paar`);
    assert.ok(d(nd).atomen.some(a => a.id === n1), `${m.id}: doel`);
    if (ns === 'tussen') assert.ok(d(nd2).atomen.some(a => a.id === n2), `${m.id}: doel 2`);
  }
});

test('fasen van radicaalstappen: radicalen tellen', () => {
  const r = t => (t.match(/·/g) || []).length + (t.match(/2 Cl·|2 Br·/g) ? 1 : 0);
  for (const s of M.RADICAALSTAPPEN) {
    const [l, rr] = s.v.split('→').map(r);
    assert.equal(s.f, l === 0 ? 'initiatie' : rr === 0 ? 'terminatie' : 'propagatie', s.v);
  }
});
