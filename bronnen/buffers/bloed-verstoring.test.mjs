import test from 'node:test';import assert from 'node:assert/strict';import {verstoring} from './bloed-verstoring.mjs';import {KZ_SCHIJNBAAR} from './bloed-evenwicht.mjs';
test('zonder toevoeging blijft Q bij Kz',()=>assert.ok(Math.abs(verstoring(0).directQ/KZ_SCHIJNBAAR-1)<1e-12));
test('plotselinge CO2-toevoeging maakt Q eerst kleiner',()=>{for(const d of [.0001,.001,.01,.03]){const x=verstoring(d);assert.ok(x.directQ<KZ_SCHIJNBAAR);assert.ok(Math.abs(x.eindQ/KZ_SCHIJNBAAR-1)<1e-11)}});
test('sterkere verstoring geeft lagere eerste Q',()=>assert.ok(verstoring(.01).directQ<verstoring(.001).directQ));
