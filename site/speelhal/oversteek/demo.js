(function(){
'use strict';
const moves=[['up',0,1],['wait',0,0],['left',-1,0],['right',1,0],['down',0,-1]];
function copy(s){return {...s,collected:new Set(s.collected)};}
function plan(M,current,{depth=11,width=29,interval=.135,effort=0}={}){
 let beam=[{state:copy(current),actions:[],first:Infinity}];
 let best=[];
 const goal=Math.min(current.row+8,current.bestRow+5);
 for(let i=0;i<depth&&beam.length;i++){
  const unique=new Map();
  for(const node of beam)for(const [direction,dx,dy] of moves){
    const s=copy(node.state);
    if(direction!=='wait'&&!M.hop(s,dx,dy))continue;
    M.step(s,interval);if(s.phase==='lost')continue;
    const type=M.lane(s.seed,s.row).kind;
    const first=node.first===Infinity&&s.bestRow>current.bestRow?i:node.first;
    const walk=node.actions.concat(direction);
    const dist=s.row-current.row, progress=s.bestRow-current.bestRow;
    let rank=dist*16+progress*10+Math.min(s.coins-current.coins,2)*.24
      + (type==='grass'?2.4:type==='rail'?-1:0) - Math.abs(s.x-M.W/2)/170
      -(direction==='down'?1:0)-(Number.isFinite(first)?first*.12:0);
    if(effort>0)rank+=((Math.round(s.x/40)*17+i*3+s.row)%13)*.04;
    const key=s.row+':'+Math.round(s.x/7);
    if(!unique.has(key)||unique.get(key).rank<rank)unique.set(key,{state:s,actions:walk,rank,first});
   }
   beam=[...unique.values()].sort((a,b)=>b.rank-a.rank).slice(0,width);
   if(beam.length){best=beam[0].actions;if(beam[0].state.row>=goal&&M.lane(beam[0].state.seed,beam[0].state.row).kind==='grass')break;}
 }
 return best.length?best:['wait'];
}
function create(M,state){
 return {model:M,state,at:state.time+.12,path:[],stale:0,mark:state.bestRow,interval:.135};
}
function due(bot,action){
 const {model:M,state:s}=bot;
 if(!bot.path.length){
   bot.stale=s.bestRow>bot.mark?0:bot.stale+1;bot.mark=s.bestRow;
   bot.interval=bot.stale>2?[.115,.145,.16][bot.stale%3]:.135;
   const path=plan(M,s,{depth:bot.stale>2?15:11,width:bot.stale>2?40:29,interval:bot.interval,effort:bot.stale});
   bot.path=path.slice(0,bot.stale>2?5:7);
 }
 const dir=bot.path.shift();
 if(dir!=='wait')action(dir);
 bot.at+=bot.interval;
}
function advance(bot,dt,action){
 const {model:M,state:s}=bot;
 let remain=dt;
 while(remain>1e-8&&s.phase==='play'){
   const until=bot.at-s.time;
   if(until<=1e-7){due(bot,action);continue;}
   const slice=Math.min(remain,until,.25);
   remain-=slice;M.step(s,slice);
 }
}
const api={create,advance,plan,moves};
if(typeof module!=='undefined')module.exports=api;else globalThis.OversteekDemo=api;
})();
