// Gerichte regressie voor de geverifieerde P1-correcties in de scheikundelessen (#1974).
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {Model, standaard, TEMP} from '../../site/scheikunde/reactiesnelheid/model.js';
const read = path => readFileSync(new URL('../../site/scheikunde/'+path, import.meta.url), 'utf8');
const reactiesnelheid = read('reactiesnelheid/index.html');
const step = (html, title) => {
  const line = html.split('\n').find(l => /^\s*\{id:'/.test(l) && l.includes(",t:'"+title+"'"));
  assert.ok(line, 'Uitlegstap '+title+' ontbreekt');
  return line;
};

test('Reactiesnelheid: temperatuur wordt kwalitatief uitgelegd; meer effectieve botsingen', () => {
  const tekst = step(reactiesnelheid, '5. Temperatuur');
  assert.match(tekst, /gemiddeld sneller/);
  assert.match(tekst, /groter deel van de botsingen heeft genoeg energie/);
  assert.match(tekst, /niet op schaal/);
  assert.doesNotMatch(tekst, /twee keer zo snel|verdubbelt/i);
  assert.ok(TEMP.koud.p < TEMP.kamer.p && TEMP.kamer.p < TEMP.warm.p);
});

test('Reactiesnelheid: bij gelijke hoeveelheid vaste stof heeft poeder meer bereikbaar oppervlak', () => {
  const tekst = step(reactiesnelheid, '3. Verdelingsgraad');
  assert.match(tekst, /evenveel magnesium/);
  assert.match(tekst, /totale oppervlak.+groter/);
  assert.doesNotMatch(tekst, /helemaal buitenkant/);
  const lint = new Model(standaard(), () => 0.5);
  const poeder = new Model({...standaard(), verdeling:'poeder'}, () => 0.5);
  assert.equal(lint.aantal('m'), poeder.aantal('m'));
  const bereikbaar = m => m.P.filter(p => p.type === 'm' && m.buiten(p)).length;
  assert.ok(bereikbaar(poeder) > bereikbaar(lint));
});

for (const [naam,html] of [['Reactiesnelheid',reactiesnelheid]]) {
  test(naam+': inline modulescript syntactisch geldig', () => {
    const modules = [...html.matchAll(/<script type="module">([\s\S]*?)<\/script>/g)];
    assert.ok(modules.length);
    for (const [,script] of modules) {
      const p = spawnSync(process.execPath,['--input-type=module','--check'],{input:script,encoding:'utf8'});
      assert.equal(p.status,0,p.stderr);
    }
  });
}
