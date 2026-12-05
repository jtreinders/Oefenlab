import assert from 'node:assert/strict';
import fs from 'node:fs';
import {project,footprint,fits,place} from '../../../site/wiskunde/rekenhuis/world.mjs';
import {product} from '../../../site/wiskunde/rekenhuis/config.mjs';
import {proefCatalogus} from './catalogus-proef.mjs';
const main=JSON.parse(fs.readFileSync('exact-views.json','utf8')), roomId='test';
const layout={kleed:['rug',1,2,1],plant:['plant',0,0,0],sofa:['sofa',0,2,1],desk:['desk',3,0,0],
 tafel:['side-table',2,3,0],pc:['gaming-pc',4,1,1],arcade:[proefCatalogus.arcade.id,1,0,0],
 kruk:[proefCatalogus.kruk.id,1,1,0],stelling:[proefCatalogus.stelling.id,2,0,0],
 plank:[proefCatalogus.plank.id,3,0,0],voetstuk:[proefCatalogus.voetstuk.id,0,4,0]};
const fixtures={world:{rooms:[{id:roomId,width:6,depth:6}]},inventory:[]};let count=0;
for(const [id,[cat,x,y,r]] of Object.entries(layout)){
 const it={id,catalogId:cat,placement:null};fixtures.inventory.push(it);place(fixtures,id,roomId,x,y,r);
 const prod=product(cat), views=main[id];
 assert.equal(views.length,4);
 for(const rot of prod.rotations){
  const v=views[rot],w=prod.layer==='wall'?0:2, h=prod.layer==='wall'?0:2;
  const s={world:fixtures.world,inventory:[{id,catalogId:cat,placement:null}]};
  assert(fits(s,s.inventory[0],roomId,w,h,rot));
  assert.deepEqual(v.footprint,footprint(prod,rot));
  assert(fs.existsSync(v.href));count++;
 }
}
assert.equal(count,42);assert.equal(fixtures.inventory.length,11);
assert.equal(main.schermset.length,4);
for(const [i,t] of main.schermset.entries()){
 assert(fs.existsSync(t.href));
 const d=main.desk[i];
 assert(t.deskMount.x>=-d.anchor.x&&t.deskMount.x<=d.size.width-d.anchor.x);
 assert(t.deskMount.y>=-d.anchor.y&&t.deskMount.y<=d.size.height-d.anchor.y);
}
const cam=JSON.parse(fs.readFileSync('kamervloer.json','utf8'));
[[0,0],[6,0],[6,6],[0,6]].forEach(([x,y],i)=>{const a=project(x,y);assert(Math.abs(a.x-cam.worldCorners[i][0])<1e-6&&Math.abs(a.y-cam.worldCorners[i][1])<1e-6)});
console.log('11 plaatsbare objecten, 42 toegestane standen, 4 tafelsets, 4 vloerhoeken');
