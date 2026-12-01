import assert from 'node:assert/strict';
import {test} from 'node:test';
import {beoordeel} from '../bouwronde4s-a/opgave.mjs';
import {kandidaten} from './index.mjs';

import {orakels} from './orakel.mjs';

for(const maker of kandidaten)for(const variant of maker.vormen)for(let tier=1;tier<=5;tier++){
 test(`${maker.id} · ${variant} · niveau ${tier}`,()=>{
  const prompts=new Set();
  for(let i=0;i<18;i++){
   const seed=Math.imul(i+1,2654435761)>>>0;
   const model=maker.generate(tier,variant,seed);
   const {vraag}=model;
   prompts.add(vraag.prompt);
   const antwoord=orakels[vraag.id](vraag);
   assert.deepEqual(model,maker.generate(tier,variant,seed));
   assert.ok(model.hints.every(Boolean));
   assert.equal(beoordeel(model,antwoord).correct,true,JSON.stringify({vraag,antwoord}));
   for(const {id,options} of vraag.velden){
    const fout=beoordeel(model,{...antwoord,[id]:options?.find(keuze=>keuze!==antwoord[id])??'onjuist'});
    assert.equal(fout.correct,false);
    assert.ok(fout.feedback[id]);
   }
  }
  assert.ok(prompts.size>1);
 });
}
