// Tests voor de kern van het lab Warmte. Draai: node --test bronnen/tests/warmtelab.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
const K=await import('../../site/natuurkunde/warmtelab/kern.js');
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/2**32;};}
const dicht=(a,b,eps=1e-9)=>assert.ok(Math.abs(a-b)<=eps*Math.max(1,Math.abs(b)),`${a} ≠ ${b}`);

test('Binaswaarden gelijk aan Rekenen met formules',async()=>{
  const R=await import('../../site/natuurkunde/rekenen-met-formules/kern.js');
  for(const [stof,s] of Object.entries(K.STOFFEN))assert.deepEqual([s.c,s.kgt,s.hv],R.WARMTE[stof],stof);
  assert.equal(K.RV_AARDGAS,R.STOOK['aardgas (Gronings)'][1]);
  assert.equal(K.cVan('water','kb').e,'J/(g·K)');assert.equal(K.cVan('water','hv').w,4180);assert.equal(K.cVan('koper','hv').tabel,'tabel 8');
});

test('warmte, mengen, warmtestroom, smelten',()=>{
  dicht(K.warmte(500,4.18,40),83600);
  const Te=K.eindTemp(300,0.387,90,400,4.18,20);dicht(300*0.387*(90-Te),400*4.18*(Te-20),1e-9);
  dicht(K.warmtestroom(0.6,10,15,0.25),360);dicht(K.smeltwarmte(2),668000);
  assert.equal(K.opwarmen(1000,10000,500,4.18,20,100),100,'water kookt bij 100 °C');
});

test('ijs verwarmen: plateaus bij 0 en 100 °C',()=>{
  const m=100,P=100;
  assert.equal(K.ijsCurve(P,0,m).fase,'vast');
  const s=K.ijsCurve(P,(m*2.1*20+m*334/2)/P,m);assert.equal(s.fase,'smelten');assert.equal(s.T,0);
  const k=K.ijsCurve(P,(m*2.1*20+m*334+m*418+m*1000)/P,m);assert.equal(k.fase,'koken');assert.equal(k.T,100);
});

test('getallen lezen',()=>{
  for(const [t,w] of [['4,18',4.18],['83 600',83600],['334e3',334000],['3,2·10⁷',3.2e7],['32 · 10^6',32e6]])dicht(K.leesGetal(t),w);
  assert.ok(Number.isNaN(K.leesGetal('x')));
});

test('niveaus',()=>{
  const ids=nv=>K.levelsVoor(nv).map(l=>l.id);
  assert.deepEqual(ids('bb'),['begrip','transport','opwarmen','smelten','uitzetten','kelvin','mix']);
  assert.ok(ids('kb').includes('warmte')&&ids('kb').includes('mengen')&&!ids('kb').includes('terug'));
  assert.ok(ids('gt').includes('terug')&&!ids('gt').includes('wand'));
  assert.ok(ids('hv').includes('wand'));
});

test('alle opgaven zijn oplosbaar en kloppen',()=>{
  const r=rng(3);
  for(const nv of ['bb','kb','gt','hv'])for(const l of K.levelsVoor(nv))for(let i=0;i<200;i++){
    const q=K.maakVraag(l.id,nv,r);assert.ok(q.stappen.length>0);
    for(const s of q.stappen){
      if(s.soort==='keuze'){assert.ok(s.opties.includes(s.goed),`${q.level}`);assert.ok(s.opties.length>=2);assert.equal(new Set(s.opties).size,s.opties.length);}
      if(s.soort==='getal')assert.ok(Number.isFinite(s.antwoord)&&s.antwoord>0,`${q.level}`);
    }
    if(q.level==='warmte'){const [c,dT,,Qs]=q.stappen;const b=q.beeld;const m=nv==='hv'?b.m/1000:b.m;dicht(Qs.antwoord,m*c.antwoord*dT.antwoord,1e-9);}
    if(nv==='bb')assert.ok(!q.stappen.some(s=>s.soort==='getal'),'basis rekent niet');
  }
});

test('uitzetten en kelvin',()=>{
  dicht(K.uitzetting(1.2,50,30),18);dicht(K.alfa(1.7)*30*50*1000,K.uitzetting(1.7,30,50));
  assert.equal(K.kelvin(-273),0);assert.equal(K.kelvin(20),293);
  // messing zet meer uit dan staal, anders klopt de buigrichting van het bimetaal niet
  assert.ok(K.UITZET.messing.u>K.UITZET.staal.u);
  const r=rng(9);
  for(const nv of ['kb','gt','hv'])for(let i=0;i<300;i++){
    const q=K.maakVraag('kelvin',nv,r),s=q.stappen[0];if(s.soort!=='getal')continue;
    assert.ok([q.beeld.T,q.beeld.T+273].includes(s.antwoord));
    assert.ok(K.kloptStap(s,s.antwoord,nv));
    assert.ok(K.kloptStap(s,s.antwoord+(s.eenheid==='K'?.15:-.15),nv),'273,15 mag ook');
    assert.ok(!K.kloptStap(s,s.antwoord+1,nv),'omrekenen moet precies kloppen');
  }
});
