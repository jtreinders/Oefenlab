// Schakelen met de derailleur in achteraanzicht (#2150).
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {CASSETTE,begin,kettinglengte,kooihoek,kransNr,schakel} from '../../site/techniek/fietstechnieklab/schakelbeeld.js';

test('de derailleur schuift eerst, daarna wisselt de ketting één kransje tegelijk', () => {
  const s=begin(3); let vorige=3;
  for(let i=0;i<600;i++){
    schakel(s,6,true,0.02);
    assert(Math.abs(s.nr-vorige)<=1); vorige=s.nr;
    if(s.over>0)assert(Math.abs(s.arm-s.naar)<0.05);
  }
  assert.deepEqual([s.nr,s.naar,s.over],[6,6,0]);
});
test('zonder trappen schuift de derailleur wel, maar wisselt de ketting niet', () => {
  const s=begin(3);
  for(let i=0;i<300;i++)schakel(s,2,false,0.02);
  assert.equal(s.nr,3); assert(Math.abs(s.arm-2)<0.05); assert.equal(s.loop,0);
});
test('de ketting blijft even lang: de kooi draait naar voren bij een groter kransje', () => {
  for(const voor of [38,44,52]){
    const hoeken=CASSETTE.map(z=>kooihoek(voor,z));
    hoeken.slice(1).forEach((h,i)=>assert(h>hoeken[i]));
    CASSETTE.forEach(z=>assert(Math.abs(kettinglengte(voor,z)-1)<0.002,`${voor}/${z}`));
  }
  assert.equal(CASSETTE[kransNr(18)],18);
});
