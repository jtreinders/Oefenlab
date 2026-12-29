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

test('onderwerp en woordbetekenis zijn niet te raden', () => {
  const langst = LEES.filter(a => a.onderwerp[0].length > Math.max(a.onderwerp[1].length, a.onderwerp[2].length)).length;
  assert.ok(langst <= LEES.length * 0.4, `goede onderwerp ${langst} van ${LEES.length} keer het langst`);
  // Bij een synoniem mag het antwoord niet letterlijk in de tekst staan.
  for (const w of lj.woordraden.filter(x => x.strategie === 'synoniem')) assert.ok(!w.tekst.includes(w.betekenis), w.id);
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

test('uitleg onderscheidt onderwerp, kernzin en hoofdgedachte met één markering tegelijk', async () => {
  const bron = readFileSync(new URL('../../site/nederlands/lezen/lezen.js', import.meta.url), 'utf8');
  const AsyncFunction = Object.getPrototypeOf(async function(){}).constructor;
  const nodes = new Map();
  const document = {
    querySelector(s) {
      if (!nodes.has(s)) nodes.set(s, { innerHTML: '', textContent: '', focus() {} });
      return nodes.get(s);
    },
    querySelectorAll: () => []
  };
  const fetch = async path => ({ json: async () => path.endsWith('leerjaar-1.json') ? lj : { teksten: Object.values(bank) } });
  const voerUit = new AsyncFunction('LEES', 'document', 'location', 'localStorage', 'fetch',
    "const window = { UitlegHulp: { html: () => '', koppel() {}, hervat: () => null } }, HULP = {};\n" + bron.replace(/^import (LEES|\{ HULP \}) from .*;$/gm, '') + '\nreturn { dias, renderUitleg, render, zetStap: k => { UITLEG = k; }, TEKSTEN, vragenStappenplan };');
  const app = await voerUit(LEES, document, { search: '?tab=uitleg' }, { getItem: () => null, setItem() {} }, fetch);
  assert.equal(app.TEKSTEN.length, LEES.length);
  const D = app.dias();
  assert.equal(D.length, 18);
  const get = s => nodes.get(s).innerHTML;
  for (let k = 0; k < D.length; k++) {
    app.zetStap(k);
    app.renderUitleg();
    assert.ok(get('#left').includes(D[k].kop), D[k].kop);
    assert.ok(get('#stage').length > 100, D[k].kop);
    if (k === 1) assert.match(get('#left'), /tussenkopjes en plaatjes, als die er zijn/);
    if (k >= 5 && k <= 8) {
      assert.match(get('#stage'), /Op de fiets naar school/);
      assert.match(get('#stage'), /Kort bedacht uitlegvoorbeeld/);
      const marked = [...get('#stage').matchAll(/<span class="zin kern">([^<]+)<\/span>/g)].map(m => m[1]);
      if (k === 5) { assert.match(get('#stage'), /<mark>Op de fiets naar school<\/mark>/); assert.equal(marked.length, 0); }
      else { assert.doesNotMatch(get('#stage'), /<mark>/); assert.equal(marked.length, 1); }
      if (k === 6 || k === 7) assert.equal(marked[0], 'Een veilige route maakt fietsen naar school makkelijker.');
      if (k === 8) {
        assert.match(marked[0], /goede fietsenstalling/);
        assert.match(get('#left'), /<details><summary>Zelfcheck:/);
        assert.match(get('#caption'), /Tekstbewijs 2 van 2/);
      }
    }
  }
  app.zetStap(5); app.renderUitleg(); nodes.get('#w-vol').onclick();
  assert.match(get('#left'), /Voorbeeld · Kernzin/);
  nodes.get('#w-vor').onclick();
  assert.match(get('#left'), /Voorbeeld · Onderwerp/);
  assert.ok(app.TEKSTEN.every(t => app.vragenStappenplan(t).length === 5));
});
