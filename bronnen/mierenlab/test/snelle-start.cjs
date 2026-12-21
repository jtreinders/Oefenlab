const assert=require('node:assert/strict');
const W=require('../code/wereld.js');
for(const n of [0,1,2]){
 const gewoon=W.nieuw(50,n),snel=W.nieuw(50,n,'snel');
 const zwart=w=>w.vakken.filter(v=>v.zwartLeeft);
 const rood=w=>w.vakken.filter(v=>v.roodLeeft);
 assert.equal(zwart(gewoon).length,1);assert.equal(rood(gewoon).length,3);assert.equal(gewoon.vakken[191].zwart,5);
 assert.equal(zwart(snel).length,n===0?4:3);assert.equal(rood(snel).length,3);
 assert.equal(snel.vakken.length,192);
 assert.ok(zwart(snel).every(v=>W.magOpenen(snel,v.id)));
 if(n===0)assert.ok(Math.min(...zwart(snel).map(v=>v.zwart))>Math.max(...rood(snel).map(v=>v.rood)));
}
console.log('Snelle start: regulier 3–3, Makkelijk 4–3 en iedere zwarte kolonie groter, gewone start gelijk.');
