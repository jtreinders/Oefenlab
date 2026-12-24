// Inverter en motor van binnen (#2150): elektrische auto en trein.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {motorstand,motortekst} from '../../site/techniek/machines/motordetail.js';
const reeks=stand=>Array.from({length:60},(_,i)=>motorstand({stand},i*0.11));

test('de drie stromen zijn samen nul en het veld loopt voor of achter', () => {
  for(const [stand,teken] of [['aandrijven',1],['remmen',-1]])for(const m of reeks(stand)){
    assert(Math.abs(m.fase.reduce((a,f)=>a+f.stroom,0))<1e-9);
    assert(Math.sin(m.veld-m.rotor)*teken>0.99);
  }
});
test('drie stromen maken samen een veld in de getekende richting', () => {
  for(const m of reeks('aandrijven')){
    const x=m.fase.reduce((a,f)=>a+f.stroom*Math.cos(f.as),0),y=m.fase.reduce((a,f)=>a+f.stroom*Math.sin(f.as),0);
    assert(Math.abs(Math.hypot(x,y)-1.5)<1e-9);
    assert(Math.cos(Math.atan2(y,x)-m.veld)>0.999999);
  }
});
test('de stroom in de plusleiding heeft één richting: uit de accu, of terug bij remmen', () => {
  for(const [stand,teken] of [['aandrijven',1],['remmen',-1]])for(const m of reeks(stand))
    for(const f of m.fase)assert(f.stroom*f.spanning*teken>-1e-9);
});
test('zonder stroom geen veld, en elke stand heeft een eigen zin', () => {
  assert(reeks('uit').every(m=>m.fase.every(f=>f.stroom===0)));
  const o={bron:'de accu'};
  assert.equal(new Set(['aandrijven','remmen','uit'].map(stand=>motortekst({stand,...o}))).size,3);
});
