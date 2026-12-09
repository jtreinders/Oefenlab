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
