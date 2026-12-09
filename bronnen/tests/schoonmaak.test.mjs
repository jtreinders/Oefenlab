// Tests voor de kern van het Schoonmaaklab. Draai: node --test bronnen/tests/schoonmaak.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const K=await import('../../site/scheikunde/schoonmaak/kern.js');
const SCENES=new Set(['functies','afwas','indampen','zeep','hardheid','ontsmetten','cosmetica']);
test('elke gegenereerde vraag is geldig (alle onderdelen, 400 keer)',()=>{
  for(const L of K.LEVELS)for(let i=0;i<400;i++){const q=K.maakVraag(L.id);
    assert.ok(q.ask&&q.big&&q.stappen.length,`L${L.id} leeg`);
    assert.ok(q.stappen.some(s=>s.kern),`L${L.id} ${q.tag}: geen kernstap`);
    assert.ok(SCENES.has(q.beeld.scene),`${q.tag}: onbekende scène ${q.beeld.scene}`);
    if(q.beeld.sel)assert.ok(K.soortWater(q.beeld.sel));if(q.beeld.p)assert.ok(K.product(q.beeld.p));
    for(const s of q.stappen){
      if(s.type==='keuze'){assert.ok(s.opties.length>=2);assert.equal(new Set(s.opties).size,s.opties.length,`${q.tag}: dubbele optie`);assert.ok(s.goed>=0&&s.goed<s.opties.length);}
      else assert.ok(K.controleerGetal(s,String(s.goed).replace('.',',')).ok,`${q.tag}: getal`);
      if(s.na?.sel)assert.ok(K.soortWater(s.na.sel));
    }}
});
test('soorten water: alleen gedestilleerd water is zuiver en laat niets achter',()=>{
  for(const s of K.SOORTEN)assert.equal(s.zuiver,s.rest===0,s.id);
  assert.equal(K.SOORTEN.filter(s=>s.zuiver).length,1);
});
test('schudtest: harder water → minder schuim, meer kalkzeep, meer zeep nodig',()=>{
  const a=K.schudtest(2),b=K.schudtest(18);assert.ok(a.schuim>b.schuim&&a.kalkzeep<b.kalkzeep&&a.zeepNodig<b.zeepNodig);
  assert.equal(K.CATEGORIE(2),'zacht');assert.equal(K.CATEGORIE(19),'hard');
});

const B=await import('../../site/scheikunde/schoonmaak/zeepbeeld.js');
test('olie en water zijn eerst lagen en na schudden een druppelverdeling',()=>{
  const lagen=B.tekenZeep({});
  assert.match(lagen,/data-zeep-laag="gescheiden"/);
  assert.doesNotMatch(lagen,/omringde-druppel/);
  const a=B.tekenZeep({zeep:true},0),b=B.tekenZeep({zeep:true},2);
  assert.equal((a.match(/data-zeep-laag="omringde-druppel"/g)||[]).length,3);
  assert.match(a,/kop bij water/);
  assert.match(a,/staart in olie/);
  assert.notEqual(a,b);
});
test('de oefentekening van één zeepmolecuul geeft het antwoord niet weg',()=>{
  assert.match(B.tekenZeep({molecuul:true}),/past bij water/);
  const q=B.tekenZeep({molecuul:true,neutraal:true});
  assert.match(q,/>Kop<\/text>/);
  assert.match(q,/>Staart<\/text>/);
  assert.doesNotMatch(q,/past bij water|past bij olie en vet/);
});
test('afwassen: vet blijft na spoelen met enkel water en verdwijnt met zeep',()=>{
  const afwas={vuil:'alle',gespoeld:true,warm:true};
  assert.match(B.tekenAfwas(afwas),/data-vlek="vet"/);
  assert.doesNotMatch(B.tekenAfwas({...afwas,zeep:true}),/data-vlek="vet"/);
});
test('schudtest: verborgen hardheid en afgeschermde verklarende oefenlabels',()=>{
  const r=K.schudtest(20), woord=()=> 'weinig';
  const gestart=B.tekenHardheid({dh:20,geschud:false},r,'hard',woord);
  assert.doesNotMatch(gestart,/data-zeep-laag="schuim"|data-zeep-laag="kalkzeep"/);
  const geschud=B.tekenHardheid({dh:20,geschud:true,verberg:true,neutraal:true},r,'hard',woord);
  assert.match(geschud,/data-zeep-laag="schuim"/);
  assert.match(geschud,/data-zeep-laag="kalkzeep"/);
  assert.doesNotMatch(geschud,/Hardheid:|Zeep nodig|>Kalkzeep<|>weinig</);
});
test('indampen: vijf schalen, geen residu bij gedestilleerd water',()=>{
  const svg=B.tekenIndampen({ingedampt:true,alle:true},K.SOORTEN);
  assert.equal((svg.match(/data-zeep-laag="indampresidu"/g)||[]).length,4);
  assert.match(svg,/>leeg<\/text>/);
});
test('afgedekte cosmetica-etiketten geven geen ingrediënten prijs',()=>{
  const open=B.tekenCosmetica({p:'shampoo',etiket:true},K.PRODUCTEN);
  const dicht=B.tekenCosmetica({p:'shampoo',etiket:false},K.PRODUCTEN);
  assert.match(open,/keukenzout/);
  assert.doesNotMatch(dicht,/keukenzout|conserveermiddel/);
});

test('praktijk- en productillustraties zijn lokale WebP-bestanden',()=>{
  const map=new URL('../../site/scheikunde/schoonmaak/',import.meta.url);
  for(const id of ['afwas','indampen','handen','olie','creme','tandpasta','zonnebrand']){
    const b=readFileSync(new URL('beeld/'+id+'.webp',map));
    assert.equal(b.toString('ascii',0,4),'RIFF');
    assert.equal(b.toString('ascii',8,12),'WEBP');
    assert.ok(b.length<70000);
  }
  for(const p of ['creme','tandpasta','zonnebrand']){
    assert.match(B.tekenCosmetica({p,etiket:true},K.PRODUCTEN),new RegExp('./beeld/'+p+'[.]webp'));
    assert.doesNotMatch(B.tekenCosmetica({p,etiket:false},K.PRODUCTEN),/conserveermiddel|fluoride|emulgator/);
  }
});
test('wassen verwijdert; handalcohol schakelt niet alles uit; instrument blijft een aparte route',()=>{
  const handen=B.tekenOntsmetten({methode:'zeep'});
  const ontsmet=B.tekenOntsmetten({methode:'alcohol'});
  assert.match(handen,/data-micro-status="aanwezig"/);
  assert.doesNotMatch(handen,/data-micro-status="onschadelijk"/);
  assert.match(ontsmet,/data-micro-status="aanwezig"/);
  assert.match(ontsmet,/data-micro-status="onschadelijk"/);
  assert.match(K.HYGIENE.alcohol.uitleg,/niet allemaal/);
  assert.match(B.tekenOntsmetten({methode:'steriliseren'}),/beeld\/steriel[.]webp/);
});
test('ook de statische foto’s bij verzorging en hygiëne staan lokaal',()=>{
  const map=new URL('../../site/scheikunde/schoonmaak/',import.meta.url);
  for(const id of ['shampoo','reiniging','steriel','indampopstelling']){
    const b=readFileSync(new URL('beeld/'+id+'.webp',map));
    assert.equal(b.toString('ascii',8,12),'WEBP');
  }
  for(const p of ['shampoo','reiniging']){
    assert.match(B.tekenCosmetica({p,etiket:true},K.PRODUCTEN),new RegExp('./beeld/'+p+'[.]webp'));
    assert.doesNotMatch(B.tekenCosmetica({p,etiket:false},K.PRODUCTEN),/conserveermiddel|keukenzout|emulgator/);
  }
  assert.match(readFileSync(new URL('index.html',map),'utf8'),/\.\/beeld\/indampopstelling[.]webp/);
});
