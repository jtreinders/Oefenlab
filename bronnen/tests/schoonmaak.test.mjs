// Tests voor de kern van het Schoonmaaklab. Draai: node --test bronnen/tests/schoonmaak.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const K=await import('../../site/scheikunde/schoonmaak/kern.js');
const RC=await import('../../site/scheikunde/schoonmaak/recepten.js');
const SCENES=new Set(['functies','afwas','indampen','zeep','hardheid','ontsmetten','cosmetica','recept']);
test('elke gegenereerde vraag is geldig (alle onderdelen, 400 keer)',()=>{
  for(const L of K.LEVELS)for(let i=0;i<400;i++){const q=K.maakVraag(L.id);
    assert.ok(q.ask&&q.big&&q.stappen.length,`L${L.id} leeg`);
    assert.ok(q.stappen.some(s=>s.kern),`L${L.id} ${q.tag}: geen kernstap`);
    assert.ok(SCENES.has(q.beeld.scene),`${q.tag}: onbekende scène ${q.beeld.scene}`);
    if(q.beeld.sel)assert.ok(K.soortWater(q.beeld.sel));if(q.beeld.p)assert.ok(K.product(q.beeld.p));
    if(q.beeld.scene==='recept')assert.ok(RC.RECEPTEN[q.beeld.r]?.stappen[q.beeld.stap],`${q.tag}: onbekende receptstap`);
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

test('recepten: elke stap tekent vóór en na, zonder externe bronnen',()=>{
  for(const [id,r] of Object.entries(RC.RECEPTEN)){
    assert.ok(r.stappen.length>=6,id);
    r.stappen.forEach((st,i)=>{
      assert.ok(st.doe&&st.functie&&st.wat&&st.stof,`${id} ${i}`);
      if(st.voorspel)assert.ok(st.voorspel.goed>=0&&st.voorspel.goed<st.voorspel.opties.length);
      for(const b of [{gedaan:false},{gedaan:true,sinds:0}]){
        const svg=RC.tekenRecept({r:id,stap:i,...b},1);
        assert.match(svg,/^<svg viewBox="0 0 404 298"/);
        assert.doesNotMatch(svg,/NaN|undefined|https?:/,`${id} stap ${i+1}`);
        assert.ok(RC.labelRecept({r:id,stap:i,...b}).includes(st.stof));
      }
    });
  }
});
test('recepten: het beeld beweegt en de animatie loopt af',()=>{
  const b={r:'tandpasta',stap:2,gedaan:true,sinds:0};
  assert.notEqual(RC.tekenRecept(b,1),RC.tekenRecept(b,2));
  assert.equal(RC.voortgang(b,0),0);assert.equal(RC.voortgang(b,99),1);
  assert.equal(RC.voortgang({...b,sinds:-99},0),1,'minder beweging: meteen klaar');
  assert.equal(RC.voortgang({...b,gedaan:false},99),0);
});
test('recepten: krijt lost niet op, gelvormer rolt uit, poetsen haalt plak weg',()=>{
  const krijt=RC.lensSpec({r:'tandpasta',stap:2,gedaan:true},1);assert.ok(krijt.krijt>0&&krijt.water>0);
  assert.equal(RC.lensSpec({r:'haargel',stap:2,gedaan:true},0).keten.u,.08);
  assert.equal(RC.lensSpec({r:'haargel',stap:2,gedaan:true},1).keten.u,1);
  assert.match(RC.tekenRecept({r:'tandpasta',stap:7,gedaan:false},0),/data-deeltje="plak"/);
  assert.doesNotMatch(RC.tekenRecept({r:'tandpasta',stap:7,gedaan:true,sinds:-99},0),/data-deeltje="plak"/);
  assert.match(RC.tekenRecept({r:'tandpasta',stap:5,gedaan:true,sinds:-99},0),/data-deeltje="micel"/);
});
test('recepten: de hoeveelheden volgen het handboek',()=>{
  const tp=RC.RECEPTEN.tandpasta.stappen.map(s=>s.hoeveel).join(' | ');
  for(const h of ['15 mL','8 mL','15 g','10 mL glycerine en 1,5 g xanthaan','5 mL zeep en 6 druppels'])assert.ok(tp.includes(h),h);
  const hg=RC.RECEPTEN.haargel.stappen.map(s=>s.hoeveel).join(' | ');
  for(const h of ['50 mL','1,5 g','4 druppels','10 druppels'])assert.ok(hg.includes(h),h);
});
test('kleurkeuze haargel: donker is donkerder en telt meer kleurstof',()=>{
  const l=RC.lensSpec({r:'haargel',stap:3,gedaan:true,kleur:'licht'},1),d=RC.lensSpec({r:'haargel',stap:3,gedaan:true,kleur:'donker'},1);
  assert.ok(d.kleur.n>l.kleur.n);
});

test('beeldronde: alle nieuwe rasterillustraties zijn lokale WebP-bestanden',()=>{
  const map=new URL('../../site/scheikunde/schoonmaak/beeld/',import.meta.url);
  for(const id of ['praktijk-water-0','praktijk-water-1','praktijk-water-2','praktijk-water-3','praktijk-afwas','praktijk-buis','praktijk-schaal','praktijk-hand','molecuul-lagen','molecuul-emulsie','recept-glazuur','recept-haarschachten','recept-bekerglas','recept-maatcup','recept-tube','recept-gelpot']){
    const b=readFileSync(new URL(id+'.webp',map));
    assert.equal(b.toString('ascii',0,4),'RIFF');
    assert.equal(b.toString('ascii',8,12),'WEBP');
    assert.ok(b.length<180000,id+' is te groot');
  }
});
test('beeldronde: water, emulgeren en micel blijven verschillende, leesbare modellen',()=>{
  const water=B.tekenPolair({fase:'water'});
  assert.match(water,/104,5°/);
  assert.match(water,/waterstofbrug/);
  const micel=B.tekenPolair({fase:'micel'});
  assert.match(micel,/data-zeep-laag="omringde-druppel"/);
  assert.match(micel,/data-zeep-laag="micel"/);
  assert.match(B.tekenZeep({zeep:false}),/molecuul-lagen[.]webp/);
  assert.match(B.tekenZeep({zeep:true}),/molecuul-emulsie[.]webp/);
  const q=B.tekenZeep({molecuul:true,neutraal:true});
  assert.doesNotMatch(q,/hydrofiel|hydrofoob|past bij water|past bij olie en vet/);
});

test('haar: gelmodel en echte opname zijn gescheiden en de schaal en credits blijven leesbaar',()=>{
  const b={r:'haargel',stap:RC.RECEPTEN.haargel.stappen.length-1,gedaan:true,sinds:0};
  const nat=RC.tekenRecept(b,0),droog=RC.tekenRecept(b,5);
  for(const svg of [nat,droog]){
    assert.match(svg,/Op je haar \(model\)/);
    assert.equal((svg.match(/data-gellaag="model"/g)||[]).length,3);
    assert.doesNotMatch(svg,/recept-haarschachten|haar-sem-foreade/);
  }
  assert.notEqual(nat,droog);
  assert.match(droog,/opacity="0.7" data-gellaag/);
  assert.match(RC.labelRecept(b),/schematisch model/);
  const map=new URL('../../site/scheikunde/schoonmaak/',import.meta.url);
  const foto=readFileSync(new URL('beeld/haar-sem-foreade.png',map));
  assert.equal(foto.toString('hex',0,8),'89504e470d0a1a0a');
  assert.equal(foto.readUInt32BE(16),712);
  assert.equal(foto.readUInt32BE(20),484);
  const html=readFileSync(new URL('index.html',map),'utf8');
  assert.match(html,/20 µm \(0,020 mm\)/);
  assert.match(html,/Foreade.*Human_hair_2.png.*CC BY-SA 4.0/);
  assert.match(html,/geen opname van haargel/);
  assert.match(html,/st.haarAnim\?haarOpname\(\)/);
});
