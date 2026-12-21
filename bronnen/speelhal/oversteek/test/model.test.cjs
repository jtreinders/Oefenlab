'use strict';
const assert=require('node:assert/strict');
const test=require('node:test');
const M=require('../../../../site/speelhal/oversteek/model.js');
test('Fixed seed, distinctive endless districts, required hazard varieties',()=>{
 const map=seed=>Array.from({length:90},(_,r)=>M.lane(seed,r));
 assert.deepEqual(map('maandag'),map('maandag'));assert.notDeepEqual(map('maandag'),map('vrijdag'));
 const a=map('maandag');assert.equal(a.filter((_,r)=>r%12===0).every(l=>l.kind==='grass'),true);
 for(const type of ['car','van','truck','bus','log','boat'])assert(a.flatMap(l=>M.objects(l,1)).some(o=>o.type===type));
 assert(new Set(a.filter(l=>l.kind==='road').map(l=>Math.floor(l.speed))).size>10);
});
test('Warning duration, train collision, water support/drift, road collision and fall reason',()=>{
 const s=M.create('maat'), rail=M.lane(s.seed,7);
 const start=rail.period-rail.duration;
 assert.equal(M.train(rail,start-.3).warning,true);
 assert.equal(M.train(rail,start-1.7).warning,false);
 assert.equal(M.train(rail,start+.1).active,true);
 s.row=7;s.time=start+.5;
 const tr=M.train(rail,s.time);s.x=Math.max(15,Math.min(425,tr.x+tr.w/2));M.step(s,.01);assert.equal(s.reasonCode,'train');
 for(const [row,code] of [[2,'traffic'],[5,'water']]){
  const h=M.create('maat');h.row=row;
  const lane=M.lane(h.seed,row), obj=M.objects(lane,0);
  h.x=[...Array(401).keys()].map(n=>n+20).find(x=>code==='water'?!obj.some(o=>x>=o.x&&x<=o.x+o.w):obj.some(o=>x>o.x+10&&x<o.x+o.w-10));
  M.step(h,.01);assert.equal(h.reasonCode,code);
 }
 const w=M.create('maat');w.row=5;
 const l=M.lane(w.seed,5), p=M.objects(l,0).find(o=>o.x>=30&&o.x+o.w<420);w.x=p.x+p.w/2;
 const x=w.x;M.step(w,.05);assert.equal(w.phase,'play');assert(Math.abs(w.x-x-l.speed*l.dir*.05)<.001);
});
test('Coin one-time, score rises only for new progress, retry is clean',()=>{
 const s=M.create('maat');const pos=M.lane(s.seed,1).coin;
 for(let i=0;i<11&&s.x!==pos;i++)M.hop(s,Math.sign(pos-s.x),0);
 M.hop(s,0,1);assert.equal(s.coins,1);assert.equal(s.score,4);assert(s.collected.has(1));
 M.hop(s,0,-1);M.hop(s,0,1);assert.equal(s.coins,1);assert.equal(s.bestRow,1);
 assert.equal(M.create('maat').score,0);assert.equal(M.hop(s,1,1),false);
});
function reachable(seed,goal=70,startTime=0,startRow=0,hopInterval=.16){
 const init=M.create(seed);init.time=startTime;init.row=startRow;init.bestRow=startRow;
 let states=[init],best=startRow;
 for(let t=0;t<1000&&states.length;t++){
  const out=new Map();
  for(const s of states)for(const d of [[0,1],[-1,0],[1,0],[0,-1],[0,0]]){
   const z={...s,collected:new Set()};
   if(d[0]||d[1])M.hop(z,...d);
   if(z.phase==='lost')continue;
   if(z.row>=goal)return z.time;
   M.step(z,hopInterval);if(z.phase==='lost')continue;
   best=Math.max(best,z.row);
   if(z.row<best-13)continue;
   const key=z.row+':'+Math.round(z.x/5);
   if(!out.has(key))out.set(key,z);
  }
  states=[...out.values()].sort((a,b)=>b.row-a.row).slice(0,125);
 }
 return false;
}
test('Seeded layouts permit complete sustained progression, not just a local opening',()=>{
 const seeds=['amber','2026-12-21','square','wind','veer','breuk','winter','brug','recht','rood','koers','munt'];
 for(const [n,s] of seeds.entries()){
  const start=n%3?0:96;
  assert.notEqual(reachable(s,start+64,n*.73,start),false,'geen oplossing '+s);
 }
});
test('Velocity bands, vehicle proportions and real inter-object openings',()=>{
 let seen=new Set();
 const bounds={car:[46,62],van:[63,76],truck:[84,105],bus:[80,100],log:[80,132],boat:[80,132]};
 for(let n=0;n<12;n++)for(let row=0;row<240;row++){
  const l=M.lane('breedte-'+n,row);
  if(l.kind==='road'||l.kind==='water'){
   const [min,max]=l.kind==='road'?[54,166]:[36,76];
   assert(l.speed>=min&&l.speed<=max);
   for(const o of l.series){
    seen.add(o.type);const [lo,hi]=bounds[o.type];assert(o.w>=lo&&o.w<=hi);
    if(l.kind==='road'){
     assert((o.clear-20)/l.speed>=.59);
     if(!l.longSize)assert(o.clear<=Math.max(102,Math.ceil(20+l.speed*.93)));
    }else if(l.longSize)assert(o.clear>=15);else assert(o.clear>=37&&o.clear<=63);
   }
   for(const t of [0,.62,3.8,83247.75]){
    const os=M.objects(l,t);for(let i=1;i<os.length;i++)assert(Math.abs(os[i].x-os[i-1].x-os[i-1].w-os[i-1].clear)<1e-6);
   }
  }else if(l.kind==='rail'){assert(l.speed>=320&&l.speed<=400);assert.equal(l.warningTime,1.65);}
 }
 assert.equal(seen.size,6);
});
test('A tree or stone blocks the matching world column, without damage or a dead end',()=>{
 const s=M.create('nauwe doorgang');let checked=0;
 for(let row=0;row<250;row++){
  const l=M.lane(s.seed,row);
  assert(l.blockers.length<=2);assert.equal(l.blockers.length,l.blockerTypes.length);
  if(!l.blockers.length)continue;
  assert.equal(l.kind,'grass');assert(row>=2);
  assert([180,220,260].every(x=>!l.blockers.includes(x)));
  assert(!l.blockers.includes(l.coin));
  assert(new Set(l.blockers).size===l.blockers.length);
  for(const x of l.blockers){
   const z={...s,row:row-1,bestRow:row-1,x,collected:new Set()};
   // This attempt is blocked before collision/support evaluation.
   assert.equal(M.hop(z,0,1),false);assert.equal(z.blocked,true);assert.equal(z.row,row-1);assert.equal(z.phase,'play');
   z.x=220;assert.equal(M.hop(z,0,1),true);assert.equal(z.row,row);assert.equal(z.blocked,false);assert.equal(z.phase,'play');
   checked++;
  }
 }assert(checked>12);
});
test('Stress test: 60 more seeds each allow 64 rows even at maximum speed',()=>{
 for(let n=0;n<60;n++){
   const start=n%3===0?0:n%3===1?49:140;
   assert(reachable('replay-'+n,start+64,n*.113,start)!==false || reachable('replay-'+n,start+64,n*.113,start,.125)!==false,'geen oplossing '+n);
 }
});
test('Every lane mixes vehicles; neighbouring introductory lanes have visibly different speeds',()=>{
 let sample=[];
 for(let n=0;n<40;n++){
  let a=M.lane('mix-'+n,2),b=M.lane('mix-'+n,3);
  assert(b.speed-a.speed>=32);
  for(let r=0;r<150;r++){
   let l=M.lane('mix-'+n,r); if(l.kind!=='road')continue;
   assert.equal(new Set(l.series.map(x=>x.type)).size,3);
   assert.equal(l.series.filter(x=>x.type==='car').length,3);
   sample.push(...l.series);
  }
 }
 const mean=sample.reduce((s,o)=>s+o.w,0)/sample.length/M.TILE;
 assert(mean>1.5&&mean<1.7);
 console.log('Mean lane vehicle length:',mean.toFixed(3),'tiles, instances:',sample.length);
});
