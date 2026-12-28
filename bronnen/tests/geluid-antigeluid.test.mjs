/* Antigeluid in het lab Geluid: het model voor wat er overblijft van een zuivere toon. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const bron = fs.readFileSync(new URL('../../site/natuurkunde/geluidlab.html', import.meta.url), 'utf8');
const rest = new Function(bron.match(/function antiRest\([^\n]+/)[0] + ';return antiRest;')();
const bijna = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} is niet ${b}`);

test('op tijd en even sterk: niets over', () => bijna(rest(300, 0, 1), 0));
test('antigeluid uit: niets verandert', () => bijna(rest(300, .2, 0), 1));
test('half zo sterk: de helft blijft over', () => bijna(rest(300, 0, .5), .5));
test('een halve trilling te laat: twee keer zo groot', () => bijna(rest(500, 1, 1), 2));
test('met dezelfde vertraging werkt het bij lage tonen beter', () => { let v = 0; for (let f = 50; f <= 2000; f += 50) { const r = rest(f, .1, 1); assert.ok(r > v); v = r; } });
test('het model klopt met het optellen van twee golven', () => {
  for (const [f, ms, k] of [[200, .1, 1], [1000, .3, .8], [2000, .5, 1.5]]) {
    let top = 0; for (let i = 0; i < 20000; i++) { const s = i / 20000 / f, w = 2 * Math.PI * f; top = Math.max(top, Math.sin(w * s) - k * Math.sin(w * (s - ms / 1000))); }
    assert.ok(Math.abs(top - rest(f, ms, k)) < 1e-4);
  }
});
