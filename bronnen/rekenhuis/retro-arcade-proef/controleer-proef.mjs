import assert from 'node:assert/strict';
import {project,footprint,fits,place} from '../../../site/wiskunde/rekenhuis/world.mjs';
import {product} from '../../../site/wiskunde/rekenhuis/config.mjs';
import fs from 'node:fs';
const r=JSON.parse(fs.readFileSync('exact-views.json','utf8')), roomId='test';
for (const [f,views] of Object.entries(r)) {
 let item=product(({pc:'gaming-pc',kleed:'rug',tafel:'side-table'})[f]??f);
 assert.equal(views.length,4);
 const state={world:{rooms:[{id:roomId,width:6,depth:6}]},inventory:[{id:f,catalogId:item.id,placement:null}]};
 for (const [rot,v] of views.entries()) {
  const x=2,y=2;assert(fits(state,state.inventory[0],roomId,x,y,rot));place(state,f,roomId,x,y,rot);
  assert.deepEqual(v.footprint,footprint(item,rot));
  const o=project(x,y);const min={x:o.x-v.anchor.x,y:o.y-v.anchor.y};
  for (const [fx,fy] of v.contact_points_tiles){
   assert(fx>0&&fx<v.footprint[0]&&fy>0&&fy<v.footprint[1]);
   const p=project(x+fx,y+fy);assert(p.x>=min.x&&p.x<=min.x+v.size.width&&p.y>=min.y&&p.y<=min.y+v.size.height);
  }
  assert(fs.existsSync(v.href));
 }
}
console.log('zes meubels en decoraties: 24 rotaties op echt Rekenhuis-raster gecontroleerd');
const camera=JSON.parse(fs.readFileSync('kamervloer.json','utf8')), corners=[[0,0],[6,0],[6,6],[0,6]];
for (const [i,[tx,ty]] of corners.entries()){
 const {x,y}=project(tx,ty), [cx,cy]=camera.worldCorners[i];
 assert(Math.abs(x-cx)<1e-6&&Math.abs(y-cy)<1e-6);
}
console.log('4 gemarkeerde hoeken van de kamervloer vallen op het spelraster');
