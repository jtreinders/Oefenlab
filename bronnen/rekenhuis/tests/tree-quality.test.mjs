import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {product} from '../../../site/wiskunde/rekenhuis/config.mjs';
import {treeViews,treeRotation,applyTreeImage} from '../../../site/wiskunde/rekenhuis/tree-quality.mjs';
import {treeReviewState} from '../../../site/wiskunde/rekenhuis/tree-review.mjs';
import {exportGame,importGame,validateGame} from '../../../site/wiskunde/rekenhuis/storage.mjs';
test('4C presenteert dezelfde boom met vier lokale, controleerbare aanzichten en hetzelfde grondcontact',()=>{
 const item=product('garden-tree');assert.deepEqual([item.price,item.width,item.depth,item.height],[80,2,2,160]);assert.deepEqual(item.rotations,[0,1,2,3]);
 const manifest=JSON.parse(readFileSync(new URL('../../../site/wiskunde/rekenhuis/assets/tree-quality/manifest.json',import.meta.url)));
 assert.equal(treeViews.length,4);assert.equal(manifest.views.length,4);
 for(const [r,v]of treeViews.entries()){
  assert.equal(v.rotation,r);const m=manifest.views[r];assert.ok(m.bytes<450000);assert.ok(m.source.width>600&&m.source.height>600);
  const bytes=readFileSync(new URL('../../../site/wiskunde/rekenhuis/'+v.href,import.meta.url));assert.equal(createHash('sha256').update(bytes).digest('hex'),m.sha256);
  const scale=v.size.width/m.source.width;assert.ok(Math.abs(m.root[0]*scale-v.anchor.x)<1e-8);assert.ok(Math.abs(m.root[1]*scale-v.anchor.y-40)<1e-8);assert.ok(Math.abs(m.crownY*scale-v.anchor.y+120)<1e-8);
  assert.equal(treeRotation(item.visual.views[r]),r);assert.equal(treeRotation('assets/visual-quality/garden-tree-'+r+'.svg'),r);
 }
 assert.equal(treeRotation('assets/outdoor/garden-shrub-0.svg'),null);
});
test('4C-beeldadapter gebruikt wereldanker, verandert geen hitgebied en is idempotent via padherkenning',()=>{
 const attrs={href:'assets/outdoor/garden-tree-2.svg',x:'-212',y:'-140',width:'1024',height:'768'},image={dataset:{},getAttribute:k=>attrs[k],setAttribute:(k,v)=>{attrs[k]=String(v);}};
 applyTreeImage(image,2);const v=treeViews[2];assert.equal(Number(attrs.x),300-v.anchor.x);assert.equal(Number(attrs.y),100-v.anchor.y);assert.equal(attrs.href,v.href);assert.equal(treeRotation(attrs.href),null);assert.equal(image.dataset.treeQuality,'4c');
});
test('beoordelingsscènes plaatsen 1/4/16/32 bomen legaal en bewaren normale schema-4-voortgang',()=>{
 for(const n of [1,4,16,32]){const s=treeReviewState(n);validateGame(s);const json=exportGame(s);assert.equal(s.inventory.filter(i=>i.catalogId==='garden-tree'&&i.placement?.roomId==='outdoors').length,n);assert.deepEqual(importGame(json),s);assert.ok(!json.includes('tree-quality'));assert.equal(s.startCoins,25);}
 assert.throws(()=>treeReviewState(375));
});
