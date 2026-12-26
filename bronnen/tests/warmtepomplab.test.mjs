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

test('vierwegklep: D en S blijven vast, fysiek aangesloten routes zijn in beide standen gescheiden',async()=>{
  const {valveRoutes,MODES,cuts,valveImage,circuitSequence}=await import('../../site/techniek/warmtepomplab/vierwegklep.js');
  const equal=(a,b)=>assert.deepEqual(a,b);
  const samples=points=>points.slice(1).flatMap(([x,y],i)=>Array.from({length:41},(_,n)=>[points[i][0]+(x-points[i][0])*n/40,points[i][1]+(y-points[i][1])*n/40]));
  for(const [stand,m] of Object.entries(MODES)){
    const {high,low}=valveRoutes(stand), [left,right]=m.schuif;
    equal(high[0],cuts.D);equal(high.at(-1),cuts[m.condenser]);
    equal(low[0],cuts[m.evaporator]);equal(low.at(-1),cuts.S);
    assert.notEqual(m.condenser,m.evaporator);
    // De lage route ligt binnen de schuif, de hoge naast of boven de schuif.
    assert.ok(samples(high).every(([x,y])=>y<=125||x<left-10||x>right+10));
    assert.ok(samples(low).every(([x,y])=>x>left+10&&x<right-10&&y>=160));
    assert.equal(circuitSequence(stand).join(' → '),stand==='koelen'?'S → compressor → D → A → buitenunit → expansieventiel → binnenunit → B → S':'S → compressor → D → B → binnenunit → expansieventiel → buitenunit → A → S');
    const svg=valveImage(stand);
    for(const route of [high,low]){
      const path=route.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ');
      assert.ok(svg.includes(`class="vk-flow" d="${path}"`));
    }
  }
});

test('vierwegklep: volledige kringloop blijft verbonden en compressor draait niet om',async()=>{
  const {circuitRoutes,circuitImage,modeExplanation}=await import('../../site/techniek/warmtepomplab/vierwegklep.js');
  const cooling=circuitRoutes('koelen'),heating=circuitRoutes('verwarmen');
  assert.deepEqual(cooling[0],heating[0]);assert.deepEqual(cooling.at(-1),heating.at(-1));
  assert.deepEqual(cooling.find(x=>x.id==='expansie').points,[...heating.find(x=>x.id==='expansie').points].reverse());
  for(const stand of ['koelen','verwarmen']){
    const routes=circuitRoutes(stand), svg=circuitImage(stand);
    for(let i=1;i<routes.length;i++)assert.deepEqual(routes[i-1].points.at(-1),routes[i].points[0],`${stand} · ${routes[i].id}`);
    assert.deepEqual(routes[0].points[0],[83,126]);assert.deepEqual(routes.at(-1).points.at(-1),[83,208]);
    for(const r of routes){
      const path=r.points.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ');
      assert.ok(svg.includes(`class="vk-flow" d="${path}"`),r.id);
    }
    assert.ok(modeExplanation(stand).includes('steeds via S aan en perst via D uit'));
  }
});

test('vierwegklep: inline modulescript syntactisch geldig, gereduceerde beweging en oorspronkelijke koelmodus behouden',async()=>{
  const {readFileSync}=await import('node:fs');const {spawnSync}=await import('node:child_process');
  const html=readFileSync(new URL('../../site/techniek/warmtepomplab/index.html',import.meta.url),'utf8');
  const script=html.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
  const r=spawnSync(process.execPath,['--input-type=module','--check'],{input:script,encoding:'utf8'});assert.equal(r.status,0,r.stderr);
  assert.ok(html.includes('prefers-reduced-motion:reduce'));assert.ok(html.includes('data-vk-stand="koelen"')&&html.includes('data-vk-stand="verwarmen"'));
  assert.ok(html.includes('airco in koelbedrijf tonen'));assert.ok(!html.includes('data-deel="vierwegklep"'));
  assert.equal(K.toestel('airco').nuttig,'koud');
});

test('vierwegklep: oefenfeedback en vraag over omkeerbare airco verwisselen geen compressorrichting',()=>{
  const r=rng(31);
  const gevonden=Array.from({length:500},()=>K.maakVraag(7,r)).find(q=>q.vraag.includes('omkeerbare airco'));
  assert.ok(gevonden);assert.match(gevonden.kort,/vierwegklep wisselt de route/);
  assert.match(gevonden.uitleg,/compressor blijft in dezelfde richting werken/);
});
test('vierwegklep: praktijkfoto bestaat lokaal met zichtbare auteur, bron- en licentielink',async()=>{
  const {readFileSync}=await import('node:fs');
  const base=new URL('../../site/techniek/warmtepomplab/', import.meta.url);
  const html=readFileSync(new URL('index.html',base),'utf8');
  const foto=readFileSync(new URL('beelden/vierwegklep-w4kda.jpg',base));
  assert.equal(foto.readUInt16BE(0),0xffd8);
  assert.match(html,/src="beelden\/vierwegklep-w4kda.jpg"/);assert.match(html,/Foto: W4kda/);
  assert.match(html,/commons\.wikimedia\.org\/wiki\/File:ReversingValve-1465x1440\.jpg/);
  assert.match(html,/creativecommons\.org\/licenses\/by\/3\.0\//);
});
