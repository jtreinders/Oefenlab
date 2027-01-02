import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/natuurkunde/wolken-en-onweer/kern.js';
import {teken} from '../../site/natuurkunde/wolken-en-onweer/beeld.js';
import {WALK, DELEN} from '../../site/natuurkunde/wolken-en-onweer/uitleg.js';
const toeval = s => () => (s = (s * 16807) % 2147483647) / 2147483647, bijna = (a, b, p = 1e-2) => assert.ok(Math.abs(a - b) <= Math.abs(b) * p + 1e-12, `${a} ≠ ${b}`);
const goed = b => { const T = teken(b); for (const t of [0, .4, 1.9, 3.3, 7, 17]) assert.ok(!/NaN|undefined|Infinity/.test(T.vast + (T.boven || '') + (T.los?.(t) || '') + T.label + JSON.stringify(T.legenda)), JSON.stringify(b)); return T; };

test('waterdamp, dauwpunt en vochtigheid', () => { bijna(K.maxdamp(0), 4.85); bijna(K.maxdamp(20), 17.3); bijna(K.maxdamp(30), 30.4); for (const T of [0, 5, 15, 28]) bijna(K.dauwpunt(K.maxdamp(T)) + 50, T + 50, 1e-6); bijna(K.vocht(8.62, 20), 50); assert.equal(K.druppels(5, 20), 0); bijna(K.druppels(12.8, 5), 6.0); });
test('wolk, geluid en gevoelstemperatuur (tabel 3 van KNMI TR309)', () => { assert.equal(K.wolkhoogte(24, 12), 1500); bijna(K.luchtbel(24, 12, 1500), 9); assert.equal(K.afstand(9), 3);
  for (const [T, W, G] of [[-10, 5, -13], [-20, 20, -30], [-30, 50, -49], [-20, 80, -38], [-15, 20, -24], [0, 30, -6]]) assert.equal(Math.round(K.gevoel(T, W)), G); assert.equal(K.gevoel(5, 0), 5); });
test('vragen: antwoorden kloppen, opties uniek, beeld is te tekenen', () => {
  for (const L of K.levelsVoor()) { const r = toeval(41); for (let i = 0; i < 200; i++) { const Q = K.maakVraag(L.id, 'vmbo', r), t = JSON.stringify(Q); assert.ok(!/NaN|undefined|Infinity|null/.test(t), t);
    for (const s of Q.stappen) {
      if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed) && s.opties.length > 1, t); assert.equal(new Set(s.opties).size, s.opties.length); }
      else if (s.soort === 'getal') { assert.ok(s.antwoord > 0 && K.kloptStap(s, K.leesGetal(String(+s.antwoord.toPrecision(5)).replace('.', ','))), t); for (const [f] of s.fouten) assert.ok(!K.kloptStap(s, f), t); }
      else if (s.soort === 'klik') assert.ok(s.namen[s.goed] && Object.keys(s.namen).every(n => teken({...Q.beeld, open: true, klik: true}).boven.includes(`data-klik="${n}"`)), t);
    }
    let b = {...Q.beeld, open: true}; for (const s of [...Q.stappen, {}]) { goed(b); b = {...b, ...s.toon}; } } }
});
test('een open vraag verklapt het antwoord niet in het beeld', () => {
  const open = b => { const T = teken({...b, geheim: true, open: true}); return T.vast + T.label + [0, 2, 5, 9].map(t => T.los?.(t) || '').join(''); };
  assert.ok(!/dauwpunt 1|vochtigheid|druppels:|druppels\./.test(open({scene: 'grafiek', T: 20, a: 9.4}))); assert.ok(!/1500/.test(open({scene: 'bel', T: 24, dp: 12}).replace('>1500<', ''))); assert.ok(!/ km|kilometer/.test(open({scene: 'donder', d: 4})));
  const T = teken({scene: 'donder', d: 4, geheimTijd: true}); assert.ok(!/\d+ s</.test(T.los(2)) && !/seconden/.test(T.label));
});
test('elke uitlegstap en elke stand is te tekenen', () => {
  for (const w of WALK) { goed(w.b); assert.ok(DELEN.some(d => d.id === w.deel)); }
  for (let T = 0; T <= 35; T += 5) for (const a of [5, 17, 30]) goed({scene: 'grafiek', T, a}); for (let T = 10; T <= 32; T += 2) for (const dp of [2, 10]) goed({scene: 'bel', T, dp}); for (const fase of [1, 2, 3]) goed({scene: 'lading', fase}); for (let d = 1; d <= 8; d++) goed({scene: 'donder', d}); for (const plek of Object.keys(K.PLEK)) goed({scene: 'veilig', plek}); for (const W of [0, 5, 40, 80]) for (const T of [-15, 10]) goed({scene: 'wind', T, W}); for (const v of [20, 55, 95]) goed({scene: 'zweet', v});
});
