/* Tweede Wereldoorlog en Holocaust. Draai: node --test bronnen/tests/tweede-wereldoorlog.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import * as K from '../../site/geschiedenis/tweede-wereldoorlog/kern.js';
import {teken} from '../../site/geschiedenis/tweede-wereldoorlog/beeld.js';
import {WALK, DELEN} from '../../site/geschiedenis/tweede-wereldoorlog/uitleg.js';
import {FOTO} from '../../site/geschiedenis/tweede-wereldoorlog/fotos.js';
import {EUROPA, AZIE, NEDERLAND} from '../../site/geschiedenis/tweede-wereldoorlog/kaarten.js';
const MAP = new URL('../../site/geschiedenis/tweede-wereldoorlog/', import.meta.url);
const goed = b => { const T = teken(b, 'gt'); assert.ok(!/NaN|undefined|Infinity/.test(T.vast + T.label + JSON.stringify(T.legenda || '')), JSON.stringify(b)); assert.ok(T.label.length > 20); };
const toeval = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

test('de kaarten hebben voor elk moment een status', () => { for (const [L, T] of [[EUROPA, K.EUROPA_TIJD], [AZIE, K.AZIE_TIJD], [NEDERLAND, K.NL_TIJD]]) for (const [naam, st] of L) if (naam !== 'grens') assert.equal(st.length, T.length, naam); });
test('elke stap hoort bij een onderdeel en is te tekenen', () => { for (const w of WALK) { assert.ok(DELEN.some(d => d.id === w.deel), w.id); goed(w.b); } for (const n of K.NIVEAUS) for (const d of DELEN.filter(d => !d.min || K.vanaf(n.id, d.min))) assert.ok(WALK.some(w => w.deel === d.id && (!w.min || K.vanaf(n.id, w.min)))); });
test('alle standen van Vrij proberen zijn te tekenen', () => { for (let m = 0; m < 14; m++) goed({scene: 'maatregelen', m}); for (const id in K.MENSEN) goed({scene: 'mens', id}); for (let m = 0; m < 5; m++) goed({scene: 'rantsoen', m}); for (const i of [0, 1, 2, undefined]) goed({scene: 'keuzes', i}); });
test('elke foto heeft een bestand, een maker, een licentie en een regel in bronnen.csv', () => { const csv = readFileSync(new URL('bronnen.csv', MAP), 'utf8'); for (const [id, f] of Object.entries(FOTO)) { assert.ok(existsSync(new URL('beeld/' + f.bestand, MAP)), id); assert.ok(f.maker && f.licentie && f.alt && f.pagina.startsWith('https://'), id); assert.ok(csv.includes(f.bestand), id); } });
for (const L of K.LEVELS) test(`vragen ${L.id}: antwoorden uniek, hints aanwezig, genoeg vragen op elk niveau`, () => {
  for (const n of K.NIVEAUS.filter(n => K.levelsVoor(n.id).includes(L))) {
    assert.ok(K.poule(L.id, n.id).length >= 12, `${L.id} ${n.id}`);
    const r = toeval(41);
    for (let i = 0; i < 150; i++) { const Q = K.maakVraag(L.id, n.id, r), t = JSON.stringify(Q); assert.ok(!/NaN|undefined|null/.test(t), t); assert.ok(Q.samen && Q.tag, t); goed({...Q.beeld, open: true});
      for (const s of Q.stappen) { assert.ok(s.hint, t); const o = s.soort === 'volgorde' ? s.items : s.opties; assert.equal(new Set(o).size, o.length, t); assert.equal(o.length, s.soort === 'volgorde' ? 4 : 3, t); if (s.goed) assert.ok(o.includes(s.goed)); } }
  }
});
test('het goede antwoord valt niet op doordat het steeds het langst is', () => { let lang = 0, n = 0; for (const L in K.VRAGEN) for (const q of K.VRAGEN[L]) { n++; if (q.f.every(f => q.g.length > f.length)) lang++; } assert.ok(lang / n < .55, `${lang} van ${n}`); });
