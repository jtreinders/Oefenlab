// Tests voor de kern van het lab Dichtheid. Draai: node --test bronnen/tests/dichtheid.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
const K=await import('../../site/natuurkunde/dichtheid/kern.js');
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/2**32;};}

test('waarden gelijk aan Drijven en zinken waar die overlappen',async()=>{
  const D=await import('../../site/natuurkunde/drijvenlab/kern.js');
  for(const [m,w] of Object.entries(D.METALEN||{})){
    const eigen=Object.values(K.STOFFEN).find(s=>s.naam===m);
    if(eigen)assert.ok(Math.abs(eigen.rho-(Array.isArray(w)?w[0]:w.k??w))<0.1,`${m}: ${eigen.rho} tegenover ${JSON.stringify(w)}`);
  }
});

test('afgeronde waarden liggen dicht bij de echte',()=>{
  for(const id of K.RONDE){const s=K.STOFFEN[id];assert.ok(Number.isInteger(s.rond));assert.ok(Math.abs(s.rond-s.rho)<=0.35,id);}
});

test('deeltjesmodel geeft dezelfde volgorde als de dichtheid',()=>{
  const ids=Object.keys(K.STOFFEN).sort((a,b)=>K.STOFFEN[a].rho-K.STOFFEN[b].rho);
  for(let i=1;i<ids.length;i++){const a=K.STOFFEN[ids[i-1]],b=K.STOFFEN[ids[i]];
    assert.ok(a.n*a.z<=b.n*b.z,`${ids[i-1]} → ${ids[i]}`);}
});

test('laagjestoren: zwaarste onderop, water en spiritus mengen',()=>{
  const l=K.laagjes(['water','honing','olie','spiritus']).map(x=>x.id);
  assert.deepEqual(l,['spiritus','olie','water','honing']);
  assert.deepEqual(K.laagjes(['water','spiritus']).map(x=>x.id),['ws']);
  assert.deepEqual(K.laagjes(['spiritus','olie','water']).map(x=>x.id),['spiritus','olie','water']);
});

test('voorwerpen in de toren',()=>{
  const l=K.laagjes(['honing','siroop','afwas','water','olie']);
  assert.equal(K.plekTekst(K.VOORWERPEN.kurk,l),'drijft bovenop de zonnebloemolie');
  assert.equal(K.plekTekst(K.VOORWERPEN.kraal,l),'blijft tussen de zonnebloemolie en het water hangen');
  assert.equal(K.plekTekst(K.VOORWERPEN.druif,l),'blijft tussen het afwasmiddel en de limonadesiroop hangen');
  assert.equal(K.plekTekst(K.VOORWERPEN.moer,l),'zinkt naar de bodem');
});

test('getallen lezen en schrijven',()=>{
  assert.equal(K.leesGetal('7,9'),7.9);assert.equal(K.leesGetal('8 g/cm³'),8);assert.ok(Number.isNaN(K.leesGetal('acht')));
  assert.equal(K.komma(2.7),'2,7');assert.equal(K.komma(8),'8');assert.equal(K.gram(0.1),'0,1');assert.equal(K.gram(39.5),'39,5');assert.equal(K.gram(40),'40');
  assert.equal(K.drijft(0.5),'drijft');assert.equal(K.drijft(7.9),'zinkt');assert.equal(K.drijft(1),'zweeft');
});

test('elke gegenereerde vraag is geldig en oplosbaar',()=>{
  const r=rng(42);
  for(const lv of K.LEVELS)for(let i=0;i<300;i++){
    const q=K.maakVraag(lv.id,r);
    assert.ok(q.vraag&&q.groot&&q.stappen.length,lv.id);
    for(const s of q.stappen){
      if(s.soort==='keuze'){
        assert.ok(s.goed>=0&&s.goed<s.opties.length,`${lv.id}: goed antwoord ontbreekt`);
        assert.equal(new Set(s.opties).size,s.opties.length,`${lv.id}: dubbele opties ${s.opties}`);
        assert.ok(s.opties.length>=2);
      }else{
        assert.equal(s.soort,'getal');assert.ok(Number.isFinite(s.antwoord));
        assert.ok(K.juistGetal(K.komma(s.antwoord,2),s.antwoord,s.tol),`${lv.id}: eigen antwoord wordt afgekeurd`);
        assert.equal(typeof s.fout(s.antwoord+5),'string');
      }
    }
  }
});

test('kubusjes: antwoord is een heel getal en past bij de stof',()=>{
  const r=rng(7);
  for(let i=0;i<200;i++){const q=K.maakVraag('kubus',r);const [a,b]=q.stappen;
    assert.ok(Number.isInteger(a.antwoord));assert.equal(K.STOFFEN[q.beeldNa.st].rond,a.antwoord);
    assert.equal(b.opties[b.goed],K.STOFFEN[q.beeldNa.st].naam);}
});

test('drijven: oordeel klopt met de echte dichtheid',()=>{
  const r=rng(9);
  for(let i=0;i<200;i++){const q=K.maakVraag('drijven',r);const st=q.beeld.st,s=q.stappen[1];
    assert.equal(s.opties[s.goed],K.STOFFEN[st].rho<1?'het drijft':'het zinkt');}
});

test('formule: antwoord is m : V op 1 decimaal en de stof klopt',()=>{
  const r=rng(11);
  for(let i=0;i<200;i++){const q=K.maakVraag('formule',r);const s=q.stappen[1],st=q.beeldNa.st;
    assert.ok(Math.abs(s.antwoord-K.STOFFEN[st].rho)<=0.051,`${st}: ${s.antwoord}`);
    assert.equal(q.stappen[2].opties[q.stappen[2].goed],K.STOFFEN[st].naam);}
});
