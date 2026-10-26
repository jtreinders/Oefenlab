import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {generate} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {newLearner,skillState} from '../../../site/wiskunde/rekenlab/adaptive.mjs';
import {newGame,KEY,exportGame,importGame} from '../../../site/wiskunde/rekenhuis/storage.mjs';
import {simulate,validateResult} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {receiveResult,updateGame,mergeRewardHistory} from '../../../site/wiskunde/rekenhuis/transactions.mjs';
import {activate} from '../../../site/wiskunde/rekenhuis/boosters.mjs';
import {buy} from '../../../site/wiskunde/rekenhuis/shop.mjs';
import {readFileSync} from 'node:fs';
function store(value){const map=new Map(value?[[KEY,exportGame(value)]]:[]);return {getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)};}
function serialLocks(){let queue=Promise.resolve();return {request(_key,_options,fn){const task=queue.then(fn);queue=task.catch(()=>{});return task;}};}
function practice(correct=10,relation='appropriate'){
 const learner=newLearner();skillState(learner,'a.mul').tier=relation==='below'?3:1;
 const p=new Practice(learner);p.start({skillIds:['a.mul'],mode:relation==='below'?'support':'adaptive'});
 for(let i=0;i<10;i++){
  // Above is part of contract 1.0, but normal planner currently never selects it.
  if(relation==='above'){p.session.pending.tier=5;p.session.pending.difficultyRelation='above';p.internal=null;}
  const q=p.question();if(i===2)p.hint();
  p.submit(q.questionId,i<correct?generate(q).answer.value:'fout');if(i<9)p.next();
 }
 return p;
}
test('5A: echte corrector, 0/5/10, niveaus, hulp en stabiele summary-ID’s',async()=>{
 for(const correct of [0,5,10])for(const relation of ['below','appropriate','above']){
  const p=practice(correct,relation),result=p.summary(),storage=store(),locks=serialLocks();
  validateResult(result);assert.deepEqual(result,p.summary());assert.equal(result.results.filter(r=>r.correct).length,correct);assert.equal(result.results[2].helped,true);
  const tx=await receiveResult(storage,result,{locks});
  assert.equal(tx.result.receipt.answers,result.results.reduce((n,r)=>n+(r.correct?{below:1,appropriate:2,above:3}[r.difficultyRelation]:0),0));
  assert.equal(tx.result.receipt.completion,5);assert.equal(tx.result.receipt.perfect,correct===10?5:0);
  assert.deepEqual(importGame(storage.getItem(KEY)),tx.state);
 }
});
test('5A: echte eerste beheersing over reeksen, herhaling geeft geen nieuw feit/bonus',async()=>{
 const p=new Practice(),storage=store(),locks=serialLocks();let bonuses=0,events=0;
 for(let series=0;series<12;series++){
  p.start({skillIds:['a.mul'],seed:series+1});
  for(let i=0;i<10;i++){const q=p.question();p.submit(q.questionId,generate(q).answer.value);if(i<9)p.next();}
  events+=p.summary().firstMasteredSkills.length;
  bonuses+=(await receiveResult(storage,p.summary(),{locks})).result.receipt.mastery;
 }
 assert.equal(events,1);assert.equal(bonuses,20);
});
test('5A: aborted/active, misvormd en dubbele gebeurtenissen wijzigen niets',async()=>{
 const storage=store(newGame()),locks=serialLocks(),p=new Practice();p.start({skillIds:['a.mul']});
 const q=p.question();p.submit(q.questionId,generate(q).answer.value);const raw=storage.getItem(KEY);
 await assert.rejects(receiveResult(storage,p.summary(),{locks}));p.abort();await assert.rejects(receiveResult(storage,p.summary(),{locks}));assert.equal(storage.getItem(KEY),raw);
 for(const input of [null,{}, {...simulate(),results:[null]}, {...simulate(),events:Array(201).fill({eventId:'x'})}])await assert.rejects(receiveResult(storage,input,{locks}));
 const a=simulate();await receiveResult(storage,a,{locks});const before=storage.getItem(KEY),b=simulate();b.eventId=a.eventId;await assert.rejects(receiveResult(storage,b,{locks}));b.eventId='unique';b.results[0].eventId=a.results[0].eventId;await assert.rejects(receiveResult(storage,b,{locks}));assert.equal(storage.getItem(KEY),before);
});
test('5A: gelijktijdig tien keer dezelfde reeks, twee verschillende reeksen en boosters',async()=>{
 const state=newGame();activate(state,'double');const storage=store(state),locks=serialLocks(),result=simulate();
 const receipts=await Promise.all(Array.from({length:10},()=>receiveResult(storage,result,{locks})));
 assert.equal(receipts.filter(t=>!t.result.alreadyProcessed).length,1);assert.equal(importGame(storage.getItem(KEY)).earnedCoins,50);assert.equal(importGame(storage.getItem(KEY)).boosters.active,null);
 await Promise.all([receiveResult(storage,simulate({correct:0}),{locks}),receiveResult(storage,simulate({correct:5}),{locks})]);assert.equal(importGame(storage.getItem(KEY)).earnedCoins,70);
 for(const type of ['double','triple'])for(const relation of ['below','appropriate','above']){
  const s=newGame();s.boosters.stock[type]=1;activate(s,type);const st=store(s);const tx=await receiveResult(st,simulate({relation}),{locks});assert.equal(tx.result.receipt.extra,relation==='below'?0:{appropriate:20,above:30}[relation]*(type==='double'?1:2));assert.equal(!!tx.state.boosters.active,relation==='below');
 }
});
test('5A: falende write/read, beschadiging en ontbrekende Web Locks betalen nooit onbevestigd',async()=>{
 const locks=serialLocks(),result=simulate(),storage=store(newGame()),raw=storage.getItem(KEY);
 await assert.rejects(receiveResult({getItem:()=>raw,setItem:()=>{throw Error('quota');}},result,{locks}),/niet worden bevestigd/);assert.equal(storage.getItem(KEY),raw);
 await assert.rejects(receiveResult({getItem:()=>{throw Error('blocked');}},result,{locks}),/geblokkeerd/);
 await assert.rejects(receiveResult(storage,result,{locks:null}),/HTTPS/);
 const bad=store();bad.setItem(KEY,'broken');await assert.rejects(receiveResult(bad,result,{locks}));assert.equal(bad.getItem(KEY),'broken');
 // Schrijven gelukt, bevestigende read mislukt: retry vindt precies één bon.
 let reads=0;const uncertain={getItem:k=>{if(++reads===2)throw Error('read failed');return storage.getItem(k);},setItem:storage.setItem};
 await assert.rejects(receiveResult(uncertain,result,{locks}),/niet worden bevestigd/);const again=await receiveResult(storage,result,{locks});assert.equal(again.result.alreadyProcessed,true);assert.equal(again.state.receipts.length,1);
});
test('5A: verouderde huis-tab kan beloning niet overschrijven',async()=>{
 const storage=store(newGame()),expected=storage.getItem(KEY),locks=serialLocks();await receiveResult(storage,simulate(),{locks});const raw=storage.getItem(KEY);
 await assert.rejects(updateGame(storage,s=>({result:buy(s,'plant')}),{expected,locks}),/ander tabblad/);assert.equal(storage.getItem(KEY),raw);
});
test('5A: bestaande fase-1/2/3-saves, oudere backup en export/import houden beloningen',async()=>{
 const locks=serialLocks();
 for(const phase of [1,2,3]){
  const old=importGame(readFileSync(new URL(`./fixtures/phase${phase}.json`,import.meta.url),'utf8')),storage=store(old),result=simulate();
  const tx=await receiveResult(storage,result,{locks});assert.deepEqual(tx.state.inventory,old.inventory);assert.deepEqual(tx.state.world,old.world);assert.equal(tx.state.coins,old.coins+tx.result.receipt.total);
  const merged=mergeRewardHistory(old,tx.state);assert.equal(merged.receipts.length,tx.state.receipts.length);assert.equal(merged.coins,old.coins+tx.result.receipt.total);
  const replaced=await updateGame(storage,()=>({state:merged}),{locks});assert.equal((await receiveResult(storage,result,{locks})).result.alreadyProcessed,true);assert.deepEqual(importGame(exportGame(replaced.state)),merged);
 }
});
