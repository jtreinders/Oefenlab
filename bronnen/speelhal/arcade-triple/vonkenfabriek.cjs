const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const els = new Map(), noop=()=>{};
function element(){return {getContext:()=>({}),setAttribute:noop,focus:noop,removeAttribute:noop,addEventListener:noop}}
const document={getElementById(id){if(!els.has(id))els.set(id,element());return els.get(id)},querySelectorAll:()=>[],addEventListener:noop}, storage={};
const ctx={document,addEventListener:noop,requestAnimationFrame:noop,localStorage:{getItem:k=>storage[k],setItem:(k,v)=>(storage[k]=v)}};
let src=fs.readFileSync(process.argv[2],"utf8");
const init="setup();requestAnimationFrame(frame);";
assert(src.includes(init));
src=src.replace(init,`setup();globalThis.arcade={
 prepare(index){stage=index;score=0;lives=3;setup();play()},
 snapshot(){return JSON.parse(JSON.stringify({stage,mode,score,lives,player,remaining,untilWheel,gears,pickups,time}))},
 tick(...actions){pressed.clear();actions.forEach(k=>pressed.add(k));if(mode==="play")simulate(1/120);},
 pause,next:()=>$("primary").onclick(),audio:()=>$("sound").onclick()
};`);
vm.runInNewContext(src,ctx);
const m=ctx.arcade;
const routes=[
 [[688,1],[129,1],[662,1],[145,1],[700,0]],
 [[114,1],[640,1],[185,0],[153,1],[590,0],[659,1],[100,0]],
 [[669,1],[566,0],[131,1],[214,0],[653,1],[473,0],[134,1],[686,0]]
 ];
const results=[];
for(let s=0;s<3;s++){
 let solved=false;
 for(let delay=0;delay<3600&&!solved;delay+=27){
  m.prepare(s);
  for(let i=0;i<delay;i++)m.tick();
  let ix=0,frames=0,lifeLost=false;
  while(ix<routes[s].length&&frames<7400){
   const state=m.snapshot(),{player:p,gears}=state;
   if(state.mode!=="play"||state.lives!==3){lifeLost=state.lives!==3;break;}
   const [target,climb]=routes[s][ix];
   const floor=routes[s].slice(0,ix).filter(([x,c])=>c).length;
   if(climb&&p.ground===floor+1){ix++;continue}
   if(!climb&&Math.abs(target-p.x)<3&&ix<routes[s].length-1){ix++;continue}
   const action=[];
   const dx=target-p.x;
   const near=gears.some(e=>!e.fallen&&e.f===p.ground&&Math.abs(e.x-p.x)<(Math.sign(dx)===e.dir?62:86)&&Math.abs(e.x-p.x)>20&&Math.sign(p.x-e.x)===e.dir);
   if(p.climb)action.push('up');
   else if(near&&p.ground!==null&&!p.jumped)action.push('jump');
   if(!p.climb){
     if(climb&&Math.abs(dx)<9&&p.ground!==null&&!near)action.push('up');
     else if(Math.abs(dx)>2)action.push(dx<0?'left':'right');
   }
   m.tick(...action);
   frames++;
  }
  const done=m.snapshot();
  if(!lifeLost&&done.mode===(s===2?"won":"between")){
    solved=true;results.push({stage:s+1,delay,runSeconds:(frames/120).toFixed(2),score:done.score,accus:done.pickups.filter(k=>k.got).length});
  }
 }
 assert(solved,`No verified path for stage ${s+1}`);
}
assert(Number(storage['vonkenfabriek-record-v1'])>0);
m.prepare(0);
const before=m.snapshot();
m.pause();for(let i=0;i<20;i++)m.tick('right');assert.equal(m.snapshot().remaining,before.remaining);
m.next();m.tick('right','jump');assert(m.snapshot().player.y<534&&m.snapshot().player.x>76);assert.equal(m.snapshot().player.ground,null);
let failed=false;for(let i=0;i<1200;i++){m.tick('left');if(m.snapshot().mode==='lost'){failed=true;break}}
assert(failed);m.next();assert.equal(m.snapshot().mode,"play");assert.equal(m.snapshot().lives,3);
console.log(results);console.log('PASS three actual model routes, pause frozen, jump moves, loss and restart, persistent record');
