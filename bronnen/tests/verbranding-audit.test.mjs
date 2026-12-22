// Gerichte regressie voor de geverifieerde P1-correcties in de scheikundelessen (#1974).
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
const read = path => readFileSync(new URL('../../site/scheikunde/'+path, import.meta.url), 'utf8');
const verbranding = read('verbranding/index.html');
const step = (html, title) => {
  const line = html.split('\n').find(l => l.includes("{t:'"+title+"'"));
  assert.ok(line, 'Uitlegstap '+title+' ontbreekt');
  return line;
};

test('Verbranden: luchtbalk en labels vormen samen precies 100% droge lucht', () => {
  const tekst = step(verbranding, '3. Lucht');
  const cards = tekst.match(/<div class="luchtbar">(.+?)<svg/)[1];
  const percentages = [...cards.matchAll(/<b>(\d+)%<\/b>/g)].map(m => Number(m[1]));
  assert.deepEqual(percentages, [78, 21, 1]);
  assert.equal(percentages.reduce((a,b) => a+b, 0), 100);
  const widths = [...tekst.matchAll(/<rect x="(\d+)" y="2" width="(\d+)"/g)].map(([,x,w]) => [Number(x), Number(w)]);
  assert.deepEqual(widths, [[0,234],[234,63],[297,3]]);
  assert.match(tekst, /0,04% koolstofdioxide[^.]+in die 1%/);
  assert.match(tekst, /aria-label="Afgeronde samenstelling droge lucht: 78% stikstof, 21% zuurstof en 1% andere gassen, inclusief koolstofdioxide"/);
});

test('Verbranden: vlamkleur is geen CO-meting en niet iedere verbranding toont alle verschijnselen', () => {
  assert.match(step(verbranding, '1. Wat is een verbranding?'), /Je ziet ze niet bij elke verbranding allemaal/);
  const tekst = step(verbranding, '9. Volledig of onvolledig');
  assert.match(tekst, /koolstofmonoxide.+en\/of <b>roet/);
  assert.match(tekst, /vlamkleur is geen betrouwbare CO-meting/);
  assert.match(verbranding, /water en koolstofmonoxide en\/of roet/);
});

for (const [naam,html] of [['Verbranden en blussen',verbranding]]) {
  test(naam+': inline modulescript syntactisch geldig', () => {
    const modules = [...html.matchAll(/<script type="module">([\s\S]*?)<\/script>/g)];
    assert.ok(modules.length);
    for (const [,script] of modules) {
      const p = spawnSync(process.execPath,['--input-type=module','--check'],{input:script,encoding:'utf8'});
      assert.equal(p.status,0,p.stderr);
    }
  });
}
