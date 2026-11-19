import test from 'node:test';
import assert from 'node:assert/strict';
import {definitions,generate} from './index.mjs';
import {solveVisible} from './orakel.mjs';
import {random} from '../../../site/wiskunde/rekenlab/generators-v1.mjs';

test('4M-bron: 25 tiercellen, beide vormen en onafhankelijke uitkomsten', () => {
  for (const [skillId,[,variants]] of Object.entries(definitions)) {
    for (let tier=1;tier<=5;tier++) for (const variant of variants) {
      const contents=new Set();
      for (let i=0;i<64;i++) {
        const seed=Math.imul(i+1,2654435761)>>>0;
        const make=()=>generate({skillId,tier,variant,random:random(seed)});
        const q=make(), visible={prompt:q.prompt,visual:q.visual,fields:q.fields};
        assert.deepEqual(q,make());
        assert.equal(new Set(q.hints).size,3);
        assert.equal(q.expected.length,q.fields.length);
        assert.deepEqual(solveVisible(visible).map(String),q.expected.map(String),q.prompt);
        contents.add(JSON.stringify(visible));
      }
      assert.ok(contents.size>=4, JSON.stringify([skillId,tier,variant]));
    }
  }
});
