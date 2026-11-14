// Snelle controle van de zinnenbank en de uitleg van het Grammaticalab (zonder browser).
// node --test bronnen/grammaticalab/tests/grammaticalab.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { UITLEG_NIVEAUS, markeerHtml, zonderMarkering, controleVraag } from '../../../site/nederlands/grammaticalab/uitleg-niveaus.js';
import { ONDERWERPEN, VOORBEELDEN, maakZin, antwoord, stappen, waarom, subtype } from '../../../site/nederlands/grammaticalab/uitleg.js';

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
    // eigennamen zijn zn (subtype, issue #457): e en z tellen allebei mee; een hoofdletter alleen is geen bewijs,
    // dus een woord met hoofdletter midden in de zin dat niet als naam is herkend, mag niet als zn-antwoord meetellen
    if (k.includes('zn')) {
      const zn = antwoord(s, 'zn');
      assert.deepEqual(zn, s.p.map((x, i) => 'ze'.includes(x) ? i : -1).filter(i => i >= 0), r.t);
      assert.ok(zn.length, `zn leeg: ${r.t}`);
      assert.ok(!zn.some(i => s.p[i] === 'z' && i > 0 && /^\p{Lu}/u.test(s.t[i])), `onzekere naam als zn: ${r.t}`);
    }
    for (const i of s.p.keys()) if (s.p[i] === 'e') assert.ok(/^\p{Lu}/u.test(s.t[i]), `eigennaam zonder hoofdletter: ${r.t}`);
    if (k.includes('lw') || k.includes('bn')) assert.ok(s.p.includes('z'), `lw/bn zonder soortnaam: ${r.t}`);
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

test('eigennamen: subtype van zelfstandig naamwoord, met eigen uitleg en feedback', () => {
  const s = maakZin({ zin: 'Emma koopt een fiets in Groningen.', p: 'ewlzpe.' });
  assert.deepEqual(antwoord(s, 'zn'), [0, 3, 5]);
  assert.deepEqual([0, 3, 5].map(i => subtype(s, i)), ['eigennaam', 'soortnaam', 'eigennaam']);
  assert.equal(subtype(s, 1), '');
  const w = waarom(s, 'zn');
  assert.match(w, /<b>Emma<\/b>: eigennaam \(zelfstandig naamwoord\)/);
  assert.match(w, /<b>fiets<\/b>: soortnaam/);
  assert.match(w, /<b>Groningen<\/b>: eigennaam/);
  const st = stappen(s, 'zn');
  assert.ok(st.some(x => x.titel === 'Zoek de eigennamen' && x.markeer.zn.includes(5) && x.soorten));
  assert.deepEqual(antwoord(s, 'lw'), [2]);
  // zinsbegin kan een soortnaam zijn; een bijvoeglijk naamwoord met hoofdletter is geen zn
  const z = maakZin({ zin: 'Fietsen is gezond.', p: 'zwb.' });
  assert.equal(subtype(z, 0), 'soortnaam');
  assert.deepEqual(antwoord(maakZin({ zin: 'Hij spreekt Nederlands.', p: 'vwb.' }), 'zn'), []);
});

test('1F: eigennamen zijn een korte introductie, vooral soortnamen', () => {
  for (const n of NIVEAUS) {
    const zn = bank[n].filter(r => r.k.split(' ').includes('zn'));
    const naam = zn.filter(r => r.p.includes('e')).length;
    assert.ok(naam > 0, `${n}: geen eigennamen`);
    if (n === '1F') assert.ok(naam / zn.length < 0.2, `1F te veel eigennamen: ${naam}/${zn.length}`);
  }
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

test('uitleg per niveau: negen onderwerpen x 1F/2F/3F, elk met twee voorbeelden en een controlevraag', () => {
  const goed = new Set();
  for (const o of ONDERWERPEN) {
    const L = UITLEG_NIVEAUS[o.id];
    assert.ok(L && L.fouten && L.let_op, o.id);
    for (const n of NIVEAUS) {
      const x = L.niveaus[n], k = `${o.id} ${n}`;
      assert.equal(x.voorbeelden.length, 2, k);
      for (const t of x.voorbeelden) assert.ok(/\[\[[^\]]+\]\]/.test(t) && !/\[\[|\]\]/.test(zonderMarkering(t)), `${k}: ${t}`);
      assert.ok(x.reden && x.vraag, k);
      assert.equal(x.opties.length, 3, k);
      assert.equal(new Set(x.opties).size, 3, `${k}: dubbele opties`);
      assert.equal(x.feedback.length, 3, k);
      assert.ok(Number.isInteger(x.goed) && x.goed >= 0 && x.goed < 3, k);
      for (let i = 0; i < 3; i++) assert.deepEqual(controleVraag(o.id, n, i), { goed: i === x.goed, feedback: x.feedback[i] });
      goed.add(x.goed);
      assert.ok(!/undefined|NaN|generator|oefenbank/i.test(JSON.stringify(x) + L.fouten + L.let_op), k);
    }
  }
  assert.equal(goed.size, 3, 'het goede antwoord staat niet altijd op dezelfde plek');
  assert.equal(controleVraag('zn', '1F', 7), null);
});

test('uitleg per niveau: markering is veilig en eigennamen zijn zn', () => {
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  assert.equal(markeerHtml('Een [[<b>]] zin', esc), 'Een <mark>&lt;b&gt;</mark> zin');
  const zn = JSON.stringify(UITLEG_NIVEAUS.zn);
  assert.match(zn, /eigennaam/);
  assert.ok(!/(eigennam|namen)\w*[^.]{0,30}(tellen niet|klik je niet|geen zelfstandig)/i.test(zn));
});
