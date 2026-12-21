const assert=require("node:assert/strict");
const {slide,spawn,canMove,directions}=require("../../../site/speelhal/2048-turbo/model");
const first=(...a)=>a.concat(Array(16-a.length).fill(0));
assert.deepEqual(slide(first(2,2,2,2),"left").board,first(4,4,0,0));
assert.deepEqual(slide(first(2,2,4,0),"left").board,first(4,4,0,0));
assert.deepEqual(slide(first(2,0,2,2),"right").board,first(0,0,2,4));
assert.equal(slide(first(4,4,4,4),"right").points,16);
assert.equal(slide(first(2),"left").changed,false);
const c=first(2);c[4]=2;c[12]=4;
assert.deepEqual(slide(c,"up").board,first(4,0,0,0,4));
const t=slide(first(1024,1024),"left");assert.equal(t.board[0],2048);assert.equal(t.points,2048);
assert.equal(canMove([2,4,2,4,4,2,4,2,2,4,2,4,4,2,4,2]),false);
assert.equal(canMove([2,4,2,4,4,2,4,2,2,4,2,4,4,2,4,4]),true);
let i=0;assert.equal(spawn(first(2),()=>[0,.93][i++]).board[1],4);
for(let f=0;f<250;f++){const b=Array.from({length:16},()=>[0,2,4,8,16][Math.random()*5|0]);for(const d of directions){
 const r=slide(b,d);assert.equal(b.reduce((a,x)=>a+x,0),r.board.reduce((a,x)=>a+x,0)); assert.equal(new Set(r.moves.map(m=>m.from)).size,b.filter(Boolean).length);
}}
console.log("2048: klassieke zetregels, 2048-doel, einde en 1000 integriteitscontroles geslaagd");
