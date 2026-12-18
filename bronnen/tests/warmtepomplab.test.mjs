// Tests voor de kern van Warmtepomp en koelkast. Draai: node --test bronnen/tests/warmtepomplab.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
const K=await import('../../site/techniek/warmtepomplab/kern.js');
const bijna=(a,b,e=1e-9)=>assert.ok(Math.abs(a-b)<=e,`${a} ≠ ${b}`);
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/2**32;};}

test('COP: Carnot-waarden en COP_warm = COP_koud + 1',()=>{
  bijna(K.copWarmMax(27,-3),300/30,1e-12);bijna(K.copKoudMax(27,-3),270/30,1e-12);
  for(const [w,k] of [[35,5],[55,-10],[20,4]])bijna(K.copWarmMax(w,k),K.copKoudMax(w,k)+1,1e-12);
});
test('kleiner temperatuurverschil geeft een hogere COP',()=>{
  const t=K.toestel('warmtepomp');
  assert.ok(K.cop(t,5,35)>K.cop(t,5,55));assert.ok(K.cop(t,10,35)>K.cop(t,-5,35));
  const k=K.toestel('koelkast');assert.ok(K.cop(k,4,15)>K.cop(k,4,30));
});
test('energiebalans: Q_warm = W + Q_koud, en de COP hoort bij het nuttige deel',()=>{
  for(const t of K.TOESTELLEN){const e=K.energie(t,t.koud.std,t.warm.std);
    bijna(e.Qwarm,e.W+e.Qkoud,1e-12);
    bijna(e.cop,(t.nuttig==='warm'?e.Qwarm:e.Qkoud)/e.W,1e-12);
    assert.ok(e.cop>1||t.nuttig==='koud');assert.ok(e.Qkoud>0);}
});
test('model: verdamper kouder dan de koude kant, condensor warmer dan de warme kant',()=>{
  for(const t of K.TOESTELLEN){assert.ok(K.tVerdamper(t.koud.std)<t.koud.std);assert.ok(K.tCondensor(t.warm.std)>t.warm.std);
    assert.ok(t.koud.max<t.warm.min||t.id==='airco'&&t.koud.max<=t.warm.min+2,'koude kant kouder');}
});
test('druk van propaan: stijgt met de temperatuur, tabelwaarden',()=>{
  bijna(K.druk(0),4.74,1e-9);bijna(K.druk(40),13.69,1e-9);
  for(let t=-30;t<70;t+=2)assert.ok(K.druk(t+2)>K.druk(t));
  assert.ok(K.druk(K.tCondensor(35))>K.druk(K.tVerdamper(5)));
});
test('getallen lezen',()=>{assert.equal(K.leesGetal('€ 1.250,5'),1250.5);assert.equal(K.leesGetal('0,09'),0.09);assert.ok(Number.isNaN(K.leesGetal('x')));});
test('3000 gemaakte vragen: geldig en het antwoord is te halen',()=>{
  const r=rng(5);
  for(let i=0;i<3000;i++){const n=1+(i%8),q=K.maakVraag(n,r);
    assert.ok(q.vraag&&q.groot&&q.uitleg&&q.kort&&q.beeld&&K.TOESTELLEN.some(t=>t.id===q.beeld.toestel));
    for(const s of q.stappen){
      if(s.soort==='keuze'){assert.ok(s.goed>=0);assert.equal(new Set(s.opties).size,s.opties.length,`dubbel: ${s.opties}`);}
      else{assert.ok(Number.isFinite(s.antwoord));const d=s.tol===0?0:Math.abs(s.antwoord)<1?4:1;assert.ok(K.getalGoed(s,K.leesGetal(K.komma(s.antwoord,d))),`${q.tag} ${s.titel} ${s.antwoord}`);}}
    if(q.beeld.markeer)assert.ok(K.DELEN.includes(q.beeld.markeer));}
});

test('bij gelijk verwarmingswater stijgt de ideale COP met de buitentemperatuur', () => {
  const warmtepomp = K.toestel('warmtepomp');
  const reeks = [-15, -5, 0, 5, 15].map(buiten => K.cop(warmtepomp, buiten, 35));
  assert.ok(reeks.every((waarde, i) => i === 0 || waarde > reeks[i - 1]));
});
