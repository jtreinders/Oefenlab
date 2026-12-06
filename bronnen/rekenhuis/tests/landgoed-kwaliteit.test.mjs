import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {product} from '../../../site/wiskunde/rekenhuis/config.mjs';
import {resolveVisual} from '../../../site/wiskunde/rekenhuis/visual-resolver.mjs';
import {voorbeeldlandgoed} from '../../../site/wiskunde/rekenhuis/voorbeeldlandgoed.mjs';
import {importGame,exportGame,validateGame} from '../../../site/wiskunde/rekenhuis/storage.mjs';
import {gevelSvg} from '../../../site/wiskunde/rekenhuis/landgoed-gevel.mjs';
const root=new URL('../../../site/wiskunde/rekenhuis/',import.meta.url);
test('Landgoed: iedere bestaande betaalfase en draaiing heeft een WebP met hetzelfde rasteranker',()=>{
 const bronnen=new Set();
 for(const id of ['sport-pool','sport-football','sport-stand']){
  const item=product(id);
  for(const rotation of item.rotations)for(let phase=1;phase<=item.stages.length;phase++){
   const visual=resolveVisual(item,rotation,'standard',{phase});
   assert.match(visual.href,/^assets\/landgoed\//);
   assert.deepEqual(visual.anchor,{x:512,y:240});
   assert.deepEqual(visual.size,{width:1024,height:768});
   assert.equal(readFileSync(new URL(visual.href,root)).toString('ascii',8,12),'WEBP');
   bronnen.add(visual.href);
   assert.equal(resolveVisual(item,rotation,'garden-4d',{phase}).href,item.stages[phase-1].views[rotation]);
  }
 }
 assert.equal(bronnen.size,40);
 for(let i=0;i<4;i++)assert.equal(readFileSync(new URL('assets/landgoed/tribune-open-'+i+'.webp',root)).toString('ascii',8,12),'WEBP');
 assert.deepEqual(resolveVisual(product('garden-path')).anchor,{x:41,y:2});
});
test('Voorbeeldlandgoed is geldig, zelfstandig en behoudt geometrie en betaalbewijzen bij import',()=>{
 const s=voorbeeldlandgoed();
 validateGame(s);
 const saved=exportGame(s);
 const opnieuw=importGame(saved);
 assert.deepEqual(opnieuw.estate,s.estate);
 assert.deepEqual(opnieuw.world,s.world);
 assert.deepEqual(opnieuw.inventory,s.inventory);
 assert.equal(opnieuw.coins,s.coins);
 assert.deepEqual(s.estate.projects.map(p=>[p.type,p.phase]),[['sport-pool',4],['sport-football',3],['sport-stand',3]]);
 assert.equal(s.estate.receipts.length,12);
 assert.match(gevelSvg(s.world.rooms),/data-landgoed-gevelkamer/);
 assert.equal(exportGame(s),saved);
 assert.notEqual(voorbeeldlandgoed(),s);
});
