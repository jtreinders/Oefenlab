'use strict';

const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const test=require('node:test');
const vm=require('node:vm');

const src=path.resolve(__dirname,'../src');
const site=path.resolve(__dirname,'../../../site');
const lees=bestand=>fs.readFileSync(bestand,'utf8');
const bankBestand='banken/reactielab.vragen.js';

function laad(){
  const elementen=new Map();
  const opslag=new Map();
  const element=id=>{
    if(!elementen.has(id)) elementen.set(id,{querySelectorAll:()=>[],setAttribute(){},remove(){}});
    return elementen.get(id);
  };
  const context=vm.createContext({
    console, URLSearchParams, setTimeout(){}, location:{search:'?toets=reactielab'},
    window:{addEventListener(){},scrollTo(){}},
    document:{body:{dataset:{}},querySelector:element},
    localStorage:{getItem:key=>opslag.get(key),setItem:(key,waarde)=>opslag.set(key,waarde)},
  });
  const run=code=>vm.runInContext(code,context);
  run(lees(path.join(src,'engine.js')));
  run(lees(path.join(src,bankBestand)));
  run('let seed=1; Math.random=()=> (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32;');
  const bank=run('TOETSLAB.banken[0]');
  const vragen=Array.from(bank.vragen);
  return {bank,vragen,context,run,element,opslag,pick:run('pickQuestions'),score:run('score')};
}

const instellingen=(bank,extra={})=>({
  niv:'vmbo-gt',jaar:4,n:25,soort:'alle',mode:'toets',lds:Array.from(bank.leerdoelen,l=>l.id),...extra,
});

const openType=q=>['open','getal','woord'].includes(q.type);
const normaliseer=t=>t.toLocaleLowerCase('nl').replace(/<[^>]+>|[^\p{L}\p{N}]/gu,'');

test('100 unieke families, correcte metadata, bestaande labingangen en zelfstandige vraagteksten',()=>{
  const {bank,vragen,run}=laad();
  assert.equal(bank.jaarKeuze,true);
  assert.deepEqual(Array.from(bank.niveaus),['vmbo-gt']);
  assert.equal(vragen.length,100);
  assert.equal(new Set(vragen.map(q=>q.id)).size,100);
  assert.equal(new Set(vragen.map(q=>q.familie)).size,100);
  for(const q of vragen){
    assert(bank.leerdoelen.some(l=>l.id===q.ld),q.id);
    assert.deepEqual(Array.from(q.niv),['vmbo-gt'],q.id);
    assert(['3,4','4'].includes(q.jaren.join()),q.id);
    assert(['R','T1','T2','I'].includes(q.rtti),q.id);
    if(q.type==='open'){
      assert(q.model.length>30,q.id);
      assert(q.punten.every(([tekst,punten])=>tekst.length>15&&punten===1),q.id);
      assert.equal(q.punten.length,q.p,q.id);
      assert.equal(new Set(q.punten.map(([tekst])=>tekst)).size,q.p,q.id);
    } else {
      assert(q.uitleg.length>30,q.id);
      assert(run('foutsoort')(bank,q.ftag),q.id);
    }
    if(q.opts) assert.equal(new Set(q.opts).size,q.opts.length,q.id);
    if(q.paren) for(const kant of [0,1]) assert.equal(new Set(q.paren.map(p=>p[kant])).size,q.paren.length,q.id);
  }
  const signature=q=>normaliseer([q.ctx,q.q,...(q.rij||[]).map(([tekst])=>tekst)].join(' '));
  assert.equal(new Set(vragen.map(signature)).size,100);
  for(const naam of ['massalab','verbrandingen','stoffen-en-deeltjes','stoffen-en-mengsels','water-3tl','zouten','zuren-basen']){
    run(lees(path.join(src,'banken',naam+'.vragen.js')));
  }
  const bestaande=new Set(run('TOETSLAB.banken.slice(1).flatMap(b=>b.vragen)').map(signature));
  for(const q of vragen) assert(!bestaande.has(signature(q)),q.id);

  for(const l of bank.leerdoelen){
    const url=new URL(l.lab[0],'https://test.invalid/toetslab/toetslab.html');
    const html=lees(path.join(site,url.pathname));
    assert(html.includes('id="tab-'+url.searchParams.get('tab')+'"'),l.id);
  }
  assert(lees(path.join(site,'toetslab/toetslab.html')).includes(`<script src="${bankBestand}"></script>`));
});

test('540 toetsselecties met leerjaar, 10/15/25 vragen en de drie vraagfilters',()=>{
  const {bank,vragen,pick,run,element,context}=laad();
  for(const [jaar,aantal] of [[0,100],[3,67],[4,100]]){
    for(const soort of ['alle','open','gesloten']){
      for(const n of [10,15,25]) for(let iter=0;iter<20;iter++){
        const selectie=pick(bank,instellingen(bank,{jaar,soort,n}));
        assert.equal(selectie.length,n,`${jaar} / ${soort}`);
        assert.equal(new Set(selectie.map(q=>q.familie)).size,n);
        assert(selectie.every(q=>!jaar||q.jaren.includes(jaar)));
        if(soort==='alle'){
          const dekking=Array.from(bank.leerdoelen,l=>selectie.filter(q=>q.ld===l.id).length);
          assert(Math.min(...dekking)>=1 && Math.max(...dekking)-Math.min(...dekking)<=1);
        } else {
          assert(selectie.every(q=>openType(q)===(soort==='open')));
        }
      }
    }
    assert.equal(pick(bank,instellingen(bank,{jaar,n:0})).length,aantal);
  }
  for(const niv of ['vmbo-bk','vmbo-kgt','havo']) assert.equal(pick(bank,instellingen(bank,{niv})).length,0);
  assert.equal(pick(bank,instellingen(bank,{jaar:2})).length,0);
  assert.equal(pick(bank,instellingen(bank,{lds:[]})).length,0);
  const enkel=pick(bank,instellingen(bank,{jaar:3,lds:['balans']}));
  assert.equal(enkel.length,11);
  assert(enkel.every(q=>q.ld==='balans'&&q.jaren.includes(3)));

  // Test ook het normale startscherm en de werkelijke Start-callback.
  for(const jaar of [3,4]){
    context.jaar=jaar;
    run('SEL.jaar=jaar; renderToets("reactielab")');
    assert.match(element('#app').innerHTML,new RegExp(`data-v="${jaar}" aria-pressed="true"`));
    element('#go').onclick();
    assert.equal(run('CUR.st.jaar'),jaar);
    assert(run('CUR.qs.every(q=>q.jaren.includes(jaar))'));
    assert.equal(vragen.filter(q=>q.jaren.includes(jaar)).length,jaar===3?67:100);
  }
});

// Apart nagekeken sleutel, in de volgorde van de antwoordopties in de bron.
// Een reeks bij juist/onjuist geeft per uitspraak J of O.
const keuze={
  'nieuw-stofbewijs':2, 'keukenprocessen':'JOO', 'fiets-onderhoud':[1,2],
  'ultraviolet-kleurstof':3, 'zeep-mengen':1, 'moleculen-herkennen':'JOJ', 'jood-terug':3,
  'lucht-stikstof':1, 'gisting-producten':[2,3], 'kalkoven-warmte':3,
  'melkzuurgisting-rollen':'JJO', 'ontleding-verschillende-producten':2,
  'katalysator-uitlaat':2, 'fotopapier-rollen':[2,3], 'meetrichting-reactie':2,
  'schema-notatie':1, 'schema-bleekbad':2, 'schema-zilverterug':0,
  'schema-toestand-koolzuur':'JOJ', 'schema-voorwaarde':1,
  'waterstof-vernikkel':2, 'halogeen-plaatsing':0, 'toestand-in-oplossing':2,
  'toestand-bicarbonaat':1, 'controle-hcl':2, 'verkleinen-kwikoxide':2,
  'schalen-kalk':[0,3], 'starthandeling-zink':0, 'controle-zout-formules':'JOJ',
  'coefficient-zwavel':1, 'groepen-niet-totaal':1, 'afbreken-ozon':[0,1],
  'atoomsoort-per-soort':'OJJ', 'onmogelijk-product-model':2, 'ammoniak-deeltjesverhouding':0,
  'massa-hoeveelheid-op-blik':1, 'massa-systeem-weegbak':'JJO', 'massa-cilinder-overdracht':3,
  'massa-koelen-dicht':2, 'massa-overgebleven-stoffen':[0,1], 'massa-tegenstroom':0,
  'massa-gelijke-resten':2, 'kalkwater-luchtcontrole':1, 'temperatuur-als-signaal':'JOO',
  'waarneming-ijzer-gloeien':[0,2], 'neerslag-proef-met-controle':0, 'gasmeting-belang-tijd':1,
  'verklaring-stofmatching':3, 'waterdamp-gasproef':2,
};
const getallen={
  'coefficient-no':2*1, 'coefficient-natrium-carbonaat':2/1,
  'coefficient-ijzer-gespreid':3/1, 'koperchloride-tellen':4*2,
  'calciumhydroxide-tellen':3*2*1, 'zuurstof-over-zijden':3*2,
};
const formules={
  'stikstof-gas':['N2','N','n2','N3'],
  'zwaveldioxide-noteren':['SO2','So2','SO3','S2O'],
  'ammonium-nitraat':['NH4NO3','NH3NO3','NH4NO2'],
  'hydroxide-haakjes':['Ca(OH)2','CaOH2','CA(OH)2','Ca(OH)'],
};
const koppels={
  'werkplaats-verandering':['De vorm verandert.','De toestand verandert.','De stof verandert.'],
  'elektrolyse-rollen':['Water','Waterstof en zuurstof','Elektrische stroom'],
  'schema-lezing':['Alle stoffen die hier reageren','Alle stoffen die hier ontstaan','De richting van de omzetting'],
  'ijzer-notatie':['Fe','FeO','Fe₂O₃'],
  'notatie-chloor':['Eén groepje van twee Cl-atomen','Twee groepjes van elk twee Cl-atomen','Twee losse Cl-atomen'],
  'massa-grens-koppel':['De gemeten massa kan afnemen.','De gemeten massa kan toenemen.','De gemeten massa blijft gelijk.'],
  'verslag-waarneming':['Waarneming zonder stofnaam','Verklaring over wat de stof is'],
};
const volgordes={
  'schema-struviet':[/komen in het reactievat/,/struviet ontstaat/,/filter haalt/],
  'schema-tweestaps-kalk':[/Calciumcarbonaat ontleedt/,/naar de tweede stap/,/reageert met water/],
  'half-bij-ethyn':[/2 voor CO₂/,/2½ voor O₂/,/Verdubbel/],
};
const indexeer=rij=>Object.assign({},rij);
const subscript=s=>s.replace(/[0-9]/g,c=>'₀₁₂₃₄₅₆₇₈₉'[Number(c)]);
const gewoon=s=>s.replace(/[₀-₉]/g,c=>String('₀₁₂₃₄₅₆₇₈₉'.indexOf(c)));

function goedAntwoord(q){
  switch(q.type){
    case 'mc': case 'mm': return keuze[q.id];
    case 'jo': return indexeer([...keuze[q.id]].map(c=>c==='J'?'juist':'onjuist'));
    case 'koppel': return indexeer(koppels[q.id]);
    case 'volgorde': return volgordes[q.id].map(p=>q.items.findIndex(t=>p.test(t)));
    case 'getal': return String(getallen[q.id]);
    case 'woord': return formules[q.id][0];
    case 'open': return q.model;
    default: throw new Error(q.type);
  }
}

test('afzonderlijke antwoordsleutel, afleiders, formules en deelpunten',()=>{
  const {vragen,score,run}=laad();
  for(const q of vragen.filter(q=>q.type!=='open')){
    const goed=goedAntwoord(q);
    const p=q.p||1;
    assert.equal(score(q,goed).pt,p,q.id);
    assert.equal(score(q,null).pt,0,q.id);
    if(q.type==='mc'){
      for(let i=0;i<q.opts.length;i++){
        if(i!==goed) assert.equal(score(q,i).pt,0,q.id);
      }
    }
    if(q.type==='mm'){
      assert.equal(score(q,goed.slice(1)).pt,p-0.5,q.id);
      assert.equal(score(q,q.opts.map((_,i)=>i).filter(i=>!goed.includes(i))).pt,0,q.id);
    }
    if(q.type==='jo'||q.type==='koppel'){
      const half={...goed};
      delete half[0];
      assert.equal(score(q,half).pt,p-1,q.id);
    }
    if(q.type==='volgorde'){
      assert.equal(score(q,[goed[1],goed[0],goed[2]]).pt,0.5,q.id);
      assert.equal(score(q,[0,0,0]).pt,0,q.id);
    }
    if(q.type==='getal'){
      for(const fout of [String(Number(goed)+0.01),goed+' g',goed+' atomen',goed+'/0']){
        assert.equal(score(q,fout).pt,0,q.id);
      }
      assert.equal(score(q,goed+',0').pt,p,q.id);
      for(const [waarde,melding] of q.fouten){
        const resultaat=score(q,String(waarde));
        assert.equal(resultaat.pt,0,q.id);
        assert.equal(resultaat.msg,melding,q.id);
      }
    }
    if(q.type==='woord'){
      assert.equal(score(q,subscript(goed)).pt,p,q.id);
      for(const fout of formules[q.id].slice(1)) assert.equal(score(q,fout).pt,0,q.id);
    }
    assert(run('goodAnswer')(q),q.id);
  }
});

// Handmatig gecontroleerde samenstellingen als orakel, zonder formules te
// ontleden met de parser van het Reactielab. De test leest alleen de
// coëfficiënten en formule-eenheden uit de leerlingtekst.
const samenstelling={
  Ag:'Ag', Ag2O:'Ag Ag O', Al:'Al', AlCl3:'Al Cl Cl Cl', Br2:'Br Br',
  C2H2:'C C H H', CH2O:'C H H O', CO:'C O', CO2:'C O O', Co:'Co',
  Ca:'Ca', CaCl2:'Ca Cl Cl', CaCO3:'Ca C O O O', CaO:'Ca O', 'Ca(OH)2':'Ca O H O H',
  Cl:'Cl', Cl2:'Cl Cl', Fe:'Fe', Fe2O3:'Fe Fe O O O',
  H:'H', H2:'H H', H2O:'H H O', H2O2:'H H O O', H2S:'H H S', HCl:'H Cl',
  Hg:'Hg', HgO:'Hg O', I:'I', I2:'I I', ICl:'I Cl',
  K:'K', KBr:'K Br', KCl:'K Cl', KClO3:'K Cl O O O', KI:'K I',
  Mg:'Mg', 'Mg(OH)2':'Mg O H O H', MgCl2:'Mg Cl Cl', MgO:'Mg O',
  N2:'N N', NH3:'N H H H', NO:'N O', NO2:'N O O', Na:'Na', Na2CO3:'Na Na C O O O',
  Na2O:'Na Na O', Na2O2:'Na Na O O', NaCl:'Na Cl', NaHCO3:'Na H C O O O',
  Ni:'Ni', Ni2:'Ni Ni', NiO:'Ni O',
  O2:'O O', S:'S', SO2:'S O O', Zn:'Zn', ZnCl2:'Zn Cl Cl',
};
const stofpatroon='(?:… |[1-9][0-9]* )?[A-Z][A-Za-z0-9()]*';
const kantpatroon=`${stofpatroon}(?: \\+ ${stofpatroon})*`;
const vergelijkingen=t=>gewoon(t).match(new RegExp(`${kantpatroon} → ${kantpatroon}`,'g'))||[];

function ontleedKant(kant,ontbrekend){
  return kant.split(' + ').map(term=>{
    const [formule,voorfactor]=term.split(' ').reverse();
    const aantal=voorfactor==='…'?ontbrekend:Number(voorfactor||1);
    assert(samenstelling[formule]&&Number.isInteger(aantal)&&aantal>0,term);
    return {formule,aantal};
  });
}
function atoombalans(tekst,ontbrekend){
  const kanten=tekst.split(' → ').map(s=>ontleedKant(s,ontbrekend));
  return kanten.map(kant=>kant.flatMap(({formule,aantal})=>
    Array(aantal).fill(samenstelling[formule]).join(' ').split(' ')).sort().join(' '));
}
const gcd=(a,b)=>b?gcd(b,a%b):a;
const kloppend=(tekst,ontbrekend)=>{const [links,rechts]=atoombalans(tekst,ontbrekend);return links===rechts;};

test('vergelijkingen en chemische afleiders apart gecontroleerd op atomen en stofkeuze',()=>{
  const {vragen}=laad();
  const vind=id=>vragen.find(q=>q.id===id);
  const minimaal=t=>{
    assert(kloppend(t),t);
    const aantallen=t.split(' → ').flatMap(kant=>ontleedKant(kant).map(s=>s.aantal));
    assert.equal(aantallen.reduce(gcd),1,t);
  };
  const correct={
    'schema-formules-synthese':'model', 'natriumoxide-correctie':'model',
    'controle-zilveroxide':'q', 'schalen-kalk':'q', 'synthese-mgo-haakjes':'model',
    'zuur-en-aluminium':'model', 'half-bij-methanal':'q', 'half-bij-ethyn':'uitleg',
    'carbonaat-zuur-open':'model', 'balans-is-geen-stofbewijs':'model',
    'zuurstof-over-zijden':'q', 'ammoniak-deeltjesverhouding':'q', 'massa-vergelijking-twee-kanten':'q',
  };
  for(const [id,veld] of Object.entries(correct)){
    const regels=vergelijkingen(vind(id)[veld]);
    assert.equal(regels.length,1,id);
    minimaal(regels[0]);
  }
  for(const id of ['coefficient-no','coefficient-natrium-carbonaat','coefficient-ijzer-gespreid']){
    const [regel]=vergelijkingen(vind(id).q);
    assert(kloppend(regel,getallen[id]),id);
    for(const [fout] of vind(id).fouten) assert(!kloppend(regel,fout),id);
  }
  const kwik=vind('verkleinen-kwikoxide');
  assert(kloppend(vergelijkingen(kwik.q)[0]));
  assert.deepEqual(Array.from(kwik.opts,o=>kloppend(gewoon(o))),[false,false,true,false]);
  minimaal(gewoon(kwik.opts[2]));
  const jo=vind('controle-zout-formules');
  for(const [regel,antwoord] of jo.rij) assert.equal(kloppend(gewoon(regel)),antwoord,regel);
  const maakKloppend=(id,oud,nieuw)=>{
    const [regel]=vergelijkingen(vind(id).q);
    assert(!kloppend(regel),id);
    minimaal(regel.replace(oud,nieuw));
  };
  maakKloppend('controle-hcl','→ HCl','→ 2 HCl');
  maakKloppend('starthandeling-zink','+ HCl','+ 2 HCl');
  maakKloppend('coefficient-zwavel','→ S','→ 3 S');
  for(const id of ['natriumoxide-correctie','balans-is-geen-stofbewijs']){
    // Basiseis én inhoudelijke valkuil: in de foute oplossing blijven de
    // atomen behouden, maar de productformule verandert.
    const q=vind(id);
    const [fout]=vergelijkingen(q.q);
    const [goed]=vergelijkingen(q.model);
    minimaal(fout);
    assert.notEqual(fout.split(' → ')[1],goed.split(' → ')[1]);
  }
  const ni=vind('waterstof-vernikkel');
  assert.deepEqual(Array.from(ni.opts,o=>kloppend(gewoon(o))),[false,true,true,false]);
  const jood=vind('halogeen-plaatsing');
  const [reactanten,producten]=gewoon(jood.opts[jood.a]).split(' → ');
  assert.deepEqual(reactanten.split(' + '),['KI','Cl2']);
  assert.deepEqual(producten.split(' + '),['KCl','I2']);
  minimaal('2 KI + Cl2 → 2 KCl + I2');

  const [fouteHoofdletter]=vergelijkingen(vind('koolmonoxide-product').q);
  assert(!kloppend(fouteHoofdletter));
  const model=vind('deeltjes-koolstof-monoxide').model;
  assert.match(model,/één CO₂-molecuul.*twee C en vier O/);
  minimaal('2 CO + O2 → 2 CO2');

  assert.equal(vind('toestand-bicarbonaat').opts[1],'Na₂CO₃(s) + H₂O(g) + CO₂(g)');
  assert.equal(vind('toestand-in-oplossing').opts[2],'NaCl(aq)');
  assert.match(vind('schema-ontkalking').model,/koolstofdioxide \(g\)/);
});

test('toetsmodus verwerkt alle antwoorden, rubrics, deelpunten en geschiedenis',()=>{
  const {bank,context,run,element,opslag}=laad();
  context.bank=bank;
  context.st=instellingen(bank,{n:0});
  run('startToets(bank,st)');
  const qs=run('CUR.qs');
  context.antwoorden=Object.fromEntries(qs.map((q,k)=>[k,goedAntwoord(q)]));
  run('CUR.ans=antwoorden; finish()');
  assert.match(element('#tot').innerHTML,/Nog niet klaar/);
  assert(!opslag.has('toetslab-hist-reactielab'));
  for(const [k,q] of qs.entries()){
    if(q.type!=='open') continue;
    const box=element('#nk-'+k);
    assert(box.innerHTML.includes(q.model),q.id);
    assert.equal((box.innerHTML.match(/data-pp=/g)||[]).length,q.p,q.id);
    box.querySelectorAll=()=>q.punten.map((_,i)=>({dataset:{pp:String(i)}}));
    element('#oke-'+k).onclick();
  }
  assert.equal(run('totals().openLeft'),false);
  assert.equal(run('totals().pt'),run('totals().mx'));
  assert.match(element('#tot').innerHTML,/100%/);
  run('updateTotal()');
  const hist=JSON.parse(opslag.get('toetslab-hist-reactielab'));
  assert.equal(hist.length,1);
  assert.equal(hist[0].pct,100);
  assert.equal(hist[0].cijfer,10);
});

test('oefentoets geeft directe foutfeedback, open deelpunten en gericht advies',()=>{
  const {bank,context,run,element}=laad();
  context.bank=bank;
  context.st=instellingen(bank,{n:0,jaar:3,mode:'oefen',lds:['balans']});
  run('startToets(bank,st)');
  const qs=run('CUR.qs');
  for(const [k,q] of qs.entries()){
    context.k=k;
    context.antwoord=q.type==='getal'?String(q.fouten[0][0]):goedAntwoord(q);
    run('CUR.i=k; CUR.ans[k]=antwoord; check()');
    const feedback=element('#fb');
    if(q.type==='getal'){
      assert.match(feedback.innerHTML,/Niet goed/);
      assert(feedback.innerHTML.includes(q.fouten[0][1]),q.id);
      assert(feedback.innerHTML.includes(q.uitleg),q.id);
    } else if(q.type==='open'){
      assert.match(feedback.innerHTML,/Kijk jezelf na/);
      feedback.querySelectorAll=()=>[{dataset:{pp:'0'}}];
      element('#oke-'+k).onclick();
      assert.equal(run('CUR.res[k].pt'),1,q.id);
      assert.match(feedback.innerHTML,/Deels goed/);
    }
  }
  const knop={dataset:{oefen:'0'}};
  element('#analyse').querySelectorAll=()=>[knop];
  run('finish()');
  assert.match(element('#tot').innerHTML,/reactielab\.html\?tab=oefen/);
  assert.match(element('#analyse').innerHTML,/Oefen 5 vragen hierover/);
  knop.onclick();
  assert.equal(run('CUR.qs.length'),5);
  assert.equal(run('CUR.st.jaar'),3);
  assert(run('CUR.qs.every(q=>matchFilter(q,CUR.st.filter))'));
});
