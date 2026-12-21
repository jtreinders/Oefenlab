(function(){
'use strict';
const W=440,TILE=40,RADIUS=10,KEEP=28,mod=(n,m)=>((n%m)+m)%m;
const clamp=(n,a,b)=>Math.max(a,Math.min(n,b));
function mix(n){n=Math.imul(n^(n>>>16),0x45d9f3b);n=Math.imul(n^(n>>>16),0x45d9f3b);return (n^(n>>>16))>>>0;}
function hash(seed){let h=2166136261;for(let i=0;i<seed.length;i++)h=Math.imul(h^seed.charCodeAt(i),16777619);return mix(h);}
const randomness=(n,salt)=>mix((n+Math.imul(salt,0x9e3779b9))|0)/4294967296;
const first=['grass','grass','road','road','grass','water','grass','rail','grass','road','water','grass'];
const patterns=[
 ['grass','road','road','grass','water','water','grass','rail','grass','road','road','grass'],
 ['grass','road','grass','rail','grass','road','road','road','grass','water','water','grass'],
 ['grass','water','water','grass','road','road','grass','rail','grass','road','grass','grass'],
 ['grass','rail','grass','water','grass','road','road','grass','rail','grass','water','grass'],
 ['grass','road','road','road','grass','water','grass','road','road','grass','water','grass'],
 ['grass','water','grass','road','road','road','grass','rail','grass','water','water','grass']
];
const cache=new Map();
function makeLane(seed,row){
 const sid=typeof seed==='number'?seed:hash(String(seed));
 const d=Math.floor(row/12),k=mod(row,12),id=mix(sid^Math.imul(row+1,0x85ebca6b));
 const tier=d<4?0:d<8?1:2;
 const challenge=tier>0&&randomness(sid,d+711)<(tier===1?.26:.32);
 const longSize=challenge?(tier===2&&randomness(sid,d+713)<.55?4:3):0;
 const longKind=randomness(sid,d+717)<.56?'road':'water';
 const begin=2,end=begin+longSize;
 const long=challenge&&k>=begin&&k<end;
 const regular=d===0?first:patterns[Math.floor(randomness(sid,d)*patterns.length)];
 const pattern=challenge?regular.map((x,i)=>i===1||i===end?'grass':i>=begin&&i<end?longKind:x):regular;
 const wave=11.4;
 const sign=randomness(sid,d+744)<.5?-1:1;
 const waterSpeed=47+randomness(sid,d+744)*8;
 const kind=!long&&pattern[k]==='road'&&pattern[k-1]==='road'&&pattern[k+1]==='road'?'grass':pattern[k]; const u=(n)=>randomness(id,n);
 const dir=long&&kind==='water'?sign*(k%2?1:-1):kind==='road'&&(pattern[k-1]==='road'||pattern[k+1]==='road')?(k%2?1:-1):(u(1)<.5?-1:1), difficulty=Math.min(8,d);
 const variant=(d+Math.floor(randomness(sid,d+500)*3))%5;
 const coin=k>0&&kind!=='rail'&&kind!=='water'&&(d===0?k===1||k===4||k===8:u(9)<.34)?TILE*(.5+Math.floor(u(12)*10.99)):null;
 const l={row,kind,variant,dir,coin,speed:0,colors:[Math.floor(u(3)*6),Math.floor(u(4)*6),Math.floor(u(5)*6)],blockers:[],blockerTypes:[]};
 if(long){l.tier=tier;l.longSize=longSize;}
 if(kind==='grass'&&row>1&&k!==0&&u(10)<.35){
  // Sparse obstacles on rest lanes, never on a coin. Alternating both sides
  // leaves an uninterrupted centre route at least three columns wide.
  const sides=u(11)<.5?[0,1,2,3]:[7,8,9,10];
  const i=Math.floor(u(13)*sides.length), wants=u(14)<.44?2:1;
  for(let n=0;n<sides.length&&l.blockers.length<wants;n++){
   const x=(sides[(i+n)%sides.length]+.5)*TILE;
   if(x===coin)continue;
   l.blockers.push(x);l.blockerTypes.push(u(22+n)<.62?'tree':'stone');
  }
 }
 if(kind==='road'){
  // The opening teaches the difference: row two is slow, row three quick.
  // Vehicles in a lane keep its pace and mix compact cars with longer vehicles.
  const pace=d===0?(row===2?0:row===3?2:1+(u(2)>.60?1:0)):Math.floor(u(2)*4);
  l.pace=pace;
  l.speed=long?[68,78,88,98][pace]+u(3)*8:
    [54,74,96,124][pace]+(d===0?0:difficulty*(pace===0?3:4))+u(3)*10;
  const types=['car','car','car','van',u(20)<.5?'truck':'bus'];
  for(let i=types.length-1;i>0;i--){
   const j=Math.floor(u(40+i)*(i+1));[types[i],types[j]]=[types[j],types[i]];
  }
  l.series=types.map((type,i)=>{
   const limits={car:[46,62],van:[63,76],truck:[84,105],bus:[80,100]}[type];
   const w=Math.round(limits[0]+u(i+25)*(limits[1]-limits[0]));
   const natural=Math.min(102,Math.round((d===0?83:Math.max(46,75-3*difficulty))+u(i+30)*(d===0?16:37)));
   // Protect a human-scale crossing window, not a fixed visual gap:
   // retain the quicker and slower lanes, with recurring wider openings.
   const opening=i%2===0?.81+u(i+35)*.12:.59+u(i+35)*.08;
   const clear=Math.max(natural,Math.ceil(2*RADIUS+l.speed*opening));
   return {type,w,clear,color:Math.floor(u(i+55)*6)};
  });
 }
 if(kind==='water'){
  l.speed=(d===0?36:39+difficulty*3)+u(2)*13;
  if(long)l.speed=waterSpeed;
  l.series=(long?[0,1,2,3]:[0,1,2]).map((i)=>({type:u(i+20)<.52?'log':'boat',w:Math.min(long?110:132,Math.round(88+u(i+24)*44-difficulty)),clear:Math.round(37+u(i+30)*26),color:l.colors[i%3]}));
 }
 if(l.series){
  l.gap=l.series.reduce((sum,o)=>sum+o.w+o.clear,0);
  l.offset=Math.floor(u(6)*l.gap);
  if(long){
   // A recurring wave gives the full sequence one honest centre route at
   // a human cadence. Cars and boats still follow normal collision rules.
   const target=wave*l.speed;
   const reserve=l.series.map((o,i)=>kind==='road'?2*RADIUS+l.speed*(i===0?.81:.59):15);
   const width=l.series.reduce((sum,o)=>sum+o.w,0);
   const extra=target-width-reserve.reduce((sum,gap)=>sum+gap,0);
   const weights=l.series.map((o,i)=>.6+u(i+64));
   const sumWeight=weights.reduce((sum,q)=>sum+q,0);
   l.series.forEach((o,i)=>{o.clear=reserve[i]+extra*weights[i]/sumWeight;});
   l.gap=target;
   const idx=k-begin,t=.75+randomness(sid,d+752)*5+idx*.525;
   const lead=l.series[0], velocity=l.speed*dir;
   if(kind==='road')l.offset=mod(W/2-lead.w-lead.clear/2-(t+.525/2)*velocity,target);
   else {
    const arriveX=W/2+(idx%2?sign*-waterSpeed*.525:0);
    l.offset=mod(arriveX-lead.w/2-t*velocity,target);
   }
  }
 }
 if(kind==='rail'){
  l.speed=320+difficulty*10;l.period=7+u(5)*4;
  l.duration=(W+195)/l.speed;l.warningTime=1.65;
  // Ensure the introductory crossing starts quiet and gives the full warning.
  l.offset=d===0?0:u(7)*l.period;
 }
 return l;
}
function lane(seed,row){
 const id=typeof seed==='number'?seed:hash(String(seed));
 const key=id+':'+row;let l=cache.get(key);
 if(!l){l=makeLane(id,row);cache.set(key,l);if(cache.size>240)cache.delete(cache.keys().next().value);}
 return l;
}
function objects(l,t){
 if(l.kind!=='road'&&l.kind!=='water')return [];
 const p=mod(l.offset+t*l.dir*l.speed,l.gap);
 const result=[];
 for(let cycle=p-l.gap;cycle<=W;cycle+=l.gap){
  let x=cycle;
  for(const item of l.series){
   if(x+item.w>=0&&x<=W) result.push({...item,x});
   x+=item.w+item.clear;
  }
 }
 return result;
}
function train(l,t){
 if(l.kind!=='rail')return {warning:false,active:false,x:0,w:0,remaining:0};
 const q=mod(t+l.offset,l.period),start=l.period-l.duration;
 const active=q>=start,warning=q>=start-l.warningTime&&!active;
 const w=195,x=l.dir===1?-w+(q-start)*l.speed:W-(q-start)*l.speed;
 return {warning,active,x,w,remaining:warning?start-q:active?l.period-q:start-l.warningTime-q};
}
function create(seed='oversteek'){
 const seedText=String(seed);
 return {seed:hash(seedText),seedText,x:W/2,row:0,time:0,bestRow:0,coins:0,score:0,blocked:false,phase:'play',reason:'',reasonCode:'',collected:new Set()};
}
function overlap(x,o){return x+RADIUS>o.x&&x-RADIUS<o.x+o.w;}
function support(l,t,x){return objects(l,t).find(o=>x>=o.x+4&&x<=o.x+o.w-4);}
function lost(s,msg,code){s.phase='lost';s.reason=msg;s.reasonCode=code;}
function evaluate(s,l){
 if(l.kind==='road'&&objects(l,s.time).some(o=>overlap(s.x,o))){lost(s,'Te laat voor het verkeer!','traffic');return;}
 if(l.kind==='rail'){const tr=train(l,s.time);if(tr.active&&overlap(s.x,tr)){lost(s,'De trein was al onderweg!','train');return;}}
 if(l.kind==='water'&&!support(l,s.time,s.x)){lost(s,'Plons! Spring op een boot of boomstam.','water');return;}
 if(l.coin!==null&&Math.abs(s.x-l.coin)<=15&&!s.collected.has(s.row)){s.coins++;s.collected.add(s.row);}
 s.score=s.bestRow+s.coins*3;
}
function step(s,dt){
 if(s.phase!=='play'||!Number.isFinite(dt)||dt<=0)return;
 const l=lane(s.seed,s.row);let remaining=Math.min(dt,.25);
 // Substeps prevent crossing a fast train without ever sampling its body.
 while(remaining>1e-8&&s.phase==='play'){
  const d=Math.min(remaining,.0125);remaining-=d;
  if(l.kind==='water')s.x+=l.speed*l.dir*d;
  s.time+=d;
  if(s.x<RADIUS||s.x>W-RADIUS){lost(s,'Je dreef van het scherm.','drift');return;}
  evaluate(s,l);
 }
}
function hop(s,dx,dy){
 if(s.phase!=='play'||!Number.isInteger(dx)||!Number.isInteger(dy)||Math.abs(dx)+Math.abs(dy)!==1)return false;
 s.blocked=false;
 const r=s.row+dy;
 if(r<Math.max(0,s.bestRow-KEEP))return false;
 // Once on stable ground, rejoin the column centres after drifting.
 const px=(lane(s.seed,s.row).kind==='water'?s.x:clamp(Math.round((s.x-20)/40)*40+20,20,W-20))+dx*TILE;
 if(px<RADIUS||px>W-RADIUS)return false;
 const destination=lane(s.seed,r);
 if(destination.blockers.includes(clamp(Math.round((px-20)/40)*40+20,20,W-20))){s.blocked=true;return false;}
 s.x=px;s.row=r;
 evaluate(s,destination);if(s.phase==='lost')return true;
 if(r>s.bestRow){s.bestRow=r;for(const old of s.collected)if(old<r-KEEP)s.collected.delete(old);}
 s.score=s.bestRow+s.coins*3;
 return true;
}
const api={W,TILE,S:TILE,create,lane,objects,train,step,hop,hash};
if(typeof module!=='undefined')module.exports=api;else{globalThis.OversteekV2=api;globalThis.Oversteek=api;}
})();
