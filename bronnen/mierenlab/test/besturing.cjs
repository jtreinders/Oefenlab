const assert=require('node:assert/strict'),ML=require('../code/sim.js');
const stappen=n=>{for(let i=0;i<n;i++)ML.stapSpel();};
function begin(){
 ML.nieuwSpel({seed:11,niveau:0,gebied:0,sandbox:true});
 const a=ML.geel(),s=ML.S;
 a.x=15.5;a.y=15.5;s.opp.rots.fill(0);s.opp.voer.fill(0);s.opp.kuilen=[];
 s.mieren=[a];return a;
}
let a=begin();ML.invoer.doel={loc:'o',x:23.5,y:19.5};stappen(45);
assert.ok(Math.hypot(a.x-23.5,a.y-19.5)<.5);assert.equal(ML.invoer.doel,null);
const s=ML.S;
s.opp.voer[(a.y|0)*ML.SW+(a.x|0)]=3;
ML.eetDrempel(50);a.hp=4;stappen(1);assert.equal(a.hp,9);
stappen(20);assert.equal(a.hp,9);assert.equal(a.draagt,0);
ML.actie('pak');assert.equal(a.draagt,1);
for(const c of [0,1]){
 a=begin();const k=ML.S.kol[c].ingang;a.x=k.x-1.6;a.y=k.y;
 ML.invoer.doel={loc:'o',x:k.x,y:k.y};stappen(24);
 assert.equal(a.loc,'n');assert.equal(a.nest,c);assert.ok(a.autoNestView);
 ML.actie('nest');stappen(8);assert.equal(a.loc,'o');
}
a=begin();const andere={...a,id:4000,kaste:'s',x:21,y:19,hp:20,max:28};ML.S.mieren.push(andere);
ML.invoer.dx=1;ML.invoer.doel={loc:'o',x:31,y:18};assert.ok(ML.wisselMier(andere.id));stappen(12);
assert.equal(ML.geel().id,andere.id);assert.equal(andere.x,21);assert.equal(andere.y,19);assert.equal(ML.invoer.doel,null);
a=begin();ML.S.mieren.push({...andere});ML.invoer.dx=1;ML.invoer.doel={loc:'o',x:32,y:20};
assert.ok(ML.werkbank('insecticide',a.x,a.y));assert.equal(ML.geel().id,andere.id);stappen(8);
assert.equal(ML.geel().x,andere.x);assert.equal(ML.geel().y,andere.y);assert.equal(ML.invoer.doel,null);
function duel(hp){
 const a=begin();a.hp=hp;ML.eetDrempel(0);ML.S.mieren.push({...a,id:7000,c:1,max:10,hp:7,x:a.x+.48});
 stappen(140);return a.hp>0;
}
assert.equal(duel(14),true);assert.equal(duel(3),false);
console.log('Doel volgen, voedselgrens, automatisch beide nesten, wissel/respan zonder voortbeweging, conditie in gevecht.');
