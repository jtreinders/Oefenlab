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
  const r = new Function(`const LAB_ID='${id}';${lees('bronnen/wiskundelab/motor.js')}\n${(meta.delen || []).map(d => lees(`bronnen/wiskundelab/delen/${d}.js`)).join('\n')}\n${lees(map + 'hulp.js')}\n${lees(map + 'lab.js')}\n;return {LAB,HULP,getal,zetNiv:n=>{NIV=n;},KB:typeof KB==='undefined'?null:KB,pastVeld};`)();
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
