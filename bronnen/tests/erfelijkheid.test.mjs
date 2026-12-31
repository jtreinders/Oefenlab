/* Erfelijkheid, vmbo en havo: rekenmodel, vragen en beelden. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { controleerLab } from './biologie-lab.mjs';
import { nepBrowser, tekenAlles } from './beweging.mjs';
nepBrowser(); globalThis.document ??= { querySelector: () => null };
const B = '../../site/biologie/erfelijkheid/', M = await import(B + 'model.js'), { levels } = await import(B + 'vragen.js'), { SCENES, raakPersoon } = await import(B + 'beeld.js'), I = await import(B + 'inhoud.js'), { HULP } = await import(B + 'uitleghulp.js');
const g = s => s.split('.');

test('kruisingen geven de bekende kansen', () => {
  const K = [['hond', 'B.b', 'B.b', 'bruin', 25], ['hond', 'B.b', 'b.b', 'bruin', 50], ['erwt', 'A.A', 'a.a', 'paars', 100], ['inter', 'R.W', 'R.W', 'roze', 50], ['taai', 'T.t', 'T.t', null, 25], ['bloed', 'A.0', 'B.0', 'AB', 25], ['bloed', 'A.0', 'B.0', '0', 25]];
  for (const [k, m, v, f, p] of K) { const r = M.kruis(k, g(m), g(v)); assert.equal(f ? r.fen[f] : Math.min(...Object.values(r.fen)), p, `${k} ${m} × ${v}`); }
});
test('letale factor: twee van de drie levende jongen is een dwerg', () => { const r = M.vakjes(['D', 'd'], ['D', 'd']).map(x => x.join('')).filter(x => x !== 'DD'); assert.equal(r.length, 3); assert.equal(r.filter(x => x.includes('D')).length, 2); });
test('een groot nest komt dicht bij de verwachting', () => { const n = M.nest('hond', ['B', 'b'], ['B', 'b'], 4000, 5), t = n.filter(x => !(x.g || x).includes('B')).length / 4000; assert.ok(Math.abs(t - .25) < .03, `${t}`); });
test('stamboom: albinisme past alleen bij recessief, P alleen bij dominant', () => {
  assert.equal(M.leidAf(M.STAM.albino, 'dom'), null); assert.equal(M.leidAf(M.STAM.p, 'rec'), null);
  const l = M.leidAf(M.STAM.albino); for (const [w, t] of Object.entries({ 'I-1': 'Aa', 'I-2': 'Aa', 'II-1': 'aa', 'II-2': 'Aa', 'II-3': 'Aa', 'II-4': 'A?', 'II-5': 'aa', 'III-1': 'A?', 'III-2': 'aa', 'III-3': 'Aa' })) assert.equal(M.toonGeno(l[w]), t, w);
});
test('stambomen: elke familie heeft een oplossing en elke persoon is aan te tikken', () => { for (const [id, s] of Object.entries(M.STAM)) assert.ok(M.leidAf(s), id); assert.equal(raakPersoon('albino', 2, 2) || null, null); });
for (const niv of ['vmbo', 'havo']) test(`${niv}: vragen, uitleg en beelden`, () => {
  const L = levels(niv), K = I.kies(niv); controleerLab(L);
  for (const r of K.REEKSEN) for (const s of r.stappen) { if (s.sc.type !== 'foto') assert.ok(I.beschrijf(s.sc)?.length > 20, s.id); assert.ok(HULP[s.id]?.snap || HULP[s.id]?.geen, `hulp bij ${s.id}`); }
  assert.ok(tekenAlles({ SCENES, LEVELS: L, REEKSEN: K.REEKSEN, SITUATIES: K.SITUATIES, STAND: { ...I.STAND, niv } }) > 60);
});
test('vmbo krijgt geen havostof', () => { const K = I.kies('vmbo'), t = JSON.stringify([K.REEKSEN, K.SITUATIES, levels('vmbo').map(l => l.title)]); for (const w of ['autosoom', 'X-chromosomaal', 'letale', 'multipele', 'recombinatie', 'gekoppeld']) assert.ok(!t.includes(w), w); });
test('elke hulptekst hoort bij een stap', () => { const ids = new Set(I.REEKSEN.flatMap(r => r.stappen.map(s => s.id))); for (const k of Object.keys(HULP)) assert.ok(k === 'vervolg' || ids.has(k), k); });
