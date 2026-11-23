// Tests voor de kern van het Koolstoflab. Draai: node --test bronnen/tests/koolstof.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
const K=await import('../../site/scheikunde/koolstof/kern.js');
test('elke gegenereerde vraag is geldig (alle onderdelen, 400 keer)',()=>{
  for(const L of K.LEVELS)for(let i=0;i<400;i++){const q=K.maakVraag(L.id);
    assert.ok(q.ask&&q.big&&q.stappen.length);assert.ok(q.stappen.some(s=>s.kern),`L${L.id} ${q.tag}: geen kernstap`);
    for(const s of q.stappen){if(s.type==='keuze'){assert.ok(s.opties.length>=2,`${q.tag}: ${s.titel}`);assert.equal(new Set(s.opties).size,s.opties.length,`${q.tag}: dubbel`);assert.ok(s.goed>=0,`${q.tag}: goed ontbreekt (${s.titel})`);}
      else{assert.ok(Number.isFinite(s.goed));assert.ok(K.controleerGetal(s,String(s.goed).replace('.',',')).ok,`${q.tag}: ${s.goed}`);}}}
});
test('namen en algemene formules',()=>{
  assert.equal(K.alkaan(1).f,'CH₄');assert.equal(K.alkaan(4).naam,'butaan');assert.equal(K.alkeen(3).f,'C₃H₆');assert.equal(K.alkeen(2).naam,'etheen');assert.equal(K.alkaan(10).f,'C₁₀H₂₂');
  assert.throws(()=>K.alkeen(1));
});
test('structuurformule: elk C-atoom heeft 4 bindingen, H-aantal klopt',()=>{
  for(let n=1;n<=10;n++)for(const al of [false,true]){if(al&&n<2)continue;const s=K.structuur(n,al),m=K.molecuul(n,al);
    s.atomen.forEach((a,i)=>assert.equal(K.telBindingen(s,i),a.e==='C'?4:1,`${m.naam} atoom ${i}`));
    assert.equal(s.atomen.filter(a=>a.e==='H').length,m.h,m.naam);
    assert.equal(s.bindingen.filter(b=>b.orde===2).length,al?1:0);}
});
test('kraken klopt altijd (atomen links = rechts)',()=>{for(let n=3;n<=16;n++)for(let m=1;m<=n-2;m++)assert.ok(K.klopt(n,m));
  assert.equal(K.kraak(10,8).vgl,'C₁₀H₂₂ → C₈H₁₈ + C₂H₄');});
test('kelvin en polymeervergelijking',()=>{assert.equal(K.naarK(25),298);assert.equal(K.naarC(231),-42);
  assert.equal(K.polyVgl(K.monomeer('etheen')),'n C₂H₄(g) → (C₂H₄)ₙ(s)');assert.equal(K.controleerGetal({goed:-42,tol:0,abs:.01},'−42').ok,true);});
