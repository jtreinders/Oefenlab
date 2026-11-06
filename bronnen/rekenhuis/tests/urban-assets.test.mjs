import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {product} from '../../../site/wiskunde/rekenhuis/config.mjs';

const base=new URL('../../../site/wiskunde/rekenhuis/assets/urban-trial/',import.meta.url);
const manifest=JSON.parse(await readFile(new URL('illustrations.json',base),'utf8'));
const expected=['urban-bed','urban-chair','urban-desk','urban-floor-lamp','urban-rug','urban-shelf','urban-skateboard','urban-sofa','urban-sport-poster'];

test('Urban & Street: negen losse modellen met vier aanzichten',async()=>{
 assert.equal(manifest.profile,'urban-trial');
 assert.deepEqual(manifest.size,{width:320,height:320});
 assert.deepEqual(manifest.anchor,{x:160,y:180});
 assert.deepEqual(Object.keys(manifest.models).sort(),expected);
 for(const id of expected){
  const model=manifest.models[id];
  assert.equal(model.views.length,4);
  assert.equal(model.height,product(id).height);
  assert.equal(model.width,product(id).width);
  assert.equal(model.depth,product(id).depth);
  const drawings=[];
  for(const [r,path] of model.views.entries()){
   assert.equal(path,`assets/urban-trial/${id}-${r}.svg`);
   const svg=await readFile(new URL(`${id}-${r}.svg`,base),'utf8');
   assert.match(svg,/width="320" height="320" viewBox="-160 -180 320 320"/);
   assert.match(svg,/<polygon /);
   drawings.push(svg.replace(/aria-label="[^"]*"/,''));
   assert.doesNotMatch(svg,/<script|<image|(?:href|src)="https?:/i);
  }
  assert.equal(new Set(drawings).size,4,`${id}: vier verschillende geometrische aanzichten`);
 }
});

import {execFileSync} from 'node:child_process';
test('Urban-assets komen exact uit de bron-generator',()=>{
 execFileSync(process.execPath,[new URL('../assets/generate-urban.mjs',import.meta.url).pathname,'--check']);
});
