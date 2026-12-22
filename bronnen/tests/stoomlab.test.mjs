// Tests voor de kern van Stoom en warmte. Draai: node --test bronnen/tests/stoomlab.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
const K=await import('../../site/techniek/stoomlab/kern.js');

const bijna=(a,b,e=1e-9)=>assert.ok(Math.abs(a-b)<=e,`${a} ≠ ${b}`);
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/2**32;};}

test('stoommachine: volumes links en rechts',()=>{
  bijna(K.volLinks(0),K.STOOM.dood*K.slagvolumeL(),1e-12);
  bijna(K.volRechts(180),K.STOOM.dood*K.slagvolumeL(),1e-12);
  bijna(K.volLinks(180)-K.volLinks(0),K.slagvolumeL(),1e-12);
  bijna(K.slagvolumeL(),Math.PI/4*1*1*1.5,1e-12);       // 10 cm boring, 15 cm slag
});

test('schuif: afsluiten bij de gekozen vulling, en de poorten kloppen met de fasen',()=>{
  for(const f of [0.15,0.25,0.4,0.6,0.8]){
    const s=K.schuif(f);
    bijna(K.zuigerweg(s.afsluit)/K.STOOM.S,f,1e-6);
    assert.ok(s.afsluit<s.uitlaatOpen&&s.uitlaatOpen<s.uitlaatDicht&&s.uitlaatDicht<360-K.VOORLOOP,'volgorde van de gebeurtenissen');
    // vroeger afsluiten geeft ook vroeger uitlaat en compressie (zoals bij een echte schuif)
    for(let t=0;t<360;t+=1)for(const z of ['links','rechts']){
      const fa=K.fase(z,t+0.5,s),p=K.poort(z,t+0.5,s);
      if(fa==='stoom')assert.equal(p,'stoom',`${f} ${z} ${t}`);
      if(fa==='uitlaat')assert.equal(p,'uitlaat',`${f} ${z} ${t}`);
      if(fa==='expansie'||fa==='compressie')assert.equal(p,'dicht',`${f} ${z} ${t}`);
    }
  }
  assert.ok(K.schuif(0.2).uitlaatOpen<K.schuif(0.7).uitlaatOpen);
});

test('nooit tegelijk stoom aan beide kanten',()=>{
  const s=K.schuif(0.5);
  for(let t=0;t<360;t+=0.5)assert.ok(!(K.fase('links',t,s)==='stoom'&&K.fase('rechts',t,s)==='stoom'));
});

test('druk: ketelruk bij inlaat, dalend bij expansie, nooit onder de uitlaatdruk',()=>{
  const s=K.schuif(0.3),pk=8,pu=1;
  assert.equal(K.druk('links',20,s,pk,pu),pk);
  let vorige=pk;
  for(let t=Math.ceil(s.afsluit);t<s.uitlaatOpen;t++){const p=K.druk('links',t,s,pk,pu);assert.ok(p<=vorige+1e-9);vorige=p;}
  for(let t=0;t<360;t+=2)for(const z of ['links','rechts']){const p=K.druk(z,t,s,pk,pu);assert.ok(p>=pu-1e-9&&p<=pk+1e-9,`${z} ${t}: ${p}`);}
});

test('arbeid: positief, groter met hogere ketelruk en met condensor',()=>{
  const a=K.arbeidStoom(0.4,8,1).totaal;
  assert.ok(a>0);
  assert.ok(K.arbeidStoom(0.4,10,1).totaal>a);
  assert.ok(K.arbeidStoom(0.4,8,0.2).totaal>a,'condensor geeft meer arbeid');
  // links en rechts ongeveer gelijk
  const w=K.arbeidStoom(0.4,8,1);assert.ok(Math.abs(w.links-w.rechts)/w.totaal<0.1);
  // grootte-orde: kleiner dan bij volle druk over de hele slag (2 × (pk − pu) × Vs)
  assert.ok(a<2*(8-1)*K.slagvolumeL()*100);
});

test('kleinere vulling: minder arbeid per omwenteling, meer arbeid per gram stoom',()=>{
  const w=f=>K.arbeidStoom(f,10,1).totaal,m=f=>K.stoomPerOmw(f,10,1);
  assert.ok(w(0.2)<w(0.7));
  assert.ok(w(0.2)/m(0.2)>w(0.7)/m(0.7));
  for(const f of [0.15,0.3,0.5,0.8])assert.ok(m(f)>0);
});

test('stoomtabel: kookpunt en dichtheid',()=>{
  bijna(K.kookpunt(1),99.6,1e-9);bijna(K.stoomdichtheid(10),5.145,1e-9);
  assert.ok(K.kookpunt(7)>K.kookpunt(6)&&K.kookpunt(7)<K.kookpunt(8));
});

test('Stirling: rendement van de ideale kringloop is het Carnot-rendement',()=>{
  for(const [h,k] of [[200,20],[400,30],[650,50]]){
    const r=K.kringStirling(K.kelvin(h),K.kelvin(k));
    assert.ok(r.W>0,'levert arbeid');
    bijna(r.eta,K.carnot(h,k),1e-4);
    bijna(r.Qin,r.W+r.Quit,1e-9);
  }
  assert.ok(K.kringStirling(K.kelvin(500),K.kelvin(20)).W>K.kringStirling(K.kelvin(200),K.kelvin(20)).W,'groter temperatuurverschil, meer arbeid');
  bijna(K.kringStirling(K.kelvin(50),K.kelvin(50)).W,0,1e-6);
});

test('Stirling: gasverdeling telt op tot 1 en volgt de fasen',()=>{
  const Th=K.kelvin(400),Tk=K.kelvin(30);
  for(let t=0;t<360;t+=7){const g=K.gasVerdeling(t,Th,Tk);bijna(g.heet+g.regen+g.koud,1,1e-12);}
  assert.equal(K.stirlingFase(45),'verwarmen');assert.equal(K.stirlingFase(135),'uitzetten');
  assert.equal(K.stirlingFase(225),'afkoelen');assert.equal(K.stirlingFase(315),'samenpersen');
  // in de fase 'uitzetten' worden beide ruimtes groter, bij 'samenpersen' beide kleiner
  assert.ok(K.volHeet(136)>K.volHeet(134)&&K.volKoud(136)>K.volKoud(134));
  assert.ok(K.volHeet(316)<K.volHeet(314)&&K.volKoud(316)<K.volKoud(314));
  assert.ok(K.volHeet(46)>K.volHeet(44)&&K.volKoud(46)<K.volKoud(44),'verwarmen: gas van koud naar heet');
});

test('Carnot en kelvin',()=>{
  assert.equal(K.kelvin(27),300);bijna(K.carnot(327,27),0.5,1e-12);
  assert.ok(K.carnot(600,30)>K.carnot(300,30));
});

test('getallen lezen en nakijken',()=>{
  assert.equal(K.leesGetal('12,5'),12.5);assert.equal(K.leesGetal(' 1.234,5 '),1234.5);assert.equal(K.leesGetal('0,001'),0.001);
  assert.equal(K.leesGetal('34%'),34);assert.ok(Number.isNaN(K.leesGetal('abc')));assert.ok(Number.isNaN(K.leesGetal('')));
  assert.ok(K.getalGoed({antwoord:0.0005,tol:0.01},0.0005));assert.ok(!K.getalGoed({antwoord:0.0005,tol:0.01},0));
  assert.ok(K.getalGoed({antwoord:300,tol:0},300));assert.ok(!K.getalGoed({antwoord:300,tol:0},301));
});

test('3000 gemaakte vragen: geldig en het antwoord is te halen',()=>{
  const r=rng(7);
  for(let i=0;i<3000;i++){
    const n=1+(i%8),q=K.maakVraag(n,r);
    assert.ok(q.vraag&&q.groot&&q.uitleg&&q.kort&&q.beeld,`niveau ${n}`);
    assert.ok(K.MACHINES.some(m=>m.id===q.beeld.machine),`machine ${q.beeld.machine}`);
    assert.ok(q.stappen.length>0);
    for(const s of q.stappen){
      if(s.soort==='keuze'){assert.ok(s.goed>=0&&s.goed<s.opties.length);assert.equal(new Set(s.opties).size,s.opties.length,`dubbele opties: ${s.opties}`);}
      else{assert.ok(Number.isFinite(s.antwoord),`${q.tag}: ${s.titel}`);
        // het antwoord dat de leerling typt (afgerond zoals in de uitleg) wordt goed gerekend
        const d=s.tol===0?0:Math.abs(s.antwoord)<1?4:1;
        assert.ok(K.getalGoed(s,K.leesGetal(K.komma(s.antwoord,d))),`${q.tag}: ${s.titel} ${s.antwoord}`);}
    }
    if(q.beeld.markeer)assert.ok(K.ONDERDELEN[q.beeld.machine][q.beeld.markeer]);
  }
});

test('vraag over de stoommachine: de gevraagde kant krijgt echt stoom',()=>{
  const r=rng(3),s=K.schuif(0.4);
  for(let i=0;i<300;i++){const q=K.maakVraag(2,r);if(q.beeld.machine!=='stoommachine')continue;
    const z=q.kort.endsWith('links')?'links':'rechts';assert.equal(K.fase(z,q.beeld.hoek,s),'stoom');}
});

test('Centrale: gesloten werkstoftraject, gescheiden koelwaterroute, asvrij',async()=>{
 const {CENTRALE:c,condensorDetail}=await import('../../site/techniek/stoomlab/centraleroutes.js');
 const equal=(a,b)=>assert.deepEqual(a.at(-1),b[0]);
 equal(c.stoom,c.turbine);equal(c.turbine,c.uit);equal(c.uit,c.condensorStoom);equal(c.condensorStoom,c.condensorWater);equal(c.condensorWater,c.water);equal(c.water,c.pomp);equal(c.pomp,c.terug);
 equal(c.koelHeen,c.koeltoren);equal(c.koeltoren,c.koelTerug);equal(c.koelTerug,c.koelBundel);equal(c.koelBundel,c.koelHeen);
 assert.ok(c.turbine.every(([,y])=>y>100));
 assert.ok(c.koelBundel.every(([x,y])=>x>=216&&x<=340&&y>=214&&y<=262));
 assert.ok(c.uit.at(-1)[1]<214 && c.water[0][1]>262); const detail=condensorDetail();for(const phrase of ['Stoom uit turbine','Koelwater in buis','Warm naar toren','Koud uit toren','Water terug naar ketel'])assert.ok(detail.includes(phrase));
});
test('Centrale: werkelijk inline modulescript syntactisch geldig',async()=>{
 const {readFileSync}=await import('node:fs');const {spawnSync}=await import('node:child_process');
 const html=readFileSync(new URL('../../site/techniek/stoomlab/index.html',import.meta.url),'utf8');
 const script=html.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
 const r=spawnSync(process.execPath,['--input-type=module','--check'],{input:script,encoding:'utf8'});assert.equal(r.status,0,r.stderr);
 assert.ok(script.includes('stroom(turboPad'));assert.ok(html.includes('condensor-bolton.jpg'));assert.ok(html.includes('Alex Liivet'));assert.ok(html.includes('https://creativecommons.org/publicdomain/zero/1.0/'));const pic=readFileSync(new URL('../../site/techniek/stoomlab/beelden/condensor-bolton.jpg',import.meta.url));assert.equal(pic.subarray(0,2).toString('hex'),'ffd8');assert.ok(script.includes('stroom(koelBundel'));assert.ok(script.includes('buis(koelBundel'));assert.ok(!script.includes('stroom([[200,95],[318,95]]'));
});
