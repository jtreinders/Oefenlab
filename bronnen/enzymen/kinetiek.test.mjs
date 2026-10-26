import test from 'node:test';import assert from 'node:assert/strict';import {beginsnelheid,curve} from './kinetiek.mjs';
test('nul substraat of enzym geeft nul snelheid',()=>{assert.equal(beginsnelheid({substraat:0,enzym:2}).v,0);assert.equal(beginsnelheid({substraat:8,enzym:0}).v,0)});
test('bij Km is v de helft van Vmax',()=>{const s=beginsnelheid({substraat:2,enzym:3});assert.equal(s.v,s.vmax/2)});
test('dubbel enzym verdubbelt snelheid',()=>{const a=beginsnelheid({substraat:4,enzym:2}).v;assert.equal(beginsnelheid({substraat:4,enzym:4}).v,2*a)});
test('verzadiging: v kleiner dan Vmax',()=>{for(const s of curve(2)){assert.ok(s.v>=0&&s.v<s.vmax)}});
test('ongeldige invoer',()=>{assert.throws(()=>beginsnelheid({substraat:-1,enzym:1}));assert.throws(()=>beginsnelheid({substraat:1,enzym:1,km:0}))});
