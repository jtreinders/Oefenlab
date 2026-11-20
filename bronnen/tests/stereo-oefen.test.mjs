// Tests voor de vragen van het Stereolab. Draai: node --test bronnen/tests/stereo-oefen.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
const K=await import('../../site/hoger-onderwijs/stereolab/kern.js');
const O=await import('../../site/hoger-onderwijs/stereolab/oefen.js');
// mulberry32: vaste, goed verspreide toevalsgetallen
function rng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/2**32;};}
const N=40;

test('elke stap: unieke opties, minstens één goed, foute opties met uitleg',()=>{
  for(const n of O.NIVEAUS)for(let i=0;i<N;i++){const v=O.maakVraag(n.id,rng(i*7+1));
    for(const s of v.stappen){
      if(s.actie){assert.ok(s.vraag);continue;}
      assert.ok(s.opties.length>=2,`${n.id}/${s.id}: te weinig opties`);
      assert.equal(new Set(s.opties.map(o=>o.t)).size,s.opties.length,`${n.id}/${s.id}: dubbele optie ${s.opties.map(o=>o.t)}`);
      assert.ok(s.opties.some(o=>o.goed),`${n.id}/${s.id}: geen goed antwoord`);
      for(const o of s.opties.filter(o=>!o.goed))assert.ok(o.uitleg&&o.uitleg.length>10,`${n.id}/${s.id}: fout antwoord zonder uitleg`);
      assert.ok(s.hint,`${n.id}/${s.id}: geen hint`);
    }
    for(const h of [0,1,2])assert.ok(O.stappenBij(v,h).length>=1);
    assert.equal(O.stappenBij(v,2).length,1,'zelfstandig: alleen de eindvraag');
  }
});

test('het goede antwoord klopt met de kern (R/S, aantal, volgorde, verband)',()=>{
  for(const n of O.NIVEAUS)for(let i=0;i<N;i++){const v=O.maakVraag(n.id,rng(i*13+5)),laatste=v.stappen.at(-1),goed=laatste.opties.filter(o=>o.goed);
    assert.equal(goed.length,1,`${n.id}: eindvraag moet precies één goed antwoord hebben`);
    const g=goed[0].t;
    if(laatste.id==='rs')assert.equal(g,K.rs(v.m,v.centrum));
    if(laatste.id==='aantal')assert.equal(Number(g),K.stereocentra(v.m).length);
    if(laatste.id==='volgorde')assert.equal(g,K.prioriteiten(v.m,v.centrum).map(i=>K.groepNaam(v.m,v.centrum,i)).join(' > '));
    if(laatste.id==='verband')assert.equal(g,{identiek:'Identiek (dezelfde stof)',enantiomeren:'Enantiomeren',diastereomeren:'Diastereomeren',constitutie:'Constitutie-isomeren'}[K.verband(v.m,v.paar)]);
  }
});

test('afleiders zijn echt fout',()=>{
  for(let i=0;i<N;i++){
    const h=O.maakVraag('herken',rng(i+99)),w=h.stappen[0];
    for(const o of w.opties.filter(o=>!o.goed&&o.t.startsWith('C met'))){const n=o.t.slice(6).split(', ');assert.ok(new Set(n).size<4,`${h.d.id}: "${o.t}" heeft vier verschillende groepen`);}
    const p=O.maakVraag('prio',rng(i+500)),juist=K.prioriteiten(p.m,p.centrum).map(j=>K.groepNaam(p.m,p.centrum,j)).join(' > ');
    for(const o of p.stappen.at(-1).opties.filter(o=>!o.goed))assert.notEqual(o.t,juist);
    assert.ok(p.stappen.at(-1).opties.length>=3,`${p.d.id}: te weinig volgordes`);
  }
});

test('wig- en Fischervragen: geen groep 4 in het vlak; afleesstappen kloppen',()=>{
  for(let i=0;i<N;i++){
    const w=O.maakVraag('wig',rng(i+3)),l=K.leesWig(w.m,w.centrum);
    assert.notEqual(l.soort4,'lijn');
    assert.equal(w.stappen[0].opties.find(o=>o.goed).t.includes(l.soort4==='wig'?'wig':'streep'),true);
    const f=O.maakVraag('fischer',rng(i+11)),lf=K.leesFischer(f.m,f.centrum);
    assert.ok(f.stappen[0].opties.find(o=>o.goed).t.toLowerCase().startsWith(lf.soort4));
  }
});

test('verband: alle vier de soorten komen voor; identiek is gedraaid',()=>{
  const soorten=new Set();
  for(let i=0;i<80;i++){const v=O.maakVraag('verband',rng(i+77));soorten.add(K.verband(v.m,v.paar));}
  assert.deepEqual([...soorten].sort(),['constitutie','diastereomeren','enantiomeren','identiek']);
  const m=K.molecuul('alanine'),g=O.draaiWillekeurig(m,rng(5));
  assert.equal(K.rs(g,1),K.rs(m,1),'draaien verandert R/S niet');
  assert.ok(K.afstand(g.pos[0],m.pos[0])>1e-6,'er is echt gedraaid');
});

test('adaptieve hulp volgens LABSTIJL',()=>{
  let s={hulp:0,reeks:0};
  s=O.pasHulpAan(s.hulp,s.reeks,true);assert.equal(s.hulp,0);
  s=O.pasHulpAan(s.hulp,s.reeks,true);assert.equal(s.hulp,1,'2 goed op rij: minder hulp');
  for(let i=0;i<3;i++)s=O.pasHulpAan(s.hulp,s.reeks,true);assert.equal(s.hulp,2,'3 goed op rij: zelfstandig');
  s=O.pasHulpAan(s.hulp,s.reeks,false);assert.equal(s.hulp,1,'fout: meer hulp');
});
