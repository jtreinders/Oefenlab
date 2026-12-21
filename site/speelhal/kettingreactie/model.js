(function(global){
'use strict';
const W=6,H=7,N=W*H,T=6;
const worlds=[
 {id:'practicum',title:'Practicum',icon:'lab2',tone:'cyan'},
 {id:'biologie',title:'Biologie',icon:'cell5',tone:'violet'},
 {id:'sport',title:'Sport',icon:'sport0',tone:'amber'}
];
const levels=[
 {id:'practicum',world:0,title:'Glaswerk',pack:'lab',hero:'lab2',tag:'Practicum',names:['Maatcilinder','Veiligheidsbril','Erlenmeyer','Bekerglas','Pipet','Reageerbuizen'],moves:18,kind:'ice',seed:2199,marks:[1,5,8,9,13,16,19,22,26,27,34,40],help:'Maak een match op de ijsvakjes om het glaswerk te bevrijden.'},
 {id:'meten',world:0,title:'Meten en wegen',pack:'met',hero:'met1',tag:'Practicum',names:['Rolmaat','Weegschaal','Thermometer','Stopwatch','Maatbeker','Schuifmaat'],moves:17,kind:'collect',seed:14829,quotas:[0,12,0,0,14,0],help:'Verzamel 12 weegschalen en 14 maatbekers. Een match of power-up kan ze opruimen.'},
 {id:'verwarmen',world:0,title:'Verwarmen en scheiden',pack:'warm',hero:'warm1',tag:'Practicum',names:['Brander','Filtertrechter','Magneet','Zeef','Condensor','Indampschaal'],moves:18,kind:'veil',seed:92618,marks:[1,4,6,9,11,13,15,20,22,24,28,30,31,34,37,40],goalLabel:'Afgedekte vakken',mission:'Maak de vakken vrij',help:'Maak een match op of direct naast een afgedekt vak. Een kettingreactie kan er meerdere tegelijk vrijmaken.'},
 {id:'cellen',world:1,title:'Cellen',pack:'cell',hero:'cell5',tag:'Biologie',names:['Mitochondrium','Golgi-apparaat','Chloroplast','Endoplasmatisch reticulum','Blaasje','Celkern'],moves:18,kind:'veil',seed:8413,marks:[0,5,7,10,12,16,19,21,24,28,30,34,36,39,41],help:'Maak een match op of direct naast een paars vak om het vrij te spelen.'},
 {id:'dieren',world:1,title:'Dieren',pack:'dier',hero:'dier1',tag:'Biologie',names:['Egel','Vlinder','Eend','Kikker','Lieveheersbeestje','Slak'],moves:22,kind:'goal',seed:52681,cargo:[2,5,12],cargoIcon:'berm',cargoLabel:'Gouden egel',endLine:'Veilige berm',goalLabel:'Egels in de berm',mission:'Breng de gouden egels thuis',dropText:'Egel veilig!',help:'Speel de stukken onder de drie gouden egels weg. De onderste rij is hun veilige berm.'},
 {id:'sport',world:2,title:'De doelzone',pack:'sport',hero:'sport0',tag:'Sport',names:['Voetbal','Basketbal','Shuttle','Tennisracket','Volleybal','Hockeystick'],moves:18,kind:'goal',seed:7651,cargo:[8,9],help:'Haal de stukken onder de twee gouden doelballen weg. Ze scoren zodra ze de onderste rij bereiken.'}
];
const xy=i=>[i%W,(i/W)|0],inside=(x,y)=>x>=0&&x<W&&y>=0&&y<H;
const ortho=i=>{const [x,y]=xy(i);return [[x-1,y],[x+1,y],[x,y-1],[x,y+1]].filter(([a,b])=>inside(a,b)).map(([a,b])=>b*W+a)};
const adjacent=(a,b)=>a>=0&&b>=0&&a<N&&b<N&&ortho(a).includes(b);
const swap=(b,a,c)=>{[b[a],b[c]]=[b[c],b[a]]};
const kind=p=>p&&p.k>=0?p.k:null;
function rnd(s){let x=s.seed|0;x^=x<<13;x^=x>>>17;x^=x<<5;s.seed=x>>>0;return s.seed/4294967296}
function piece(s,k=(rnd(s)*T)|0){return {k,p:null,id:++s.uid}}
function runs(board){
 const out=[];
 function read(indices,axis){
  let j=0;while(j<indices.length){
    const c=kind(board[indices[j]]);let end=j+1;
    while(end<indices.length&&kind(board[indices[end]])===c)end++;
    if(c!==null&&end-j>=3)out.push({axis,c,cells:indices.slice(j,end)});
    j=end;
  }
 }
 for(let y=0;y<H;y++)read(Array.from({length:W},(_,x)=>y*W+x),'row');
 for(let x=0;x<W;x++)read(Array.from({length:H},(_,y)=>y*W+x),'col');
 return out;
}
// Preview every adjacent pair without changing a piece, the score, or the RNG.
function previewSwap(board,a,c){
 if(!adjacent(a,c)||!board[a]||!board[c])return null;
 const result=board.slice();swap(result,a,c);return result;
}
function canSwap(b,a,c){
 if(!adjacent(a,c)||!b[a]||!b[c]||b[a].k===-1||b[c].k===-1)return false;
 if(b[a].p==='prism'||b[c].p==='prism'||(b[a].p&&b[c].p))return true;
 if(b[a].k===b[c].k)return false;
 swap(b,a,c);const ok=runs(b).some(r=>r.cells.includes(a)||r.cells.includes(c));swap(b,a,c);return ok;
}
function moves(b){const out=[];for(let i=0;i<N;i++)for(const j of ortho(i))if(j>i&&canSwap(b,i,j))out.push([i,j]);return out}
function fill(s){for(let i=0;i<N;i++){
 if(s.board[i]?.k===-1)continue;
 const banned=new Set();
 if(i%W>=2&&kind(s.board[i-1])===kind(s.board[i-2]))banned.add(kind(s.board[i-1]));
 if(i>=2*W&&kind(s.board[i-W])===kind(s.board[i-2*W]))banned.add(kind(s.board[i-W]));
 const opts=Array.from({length:T},(_,k)=>k).filter(k=>!banned.has(k));
 s.board[i]=piece(s,opts[(rnd(s)*opts.length)|0]);
 }}
function shuffle(s){
 const ids=s.board.map((p,i)=>p?.k===-1?-1:i).filter(i=>i>=0);const items=ids.map(i=>s.board[i]);
 for(let attempt=0;attempt<100;attempt++){
  for(let n=items.length-1;n>0;n--){const j=(rnd(s)*(n+1))|0;[items[n],items[j]]=[items[j],items[n]]}
  ids.forEach((v,i)=>{s.board[v]=items[i]});
  if(!runs(s.board).length&&moves(s.board).length)return;
 }
 for(let attempt=0;attempt<100;attempt++){fill(s);if(moves(s.board).length)return}
 throw Error('Geen speelbaar bord gevonden');
}
function start(level){
 const s={level,board:Array(N).fill(null),seed:level.seed,uid:0,turns:level.moves,score:0,marks:new Set(level.marks||[]),counts:Array(T).fill(0),done:0,total:level.marks?.length??level.cargo?.length??level.quotas.reduce((a,b)=>a+b,0)};
 for(const i of level.cargo||[])s.board[i]=piece(s,-1);
 fill(s);if(!moves(s.board).length)shuffle(s);return s;
}
function matchPlan(board,favs=[]){
 const groups=[];const list=runs(board);
 for(const r of list){
  const touching=groups.filter(g=>r.cells.some(i=>g.indices.has(i)));
  if(!touching.length){groups.push({indices:new Set(r.cells),r:[r]});continue}
  for(const g of touching)groups.splice(groups.indexOf(g),1);
  groups.push({indices:new Set([...r.cells,...touching.flatMap(g=>[...g.indices])]),r:[r,...touching.flatMap(g=>g.r)]});
 }
 const hit=new Set(),create=new Map();
 for(const g of groups){
  for(const i of g.indices)hit.add(i);
  const five=g.r.find(r=>r.cells.length>=5);
  const cross=g.r.some(r=>r.axis==='row')&&g.r.some(r=>r.axis==='col');
  const four=g.r.find(r=>r.cells.length===4);
  const power=five?'prism':cross?'burst':four?.axis;
  if(!power)continue;
  const core=cross&&g.r.find(r=>r.axis==='row')?.cells.find(i=>g.r.some(r=>r.axis==='col'&&r.cells.includes(i)));
  const eligible=(five?five.cells:four&&!cross?four.cells:[...g.indices]).filter(i=>!board[i].p);
  const i=favs.find(i=>eligible.includes(i))??(eligible.includes(core)?core:eligible[(eligible.length/2)|0]);
  if(i!==undefined)create.set(i,power);
 }
 return {hit,create};
}
function comboPlan(b,a,c){
 const A=b[a],B=b[c],force=new Set([a,c]),target=A.p==='prism'?B.k:A.k, extra=new Set();
 const [x,y]=xy(c);
 const all=(f)=>{for(let i=0;i<N;i++)if(f(...xy(i),i))extra.add(i)};
 if(A.p==='prism'&&B.p==='prism') all(()=>true);
 else if(A.p==='prism'||B.p==='prism'){
  all((_,__,i)=>b[i]?.k===target);
  if(A.p&&B.p) for(const i of [...extra]){const [j,k]=xy(i);all((u,v)=>B.p==='burst'||A.p==='burst'?Math.max(Math.abs(j-u),Math.abs(k-v))<=1:(i%2===0?v===k:u===j));}
 }else if(A.p==='burst'&&B.p==='burst')all((u,v)=>Math.max(Math.abs(u-x),Math.abs(v-y))<=2);
 else if(A.p==='burst'||B.p==='burst')all((u,v)=>Math.abs(u-x)<=1||Math.abs(v-y)<=1);
 else all((u,v)=>u===x||v===y);
 return {hit:new Set([...force,...extra]),create:new Map(),target};
}
function clear(s,plan,mult){
 const {hit,create,target}=plan,b=s.board,expanded=new Set(),fx=new Set(),sources=[];
 for(const i of hit){
  const p=b[i];if(!p||!p.p||expanded.has(i)||create.has(i))continue;
  expanded.add(i);fx.add(p.p);sources.push([i,p.p]);const [x,y]=xy(i);
  for(let j=0;j<N;j++){
   const [u,v]=xy(j);
   if(p.p==='row'?v===y:p.p==='col'?u===x:p.p==='burst'?Math.max(Math.abs(u-x),Math.abs(v-y))<=1:b[j]?.k===(target>=0?target:p.k))hit.add(j);
  }
 }
 const removed=[...hit].filter(i=>b[i]?.k>=0);
 const scored=new Set();let collected=0;
 for(const i of removed){
  const targets=s.level.kind==='veil'?[i,...ortho(i)]:[i];
  for(const j of targets)if(s.marks.delete(j)){s.done++;scored.add(j);}
  const k=b[i].k;if(s.level.quotas&&s.counts[k]<s.level.quotas[k]){s.counts[k]++;s.done++;collected++;}
  if(create.has(i))b[i]={...b[i],p:create.get(i)};else b[i]=null;
 }
 const points=removed.length*10*mult+(scored.size+collected)*30;s.score+=points;
 return {removed,scored:[...scored],fx:[...fx],sources,points};
}
function fall(s){
 const from=new Map(),goals=[];let looping=true;
 while(looping){
  looping=false;
  for(let x=0;x<W;x++){
   let put=(H-1)*W+x;
   for(let i=put;i>=0;i-=W){
    const p=s.board[i];if(!p)continue;
    if(p.k===-1&&put===(H-1)*W+x){s.done++;s.score+=150;goals.push(put);looping=true;continue;}
    if(i!==put&&!from.has(p.id))from.set(p.id,i);
    s.board[put]=p;put-=W;
   }
   for(let i=put,above=1;i>=0;i-=W,above++){const p=piece(s);s.board[i]=p;from.set(p.id,x-W*above);}
  }
 }
 return {from,goals};
}
function turn(s,a,c){
 if(s.turns<=0||s.done>=s.total||!canSwap(s.board,a,c))return null;
 swap(s.board,a,c);s.turns--;
 let plan=s.board[a].p==='prism'||s.board[c].p==='prism'||(s.board[a].p&&s.board[c].p)?comboPlan(s.board,a,c):matchPlan(s.board,[c,a]);
 const snapshot=()=>({board:s.board.slice(),marks:[...s.marks],counts:s.counts.slice(),done:s.done,score:s.score});
 const swapped=snapshot(),frames=[];
 for(let n=1;plan.hit.size&&n<=50;n++){
  const before=snapshot(),effect=clear(s,plan,n),afterClear=snapshot(),drop=fall(s);
  frames.push({before,effect,afterClear,drop,afterFall:snapshot(),n});plan=matchPlan(s.board);
 }
 let shuffled=false;
 if(s.done<s.total&&s.turns>0&&!moves(s.board).length){shuffle(s);shuffled=true;}
 return {swapped,frames,shuffled,final:snapshot()};
}
const api={W,H,N,worlds,levels,ortho,adjacent,runs,moves,canSwap,previewSwap,start,turn,matchPlan,comboPlan,clear,fall};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else global.Match3=api;
})(globalThis);
