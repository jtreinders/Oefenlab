/* Stoffen om je heen: gegevens, opgaven, uitleg en beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
const map = '../../site/scheikunde/stoffen-om-je-heen/';
const K = await import(map + 'kern.js'), {teken} = await import(map + 'beeld.js'), {WALK} = await import(map + 'uitleg.js'), {HULP} = await import(map + 'uitleghulp.js');
const toeval = s => () => (s = s * 16807 % 2147483647) / 2147483647;
const heel = B => { const T = teken(B), z = T.vast + (T.los ? T.los(0) + T.los(1.7) + T.los(T.eind) : '') + T.label; assert.doesNotMatch(z, /NaN|undefined/, JSON.stringify(B)); assert.ok(T.label.length > 20); for (const [, m] of z.matchAll(/font-size="([\d.]+)"/g)) assert.ok(+m >= 14, `${B.scene}: letters van ${m} px`); };
test('E-nummers staan in de goede groep', () => {
  for (const p of Object.keys(K.PROD)) for (const [e, functie] of K.enummers(p)) { const g = K.groep(e); assert.ok(g, e); assert.ok(g[2].includes(functie), `${e}: ${functie}`); }
  assert.equal(K.groep('E160a')[2], 'kleurstof'); assert.equal(K.groep('E967')[2], 'zoetstof');
});
test('cement: steeds meer gereageerd, en zonder water staat het stil', () => {
  for (let d = 1; d <= 28; d++) assert.ok(K.gereageerd(d) > K.gereageerd(d - 1)); assert.equal(K.gereageerd(28), 1); assert.equal(K.cement(20, true), K.cement(1, false)); assert.equal(K.gereageerd(0), 0);
});
test('carbid en voorraad', () => { assert.ok(Math.abs(K.ethyn(6) - 200) < 1e-6); assert.equal(K.ethyn(0), 0); assert.equal(K.jaren(.5), 200); assert.equal(K.jaren(0), 100); });
test('afval: elke bak bestaat en elke manier is compleet', () => {
  for (const [i, I] of Object.entries(K.ITEM)) { assert.ok(K.BAK[I.bak], i); for (const geheim of [true, false]) heel({scene: 'afval', id: i, geheim}); }
  for (const b of Object.keys(K.BAK)) assert.ok(Object.values(K.ITEM).some(I => I.bak === b), b);
  for (const id of Object.keys(K.WEG)) for (const geheim of [true, false]) heel({scene: 'weg', id, geheim});
});
test('alle standen van Vrij proberen geven een heel beeld', () => {
  for (const p of Object.keys(K.PROD)) { heel({scene: 'etiket', p}); for (const [e] of K.enummers(p)) heel({scene: 'etiket', p, e}); }
  for (const soort of ['verf', 'perm']) for (const s of [0, 1, 2, 3]) heel({scene: 'haar', soort, s});
  for (let d = 0; d <= 28; d += 4) for (const droog of [true, false]) heel({scene: 'cement', d, droog});
  for (let v = 0; v <= 10; v++) heel({scene: 'carbid', v}); for (let r = 0; r <= 80; r += 5) heel({scene: 'voorraad', r: r / 100});
});
test('opgaven', () => {
  const r = toeval(7);
  for (const l of K.levelsVoor('vmbo')) for (let i = 0; i < 400; i++) {
    const v = K.maakVraag(l.id, 'vmbo', r); let B = v.beeld;
    assert.ok(v.prompt && v.samen && v.stappen.length, l.id); assert.doesNotMatch(JSON.stringify(v), /NaN|undefined|Infinity/);
    for (const s of v.stappen) {
      if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed)); assert.ok(s.opties.length > 1 && new Set(s.opties).size === s.opties.length); assert.ok(s.hint); }
      else { assert.ok(K.kloptStap(s, K.leesGetal(K.komma(s.antwoord))), `${l.id}: ${s.antwoord}`); for (const [x] of s.fouten) assert.ok(!K.kloptStap(s, x)); }
      if (s.toon) B = {...B, ...s.toon};
      if (i < 40) { heel(v.beeld); heel(B); }
    }
  }
});
test('elke uitlegstap heeft een beeld en een hulptekst', () => { for (const w of WALK) { heel(w.b); assert.ok(HULP[w.id]?.snap.includes('data-uh-anim') && HULP[w.id].meer, w.id); } });
