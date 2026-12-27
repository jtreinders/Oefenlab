import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/natuurkunde/elektriciteit-in-huis/kern.js';
import {teken} from '../../site/natuurkunde/elektriciteit-in-huis/beeld.js';
const toeval = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

test('overbelasting en kortsluiting treffen één groep, lekstroom het hele huis', () => {
  let M = K.huis(['waterkoker', 'oven', 'lamp']); assert.deepEqual([M.uit.wie, M.uit.groep, M.uit.waarom], ['groep', 0, 'overbelasting']); assert.equal(M.werkt('oven'), false); assert.equal(M.werkt('lamp'), true);
  M = K.huis(['waterkoker', 'lamp'], 'kort'); assert.equal(M.uit.groep, 0); assert.equal(M.werkt('lamp'), true);
  M = K.huis(['wasmachine', 'lamp'], 'lek'); assert.equal(M.uit.wie, 'aardlek'); assert.equal(M.werkt('lamp'), false);
  assert.equal(K.huis(['koelkast', 'tv']).uit, null); assert.equal(K.PMAX, 3680);
});
test('aardlekschakelaar: behoud van stroom en grens van 30 mA', () => {
  for (const lek of [true, false]) for (const aarde of [true, false]) for (const raakt of [true, false]) { const M = K.aardlek({lek, aarde, raakt}); assert.ok(Math.abs(M.heen - M.terug - M.lek) < 1e-9); assert.equal(M.uit, lek && (aarde || raakt)); assert.equal(M.gevaar, lek && !aarde); if (aarde) assert.notEqual(M.via, 'mens'); }
});
test('beeld: na het uitschakelen loopt er geen stroom meer in die groep', () => {
  const dots = (B, t) => (teken(B).los(t).match(/r="3.6"/g) || []).length;
  const B = {scene: 'huis', aan: ['waterkoker', 'oven']}; assert.ok(dots(B, 1) > 5); assert.equal(dots(B, 4), 0);
  assert.equal(dots({scene: 'huis', aan: ['wasmachine', 'lamp', 'tv'], fout: 'lek'}, 2), 0); assert.ok(dots({scene: 'huis', aan: ['waterkoker', 'lamp'], fout: 'kort'}, 2) > 0);
  assert.equal(dots({scene: 'aardlek', lek: true, aarde: true}, 2), 0); assert.ok(dots({scene: 'aardlek', lek: true, aarde: false, raakt: false}, 2) > 0);
});
for (const n of K.NIVEAUS) test(`vragen ${n.id}: antwoorden kloppen, opties uniek, schrijfwijze klopt`, () => {
  for (const L of K.levelsVoor(n.id)) { const r = toeval(91); for (let i = 0; i < 200; i++) { const Q = K.maakVraag(L.id, n.id, r), t = JSON.stringify(Q); assert.ok(!/NaN|undefined/.test(t), t); if (!K.vanaf(n.id, 'kb')) assert.ok(!/ · | \/ /.test(t), t);
    for (const s of Q.stappen) if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed)); assert.equal(new Set(s.opties).size, s.opties.length); } else { assert.ok(K.kloptStap(s, K.leesGetal(K.komma(s.antwoord, 5)))); for (const [f] of s.fouten) assert.ok(!K.kloptStap(s, f), `${s.vraag} ${s.antwoord} ${f}`); }
    let b = {...Q.beeld, open: true}; for (const s of [...Q.stappen, {}]) { teken(b); b = {...b, ...s.toon}; } teken({...b, open: false}); } }
});
