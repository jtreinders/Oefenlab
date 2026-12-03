// Tests voor de kern van het lab Broeikaseffect. Draai: node --test bronnen/tests/broeikaseffect.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
const K=await import('../../site/scheikunde/broeikaseffect/kern.js');
test('elke gegenereerde vraag is geldig (alle onderdelen, 400 keer)',()=>{
  for(const L of K.LEVELS)for(let i=0;i<400;i++){const q=K.maakVraag(L.id);
    assert.ok(q.ask&&q.big&&q.stappen.length);assert.ok(q.stappen.some(s=>s.kern),`${q.tag}: geen kernstap`);
    for(const s of q.stappen){assert.ok(s.opties.length>=2,q.tag);assert.equal(new Set(s.opties).size,s.opties.length,`${q.tag}: dubbel`);assert.ok(s.goed>=0&&s.goed<s.opties.length);}}
});
test('rekenen met massaverhouding (Binas, 1 decimaal)',()=>{
  const b=K.BRANDSTOFREKEN.find(x=>x.id==='octaan');assert.deepEqual(K.verhouding(b),{links:228,rechts:704});assert.equal(K.co2Van(b,28),86.5);
  const m=K.BRANDSTOFREKEN.find(x=>x.id==='methaan');assert.equal(K.co2Van(m,10),27.5);
  for(const x of K.BRANDSTOFREKEN)assert.equal(x.mb,[...x.f.matchAll(/([A-Z])([₀-₉]*)/g)].reduce((a,[,e,n])=>a+K.MASSA[e]*(n?+n.replace(/[₀-₉]/g,c=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(c)):1),0),x.id);
});
test('het model wordt warmer met meer broeikasgassen',()=>{
  assert.ok(K.vasthouden({co2:2})>K.vasthouden({co2:1}));assert.ok(K.vasthouden({co2:1})>K.vasthouden({co2:0}));
  assert.ok(K.vasthouden({co2:1,ch4:false,n2o:false})<K.vasthouden({co2:1}));
});
test('alle reacties in het lab kloppen en kunnen als deeltjes worden afgespeeld',async()=>{
  const A=await import('../../site/gedeeld/reactie-animatie.js');
  for(const r of K.REACTIES){assert.ok(A.klopt(r.vgl),r.id);A.maakScene(r.vgl);}
  for(const b of K.BRANDSTOFREKEN)assert.ok(K.reactie('brand-'+b.id),b.id);
  for(const L of K.LEVELS)for(let i=0;i<200;i++){const q=K.maakVraag(L.id);if(q.reactie)assert.ok(K.reactie(q.reactie),q.reactie);}
});
