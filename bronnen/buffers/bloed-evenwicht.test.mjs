import test from 'node:test';import assert from 'node:assert/strict';import {evenwicht,reeks,KZ_SCHIJNBAAR,START} from './bloed-evenwicht.mjs';
test('start rond fysiologische referentie-pH',()=>assert.ok(Math.abs(evenwicht(0).pH-7.4)<1e-8));
test('meer koolstofdioxide verlaagt de pH',()=>assert.ok(evenwicht(.01).pH<evenwicht(0).pH));
test('de schijnbare zuurconstante blijft bij gelijkblijvende temperatuur constant',()=>{for(const s of reeks()){assert.ok(Math.abs(s.quotient/KZ_SCHIJNBAAR-1)<1e-10);assert.ok(Math.abs(s.charge)<1e-10);assert.ok(Math.abs(s.co2+s.b-s.ct)<1e-10)}});
test('beginconcentraties',()=>assert.ok(Math.abs(evenwicht(0).b-START.bicarbonaat)<1e-10));
test('ongeldige CO₂-invoer',()=>{assert.throws(()=>evenwicht(-1));assert.throws(()=>evenwicht(Infinity))});
