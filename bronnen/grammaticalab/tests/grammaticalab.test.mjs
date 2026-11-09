// Snelle controle van de zinnenbank en de uitleg van het Grammaticalab (zonder browser).
// node --test bronnen/grammaticalab/tests/grammaticalab.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ONDERWERPEN, VOORBEELDEN, maakZin, antwoord, stappen, waarom } from '../../../site/nederlands/grammaticalab/uitleg.js';

const NIVEAUS = ['1F', '2F', '3F'];
const bank = Object.fromEntries(await Promise.all(NIVEAUS.map(async n => [n, (await import(`../../../site/nederlands/grammaticalab/zinnen-${n}.js`)).default])));

test('elke zin is intern consistent', () => {
  for (const n of NIVEAUS) for (const r of bank[n]) {
    const s = maakZin(r), k = r.k.split(' ');
    assert.equal(s.t.length, s.p.length, r.t);
    const geldig = ids => ids.every(i => Number.isInteger(i) && i >= 0 && i < s.t.length && s.p[i] !== '.');
    if (k.some(x => ['pv', 'wg', 'og', 'lv', 'mv'].includes(x))) {
      assert.ok(s.p[s.v] === 'w', `pv is geen werkwoord: ${r.t}`);
      if (k.includes('wg')) assert.ok(s.w.includes(s.v) && geldig(s.w), `pv hoort bij wg: ${r.t}`);
    }
    if (k.includes('og')) assert.ok(s.o.length && geldig(s.o) && !s.o.some(i => s.w.includes(i)), `onderwerp: ${r.t}`);
    if (k.includes('lv')) assert.ok(Array.isArray(s.l) && geldig(s.l) && !s.l.some(i => s.o.includes(i) || s.w.includes(i)), `lv: ${r.t}`);
    if (k.includes('mv')) assert.ok(Array.isArray(s.m) && geldig(s.m) && !s.m.some(i => s.l.includes(i)), `mv: ${r.t}`);
    for (const d of ['zn', 'lw', 'bn', 'vn']) if (k.includes(d)) assert.ok(antwoord(s, d).length, `${d} leeg: ${r.t}`);
    // namen tellen niet als zn (besluit JT): geen woord met hoofdletter midden in de zin als zn-antwoord
    if (k.includes('zn')) assert.ok(!antwoord(s, 'zn').some(i => i > 0 && /^\p{Lu}/u.test(s.t[i])), `naam als zn: ${r.t}`);
    // afhankelijkheid: lv vraagt eerst gezegde en onderwerp
    if (k.includes('lv')) assert.ok(k.includes('og') && k.includes('wg'));
    if (k.includes('mv')) assert.ok(k.includes('lv'));
    if (n === '1F') for (const d of ['lv', 'mv']) if (k.includes(d)) assert.ok(antwoord(s, d).length, `1F zonder ${d}: ${r.t}`);
  }
});

test('Oefenen heeft per onderwerp en niveau genoeg nagekeken zinnen', () => {
  for (const n of NIVEAUS) for (const o of ONDERWERPEN) {
    const pool = bank[n].filter(r => r.n && r.k.split(' ').includes(o.id));
    assert.ok(pool.length >= 40, `${o.id} ${n}: ${pool.length}`);
    if (o.id === 'lv' || o.id === 'mv') assert.ok(pool.filter(r => (o.id === 'lv' ? r.l : r.m)?.length).length >= 10, `${o.id} ${n} met voorwerp`);
  }
});

test('Vrij proberen heeft een grotere voorraad', () => {
  for (const n of NIVEAUS) for (const o of ONDERWERPEN)
    assert.ok(bank[n].filter(r => r.k.split(' ').includes(o.id)).length >= 150, `${o.id} ${n}`);
});

test('uitleg: voorbeelden kloppen en elke stap heeft tekst', () => {
  for (const o of ONDERWERPEN) for (const v of VOORBEELDEN[o.id]) {
    const s = maakZin(v);
    assert.equal(s.t.length, s.p.length, v.zin);
    const st = stappen(s, o.id);
    assert.ok(st.length >= 1);
    for (const x of st) assert.ok(x.titel && x.tekst && !/undefined|NaN/.test(x.tekst), `${o.id}: ${v.zin}`);
    assert.ok(!/undefined/.test(waarom(s, o.id)));
  }
});

test('geen zinnen uit de lesmethode', async () => {
  const { readFileSync } = await import('node:fs');
  const bron = readFileSync(new URL('../corpus/1-zinnen-uit-bron.csv', import.meta.url), 'utf8').split('\n').slice(1).map(r => r.split(';')[7]).filter(Boolean);
  const alle = new Set(NIVEAUS.flatMap(n => bank[n].map(r => r.t.split('|').join(' ').replace(/ ([.?!])$/, '$1'))));
  for (const z of bron) assert.ok(!alle.has(z), z);
});
