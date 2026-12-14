// Meet hoe vaak dezelfde vraag direct terugkomt in de vmbo-scheikundelabs (kern.js → maakVraag).
// Draai: node --test bronnen/tests/scheikunde-herhaling.test.mjs
// Werkwijze zoals in de app: R.vorige = vraagSleutel(Q) en maakVraag(level, R.vorige).
import test from 'node:test';import assert from 'node:assert/strict';
const LABS=['ontleden','zouten','metalen','schoonmaak','zuren-basen','koolstof','broeikaseffect'];
const RONDES=500,LEN=6;
function meet(K,level){
  let metHerhaling=0;const verschillend=new Set();
  for(let r=0;r<RONDES;r++){let vorige,dubbel=false;
    for(let i=0;i<LEN;i++){const q=K.maakVraag(level,vorige);const s=K.vraagSleutel(q);verschillend.add(s);if(s===vorige)dubbel=true;vorige=s;}
    if(dubbel)metHerhaling++;}
  return {pct:100*metHerhaling/RONDES,verschillend:verschillend.size};
}
// Labs en niveaus die in de herstelronde van 14-12-2026 zijn aangevuld tot minstens 8 verschillende vragen.
const MINSTENS8={broeikaseffect:[1,2,3,4,5,6],metalen:[3]};
for(const [lab,lvs] of Object.entries(MINSTENS8))test(`${lab}: minstens 8 verschillende vragen per aangevuld niveau`,async()=>{
  const K=await import(`../../site/scheikunde/${lab}/kern.js`);
  for(const lv of lvs){const m=meet(K,lv);assert.ok(m.verschillend>=8,`${lab} niveau ${lv}: maar ${m.verschillend} verschillende vragen`);}
});
for(const lab of LABS)test(`${lab}: geen directe herhaling van een vraag`,async()=>{
  const K=await import(`../../site/scheikunde/${lab}/kern.js`);
  assert.equal(typeof K.vraagSleutel,'function');
  const levels=[...K.LEVELS,...(K.LEVELS_3TL||[])].map(l=>l.id);
  for(const lv of levels){const m=meet(K,lv);
    assert.ok(m.verschillend>=2,`${lab} niveau ${lv}: maar ${m.verschillend} verschillende vraag`);
    assert.equal(m.pct,0,`${lab} niveau ${lv}: in ${m.pct.toFixed(1)} % van de rondes komt een vraag direct terug`);}
});
