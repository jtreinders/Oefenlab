/* Gedeelde controles voor de geschiedenislabs met stappenlab.js: vragen per niveau, uitlegstappen en beelden. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
export const toeval = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
export function goed(teken, b, niv) { const T = teken(b, niv); for (const t of [0, .4, 1.9, 17]) assert.ok(!/NaN|undefined|Infinity|null/.test(T.vast + (T.los?.(t) || '') + (T.boven || '') + T.label), JSON.stringify(b)); assert.ok(T.label.length > 20, 'beschrijving voor de schermlezer'); }
/** Alle namen van data-klik in een beeld. */
export const klikNamen = T => [...(T.vast + (T.boven || '')).matchAll(/data-klik="([^"]+)"/g)].map(m => m[1]);
export function stapKlopt(teken, s, b, niv, t = JSON.stringify(s)) {
  assert.ok(s.hint, t);
  if (s.soort === 'volgorde') { assert.ok(s.items.length >= 3, t); assert.equal(new Set(s.items).size, s.items.length); }
  else if (s.soort === 'sorteer') { assert.ok(s.items.length >= 4 && s.items.length <= 7, t); assert.equal(new Set(s.items.map(x => x[0])).size, s.items.length, t); s.bakken.forEach((_, j) => assert.ok(s.items.some(x => x[1] === j), 'elk vak krijgt een kaartje')); assert.ok(s.items.every(x => s.bakken[x[1]]), t); }
  else if (s.soort === 'klik') { const N = klikNamen(teken({...b, klik: true}, niv)); assert.ok(N.includes(s.goed), `${s.goed} is niet aan te klikken`); assert.ok(s.namen[s.goed] && N.filter(n => s.namen[n]).length > 2, t); assert.ok(!klikNamen(teken(b, niv)).length, 'buiten de klikstap is niets aan te klikken'); }
  else { assert.ok(s.opties.includes(s.goed) && s.opties.length === 3, t); assert.equal(new Set(s.opties).size, 3, t); }
}
/** Foto's met punten: alles binnen de foto, met naam en tekst. */
export const puntenKloppen = (teken, PUNT, niv, beeld = f => ({scene: 'foto', f})) => test('punten op foto’s kloppen', () => { for (const [f, P] of Object.entries(PUNT)) { assert.ok(P.samen && P.punten.length >= 3, f); for (const [x, y, naam, tekst] of P.punten) assert.ok(x > 0 && x < 1 && y > 0 && y < 1 && naam && tekst.length > 20, f + naam); assert.equal(klikNamen(teken({...beeld(f), punten: true, kies: 1, zien: [0]}, niv)).length, P.punten.length, f); } });
export const besluitenKloppen = (naam, L) => test(naam, () => { for (const b of L) { assert.ok(b.d && b.vraag && b.echt); assert.equal(b.opties.filter(o => o.echt).length, 1, b.vraag); assert.equal(new Set(b.opties.map(o => o.t)).size, b.opties.length); assert.ok(b.opties.every(o => o.g)); } });
export function controleer({K, teken, WALK, DEEL, FOTO, map}) {
  for (const {id: niv} of K.NIVEAUS) for (const L of K.levelsVoor(niv)) test(`${niv}, ${L.id}: antwoorden kloppen, opties uniek, minstens 6 vragen, beeld is te tekenen`, () => {
    const rijen = K.RIJEN[L.id].filter(K.magOp(niv)), r = toeval(41); assert.ok(rijen.length >= 6, `${rijen.length} vragen`);
    assert.equal(new Set(rijen.map(q => q.v)).size, rijen.length, 'geen dubbele vraag');
    for (let i = 0; i < 60; i++) {
      const Q = K.maakVraag(L.id, niv, r), t = JSON.stringify(Q); assert.ok(!/NaN|undefined|null/.test(t), t); assert.ok(Q.samen && Q.tag && Q.beeld, t);
      for (const s of Q.stappen) stapKlopt(teken, s, Q.beeld, niv, t);
      let b = {...Q.beeld, open: true}; for (const s of [...Q.stappen, {}]) { goed(teken, b, niv); b = {...b, ...s.toon}; }
    }
  });
  test('elke uitlegstap hoort bij een onderdeel en is te tekenen', () => { for (const w of WALK) { assert.ok(DEEL.some(d => d.id === w.deel), w.id); for (const {id: niv} of K.NIVEAUS) goed(teken, typeof w.b === 'function' ? w.b(niv) : w.b, niv); } });
  test('elke foto bestaat, heeft een beschrijving en een bronregel', () => { for (const F of Object.values(FOTO)) { assert.ok(existsSync(new URL(`../../site/geschiedenis/${map}/${F.bestand}`, import.meta.url)), F.bestand); assert.ok(F.alt.length > 15 && F.bron.length > 5); } });
}
