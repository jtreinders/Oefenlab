import test from 'node:test';
import assert from 'node:assert/strict';
import { fabrieksTabel } from '../../site/scheikunde/reactielab-fabriek.js';
const minima=[[1,1,1],[1,2,1],[2,3,2],[2,1,2]];
for(let stap=0;stap<4;stap++)test('Unieke kleinste verhouding - stap '+(stap+1),()=>{
 const hits=[];
 for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)for(let c=1;c<=6;c++){
   const r=fabrieksTabel(stap,[a,b,c]);
   assert.equal(r.gelijk,r.rijen.every(([,l,h])=>l===h));
   if(r.klein)hits.push([a,b,c]);
   if(r.gelijk)assert.deepEqual([a,b,c],minima[stap].map(x=>x*r.deler));
 }
 assert.deepEqual(hits,[minima[stap]]);
});
test('Driewieler: bij een, twee en drie wielsets zichtbaar dezelfde regels',()=>{
 assert.deepEqual(fabrieksTabel(2,[1,1,1]).rijen,[['Frames',1,1],['Wielen',2,3]]);
 assert.deepEqual(fabrieksTabel(2,[1,2,1]).rijen,[['Frames',1,1],['Wielen',4,3]]);
 assert.deepEqual(fabrieksTabel(2,[2,3,2]).rijen,[['Frames',2,2],['Wielen',6,6]]);
 assert.equal(fabrieksTabel(2,[4,6,4]).klein,false);
});
test('Formules blijven vast en beide atoomsoorten blijven behouden',()=>{
 assert.deepEqual(fabrieksTabel(3,[2,1,2]).rijen,[['Waterstof (H)',4,4],['Zuurstof (O)',2,2]]);
 for(const ns of [[0,1,1],[1.5,1,1],[1,1,7],[1,1]])assert.throws(()=>fabrieksTabel(3,ns));
});
