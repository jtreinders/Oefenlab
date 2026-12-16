import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
import {volgorde} from './schudden.mjs';
test('elke plek komt ongeveer even vaak bovenaan',()=>{const n=[0,0,0];for(let i=0;i<6000;i++){const v=volgorde(3);assert.deepEqual([...v].sort(),[0,1,2]);n[v[0]]++;}for(const x of n)assert.ok(x>1700&&x<2300,String(n));});
test('alle meerkeuzevragen in Buffers worden geschud',()=>{for(const f of ['app.mjs','redeneer-ui.mjs','bloed-oefen-ui.mjs','titratie-oefen-ui.mjs'])assert.match(readFileSync(new URL(f,import.meta.url),'utf8'),/volgorde\(/,f);});
