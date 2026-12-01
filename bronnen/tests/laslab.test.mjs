// Tests voor de kern van Lassen. Draai: node --test bronnen/tests/laslab.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
const K=await import('../../site/techniek/laslab/kern.js');
const bijna=(a,b,e=1e-9)=>assert.ok(Math.abs(a-b)<=e,`${a} ≠ ${b}`);
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/2**32;};}

test('formules: vermogen, warmte-inbreng en Joule',()=>{
  bijna(K.vermogen(20,150),3000);
  bijna(K.warmteInbreng(0.8,20,150,4),0.8*3000/4000,1e-12);
  bijna(K.jouleWarmte(8000,100e-6,0.2),1280,1e-9);
  assert.equal(K.methode('tig').k,0.6);assert.equal(K.methode('mag').k,0.8);assert.equal(K.methode('bmbe').k,0.8);
});
test('model: standaardinstelling is goed, meer warmte geeft diepere inbranding',()=>{
  for(const m of K.METHODEN){const o={...m.std,d:K.DIKTE.std};assert.equal(K.rups(m,o).oordeel,'goed',m.id);}
  const m=K.methode('mag'),o={...m.std,d:5};
  assert.ok(K.rups(m,{...o,v:o.v*2}).inbranding<K.rups(m,o).inbranding,'sneller: minder diep');
  assert.ok(K.rups(m,{...o,I:o.I*1.5}).inbranding>K.rups(m,o).inbranding);
  assert.equal(K.rups(m,{...o,I:60,v:10}).oordeel,'koud');assert.equal(K.rups(m,{...o,I:300,v:3}).oordeel,'heet');
  const p=K.methode('punt');assert.equal(K.rups(p,{I:4000,t:0.1}).oordeel,'koud');assert.equal(K.rups(p,{I:12000,t:0.5}).oordeel,'heet');
  // dikkere plaat vraagt meer warmte
  assert.ok(K.richtgebied(8).min>K.richtgebied(3).min);
});
test('3000 gemaakte vragen: geldig en het antwoord is te halen',()=>{
  const r=rng(8);
  for(let i=0;i<3000;i++){const n=1+(i%8),q=K.maakVraag(n,r);
    assert.ok(q.vraag&&q.groot&&q.uitleg&&q.kort&&q.beeld&&K.METHODEN.some(x=>x.id===q.beeld.m));
    for(const s of q.stappen){if(s.soort==='keuze'){assert.ok(s.goed>=0);assert.equal(new Set(s.opties).size,s.opties.length,`dubbel ${s.opties}`);}
      else{assert.ok(Number.isFinite(s.antwoord)&&s.antwoord>0);const t=s.tol===0?String(s.antwoord):Number(s.antwoord.toPrecision(4)).toString().replace('.',',');assert.ok(K.getalGoed(s,K.leesGetal(t)),`${q.tag} ${s.titel} ${s.antwoord}`);}}
    if(q.beeld.markeer)assert.ok(K.ONDERDELEN[q.beeld.m][q.beeld.markeer]);}
});
