// Tests voor Aromatische substitutie. Draai: node --test bronnen/tests/aromatische-substitutie.test.mjs
// Verwachtingen volgen McMurry H16: tabel 16.1, figuur 16.9 en figuur 16.12.
import test from 'node:test';import assert from 'node:assert/strict';
const K=await import('../../site/hoger-onderwijs/aromatische-substitutie/kern.js');
const O=await import('../../site/hoger-onderwijs/aromatische-substitutie/oefen.js');
const A=await import('../../site/hoger-onderwijs/additie/animatie.js');
function rng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/2**32;};}

test('indeling volgt figuur 16.12 en tabel 16.1',()=>{
  const k=id=>K.substraat(id).klasse;
  assert.deepEqual(['tolueen','fenol','anisool','acetanilide'].map(k),Array(4).fill('op-act'));
  assert.deepEqual(['chloorbenzeen','broombenzeen'].map(k),['op-deact','op-deact'],'halogenen: o/p maar deactiverend');
  assert.deepEqual(['nitrobenzeen','benzonitril','benzaldehyde','acetofenon','benzoezuur','methylbenzoaat'].map(k),Array(6).fill('m-deact'));
  assert.deepEqual(K.substraat('tolueen').nitro,[63,3,34]);assert.deepEqual(K.substraat('nitrobenzeen').nitro,[7,91,2]);
  assert.deepEqual(K.substraat('chloorbenzeen').nitro,[35,1,64]);
  for(const s of K.SUBSTRATEN)if(s.nitro){assert.equal(s.nitro.reduce((a,b)=>a+b),100,s.id);
    const [o,m,p]=s.nitro;assert.equal(m>o+p,s.klasse==='m-deact',`${s.id}: tabel past bij de klasse`);}
});
test('voorspelling: plaats, snelheid en grenzen van Friedel-Crafts (figuur 16.9)',()=>{
  assert.equal(K.voorspel('nitrobenzeen','brom').plek,'meta');
  assert.equal(K.voorspel('tolueen','nitr').plek,'ortho en para');
  assert.equal(K.voorspel('chloorbenzeen','nitr').snelheid,'langzamer dan benzeen');
  assert.equal(K.voorspel('fenol','brom').snelheid,'sneller dan benzeen');
  for(const id of ['nitrobenzeen','benzonitril','benzaldehyde','acetofenon','benzoezuur','methylbenzoaat'])for(const r of ['alk','acyl'])assert.equal(K.voorspel(id,r).reactie,false,id);
  assert.equal(K.voorspel('chloorbenzeen','acyl').reactie,true);assert.equal(K.voorspel('fenol','alk').reactie,null);
  assert.equal(K.voorspel('benzeen','acyl').naam,'1-fenylethanon (acetofenon)');
});
test('mechanisme: beelden kloppen; lading nooit op het C-atoom met een meta-sturende groep',()=>{
  for(const s of K.SUBSTRATEN)for(const r of K.REACTIES){const f=K.mechanisme(s.id,r.id);if(!K.voorspel(s.id,r.id).reactie){assert.equal(f,null);continue;}
    f.forEach((x,i)=>{for(const b of x.bindingen)assert.ok(x.atomen[b[0]]&&x.atomen[b[1]]);for(const p of x.pijlen||[])for(const q of [p.van,p.naar])for(const id of q.slice(1))assert.ok(x.atomen[id],`${s.id}/${r.id} ${i} ${id}`);
      for(const t of [0,.3,.7])assert.ok(!A.teken(f,i,t).includes('NaN'));
      // ring: precies zes ringbindingen; elke ring-C heeft hoogstens één dubbele ringbinding
      const rb=x.bindingen.filter(b=>b[0][0]==='r'&&b[1][0]==='r');assert.equal(rb.length,6);
      for(let c=1;c<=6;c++)assert.ok(rb.filter(b=>(b[0]==='r'+c||b[1]==='r'+c)&&b[2]===2).length<=1);
      if(s.klasse==='m-deact')assert.ok(!x.atomen.r3.q,'meta-groep op r3: daar nooit +');});
    // begin en eind aromatisch (drie dubbele ringbindingen), E zit aan r1
    for(const x of [f[0],f.at(-1)])assert.equal(x.bindingen.filter(b=>b[0][0]==='r'&&b[1][0]==='r'&&b[2]===2).length,3);
    assert.ok(f.at(-1).bindingen.some(b=>b[0]==='r1'&&b[1]==='E'));
    // o/p-groep met vrij elektronenpaar: extra resonantievorm met C=Y
    if(s.klasse&&s.klasse!=='m-deact'&&s.vp)assert.ok(f.some(x=>x.bindingen.some(b=>b[1]==='Y'&&b[2]===2)));
  }
});
test('oefenvragen: precies één goed antwoord, unieke opties',()=>{
  const r=rng(5);
  for(const n of O.NIVEAUS.map(x=>x.id))for(let k=0;k<300;k++){const v=O.maakVraag(n,r);
    for(const s of v.stappen){assert.equal(s.opties.filter(o=>o.goed).length,1,`${n}/${s.id}`);assert.equal(new Set(s.opties.map(o=>o.t)).size,s.opties.length);assert.ok(s.opties.length>=2);}}
});
test('audit r3: anisool + acylering geeft vooral para; geen nitreringscijfers bij methylbenzoaat',()=>{
  const v=K.voorspel('anisool','acyl');assert.equal(v.reactie,true);assert.equal(v.plek,'ortho en para');assert.match(v.reden,/4-methoxyacetofenon/);
  assert.ok(K.mechanisme('anisool','acyl').length>=4);
  assert.equal(K.voorspel('anisool','alk').reactie,null,'alkylering van anisool: geen voorspelling');
  assert.equal(K.voorspel('fenol','acyl').reactie,null);
  assert.equal(K.substraat('methylbenzoaat').nitro,null);assert.equal(K.voorspel('methylbenzoaat','nitr').tabel,null);
  assert.equal(K.voorspel('methylbenzoaat','nitr').plek,'meta');
});
