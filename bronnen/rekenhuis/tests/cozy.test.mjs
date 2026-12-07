import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {catalog} from '../../../site/wiskunde/rekenhuis/config.mjs';
import {resolveVisual} from '../../../site/wiskunde/rekenhuis/visual-resolver.mjs';
import {roomShell} from '../../../site/wiskunde/rekenhuis/room-shell.mjs';
test('Cozy-proef behoudt originele SVG-geometrie en laat andere proefbeelden intact',async()=>{
 for(const item of catalog.filter(i=>i.assetVersion!==7))for(let r=0;r<4;r++){
  const fallback=resolveVisual(item,r,'fallback'),trial=resolveVisual(item,r,'cozy-trial');
  if(item.visual.exact){assert.deepEqual(trial,fallback);assert.equal(trial,item.visual.exact[r]??item.visual.exact[0]);continue;}
  assert.equal(fallback.href,item.visual.views[r]);
  assert.deepEqual(trial.size,item.visual.size);assert.deepEqual(trial.anchor,item.visual.anchor);
  if(item.id==='garden-path'){
   const svg=await readFile(new URL('../../../site/wiskunde/rekenhuis/'+trial.href,import.meta.url),'utf8');
   assert.match(svg,/viewBox="-512 -240 1024 768"/);continue;
  }
  if(item.style!=='cozy-nature'){assert.deepEqual(trial,fallback);continue;}
  const svg=await readFile(new URL('../../../site/wiskunde/rekenhuis/'+trial.href,import.meta.url),'utf8');
  assert.match(svg,/viewBox="-160 -180 320 320"/);assert.doesNotMatch(svg,/<script|https?:\/\/(?!www.w3.org)/);
 }
 const room={id:'room-1',style:'hardcore-gaming',width:6,depth:6,x:0,y:0},world={rooms:[room],doors:[]};
 assert.equal(roomShell(room,world),roomShell(room,world,'room','cozy-trial'));
});

test('Neon & Cyber behoudt eigen beelden, ook wanneer die collectie later actief wordt',()=>{
 const neon={...catalog.find(i=>i.id==='gaming-desk'),style:'neon-cyber'};
 for(let r=0;r<4;r++)assert.deepEqual(resolveVisual(neon,r,'cozy-trial'),resolveVisual(neon,r));
});

import {objectHitPolygon} from '../../../site/wiskunde/rekenhuis/hit-geometry.mjs';
import {project} from '../../../site/wiskunde/rekenhuis/world.mjs';
function contains(poly,x,y){
 const a=poly.split(' ').map(p=>p.split(',').map(Number));let inside=false;
 for(let i=0,j=a.length-1;i<a.length;j=i++)if((a[i][1]>y)!==(a[j][1]>y)&&x<(a[j][0]-a[i][0])*(y-a[i][1])/(a[j][1]-a[i][1])+a[i][0])inside=!inside;
 return inside;
}
test('Bed heeft een volledig raakvlak; beide wandlijsten raken alleen hun hangende lijstvlak',()=>{
 const bed=catalog.find(i=>i.id==='bed');
 assert.ok(contains(objectHitPolygon(bed,{x:0,y:0,rotation:0}),300,100));
 for(const id of ['wall-art','gaming-wall-art'])for(const rotation of [0,3]){
  const item=catalog.find(i=>i.id===id),p={x:0,y:0,rotation},poly=objectHitPolygon(item,p);
  const center=rotation===0?project(1,.025):project(.025,1);
  assert.ok(contains(poly,center.x,center.y-82));
  assert.ok(!contains(poly,center.x,center.y-5));
 }
 // Gemengde voorbeeldindeling: de klik in het bed raakt geen wanddecoratie meer.
 assert.ok(!contains(objectHitPolygon(catalog.find(i=>i.id==='wall-art'),{x:1,y:0,rotation:0}),300,100));
});
