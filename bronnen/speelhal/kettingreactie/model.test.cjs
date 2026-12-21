const assert=require('node:assert/strict');
const M=require('../../../site/speelhal/kettingreactie/model.js');
const copy=structuredClone;
function board(){
 return Array.from({length:M.N},(_,i)=>({k:(i%M.W+2*Math.floor(i/M.W))%6,p:null,id:i+1}));
}
let b=board();[0,1,2,3].forEach(i=>b[i].k=5);assert.equal(M.matchPlan(b,[2]).create.get(2),'row');
b=board();[0,1,2,3,4].forEach(i=>b[i].k=5);assert.equal(M.matchPlan(b,[4]).create.get(4),'prism');
b=board();[7,13,19,12,14].forEach(i=>b[i].k=5);assert.equal(M.matchPlan(b,[13]).create.get(13),'burst');
b=board();[1,7,13,19].forEach(i=>b[i].k=5);assert.equal(M.matchPlan(b,[13]).create.get(13),'col');
b=board();b[9].p='row';b[10].p='burst';assert.ok(M.comboPlan(b,9,10).hit.size>=28);
b=board();b[3].p='prism';b[4].p='prism';assert.equal(M.comboPlan(b,3,4).hit.size,42);
const solutions={};
for(const l of M.levels){
 const start=M.start(l);assert.ok(M.moves(start.board).length);assert.equal(M.runs(start.board).length,0);
 const fail=[...start.board.keys()].flatMap(i=>M.ortho(i).map(j=>[i,j])).find(([i,j])=>!M.canSwap(start.board,i,j));
 const clone=copy(start);assert.equal(M.turn(clone,...fail),null);assert.deepEqual(clone,start);
 for(let a=0;a<M.N;a++)for(const c of M.ortho(a)){
  const preview=M.previewSwap(start.board,a,c);
  assert.notEqual(preview,start.board);
  assert.equal(preview[a],start.board[c]);assert.equal(preview[c],start.board[a]);
  assert.deepEqual(M.previewSwap(preview,a,c),start.board,'terugwisselen levert hetzelfde bord');
 }
 assert.equal(M.previewSwap(start.board,0,2),null);
 let solution=null;
 for(let retry=0;retry<60&&!solution;retry++){
  let s=copy(start),done=[];let z=retry+71;
  while(s.turns>0&&s.done<s.total){
   const list=M.moves(s.board);
   assert.ok(list.length);let q=list.map(([a,c])=>{
    const sc=copy(s),out=M.turn(sc,a,c);
    assert.ok(out.frames.length>0);assert.equal(sc.turns,s.turns-1);assert.equal(M.runs(sc.board).length,0);
    assert.ok(sc.board.every(Boolean));assert.equal(new Set(sc.board.map(p=>p.id)).size,M.N);
    if(l.kind==='goal')assert.equal(sc.board.filter(p=>p.k===-1).length+sc.done,sc.total);
    const depth=sc.board.reduce((sum,p,i)=>sum+(p.k===-1?Math.floor(i/M.W):0),0);
    z=(Math.imul(z,48271)>>>0);
    const power=sc.board.filter(p=>p.p).length;return {sc,a,c,v:sc.done*26000+depth*94+power*112+(sc.score-s.score)*.8+(z%500)*Math.min(1,retry/20)};
   }).sort((a,b)=>b.v-a.v)[0];
   s=q.sc;done.push([q.a,q.c]);
  }
  if(s.done===s.total) solution=done;
 }
 assert.ok(solution,l.id+' requires at least one testable route');
 solutions[l.id]=solution;console.log(l.title+': volledig uitgespeeld, '+solution.length+' van '+l.moves+' zetten');
}
console.log(JSON.stringify(solutions));
