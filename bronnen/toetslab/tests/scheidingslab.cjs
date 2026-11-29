'use strict';

const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const test=require('node:test');
const vm=require('node:vm');

const site=path.resolve(__dirname,'../../../site');
const lees=bestand=>fs.readFileSync(path.join(site,bestand),'utf8');
const niveaus=['vmbo-bk','vmbo-kgt','vmbo-gt'];

function laad(){
  const nodes=new Map(), opslag=new Map();
  function element(id){
    if(!nodes.has(id)) nodes.set(id,{value:'',querySelectorAll:()=>[],remove(){},setAttribute(){}});
    return nodes.get(id);
  }
  let start;
  const context=vm.createContext({
    console,URLSearchParams,location:{search:'?toets=scheidingslab'},setTimeout(){},
    window:{addEventListener:(_event,fn)=>{start=fn;},scrollTo(){}},
    document:{body:{dataset:{}},querySelector:element},
    localStorage:{getItem:key=>opslag.get(key),setItem:(key,value)=>opslag.set(key,value)},
  });
  const run=code=>vm.runInContext(code,context);
  for(const [,src,inline] of lees('toetslab/toetslab.html').matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)){
    run(src?lees('toetslab/'+src):inline);
  }
  start();
  run('let seed=646; Math.random=()=> (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32;');
  const bank=run('TOETSLAB.banken.find(b=>b.id==="scheidingslab")');
  context.bank=bank;
  return {bank,run,element,context,opslag};
}

const instellingen=(bank,niv,extra={})=>({
  niv,n:25,soort:'alle',mode:'oefen',lds:Array.from(bank.leerdoelen,l=>l.id),...extra,
});

test('bankmetadata, hergebruik, punten en betekenisvolle bronlabels',()=>{
  const {bank,run,element}=laad();
  assert.deepEqual(Array.from(bank.niveaus),niveaus);
  assert.match(element('#app').innerHTML,/vmbo BB[\s\S]*vmbo KB[\s\S]*vmbo TL/);
  const andere=run('TOETSLAB.banken.filter(b=>b.id!=="scheidingslab")');
  const teksten=new Set(andere.flatMap(b=>b.vragen.map(q=>[q.ctx,q.q].join(' ').trim())));
  const families=new Set(), vragen=new Set();
  const types=new Set();
  for(const q of bank.vragen){
    assert(q.id&&q.familie&&!families.has(q.familie),q.id);
    families.add(q.familie);
    const tekst=[q.ctx,q.q].join(' ').trim();
    assert(!vragen.has(tekst),q.id);
    vragen.add(tekst);
    types.add(q.type);
    assert(bank.leerdoelen.some(l=>l.id===q.ld),q.id);
    assert(q.niv.length&&q.niv.every(n=>niveaus.includes(n)),q.id);
    assert(['R','T1','T2','I'].includes(q.rtti),q.id);
    assert(q.uitleg,q.id);
    const bron=andere.find(b=>q.id.startsWith(b.id+'-'));
    if(bron) assert(bron.vragen.some(v=>v.id===q.id.slice(bron.id.length+1)&&v.type===q.type),q.id);
    else assert(!teksten.has(tekst),q.id);
    if(q.type==='open'){
      assert(q.model&&q.punten.reduce((som,[,p])=>som+p,0)===q.p,q.id);
      assert.equal(new Set(q.punten.map(([tekst])=>tekst)).size,q.punten.length,q.id);
    }
    if(q.opts){
      assert.equal(new Set(q.opts).size,q.opts.length,q.id);
      const sleutel=[].concat(q.a);
      assert(sleutel.length&&new Set(sleutel).size===sleutel.length,q.id);
      assert(sleutel.every(i=>Number.isInteger(i)&&i>=0&&i<q.opts.length),q.id);
    }
    if(q.paren) assert.equal(new Set(q.paren.map(([,v])=>v)).size,q.paren.length,q.id);
    if(q.fig) assert.match(run('figHTML')(q.fig),/<svg[^>]+role="img"[^>]+aria-label="[^"]+"/,q.id);
  }
  assert.deepEqual([...types].sort(),['getal','koppel','mc','mm','open','volgorde','woord']);
  assert(families.size>=100&&families.size<=140);
  const lab=lees('scheikunde/scheidingslab.html');
  assert(lab.includes('../toetslab/toetslab.html?toets=scheidingslab'));
  for(const doel of bank.leerdoelen){
    const link=new URL(doel.lab[0],'https://lokaal.invalid/toetslab/toetslab.html');
    assert.equal(link.pathname,'/scheikunde/scheidingslab.html');
    assert.equal(link.searchParams.get('niveau'),'vmbo');
    assert.equal(link.searchParams.get('tab'),'uitleg');
    assert(lab.includes(`'${link.searchParams.get('onderdeel')}'`),doel.id);
  }
});

test('540 selecties met spreiding per niveau en filter, plus alle, kleine en lege selecties',()=>{
  const {bank,run,element,opslag}=laad();
  const pick=run('pickQuestions'), beschikbaar=run('beschikbareVragen');
  for(const niv of niveaus){
    for(const soort of ['alle','open','gesloten']){
      const st=instellingen(bank,niv,{soort});
      const pool=beschikbaar(bank,st);
      const doelen=new Set(pool.map(q=>q.ld));
      assert.equal(pick(bank,{...st,n:0}).length,pool.length);
      for(const n of [10,15,25]) for(let i=0;i<20;i++){
        const gekozen=pick(bank,{...st,n});
        assert.equal(gekozen.length,n,`${niv}/${soort}`);
        assert.equal(new Set(gekozen.map(q=>q.familie)).size,n);
        assert(gekozen.every(q=>pool.includes(q)));
        assert.deepEqual(new Set(gekozen.map(q=>q.ld)),doelen);
      }
      for(const ld of st.lds){
        const selectie=pick(bank,{...st,lds:[ld]});
        assert.equal(selectie.length,pool.filter(q=>q.ld===ld).length);
        assert(selectie.every(q=>q.ld===ld));
      }
      assert.equal(pick(bank,{...st,lds:[]}).length,0);
      const klein={...st,lds:['filter']};
      opslag.set('toetslab-pref-scheidingslab',JSON.stringify(klein));
      run('renderToets(bank.id)');
      assert.match(element('#beschikbaar').textContent||element('#app').innerHTML,
        new RegExp(`Je toets krijgt ${pick(bank,klein).length} van de 25 gevraagde vragen`));
    }
  }
  opslag.set('toetslab-pref-scheidingslab',JSON.stringify({niv:niveaus[0],lds:['chromatografie']}));
  run('renderToets(bank.id)');
  assert.match(element('#app').innerHTML,/id="go"[^>]+disabled/);
});

const getallen={
  'filter-droog-residu':[19-4,'g'],
  'bezink-kenmerk-tijd':[23-5,'min'],
  'centri-dichtheid-vergelijk':[(21-18)/20,'g'],
  'indamp-massabalans':[60-4,'kg'],
  'kristallen-max':[65-38,'g'],
  'dest-verlies':[50-44,'g'],
  'extract-tweede-stap':[12+5,'g'],
  'ads-verwijderd':[40-6,'mg'],
  'stap-opbrengst':[50-30,'g'],
  'chrom-afstand-verschil':[55-20,'mm'],
  'chrom-front-verhouding':[(40-10)/(70-10),undefined],
};
const getaltekst=x=>String(x).replace('.',',');
function goed(q){
  switch(q.type){
    case 'mc': case 'mm': return q.a;
    case 'koppel': return Object.fromEntries(Array.from(q.paren,([,antwoord],i)=>[i,antwoord]));
    case 'volgorde': return Array.from(q.items,(_,i)=>i);
    case 'woord': return q.a[0];
    case 'getal': return getaltekst(getallen[q.id][0]);
    case 'open': return q.model;
    default: throw new Error(q.type);
  }
}

test('antwoordsleutels, nagerekende getallen, afleiders, eenheden en deelpunten',()=>{
  const {bank,run}=laad();
  const score=run('score'), zoek=id=>bank.vragen.find(q=>q.id===id);
  assert.deepEqual(bank.vragen.filter(q=>q.type==='getal').map(q=>q.id).sort().join(' '),Object.keys(getallen).sort().join(' '));
  for(const q of bank.vragen.filter(q=>q.type!=='open')){
    assert.equal(score(q,goed(q)).pt,q.p||1,q.id);
    assert.equal(score(q,null).pt,0,q.id);
    if(q.type==='mc'){
      for(const i of q.opts.keys()) if(i!==q.a) assert.equal(score(q,i).pt,0,q.id);
    }
    if(q.type==='getal'){
      const [a,eenheid]=getallen[q.id];
      assert.equal(q.eenheid,eenheid,q.id);
      assert.equal(score(q,getaltekst(a+1)).pt,0,q.id);
      if(eenheid) assert.equal(score(q,getaltekst(a)+' '+eenheid).pt,1,q.id);
      assert.equal(score(q,getaltekst(a)+' s').pt,0,q.id);
      for(const [fout,feedback] of q.fouten) assert.equal(score(q,getaltekst(fout)).msg,feedback,q.id);
    }
  }
  assert.equal(score(zoek('filter-droog-residu'),'0,015 kg').pt,1);
  assert.equal(score(zoek('stoffen-onderbouw-o3'),'residu').pt,0);
  assert.equal(score(zoek('filter-helder-zout'),[0]).pt,1);
  assert.equal(score(zoek('filter-helder-zout'),[0,2]).pt,0);
  assert.equal(score(zoek('dest-schema'),{0:'Hier verwarm je het mengsel.'}).pt,1);
  assert.equal(score(zoek('dest-fasen-volgorde'),[0,2,1]).pt,1);
  assert.equal(score(zoek('dest-fasen-volgorde'),[0,0,0]).pt,0);
});

test('volledige toets, score, zelfbeoordeling, foutfeedback en oefenadvies per niveau',()=>{
  const {bank,run,element,context,opslag}=laad();
  for(const niv of niveaus){
    context.st=instellingen(bank,niv,{mode:'toets',n:0});
    run('startToets(bank,st)');
    const qs=run('CUR.qs');
    const antwoorden=run('CUR.ans');
    for(const [i,q] of qs.entries()) antwoorden[i]=goed(q);
    run('finish()');
    assert.match(element('#tot').innerHTML,/Kijk hieronder de open vragen zelf na/);
    for(const [i,q] of qs.entries()) if(q.type==='open'){
      const box=element('#nk-'+i);
      assert.match(box.innerHTML,/Antwoordmodel/);
      box.querySelectorAll=()=>q.punten.map((_,k)=>({dataset:{pp:k}}));
      element('#oke-'+i).onclick();
    }
    const totalen=run('totals()');
    assert.equal(totalen.pt,totalen.mx);
    assert.match(element('#tot').innerHTML,/<b>100%<\/b>[\s\S]*<b>10<\/b>/);
    const historie=JSON.parse(opslag.get('toetslab-hist-scheidingslab'));
    assert.equal(historie.at(-1).niv,niv);
    assert.equal(historie.at(-1).cijfer,10);

    context.st=instellingen(bank,niv,{soort:'gesloten',n:0});
    run('startToets(bank,st)');
    const doelvragen=run('CUR.qs');
    const verkeerd=doelvragen.filter(q=>q.type==='mc'&&q.ftag==='begrip').slice(0,2);
    assert.equal(verkeerd.length,2);
    for(const [i,q] of doelvragen.entries()) run('CUR.ans')[i]=verkeerd.includes(q)?(q.a+1)%q.opts.length:goed(q);
    run('CUR.i=CUR.qs.indexOf(CUR.qs.find(q=>q.id==="'+verkeerd[0].id+'")); check()');
    assert.match(element('#fb').innerHTML,/Niet goed.*Het goede antwoord/);
    run('finish()');
    assert(run('adviezen(analyse())').some(a=>a.filter.tag==='begrip'));
    assert.match(element('#analyse').innerHTML,/Oefen 5 vragen hierover/);
  }
});
