/* Labs over kans en statistiek (bronnen/wiskundelab/labs): elke uitlegstap heeft hulp of een reden, elke animatie klopt technisch,
   en de rekenvoorbeelden zijn nagerekend. De oefenvragen zelf test bronnen/wiskundelab/tests/oefenen.test.mjs.
   Draai: node --test bronnen/tests/kans-en-statistiek.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { keur } from './animatie-keuring.mjs';
const lees = p => readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
const el = () => ({ addEventListener() {}, setAttribute() {}, querySelectorAll: () => [], querySelector: () => null, classList: { toggle() {}, add() {} }, style: {}, dataset: {}, appendChild() {} });
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} }; window.addEventListener ??= () => {};
globalThis.document = { addEventListener() {}, querySelector: () => el(), querySelectorAll: () => [], getElementById: () => el(), createElement: () => el(), head: el(), body: el() };
globalThis.location = { search: '' };
for (const p of ['gedeeld/grafiek.js', 'wiskunde/uitlegbeeld.js', 'wiskunde/uitlegrooster.js']) (0, eval)(lees('site/' + p));
const IDS = ['tellen-en-kansregels', 'kansverdelingen', 'steekproef-en-toetsen', 'rente-en-beleggen'].filter(id => existsSync(new URL(`../wiskundelab/labs/${id}/lab.js`, import.meta.url)));
const REKEN = {};
export function laad(id) {
  const map = `bronnen/wiskundelab/labs/${id}/`, meta = JSON.parse(lees(map + 'meta.json')), voor = new Set(Object.keys(window.UitlegHulp.animaties));
  const r = new Function(`const LAB_ID='${id}';${lees('bronnen/wiskundelab/motor.js')}\n${(meta.delen || []).map(d => lees(`bronnen/wiskundelab/delen/${d}.js`)).join('\n')}\n${lees(map + 'hulp.js')}\n${lees(map + 'lab.js')}\n;return {LAB,HULP,getal,zetNiv:n=>{NIV=n;},KB:typeof KB==='undefined'?null:KB,VD:typeof VD==='undefined'?null:VD,pastVeld};`)();
  return { ...r, meta, A: Object.fromEntries(Object.entries(window.UitlegHulp.animaties).filter(([k]) => !voor.has(k))) };
}
const schoon = (t, waar) => assert.ok(!/NaN|undefined|Infinity|null|\[object/.test(t), `${waar}: ${String(t).match(/.{0,60}(NaN|undefined|Infinity|null|\[object).{0,40}/)?.[0]}`);
const keurBeeld = (sc, waar) => { assert.ok(sc && sc.svg && sc.alt, waar); schoon(sc.svg + sc.alt, waar); };
for (const id of IDS) {
  const L = laad(id), { LAB, HULP } = L; REKEN[id] = L;
  test(`${id}: uitleg, hulpteksten en animaties`, () => {
    const st = LAB.WALKS.flatMap(w => w.s); assert.equal(new Set(st.map(s => s.id)).size, st.length);
    st.forEach(s => { schoon(s.t + s.p, s.id); keurBeeld(s.sc(), s.id); });
    assert.deepEqual(Object.keys(HULP).filter(k => k !== 'vervolg').sort(), st.map(s => s.id).sort());
    for (const [k, h] of Object.entries(HULP)) { if (k === 'vervolg') continue; assert.ok(h.geen || h.snap || h.meer, k); for (const w of ['snap', 'meer']) if (h[w]) { const n = h[w].replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length; assert.ok(n >= 12 && n <= 110, `${k} ${w}: ${n} woorden`); } }
    for (const v of [...HULP.vervolg, ...Object.values(HULP).flatMap(h => h.voorkennis || [])]) if (v.naar) lees('site/wiskunde/' + v.naar);
    const tekst = JSON.stringify(HULP); assert.ok(Object.keys(L.A).length >= 8);
    for (const [k, a] of Object.entries(L.A)) { const T = Array.from({ length: a.fasen }, (_, i) => a.teken(i / (a.fasen - 1)).tekst); keur({ FASEN: a.fasen, teksten: () => T, beeld: a.teken }); assert.ok(tekst.includes(`data-uh-anim=\\"${k}\\"`), `${k} staat in geen hulptekst`); }
    for (const [, k] of tekst.matchAll(/data-uh-anim=\\"([^"\\]+)/g)) assert.ok(L.A[k], `${k} bestaat niet`);
    keurBeeld(LAB.startBeeld(), 'start');
  });
}
const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} ≠ ${b}`);
test('tellen en kansregels: de voorbeelden in de uitleg nagerekend', () => {
  const K = REKEN['tellen-en-kansregels'].KB;
  assert.equal(K.nPr(8, 3), 336); assert.equal(K.fac(5), 120); assert.equal(K.nCr(4, 2), 6); assert.equal(K.nCr(5, 2), 10); assert.equal(K.nCr(6, 2), 15); assert.equal(K.nCr(12, 4), 495);
  assert.equal(K.nCr(4, 1) * K.nCr(6, 2), 60); assert.equal(K.nCr(10, 3), 120); bijna(3 * 4 / 10 * 6 / 9 * 5 / 8, .5); assert.equal((18 + 14 - 6) / 40, .65); assert.equal(K.kd(6 / 14), '0,429');
  bijna(18 / 40 * 14 / 40, .1575); assert.equal(K.kd(90 / 585), '0,154'); assert.equal(K.fac(6) / K.fac(3) / K.fac(2), 60); assert.equal(K.nCr(3, 2) * 4, 12);
});
if (REKEN.kansverdelingen) test('kansverdelingen: de voorbeelden in de uitleg nagerekend', () => {
  const { VD: V, KB: K } = REKEN.kansverdelingen;
  assert.equal(K.kd(V.bin(5, .6, 3)), '0,346'); assert.equal(K.kd(V.binCum(5, .6, 3)), '0,663'); assert.equal(K.kd(1 - V.binCum(5, .6, 3)), '0,337'); assert.equal(K.kd(Math.sqrt(24), 2), '4,90');
  assert.equal(K.kd(V.norm(190, Infinity, 180, 7)), '0,077'); assert.equal(K.kd(180 + 7 * V.phiInv(.9), 1), '189,0'); assert.equal(K.kd(V.norm(-Infinity, 55.5, 60, Math.sqrt(24))), '0,179');
  assert.equal(K.kd(V.pois(3, 2)), '0,224'); assert.equal(K.kd(.7 ** 3 * .3), '0,103'); assert.equal(K.kd(V.norm(179.5, 180.5, 180, 7)), '0,057'); bijna(K.nCr(4, 1) * K.nCr(6, 2) / K.nCr(10, 3), .5); assert.equal(K.kd(V.bin(3, .4, 1)), '0,432');
  // bekende tabelwaarden voor de rekenkern
  bijna(V.phi(1.96), .9750021, 1e-6); bijna(V.phiInv(.975), 1.959964, 1e-5); bijna(V.chi(3.841459, 1), .95, 1e-6); bijna(V.chi(9.487729, 4), .95, 1e-6); bijna(V.student(2.228139, 10), .975, 1e-6); bijna(V.tInv(.975, 5), 2.570582, 1e-5); bijna(V.som(k => V.pois(4, k), 0, 60), 1, 1e-9);
});
if (REKEN['steekproef-en-toetsen']) test('steekproef en toetsen: de voorbeelden in de uitleg nagerekend', () => {
  const { VD: V, KB: K } = REKEN['steekproef-en-toetsen'], s = Math.sqrt(.24 / 100), phi = (30 * 32 - 20 * 18) / Math.sqrt(50 * 50 * 48 * 52);
  assert.equal(K.kd(s), '0,049'); assert.equal(K.kd(.6 - 2 * s), '0,502'); assert.equal(K.kd(.6 + 2 * s), '0,698'); assert.equal(K.kd(phi, 2), '0,24'); assert.equal(K.kd(100 * phi * phi, 2), '5,77'); bijna(V.chiInv(.95, 1), 3.8415, 1e-3);
  assert.equal(K.kd(1 - V.binCum(20, .5, 14)), '0,021'); assert.equal(K.kd(V.norm(-Infinity, 496, 500, 2)), '0,023'); assert.equal(K.kd(V.tInv(.975, 3), 2), '3,18'); assert.equal(K.kd(V.tInv(.975, 30), 2), '2,04');
  const x = [1, 2, 3, 4, 5, 6, 7, 8], y = [4.1, 5.2, 5.1, 6.4, 6.6, 7.9, 7.6, 8.8], g = a => a.reduce((p, q) => p + q) / 8, S = (a, b) => a.reduce((t, v, i) => t + (v - g(a)) * (b[i] - g(b)), 0); assert.equal(K.kd(S(x, y) / Math.sqrt(S(x, x) * S(y, y)), 2), '0,98');
});
if (REKEN['rente-en-beleggen']) test('rente en beleggen: de voorbeelden in de uitleg nagerekend', () => {
  const k = REKEN['rente-en-beleggen'].KB.kd;
  assert.equal(k(1000 * 1.05 ** 10, 2), '1628,89'); assert.equal(k(1.3 ** (1 / 8), 4), '1,0333'); assert.equal(k(Math.log(2) / Math.log(1.05), 1), '14,2'); assert.ok(1.05 ** 14 < 2 && 1.05 ** 15 > 2); assert.equal(k(1.01 ** 12, 4), '1,1268'); assert.equal(k(1000 / 1.04 ** 5, 2), '821,93');
  assert.equal(k(100 * (1.05 ** 3 + 1.05 ** 2 + 1.05), 2), '331,01'); assert.equal(k((1 + 1 / 12) ** 12), '2,613'); assert.equal(k(1000 / 1.04 ** 3, 0), '889'); bijna((1 - .8) / (1.2 - .8), .5); assert.equal(k(100 / 1.04, 2), '96,15');
});
