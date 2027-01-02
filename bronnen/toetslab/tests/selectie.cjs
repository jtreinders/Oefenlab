'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const test=require('node:test');
const vm=require('node:vm');

const src=path.resolve(__dirname,'../src');
function laadMotor(){
  const app={querySelectorAll:()=>[]};
  const elementen=new Map([['#app',app]]);
  const opslag=new Map();
  const context=vm.createContext({
    console,
    window:{addEventListener(){},scrollTo(){}},
    document:{body:{dataset:{}},querySelector(selector){
      if(!elementen.has(selector)) elementen.set(selector,{querySelectorAll:()=>[]});
      return elementen.get(selector);
    }},
    localStorage:{getItem:key=>opslag.get(key),setItem:(key,waarde)=>opslag.set(key,waarde)},
  });
  const run=script=>vm.runInContext(script,context);
  run(fs.readFileSync(path.join(src,'engine.js'),'utf8'));
  run('let seed=1; Math.random=()=> (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32;');
  return {app,context,run,elementen,opslag,pick:run('pickQuestions')};
}
const vraag=(id,ld,extra={})=>({id,ld,type:'mc',rtti:'R',q:id,opts:['ja','nee'],a:0,...extra});
const bank=(vragen,leerdoelen=vraagdoelen(vragen),extra={})=>({
  id:'testbank',vak:'nederlands',titel:'Testbank',jaren:[1,2],niveaus:['vmbo-bk','vmbo-gt'],
  vragen,leerdoelen,...extra,
});
function vraagdoelen(vragen){
  return [...new Set(vragen.map(q=>q.ld))].map(id=>({id,t:id}));
}
const instellingen=(b,extra={})=>({niv:'vmbo-bk',mode:'oefen',soort:'alle',n:10,lds:b.leerdoelen.map(l=>l.id),...extra});
const ids=vragen=>Array.from(vragen,q=>q.id);

test('een kleine bank start met unieke vragen en meldt lege keuzes',()=>{
  const {pick,run,context,app,opslag,elementen}=laadMotor();
  const b=bank([
    vraag('basis-1','regels',{familie:'zin',niv:['vmbo-bk']}),
    vraag('basis-2','regels',{familie:'zin'}),
    vraag('tl-1','toepassen',{niv:['vmbo-gt']}),
  ]);
  context.b=b;
  assert.equal(pick(b,instellingen(b)).length,1);
  assert.equal(pick(b,instellingen(b,{n:0})).length,1);
  assert.deepEqual(ids(pick(b,instellingen(b,{lds:['toepassen']}))),[]);
  run('TOETSLAB.add(b); renderToets(b.id)');
  assert.match(app.innerHTML,/Je toets krijgt 1 van de 15 gevraagde vragen/);
  assert.match(app.innerHTML,/alle \(1\)/);
  elementen.get('#go').onclick();
  assert.equal(run('CUR.qs.length'),1);
  opslag.set('toetslab-pref-testbank',JSON.stringify({n:0,lds:['toepassen']}));
  run('renderToets(b.id)');
  assert.match(app.innerHTML,/id="go" aria-describedby="beschikbaar" disabled/);
  assert.match(app.innerHTML,/Geen vragen voor deze keuze/);
  assert.match(app.innerHTML,/data-v="0" aria-pressed="true"/);
});

test('niveau, leerjaar, moeilijkheid, vraagtype en RTTI worden vóór familiekeuze gefilterd',()=>{
  const {pick}=laadMotor();
  const b=bank([
    vraag('basis','vorm',{familie:'uitgang',niv:['vmbo-bk'],jaren:[1],moeilijkheid:1}),
    vraag('tl','vorm',{familie:'uitgang',niv:['vmbo-gt'],jaren:[2],moeilijkheid:2,type:'woord',rtti:'T1'}),
    vraag('tl-dicht','vorm',{niv:['vmbo-gt'],jaren:[2],moeilijkheid:2,rtti:'T1'}),
    vraag('tl-ander-jaar','vorm',{niv:['vmbo-gt'],jaren:[1],moeilijkheid:2,type:'woord',rtti:'T1'}),
    vraag('tl-moeilijk','vorm',{niv:['vmbo-gt'],jaren:[2],moeilijkheid:3,type:'woord',rtti:'T1'}),
    vraag('tl-reproductie','vorm',{niv:['vmbo-gt'],jaren:[2],moeilijkheid:2,type:'woord'}),
  ]);
  assert.deepEqual(ids(pick(b,instellingen(b,{jaar:1,moeilijkheid:1,soort:'gesloten'}))),['basis']);
  assert.deepEqual(ids(pick(b,instellingen(b,{niv:'vmbo-gt',jaar:2,moeilijkheid:2,soort:'open',filter:{rtti:'T1'}}))),['tl']);
  assert.deepEqual(ids(pick(b,instellingen(b,{niv:'vmbo-gt',jaar:1,moeilijkheid:3}))),[]);
});

test('Weten, Toepassen en Inzicht volgen uit RTTI en verdelen alle vragen',()=>{
  const {pick,run}=laadMotor();
  const b=bank([vraag('r','vorm'),vraag('t1','vorm',{rtti:'T1'}),vraag('t2','vorm',{rtti:'T2'}),vraag('i','vorm',{rtti:'I'})]);
  const soort=denk=>ids(pick(b,instellingen(b,{denk}))).sort();
  assert.deepEqual(soort('weten'),['r']);
  assert.deepEqual(soort('toepassen'),['t1','t2']);
  assert.deepEqual(soort('inzicht'),['i']);
  assert.equal(soort('').length,4);
  const banken=fs.readdirSync(path.join(src,'banken'));
  for(const id of run('DENKBANKEN')) assert(banken.includes(id+'.vragen.js'),id);
});

test('gelijke verdeling blijft mogelijk met een scheve voorraad en een rekenreserve',()=>{
  const {pick}=laadMotor();
  const b=bank([
    vraag('a-r1','a',{type:'bereken'}),vraag('a-r2','a',{type:'bereken'}),
    ...Array.from({length:20},(_,i)=>vraag('a'+i,'a')),
    ...Array.from({length:4},(_,i)=>vraag('b'+i,'b')),
    vraag('c1','c'),vraag('c2','c'),
  ],[{id:'a',rekenminimum:true},{id:'b'},{id:'c'}]);
  for(let i=0;i<20;i++){
    const vragen=pick(b,instellingen(b,{n:8}));
    assert.deepEqual(Array.from(vragen,q=>q.ld),['a','a','a','b','b','b','c','c']);
    assert.equal(vragen.filter(q=>q.type==='bereken').length,2);
  }
});

test('families gebruiken expliciete metadata of template-id en behouden contextvragen',()=>{
  const {pick}=laadMotor();
  const b=bank([
    vraag('variant-1','a',{familie:'variant'}),
    vraag('variant-2','a',{familie:'variant'}),
    vraag('seed-1','a',{templateId:'template',seed:1}),
    vraag('seed-2','a',{templateId:'template',seed:2}),
    vraag('groep-1','a',{groep:'bron',q:'Klopt dit?'}),
    vraag('los','a',{q:'Klopt dit?'}),
    vraag('groep-2','a',{groep:'bron'}),
  ]);
  const varianten=new Set();
  for(let i=0;i<20;i++){
    const vragen=pick(b,instellingen(b,{n:i%2?5:0}));
    assert.equal(vragen.length,5);
    assert.equal(vragen.filter(q=>q.familie==='variant').length,1);
    assert.equal(vragen.filter(q=>q.templateId==='template').length,1);
    const volgorde=ids(vragen), start=volgorde.indexOf('groep-1');
    assert.equal(volgorde[start+1],'groep-2');
    assert(volgorde.includes('los'));
    varianten.add(vragen.find(q=>q.familie==='variant').id);
  }
  assert.equal(varianten.size,2);
});

test('alleen aangewezen leerdoelen verplichten rekenvragen uit geschikte families',()=>{
  const {pick}=laadMotor();
  const vragen=[
    vraag('r1','a',{type:'bereken',familie:'som'}),
    vraag('r1-anders','a',{type:'bereken',familie:'som'}),
    vraag('r1-theorie','a',{familie:'som'}),
    vraag('r2','a',{reken:true}),
    vraag('open-reken','a',{type:'getal',reken:true}),
    vraag('b-reken','b',{reken:true}),
    ...Array.from({length:5},(_,i)=>vraag('a'+i,'a')),
    ...Array.from({length:5},(_,i)=>vraag('b'+i,'b')),
  ];
  const b=bank(vragen,[{id:'a'},{id:'b',rekenminimum:false}],{rekenminimum:true});
  for(let i=0;i<20;i++){
    const gesloten=pick(b,instellingen(b,{n:4,soort:'gesloten'}));
    assert(gesloten.some(q=>q.type==='bereken'),'tegels blijven beschikbaar bij gesloten vragen');
    assert(gesloten.some(q=>q.id==='r2'),'gesloten rekenvraag telt mee');
    assert(!gesloten.some(q=>q.id==='open-reken'));
    const open=pick(b,instellingen(b,{n:1,soort:'open'}));
    assert.equal(open.length,1);
    assert(open[0].type==='bereken'||open[0].id==='open-reken');
  }
  const taalbank=bank(vragen);
  for(const [onderwerp,lds] of [[taalbank,['a','b']],[b,['b']]]){
    const pogingen=Array.from({length:20},()=>pick(onderwerp,instellingen(onderwerp,{n:2,lds})));
    assert(pogingen.some(qs=>qs.every(q=>!q.reken&&q.type!=='bereken')));
  }
});

test('gericht oefenen gebruikt de beschikbare families en het adviesfilter',()=>{
  const {run,context,elementen}=laadMotor();
  const oefenknop={dataset:{oefen:'0'}};
  const analysevak={querySelectorAll:()=>[oefenknop]};
  elementen.set('#analyse',analysevak);
  const fout={ftag:'begrip'};
  context.b=bank([
    vraag('v1','a',{...fout,familie:'begrip1'}),
    vraag('v1b','a',{...fout,familie:'begrip1'}),
    vraag('v2','a',fout),vraag('v3','a',fout),
    vraag('zelfde-vraagtype','a'),
    vraag('ander-niveau','a',{...fout,niv:['vmbo-gt']}),
  ]);
  context.st=instellingen(context.b);
  run(`startToets(b,st);
    CUR.ans=Object.fromEntries(CUR.qs.map((q,i)=>[i,q.ftag?1:0]));
    CUR.res=Object.fromEntries(CUR.qs.map((q,i)=>[i,score(q,CUR.ans[i])]));
    renderAnalyse();`);
  assert.match(analysevak.innerHTML,/Oefen 3 vragen hierover/);
  oefenknop.onclick();
  assert.equal(run('CUR.qs.length'),3);
  assert.equal(run('CUR.qs.every(q=>q.ftag==="begrip")'),true);
  assert.equal(run('CUR.st.mode'), 'oefen');
});

test('alle huidige banken en niveaus houden elke vraagfamilie bereikbaar',()=>{
  const {pick,run}=laadMotor();
  for(const map of ['modellen','banken']){
    for(const naam of fs.readdirSync(path.join(src,map)).filter(f=>f.endsWith('.js')).sort()){
      run(fs.readFileSync(path.join(src,map,naam),'utf8'));
    }
  }
  const banks=run('TOETSLAB.banken'), familie=run('vraagfamilie');
  assert(banks.some(b=>b.generatief)&&banks.some(b=>b.niveaus.length>1));
  for(const b of banks)for(const niv of b.niveaus){
    const beschikbaar=b.vragen.filter(q=>!q.niv||q.niv.includes(niv));
    const selectie=pick(b,instellingen(b,{niv,n:0}));
    const verwacht=[...new Set(beschikbaar.map(familie))].sort();
    assert.deepEqual(Array.from(selectie,familie).sort(),verwacht,b.id+'/'+niv);
    assert(selectie.every(q=>beschikbaar.includes(q)),b.id+' geeft originele vraagmetadata door');
  }
});
