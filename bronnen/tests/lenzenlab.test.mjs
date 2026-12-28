// Tests voor de kern van het lab Lenzen. Draai: node --test bronnen/tests/lenzenlab.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
const K=await import('../../site/natuurkunde/lenzenlab/kern.js');
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/2**32;};}
const dicht=(a,b,eps=1e-9)=>assert.ok(Math.abs(a-b)<=eps*Math.max(1,Math.abs(b)),`${a} ≠ ${b}`);

test('lenzenformule: 1/f = 1/v + 1/b in alle richtingen',()=>{
  dicht(K.bUit(10,30),15);dicht(K.vUit(10,15),30);dicht(K.fUit(30,15),10);
  dicht(K.beeld(10,20).b,20);dicht(K.beeld(10,20).N,1);
  assert.equal(K.beeld(10,10).soort,'geen');
  const loep=K.beeld(10,5,1);assert.equal(loep.soort,'virtueel');dicht(loep.b,-10);dicht(loep.hb,2);
  const hol=K.beeld(-10,20,1);assert.equal(hol.soort,'virtueel');assert.ok(hol.hb>0&&hol.hb<1,'holle lens: kleiner en rechtop');
});

test('constructiestralen snijden elkaar in de top van het beeld',()=>{
  for(const [fS,v] of [[10,30],[10,15],[12,6],[-10,20],[-8,8]]){
    const h=2,{b,hb}=K.beeld(fS,v,h);
    for(const s of K.constructie(fS,v,h))dicht(s.y0+s.mUit*b,hb,1e-6);
  }
  const ev=K.constructie(10,30,2).find(s=>s.id==='evenwijdig');dicht(ev.y0+ev.mUit*10,0);   // door F'
  const bp=K.constructie(10,30,2).find(s=>s.id==='brandpunt');dicht(bp.mUit,0);            // daarna evenwijdig
});

test('scherm: alleen scherp op de beeldafstand',()=>{
  assert.ok(K.scherp(10,30,15));assert.ok(!K.scherp(10,30,18));assert.ok(!K.scherp(10,30,12));
  assert.ok(K.vlek(10,30,20)>K.vlek(10,30,16));
});

test('eigenschappen per geval',()=>{
  assert.deepEqual(K.eigenschappen(10,30),{opScherm:true,grootte:'kleiner',stand:'omgekeerd',soort:'echt'});
  assert.equal(K.eigenschappen(10,20).grootte,'even groot');
  assert.equal(K.eigenschappen(10,15).grootte,'groter');
  assert.deepEqual(K.eigenschappen(10,5),{opScherm:false,grootte:'groter',stand:'rechtop',soort:'virtueel'});
  assert.equal(K.eigenschappen(10,10).soort,'geen');
});

test('oog: bijziend en verziend, met en zonder bril',()=>{
  assert.ok(K.oog('normaal',Infinity).scherp);assert.ok(K.oog('normaal',K.NABIJ).scherp);
  assert.equal(K.oog('bijziend',Infinity).waar,'voor');assert.ok(K.oog('bijziend',K.NABIJ).scherp);
  assert.ok(K.oog('bijziend',Infinity,K.BRIL.bijziend).scherp);
  assert.equal(K.oog('verziend',K.NABIJ).waar,'achter');assert.ok(K.oog('verziend',Infinity).scherp);
  assert.ok(K.oog('verziend',K.NABIJ,K.BRIL.verziend).scherp);
  assert.ok(K.BRIL.bijziend<0&&K.BRIL.verziend>0,'bijziend: holle bril, verziend: bolle bril');
  const d=x=>Math.round(K.dpt(x)*10)/10;assert.equal(d(K.BRIL.bijziend),-2.7);assert.equal(d(K.BRIL.verziend),3.2);
});

test('sterkte en vergroting',()=>{
  dicht(K.sterkte(25),4);dicht(K.sterkte(-50),-2);dicht(K.fUitSterkte(2.5),40);
  dicht(K.vergrotingVan({V:[15,'cm'],B:[60,'cm']}),4);
  dicht(K.vergrotingVan({V:[24,'m'],B:[8,'cm']}),8/2400);
  dicht(K.vergrotingVan({V:[1.8,'m'],B:[12,'mm']}),1.2/180);
});

test('getallen lezen en nakijken',()=>{
  for(const [t,w] of [['1,5',1.5],['1.5',1.5],['3,3e-3',0.0033],['3,3 × 10^-3',0.0033],['3,3·10⁻³',0.0033],['−2,7',-2.7],['+4',4],['1/300',1/300]])dicht(K.leesGetal(t),w);
  assert.ok(Number.isNaN(K.leesGetal('abc')));assert.ok(Number.isNaN(K.leesGetal('')));
  assert.ok(K.klopt(15.2,15));assert.ok(!K.klopt(16,15));
  assert.equal(K.komma(0.0033),'3,3 × 10⁻³');assert.equal(K.komma(15),'15');
});

test('niveaus: welke onderdelen waar',()=>{
  const ids=nv=>K.levelsVoor(nv).map(l=>l.id);
  assert.deepEqual(ids('bb'),['begrip','bolhol','beeld','vergroting','toepassing','mix']);
  assert.ok(ids('kb').includes('formule')&&ids('kb').includes('teken')&&!ids('kb').includes('sterkte'));
  assert.ok(ids('hv').includes('sterkte')&&ids('hv').includes('twee')&&!ids('gt').includes('twee'));
});

test('alle opgaven zijn oplosbaar en klopten met het model',()=>{
  const r=rng(7);
  for(const nv of ['bb','kb','gt','hv'])for(const l of K.levelsVoor(nv))for(let i=0;i<150;i++){
    const q=K.maakVraag(l.id,nv,r);
    assert.ok(q.stappen.length>0,l.id);
    for(const s of q.stappen){
      if(s.soort==='keuze'){assert.ok(s.opties.includes(s.goed),`${l.id}: goed antwoord staat erbij`);assert.equal(new Set(s.opties).size,s.opties.length,`${l.id}: geen dubbele opties`);}
      if(s.soort==='getal')assert.ok(Number.isFinite(s.antwoord)&&s.antwoord!==0,`${l.id}: getal`);
      if(s.soort==='straal'){assert.ok(K.vanaf(nv,'kb'));if(q.bank.lens==='hol')assert.equal(nv,'hv','holle lens tekenen alleen havo/vwo');}
    }
    if(q.level==='formule'){const g=q.stappen.find(s=>s.soort==='getal');assert.ok(g.antwoord>0);}
    if(!K.vanaf(nv,'kb'))assert.ok(!q.stappen.some(s=>/1\/f|1\/b/.test(s.vraag)),'basis: geen lenzenformule');
  }
});

test('twee lenzen: tussenbeeld in het brandpunt van het oculair, licht komt er evenwijdig uit',()=>{
  const m=K.microscoop(3,4,5);dicht(m.b,12);dicht(m.N,15);dicht(m.lengte,17);dicht(K.telescoop(20,5).N,4);dicht(K.telescoop(20,5).lengte,25);
  for(const T of [{soort:'microscoop',f1:3,v:4,f2:5},{soort:'microscoop',f1:3,v:6,f2:2.5},{soort:'telescoop',f1:40,f2:4},{soort:'telescoop',f1:10,f2:10}]){
    const t=K.tweeStralen(T,.3);for(const s of t.stralen){dicht(s.mUit,t.stralen[0].mUit);dicht(s.p[1][1]+(s.p[2][1]-s.p[1][1])/t.b*t.lengte,s.p[3][1]);}
    dicht(t.stralen[1].p[4][1],0);assert.ok(t.hb<0);
    if(T.soort==='telescoop')dicht(t.stralen[0].mUit/(.3/T.f1),t.N);}
});

test('tekenen: hoekverschil op het scherm',()=>{
  assert.ok(K.straalHoekVerschil(-0.2,-0.2,6,18)<1e-9);
  assert.ok(K.straalHoekVerschil(-0.2,0,6,18)>20);
});
