import test from 'node:test';import assert from 'node:assert/strict';import {STAPPEN,isGoed} from './bloed-oefenen.mjs';
test('vijf inhoudelijke denkstappen',()=>assert.equal(STAPPEN.length,5));
test('iedere stap heeft feedback en een enkele geldige oplossing',()=>{for(let i=0;i<STAPPEN.length;i++){const s=STAPPEN[i];assert.ok(s.hint&&s.uitleg&&s.opties.length===3);assert.ok(isGoed(i,s.goed));assert.equal(isGoed(i,(s.goed+1)%3),false)}});
test('ongeldige stap kan niet goed zijn',()=>assert.equal(isGoed(-1,0),false));
