/* Gedeelde controles voor de geschiedenislabs met stappenlab.js: vragen per niveau, uitlegstappen en beelden. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
export const toeval = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
export function goed(teken, b, niv) { const T = teken(b, niv); for (const t of [0, .4, 1.9, 17]) assert.ok(!/NaN|undefined|Infinity|null/.test(T.vast + (T.los?.(t) || '') + (T.boven || '') + T.label), JSON.stringify(b)); assert.ok(T.label.length > 20, 'beschrijving voor de schermlezer'); }
export function controleer({K, teken, WALK, DEEL, FOTO, map}) {
  for (const {id: niv} of K.NIVEAUS) for (const L of K.levelsVoor(niv)) test(`${niv}, ${L.id}: antwoorden kloppen, opties uniek, minstens 6 vragen, beeld is te tekenen`, () => {
    const rijen = K.RIJEN[L.id].filter(K.magOp(niv)), r = toeval(41); assert.ok(rijen.length >= 6, `${rijen.length} vragen`);
    assert.equal(new Set(rijen.map(q => q.v)).size, rijen.length, 'geen dubbele vraag');
    for (let i = 0; i < 60; i++) {
      const Q = K.maakVraag(L.id, niv, r), t = JSON.stringify(Q); assert.ok(!/NaN|undefined|null/.test(t), t); assert.ok(Q.samen && Q.tag && Q.beeld, t);
      for (const s of Q.stappen) if (s.soort === 'volgorde') { assert.ok(s.items.length >= 3 && s.hint, t); assert.equal(new Set(s.items).size, s.items.length); } else { assert.ok(s.opties.includes(s.goed) && s.opties.length === 3, t); assert.equal(new Set(s.opties).size, 3, t); assert.ok(s.hint, t); }
      let b = {...Q.beeld, open: true}; for (const s of [...Q.stappen, {}]) { goed(teken, b, niv); b = {...b, ...s.toon}; }
    }
  });
  test('elke uitlegstap hoort bij een onderdeel en is te tekenen', () => { for (const w of WALK) { assert.ok(DEEL.some(d => d.id === w.deel), w.id); for (const {id: niv} of K.NIVEAUS) goed(teken, typeof w.b === 'function' ? w.b(niv) : w.b, niv); } });
  test('elke foto bestaat, heeft een beschrijving en een bronregel', () => { for (const F of Object.values(FOTO)) { assert.ok(existsSync(new URL(`../../site/geschiedenis/${map}/${F.bestand}`, import.meta.url)), F.bestand); assert.ok(F.alt.length > 15 && F.bron.length > 5); } });
}
