import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { beelden, schaalRasterbeelden, schaalModelVoor } from '../../../site/natuurkunde/schaallab/beelden.js';
import { alsDiameter, pixels } from '../../../site/natuurkunde/schaallab/metingen.js';

const root=new URL('../../../site/natuurkunde/schaallab/',import.meta.url);
const items=JSON.parse(readFileSync(new URL('catalogus.json',root))).map(alsDiameter);
const item=id=>items.find(o=>o.id===id);
const rasterIds=['kubus-cm','papier-a4','mens','struisvogel','tafeltennisbal','foerageerbij',
 'giraffe','blauwe-vinvis','sequoiadendron','burj-khalifa','eiffeltoren','saturn-v','mier','reuzenkwal'];

test('schaalcanvas: de veertien illustraties staan lokaal en hebben een vastgelegde meetas',()=>{
 const hoogtes=new Set(['papier-a4','mens','struisvogel','giraffe','sequoiadendron','burj-khalifa','eiffeltoren','saturn-v']);
 for(const id of rasterIds){
   assert.ok(item(id)?.meter>0,id);
   const beeld=schaalRasterbeelden[id];
   assert.equal(beeld.foto,undefined,id);
   assert.equal(beeld.as,hoogtes.has(id)?'hoogte':'breedte',id);
   assert.equal(beeld.src,"assets/schaal-"+id+".webp",id);
   const b=readFileSync(new URL(beeld.src,root));
   assert.equal(b.toString('ascii',0,4),'RIFF',id);
   assert.equal(b.toString('ascii',8,12),'WEBP',id);
   assert.ok(beeld.verhouding>0,id);
 }
 assert.equal(schaalRasterbeelden['papier-a4'].verhouding,210/297);
 assert.equal(schaalRasterbeelden.foerageerbij.asFractie,400/462);
 assert.equal(schaalRasterbeelden.mier.asFractie,294/419);
 assert.equal(schaalRasterbeelden.mier.asBegin,84/419);
 assert.equal(pixels(item('kubus-cm').meter,-2),100);
 assert.equal(pixels(item('mens').meter,0),175);
});
test('schaalcanvas: modellen alleen voor interpreteerbare meetassen, nooit een detailfoto op schaal zetten',()=>{
 for(const id of ['atoom-h','proton','eicel','e-coli','melkweg']){
   const beeld=schaalModelVoor(item(id));
   assert.ok(beeld.schema,id);
   assert.match(beeld.src,/^data:image\/svg[+]xml,/);
 }
 for(const id of ['water','aarde-maan','elektroncompton','lichtjaar','marianentrog']){
   assert.equal(schaalModelVoor(item(id)),null,id);
 }
 assert.equal(beelden.orionnevel.foto,true);
 assert.equal(schaalModelVoor(item('orionnevel')),null);
 assert.ok(schaalRasterbeelden.giraffe.fallbackSchema);
});
