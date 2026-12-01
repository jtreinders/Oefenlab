// Tests voor Conformaties. Draai: node --test bronnen/tests/conformaties.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
const K=await import('../../site/hoger-onderwijs/conformaties/kern.js');
const O=await import('../../site/hoger-onderwijs/conformaties/oefen.js');
function rng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/2**32;};}

// Referentiewaarden uit McMurry, Organic Chemistry (OpenStax), §3.6–3.7, §4.7–4.8 (kJ/mol)
test('ketens: waarden uit het boek',()=>{
  const E=(id,p)=>K.tabelEnergie(K.keten(id),p);
  assert.equal(E('ethaan',0),12);assert.equal(E('ethaan',60),0);
  assert.equal(E('propaan',0),14);
  assert.equal(E('butaan',0),19,'volledig verduisterd');assert.equal(E('butaan',60),3.8,'gauche');
  assert.equal(E('butaan',120),16,'verduisterd');assert.equal(E('butaan',180),0,'anti');
  const n=p=>K.standNaam(K.keten('butaan'),p).naam;
  assert.deepEqual([0,60,120,180,240,300].map(n),['volledig verduisterd','gauche','verduisterd','anti','verduisterd','gauche']);
});
test('ketens: kromme gaat door de tabelwaarden, minima bij de gestaffelde standen',()=>{
  for(const k of K.KETENS){const m=K.keten(k.id),f=K.energieKromme(m);
    for(const p of f.punten)assert.ok(Math.abs(f(p.hoek)-p.E)<1e-9,k.id);
    for(let p=0;p<360;p+=1){const vorig=f((p+359)%360),volg=f((p+1)%360);if(f(p)<vorig&&f(p)<volg)assert.ok([60,180,300].some(s=>Math.abs(s-p)<=3),`${k.id}: minimum bij ${p}°`);}
    assert.ok(Math.min(...Array.from({length:360},(_,p)=>f(p)))>=f.min-0.2,`${k.id}: kromme duikt onder het laagste tabelpunt`);
  }
});
test('ketens: zetHoek draait alleen de achterste helft; bindingslengtes blijven gelijk',()=>{
  for(const k of K.KETENS){const m=K.keten(k.id);
    for(const p of [0,37,120,250]){const z=K.zetHoek(m,p);assert.ok(Math.abs(K.hoek(z)-p)<1e-6||Math.abs(K.hoek(z)-p)>359.99,`${k.id} ${p}`);
      for(const b of m.bindingen){const l0=Math.hypot(...m.pos[b.a].map((x,i)=>x-m.pos[b.b][i])),l1=Math.hypot(...z.pos[b.a].map((x,i)=>x-z.pos[b.b][i]));assert.ok(Math.abs(l0-l1)<1e-9);}
      const n=K.newman(z);assert.equal(n.voor.length,3);assert.equal(n.achter.length,3);
      const d=(((n.voor[0].hoek-n.achter[0].hoek)%360)+360)%360;assert.ok(Math.abs(d-p)<1e-6||Math.abs(d-p)>359.99||Math.abs(d-(360-p))<1e-6,`${k.id}: Newman-hoek ${d} ≠ ${p}`);
    }}
});
test('stoel: geometrie en omklappen',()=>{
  const C=K.stoelPos(1);
  for(let k=0;k<6;k++){const a=C[k],b=C[(k+1)%6];assert.ok(Math.abs(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])-1.53)<0.01,'C–C 1,53 Å');}
  for(let k=0;k<6;k++)for(const kant of ['boven','onder'])assert.notEqual(K.isAxiaal(1,k,kant),K.isAxiaal(-1,k,kant),'omklappen wisselt axiaal/equatoriaal');
  for(let k=0;k<6;k++)assert.notEqual(K.isAxiaal(1,k,'boven'),K.isAxiaal(1,(k+1)%6,'boven'),'axiaal boven en onder wisselen om en om');
  const m=K.ringMolecuul(K.ring('cyclohexaan'),1);assert.equal(m.atomen.filter(a=>a.rol==='ax').length,6);assert.equal(m.atomen.filter(a=>a.rol==='eq').length,6);
  for(const t of [0,.3,.7,1]){const g=K.ringMolecuul(K.ring('methyl'),1,t).atomen.find(a=>a.groep);assert.equal(g.kant,'boven','groep blijft boven tijdens omklappen');}
});
test('stoel: waarden uit het boek (tabel 4.1, §4.7–4.8)',()=>{
  const v=id=>K.vergelijk(K.ring(id));
  assert.equal(v('methyl').dE,7.6);assert.equal(Math.round(v('methyl').procent),96,'ongeveer 95 % equatoriaal');
  assert.equal(v('cis12').a.E,11.4);assert.equal(v('cis12').b.E,11.4);assert.equal(v('cis12').dE,0);
  assert.deepEqual([v('trans12').a.E,v('trans12').b.E].sort((x,y)=>x-y),[3.8,15.2]);assert.equal(v('trans12').dE,11.4);
  assert.equal(v('tbu4cl').dE,20.8,'cis-1-tert-butyl-4-chloor: 22,8 − 2,0');
  const tb=v('tbu4cl'),beste=tb.beste===1?tb.a:tb.b;
  assert.deepEqual(beste.posities.map(p=>[p.g,p.axiaal]),[['C(CH3)3',false],['Cl',true]],'tert-butyl equatoriaal, Cl axiaal');
  assert.equal(v('cis14').dE,0);assert.equal(v('trans14').dE,15.2);
  for(const r of K.RINGEN.filter(x=>x.sub.length===1)){const w=v(r.id),best=w.beste===1?w.a:w.b;assert.equal(best.posities[0].axiaal,false,`${r.id}: equatoriaal is stabieler`);}
});
test('Oefenen: elke vraag klopt en heeft uitleg',()=>{
  for(const n of O.NIVEAUS)for(let i=0;i<40;i++){const v=O.maakVraag(n.id,rng(i*31+7));
    for(const s of v.stappen){assert.ok(s.opties.length>=2,`${n.id}/${s.id}`);assert.equal(new Set(s.opties.map(o=>o.t)).size,s.opties.length,`${n.id}/${s.id}: dubbel ${s.opties.map(o=>o.t)}`);
      assert.ok(s.opties.some(o=>o.goed));assert.ok(s.hint);for(const o of s.opties.filter(o=>!o.goed))assert.ok(o.uitleg.length>10,`${n.id}/${s.id}: geen uitleg`);}
    const L=v.stappen.at(-1),g=L.opties.filter(o=>o.goed);assert.equal(g.length,1,`${n.id}: eindvraag één goed`);
    if(L.id==='E')assert.equal(g[0].t,K.komma(K.tabelEnergie(v.m,v.phi))+' kJ/mol');
    if(L.id==='naam')assert.equal(g[0].t,K.standNaam(v.m,v.phi).naam);
    if(L.id==='ax')assert.equal(g[0].t==='Axiaal',K.isAxiaal(v.s,v.markeer.k,v.markeer.kant));
    if(L.id==='na')assert.equal(g[0].t==='Axiaal',!K.isAxiaal(v.s,v.markeer.k,v.markeer.kant));
    if(L.id==='dE')assert.equal(g[0].t,K.komma(K.vergelijk(v.ring).dE)+' kJ/mol');
    for(const o of L.opties.filter(o=>!o.goed))assert.ok(!/NaN|undefined|-\d/.test(o.t),`${n.id}: rare optie ${o.t}`);
    assert.equal(O.stappenBij(v,2).length,1);
  }
});
