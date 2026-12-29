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

test('bewegend beeld: lucht blijft in de kamer, straling bereikt de persoon, deeltjes verdwijnen niet',async()=>{
  const P=await import('../../site/natuurkunde/warmtelab/proces.js');
  for(const [x,y,w,h,klein] of [[20,20,600,320,false],[14,90,198,200,true]]){const M=P.kamerMaat(x,y,w,h,klein);
    for(let t=0;t<40;t+=1.3)for(const p of P.luchtDeeltjes(x,y,w,h,t,klein))assert.ok(p.x>M.kx+3&&p.x<M.kx+M.kw-3&&p.y>M.ky+3&&p.y<M.ky+M.kh-3,`${p.x},${p.y}`);
    const L=P.luchtDeeltjes(x,y,w,h,0,klein),gem=f=>{const q=L.filter(f);return q.reduce((s,p)=>s+p.warm,0)/q.length;};
    assert.ok(gem(p=>p.y<M.ky+M.kh*.2)>gem(p=>p.y>M.ky+M.kh*.8)+.3,'warme lucht zit boven');}
  const M=P.stralingMaat(20,20,600,320);assert.ok(M.tot>=M.mens-28&&M.tot<=M.mens-9);
  assert.equal(P.huid(1),0);assert.ok(P.huid(5)>.5);
  for(const los of [true,false])for(let t=0;t<9;t+=.7)for(const p of P.spouwLucht(60,92,t,los))assert.ok(p.x>0&&p.x<60&&p.y>0&&p.y<92);
  for(let t=0;t<9;t+=.4)for(const b of P.bellen(130,t))assert.ok(b.y-b.r>=188&&b.x-b.r>79&&b.x+b.r<181);
  const n=39,p=Array.from({length:n},(_,i)=>({hx:i%13,hy:-Math.floor(i/13),x:0,y:0}));
  for(const [f,d] of [['vast',0],['smelten',.3],['smelten',.9],['vloeibaar',.5],['koken',.4],['gas',1],['koken',.1],['vast',0]]){const V=P.verdeling(f,d,n);
    assert.equal(V.vast+V.los+V.gas,n);P.verdeel(p,V);for(const s of ['vast','los','gas'])assert.equal(p.filter(q=>q.st===s).length,V[s],`${f} ${d} ${s}`);}
  assert.deepEqual([K.ijsCurve(200,(100*42+100*334*.25)/200,100)].map(c=>[c.fase,Math.round(c.deel*100)]),[['smelten',25]]);
});

test('warmtepomp en debiet: energie en volume kloppen, alleen op havo/vwo',()=>{
  const {warm,koud}=K.pomp(1.5,4);dicht(warm,6);dicht(koud+1.5,warm);
  const A=K.doorsnede(.08);dicht(K.debiet(A,.5),K.debiet(K.doorsnede(.04),2));
  for(const nv of ['bb','kb','gt'])assert.ok(!K.levelsVoor(nv).some(l=>l.id==='pomp'||l.id==='debiet'));
  assert.ok(['pomp','debiet'].every(x=>K.levelsVoor('hv').some(l=>l.id===x)));
  const r=rng(5);
  for(let i=0;i<300;i++)for(const id of ['pomp','debiet']){const q=K.maakVraag(id,'hv',r);
    assert.doesNotMatch(JSON.stringify(q),/NaN|undefined|null/);
    for(const s of q.stappen)if(s.soort==='getal')assert.ok(K.kloptStap(s,+s.antwoord.toPrecision(3),'hv'),s.vraag);}
});
