// Controle van Franse teksten door de eeuwen. Draai: node --test bronnen/franse-teksten/test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { TEKSTEN, PERIODEN, WALK } from '../../site/frans/teksten-door-de-eeuwen/inhoud.js';
import { T, letters, maakVraag, plek, woorden, zelfde } from '../../site/frans/teksten-door-de-eeuwen/vragen.js';
import { BEELDEN } from '../../site/frans/literatuur/beelden.js';
test('elke tekst is compleet', () => { for (const t of TEKSTEN) { assert(PERIODEN[t.per], t.id); assert(t.nl && t.over && t.tijd && t.taal.length === 3 && t.woorden.length >= 4 && t.vragen.length === 2 && t.klik.length === 4, t.id); for (const v of t.vragen) { assert.equal(v.length, 5); assert.equal(new Set(v.slice(1, 4)).size, 3); } } });
test('woordhulp en aan te klikken woorden staan in de tekst', () => { for (const t of TEKSTEN) {
  for (const [w] of t.woorden) assert(plek(t, [w]), `${t.id}: ${w}`);
  assert.equal(new Set(t.woorden.map(([w]) => plek(t, [w])[0])).size, t.woorden.length, t.id);
  const alle = t.tekst.flatMap(woorden), g = plek(t, t.klik[1]); assert(g, t.id); g.forEach((n, i) => assert(zelfde(alle[n], t.klik[1][i])));
  for (const n of g) assert.equal(alle.filter(x => letters(x) === letters(alle[n])).length, 1, `${t.id}: ${alle[n]} staat er vaker`);
} });
test('uitlegstappen: tekst bestaat en markering staat erin', () => { for (const w of WALK) { assert(T[w.x], w.id); if (w.m) assert(w.m.every(x => plek(T[w.x], [x])), w.id); } });
test('beelden bestaan', () => { for (const t of TEKSTEN) if (BEELDEN[t.per]) assert(existsSync(new URL(`../../site/frans/literatuur/beeld/${BEELDEN[t.per].bestand}`, import.meta.url))); });
test('elke soort vraag: één goed antwoord, geen dubbele keuzes, tien vragen zonder herhaling', () => {
  for (const s of ['woord', 'inhoud', 'klik', 'tijd', 'taal', 'mix']) for (let k = 0; k < 80; k++) { const gehad = new Set(), gezien = [];
    for (let i = 0; i < 10; i++) { const q = maakVraag(s, gehad); assert(q.vraag && q.uitleg && q.hintTekst && q.samen && T[q.toon.t]);
      if (q.opties) { assert.equal(q.opties.filter(o => o[0] === q.antwoord).length, 1); assert.equal(new Set(q.opties.map(o => o[1])).size, q.opties.length); }
      if (s === 'tijd') assert(!(q.toon.t === 'miserables' && q.opties.some(o => o[0] === 'ra')));
      gezien.push(q.vraag + (q.groot || '') + q.toon.t); }
    if (s !== 'mix') assert.equal(new Set(gezien).size, 10, s); }
});
