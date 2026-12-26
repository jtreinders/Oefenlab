// Controle van Literaire begrippen. Draai: node --test bronnen/literaire-begrippen/test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { TEKSTEN, BEGRIPPEN, GROEPEN, GREPEN, KLIK, VERTEL, WALK } from '../../site/frans/literaire-begrippen/inhoud.js';
import { RIJM, B, gelijkrijm, maakVraag, woorden } from '../../site/frans/literaire-begrippen/vragen.js';
test('elke tekst heeft één rijmletter per regel en strofen die kloppen', () => { for (const [id, t] of Object.entries(TEKSTEN)) { assert.equal(t.rijm.length, t.regels.length, id); if (t.strofen) assert.equal(t.strofen.reduce((a, b) => a + b), t.regels.length); } });
test('begrippen: unieke namen, bestaande groep, gemarkeerde woorden staan in de tekst', () => {
  for (const k of ['id', 'nl', 'fr', 'def']) assert.equal(new Set(BEGRIPPEN.map(b => b[k])).size, BEGRIPPEN.length, k);
  for (const b of BEGRIPPEN) { assert(GROEPEN[b.g], b.id); assert(b.eigen || TEKSTEN[b.t], b.id); for (const [r, w] of b.m || []) assert(TEKSTEN[b.t].regels[r].includes(w), `${b.id}: ${w}`); }
});
const letters = s => s.toLowerCase().replace(/[^\p{L}]/gu, '');
test('lettergrepen: de splitsing is precies de versregel en telt 6, 8, 10 of 12', () => { for (const [t, r, s] of GREPEN) { assert.equal(letters(s), letters(TEKSTEN[t].regels[r])); assert([6, 8, 10, 12].includes(s.split('-').length), s); } });
test('alle regels van Hugo en Racine zijn alexandrijnen', () => { for (const [t, , s] of GREPEN) if (['hugo', 'phedre', 'andromaque'].includes(t)) assert.equal(s.split('-').length, 12, s); });
test('aanklikken: de goede woorden zijn de bedoelde woorden', () => {
  const doel = KLIK.map(([, t, r, , g]) => { const w = r.flatMap(i => woorden(TEKSTEN[t].regels[i])); return g.map(i => letters(w[i] || '')).join(); });
  assert.deepEqual(doel, ['sont,ces,serpents,sifflent,sur', 'pleure,cœur', 'comme', 'comme', 'temple', 'maître', 'paroles', 'transir,brûler', 'vis,rougis,pâlis', 'jirai,jirai', 'plus,plus']);
  for (const k of KLIK) assert(B[k[0]]);
});
test('rijmschema’s', () => { assert.deepEqual(RIJM.map(r => r.schema), ['ABAB', 'ABAA', 'ABBA', 'ABAB', 'AABB', 'ABBA', 'ABBA', 'AABCCB']); assert.equal(gelijkrijm('BAAB'), 'ABBA'); });
test('vertelfragmenten: drie per perspectief', () => { const n = {}; for (const v of VERTEL) n[v[0]] = (n[v[0]] || 0) + 1; assert.deepEqual(n, { ikverteller: 3, intern: 3, alwetend: 3, extern: 3 }); });
test('uitlegstappen wijzen naar een begrip', () => { for (const w of WALK) assert(B[w.b], w.id); });
test('elke soort vraag: het antwoord staat één keer bij de keuzes, tien vragen zonder herhaling', () => {
  for (const s of ['rijm', 'grepen', 'klik', 'vertel', 'term', 'mix']) for (let k = 0; k < 60; k++) { const gehad = new Set(), gezien = [];
    for (let i = 0; i < 10; i++) { const q = maakVraag(s, gehad); assert(q.vraag && q.uitleg && q.hintTekst && q.samen && q.toon); if (q.opties) { assert.equal(q.opties.filter(o => o[0] === q.antwoord).length, 1); assert.equal(new Set(q.opties.map(o => o[1])).size, q.opties.length); } gezien.push(q.vraag + q.groot + JSON.stringify(q.regels || '')); }
    if (s !== 'mix') assert.equal(new Set(gezien).size, 10, s); }
});
