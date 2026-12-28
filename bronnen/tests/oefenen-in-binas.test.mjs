// Tests voor Oefenen in Binas. Draai met: node --test bronnen/tests/oefenen-in-binas.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/natuurkunde/oefenen-in-binas/kern.js';

const NV=['bb','kb','gt','havo','vwo'];

test('elke zoekopdracht heeft een tabel die in de Binas van dat niveau staat',()=>{
  for(const nv of NV)for(const s of [...K.SOORTEN.map(x=>x.id),'mix'])for(let i=0;i<80;i++){
    const q=K.maakVraag(s,nv),c=K.tabelCode(q.tabel);
    assert.ok(K.tabelTitel(nv,c.nr),`${nv} ${s}: ${q.tabel} staat niet in de lijst`);
    if(q.vorm==='keuze'){assert.ok(q.keuzes.includes(q.goed));assert.equal(new Set(q.keuzes).size,q.keuzes.length,q.keuzes.join('|'));}
    else{assert.ok(Number.isFinite(q.w));assert.ok(K.eenhedenKeuze(q).includes(q.e));}
  }
});

test('tabelnummers nakijken',()=>{
  assert.equal(K.kijkTabelNa('35','tabel 35A4').goed,true);
  assert.equal(K.kijkTabelNa('35A4','tabel 35A4').goed,true);
  assert.equal(K.kijkTabelNa('35c1','tabel 35A4').goed,false);
  assert.equal(K.kijkTabelNa('tabel 7','tabel 7, nr. 8').goed,true);
  assert.equal(K.kijkTabelNa('8','tabel 7, nr. 8').goed,false);
  assert.equal(K.kijkTabelNa('','tabel 7').leeg,true);
});

test('elk niveau zijn eigen waarden en tabellen',()=>{
  const g=nv=>K.constanten(nv).find(c=>c.id==='g');
  assert.equal(g('bb').w,10);assert.equal(g('gt').tabel,'tabel 1');
  assert.equal(g('havo').w,9.81);assert.equal(g('havo').tabel,'tabel 7A');
  const licht=K.constanten('bb').find(c=>c.id==='clicht');assert.equal(licht.e,'km/s');assert.equal(licht.w,300000);
  const q=K.maakVraag('stof','bb',{stofsoort:'dichtheid',stof:'lood'});
  assert.equal(q.tabel,'tabel 13');assert.equal(q.w,11.35);assert.equal(q.e,'g/cm³');
  const h=K.maakVraag('stof','vwo',{stofsoort:'dichtheid',stof:'lood'});
  assert.equal(h.tabel,'tabel 8');assert.equal(h.w,11300);assert.equal(h.e,'kg/m³');
  // stookwaarden en massa's alleen bij havo/vwo; constantaan niet in tabel 8
  assert.ok(!K.stofOpties('gt').some(o=>o.soort==='stook'));
  assert.ok(K.stofOpties('havo').some(o=>o.soort==='stook'));
  assert.ok(!K.stofOpties('havo').some(o=>o.stof==='constantaan'));
  assert.ok(!K.stofOpties('bb').some(o=>o.soort==='warmte'));
  // grootheden: dichtheid vmbo in g/cm³, havo/vwo in kg/m³; capaciteit alleen vmbo
  assert.equal(K.grootheden('kb').find(x=>x.naam==='dichtheid').e,'g/cm³');
  assert.equal(K.grootheden('vwo').find(x=>x.naam==='dichtheid').e,'kg/m³');
  assert.ok(!K.grootheden('vwo').some(x=>x.naam.startsWith('capaciteit')));
  // formules alleen uit de eigen Binas
  for(let i=0;i<100;i++){const f=K.maakVraag('formule','bb');assert.ok(!/0,5|½/.test(f.goed),f.goed);}
});

test('getal nakijken, ook met de factor uit de kolomkop',()=>{
  const q=K.maakVraag('stof','havo',{stofsoort:'dichtheid',stof:'koper'});
  assert.equal(K.kijkGetalNa(q,'8960','kg/m³').goed,true);
  assert.equal(K.kijkGetalNa(q,'8,96·10³','kg/m³').goed,true);
  assert.equal(K.kijkGetalNa(q,'8,96e3','kg/m³').goed,true);
  assert.equal(K.kijkGetalNa(q,'8,96','kg/m³').soort,'factor');
  assert.equal(K.kijkGetalNa(q,'8960','g/cm³').soort,'eenheid');
  assert.equal(K.kijkGetalNa(q,'7870','kg/m³').soort,'getal');
  assert.equal(K.kijkGetalNa(q,'veel','kg/m³').soort,'geen-getal');
  assert.equal(K.exact(11.35),'11,35');
});

test('de vrije wegwijzer zoekt op tabelnummer of trefwoorden van de juiste editie',()=>{
  for(const nv of NV){
    const lijst=K.BINAS_TABELLEN[K.niveau(nv).binas];
    assert.deepEqual(K.vindTabellen(nv,''),lijst);
    assert.deepEqual(K.vindTabellen(nv,'  TABEL '+lijst[0][0]+' '),[lijst[0]]);
    assert.deepEqual(K.vindTabellen(nv,'niet-in-deze-wegwijzer'),[]);
  }
  assert.deepEqual(K.vindTabellen('bb','35A4'),[]);
  assert.equal(K.vindTabellen('vwo','35A4')[0][0],'35');
  assert.equal(K.vindTabellen('bb','grootheden').some(([nr])=>nr==='6'),true);
  assert.equal(K.vindTabellen('vwo','grootheden').some(([nr])=>nr==='4'),true);
});

test('voorbeeld: dichtheid koper gebruikt de tabel, kolomfactor en eenheid van de gekozen editie',()=>{
  for(const nv of NV){
    const q=K.maakVraag('stof',nv,{stof:'koper',stofsoort:'dichtheid'});
    const hv=nv==='havo'||nv==='vwo';
    assert.equal(q.tabel,hv?'tabel 8':nv==='bb'?'tabel 13':'tabel 15');
    assert.equal(q.w,hv?8960:8.96);
    assert.equal(q.e,hv?'kg/m³':'g/cm³');
    assert.equal(K.kijkGetalNa(q,'8,96',q.e).soort,hv?'factor':undefined);
  }
});

test('zelfcheck verschijnt alleen na het zoekvoorbeeld, met dezelfde vier controles in alle edities',async()=>{
  const {readFileSync}=await import('node:fs');
  const html=readFileSync(new URL('../../site/natuurkunde/oefenen-in-binas/index.html',import.meta.url),'utf8');
  const script=html.match(/<script type="module">([\s\S]*?)<\/script>/)[1].replace(/^\s*import[^\n]*\n/gm,'');
  for(const nv of NV){
    const nodes=new Map();
    const el=s=>{if(!nodes.has(s))nodes.set(s,{innerHTML:'',hidden:false,focus(){},classList:{toggle(){}}});return nodes.get(s)};
    const doc={querySelector:el,querySelectorAll:()=>[],body:el('body')};
    const storage={getItem:k=>JSON.stringify(k.endsWith('-niveau')?nv:k.endsWith('-tab')?'uitleg':null),setItem(){}};
    new Function('K','document','localStorage','globalThis','UitlegHulp','HULP','window',script)(K,doc,storage,{},{html:()=>'',koppel(){},hervat:()=>null},{},{Niveau:{start:(l,eigen)=>eigen,bewaar(){}}});
    for(let i=0;i<4;i++){
      const left=el('#left').innerHTML;
      assert.match(left,new RegExp('Stap '+(i+1)+' van 4'));
      assert.equal(left.includes('id="zoekzelfcheck"'),i===3);
      if(i===3){
        const check=left.match(/<details class="voorbeeld-stap" id="zoekzelfcheck">[\s\S]*?<\/details>/)[0];
        for(const term of ['tabelnaam','titel','kolomkop','eenheid','factor','jouw editie'])assert.ok(check.includes(term),term);
        assert.doesNotMatch(check,/<table|<img|8,96/);
      }
      el('#voorbeeld-volgende').onclick();
    }
    assert.doesNotMatch(el('#left').innerHTML,/id="zoekzelfcheck"/);
  }
});
