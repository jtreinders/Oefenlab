import test from 'node:test';
import assert from 'node:assert/strict';
import {pointsPath,STOOM,WATER} from '../../site/techniek/turbinelab/doorstroming.js';
import {steamView,waterView,gasView} from '../../site/techniek/turbinelab/beeld.js';
import {water,steam} from '../../site/techniek/turbinelab/model.js';
const join=(a,b)=>{assert.deepEqual(a.at(-1),b[0]);return [...a,...b.slice(1)];};
const samples=points=>points.slice(1).flatMap(([x,y],i)=>Array.from({length:21},(_,n)=>[points[i][0]+(x-points[i][0])*n/20,points[i][1]+(y-points[i][1])*n/20]));
test('Stoom: aangesloten in- en uitlaat en geen stromingspijl door de horizontale as',()=>{
 const points=join(join(STOOM.inlaat,STOOM.kamer),STOOM.uitlaat),route=pointsPath(points);
 for(const [x,y] of samples(points)) assert.ok(x<66||x>534||y>198,`${x},${y}`);
 for(const type of ['Impuls','Reactie'])for(const flow of [0,18,36]){
  const p={type,inlet:18,outlet:2,temp:490,flow};const r=steam(p);
  const svg=steamView(p,r,.3,{flow:true,overlay:'Geen'});
  assert.equal(svg.includes(`d="${route}"`),flow>0);assert.ok(svg.includes(`d="${pointsPath(STOOM.inlaat)}"`));assert.ok(svg.includes(`d="${pointsPath(STOOM.uitlaat)}"`));
 }
});
test('Water: beide rotorbanen aangesloten, langs de as en onderuit open',()=>{
 for(const type of ['Kaplan','Francis']){const d=WATER[type];const links=join(d.inlaat,d.links),rechts=join(d.inlaat2,d.rechts);
  for(const [x,y] of samples(links))assert.ok(x<287||y>218);for(const [x,y] of samples(rechts))assert.ok(x>353||y>218);
  assert.equal(links.at(-1)[1],329);assert.equal(rechts.at(-1)[1],329);
  for(const flow of [0,6,50])for(const blade of [15,45,100]){const p={type,flow,blade,head:75,load:85};const r=water(p);const svg=waterView(p,r,.5,{flow:true});assert.equal(svg.includes(`d="${pointsPath(links)}"`),r.flow>0);assert.equal(svg.includes(`d="${pointsPath(rechts)}"`),r.flow>0);}
 }
});
test('Pelton: straal raakt loper, afgescheiden afvoer loopt langs de rand',()=>{
 const d=WATER.Pelton;join(d.inlaat,d.straal);join(d.straal,d.afvoer);
 assert.ok(samples(d.afvoer).every(([x,y])=>Math.hypot(x-334,y-198)>80));
 assert.ok(d.afvoer.at(-1)[1]>320);
 for(const flow of [0,6]){let p={type:'Pelton',flow,blade:80,head:250,load:85};let r=water(p);let svg=waterView(p,r,.2,{flow:true});assert.equal(svg.includes(`d="${pointsPath(d.afvoer)}"`),r.flow>0);assert.ok(svg.includes('Waterafvoer'));}
});
test('Gasturbine: afzonderlijk aanduiden van inlaatlucht en rookgas',()=>{
 const p={type:'Gasturbine',flow:20};let s=gasView(p,{},.23,{flow:true});assert.ok(s.includes('Compressor · lucht'));assert.ok(s.includes('Turbine · rookgas'));assert.ok(s.includes('Rookgas uit'));
 assert.ok(!gasView({...p,flow:0},{},.23,{flow:true}).includes('stroke-dasharray="9 12"'));
});
