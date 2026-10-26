import test from 'node:test';import assert from 'node:assert/strict';import {indicatorKleur} from './indicator.mjs';
test('zonder indicator blijft de oplossing wit',()=>{for(const pH of [1,7,14])assert.equal(indicatorKleur(pH),'#ffffff')});
test('indicatoren veranderen kleur met pH',()=>{for(const naam of ['btb','methyloranje','fenolftaleine','lakmoes'])assert.notEqual(indicatorKleur(2,naam),indicatorKleur(12,naam))});
test('kleur heeft geldig RGB-formaat',()=>{for(const naam of ['geen','btb','methyloranje','fenolftaleine','lakmoes'])for(const pH of [0,1,3,4,6,7,8,10,14])assert.match(indicatorKleur(pH,naam),/^#[a-f0-9]{6}$/)});
test('ongeldige pH geweigerd',()=>assert.throws(()=>indicatorKleur(NaN,'btb')));
