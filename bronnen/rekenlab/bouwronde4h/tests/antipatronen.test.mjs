import test from 'node:test';import assert from 'node:assert/strict';import {probe} from './antipatronen.mjs';
test('4H: oppervlakkige antwoordroutes leveren geen gegarandeerde oplossing',()=>{const r=probe(30);for(const row of r.rows)for(const n of Object.values(row.strategies))assert.ok(n<row.trials/2);});
