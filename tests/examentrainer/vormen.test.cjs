// Gebruik: node --test tests/examentrainer/vormen.test.cjs
// Controleert site/examentrainer/vormen/<vak>.json (de uitwerkbijlage als invulvelden) met de echte code:
// - elke vraag bestaat, elke regel is goed te lezen en heeft invulvelden;
// - het goede antwoord geeft het maximum aantal punten, een leeg antwoord 0 punten;
// - de puntenregels volgen het correctievoorschrift (steekproef per soort regel).
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const V = require('../../site/examentrainer/digitaal-vormen.js');
const MAP = path.join(__dirname, '../../site/examentrainer');

const goedAntwoord = v => v.t === 'hokjes' && v.rond ? v.goed[0] : v.goed == null ? 0 : v.goed;
for (const bestand of fs.readdirSync(path.join(MAP, 'vormen'))) {
  const vormen = JSON.parse(fs.readFileSync(path.join(MAP, 'vormen', bestand), 'utf8'));
  const bank = JSON.parse(fs.readFileSync(path.join(MAP, 'data', bestand), 'utf8'));
  const vraag = Object.fromEntries(bank.vragen.map(q => [q.id, q]));
  test(`${bestand}: vragen, velden en punten`, () => {
    for (const [id, vorm] of Object.entries(vormen)) {
      assert.ok(vraag[id], `${id} staat niet in de vragenbank`);
      if (vorm.plaat) {   // geen velden: tekenen in een plaatje uit de vraag of de bron
        for (const f of vorm.plaat) assert.ok(JSON.stringify(bank).includes(f), `${id}: ${f} hoort niet bij deze bank`);
        continue;
      }
      const o = V.ontleed(vorm);
      assert.ok(o.velden.length, `${id}: geen invulvelden`);
      assert.doesNotMatch(o.tekst.replace(/\$[^$]+\$/g, '').replace(/\[(?:[A-Z][^\]\/]{0,12})\]/g, ''), /\[[^\]]*\]|<<|>>|\{/, `${id}: niet alles is herkend`);
      if (vorm.knip) assert.ok(vraag[id].tekst.includes(vorm.knip), `${id}: het stuk dat velden wordt, staat niet in de vraag`);
      if (!vorm.s) continue;
      const a = o.velden.map(goedAntwoord);
      assert.equal(V.score(vorm, { f: a }, vraag[id].p), vraag[id].p, `${id}: goed antwoord geeft niet het maximum`);
      assert.equal(V.score(vorm, null, vraag[id].p), 0, `${id}: leeg antwoord`);
    }
  });
}
test('puntenregels', () => {
  const s = (v, r, f, p) => V.score({ v, s: r }, { f }, p);
  const twee = '[a / *b] [*c / d]';
  assert.equal(s(twee, '0|1', [1, 1], 2), 1);
  assert.equal(s(twee, '0,1', [1, 1], 1), 0);
  assert.equal(s(twee, '0|1~0', [0, 1], 2), 1, 'consequent met een fout eerste antwoord');
  assert.equal(s(twee, '0|1~0', [0, null], 2), 0);
  const kruis = 'a | [x]\nb | [ ]\nc | [x]';
  assert.equal(s(kruis, 'k-', [[0, 1, 2]], 2), 1, 'fout kruisje kost een punt');
  assert.equal(s(kruis, 'k', [[0, 1, 2]], 2), null, 'extra kruisje zonder regel: zelf nakijken');
  assert.equal(s(kruis, 'r3:2,2:1', [[0]], 2), 1);
  assert.equal(s('a | (x) | ( )\nb | ( ) | (x)', 'n2:2,1:1', [0, 0], 2), 1);
  assert.equal(s(twee, 'm1,0=2;1,*=1', [1, 1], 2), 1);
});
