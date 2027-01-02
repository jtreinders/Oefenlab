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
const BANKEN={
  // Labs zonder oefentoets (1-1-2027)
  'basketbal-spelregels':'lichamelijke-opvoeding','bewegingsanalyse-sport':'lichamelijke-opvoeding','oefenen-in-binas':'natuurkunde','papieren-brug':'techniek','koken-bruin-bakken':'koken',
  'massa-per-kubieke-centimeter':'natuurkunde','koken-het-ei':'koken','koken-emulsies-en-schuim':'koken','engels-literatuurgeschiedenis':'engels','rekenen-met-formules':'natuurkunde',
  'fotosynthese':'biologie','frans-literaire-begrippen':'frans','frans-literatuurgeschiedenis':'frans','fronten-en-klimaatverandering':'aardrijkskunde','frans-teksten-door-de-eeuwen':'frans',
  'grenzen-door-de-tijd':'geschiedenis','handbal-spelregels':'lichamelijke-opvoeding','grondstoffen-en-wereldhandel':'aardrijkskunde','hockey-spelregels':'lichamelijke-opvoeding','elektriciteit-in-huis':'natuurkunde',
  'industriele-revolutie':'geschiedenis','interbellum':'geschiedenis','klassiek-rekenen':'wiskunde','korfbal-spelregels':'lichamelijke-opvoeding','koude-oorlog':'geschiedenis',
  'eerste-stroomkringen':'techniek','landschappen':'aardrijkskunde','machten-van-tien':'wiskunde','materialen-verbinden':'techniek','osmose':'biologie',
  'platentektoniek':'aardrijkskunde','nederlands-rijm-en-vorm':'nederlands','koken-rijzen':'koken','schaal-van-het-heelal':'natuurkunde','schakelingen-berekenen':'natuurkunde',
  'nederlands-schematisch-samenvatten':'nederlands','stemrecht-en-grondwet':'geschiedenis','argumenteren':'nederlands','tactiek-teamsporten':'lichamelijke-opvoeding','technisch-tekenen':'techniek','temperatuurregeling':'biologie',
  'trainen-en-conditie':'lichamelijke-opvoeding','vaarbewijs':'overig','demografische-transitie-en-verstedelijking':'aardrijkskunde','voetbal-spelregels':'lichamelijke-opvoeding','volleybal-spelregels':'lichamelijke-opvoeding',
  'waterbeheer':'aardrijkskunde','eerste-wereldoorlog':'geschiedenis','tweede-wereldoorlog':'geschiedenis',
  'aandrijftechniek':'techniek',
  'kinetische-gastheorie':'hoger-onderwijs','kringprocessen':'hoger-onderwijs','entropie':'hoger-onderwijs','fasediagrammen':'hoger-onderwijs',
  'wet-van-gauss':'hoger-onderwijs','potentiaal-en-condensator':'hoger-onderwijs','magnetisch-veld-van-stromen':'hoger-onderwijs','inductie-en-zelfinductie':'hoger-onderwijs','wisselstroom-complex':'hoger-onderwijs','maxwell-en-golven':'hoger-onderwijs',
  'autotechniek':'techniek',
  'besturingstechniek':'techniek',
  'bouwtechniek':'techniek',
  'duurzame-energie':'techniek',
  'elektrische-auto':'techniek',
  'elektronica':'techniek',
  'fabricage':'techniek',
  'fiets':'techniek',
  'gebouwinstallaties':'techniek',
  'hijstechniek':'techniek',
  'installaties-in-huis':'techniek',
  'lastechniek':'techniek',
  'mechanismen':'techniek',
  'meettechniek':'techniek',
  'pneumatiek':'techniek',
  'pompen':'techniek',
  'procestechniek':'techniek',
  'productielijn':'techniek',
  'regeltechniek':'techniek',
  'robotica':'techniek',
  'schepen':'techniek',
  'storingzoeken':'techniek',
  'stroomnet':'natuurkunde',
  'thermische-machines':'techniek',
  'trein-en-spoor':'techniek',
  'turbines':'techniek',
  'vermogenselektronica':'techniek',
  'verspanen':'techniek',
  'vliegtuig':'techniek',
'nederlands-grammatica':'nederlands','nederlands-grammatica-2':'nederlands','nederlands-spelling':'nederlands','nederlands-spelling-2':'nederlands','nederlands-stijl':'nederlands','nederlands-woordenschat':'nederlands','nederlands-lezen':'nederlands','nederlands-fictie':'nederlands','engels-grammatica':'engels','frans-grammatica':'frans','frans-bovenbouw':'frans','duits-grammatica':'duits','duits-grammatica-2':'duits','duits-bovenbouw':'duits',
  'tijdvakken':'geschiedenis','jagers-boeren-oudheid':'geschiedenis','middeleeuwen':'geschiedenis','verlichting-en-revolutie':'geschiedenis','opstand-en-republiek':'geschiedenis','slavernij-en-kolonisatie':'geschiedenis','geluid':'natuurkunde','wolken-en-onweer':'natuurkunde','warmte':'natuurkunde','energie-en-vermogen':'natuurkunde','drijven-en-vloeistofdruk':'natuurkunde','ecosystemen':'biologie','hoeken-meten':'wiskunde','bevolking':'aardrijkskunde','vulkanen':'aardrijkskunde','wereldsteden-vs':'aardrijkskunde','randstad-en-wijk':'aardrijkskunde','zuid-amerika':'aardrijkskunde','landschapszones':'aardrijkskunde','globalisering':'aardrijkskunde','continenten-op-drift':'aardrijkskunde','gesteentekringloop':'aardrijkskunde','motoren':'techniek','bewegingsvergelijkingen':'hoger-onderwijs','potentiele-energie':'hoger-onderwijs','rotatie':'hoger-onderwijs','statica':'hoger-onderwijs','sterkteleer':'hoger-onderwijs','trillingen-en-lagrange':'hoger-onderwijs','atoombouw':'hoger-onderwijs','stereochemie':'hoger-onderwijs','quantummechanica':'natuurkunde','titreren':'scheikunde','schakelingen':'natuurkunde','evenwicht':'scheikunde','metalen':'scheikunde','ontleden':'scheikunde','broeikaseffect':'scheikunde','energie-bij-reacties':'scheikunde','reactiesnelheid-vwo':'scheikunde','spectrum':'natuurkunde','isotopen':'scheikunde','aromatische-substitutie':'hoger-onderwijs','logische-schakelingen':'techniek','elektromotoren':'techniek','constructies':'natuurkunde','stoom-en-warmte':'techniek','voortplanting':'biologie','ordening':'biologie','evolutie':'biologie','cellen':'biologie','hydrauliek':'techniek','overbrengingen':'techniek','warmtepomp':'techniek','plc':'techniek','lassen':'techniek','conformaties':'hoger-onderwijs','reactiemechanismen':'hoger-onderwijs','spectroscopie':'hoger-onderwijs','additie':'hoger-onderwijs','construeren':'wiskunde','gassen':'natuurkunde','materiaaleigenschappen':'natuurkunde','rekenen-met-letters':'wiskunde','bindingen':'scheikunde','chemisch-rekenen-vwo':'scheikunde','zuren-basen-vwo':'scheikunde','naamgeving':'scheikunde','reactiemechanismen-vwo':'scheikunde','materialen':'scheikunde','zouten-vwo':'scheikunde','analyse':'scheikunde','organische-reacties':'scheikunde','industriele-chemie':'scheikunde','polymeren':'scheikunde','biochemie':'scheikunde','redox':'scheikunde','rekenen-getallen':'wiskunde','rekenen-toepassen':'wiskunde','nask-start':'natuurkunde','natuurwetten-modellen':'natuurkunde','impuls-botsingen':'natuurkunde','energiebanden':'natuurkunde','energiebronnen':'natuurkunde','stoffen-om-je-heen':'scheikunde','luchtdruk':'natuurkunde','sensoren-en-automaten':'natuurkunde','medische-beeldvorming':'natuurkunde','sterrenlicht':'natuurkunde','lenzen':'natuurkunde','licht-en-schaduw':'natuurkunde','kleur-en-spectrum':'natuurkunde','breking':'natuurkunde','arbeid-en-energie':'natuurkunde','raaklijn-en-oppervlakte':'natuurkunde','magnetische-velden':'natuurkunde','elektrische-velden':'natuurkunde','golven':'natuurkunde','trillingen':'natuurkunde','kern-deeltjesprocessen':'natuurkunde','relativiteit':'natuurkunde','van-berg-tot-zandkorrel':'aardrijkskunde','kaarten-lezen':'aardrijkskunde','hoe-nederland-ontstond':'aardrijkskunde','hoogwater':'aardrijkskunde','zeestromen':'aardrijkskunde','voetafdruk':'aardrijkskunde','energietransitie':'aardrijkskunde','grondstof-tot-product':'aardrijkskunde','waterbalans':'aardrijkskunde','transport-in-planten':'biologie','fotosynthese-vwo':'biologie','spieren':'biologie','eiwitten-in-de-cel':'biologie','dissimilatie':'biologie','dna-veranderen':'biologie','genen-aan-uit':'biologie','dna-naar-eiwit':'biologie','dna-kopieren':'biologie','zintuigen':'biologie','zenuwstelsel':'biologie','haarvaten':'biologie','bloedgroepen':'biologie','vertering':'biologie','gaswisseling':'biologie','kringlopen':'biologie','hart-en-bloeddruk':'biologie','afweer':'biologie','nieren':'biologie','de-stad':'aardrijkskunde','hormonen':'biologie','hormonen-vmbo':'biologie','erfelijkheid':'biologie','zenuwstelsel-vmbo':'biologie','zintuigen-vmbo':'biologie','planten':'biologie','zenuwcellen':'biologie'};
// De andere drie NaSk-labs hebben nog geen leerroute. Houd de ontbrekende doelen expliciet.
const NOG_LOS={'nask-start':['vak','stof','nieuw','instrument','aflezen','onderzoek','ontwerpen']};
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

  // Een leerdoel zonder vragen voor een niveau laat de motor bij dat niveau weg.
  test(id+': een toets haalt vragen uit alle leerdoelen van het niveau',()=>{
    const {bank,run,context}=laad(id);const pick=run('pickQuestions'),forNiv=run('forNiv');
    for(const niv of bank.niveaus){
      const lds=Array.from(bank.leerdoelen,l=>l.id).filter(l=>bank.vragen.some(q=>q.ld===l&&forNiv(q,niv)));
      context.st={niv,mode:'toets',n:20,soort:'alle',lds};
      assert.deepEqual([...new Set(pick(bank,context.st).map(q=>q.ld))].sort(),[...lds].sort(),niv);
    }
  });

  test(id+': Zo leer je dit koppelt precies de verwachte leerdoelen',()=>{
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
    assert.deepEqual([...alle].filter(ld=>!gebruikt.has(ld)).sort(),[...(NOG_LOS[id]||[])].sort());
    if(id==='nask-start'){
      assert.deepEqual(Array.from(labs,l=>l.id),['veilig-werken']);
      assert.deepEqual(Array.from(labs[0].niveaus),['vmbo-bk','vmbo-kgt']);
      assert.deepEqual([...gebruikt].sort(),['brander','glas','veilig']);
    }
  });
}
