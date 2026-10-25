import test from 'node:test';import assert from 'node:assert/strict';
import {maakExamenopgave,beoordeelGetal,volgendeHulpniveau} from './examenopgaven.mjs';
test('1000 gegenereerde casussen zijn rekenkundig consistent en positief',()=>{for(let i=0;i<1000;i++){const q=maakExamenopgave();assert.ok(Number.isFinite(q.answer)&&q.answer>0);for(const s of q.steps){assert.ok(Number.isFinite(s.answer)&&s.answer>0);assert.ok(beoordeelGetal(s.answer,String(s.answer),s.unit).ok)}}});
test('pH en machten van tien',()=>{assert.ok(beoordeelGetal(4.77,'4,77','pH').ok);assert.ok(beoordeelGetal(1.8e-5,'1,8e-5','mol L⁻¹').ok);assert.ok(beoordeelGetal(1.8e-5,'1,8×10^-5','mol L⁻¹').ok);assert.equal(beoordeelGetal(4.77,'4,99','pH').ok,false)});
test('hulp bouwt op na drie foutloos en af bij fouten',()=>{const h={correctFirst:true,hints:0};assert.equal(volgendeHulpniveau(0,[h,h,h]),1);assert.equal(volgendeHulpniveau(2,[{correctFirst:false,hints:0}]),1);assert.equal(volgendeHulpniveau(0,[h,h]),0)});
