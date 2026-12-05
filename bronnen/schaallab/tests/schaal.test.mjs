// Snelle controles voor de wiskundige basis van de schaalweergave.
// Uitvoeren: node bronnen/schaallab/tests/schaal.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
const diameter=(meters,zoom)=>100*Math.pow(10,Math.log10(meters)-zoom);
test('tienmaal zo groot betekent tienmaal de getekende diameter',()=>{
  assert.ok(Math.abs(diameter(10,0)/diameter(1,0)-10)<1e-12);
});
test('een decennium uitzoomen maakt een object tienmaal kleiner',()=>{
  assert.ok(Math.abs(diameter(1,0)/diameter(1,1)-10)<1e-12);
});
test('100 pixels representeert de gekozen schaal',()=>{
  for(const z of [-15,-6,0,6,12,26]){
    assert.ok(Math.abs(diameter(10**z,z)-100)<1e-10);
  }
});
test('kleine en grote getallen blijven eindig',()=>{
  for(const z of [-15,0,27]) assert.ok(Number.isFinite(diameter(1e-15,z)));
});
