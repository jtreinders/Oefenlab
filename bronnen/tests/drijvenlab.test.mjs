// Tests voor de kern van het lab Drijven en zinken. Draai: node --test bronnen/tests/drijvenlab.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
const K=await import('../../site/natuurkunde/drijvenlab/kern.js');
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/2**32;};}
const dicht=(a,b,eps=1e-9)=>assert.ok(Math.abs(a-b)<=eps*Math.max(1,Math.abs(b)),`${a} ≠ ${b}`);

test('Binaswaarden gelijk aan Rekenen met formules',async()=>{
  const R=await import('../../site/natuurkunde/rekenen-met-formules/kern.js');
  for(const [m,w] of Object.entries(K.METALEN))assert.deepEqual(w,R.METALEN[m],m);
  for(const v of ['water','zeewater'])assert.deepEqual([K.VLOEISTOFFEN[v].k,K.VLOEISTOFFEN[v].b],R.VLOEISTOF_RHO[v],v);
  assert.equal(K.gVan('kb'),10);assert.equal(K.gVan('hv'),9.81);
});

test('drijven, zweven en zinken',()=>{
  assert.equal(K.drijft(0.6,1),'drijft');assert.equal(K.drijft(7.87,1),'zinkt');assert.equal(K.drijft(1,1),'zweeft');
  dicht(K.deelOnder(0.92,1),0.92);assert.equal(K.deelOnder(2,1),1);
});

test('vloeistofdruk en opwaartse kracht',()=>{
  dicht(K.vloeistofdruk(1000,10,10),100000);dicht(K.opwaarts(998.2,9.81,0.001),9.792342);
});

test('schrijfwijze per niveau',()=>{
  assert.equal(K.formule('dichtheid','bb'),'ρ = m : V');assert.equal(K.formule('dichtheid','kb'),'ρ = m / V');
  assert.equal(K.formule('vloeistofdruk','kb'),'p = ρ · h · g');assert.equal(K.formule('vloeistofdruk','hv'),'p = ρ · g · h');
});

test('niveaus',()=>{
  const ids=nv=>K.levelsVoor(nv).map(l=>l.id);
  assert.deepEqual(ids('bb'),['drijven','dichtheid','diepte','mix']);
  assert.ok(ids('kb').includes('vloeistofdruk')&&!ids('kb').includes('archimedes'));
  assert.ok(ids('hv').includes('archimedes'));
});

test('alle opgaven zijn oplosbaar en kloppen',()=>{
  const r=rng(5);
  for(const nv of ['bb','kb','gt','hv'])for(const l of K.levelsVoor(nv))for(let i=0;i<250;i++){
    const q=K.maakVraag(l.id,nv,r);assert.ok(q.stappen.length>0);
    for(const s of q.stappen){
      if(s.soort==='keuze'){assert.ok(s.opties.includes(s.goed),q.level);assert.ok(s.opties.length>=2);assert.equal(new Set(s.opties).size,s.opties.length);}
      if(s.soort==='getal')assert.ok(Number.isFinite(s.antwoord)&&s.antwoord>0,q.level);
    }
    if(q.level==='vloeistofdruk'){const p=q.stappen.find(s=>s.vraag.includes('in Pa')).antwoord;const rhoSI=nv==='hv'?q.stappen[0].antwoord:q.stappen[1].antwoord;
      const h=+q.prompt.match(/([\d,]+) m/)[1].replace(',','.');dicht(p,rhoSI*K.gVan(nv)*h,1e-9);}
    if(q.level==='drijven'&&q.tag==='drijven'){const [rv,rf]=[...q.prompt.matchAll(/\(([\d ,]+) (?:g\/cm³|kg\/m³)\)/g)].map(m=>+m[1].replace(/ /g,'').replace(',','.'));
      assert.equal(q.stappen[0].goed,K.drijft(rv,rf));}
  }
});

test('Archimedes toont het opgegeven volume of een schematische opstelling',()=>{
  let meters=0,schematisch=0;
  const r=rng(206);
  for(let i=0;i<200;i++){
    const q=K.maakVraag('archimedes','hv',r);
    if(q.tag==='krachtmeter'){
      meters++;
      assert.equal(q.beeld.Vcm,Number(q.prompt.match(/(\d+) cm³/)[1]));
    }
    if(q.tag==='opwaartse kracht'){
      schematisch++;
      assert.equal(q.beeld.meterSchematisch,true);
      assert.match(q.prompt,new RegExp('in '+q.beeld.vloeistof+'\\.'));
    }
  }
  assert.ok(meters>0&&schematisch>0);
});
