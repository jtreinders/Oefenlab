import test from 'node:test';import assert from 'node:assert/strict';import {ENERGIE,waarden,profiel} from './energie.mjs';
test('reactie-energie is onafhankelijk van katalyse',()=>{assert.equal(profiel(0,true),profiel(0,false));assert.equal(profiel(1,true),profiel(1,false))});
test('activeringsenergie verlaagd',()=>assert.ok(waarden().activeringMet<waarden().activeringZonder));
test('reactie-energie onveranderd',()=>assert.equal(waarden().reactieEnergie,ENERGIE.eind-ENERGIE.begin));
test('grenzen',()=>{assert.throws(()=>profiel(-.1,true));assert.throws(()=>profiel(1.1,false))});
