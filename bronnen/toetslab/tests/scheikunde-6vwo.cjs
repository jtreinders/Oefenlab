'use strict';
// Controle van de scheikundebanken voor 6 vwo (#554): Buffers, Amfolyten, Elektrochemie, Enzymen.
// Laadt elke bank in de echte Toetslab-pagina en rekent de rekenvragen onafhankelijk na.
// Draai: node --test bronnen/toetslab/tests/scheikunde-6vwo.cjs
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const test=require('node:test');
const vm=require('node:vm');

const site=path.resolve(__dirname,'../../../site');
const lees=bestand=>fs.readFileSync(path.join(site,bestand),'utf8');
const html=lees('toetslab/toetslab.html');
const lg=Math.log10;
const BANKEN={
  buffers:{
    bf01:[-lg(3.2e-4),''], bf02:[10**-4.75/1e-5,'× 10⁻⁵ mol L⁻¹'], bf03:[10**-4.76/1e-5,'× 10⁻⁵'],
    bf09:[-lg(1.7e-5*0.10/0.20),''], bf10:[9.25,''], bf12:[4.20+lg((30.0+2.5)/(20.0-2.5)),''],
    bf15:[10**(5.00-4.76),''], bf17:[0.050*10**(4.50-4.20),'mol'],
  },
  amfolyten:{
    af07:[1e-14/10**-2.16/1e-12,'× 10⁻¹²'], af12:[10**(8.21-7.21),''], af14:[(2.16+7.21)/2,''],
    af15:[(6.35+10.33)/2,''], af16:[10**(6.50-6.35),''], af17:[10**-4.69/1e-5,'× 10⁻⁵ mol L⁻¹'],
  },
  elektrochemie:{
    ec10:[0.34-(-0.76),'V'], ec11:[0.80-(-2.37),'V'], ec12:[1.69-(-0.36),'V'],
    ec17:[1.8/12,'MJ/kg'], ec18:[3.0*3.6,'MJ'], ec19:[0.70*0.55*100,'%'], ec20:[90/250*100,'%'],
  },
  enzymen:{
    ez12:[12/4.0,'mmol/min'], ez13:[2**((35-15)/10),'keer'],
  },
};
/* Vragen die met voeg_vragen_toe.py zijn toegevoegd: de sommen staan per bank in nagerekend.json. */
const SOMMEN=JSON.parse(fs.readFileSync(path.join(__dirname,'nagerekend.json'),'utf8'));
const bereken=som=>new Function('log10','return '+som)(Math.log10);

function laad(ID){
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
const getal=n=>String(Math.round(n*1e6)/1e6).replace('.',',');
const invulReken=(q,a,e)=>({f:q.formule[0],in:Object.fromEntries(Object.entries(q.vars).map(([k,n])=>[k,getal(n)])),a:getal(a),e});
function goed(q,reken){
  switch(q.type){
    case 'mc': case 'mm': return q.a;
    case 'jo': return Object.fromEntries(Array.from(q.rij,([,waar],i)=>[i,waar?'juist':'onjuist']));
    case 'koppel': return Object.fromEntries(Array.from(q.paren,([,antwoord],i)=>[i,antwoord]));
    case 'volgorde': return Array.from(q.items,(_,i)=>i);
    case 'getal': return getal(reken[q.id][0]);
    case 'bereken': return invulReken(q,...reken[q.id]);
    case 'open': return q.model;
    default: throw new Error(q.type);
  }
}

for(const [ID,reken] of Object.entries(BANKEN)){
for(const q of laad(ID).bank.vragen){const som=(SOMMEN[ID]||{})[q.id];if(som)reken[q.id]=[bereken(som),q.eenheid];}
test(ID+': de bank laadt met geldige vragen, leerdoelen en lablinks',()=>{
  const {bank,run}=laad(ID);
  assert.ok(bank,'bank geladen');
  assert.equal(bank.vak,'scheikunde');
  assert.deepEqual(Array.from(bank.jaren),[6]);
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
      assert(Math.abs(q.a-reken[q.id][0])<=(q.tol??Math.abs(q.a)*0.02)+1e-9,`${q.id}: bank ${q.a}, nagerekend ${reken[q.id][0]}`);
      assert.equal(q.eenheid,reken[q.id][1],q.id);
    }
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

test(ID+': elk goed antwoord scoort de volle punten, een leeg antwoord 0',()=>{
  const {bank,run}=laad(ID);const score=run('score');
  for(const q of bank.vragen){
    if(q.type==='open')continue;
    assert.equal(score(q,goed(q,reken)).pt,q.p||1,q.id);
    assert.equal(score(q,null).pt,0,q.id);
    if(q.type==='getal'){
      const a=reken[q.id][0];assert.equal(score(q,getal(a*1.5+1)).pt,0,q.id);
      for(const [f] of q.fouten||[])assert.equal(score(q,getal(f)).pt,0,q.id+' fout '+f);
    }
    if(q.type==='bereken'){const fout=score(q,invulReken(q,reken[q.id][0]*2,reken[q.id][1]));assert(fout.pt<(q.p||1),q.id);}
  }
});

test(ID+': een toets haalt genoeg vragen en rekenvragen',()=>{
  const {bank,run,context}=laad(ID);const pick=run('pickQuestions');
  context.st={niv:'havo',mode:'toets',n:20,soort:'alle',lds:Array.from(bank.leerdoelen,l=>l.id)};
  const qs=pick(bank,context.st);
  assert(qs.length>=18,`${qs.length} vragen`);
  const rekenLds=new Set(bank.leerdoelen.filter(l=>l.rekenminimum).map(l=>l.id));
  assert(qs.filter(q=>rekenLds.has(q.ld)&&['getal','bereken'].includes(q.type)).length>=2);
});
}
