import test from 'node:test';import assert from 'node:assert/strict';import {FASEN,fase,volgende} from './model.mjs';
test('drie herkenbare enzymfasen',()=>assert.deepEqual(FASEN.map(x=>x.code),['E + S','ES','E + P']));
test('productvorming laat enzym opnieuw beschikbaar',()=>assert.match(fase(2).tekst,/niet opgebruikt/));
test('indexvalidatie',()=>{assert.throws(()=>fase(-1));assert.throws(()=>fase(3));assert.throws(()=>fase(.5))});
test('fasevolgorde',()=>assert.deepEqual([volgende(0),volgende(1),volgende(2)],[1,2,0]));
