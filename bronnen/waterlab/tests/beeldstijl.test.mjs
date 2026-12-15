import test from 'node:test';
import assert from 'node:assert/strict';
import {
  bekerAchter,bekerVoor,waterSpiegel,driepootBeeld,ijsblok,belBeeld,nevelBeeld,
  thermometerHuls,rodeKolom
} from '../../../site/natuurkunde/waterlab/beeldstijl.js';

const beker={x0:130,x1:300,top:120,bodem:286};

test('schenkbek, passende gaasplaat en meniscus blijven aparte lagen',()=>{
  assert.match(bekerAchter(beker),/M112 112/);
  assert.match(bekerVoor(beker),/water|M113 112/);
  assert.match(driepootBeeld(),/water-gaasclip/);
  const leeg=waterSpiegel(beker,286,0,0), half=waterSpiegel(beker,205,2,0);
  assert.match(leeg,/height="0"/);
  assert.match(half,/height="81"/);
  assert.match(half,/data-waterbeeld="meniscus"/);
  assert.match(half,/clip-path="url\(#glasclip\)"/);
});

test('ijs, luchtbel en dampbel hebben eigen visuele kenmerken',()=>{
  assert.match(ijsblok({x:185,y:201,z:29,variant:1}),/water-ijszij/);
  assert.notEqual(ijsblok({x:185,y:201,z:29,variant:1}),ijsblok({x:185,y:201,z:29,variant:0}));
  assert.notEqual(belBeeld(180,205,4,true),belBeeld(180,205,4,false));
});

test('condensnevel is een opkomend en verdwijnend beeldlaagje, geen gasdeeltjes',()=>{
  assert.equal(nevelBeeld({x:150,y:96,r:9,t:0}),'');
  assert.match(nevelBeeld({x:150,y:86,r:11,t:1}),/data-waterbeeld="condensnevel"/);
  assert.match(nevelBeeld({x:150,y:86,r:11,t:1}),/aria-hidden="true"/);
  assert.equal(nevelBeeld({x:150,y:42,r:16,t:2.6}),'');
});

test('glas en overgang naar het reservoir veranderen de meetpositie niet',()=>{
  assert.match(thermometerHuls(170,44,392,22,22,{schaalkaart:true}),/water-kaart/);
  const kolom=rodeKolom(170,103.244,392,8,22);
  assert.match(kolom,/y="103.2"/);
  assert.match(kolom,/cy="406"/);
});
