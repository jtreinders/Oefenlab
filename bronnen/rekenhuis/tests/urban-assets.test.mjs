import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const base=new URL('../../../site/wiskunde/rekenhuis/assets/urban-trial/',import.meta.url);
const manifest=JSON.parse(await readFile(new URL('illustrations.json',base),'utf8'));
const expected=['urban-desk','urban-shelf','urban-sofa'];

test('Urban & Street: drie losse modellen met vier aanzichten',async()=>{
 assert.equal(manifest.profile,'urban-trial');
 assert.deepEqual(manifest.size,{width:320,height:320});
 assert.deepEqual(manifest.anchor,{x:160,y:180});
 assert.deepEqual(Object.keys(manifest.models).sort(),expected);
 for(const id of expected){
  const model=manifest.models[id];
  assert.equal(model.views.length,4);
  for(const [r,path] of model.views.entries()){
   assert.equal(path,`assets/urban-trial/${id}-${r}.svg`);
   const svg=await readFile(new URL(`${id}-${r}.svg`,base),'utf8');
   assert.match(svg,/width="320" height="320" viewBox="-160 -180 320 320"/);
   assert.match(svg,/<polygon /);
   assert.doesNotMatch(svg,/<script|<image|https?:\/\//i);
  }
 }
});
