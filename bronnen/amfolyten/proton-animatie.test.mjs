import test from 'node:test';import assert from 'node:assert/strict';import {reactiestap} from './proton-animatie.mjs';
test('fosfaat beide rollen kloppen',()=>{assert.match(reactiestap('fosfaat','acid').tekst,/H₃O⁺/);assert.match(reactiestap('fosfaat','base').tekst,/OH⁻/)});
test('carbonaat beide rollen kloppen',()=>{assert.equal(reactiestap('carbonaat','acid').eind,'CO₃²⁻');assert.equal(reactiestap('carbonaat','base').eind,'H₂CO₃')});
test('ongeldige rol of stelsel geweigerd',()=>{assert.throws(()=>reactiestap('fout','base'));assert.throws(()=>reactiestap('fosfaat','fout'))});
