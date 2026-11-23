import assert from 'node:assert/strict';
import { test } from 'node:test';
import { random } from '../../../site/wiskunde/rekenlab/random.mjs';
import { check } from '../../../site/wiskunde/rekenlab/check.mjs';
import { orakel as pakketA } from '../bouwronde4u-a/tests/orakel.mjs';
import { orakel as pakketB } from '../bouwronde4u-b/tests/orakel.mjs';
import { ontwerpen, maakBronvraag } from './bronadapter.mjs';

for (const [index,{id,varianten,signalen}] of ontwerpen.entries()) {
  test(`${id} · correctie en bereikbare zelfstandige handelingen`,()=>{
    const maak = (tier,variant,seed)=>maakBronvraag(id,tier,variant,random(Math.imul(seed,2654435761)>>>0));
    for (const variant of varianten) for (let tier=1;tier<=5;tier++) for (let s=0;s<12;s++) {
      const q=maak(tier,variant,s);
      const vraag={...q.data.round4u,velden:q.data.fields};
      const antwoord=(index<4?pakketA:pakketB)(vraag);
      const aanvullend={...q,skillId:id,rules:{geometricTolerance:0}};
      assert.ok(check(aanvullend,antwoord).correct);
      assert.equal(check(aanvullend,{}).correct,false);
    }
    for (const [naam,{tier,variant}] of Object.entries(signalen)) {
      const passend=new Set();
      for (let i=0;i<64;i++) {
        const {features}=maak(tier,variant,i);
        if (features.coverageSignals.includes(naam)) passend.add(features.contentKey);
      }
      assert.ok(passend.size>=2,naam);
    }
  });
}
