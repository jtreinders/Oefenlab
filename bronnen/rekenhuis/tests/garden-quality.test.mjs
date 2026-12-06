import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {catalog,product} from '../../../site/wiskunde/rekenhuis/config.mjs';
import {resolveVisual} from '../../../site/wiskunde/rekenhuis/visual-resolver.mjs';
import {gardenIds,gardenReviewState,gardenStorage,loadGardenTrial,GARDEN_KEY} from '../../../site/wiskunde/rekenhuis/garden-review.mjs';
import {KEY,save,load,exportGame,importGame} from '../../../site/wiskunde/rekenhuis/storage.mjs';
import {buy} from '../../../site/wiskunde/rekenhuis/shop.mjs';
import {fitsOutdoor,placeOutdoor} from '../../../site/wiskunde/rekenhuis/estate.mjs';
import {store} from '../../../site/wiskunde/rekenhuis/world.mjs';
import {treeViews} from '../../../site/wiskunde/rekenhuis/tree-assets.mjs';
import {thumbnail} from '../../../site/wiskunde/rekenhuis/renderer.mjs';
const expected=[[80,2,2,160],[25,1,1,42],[20,2,1,20],[60,2,1,55],[150,2,2,130],[180,1,2,65],[450,3,3,12],[30,1,1,55]];
test('4D bewaart acht artikelcontracten, normale beeldpaden en 4C-boommetadata',()=>{
 for(const [n,id]of gardenIds.entries()){
  const item=product(id);assert.deepEqual([item.price,item.width,item.depth,item.height],expected[n]);assert.deepEqual(item.rotations,[0,1,2,3]);assert.equal(item.layer,'furniture');
  for(const r of item.rotations){assert.equal(resolveVisual(item,r).href,resolveVisual(item,r,'garden-4d').href);assert.equal(resolveVisual(item,r,'unknown').href,item.visual.views[r]);assert.match(thumbnail(item,r),/assets\/(garden-quality|tree-quality)\//);assert.equal(resolveVisual(item,r,'garden-4d').href.includes('.webp'),true);const v=resolveVisual(item,r,'garden-4d'),box=thumbnail(item,r,'garden-4d').match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);assert.ok(box[0]<=-v.anchor.x&&box[1]<=-v.anchor.y);assert.ok(box[0]+box[2]>=v.size.width-v.anchor.x&&box[1]+box[3]>=v.size.height-v.anchor.y);}
 }
 for(let r=0;r<4;r++)assert.deepEqual(resolveVisual(product('garden-tree'),r,'garden-4d'),treeViews[r]);
 const stage=product('sport-pool');assert.equal(resolveVisual(stage,2,'garden-4d',{phase:1}).href,stage.stages[0].views[2]);
 for(const item of catalog.filter(i=>!gardenIds.includes(i.id))){assert.equal(resolveVisual(item,0,'garden-4d').href,item.visual.views[0]);assert.equal(thumbnail(item,0,'garden-4d'),thumbnail(item,0,'unknown'));}
});
test('4D-proefopslag raakt gewone voortgang niet, ook niet bij import of beschadigde proef',()=>{
 const map=new Map([[KEY,exportGame(gardenReviewState())]]),storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)};
 const ordinary=map.get(KEY),trial=loadGardenTrial(storage);assert.equal(trial.writable,true);const original=exportGame(trial.state);
 buy(trial.state,'garden-fence','extra');assert.equal(save(gardenStorage(storage),trial.state),true);assert.equal(map.get(KEY),ordinary);assert.equal(load(storage).state.inventory.length,8);assert.equal(loadGardenTrial(storage).state.inventory.length,9);
 save(gardenStorage(storage),importGame(original));assert.equal(map.get(KEY),ordinary);assert.equal(map.has(GARDEN_KEY),true);
 map.set(GARDEN_KEY,'broken');assert.equal(loadGardenTrial(storage).writable,false);assert.equal(map.get(GARDEN_KEY),'broken');assert.equal(map.get(KEY),ordinary);
 const blocked={getItem(){throw Error('blocked');},setItem(){throw Error('blocked');}};const b=loadGardenTrial(blocked);assert.equal(b.writable,false);assert.equal(b.state.inventory.length,8);assert.equal(save(gardenStorage(blocked),b.state),false);assert.doesNotThrow(()=>exportGame(b.state));
});
test('alle acht proefartikelen draaien, verplaatsen en opbergen met ongewijzigde botsingen en saves',()=>{
 const state=gardenReviewState();assert.equal(state.spentCoins,995);const original=exportGame(state);
 for(const i of state.inventory){for(let r=0;r<4;r++){placeOutdoor(state,i.id,15,15,r);assert.equal(fitsOutdoor(state,{id:'other',catalogId:i.catalogId},15,15,r),false);assert.equal(fitsOutdoor(state,i,0,0,r),false);assert.equal(fitsOutdoor(state,i,20,20,r),false);assert.deepEqual(importGame(exportGame(state)),state);store(state,i.id);assert.equal(i.placement,null);} }
 assert.ok(!original.includes('garden-4d'));assert.ok(!original.includes('.webp'));assert.ok(!original.includes(GARDEN_KEY));assert.equal(exportGame(importGame(original)),original);
});
test('nieuwe beelden hebben gecontroleerde bytes, bronankers, vier richtingen en afgesproken budget',()=>{
 const manifest=JSON.parse(readFileSync(new URL('../../../site/wiskunde/rekenhuis/assets/garden-quality/manifest.json',import.meta.url)));let total=1601990,rgba=4*631*623*4;
 assert.equal(manifest.objects.length,7);
 for(const obj of manifest.objects){assert.equal(obj.views.length,4);if(obj.catalogId==='garden-fence'){const contacts=[[11.6,13.8],[12.4,25.8],[-11.6,26.2],[-12.4,14.2]];obj.views.forEach((v,r)=>v.ground.forEach((n,k)=>assert.ok(Math.abs(n-contacts[r][k])<1e-8)));}for(const v of obj.views){const bytes=readFileSync(new URL('../../../site/wiskunde/rekenhuis/'+v.href,import.meta.url));assert.equal(bytes.length,v.bytes);assert.equal(createHash('sha256').update(bytes).digest('hex'),v.sha256);assert.ok(v.transparentPixels>0);assert.ok(Math.abs(v.sourceAnchor[0]*v.scale-v.anchor.x-v.ground[0])<1e-7);assert.ok(Math.abs(v.sourceAnchor[1]*v.scale-v.anchor.y-v.ground[1])<1e-7);total+=v.bytes;rgba+=v.pixelWidth*v.pixelHeight*4;}}
 assert.ok(total<=8000000,`Totaal ${total}`);assert.ok(rgba<=32*1048576,`RGBA ${rgba}`);
});
