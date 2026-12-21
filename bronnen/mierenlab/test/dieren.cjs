'use strict';
const assert=require('node:assert/strict');
const D=require('../code/dieren.js');
const groep=(soort)=>({
 t:0,geel:1,volgers:new Set([2,3,4]),mieren:[
   {id:1,c:0,hp:14,loc:'o',x:10,y:14,kaste:'w'},
   {id:2,c:0,hp:10,loc:'o',x:6,y:11,kaste:'w'},
   {id:3,c:0,hp:28,loc:'o',x:5,y:9,kaste:'s'},
   {id:4,c:0,hp:10,loc:'o',x:13,y:14,kaste:'w'},
 ],
 spin:soort==='spin'?{x:10,y:10,hp:160,max:160}:null,
 rups:soort==='rups'?{x:10,y:10}:null,
 opp:{kuilen:soort==='mierenleeuw'?[{x:10,y:10,r:1.28}]:[]}
});
for(const soort of ['spin','rups','mierenleeuw']){
 const S=groep(soort);let resultaat=[];
 assert.equal(D.doelen(S).length,1);assert.ok(D.valAan(S,soort));assert.equal(D.valAan(S,soort),false);assert.equal(D.bezig(S,S.mieren[1]),true);
 for(let i=1;i<=360&&S.dierAanval;i++){
   S.t=i;D.stap(S,{vrij:()=>true,voer:(...x)=>resultaat.push(x),sterf:a=>{a.hp=-999;S.volgers.delete(a.id);}});
   if(soort==='mierenleeuw')for(const a of S.mieren.slice(1))assert.ok(Math.hypot(a.x-10,a.y-10)>1.28);
 }
 assert.equal(D.doelen(S).length,0);assert.equal(S.dierAanval,null);assert.equal(resultaat.length,1);assert.ok(resultaat[0][2]>30);
 assert.equal(D.bezig(S,S.mieren[1]),false);
}
const S=groep('spin');S.volgers.delete(4);S.volgers.delete(3);
assert.equal(D.valAan(S,'spin'),false);
assert.ok(D.doelen(S)[0].hp>0);
console.log('Spin, rups en mierenleeuw leveren voedsel op; de aanvalsgroep blijft buiten de kuil.');
