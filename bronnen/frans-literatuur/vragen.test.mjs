// node --test bronnen/frans-literatuur/vragen.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { STROMINGEN, GEBEURTENISSEN, WERKEN, VERHAAL, THEMAS } from '../../site/frans/literatuur/gegevens.js';
import { BEELDEN } from '../../site/frans/literatuur/beelden.js';
import { maakVraag, ROUND_LEN } from '../../site/frans/literatuur/vragen.js';
const ids = new Set(STROMINGEN.map(s => s.id));
test('gegevens verwijzen naar bestaande stromingen en thema’s', () => {
  for (const s of STROMINGEN) { assert.ok(s.van < s.tot); for (const [, niet] of s.kenmerken) for (const n of niet) assert.ok(ids.has(n) && n !== s.id, n); assert.ok(WERKEN.filter(w => w.s === s.id).length >= 2, s.id); }
  for (const w of WERKEN) { assert.ok(ids.has(w.s)); w.ook.forEach(o => assert.ok(ids.has(o) && o !== w.s)); w.thema.forEach(t => assert.ok(THEMAS[t])); }
  for (const g of GEBEURTENISSEN) { const s = STROMINGEN.find(x => x.id === g[3]); assert.ok(g[0] >= s.van - 2 && g[0] <= s.tot, g[2]); g[4].forEach(o => assert.ok(ids.has(o))); }
  assert.deepEqual(new Set(VERHAAL.flatMap(v => v[2])), ids);
  assert.equal(new Set(WERKEN.map(w => w.werk)).size, WERKEN.length);
});
test('elke vraag heeft vier verschillende antwoorden, één goed en geen tweede goede', () => {
  for (const soort of ['kenmerk', 'gebeurtenis', 'werk', 'volgorde', 'mix']) for (let r = 0; r < 300; r++) {
    const gehad = new Set(), samen = new Set();
    for (let i = 0; i < ROUND_LEN; i++) {
      const q = maakVraag(soort, gehad); samen.add(q.samen);
      assert.equal(new Set(q.opties).size, 4);
      if (q.type === 'volgorde') { const j = q.antwoord.split(',').map(x => STROMINGEN.find(s => s.id === x)); for (let k = 1; k < 4; k++) assert.ok(j[k - 1].tot <= j[k].van); assert.notEqual(q.opties.join(), q.antwoord); }
      else assert.equal(q.opties.filter(o => o === q.antwoord).length, 1);
      if (q.type === 'werk') { const w = WERKEN.find(w => q.samen.startsWith(w.werk)); w.ook.forEach(o => assert.ok(!q.opties.includes(o))); }
    }
    assert.ok(samen.size >= (soort === 'volgorde' ? 9 : 10), soort);
  }
});
test('elk beeld bestaat en heeft een bron', () => {
  const csv = existsSync(new URL('../../site/frans/literatuur/beeld/bronnen.csv', import.meta.url)) ? readFileSync(new URL('../../site/frans/literatuur/beeld/bronnen.csv', import.meta.url), 'utf8') : '';
  for (const [k, b] of Object.entries(BEELDEN)) { assert.ok(ids.has(k)); assert.ok(existsSync(new URL(`../../site/frans/literatuur/beeld/${b.bestand}`, import.meta.url))); for (const v of ['alt', 'onderschrift', 'titel', 'maker', 'licentie', 'pagina', 'bron']) assert.ok(b[v], `${k}: ${v}`); assert.ok(csv.includes(b.bestand)); }
});
