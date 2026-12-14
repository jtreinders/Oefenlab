// Tests voor Klassiek rekenen: Staartdelen. Draai: node --test bronnen/tests/staartdelen.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
const K=await import('../../site/rekenen/staartdelen-kern.js');
const B=await import('../../site/rekenen/staartdelen-beeld.js');

test('1234 : 7 = 176 rest 2, in drie stappen', () => {
 const sd=K.staartdeling(1234,7);
 assert.equal(sd.quotientTekst,'176');assert.equal(sd.rest,2);
 assert.deepEqual(sd.stappen.map(s=>[s.deel,s.q,s.product,s.rest,s.volgende]),[[12,1,7,5,53],[53,7,49,4,44],[44,6,42,2,null]]);
 assert.equal(K.antwoordTekst(sd),'176 rest 2');
});

test('een 0 in de uitkomst: 624 : 6 = 104', () => {
 const sd=K.staartdeling(624,6);
 assert.equal(sd.quotientTekst,'104');assert.equal(sd.stappen[1].q,0);assert.equal(sd.stappen[1].volgende,24);
});

test('komma: 7 : 8 = 0,875 en 22 : 7 ≈ 3,142', () => {
 const a=K.staartdeling(7,8,3);
 assert.equal(a.quotientTekst,'0,875');assert.ok(a.exact);
 const b=K.staartdeling(22,7,3);
 assert.equal(b.quotientTekst,'3,142');assert.equal(b.restTekst,'0,006');assert.ok(!b.exact);
 assert.ok(b.stappen[0].komma);
 assert.equal(K.staartdeling(7,80,4).quotientTekst,'0,0875');
});

test('uitkomst klopt altijd met gewone deling', () => {
 for(let i=0;i<3000;i++){
  const a=Math.floor(Math.random()*2e6),d=1+Math.floor(Math.random()*400),dec=Math.floor(Math.random()*4);
  const sd=K.staartdeling(a,d,dec);
  const q=Math.floor(a*10**dec/d);
  assert.equal(sd.quotientTekst.replace(',',''),String(q).padStart(dec+1,'0'),`${a}:${d} (${dec})`);
  assert.equal(sd.rest,a*10**dec-q*d);
  assert.ok(sd.stappen.every(s=>s.rest<d&&s.product===s.q*d&&s.q<10));
  const h=K.hapmethode(a,d,dec);
  assert.equal(h.restGeschaald,sd.rest);
  assert.equal(h.happen.reduce((s,x)=>s+x.keerGeschaald,0),q);
 }
});

test('hapmethode 1234 : 7: 100 ×, 70 ×, 6 ×', () => {
 const h=K.hapmethode(1234,7);
 assert.deepEqual(h.happen.map(x=>[x.keer,x.hap,x.na]),[['100','700','534'],['70','490','44'],['6','42','2']]);
 assert.equal(h.totaal,'176');assert.equal(h.rest,'2');
});

test('invoer wordt gecontroleerd en antwoorden genormaliseerd', () => {
 assert.throws(()=>K.staartdeling(10,0));
 assert.ok(K.controleerInvoer(1e8,7));
 assert.equal(K.leesGetal(' 0.8750 '),'0,875');assert.equal(K.leesGetal('0176'),'176');assert.equal(K.leesGetal('12a'),null);
 assert.equal(K.decimalenTotExact(7,8),3);assert.equal(K.decimalenTotExact(1,3),null);
});

test('het beeld verklapt de uitkomst niet vóór de stap', () => {
 const sd=K.staartdeling(1234,7);
 const begin=B.opmaak(sd,{stap:0,fase:0});
 assert.ok(!begin.items.some(t=>t.cls==='uitkomst'||t.cls==='nieuw'));
 const half=B.opmaak(sd,{stap:1,fase:1});
 assert.deepEqual(half.items.filter(t=>t.r===0&&(t.cls==='uitkomst'||t.cls==='nieuw')).map(t=>t.t),['1','7']);
 const svg=B.tekenSvg(sd,{stap:9,fase:0});
 assert.match(svg,/role="img"/);assert.ok(!svg.includes('undefined')&&!svg.includes('NaN'));
});

test('leesGetal: punt als komma, of als duizendtalpunt als dat het verwachte getal geeft', () => {
 assert.equal(K.leesGetal('0.875'),'0,875');assert.equal(K.leesGetal('2.125','2,125'),'2,125');
 assert.equal(K.leesGetal('1.234','1234'),'1234');assert.equal(K.leesGetal('1.234.567','1234567'),'1234567');
 assert.equal(K.leesGetal('1.234,5'),'1234,5');assert.equal(K.leesGetal('1.234'),'1,234');
});
