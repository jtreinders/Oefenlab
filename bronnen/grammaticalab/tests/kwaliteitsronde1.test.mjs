// Regressietests voor fouten die in kwaliteitsronde 1 zijn gevonden (zie docs/KRITIEKE-FOUTEN.md).
// node --test bronnen/grammaticalab/tests/kwaliteitsronde1.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { maakZin, stappen } from '../../../site/nederlands/grammaticalab/uitleg.js';

const bank = [];
for (const n of ['1F', '2F', '3F']) bank.push(...(await import(`../../../site/nederlands/grammaticalab/zinnen-${n}.js`)).default.map(r => ({ ...r, n: r.n, niveau: n })));
const ZINSDEEL = ['wg', 'og', 'lv', 'mv'];
const NOEM = new Set(['het', 'de', 'dat', 'dit', 'in', 'met', 'van', 'bij', 'zonder', 'na']);

test('een werkwoord buiten het gezegde (geen zelfstandig gebruikte infinitief) krijgt geen wg/og/lv/mv/zn/lw/bn-vraag', () => {
  for (const r of bank) {
    const s = maakZin(r), k = r.k.split(' ');
    if (!s.w.length) continue;   // zonder wg-gegevens is er niets te vergelijken
    s.p.forEach((x, i) => {
      if (x !== 'w' || s.w.includes(i) || (i > 0 && NOEM.has(s.t[i - 1].toLowerCase()))) return;
      for (const d of [...ZINSDEEL, 'zn', 'lw', 'bn']) assert.ok(!k.includes(d), `${d} met werkwoord buiten gezegde: ${r.t}`);
    });
  }
});

test('"het meer" met telwoord-label krijgt geen zn/lw/bn-vraag', () => {
  for (const r of bank) {
    const s = maakZin(r), k = r.k.split(' ');
    s.t.forEach((w, i) => {
      if (i > 0 && w.toLowerCase() === 'meer' && s.p[i] === 't' && s.p[i - 1] === 'l')
        for (const d of ['zn', 'lw', 'bn']) assert.ok(!k.includes(d), `${d}: ${r.t}`);
    });
  }
});

test('zinsbegin met een naam die nergens met kleine letter voorkomt, krijgt geen zn/lw/bn-vraag', () => {
  const namen = new Set(['Alice', 'Betty', 'Belgrado', 'Heerenveen']);
  for (const r of bank) {
    const k = r.k.split(' '), eerste = r.t.split('|')[0];
    if (namen.has(eerste)) for (const d of ['zn', 'lw', 'bn']) assert.ok(!k.includes(d), `${d} bij naam aan zinsbegin: ${r.t}`);
  }
});

test('bezittelijk voornaamwoord alleen vóór een zelfstandig naamwoord', () => {
  for (const r of bank) {
    const s = maakZin(r);
    for (const [i, c] of Object.entries(s.y)) {
      if (c !== 'b' || !['haar', 'hun', 'zijn', 'ons', 'je', 'jullie'].includes(s.t[+i].toLowerCase())) continue;
      let j = +i + 1;
      while (j < s.p.length && 'bt'.includes(s.p[j])) j++;
      assert.ok(j < s.p.length && 'ze'.includes(s.p[j]), `bezittelijk zonder zelfstandig naamwoord: ${r.t}`);
    }
  }
});

test('pv-controletekst: een opdracht is geen vraag', () => {
  const tekst = z => stappen(maakZin(z), 'pv').find(x => x.titel === 'Controleer').tekst;
  assert.match(tekst({ zin: 'Kom je morgen?', p: 'wvd?', v: 0 }), /vraag/);
  assert.match(tekst({ zin: 'Kom morgen.', p: 'wd.', v: 0 }), /opdracht/);
});
