import test from 'node:test';
import assert from 'node:assert/strict';
import {STRUCTURE_KIND} from './structuren.mjs';
import {PAIRS} from './buffer-engine.mjs';
test('elk zuur-basepaar heeft een 2D-structuurtype',()=>{
 assert.deepEqual(Object.keys(STRUCTURE_KIND).sort(),Object.keys(PAIRS).sort());
});
test('alle organische carboxylaten hebben de correcte kerngroep',()=>{
 for(const id of ['azijn','methaan','melk','benzo']) assert.equal(STRUCTURE_KIND[id].kind,'carboxyl');
});
test('fosfaat en carbonaat zijn apart gemodelleerd',()=>{
 assert.equal(STRUCTURE_KIND.fosfaat2.step,2);assert.equal(STRUCTURE_KIND.fosfaat3.step,3);assert.equal(STRUCTURE_KIND.carbonaat.kind,'carbonate');
});
