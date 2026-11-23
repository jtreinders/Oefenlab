'use strict';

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
    if(!elementen.has(id)){
      const node={value:'',querySelectorAll:()=>[],querySelector:element,remove(){},setAttribute(){}};
      elementen.set(id,node);
    }
    return elementen.get(id);
  }
  let start;
  const context=vm.createContext({
    console,URLSearchParams,setTimeout(){},location:{search:'?toets=stoffenlab'},
    window:{addEventListener:(_naam,fn)=>{start=fn;},scrollTo(){}},
    document:{body:{dataset:{}},querySelector:element},
    localStorage:{getItem:key=>opslag.get(key),setItem:(key,v)=>opslag.set(key,v)},
  });
  const run=code=>vm.runInContext(code,context);
  for(const [,bestand,script] of html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)){
    run(bestand?lees('toetslab/'+bestand):script);
  }
  run('let seed=1; Math.random=()=> (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32;');
  start();
  const bank=run('TOETSLAB.banken.find(b=>b.id==="stoffenlab")');
  context.bank=bank;
  return {bank,run,element,opslag,context};
}
const familie=q=>q.familie||q.id;
const aantallen=vragen=>new Set(vragen.map(familie)).size;
const instellingen=(bank,niv,extra={})=>({
  niv,mode:'oefen',n:25,soort:'alle',lds:Array.from(bank.leerdoelen,l=>l.id),...extra,
});

test('de webpagina laadt de bank, bronvragen, afbeeldingen en geldige uitleglinks',()=>{
  const {bank,run,element}=laad();
  assert.match(element('#app').innerHTML,/vmbo BB[\s\S]*vmbo KB[\s\S]*vmbo TL/);
  assert.deepEqual(Array.from(bank.niveaus),niveaus);
  const andereBanken=run('TOETSLAB.banken.filter(b=>b.id!=="stoffenlab")');
  const alleBronvragen=andereBanken.flatMap(b=>b.vragen);
  const tekst=q=>[q.q,q.ctx||'',q.fig||''].join(' ').toLowerCase().replace(/\s+/g,' ').trim();
  const bestaandeTeksten=new Set(alleBronvragen.map(tekst));
  const families=new Map(), ids=new Set();
  for(const q of bank.vragen){
    assert(!ids.has(q.id),q.id);
    ids.add(q.id);
    assert(bank.leerdoelen.some(l=>l.id===q.ld),q.id);
    assert(q.niv.length>0&&q.niv.every(n=>niveaus.includes(n)),q.id);
    assert(['R','T1','T2','I'].includes(q.rtti),q.id);
    if(families.has(familie(q))) assert.equal(families.get(familie(q)),q.ld,q.id);
    families.set(familie(q),q.ld);
    const bron=andereBanken.find(b=>q.id.startsWith(b.id+'-'));
    if(bron) assert(bron.vragen.some(v=>v.id===q.id.slice(bron.id.length+1)),q.id);
    else assert(!bestaandeTeksten.has(tekst(q)),q.id);
    assert(q.type==='open'?q.model&&q.punten.reduce((som,[,p])=>som+p,0)===q.p:q.uitleg,q.id);
    if(q.opts) assert.equal(new Set(q.opts).size,q.opts.length,q.id);
    if(q.fig) assert.match(run('figHTML')(q.fig),q.fig.startsWith('ghs:')?/<img[^>]+alt="[^"]+"/:/<svg[^>]+aria-label="[^"]+"/,q.id);
  }
  const lab=lees('scheikunde/stoffenlab.html');
  for(const l of bank.leerdoelen){
    const link=new URL(l.lab[0],'https://test.invalid/toetslab/toetslab.html');
    assert.equal(link.pathname,'/scheikunde/stoffenlab.html');
    const onderdeel=link.searchParams.get('onderdeel');
    const niveau=link.searchParams.get('niveau');
    assert.match(lab,new RegExp(`'${onderdeel}${niveau==='onder'?':o':''}'`),l.id);
    assert(lab.includes('id="tab-'+link.searchParams.get('tab')+'"'),l.id);
  }
  const cilinder=bank.vragen.find(q=>q.id==='maatcilinder-schaal').fig;
  assert.match(cilinder,/M46 64 Q77 76 108 64/); // kwadratische curve: laagste punt y=70
  assert.match(cilinder,/M98 70 H109/); // 34 mL bij y=70
});

test('540 trekkingen, volledige en kleine selecties op alle niveaus',()=>{
  const {bank,run,element,opslag}=laad();
  const pick=run('pickQuestions'), beschikbaar=run('beschikbareVragen');
  for(const niv of niveaus){
    const opties=instellingen(bank,niv);
    const voorraad=aantallen(beschikbaar(bank,opties));
    assert(voorraad>=80&&voorraad<=120,niv);
    assert.equal(pick(bank,{...opties,n:0}).length,voorraad);
    for(const soort of ['alle','open','gesloten']){
      for(const n of [10,15,25]) for(let i=0;i<20;i++){
        const st={...opties,soort,n};
        const pool=beschikbaar(bank,st);
        const gekozen=pick(bank,st);
        assert.equal(gekozen.length,n);
        assert.equal(aantallen(gekozen),n);
        assert(gekozen.every(q=>pool.includes(q)));
        if(soort==='alle'){
          assert.equal(new Set(gekozen.map(q=>q.ld)).size,new Set(pool.map(q=>q.ld)).size);
          const reken=q=>(q.type==='bereken'||q.reken)&&bank.leerdoelen.find(l=>l.id===q.ld).rekenminimum;
          assert(gekozen.filter(reken).length>=Math.min(aantallen(pool.filter(reken)),Math.max(2,Math.round(n*.2))));
        }
      }
    }
    for(const ld of opties.lds){
      const klein={...opties,lds:[ld]};
      const gekozen=pick(bank,klein);
      assert.equal(gekozen.length,aantallen(beschikbaar(bank,klein)));
      assert(gekozen.every(q=>q.ld===ld));
    }
    const st={...opties,lds:['deeltjes']};
    const aantal=pick(bank,st).length;
    opslag.set('toetslab-pref-stoffenlab',JSON.stringify(st));
    run('renderToets(bank.id)');
    assert.match(element('#app').innerHTML,new RegExp(`Je toets krijgt ${aantal} van de 25 gevraagde vragen`));
    element('#go').onclick();
    assert.equal(run('CUR.qs.length'),aantal);
    assert(run('CUR.qs.every(q=>q.ld==="deeltjes")'));
  }
  opslag.set('toetslab-pref-stoffenlab',JSON.stringify({niv:niveaus[0],n:10,lds:['traject']}));
  run('renderToets(bank.id)');
  assert.match(element('#app').innerHTML,/id="go"[^>]+disabled/);
});

const rekenAntwoorden={
  'stoffen-onderbouw-ma1':[162.5-85,'g'],
  'stoffen-onderbouw-vo2':[5*4*3,'cm³'],
  'stoffen-onderbouw-vo3':[52-40,'cm³'],
  'stoffen-onderbouw-d1':[54/20,'g/cm³'],
  'stoffen-en-mengsels-r2':[92/0.92,'cm³'],
  'stoffen-en-mengsels-r3':[0.92*1000,'g'],
  'tarra-aflezen':[37.6,'g'],
  'massa-erbij':[134-122,'g'],
  'massa-eruit':[450-370,'g'],
  'massa-tot-streep':[25-18,'g'],
  'negatief-tarra':[32,'g'],
  'maatcilinder-schaal':[30+2*2,'mL'],
  'maatcilinder-verdelen':[60/3,'mL'],
  'blok-gekanteld':[4*3*2,'cm³'],
  'maatcilinder-vooruit':[45+15,'mL'],
  'massa-per-kubus':[12/4,'g'],
  'massa-verschil-buisjes':[(47-10)-(42-10),'g'],
  'dichtheid-waterstand':[36/(45-30),'g/cm³'],
  'dichtheid-koud-warm':[84/105,'g/cm³'],
  'smeltpunt-uit-tabel':[40,'°C'],
  'kookpunt-uit-grafiek':[100,'°C'],
};
const antwoordGetal=n=>String(n).replace('.',',');
const invulReken=(q,a,e)=>({f:q.formule[0],in:Object.fromEntries(
  Object.entries(q.vars).map(([k,n])=>[k,antwoordGetal(n)])),a:antwoordGetal(a),e});

function goed(q){
  switch(q.type){
    case 'mc': case 'mm': return q.a;
    case 'jo': return Object.fromEntries(Array.from(q.rij,([,waar],i)=>[i,waar?'juist':'onjuist']));
    case 'koppel': return Object.fromEntries(Array.from(q.paren,([,antwoord],i)=>[i,antwoord]));
    case 'volgorde': return Array.from(q.items,(_,i)=>i);
    case 'woord': return q.a[0];
    case 'getal': return antwoordGetal(rekenAntwoorden[q.id][0]);
    case 'bereken': return invulReken(q,...rekenAntwoorden[q.id]);
    case 'open': return q.model;
    default: throw new Error(q.type);
  }
}

test('alle gesloten sleutels en getallen scoren, inclusief eenheden en deelpunten',()=>{
  const {bank,run}=laad();
  const score=run('score');
  const numeriek=bank.vragen.filter(q=>q.type==='getal'||q.type==='bereken');
  assert.equal(numeriek.length,Object.keys(rekenAntwoorden).length);
  for(const q of bank.vragen.filter(q=>q.type!=='open')){
    assert.equal(score(q,goed(q)).pt,q.p||1,q.id);
    assert.equal(score(q,null).pt,0,q.id);
  }
  for(const q of numeriek){
    const [a,eenheid]=rekenAntwoorden[q.id];
    assert.equal(q.eenheid,eenheid,q.id);
    if(q.type==='getal') assert.equal(score(q,antwoordGetal(a+1)).pt,0,q.id);
    else {
      const fout=score(q,invulReken(q,a,'kg'));
      assert.equal(fout.pt,2,q.id);
      assert.equal(fout.atag,'eenheid',q.id);
    }
  }
  const volume=bank.vragen.find(q=>q.id==='stoffen-onderbouw-vo3');
  assert.equal(score(volume,'12 mL').pt,1);
  assert.equal(score(volume,'0,012 L').pt,1);
  assert.equal(score(volume,'12 g').pt,0);
});

test('oefenfeedback, toetsresultaat, zelfbeoordeling en advies voor BB, KB en TL',()=>{
  const {bank,run,element,opslag,context}=laad();
  const pick=run('pickQuestions'), score=run('score');
  for(const niv of niveaus){
    context.st=instellingen(bank,niv,{mode:'toets'});
    run('startToets(bank,st)');
    const vragen=run('CUR.qs');
    assert.equal(vragen.length,25);
    for(const [i,q] of vragen.entries()) run('CUR.ans')[i]=goed(q);
    run('finish()');
    assert.match(element('#tot').innerHTML,/Kijk hieronder de open vragen zelf na/);
    assert.match(element('#analyse').innerHTML,/Daarna krijg je hier advies/);
    for(const [i,q] of vragen.entries()) if(q.type==='open'){
      const box=element('#nk-'+i);
      assert.match(box.innerHTML,/Antwoordmodel/);
      box.querySelectorAll=()=>q.punten.map((_,k)=>({dataset:{pp:k}}));
      element('#oke-'+i).onclick();
    }
    const totalen=run('totals()');
    assert.equal(totalen.pt,totalen.mx);
    assert.match(element('#tot').innerHTML,/100%/);
    assert.match(element('#analyse').innerHTML,/Sterk gedaan/);
    assert.equal(JSON.parse(opslag.get('toetslab-hist-stoffenlab')).at(-1).niv,niv);

    const st=instellingen(bank,niv,{n:10,lds:['mengsels'],soort:'gesloten'});
    const qs=pick(bank,st);
    const foutvragen=qs.filter(q=>q.type==='mc'&&q.ftag==='mengseltype').slice(0,2);
    assert.equal(foutvragen.length,2);
    context.st=st;
    run('startToets(bank,st)');
    const eerste=run('CUR.qs[0]');
    context.eerste=eerste;
    context.openAntwoord=goed(eerste);
    run('showFb(eerste,score(eerste,openAntwoord))');
    assert.match(element('#fb').innerHTML,/Goed!/);

    context.voorbeeld=foutvragen[0];
    const fout=q=>q.a===0?1:0;
    context.foutAntwoord=fout(foutvragen[0]);
    run('showFb(voorbeeld,score(voorbeeld,foutAntwoord))');
    assert.match(element('#fb').innerHTML,/Niet goed.*Het goede antwoord/);

    const antwoordset=qs.map(q=>goed(q));
    const resultaten=qs.map((q,k)=>score(q,antwoordset[k]));
    context.qs=qs;
    context.antwoordset=antwoordset;
    context.resultaten=resultaten;
    run('CUR.qs=qs; CUR.ans=antwoordset; CUR.res=resultaten;');
    for(const [i,q] of foutvragen.entries()){
      const k=qs.indexOf(q);
      antwoordset[k]=fout(q);
      resultaten[k]=score(q,antwoordset[k]);
      const advies=run('adviezen(analyse())');
      assert.equal(advies.some(a=>a.filter.tag==='mengseltype'),i===1);
    }
    const gericht={...st,soort:'alle',n:5,filter:{tag:'mengseltype'}};
    const vervolg=pick(bank,gericht);
    assert(vervolg.length>=3&&vervolg.every(q=>q.ftag==='mengseltype'));
  }
});
