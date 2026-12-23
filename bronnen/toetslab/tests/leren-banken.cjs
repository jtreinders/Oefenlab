'use strict';
// Controle van de vragenbanken die voor Zo leer je dit zijn gemaakt (sinds 01-12-2026).
// Voeg een nieuwe bank toe aan BANKEN (bank-id: vak). Draai: node --test bronnen/toetslab/tests/leren-banken.cjs
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const test=require('node:test');
const vm=require('node:vm');

const site=path.resolve(__dirname,'../../../site');
const lees=bestand=>fs.readFileSync(path.join(site,bestand),'utf8');
const html=lees('toetslab/toetslab.html');
const BANKEN={'nederlands-grammatica':'nederlands','nederlands-grammatica-2':'nederlands','nederlands-spelling':'nederlands','nederlands-spelling-2':'nederlands','nederlands-stijl':'nederlands','nederlands-woordenschat':'nederlands','nederlands-lezen':'nederlands','nederlands-fictie':'nederlands','engels-grammatica':'engels','frans-grammatica':'frans','duits-grammatica':'duits',
<<<<<<< HEAD
  'geluid':'natuurkunde','ecosystemen':'biologie','hoeken-meten':'wiskunde','bevolking':'aardrijkskunde','motoren':'techniek','atoombouw':'hoger-onderwijs','stereochemie':'hoger-onderwijs','quantummechanica':'natuurkunde','titreren':'scheikunde','schakelingen':'natuurkunde','evenwicht':'scheikunde','metalen':'scheikunde','ontleden':'scheikunde','broeikaseffect':'scheikunde','energie-bij-reacties':'scheikunde','reactiesnelheid-vwo':'scheikunde','spectrum':'natuurkunde','isotopen':'scheikunde','aromatische-substitutie':'hoger-onderwijs','logische-schakelingen':'techniek','elektromotoren':'techniek','constructies':'natuurkunde','stoom-en-warmte':'techniek','voortplanting':'biologie','cellen':'biologie','hydrauliek':'techniek','overbrengingen':'techniek','warmtepomp':'techniek','plc':'techniek','lassen':'techniek','conformaties':'hoger-onderwijs','reactiemechanismen':'hoger-onderwijs','spectroscopie':'hoger-onderwijs','additie':'hoger-onderwijs','construeren':'wiskunde','gassen':'natuurkunde','materiaaleigenschappen':'natuurkunde','rekenen-met-letters':'wiskunde','bindingen':'scheikunde','chemisch-rekenen-vwo':'scheikunde','zuren-basen-vwo':'scheikunde','naamgeving':'scheikunde','reactiemechanismen-vwo':'scheikunde','materialen':'scheikunde','zouten-vwo':'scheikunde','analyse':'scheikunde','organische-reacties':'scheikunde','industriele-chemie':'scheikunde','polymeren':'scheikunde','biochemie':'scheikunde','redox':'scheikunde','rekenen-getallen':'wiskunde','rekenen-toepassen':'wiskunde','nask-start':'natuurkunde','natuurwetten-modellen':'natuurkunde','impuls-botsingen':'natuurkunde','energiebanden':'natuurkunde','kern-deeltjesprocessen':'natuurkunde','relativiteit':'natuurkunde','van-berg-tot-zandkorrel':'aardrijkskunde','kaarten-lezen':'aardrijkskunde','hoe-nederland-ontstond':'aardrijkskunde','hoogwater':'aardrijkskunde','zeestromen':'aardrijkskunde','voetafdruk':'aardrijkskunde','energietransitie':'aardrijkskunde','waterbalans':'aardrijkskunde','hart-en-bloeddruk':'biologie','afweer':'biologie','nieren':'biologie','de-stad':'aardrijkskunde','hormonen':'biologie','zenuwcellen':'biologie'};
=======
  'geluid':'natuurkunde','ecosystemen':'biologie','hoeken-meten':'wiskunde','bevolking':'aardrijkskunde','motoren':'techniek','atoombouw':'hoger-onderwijs','stereochemie':'hoger-onderwijs','quantummechanica':'natuurkunde','titreren':'scheikunde','schakelingen':'natuurkunde','evenwicht':'scheikunde','metalen':'scheikunde','ontleden':'scheikunde','broeikaseffect':'scheikunde','energie-bij-reacties':'scheikunde','reactiesnelheid-vwo':'scheikunde','spectrum':'natuurkunde','isotopen':'scheikunde','aromatische-substitutie':'hoger-onderwijs','logische-schakelingen':'techniek','elektromotoren':'techniek','constructies':'natuurkunde','stoom-en-warmte':'techniek','voortplanting':'biologie','cellen':'biologie','hydrauliek':'techniek','overbrengingen':'techniek','warmtepomp':'techniek','plc':'techniek','lassen':'techniek','conformaties':'hoger-onderwijs','reactiemechanismen':'hoger-onderwijs','spectroscopie':'hoger-onderwijs','additie':'hoger-onderwijs','construeren':'wiskunde','gassen':'natuurkunde','materiaaleigenschappen':'natuurkunde','rekenen-met-letters':'wiskunde','bindingen':'scheikunde','chemisch-rekenen-vwo':'scheikunde','zuren-basen-vwo':'scheikunde','naamgeving':'scheikunde','reactiemechanismen-vwo':'scheikunde','materialen':'scheikunde','zouten-vwo':'scheikunde','analyse':'scheikunde','organische-reacties':'scheikunde','industriele-chemie':'scheikunde','polymeren':'scheikunde','biochemie':'scheikunde','redox':'scheikunde','rekenen-getallen':'wiskunde','rekenen-toepassen':'wiskunde','nask-start':'natuurkunde','natuurwetten-modellen':'natuurkunde','impuls-botsingen':'natuurkunde','energiebanden':'natuurkunde','kern-deeltjesprocessen':'natuurkunde','relativiteit':'natuurkunde','van-berg-tot-zandkorrel':'aardrijkskunde','kaarten-lezen':'aardrijkskunde','hoe-nederland-ontstond':'aardrijkskunde','hoogwater':'aardrijkskunde','zeestromen':'aardrijkskunde','voetafdruk':'aardrijkskunde','energietransitie':'aardrijkskunde','grondstof-tot-product':'aardrijkskunde','waterbalans':'aardrijkskunde','afweer':'biologie','nieren':'biologie','de-stad':'aardrijkskunde','hormonen':'biologie','zenuwcellen':'biologie'};
>>>>>>> origin/main
// Oefentoets bij vier NaSk-labs; die labs hebben (nog) geen knop Zo leer je dit.
const ZONDER_LEREN=new Set(['nask-start']);
const TAAL=['nederlands','engels','frans','duits'];
const aanwezig=Object.keys(BANKEN).filter(id=>fs.existsSync(path.join(site,'toetslab/banken',id+'.vragen.js')));

function laad(id){
  const opslag=new Map(),elementen=new Map();
  function element(e){
    if(!elementen.has(e))elementen.set(e,{value:'',querySelectorAll:()=>[],querySelector:element,remove(){},setAttribute(){}});
    return elementen.get(e);
  }
  let start;
  const context=vm.createContext({
    console,URLSearchParams,setTimeout(){},location:{search:'?toets='+id},
    window:{addEventListener:(_n,fn)=>{start=fn;},scrollTo(){}},
    document:{body:{dataset:{}},querySelector:element},
    localStorage:{getItem:k=>opslag.get(k),setItem:(k,v)=>opslag.set(k,v)},
  });
  const run=code=>vm.runInContext(code,context);
  for(const [,bestand,script] of html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g))run(bestand?lees('toetslab/'+bestand):script);
  run('let seed=1; Math.random=()=> (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32;');
  start();
  return {bank:run(`TOETSLAB.banken.find(b=>b.id==="${id}")`),run,context};
}

function goed(q){
  switch(q.type){
    case 'mc': case 'mm': return q.a;
    case 'jo': return Object.fromEntries(Array.from(q.rij,([,waar],i)=>[i,waar?'juist':'onjuist']));
    case 'koppel': return Object.fromEntries(Array.from(q.paren,([,antwoord],i)=>[i,antwoord]));
    case 'woord': return q.a[0];
    case 'getal': return String(q.a);
    case 'volgorde': return q.items.map((_,i)=>i);
    default: throw new Error(q.type);
  }
}

test('alle banken uit de lijst bestaan',()=>assert.deepEqual(aanwezig,Object.keys(BANKEN)));

for(const id of aanwezig){
  test(id+': geldige vragen, leerdoelen en lablinks',()=>{
    const {bank,run}=laad(id);
    assert.ok(bank,'bank geladen');
    assert.equal(bank.vak,BANKEN[id]);
    const sleutel=q=>(String(q.q)+(q.rij?JSON.stringify(q.rij):'')+(q.paren?JSON.stringify(q.paren):'')+(q.opts?JSON.stringify(q.opts):'')+(q.type==='woord'?JSON.stringify(q.a):'')+(q.items?JSON.stringify(q.items):'')).toLowerCase();
    const anderen=run(`TOETSLAB.banken.filter(b=>b.id!=="${id}")`).flatMap(b=>b.vragen).map(sleutel);
    const ids=new Set(),gebruikt=new Set(),zelf=new Set();
    for(const q of bank.vragen){
      assert(!ids.has(q.id),'dubbel id '+q.id);ids.add(q.id);
      assert(!zelf.has(sleutel(q)),'dubbele vraag '+q.id);zelf.add(sleutel(q));
      assert(bank.leerdoelen.some(l=>l.id===q.ld),q.id);gebruikt.add(q.ld);
      assert(['R','T1','T2','I'].includes(q.rtti),q.id);
      assert(q.uitleg,q.id);
      assert(['mc','mm','jo','koppel','woord','getal','volgorde','open'].includes(q.type),q.id+' type '+q.type);
      if(q.type==='volgorde')assert(q.items.length>1&&new Set(q.items).size===q.items.length,q.id+': volgorde');
      if(q.opts)assert.equal(new Set(q.opts).size,q.opts.length,q.id);
      if(q.type==='mm')assert(q.a.length>1&&q.a.every(i=>i>=0&&i<q.opts.length),q.id);
      if(q.type==='mc')assert(q.a>=0&&q.a<q.opts.length,q.id);
      if(q.type==='koppel')assert.equal(new Set(q.paren.map(p=>p[1])).size,q.paren.length,q.id+': rechterkant dubbel');
      // Taalbanken spellen exact; bij andere vakken mag de Toetslab kleine typfouten goedrekenen (bijv. orgaannamen).
      if(q.type==='woord'&&TAAL.includes(BANKEN[id]))assert.equal(q.exact,'taal',q.id+': taalvraag zonder exact');
      if(q.type==='woord'&&q.exact!==undefined)assert(['taal','formule','naam'].includes(q.exact),q.id+': onbekende exact');
      assert(!anderen.includes(sleutel(q)),'vraag staat al in een andere bank: '+q.id);
    }
    for(const l of bank.leerdoelen){
      assert(gebruikt.has(l.id),'leerdoel zonder vragen: '+l.id);
      assert(bank.vragen.filter(q=>q.ld===l.id).length>=3,'te weinig vragen bij '+l.id);
      const pad=new URL(l.lab[0],'https://test.invalid/toetslab/toetslab.html').pathname;
      assert(fs.existsSync(path.join(site,pad.endsWith('/')?pad+'index.html':pad)),'lablink bestaat niet: '+l.lab[0]);
    }
  });

  test(id+': goed antwoord geeft de volle punten, leeg 0',()=>{
    const {bank,run}=laad(id);const score=run('score');
    for(const q of bank.vragen){
      if(q.type==='open')continue; // de leerling kijkt zelf na
      assert.equal(score(q,goed(q)).pt,q.p||1,q.id);
      assert.equal(score(q,null).pt,0,q.id);
      // Accenten en umlauts tellen mee: zonder accent is het antwoord fout.
      const kaal=q.type==='woord'?q.a[0].normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss'):null;
      if(q.exact&&kaal&&kaal!==q.a[0]&&!q.a.includes(kaal))assert.equal(score(q,kaal).pt,0,q.id+' zonder accent');
    }
  });

  test(id+': een toets haalt vragen uit alle leerdoelen',()=>{
    const {bank,run,context}=laad(id);const pick=run('pickQuestions');
    context.st={niv:bank.niveaus[0],mode:'toets',n:20,soort:'alle',lds:Array.from(bank.leerdoelen,l=>l.id)};
    const qs=pick(bank,context.st);
    assert.equal(new Set(qs.map(q=>q.ld)).size,bank.leerdoelen.length);
  });

  if(!ZONDER_LEREN.has(id))test(id+': Zo leer je dit gebruikt alle leerdoelen van deze bank',()=>{
    const ctx={window:{}};vm.createContext(ctx);vm.runInContext(lees('leren/labs.js'),ctx);
    const labs=ctx.window.LEREN_LABS.filter(l=>l.banken.some(b=>b.bank===id));
    assert(labs.length>=1,'minstens één lab');
    const {bank}=laad(id);
    const alle=new Set(Array.from(bank.leerdoelen,l=>l.id)),gebruikt=new Set();
    for(const lab of labs){
      for(const l of lab.banken.find(b=>b.bank===id).ld){assert(alle.has(l),lab.id+': onbekend leerdoel '+l);gebruikt.add(l);}
      const bestand=lab.bestand.replace(/^\.\.\//,'').split('?')[0];
      assert.match(lees(bestand.endsWith('/')?bestand+'index.html':bestand),new RegExp('leren/index\\.html\\?lab='+lab.id+'"'),lab.id+': knop');
    }
    assert.deepEqual([...gebruikt].sort(),[...alle].sort(),'niet alle leerdoelen hangen aan een lab');
  });
}
