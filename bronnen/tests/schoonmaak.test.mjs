// Tests voor de kern van het Schoonmaaklab. Draai: node --test bronnen/tests/schoonmaak.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
const K=await import('../../site/scheikunde/schoonmaak/kern.js');
const SCENES=new Set(['functies','afwas','indampen','zeep','hardheid','ontsmetten','cosmetica']);
test('elke gegenereerde vraag is geldig (alle onderdelen, 400 keer)',()=>{
  for(const L of K.LEVELS)for(let i=0;i<400;i++){const q=K.maakVraag(L.id);
    assert.ok(q.ask&&q.big&&q.stappen.length,`L${L.id} leeg`);
    assert.ok(q.stappen.some(s=>s.kern),`L${L.id} ${q.tag}: geen kernstap`);
    assert.ok(SCENES.has(q.beeld.scene),`${q.tag}: onbekende scène ${q.beeld.scene}`);
    if(q.beeld.sel)assert.ok(K.soortWater(q.beeld.sel));if(q.beeld.p)assert.ok(K.product(q.beeld.p));
    for(const s of q.stappen){
      if(s.type==='keuze'){assert.ok(s.opties.length>=2);assert.equal(new Set(s.opties).size,s.opties.length,`${q.tag}: dubbele optie`);assert.ok(s.goed>=0&&s.goed<s.opties.length);}
      else assert.ok(K.controleerGetal(s,String(s.goed).replace('.',',')).ok,`${q.tag}: getal`);
      if(s.na?.sel)assert.ok(K.soortWater(s.na.sel));
    }}
});
test('soorten water: alleen gedestilleerd water is zuiver en laat niets achter',()=>{
  for(const s of K.SOORTEN)assert.equal(s.zuiver,s.rest===0,s.id);
  assert.equal(K.SOORTEN.filter(s=>s.zuiver).length,1);
});
test('schudtest: harder water → minder schuim, meer kalkzeep, meer zeep nodig',()=>{
  const a=K.schudtest(2),b=K.schudtest(18);assert.ok(a.schuim>b.schuim&&a.kalkzeep<b.kalkzeep&&a.zeepNodig<b.zeepNodig);
  assert.equal(K.CATEGORIE(2),'zacht');assert.equal(K.CATEGORIE(19),'hard');
});
