'use strict';
// Controle van de vragenbank Magnetisme in de echte Toetslab-pagina. Draai: node --test bronnen/toetslab/tests/magnetisme.cjs
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const test=require('node:test');
const vm=require('node:vm');

const site=path.resolve(__dirname,'../../../site');
const lees=bestand=>fs.readFileSync(path.join(site,bestand),'utf8');
const html=lees('toetslab/toetslab.html');
const niveaus=['vmbo-bk','vmbo-kgt','vmbo-gt'];

function laad(){
  const opslag=new Map(), elementen=new Map();
  function element(id){
    if(!elementen.has(id))elementen.set(id,{value:'',querySelectorAll:()=>[],querySelector:element,remove(){},setAttribute(){}});
    return elementen.get(id);
  }
  let start;
  const context=vm.createContext({
    console,URLSearchParams,setTimeout(){},location:{search:'?toets=magnetisme'},
    window:{addEventListener:(_n,fn)=>{start=fn;},scrollTo(){}},
    document:{body:{dataset:{}},querySelector:element},
    localStorage:{getItem:k=>opslag.get(k),setItem:(k,v)=>opslag.set(k,v)},
  });
  const run=code=>vm.runInContext(code,context);
  for(const [,bestand,script] of html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g))run(bestand?lees('toetslab/'+bestand):script);
  run('let seed=1; Math.random=()=> (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32;');
  start();
  const bank=run('TOETSLAB.banken.find(b=>b.id==="magnetisme")');
  return {bank,run,element,opslag,context};
}

// Onafhankelijk uitgerekende antwoorden (niet uit de bank overgenomen).
const rekenAntwoorden={
  f2:[25,'Hz'],
  k1:[230*50/1000,'V'],
  k2:[60*230/12,'windingen'],
  k3:[Math.round(12*2/230*100)/100,'A'],
  k4:[6*1000/200,'V'],
  bij9:[30/0.5,'Hz'],
  bij15:[230*24/460,'V'],
};
const getal=n=>String(n).replace('.',',');
const invulReken=(q,a,e)=>({f:q.formule[0],in:Object.fromEntries(Object.entries(q.vars).map(([k,n])=>[k,getal(n)])),a:getal(a),e});
function goed(q){
  switch(q.type){
    case 'mc': case 'mm': return q.a;
    case 'jo': return Object.fromEntries(Array.from(q.rij,([,waar],i)=>[i,waar?'juist':'onjuist']));
    case 'koppel': return Object.fromEntries(Array.from(q.paren,([,antwoord],i)=>[i,antwoord]));
    case 'volgorde': return Array.from(q.items,(_,i)=>i);
    case 'getal': return getal(rekenAntwoorden[q.id][0]);
    case 'bereken': return invulReken(q,...rekenAntwoorden[q.id]);
    case 'open': return q.model;
    default: throw new Error(q.type);
  }
}

test('de pagina laadt de bank met geldige vragen, leerdoelen en uitleglinks',()=>{
  const {bank,run}=laad();
  assert.ok(bank,'bank magnetisme geladen');
  assert.deepEqual(Array.from(bank.niveaus),niveaus);
  const sleutel=q=>(String(q.q)+(q.rij?JSON.stringify(q.rij):'')+(q.paren?JSON.stringify(q.paren):'')).toLowerCase();
  const anderen=run('TOETSLAB.banken.filter(b=>b.id!=="magnetisme")').flatMap(b=>b.vragen).map(sleutel);
  const ids=new Set(),gebruikt=new Set();
  for(const q of bank.vragen){
    assert(!ids.has(q.id),'dubbel id '+q.id);ids.add(q.id);
    assert(bank.leerdoelen.some(l=>l.id===q.ld),q.id);gebruikt.add(q.ld);
    assert(['R','T1','T2','I'].includes(q.rtti),q.id);
    assert(q.type==='open'?q.model&&q.punten.reduce((s,[,p])=>s+p,0)===q.p:q.uitleg,q.id);
    if(q.opts)assert.equal(new Set(q.opts).size,q.opts.length,q.id);
    if(q.type==='mm')assert(q.a.every(i=>i>=0&&i<q.opts.length),q.id);
    if(q.type==='mc')assert(q.a>=0&&q.a<q.opts.length,q.id);
    assert(!anderen.includes(sleutel(q)),'vraag staat al in een andere bank: '+q.id);
    if(q.ld==='traforeken')assert.deepEqual(Array.from(q.niv),['vmbo-kgt','vmbo-gt'],'rekenen alleen KB/TL: '+q.id);
    assert(!/elektromotor/i.test(q.q),'de elektromotor hoort bij het Elektromotorlab: '+q.id);
  }
  for(const l of bank.leerdoelen){
    assert(gebruikt.has(l.id),'leerdoel zonder vragen: '+l.id);
    assert(bank.vragen.filter(q=>q.ld===l.id).length>=3||l.id==='freq'||l.id==='toep'||l.id==='relais'||l.id==='reed'||l.id==='trafoeig'||l.id==='em','te weinig vragen bij '+l.id);
    const link=new URL(l.lab[0],'https://test.invalid/toetslab/toetslab.html');
    assert.equal(link.pathname,'/natuurkunde/magnetismelab/index.html',l.id);
    assert.equal(link.searchParams.get('tab'),'uitleg',l.id);
    const stap=+link.searchParams.get('stap');assert(stap>=1&&stap<=12,l.id);
  }
});

test('elk goed antwoord scoort de volle punten, een leeg antwoord 0',()=>{
  const {bank,run}=laad();const score=run('score');
  for(const q of bank.vragen){
    if(q.type==='open')continue;
    assert.equal(score(q,goed(q)).pt,q.p||1,q.id);
    assert.equal(score(q,null).pt,0,q.id);
    if(q.type==='getal'){const a=rekenAntwoorden[q.id][0];assert.equal(score(q,getal(a*1.5+1)).pt,0,q.id);
      for(const [f] of q.fouten||[])assert.equal(score(q,getal(f)).pt,0,q.id+' fout '+f);}
    if(q.type==='bereken'){const fout=score(q,invulReken(q,rekenAntwoorden[q.id][0]*2,rekenAntwoorden[q.id][1]));assert(fout.pt<(q.p||1),q.id);}
  }
});

test('een toets voor BB, KB en TL: BB krijgt geen transformatorsommen',()=>{
  const {bank,run,context}=laad();const pick=run('pickQuestions');
  for(const niv of niveaus){
    context.st={niv,mode:'toets',n:25,soort:'alle',lds:Array.from(bank.leerdoelen,l=>l.id)};
    const qs=pick(bank,context.st);
    assert(qs.length>=15,`${niv}: ${qs.length} vragen`);
    const reken=qs.filter(q=>q.ld==='traforeken').length;
    if(niv==='vmbo-bk')assert.equal(reken,0);else assert(reken>=2,`${niv}: ${reken} rekenvragen`);
  }
});
