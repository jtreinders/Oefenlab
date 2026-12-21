'use strict';
const assert=require('node:assert/strict');
const test=require('node:test');
const M=require('../../../../site/speelhal/oversteek/model.js');
const D=require('../../../../site/speelhal/oversteek/demo.js');
function route(seed,from,x,t,delay,n){
 const s=M.create(seed);
 s.row=s.bestRow=from;s.x=x;s.time=t;
 if(M.lane(s.seed,from).blockers.includes(x))return false;
 for(let i=0;i<n;i++){
  if(!M.hop(s,0,1)||s.phase!=='play')return false;
  if(i===n-1)break;
  // Render-sized substeps: model caps a single step at .25s.
  for(let remain=delay;remain>1e-8&&s.phase==='play';){
   const dt=Math.min(.05,remain);M.step(s,dt);remain-=dt;
  }
  if(s.phase!=='play')return false;
 }
 return true;
}
test('40 seeds: straight crossings also work at .525s per jump, with margin',()=>{
 for(const delay of [.275,.375,.525]){
  const stats={};
  for(let n=0;n<40;n++)for(const start of [0,36,96]){
   const seed='mens-'+n;
   for(let r=start;r<start+24;r++){
    const a=M.lane(seed,r),b=M.lane(seed,r+1);
    if(a.kind!=='grass'||b.kind==='grass')continue;
    let i=r+1;while(M.lane(seed,i).kind!=='grass')i++;
    const count=i-r-1,t0=(n*.378+r*.57)%14,kind=b.kind;
    if(b.longSize)continue; // Tested below over a full recurrent wave.
    if(kind==='road'){
     assert(count<=2);
     if(count===2&&M.lane(seed,r+2).kind==='road')assert.equal(M.lane(seed,r+2).dir,-b.dir);
    }
    let found=Infinity;
    for(let wait=0;wait<=5&&found===Infinity;wait+=.05)for(let c=0;c<11;c++){
     // Same opening at the measured instant and with an early/late gesture.
     if([-.045,0,.045].every(j=>route(seed,r,20+c*40,Math.max(0,t0+wait+j),delay,count+1))){found=wait;break;}
    }
    assert(Number.isFinite(found),`${seed}, row ${r}, ${kind} × ${count}, ${delay}s`);
    const key=`${start}:${kind}:${count}`;
    (stats[key]??=[]).push(found);
   }
  }
  const late=stats['96:road:2'].sort((a,b)=>a-b);
  assert(late.length>25,'too few endgame double streets');
  console.log(`${delay}s hop: late double roads n=${late.length}, median=${late[Math.floor(late.length/2)].toFixed(2)}s, p90=${late[Math.floor(late.length*.9)].toFixed(2)}s`);
 }
});
test('Computer uses the adjusted lanes, retry reproduces the same start',()=>{
 const rows=[];
 for(let n=0;n<10;n++){
  const seed='demo-'+n, s=M.create(seed),bot=D.create(M,s);
  const move=name=>{const [,x,y]=D.moves.find(z=>z[0]===name);M.hop(s,x,y);};
  while(s.time<90&&s.phase==='play')D.advance(bot,.035,move);
  assert(s.bestRow>=90);assert.equal(M.create(seed).seed,s.seed);
  assert.deepEqual([M.create(seed).row,M.create(seed).time,M.create(seed).coins],[0,0,0]);
  rows.push(s.bestRow);
 }
 rows.sort((a,b)=>a-b);
 console.log('Demo after 90s: min',rows[0],'median',(rows[4]+rows[5])/2,'max',rows[9]);
});
test('The first 48 rows retain the exact routes, speed, offsets and coins',()=>{
 let fingerprint=2166136261;
 for(let n=0;n<60;n++)for(let row=0;row<48;row++){
  const l=M.lane('opening-'+n,row);
  assert(!l.longSize);
  for(const c of JSON.stringify(l))fingerprint=Math.imul(fingerprint^c.charCodeAt(0),16777619);
 }
 assert.equal(fingerprint>>>0,3107220333);
});
test('Long tier crossings: every sampled road and river has a .525s route with margin',()=>{
 const found={};
 for(let n=0;n<100;n++)for(let r=48;r<200;r++){
  const seed='tier-'+n,l=M.lane(seed,r),prior=M.lane(seed,r-1);
  if(!l.longSize||prior.kind!=='grass')continue;
  const {kind,longSize}=l;
  assert.equal(M.lane(seed,r+longSize).kind,'grass');
  for(let i=0;i<longSize;i++)assert.equal(M.lane(seed,r+i).kind,kind);
  assert.equal(l.tier,r<96?1:2);
  assert(longSize===3||r>=96&&longSize===4);
  let min=Infinity;
  const t0=(n*.378+r*.57)%14;
  for(let wait=0;wait<=12&&min===Infinity;wait+=.05){
   if([-.045,0,.045].every(j=>route(seed,r-1,M.W/2,t0+wait+j,.525,longSize+1)))min=wait;
  }
  assert(Number.isFinite(min),`${seed}, ${r}, ${kind} × ${longSize}`);
  (found[kind+longSize]??=[]).push(min);
 }
 for(const i of ['road3','road4','water3','water4']){
  const a=found[i].sort((a,b)=>a-b);assert(a.length>50);
  console.log(i,'n='+a.length,'p90='+a[Math.floor(a.length*.9)].toFixed(2)+'s','max='+Math.max(...a).toFixed(2)+'s');
 }
});
