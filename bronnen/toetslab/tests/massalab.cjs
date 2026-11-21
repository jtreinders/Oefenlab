'use strict';

const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const test=require('node:test');
const vm=require('node:vm');

const src=path.resolve(__dirname,'../src');
const bankBestand='banken/massalab.vragen.js';
const lees=bestand=>fs.readFileSync(path.join(src,bestand),'utf8');
const scheikunde=path.resolve(__dirname,'../../../site/scheikunde');
const nl=x=>String(x).replace('.',',');
const koppels=(...antwoorden)=>Object.fromEntries(antwoorden.map((antwoord,i)=>[i,antwoord]));
const maakBereken=(f,invulling,a,e)=>({f:f.split(' '),in:invulling,a:nl(a),e});

// Leeswaarden uit de opgaven, zelfstandig uitgewerkt. Er wordt geen antwoord,
// tolerantiewaarde, conversiefactor of oplossingsstap uit de bank ingelezen.
const getalAntwoorden={
  'massa-nh3':[14+3,'u'],
  'massa-ammoniumsulfaat':[(280+80+321+640)/10,'u'],
  'atoommassa-terugrekenen':[(102-48)/2,'u'],
  'massa-uit-tabel':[36+8+16,'u'],
  'massa-twee-formules':[44-28,'u'],
  'aandeel-zwavel-in-zuur':[32100/981,'%',1],
  'aandeel-rest-drie-soorten':[100-49.5,'%'],
  'aandeel-wegen-zelfde-stikstof':[5*32/20,'kg'],
  'aandeel-kalk-in-steen':[120*3/4*2/5,'g'],
  'aandeel-natrium-per-portie':[1000*39/100,'mg'],
  'massabehoud-ontleding':[(100-44)/10,'g'],
  'massabehoud-dop-en-vat':[122-58,'g'],
  'massabehoud-afgas':[(1462-1426)/10,'g'],
  'massabehoud-roest-gram':[840/1000,'g'],
  'massabehoud-twee-stromen':[(120+8-115)/10,'kg'],
  'massabehoud-percent-verlies':[(25-20)*100/25,'%'],
  'rekenbasis-oxidatie-al':[4*27+6*16,'u'],
  'rekenbasis-ammoniak-totaal':[2*(14+3),'u'],
  'rekenbasis-producten-percentage':[8800/142,'%',1],
  'rekenbasis-verschil-notaties':[2*(30-14),'u'],
  'rekenbasis-ontbrekende-coefficient':[(1710-440)/635,''],
  'rekenbasis-beginstof-aandeel':[48600/(486+440),'%',1],
  'massaverhouding-tabel':[3*14,'g'],
  'massaverhouding-vereenvoudigen':[50/20,''],
  'massaverhouding-product-terug':[4*28/70,'kg'],
  'massaverhouding-twee-producten':[13.2*9/22,'g'],
  'massaverhouding-van-hele-mengsel':[45*2/5,'kg'],
  'massaverhouding-mengsel-als-grondstof':[8*0.7,'kg'],
  'massaverhouding-eenheden-omzetten':[200*3/8,'g'],
  'massaverhouding-per-doos':[4938/400,'g',2],
  'overmaat-rest-rekenen':[18-3*5,'g'],
  'overmaat-productmassa':[8+9,'g'],
  'overmaat-aanvullen':[4*2-5.5,'g'],
  'overmaat-beginmassa-terug':[3*3+3.5,'g'],
  'overmaat-dicht-bij-grens':[(801-800)/100,'g',2],
  'overmaat-eenheden-bij-grens':[32-(48.6*32/48.6),'g'],
  'overmaat-massabalans':[30-26,'g'],
  'overmaat-hoeveel-proef-series':[2*3+3*3,'g'],
  'zout-zuurstof-uit-meting':[(1507-1187)/100,'g'],
  'zout-aandeel-koper-uit-meting':[127000/1590,'%',1],
  'zout-theorie-naar-monster':[4*1270/1591,'g',2],
};
const berekenAntwoorden={
  'aandeel-zuurstof-kalk':maakBereken('massa% = m(deel) : m(totaal) × 100%',
    {'m(deel)':3*16,'m(totaal)':40.1+12+48},48,'%'),
  'aandeel-totaal-uit-deel':maakBereken('m(totaal) = m(deel) : massa% × 100',
    {'m(deel)':36,'massa%':45},36/0.45,'g'),
  'massabehoud-zijde-optellen':maakBereken('m(product) = m(A) + m(B)',
    {'m(A)':12.4,'m(B)':7.6},(124+76)/10,'g'),
};

// Kwantitatieve vragen met een ander antwoordtype.
const keuzeAntwoorden={
  'atoommassa-aflezen':'24,3',
  'haakjes-tellen':['1 Ca','2 O','2 H'],
  'massa-zuurstofdeeltjes':koppels(...[1,2,4].map(n=>`${n*16},0 u`)),
  'massapercentage-bereiksgrens':koppels('juist','juist','onjuist'),
  'aandeel-etiketten':4*0.2>2*0.3?'B':'A',
  'aandeel-beide-uitspraken':['H komt het vaakst voor.','C levert de grootste massabijdrage.'],
  'rekenbasis-rijen-controleren':koppels('juist','onjuist','juist'),
  'volgorde-verhouding':'32,0',
  'overmaat-kiezen-met-verhouding':7>9*2/3?'B':'A',
  'overmaat-exact-verhouding':'Van beide 0 g.',
  'zout-theorie-vergelijking-tin': 'Alleen SnO₂ past.',
  'zout-formule-bij-meetwaarde':'Fe₃O₄',
  'zout-afleiden-uit-niet-metaal':'CuCl₂',
  'zout-metingen-overlap':'Beide formules passen binnen de onzekerheid.',
};

function laad(){
  const elementen=new Map();
  const opslag=new Map();
  const element=id=>{
    if(!elementen.has(id)) elementen.set(id,{innerHTML:'',querySelectorAll:()=>[],querySelector:element,remove(){}});
    return elementen.get(id);
  };
  const context=vm.createContext({
    window:{addEventListener(){},scrollTo(){}},
    document:{body:{dataset:{}},querySelector:element},
    localStorage:{getItem:id=>opslag.get(id),setItem:(id,x)=>opslag.set(id,x)},
    setTimeout(){},
  });
  const run=script=>vm.runInContext(script,context);
  run(lees('engine.js'));
  run(lees(bankBestand));
  run('let seed=231; Math.random=()=> (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32;');
  const b=run('TOETSLAB.banken[0]');
  return {b,context,element,opslag,run,score:run('score'),pick:run('pickQuestions')};
}
function instellingen(b,extra={}){
  return {niv:'vmbo-gt',mode:'toets',soort:'alle',n:15,lds:b.leerdoelen.map(l=>l.id),...extra};
}

test('105 unieke vragen met niveau, leerjaar, RTTI, leerdoel, feedback en lablink',()=>{
  const {b}=laad();
  assert.equal(b.vragen.length,105);
  for(const sleutel of ['id','familie','q']) assert.equal(new Set(b.vragen.map(q=>q[sleutel])).size,b.vragen.length);
  for(const l of b.leerdoelen){
    assert.equal(b.vragen.filter(q=>q.ld===l.id).length,15);
    assert.equal(path.resolve(scheikunde,l.lab[0]),path.join(scheikunde,'massalab.html'));
    assert(fs.existsSync(path.resolve(scheikunde,l.lab[0])));
  }
  for(const q of b.vragen){
    assert(b.leerdoelen.some(l=>l.id===q.ld),q.id);
    assert.deepEqual(Array.from(q.niv),['vmbo-gt'],q.id);
    assert(q.jaren.length>0&&q.jaren.every(j=>j===3||j===4),q.id);
    assert(['R','T1','T2','I'].includes(q.rtti),q.id);
    if(q.opts) assert.equal(new Set(q.opts).size,q.opts.length,q.id);
    if(q.type==='open'){
      assert(q.model&&q.punten.length>1,q.id);
      assert.equal(q.punten.reduce((t,[,p])=>t+p,0),q.p,q.id);
    }else assert(q.uitleg,q.id);
  }
});

test('alle getalantwoorden, eenheden, afronding, grenswaarden en foutmeldingen',()=>{
  const {b,score,run}=laad();
  const vragen=b.vragen.filter(q=>q.type==='getal');
  assert.equal(vragen.length,Object.keys(getalAntwoorden).length);
  const alternatieven={g:['mg',1000],kg:['g',1000],mg:['g',0.001]};
  for(const q of vragen){
    const [precies,eenheid,dec]=getalAntwoorden[q.id];
    const stap=dec?10**(-dec):0;
    const afgerond=dec?Math.round((precies+1e-12)/stap)*stap:precies;
    assert(Math.abs(q.a-afgerond)<1e-9,q.id);
    assert.equal(q.eenheid||'',eenheid,q.id);
    assert.equal(q.dec,dec,q.id);
    assert(Math.abs(q.tol-(dec?stap/2+1e-9:1e-8))<1e-12,q.id);
    for(const goed of [String(precies),nl(afgerond),nl(afgerond*1000)+'/1000']){
      assert.equal(score(q,goed).pt,1,`${q.id}: ${goed}`);
    }
    if(eenheid) assert.equal(score(q,`${nl(afgerond)} ${eenheid}`).pt,1,q.id);
    if(alternatieven[eenheid]){
      const [ander,factor]=alternatieven[eenheid];
      assert.equal(score(q,`${nl(afgerond*factor)} ${ander}`).pt,1,q.id);
    }
    for(const fout of ['','NaN','1/0','1,2,3',`${nl(afgerond)} cm`,`${nl(afgerond)} u g`,nl(afgerond+(stap||0.01))]){
      assert.equal(score(q,fout).pt,0,`${q.id}: ${fout}`);
    }
    for(const [waarde,melding] of q.fouten||[]){
      const r=score(q,nl(waarde));
      assert.equal(r.pt,0,q.id);
      assert.equal(r.msg,melding,q.id);
    }
  }
  const vind=id=>vragen.find(q=>q.id===id);
  assert.equal(score(vind('massaverhouding-per-doos'),'12,345').pt,1);
  assert.equal(score(vind('massaverhouding-per-doos'),'12,34').pt,0);
  assert.equal(score(vind('massaverhouding-per-doos'),'12,356').pt,0);
  assert.equal(score(vind('overmaat-eenheden-bij-grens'),'0 mg').pt,1);
  assert.equal(score(vind('overmaat-dicht-bij-grens'),'0 g').pt,0);
  assert.equal(score(vind('overmaat-dicht-bij-grens'),'10 mg').pt,1);
  // Een bestaande maatvraag zonder schakelaar voor % krijgt geen extra eenheid.
  assert(Number.isNaN(run('maatGetal')({maatinvoer:true,eenheidConversies:{cm:1}},'6 %')));
});

test('stapberekeningen, getaltegels, foute eenheid en deelpunten',()=>{
  const {b,run,score,element}=laad();
  const vragen=b.vragen.filter(q=>q.type==='bereken');
  assert.equal(vragen.length,Object.keys(berekenAntwoorden).length);
  for(const q of vragen){
    const goed=berekenAntwoorden[q.id];
    assert.equal(q.eenheid,goed.e,q.id);
    assert.equal(score(q,goed).pt,3,q.id);
    assert.equal(score(q,{...goed,f:[]}).pt,2,q.id);
    const foutEenheid=score(q,{...goed,e:'u'});
    assert.equal(foutEenheid.pt,2,q.id);
    assert.equal(foutEenheid.atag,'eenheid',q.id);
    assert.equal(score(q,{...goed,in:{}}).pt,2,q.id);
    for(const [a,melding] of q.fouten){
      const r=score(q,{...goed,a:nl(a)});
      assert.equal(r.pt,2,q.id);
      assert.equal(r.msg,melding,q.id);
    }
    const kopie={...q};
    run('CUR={tegels:true}');
    run('RENDER.bereken')(kopie,element('#inv'),null,()=>{},false);
    assert.equal(kopie._ta.filter(a=>score(q,{...goed,a}).pt===3).length,1,q.id);
    assert(!q.afl.some(a=>Object.values(goed.in).some(v=>Math.abs(a-v)<=Math.abs(v)*0.011)),q.id);
  }
});

test('kwantitatieve keuze- en open vragen hebben gecontroleerde antwoorden',()=>{
  const {b,score}=laad();
  for(const [id,antwoord] of Object.entries(keuzeAntwoorden)){
    const q=b.vragen.find(v=>v.id===id);
    const invoer=q.type==='mc'?q.opts.indexOf(antwoord)
      :q.type==='mm'?antwoord.map(a=>q.opts.indexOf(a)):antwoord;
    assert.equal(score(q,invoer).pt,q.p||1,id);
    if(q.type==='mc') for(const [i] of q.opts.entries()) if(i!==invoer) assert.equal(score(q,i).pt,0,id);
  }

  const afgerond=x=>nl(Number(x.toFixed(1)));
  const percentageTin=o=>100*118.7/(118.7+o*16);
  assert.equal(afgerond(percentageTin(1)),'88,1');
  assert.equal(afgerond(percentageTin(2)),'78,8');
  assert.equal(afgerond(100*63.5/(63.5+2*35.5)),nl(100-52.8));
  const oxiden=[55.8/71.8,111.6/159.6,167.4/231.4].map(f=>100*f);
  assert.deepEqual(oxiden.map(afgerond),['77,7','69,9','72,3']);
  assert.deepEqual(oxiden.map(f=>Math.abs(72.2-f)<=0.3),[false,false,true]);
  assert(oxiden.slice(1).every(f=>Math.abs(f-71.1)<=1.5));
  const openModellen={
    'massa-veel-atomen':[`${nl(12+4)},0 u`,`${nl(2*35.5)},0 u`],
    'verkeerde-haakjes':[`${nl((401+2*(160+10))/10)} u`],
    'massabehoud-deeltjes-en-moleculen':['twee C-atomen','vier O-atomen'],
    'massabehoud-meting-beoordelen':[`${nl((15632-15631)/100)} g`],
    'rekenbasis-correctie-zwavel':[`${nl((2*641+320)/10)} u`],
    'rekenbasis-index-mag-niet':['4 H en 2 O','2 H en 2 O'],
    'massaverhouding-paar-bewijs':[`${nl(9*9/6)} g`],
    'overmaat-minder-massa-toch-over':[`${20/5} g B nodig`],
    'overmaat-meetfout-rond-grens':[nl((801-2)/100),nl((801+2)/100)],
    'zout-uit-massatoename-naar-theorie':[`${nl((558+214)/100)} g`,`${afgerond(55800/772)}%`,'Fe₃O₄'],
  };
  for(const [id,fragmenten] of Object.entries(openModellen)){
    const {model}=b.vragen.find(q=>q.id===id);
    assert(fragmenten.every(s=>model.includes(s)),id);
  }
});

test('toetsselectie met 10, 15 en 25 vragen, per leerjaar en vraagfilter',()=>{
  const {b,pick}=laad();
  for(const jaar of [0,3,4]) for(const soort of ['alle','open','gesloten']){
    for(const n of [10,15,25]) for(let beurt=0;beurt<20;beurt++){
      const qs=pick(b,instellingen(b,{n,jaar,soort}));
      assert.equal(qs.length,n);
      assert.equal(new Set(qs.map(q=>q.familie)).size,n);
      assert(qs.every(q=>!jaar||q.jaren.includes(jaar)));
      const perDoel=b.leerdoelen.map(l=>qs.filter(q=>q.ld===l.id).length);
      assert(Math.min(...perDoel)>=1);
      const isOpen=q=>['getal','open','woord'].includes(q.type);
      if(soort==='open') assert(qs.every(q=>isOpen(q)||q.type==='bereken'));
      if(soort==='gesloten') assert(qs.every(q=>!isOpen(q)));
      assert(qs.filter(q=>q.reken||q.type==='bereken').length>=Math.max(2,Math.round(n/5)));
    }
  }
  for(const niv of ['vmbo-bk','vmbo-kgt','havo']) assert.equal(pick(b,instellingen(b,{niv})).length,0);
  assert.equal(pick(b,instellingen(b,{jaar:2})).length,0);
  assert.equal(pick(b,instellingen(b,{n:0,jaar:4})).length,105);
  assert(pick(b,instellingen(b,{n:15,lds:['deeltjesmassa']})).every(q=>q.ld==='deeltjesmassa'));
});

function goedAntwoord(q){
  switch(q.type){
    case 'getal': return nl(getalAntwoorden[q.id][0]);
    case 'bereken': return berekenAntwoorden[q.id];
    case 'mc': case 'mm': return q.a;
    case 'open': return q.model;
    case 'woord': return q.a[0];
    case 'jo': return koppels(...q.rij.map(([,juist])=>juist?'juist':'onjuist'));
    case 'koppel': return koppels(...q.paren.map(([,rechts])=>rechts));
    case 'volgorde': return q.items.map((_,i)=>i);
    default: throw new Error(q.type);
  }
}

test('toetsmodus, zelf nakijken, score, cijfer, resultaatlinks en geschiedenis',()=>{
  const {b,context,run,element,opslag}=laad();
  context.b=b;
  const nakijkPunten=[{dataset:{pp:'0'}}];
  for(const n of [10,15,25]){
    context.st=instellingen(b,{n});
    run('startToets(b,st)');
    const qs=run('CUR.qs');
    assert.equal(qs.length,n);
    const fout=qs.findIndex(q=>q.type==='getal');
    assert(fout>=0);
    context.antwoorden=Object.fromEntries(qs.map((q,i)=>[i,i===fout?'999999':goedAntwoord(q)]));
    run('CUR.ans=antwoorden; finish()');
    assert.equal(run('CUR.res['+fout+'].pt'),0);
    assert.match(element('#tot').innerHTML,/massalab\.html/);
    let gemist=1;
    qs.forEach((q,i)=>{
      if(q.type!=='open') return;
      assert.match(element('#nk-'+i).innerHTML,/Kijk jezelf na/);
      element('#nk-'+i).querySelectorAll=()=>nakijkPunten;
      element('#oke-'+i).onclick();
      gemist+=q.p-q.punten[0][1];
    });
    const mx=qs.reduce((t,q)=>t+(q.p||1),0), pt=mx-gemist;
    const t=run('totals()');
    assert.equal(t.openLeft,false);
    assert.equal(t.pt,pt);
    assert.equal(t.mx,mx);
    assert.equal(element('#tot').innerHTML.includes(`${pt} / ${mx}`),true);
    const hist=JSON.parse(opslag.get('toetslab-hist-massalab'));
    const {pct,cijfer}=hist.at(-1);
    assert.equal(Math.round(pct),Math.round(100*pt/mx));
    assert.equal(cijfer,Math.round(10*(1+9*pt/mx))/10);
    run('updateTotal()');
    assert.equal(JSON.parse(opslag.get('toetslab-hist-massalab')).length,hist.length);
  }
});

test('oefenfeedback blijft direct en leidt bij een patroon naar vijf gerichte vragen',()=>{
  const {b,context,run,element,opslag}=laad();
  context.b=b;
  context.st=instellingen(b,{n:15,mode:'oefen'});
  run('startToets(b,st)');
  const qs=run('CUR.qs');
  const openReken=qs.filter(q=>q.type==='getal');
  assert(openReken.length>=2);
  for(const [i,q] of qs.entries()){
    context.i=i;
    context.antwoord=q.type==='getal'?'999999':goedAntwoord(q);
    run('CUR.i=i; CUR.ans[i]=antwoord; check()');
    if(q.type==='open'){
      element('#fb').querySelectorAll=()=>q.punten.map((_,k)=>({dataset:{pp:k}}));
      element('#oke-'+i).onclick();
    }
    if(q.type==='getal'){
      assert.match(element('#fb').innerHTML,/Niet goed/);
      assert(element('#fb').innerHTML.includes(q.uitleg));
    }
  }
  const knop={dataset:{oefen:'0'}};
  element('#analyse').querySelectorAll=()=>[knop];
  run('finish()');
  assert.match(element('#analyse').innerHTML,/Oefen 5 vragen hierover/);
  assert(run('adviezen(analyse()).length')<=3);
  assert(run('analyse().tagN.rekenen.length')>=2);
  knop.onclick();
  assert.equal(run('CUR.qs.length'),5);
  assert.equal(run('CUR.st.mode'),'oefen');
  assert.equal(run('CUR.qs.every(q=>matchFilter(q,CUR.st.filter))'),true);
  assert.equal(JSON.parse(opslag.get('toetslab-hist-massalab')).length,1);
});

test('alle 105 vragen via de toetsmotor leveren de maximale score op',()=>{
  const {b,context,run,element,opslag}=laad();
  context.b=b;
  context.st=instellingen(b,{n:0,jaar:4});
  run('startToets(b,st)');
  const qs=run('CUR.qs');
  context.antwoorden=Object.fromEntries(qs.map((q,i)=>[i,goedAntwoord(q)]));
  run('CUR.ans=antwoorden; finish()');
  for(const [i,q] of qs.entries()){
    if(q.type!=='open') continue;
    element('#nk-'+i).querySelectorAll=()=>q.punten.map((_,k)=>({dataset:{pp:k}}));
    element('#oke-'+i).onclick();
  }
  assert.equal(qs.length,105);
  const maximum=b.vragen.reduce((t,q)=>t+(q.p||1),0);
  const {pt,mx,openLeft}=run('totals()');
  assert.equal(pt,maximum);
  assert.equal(mx,maximum);
  assert.equal(openLeft,false);
  const [poging]=JSON.parse(opslag.get('toetslab-hist-massalab'));
  assert.equal(poging.pct,100);
  assert.equal(poging.cijfer,10);
});
