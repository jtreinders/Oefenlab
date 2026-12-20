import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
// Import the standalone browser .js module without relying on the Node package type.
const source = readFileSync(new URL('../../../site/speelhal/de-grote-race/3d/model.js', import.meta.url));
const {LANDMARKS,STAGES,LAUNCH_END,JUNCTION,UTERUS,WHITE_CELLS,RIVALS,POWERUPS,whiteX,makeRace,passCheckpoint,chooseBranch,step,rank} = await import('data:text/javascript;base64,' + source.toString('base64'));
function cross(autopower,difficulty='normal'){
  const state=makeRace(0,0,1,false,difficulty);
  const hits=[];
  for(let i=0;i<6200&&!state.finished;i++){
    const prev=state.s;
    step(state,1/60,0,autopower&&i%92===0,autopower&&i%117===0);
    for(const landmark of LANDMARKS)if(prev<landmark.s&&state.s>=landmark.s){
      assert(!state.stop);hits.push(landmark.s);
      assert(state.message.includes('boostenergie'));
    }
    assert(!state.stop,'The first stage never stops in the sections');
  }
  assert.equal(state.finishReason,'stage1');
  assert.deepEqual(hits,LANDMARKS.map(x=>x.s));
  return state;
}
const beaten=cross(false), winner=cross(true,'hard');
assert.equal(winner.finishRank,1);
assert(rank(beaten)>1);
assert.equal(beaten.rivals.length,RIVALS.first);
const normal=passCheckpoint(beaten), hard=passCheckpoint(winner);
assert.equal(hard.rivals.length,20);
assert.equal(normal.rivals.length,8);
assert.equal(normal.bonus,0);
assert.equal(hard.bonus,5);
assert.equal(hard.powers.length,winner.powers.length+5);
const starts=hard.powers.length;
for(let i=0;i<90;i++){
  step(hard,1/60,0,false,i%11===0);
  assert(hard.rivals.every(r=>Math.abs(r.s-hard.s)<1e-8),'same launch line and velocity');
}
assert.equal(hard.powers.length,starts,'do not consume powers in permanent launch');
for(const power of ['fructose','sprint','slijm']){
  const s=makeRace();
  s.powers=[power];s.charge=15;
  step(s,.025,0,false,true);
  assert.equal(s.powers.length,0);
  if(power==='fructose')assert.equal(s.charge,65);
  if(power==='sprint')assert(s.burst>2);
  if(power==='slijm')assert(s.rivals.every(r=>r.slow>2&&r.speed<45));
}
for(const crate of POWERUPS.filter(x=>x.s<STAGES[0].end)){
  const s=makeRace();s.s=crate.s-.1;s.x=crate.x;
  step(s,.025,0,false);
  assert.deepEqual(s.powers,[crate.power]);
}
const blocked=passCheckpoint(winner,true);
for(let i=0;i<600&&!blocked.finished;i++)step(blocked,1/60,0,false);
assert.equal(blocked.finishReason,'condom');
assert.equal(blocked.s,LAUNCH_END);
assert(blocked.rivals.every(r=>r.s===LAUNCH_END));
for(const side of [-1,1]){
  const s=makeRace(1,0,side,false,'hard');
  for(let i=0;i<8000&&!s.finished;i++){
    if(s.stop==='junction')chooseBranch(s,s.wrongSide?side:-side);
    step(s,1/60,0,false);
  }
  assert.equal(s.finishReason,'egg');assert.equal(s.wrongSide,-side);
}
const w=makeRace(1);const cell=WHITE_CELLS.find(c=>c.s>UTERUS&&!c.branch);w.quiet=true;w.s=cell.s-.25;w.x=whiteX(cell,0,true);
step(w,.025,0,false);assert(w.slow>0);
console.log('PASS: landmarks, crates, all three powers, stage-one earned bonus, 8/20 equal launches, condom, return on both routes and white cells.',{winnerTime:winner.time,ordinaryRank:rank(beaten)});
