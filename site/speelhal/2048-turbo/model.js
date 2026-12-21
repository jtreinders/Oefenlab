(function(root,factory){const m=factory();if(typeof module==="object")module.exports=m;else root.Model2048=m;})(globalThis,function(){
"use strict";
const directions=["left","right","up","down"];
function paths(dir){
 if(!directions.includes(dir))throw new Error("Onbekende richting");
 return Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>{
  if(dir==="left")return i*4+j;if(dir==="right")return i*4+(3-j);
  if(dir==="up")return j*4+i;return (3-j)*4+i;
 }));
}
function slide(board,dir){
 const next=Array(16).fill(0), moves=[],merged=[];let points=0;
 for(const line of paths(dir)){
  const filled=line.filter(i=>board[i]);let slot=0;
  for(let f=0;f<filled.length;f++){
   const from=filled[f],to=line[slot++],value=board[from];
   next[to]=value;moves.push({from,to,value});
   if(f+1<filled.length&&board[filled[f+1]]===value){
    moves.push({from:filled[++f],to,value});
    next[to]=value*2;points+=next[to];merged.push(to);
   }
  }
 }
 return {board:next,moves,merged,points,changed:next.some((value,i)=>value!==board[i])};
}
function spawn(board,random=Math.random){
 const empty=board.flatMap((v,i)=>v?[]:[i]);if(!empty.length)return {board:board.slice(),index:-1};
 const copy=board.slice(),index=empty[Math.floor(random()*empty.length)];
 copy[index]=random()<.9?2:4;return {board:copy,index};
}
function canMove(board){return directions.some(dir=>slide(board,dir).changed)}
return {slide,spawn,canMove,directions};
});
