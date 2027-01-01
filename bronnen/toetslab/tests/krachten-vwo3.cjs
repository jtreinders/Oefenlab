'use strict';
// Controle van de vragenbank Kracht en beweging (vwo 3) in de echte Toetslab-pagina.
// Draai: node --test bronnen/toetslab/tests/krachten-vwo3.cjs
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const test=require('node:test');
const vm=require('node:vm');

const site=path.resolve(__dirname,'../../../site');
const lees=bestand=>fs.readFileSync(path.join(site,bestand),'utf8');
const html=lees('toetslab/toetslab.html');
const ID='krachten-vwo3';
const g=9.8;

function laad(){
  const opslag=new Map(), elementen=new Map();
  function element(id){
    if(!elementen.has(id))elementen.set(id,{value:'',querySelectorAll:()=>[],querySelector:element,remove(){},setAttribute(){}});
    return elementen.get(id);
  }
  let start;
  const context=vm.createContext({
    console,URLSearchParams,setTimeout(){},location:{search:'?toets='+ID},
    window:{addEventListener:(_n,fn)=>{start=fn;},scrollTo(){}},
    document:{body:{dataset:{}},querySelector:element},
    localStorage:{getItem:k=>opslag.get(k),setItem:(k,v)=>opslag.set(k,v)},
  });
  const run=code=>vm.runInContext(code,context);
  for(const [,bestand,script] of html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g))run(bestand?lees('toetslab/'+bestand):script);
  run('let seed=1; Math.random=()=> (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32;');
  start();
  const bank=run(`TOETSLAB.banken.find(b=>b.id==="${ID}")`);
  return {bank,run,context};
}

// Onafhankelijk uitgerekende antwoorden (niet uit de bank overgenomen), met g = 9,8 N/kg.
const reken={
  kv04:[6.5*g,'N'],
  kv05:[0.150*g,'N'],
  kv06:[343/g,'kg'],
  kv08:[4.6*50,'N'],
  kv09:[10*g/20,'cm'],
  kv19:[2.0/(4.0/100),'N/m'],
  kv20:[250*(6.0/100),'N'],
  kv21:[0.200*g/40*100,'cm'],
  kv23:[320+280-450,'N'],
  kv25:[220/4,'N'],
  kv26:[0.10*40*g,'N'],
  kv35:[12*1.5,'N'],
  kv36:[(72/3.6)/8.0,'m/s²'],
  kv37:[5100-750*6.0,'N'],
  kv40:[30,'km/h'],            // 24 − 6 = 18 N luchtweerstand → 30 km/h in de tabel
  kv42:[g*1.5,'m/s'],
  kv48:[(90/3.6)*0.8,'m'],
  kv49:[(72/3.6)*1.0+25,'m'],
  kv51:[1200*15/0.10,'N'],
  kv52:[70*20/0.12,'N'],
  kv54:[0.80/0.010,'keer'],
  kv55:[900/0.030,'Pa'],
  kv56:[900/(3.0/10000),'Pa'],
  // extra vragen van januari 2027
  kv111:[18*g,'N'], kv112:[0.180*g,'N'], kv113:[245/g,'kg'], kv114:[14.8/4.0,'N/kg'], kv116:[(0.2+3*1.0+1.8)*g,'N'],
  kv122:[140/25,'cm'], kv123:[360/4.5,'N'], kv134:[2.40/2,'m'], kv141:[5/25,'N'], kv142:[2+4*0.1,'N'],
  kv151:[80*(15/100),'N'], kv152:[10/125,'m'], kv153:[3.0/((18.0-12.0)/100),'N/m'], kv154:[2.5*100,'N/m'], kv156:[2.0/4.0*9.0,'N'],
  kv161:[1450-1380,'N'], kv163:[3.0*g/2,'N'], kv164:[5500-500*g,'N'], kv172:[4.5*g,'N'],
  kv191:[40/25,'m/s²'], kv192:[90/200,'kg'], kv193:[1100*(25-5)/4.0,'N'], kv194:[80*(18/3.6)/4.0,'N'],
  kv201:[100*(100/50)**2,'N'], kv202:[8*(30/20)**2,'N'], kv205:[720+200,'N'],
  kv211:[19.6/g,'s'], kv212:[g*0.50,'m/s'], kv215:[90*g,'N'], kv216:[(0.50*g-1.9)/0.50,'m/s²'], kv224:[90/45,'m/s²'],
  kv231:[(45/3.6)*0.80,'m'], kv234:[1200/(60/10000),'Pa'],
};
const getal=n=>String(Math.round(n*1e6)/1e6).replace('.',',');
const invulReken=(q,a,e)=>({f:q.formule[0],in:Object.fromEntries(Object.entries(q.vars).map(([k,n])=>[k,getal(n)])),a:getal(a),e});
function goed(q){
  switch(q.type){
    case 'mc': case 'mm': return q.a;
    case 'jo': return Object.fromEntries(Array.from(q.rij,([,waar],i)=>[i,waar?'juist':'onjuist']));
    case 'koppel': return Object.fromEntries(Array.from(q.paren,([,antwoord],i)=>[i,antwoord]));
    case 'volgorde': return Array.from(q.items,(_,i)=>i);
    case 'getal': return getal(reken[q.id][0]);
    case 'bereken': return invulReken(q,...reken[q.id]);
    case 'woord': return q.a[0];
    case 'open': return q.model;
    default: throw new Error(q.type);
  }
}

test('de bank laadt met geldige vragen, leerdoelen en lablinks',()=>{
  const {bank,run}=laad();
  assert.ok(bank,'bank geladen');
  assert.deepEqual(Array.from(bank.niveaus),['havo']);
  assert.equal(bank.niveauNamen.havo,'vwo 3');
  assert.deepEqual(Array.from(bank.jaren),[3]);
  const sleutel=q=>(String(q.q)+(q.rij?JSON.stringify(q.rij):'')+(q.paren?JSON.stringify(q.paren):'')).toLowerCase();
  const anderen=run(`TOETSLAB.banken.filter(b=>b.id!=="${ID}")`).flatMap(b=>b.vragen).map(sleutel);
  const ids=new Set(),gebruikt=new Set();
  for(const q of bank.vragen){
    assert(!ids.has(q.id),'dubbel id '+q.id);ids.add(q.id);
    assert(bank.leerdoelen.some(l=>l.id===q.ld),q.id);gebruikt.add(q.ld);
    assert(['R','T1','T2','I'].includes(q.rtti),q.id);
    assert(q.type==='open'?q.model&&q.punten.reduce((s,[,p])=>s+p,0)===q.p:q.uitleg,q.id);
    if(q.opts)assert.equal(new Set(q.opts).size,q.opts.length,q.id);
    if(q.type==='mm')assert(q.a.every(i=>i>=0&&i<q.opts.length),q.id);
    if(q.type==='mc')assert(q.a>=0&&q.a<q.opts.length,q.id);
    if(['getal','bereken'].includes(q.type)){
      assert(reken[q.id],'geen onafhankelijk antwoord voor '+q.id);
      assert(Math.abs(q.a-reken[q.id][0])<=q.tol+1e-9,`${q.id}: bank ${q.a}, nagerekend ${reken[q.id][0]}`);
      assert.equal(q.eenheid,reken[q.id][1],q.id);
    }
    // vwo: geen g = 10 N/kg als goed antwoord
    assert(!/g\s*=\s*10\s*N\/kg/.test(q.uitleg||''),'uitleg met g = 10: '+q.id);
    assert(!anderen.includes(sleutel(q)),'vraag staat al in een andere bank: '+q.id);
  }
  for(const l of bank.leerdoelen){
    assert(gebruikt.has(l.id),'leerdoel zonder vragen: '+l.id);
    assert(bank.vragen.filter(q=>q.ld===l.id).length>=3,'te weinig vragen bij '+l.id);
    const pad=new URL(l.lab[0],'https://test.invalid/toetslab/toetslab.html').pathname;
    const bestand=pad.endsWith('/')?pad+'index.html':pad;
    assert(fs.existsSync(path.join(site,bestand)),'lablink bestaat niet: '+l.lab[0]);
  }
});

test('elk goed antwoord scoort de volle punten, een leeg antwoord 0',()=>{
  const {bank,run}=laad();const score=run('score');
  for(const q of bank.vragen){
    if(q.type==='open')continue;
    assert.equal(score(q,goed(q)).pt,q.p||1,q.id);
    assert.equal(score(q,null).pt,0,q.id);
    if(q.type==='getal'){
      const a=reken[q.id][0];assert.equal(score(q,getal(a*1.5+1)).pt,0,q.id);
      for(const [f] of q.fouten||[])assert.equal(score(q,getal(f)).pt,0,q.id+' fout '+f);
    }
    if(q.type==='bereken'){const fout=score(q,invulReken(q,reken[q.id][0]*2,reken[q.id][1]));assert(fout.pt<(q.p||1),q.id);}
  }
});

test('een toets op niveau vwo 3 haalt genoeg vragen en rekenvragen',()=>{
  const {bank,run,context}=laad();const pick=run('pickQuestions');
  context.st={niv:'havo',mode:'toets',n:25,soort:'alle',lds:Array.from(bank.leerdoelen,l=>l.id)};
  const qs=pick(bank,context.st);
  assert(qs.length>=20,`${qs.length} vragen`);
  const rekenLds=new Set(bank.leerdoelen.filter(l=>l.rekenminimum).map(l=>l.id));
  assert(qs.filter(q=>rekenLds.has(q.ld)&&['getal','bereken'].includes(q.type)).length>=2);
});
