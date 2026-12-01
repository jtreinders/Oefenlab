// Tests voor de kern van Overbrengingen. Draai: node --test bronnen/tests/transmissielab.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
const K=await import('../../site/techniek/transmissielab/kern.js');
const bijna=(a,b,e=1e-9)=>assert.ok(Math.abs(a-b)<=e,`${a} ≠ ${b}`);
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/2**32;};}

test('tandwielpaar: verhouding, toerental, koppel, vermogen blijft gelijk',()=>{
  const p=K.paar(12,36,1500,20);
  bijna(p.i,3);bijna(p.n2,500);bijna(p.M2,60);bijna(p.P1,p.P2,1e-9);assert.equal(p.soort,'vertraging');
  assert.equal(K.paar(36,12,100,10).soort,'versnelling');
  assert.equal(p.richting,-1);assert.equal(K.paar(12,36,1500,20,true).richting,1);
  assert.equal(K.richting(4),-1);assert.equal(K.richting(5),1);
  bijna(K.vermogen(60,1),2*Math.PI,1e-12);
});
test('versnellingsbak: hogere versnelling, hogere snelheid en minder trekkracht',()=>{
  for(let g=1;g<5;g++){assert.ok(K.autoSnelheid(3000,g+1)>K.autoSnelheid(3000,g));assert.ok(K.trekkracht(150,g+1)<K.trekkracht(150,g));}
  // 4e versnelling (i=1), eind 4, r 0,3 m, 3000 omw/min: 750 omw/min aan het wiel
  bijna(K.bak(3000,4).nWiel,750,1e-9);bijna(K.autoSnelheid(3000,4),750/60*2*Math.PI*0.3*3.6,1e-9);
  const v5=K.autoSnelheid(3000,5);assert.ok(v5>80&&v5<140,'realistische snelheid '+v5);
});
test('differentieel: gemiddelde gelijk aan het kroonwiel, rechtdoor gelijk',()=>{
  for(const R of [5,10,30]){const d=K.diff(R);bijna(d.nBinnen+d.nBuiten,2*d.nMid,1e-9);assert.ok(d.nBuiten>d.nBinnen);}
  const r=K.diff(Infinity);bijna(r.nBinnen,r.nBuiten);
  assert.ok(K.diff(5).sat>K.diff(30).sat,'krappere bocht, groter verschil');
});
test('3000 gemaakte vragen: geldig en het antwoord is te halen',()=>{
  const r=rng(6);
  for(let i=0;i<3000;i++){const n=1+(i%8),q=K.maakVraag(n,r);
    assert.ok(q.vraag&&q.groot&&q.uitleg&&q.kort&&q.beeld&&K.INSTALLATIES.some(x=>x.id===q.beeld.inst));
    for(const s of q.stappen){if(s.soort==='keuze'){assert.ok(s.goed>=0);assert.equal(new Set(s.opties).size,s.opties.length,`dubbel ${s.opties}`);}
      else{assert.ok(Number.isFinite(s.antwoord)&&s.antwoord>0);const t=Number(s.antwoord.toPrecision(4)).toString().replace('.',',');assert.ok(K.getalGoed(s,K.leesGetal(t)),`${q.tag} ${s.titel} ${s.antwoord}`);}}
    if(q.beeld.markeer)assert.ok(K.ONDERDELEN[q.beeld.inst][q.beeld.markeer]);}
});

test('achteruit: tussenwiel keert draairichting om, snelheid positief',()=>{
  const b=K.bak(3000,K.ACHTERUIT);assert.ok(b.achteruit);assert.ok(b.nWiel<0&&b.nUit<0);
  bijna(b.nWiel,-3000/(3.5*4),1e-9);bijna(b.v,K.autoSnelheid(3000,K.ACHTERUIT),1e-12);assert.ok(b.v>0);
  assert.ok(!K.bak(3000,1).achteruit);
});
