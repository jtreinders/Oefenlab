import assert from 'node:assert/strict';
import fs from 'node:fs';
import {project,footprint,fits,place} from '../../../site/wiskunde/rekenhuis/world.mjs';
import {product} from '../../../site/wiskunde/rekenhuis/config.mjs';
import './catalogus-proef.mjs';
const main=JSON.parse(fs.readFileSync('exact-views.json','utf8')), roomId='gaming-proef';
const layout=JSON.parse(fs.readFileSync('beginopstelling.json','utf8'));
const world={rooms:[{id:roomId,x:0,y:0,width:6,depth:6}]};
const state={world,inventory:[]};let count=0;
for(const [id,cat,x,y,r] of layout){
 const it={id,catalogId:cat,placement:null};state.inventory.push(it);place(state,id,roomId,x,y,r);
 const prod=product(cat), views=main[id];assert.equal(views.length,4);
 for(const rot of prod.rotations){
  const v=views[rot],w=prod.layer==='wall'?0:2, h=prod.layer==='wall'?0:2;
  const s={world,inventory:[{id,catalogId:cat,placement:null}]};
  assert(fits(s,s.inventory[0],roomId,w,h,rot));
  assert.deepEqual(v.footprint,footprint(prod,rot));
  assert(fs.existsSync(v.href));count++;
 }
}
assert.equal(count,38);assert.equal(state.inventory.length,10);
for(const id of ['gaming-monitors','gaming-headset']) {
 assert.equal(main[id].length,4);
 for(const v of main[id])assert(fs.existsSync(''+v.href));
}
const camera=JSON.parse(fs.readFileSync('kamervloer.json','utf8'));
[[0,0],[6,0],[6,6],[0,6]].forEach(([x,y],i)=>{const a=project(x,y);assert(Math.abs(a.x-camera.worldCorners[i][0])<1e-6&&Math.abs(a.y-camera.worldCorners[i][1])<1e-6)});
console.log('10 plaatsbare objecten, 38 toegestane standen, 2 gekoppelde accessoires, 4 vloerhoeken');
