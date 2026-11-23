// Tests voor de kern van het Motorenlab. Draai: node --test bronnen/tests/motorenlab.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
const K=await import('../../site/techniek/motorenlab/kern.js');

const bijna=(a,b,e=1e-9)=>assert.ok(Math.abs(a-b)<=e,`${a} ≠ ${b}`);
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/2**32;};}

test('zuigerweg: 0 in het BDP, de slag in het ODP, symmetrisch',()=>{
  bijna(K.zuigerweg(0),0);bijna(K.zuigerweg(180),K.GEOM.S);bijna(K.zuigerweg(360),0,1e-9);
  for(const t of [10,45,90,135])bijna(K.zuigerweg(t),K.zuigerweg(360-t),1e-9);
  // met een eindige drijfstang is de zuiger bij 90° al voorbij de helft
  assert.ok(K.zuigerweg(90)>K.GEOM.S/2);
  for(let t=0;t<180;t+=5)assert.ok(K.zuigerweg(t+5)>K.zuigerweg(t),'stijgt van BDP naar ODP');
});

test('volumes en compressieverhouding',()=>{
  bijna(K.slagvolume(80,86),Math.PI/4*8*8*8.6,1e-9);
  for(const eps of [8,10,18,22]){
    const Vmax=K.volume(180,eps),Vmin=K.volume(0,eps);
    bijna(Vmax/Vmin,eps,1e-9);
    bijna(K.compressieverhouding(K.slagvolume(80,86),K.compressievolume(K.slagvolume(80,86),eps)),eps,1e-9);
  }
});

test('kleptijden: duur, overlap en de bron (tabel 5.1)',()=>{
  assert.equal(K.klepDuur('inlaat'),230);assert.equal(K.klepDuur('uitlaat'),235);
  assert.equal(K.klepOverlap(),15);
  assert.ok(K.klepOpen('inlaat',0)&&K.klepOpen('uitlaat',0),'overlap rond het BDP');
  assert.ok(!K.klepOpen('inlaat',300)&&!K.klepOpen('uitlaat',300),'compressie: beide dicht');
  assert.ok(!K.klepOpen('inlaat',420)&&!K.klepOpen('uitlaat',420),'arbeid: beide dicht');
  assert.ok(K.klepOpen('inlaat',90)&&!K.klepOpen('uitlaat',90));
  assert.ok(K.klepOpen('uitlaat',630)&&!K.klepOpen('inlaat',630));
  for(let t=0;t<720;t+=3){const l=K.lichting('inlaat',t);assert.ok(l>=0&&l<=1);}
  bijna(K.lichting('inlaat',K.KLEPPEN.inlaat.open),0,1e-9);
});

test('tweetakt: poorten openen in de goede volgorde',()=>{
  const P=K.POORTEN;
  assert.ok(P.uitlaat.open<P.spoel.open,'uitlaat opent vóór de spoelpoort');
  assert.ok(P.spoel.dicht<P.uitlaat.dicht,'spoelpoort sluit vóór de uitlaat');
  bijna((P.uitlaat.open+P.uitlaat.dicht)/2,180);bijna((P.spoel.open+P.spoel.dicht)/2,180);
  assert.ok(P.inlaat.open>=P.spoel.dicht,'membraan opent pas als de spoelpoort dicht is');
  assert.equal(K.proces2(50),'arbeid');assert.equal(K.proces2(110),'uitlaat');assert.equal(K.proces2(180),'spoelen');assert.equal(K.proces2(300),'compressie');
  assert.equal(K.carter2(330),'aanzuigen');assert.equal(K.carter2(270),'aanzuigen');assert.equal(K.carter2(90),'voorcompressie');assert.equal(K.carter2(180),'overstromen');assert.equal(K.carter2(245),'onderdruk');
});

test('slagen en richting',()=>{
  const v=K.motor('viertakt-benzine'),t=K.motor('tweetakt');
  assert.deepEqual([90,270,450,630].map(h=>K.slag(v,h)),['inlaat','compressie','arbeid','uitlaat']);
  assert.deepEqual([90,270].map(h=>K.slag(t,h)),['arbeid','compressie']);
  assert.equal(K.richting(90),'omlaag');assert.equal(K.richting(270),'omhoog');assert.equal(K.richting(450),'omlaag');
  assert.equal(K.arbeidsslagenPerMinuut(4,3000),1500);assert.equal(K.arbeidsslagenPerMinuut(2,3000),3000);assert.equal(K.arbeidsslagenPerMinuut(4,3000,4),6000);
  assert.equal(K.nokkenasToerental(3000),1500);
});

test('druk: hoogste druk rond het BDP na de ontsteking, diesel hoger dan benzine',()=>{
  for(const m of K.MOTOREN){
    let max=0,hoekMax=0;
    for(let t=0;t<m.cyclus;t+=1){const p=K.druk(m,t,m.epsStd);assert.ok(Number.isFinite(p)&&p>0.5,`${m.id} ${t}`);if(p>max){max=p;hoekMax=t;}}
    const na=K.mod(hoekMax-360,m.cyclus);
    assert.ok(na<40||na>m.cyclus-15,`${m.id}: piek bij ${hoekMax}°`);
  }
  const pb=Math.max(...Array.from({length:720},(_,t)=>K.druk(K.motor('viertakt-benzine'),t,10)));
  const pd=Math.max(...Array.from({length:720},(_,t)=>K.druk(K.motor('viertakt-diesel'),t,18)));
  assert.ok(pd>pb);
  assert.ok(K.eindtemperatuur(18)>K.eindtemperatuur(10));
});

test('inhoud van de cilinder blijft tussen 0 en 1',()=>{
  for(const m of K.MOTOREN)for(let t=0;t<m.cyclus;t+=2){const i=K.inhoud(m,t,m.epsStd);
    for(const k of ['vers','verbrand','carter'])assert.ok(i[k]>=-1e-9&&i[k]<=1+1e-9,`${m.id} ${t} ${k}=${i[k]}`);}
  const v=K.motor('viertakt-benzine');
  assert.ok(K.inhoud(v,300,10).vers>0.8,'compressie: vers mengsel');
  assert.ok(K.inhoud(v,450,10).verbrand>0.99,'arbeid: verbrand gas');
});

test('onderdelen per motor',()=>{
  assert.ok(K.onderdelenVan(K.motor('tweetakt')).includes('spoelpoort'));
  assert.ok(!K.onderdelenVan(K.motor('tweetakt')).includes('nokkenas'));
  assert.ok(K.onderdelenVan(K.motor('viertakt-diesel')).includes('verstuiver'));
  assert.ok(!K.onderdelenVan(K.motor('viertakt-diesel')).includes('bougie'));
});

test('getallen lezen zoals een leerling ze typt',()=>{
  assert.equal(K.leesGetal('432,4'),432.4);assert.equal(K.leesGetal('432.4'),432.4);assert.equal(K.leesGetal(' 1 500 '),1500);
  assert.equal(K.leesGetal('1.729,6'),1729.6);assert.ok(Number.isNaN(K.leesGetal('abc')));assert.ok(Number.isNaN(K.leesGetal('')));
});

test('vragen: 3000 stuks, elke stap heeft één goed antwoord dat klopt',()=>{
  const r=rng(7);
  for(let i=0;i<3000;i++){
    const niv=1+(i%8),q=K.maakVraag(niv,r);
    assert.ok(q.stappen.length>=1&&q.groot&&q.uitleg&&q.kort,`niveau ${niv}`);
    assert.ok(q.stappen.some(s=>!s.tussen),'de eindvraag is nooit een tussenstap');
    assert.ok(!q.stappen.at(-1).tussen,'laatste stap is de eindvraag');
    for(const s of q.stappen){
      if(s.soort==='keuze'){
        assert.ok(s.goed>=0&&s.goed<s.opties.length,`${q.kort}: goed antwoord ontbreekt`);
        assert.equal(new Set(s.opties).size,s.opties.length,`${q.kort}: dubbele opties`);
      }else{
        assert.ok(Number.isFinite(s.antwoord),q.kort);
        assert.ok(K.getalGoed(s,s.antwoord));
        assert.ok(K.getalGoed(s,K.leesGetal(K.komma(s.antwoord,1))),`${q.kort}: afgerond op 1 decimaal moet goed zijn (${s.antwoord})`);
        assert.ok(!K.getalGoed(s,s.antwoord*1.1+1),`${q.kort}: 10% ernaast mag niet goed zijn`);
      }
    }
    if(q.niveau===2){
      const m=K.motor(q.beeld.motor),eind=q.stappen.at(-1),goed=eind.opties[eind.goed];
      if(m.takt===4)assert.equal(goed,K.SLAGNAAM[K.slag(m,q.beeld.hoek)]);
      else if(q.tag.includes('carter'))assert.equal(goed,K.CARTER2[K.carter2(q.beeld.hoek)]);
      else assert.equal(goed,K.PROCES2[K.proces2(q.beeld.hoek)]);
      assert.equal(q.stappen[0].opties[q.stappen[0].goed],K.richting(q.beeld.hoek));
    }
    if(q.niveau===7){
      const m=K.motor(q.beeld.motor),st=K.storing(q.beeld.storing),eind=q.stappen.at(-1);
      assert.ok(st.motoren.includes(m.id),'storing past bij de motor');
      assert.equal(eind.opties[eind.goed],st.naam);
      for(const o of eind.opties)assert.ok(K.storingenVan(m).some(x=>x.naam===o),`${o} past niet bij ${m.id}`);
      assert.equal(q.stappen[0].opties[q.stappen[0].goed],st.soort);
    }
    if(q.niveau===4&&q.tag==='viertakt'){
      const eind=q.stappen.at(-1);assert.equal(eind.opties[eind.goed],K.SLAGNAAM[K.slag(K.motor('viertakt-benzine'),q.beeld.naAntwoord.hoek)]);
    }
    if(q.niveau===1){assert.ok(K.onderdelenVan(K.motor(q.beeld.motor)).includes(q.beeld.markeer));}
  }
});

test('beeld verklapt niets: vragen zonder voorAntwoord tonen het antwoord pas na afloop',()=>{
  const r=rng(3);
  for(let i=0;i<500;i++){const q=K.maakVraag(4,r);assert.ok(q.beeld.wachten&&q.beeld.naAntwoord);}
});

test('storingen: elke storing is compleet en past bij minstens één motor',()=>{
  for(const st of K.STORINGEN.filter(x=>x.id!=='geen')){
    assert.ok(st.merk.length>=2&&st.binnen&&st.doe&&K.SOORTEN.includes(st.soort),st.id);
    assert.ok(st.motoren.length>=1&&st.motoren.every(id=>K.MOTOREN.some(m=>m.id===id)),st.id);
  }
  for(const m of K.MOTOREN)assert.ok(K.storingenVan(m).length>=5,`${m.id} heeft te weinig storingen voor afleiders`);
  assert.ok(!K.storingenVan(K.motor('viertakt-diesel')).some(x=>x.id==='bougie'),'een diesel heeft geen bougie');
  assert.ok(!K.storingenVan(K.motor('tweetakt')).some(x=>x.id==='olie'||x.id==='klep'),'tweetakt: geen oliebad en geen kleppen');
});

test('storingen: effect op verbranding, druk en inhoud',()=>{
  const b=K.motor('viertakt-benzine'),d=K.motor('viertakt-diesel'),t=K.motor('tweetakt');
  const piek=(m,st,cyc=0)=>Math.max(...Array.from({length:m.cyclus},(_,h)=>K.druk(m,h,m.epsStd,st,cyc)));
  for(const m of [b,t]){
    assert.equal(K.verbrand(m,370,'bougie'),0);
    assert.ok(piek(m,'bougie')<piek(m,'geen')/2,'zonder vonk geen drukpiek');
    assert.equal(K.rook(m,'bougie',600%m.cyclus,0),'onverbrand');
  }
  assert.ok(K.inhoud(b,620,10,'bougie').vers>K.inhoud(b,620,10).vers,'onverbrand mengsel gaat de uitlaat uit');
  for(const st of ['zuigerveren','klep','luchtfilter'])assert.ok(piek(b,st)<piek(b,'geen'),st);
  assert.ok(K.inhoud(b,300,10,'luchtfilter').vers<K.inhoud(b,300,10).vers,'luchtfilter: minder vulling');
  // haperen: niet elke cyclus ontsteekt
  const keren=(m,st)=>[0,1,2,3,4,5].filter(c=>K.ontsteekt(m,st,c)).length;
  assert.equal(keren(b,'diesel-in-benzine'),2);assert.equal(keren(d,'benzine-in-diesel'),4);assert.equal(keren(b,'geen'),6);
  assert.ok(K.verbrand(d,380,'benzine-in-diesel',0)<K.verbrand(d,380,'geen',0),'benzine in diesel: verbranding te laat');
  // tweetakt: verbranding loopt over 0° heen en hoort bij één werkcyclus
  for(let c=0;c<6;c++){const a=K.verbrand(t,350,'diesel-in-benzine',c)>0,z=K.verbrand(t,20,'diesel-in-benzine',c+1)>0;assert.equal(a,z,`cyclus ${c}`);}
  assert.ok(K.smeerstoring('olie')&&K.smeerstoring('mengsmering')&&!K.smeerstoring('bougie'));
  assert.equal(K.rook(b,'luchtfilter',600,0),'zwart');assert.equal(K.rook(b,'zuigerveren',600,0),'blauw');
});
