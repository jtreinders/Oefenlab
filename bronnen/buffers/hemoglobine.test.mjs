import test from 'node:test';import assert from 'node:assert/strict';import {verzadiging,zuurstofCurve} from './hemoglobine.mjs';
test('grenzen verzadiging',()=>{assert.equal(verzadiging(0).fractie,0);assert.ok(verzadiging(100).fractie>.9)});
test('lagere pH geeft lagere verzadiging bij dezelfde zuurstofdruk',()=>assert.ok(verzadiging(40,7.1).fractie<verzadiging(40,7.4).fractie));
test('verzadiging stijgt met pO2',()=>{const c=zuurstofCurve();assert.ok(c.every((v,i)=>i===0||v.verzadiging>=c[i-1].verzadiging))});
test('invoergrenzen',()=>assert.throws(()=>verzadiging(-1)));
