// Tests voor gedeeld/reactie-animatie.js. Draai: node --test bronnen/tests/reactie-animatie.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
const A=await import('../../site/gedeeld/reactie-animatie.js');
test('formules en vergelijkingen lezen',()=>{
  assert.deepEqual(A.atomenVan('Fe₂O₃').sort(),['Fe','Fe','O','O','O']);
  assert.deepEqual(A.atomenVan('Ca(OH)₂').sort(),['Ca','H','H','O','O']);
  assert.equal(A.atomenVan('CuSO₄·5H₂O').length,21);
  const v=A.leesVergelijking('Fe₂O₃(s) + 3 CO(g) → 2 Fe(l) + 3 CO₂(g)');
  assert.equal(v.links[1].n,3);assert.equal(v.links[1].fase,'g');assert.equal(v.rechts[0].f,'Fe');
  assert.ok(A.klopt('2 H₂O(l) → 2 H₂(g) + O₂(g)'));assert.ok(!A.klopt('H₂O(l) → H₂(g) + O₂(g)'));
});
test('scène: elk atoom heeft precies één plek na de reactie en alles past in het beeld',()=>{
  for(const v of ['4 Fe(s) + 3 O₂(g) → 2 Fe₂O₃(s)','2 C₈H₁₈(l) + 25 O₂(g) → 16 CO₂(g) + 18 H₂O(g)','4 C₃H₅N₃O₉(l) → 12 CO₂(g) + 10 H₂O(g) + 6 N₂(g) + O₂(g)','CO₂(g) + Ca(OH)₂(aq) → CaCO₃(s) + H₂O(l)']){
    const sc=A.maakScene(v);assert.equal(new Set(sc.koppel).size,sc.L.atomen.length,v);
    sc.L.atomen.forEach((a,i)=>assert.equal(a.el,sc.R.atomen[sc.koppel[i]].el,v));
    for(const k of [sc.L,sc.R])for(const a of k.atomen){assert.ok(a.x>0&&a.x<360&&a.y>30&&a.y<230,`${v}: atoom buiten beeld`);}
    for(const t of [0,0.5,1])assert.match(A.tekenScene(sc,t),/^<svg[\s\S]*<\/svg>$/);
  }
  assert.throws(()=>A.maakScene('H₂O(l) → H₂(g) + O₂(g)'));
});
