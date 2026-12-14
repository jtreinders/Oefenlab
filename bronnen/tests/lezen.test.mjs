// node --test bronnen/tests/lezen.test.mjs
// Teksten lezen: de leesgegevens moeten passen bij de teksten in de Tekstenbank.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import LEES from '../../site/nederlands/lezen/leesgegevens.js';

const lees = p => JSON.parse(readFileSync(new URL(p, import.meta.url), 'utf8'));
const bank = Object.fromEntries(lees('../../site/nederlands/tekstenbank/data/tekstenbank.json').teksten.map(t => [t.id, t]));
const lj = lees('../../site/nederlands/tekstenbank/data/leerjaar-1.json');
const SPLIT = /(?<=[.!?])\s+(?=[A-Z‘“"'(])/;

test('elke tekst met leesgegevens staat in de Tekstenbank en is niet veranderd', () => {
  assert.deepEqual(LEES.map(x => x.id).sort(), [...lj.leestekst_ids].sort());
  for (const a of LEES) {
    const t = bank[a.id];
    assert.ok(t, a.id);
    assert.equal(createHash('sha256').update(t.tekst, 'utf8').digest('hex'), a.sha, `${a.id}: tekst veranderd, leesgegevens nakijken`);
    const alineas = t.tekst.split('\n\n').map(x => x.trim().split(SPLIT));
    assert.deepEqual(alineas.map(z => z.length), a.zinnen, a.id);
  }
});

test('leesgegevens zijn compleet', () => {
  for (const a of LEES) {
    assert.equal(a.onderwerp.length, 3, a.id); assert.equal(new Set(a.onderwerp).size, 3, a.id);
    assert.equal(a.hoofd.length, 3, a.id); assert.equal(new Set(a.hoofd).size, 3, a.id);
    assert.equal(a.alineas.length, a.zinnen.length, a.id);
    assert.equal(new Set(a.alineas.map(x => x.deel)).size, a.alineas.length, `${a.id}: dubbel deelonderwerp`);
    a.alineas.forEach((x, i) => assert.ok(x.kern.length && x.kern.every(k => Number.isInteger(k) && k >= 0 && k < a.zinnen[i]), `${a.id} alinea ${i + 1}`));
  }
});

test('oefendata woorden raden en tekstdoel zijn bruikbaar', () => {
  for (const w of lj.woordraden) {
    assert.ok(w.tekst.includes(w.doelwoord), w.id);
    assert.ok(w.tekst.includes(w.aanwijzing), `${w.id}: aanwijzing niet letterlijk in de tekst`);
    assert.ok(['synoniem', 'omschrijving', 'voorbeeld', 'tegenstelling'].includes(w.strategie), w.id);
    assert.equal(new Set([w.betekenis, ...w.afleiders]).size, 4, w.id);
  }
  for (const d of lj.tekstdoel) assert.ok(['informeren', 'instrueren', 'overtuigen', 'amuseren', 'activeren'].includes(d.antwoord), d.id);
});

test('hoofdgedachte is niet te raden aan de lengte', () => {
  // Het goede antwoord mag niet steeds het langste zijn; de opties zijn ongeveer even lang.
  const langst = LEES.filter(a => a.hoofd[0].length > Math.max(a.hoofd[1].length, a.hoofd[2].length)).length;
  assert.ok(langst <= LEES.length * 0.4, `goede hoofdgedachte ${langst} van ${LEES.length} keer het langst`);
  for (const a of LEES) {
    const l = a.hoofd.map(x => x.length);
    assert.ok(Math.max(...l) - Math.min(...l) <= 25, `${a.id}: opties hoofdgedachte verschillen te veel in lengte (${l})`);
  }
});
