/* Gedeelde controles voor de labs van Koken: vragen, antwoorden en beelden. */
import test from 'node:test';
import assert from 'node:assert/strict';
export const toeval = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
export const goed = (teken, b) => { const T = teken(b, 'iedereen'); for (const t of [0, .4, 1.9, 17]) assert.ok(!/NaN|undefined|Infinity|null/.test(T.vast + (T.los?.(t) || '') + T.label), JSON.stringify(b)); assert.ok(T.label.length > 20, 'beschrijving voor de schermlezer'); };
export function vragen(K, teken, rondes = 120) {
  for (const L of K.LEVELS) test(`vragen ${L.id}: antwoorden kloppen, opties uniek, minstens 6 vragen, beeld is te tekenen`, () => {
    const r = toeval(41), gezien = new Set();
    for (let i = 0; i < rondes; i++) {
      const Q = K.maakVraag(L.id, 'iedereen', r), t = JSON.stringify(Q); gezien.add(Q.prompt);
      assert.ok(!/NaN|undefined|Infinity|null/.test(t), t); assert.ok(Q.samen && Q.tag && Q.beeld, t);
      for (const s of Q.stappen) if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed) && s.opties.length > 1, t); assert.equal(new Set(s.opties).size, s.opties.length, t); assert.ok(s.hint, t); } else assert.ok(Number.isFinite(s.antwoord) && s.hint, t);
      let b = {...Q.beeld, open: true}; for (const s of [...Q.stappen, {}]) { goed(teken, b); b = {...b, ...s.toon}; }
    }
    assert.ok(gezien.size >= 6, `${L.id}: ${gezien.size} verschillende vragen`);
  });
}
