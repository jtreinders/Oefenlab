import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {newGame,importGame,exportGame,validateGame,load,KEY} from '../../../site/wiskunde/rekenhuis/storage.mjs';
import {reward} from '../../../site/wiskunde/rekenhuis/rewards.mjs';
import {simulate} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {sets} from '../../../site/wiskunde/rekenhuis/progression-config.mjs';
import {refreshProgression} from '../../../site/wiskunde/rekenhuis/progression.mjs';
import {calculateBonus,multiplierBps} from '../../../site/wiskunde/rekenhuis/permanent-bonus.mjs';
import {receiveResult,updateGame,mergeRewardHistory} from '../../../site/wiskunde/rekenhuis/transactions.mjs';
import {buy} from '../../../site/wiskunde/rekenhuis/shop.mjs';
const expected=[10000,11500,13000,14500,16000,16750,17500,18250,19000,19500,20000];
const old=()=>importGame(readFileSync(new URL('./fixtures/phase5.json',import.meta.url),'utf8'));
const lock=()=>{let q=Promise.resolve();return {request(k,o,fn){const p=q.then(fn);q=p.catch(()=>{});return p;}};};
const dbFor=s=>{let raw=exportGame(s);return {getItem:()=>raw,setItem:(k,v)=>raw=v};};
test('5G-2: alle elf bonusgrenzen, integer resten en maximum; toekomstige tiende set',()=>{
 for(let n=0;n<=10;n++){
  assert.equal(multiplierBps(n),expected[n]);
  for(let e=0;e<=30;e++)for(const rest of [0,250,5000,9750,9999]){
   const r=calculateBonus(e,expected[n],rest),exact=BigInt(e)*BigInt(expected[n]-10000)+BigInt(rest);
   assert.equal(r.permanentExtra,Number(exact/10000n));assert.equal(r.remainderAfter,Number(exact%10000n));
  }
 }
 for(const n of [-1,1.1,11,NaN])assert.throws(()=>multiplierBps(n));
 let rest=0,coins=0;for(let i=0;i<20;i++){const r=calculateBonus(1,11500,rest);coins+=r.permanentExtra;rest=r.remainderAfter;}assert.equal(coins,3);assert.equal(rest,0);
});
test('5G-2: alle sets × scores × niveaus × boosters; bonussen, hints en XP ongemoeid',()=>{
 for(let n=0;n<=10;n++)for(let correct=0;correct<=10;correct++)for(const relation of ['below','appropriate','above'])for(const temporary of [1,2,3]){
  const s=newGame();
  // Synthetic snapshots exercise all ten rule positions, including future music content.
  s.progression.setAwards=sets.slice(0,n).map(set=>({setId:set.id}));
  if(temporary>1)s.boosters.active={type:temporary===2?'double':'triple',remaining:1};
  const input=simulate({correct,relation,mastery:true});input.results.forEach(a=>a.helped=true);
  const r=reward(s,input),base=correct*({below:1,appropriate:2,above:3}[relation]),eligible=relation==='below'?0:base;
  assert.equal(r.bonus.bps,expected[n]);assert.equal(r.extra,eligible*(temporary-1));assert.equal(r.permanentExtra,Math.floor(eligible*(expected[n]-10000)/10000));
  assert.equal(r.total,base+r.extra+r.permanentExtra+5+(correct===10?5:0)+20);
  assert.equal(s.progression.xpHighWater,relation==='below'?0:eligible+5+(correct===10?5:0));
  assert.equal(!!s.boosters.active,temporary>1&&relation==='below');
 }
});
test('5G-2: migratie 1–5 bewaart oude bonnen, saldo, bezit en booster zonder nabetaling',()=>{
 for(const name of ['phase1','phase2','phase3','phase5']){
  const input=JSON.parse(readFileSync(new URL('./fixtures/'+name+'.json',import.meta.url))),s=importGame(JSON.stringify(input));
  assert.equal(s.schemaVersion,6);assert.deepEqual(s.permanentBonus,{rulesVersion:1,remainder:0,sessions:[]});
  for(const k of ['coins','earnedCoins','spentCoins','receipts','mastered','inventory','boosters'])assert.deepEqual(s[k],input[k]);
  assert.deepEqual(importGame(exportGame(s)),s);
 }
 const s=old(),before=structuredClone(s.receipts[0]);assert.equal(s.progression.setAwards.length,1);
 assert.equal(reward(s,simulate()).bonus.bps,11500);assert.deepEqual(s.receipts[0],before);validateGame(s);
});
test('5G-2: rest over herladen, nul geschikte antwoorden en bonusstijging; snapshot vóór nieuwe set',()=>{
 let s=old();const r=reward(s,simulate({correct:1,relation:'above'}));assert.equal(r.permanentExtra,0);assert.equal(s.permanentBonus.remainder,4500);
 s=importGame(exportGame(s));const zero=reward(s,simulate({relation:'below'}));assert.equal(zero.permanentExtra,0);assert.equal(s.permanentBonus.remainder,4500);
 const wrong=reward(s,simulate({correct:0}));assert.equal(wrong.permanentExtra,0);assert.equal(s.permanentBonus.remainder,4500);
 for(const id of ['bed','plant','wall-art'])buy(s,id);refreshProgression(s);assert.equal(s.progression.setAwards.length,2);
 const next=reward(s,simulate({correct:1}));assert.equal(next.bonus.bps,13000);assert.equal(next.permanentExtra,1);assert.equal(s.permanentBonus.remainder,500);validateGame(s);
 const fresh=newGame();for(let i=0;i<3;i++)reward(fresh,simulate());for(const id of sets[0].ids)buy(fresh,id);refreshProgression(fresh);
 const earnsClaim=reward(fresh,simulate());assert.equal(earnsClaim.bonus.bps,10000);assert.equal(fresh.progression.setAwards.length,1);assert.equal(reward(fresh,simulate()).bonus.bps,11500);validateGame(fresh);
});
test('5G-2: oudere/langere backup in beide richtingen behoudt de laatste rest, nooit max of som',()=>{
 const a=old();reward(a,simulate({correct:1,relation:'above'}));const b=structuredClone(a);reward(b,simulate({correct:1,relation:'above'}));const c=structuredClone(b);reward(c,simulate({correct:1,relation:'above'}));
 assert.equal(b.permanentBonus.remainder,9000);assert.equal(c.permanentBonus.remainder,3500);
 for(const [x,y] of [[old(),c],[c,old()],[a,c],[c,a],[b,c],[c,b],[c,c]]){
  const m=mergeRewardHistory(x,y);assert.deepEqual(m.permanentBonus,c.permanentBonus);assert.equal(m.earnedCoins,c.earnedCoins);assert.equal(m.coins,c.coins);assert.deepEqual(importGame(exportGame(m)),m);
 }
 const fork=structuredClone(a);reward(fork,simulate({correct:1}));assert.throws(()=>mergeRewardHistory(c,fork),/vertakt/);assert.throws(()=>mergeRewardHistory(fork,c),/vertakt/);
 assert.deepEqual(mergeRewardHistory(c,newGame()),c);
 const foreign=structuredClone(c);foreign.profile.id='another';assert.throws(()=>mergeRewardHistory(c,foreign),/ander profiel/);
});
test('5G-2: gelijktijdige ontvangst, gewijzigde replay en oude tab betalen één keer',async()=>{
 const s=old(),db=dbFor(s),locks=lock(),input=simulate({correct:1,relation:'above'}),before=db.getItem(KEY);
 const results=await Promise.all(Array.from({length:10},()=>receiveResult(db,input,{locks})));
 assert.equal(results.filter(x=>!x.result.alreadyProcessed).length,1);const saved=importGame(db.getItem(KEY));assert.equal(saved.permanentBonus.sessions.length,1);assert.equal(saved.permanentBonus.remainder,4500);
 const replay=structuredClone(input);replay.results.forEach(a=>a.correct=true);replay.allTenCorrect=true;
 assert.deepEqual((await receiveResult(db,replay,{locks})).result.receipt,saved.receipts.at(-1));assert.equal(db.getItem(KEY),exportGame(saved));
 await assert.rejects(updateGame(db,()=>({}),{locks,expected:before}),/ander tabblad/);
});
test('5G-2: beschadigde bonnen, fracties en ketens geweigerd zonder opslag te vervangen',async()=>{
 const s=old();reward(s,simulate({correct:1,relation:'above'}));
 for(const change of [s=>s.permanentBonus.remainder++,s=>s.permanentBonus.remainder=-1,s=>s.permanentBonus.remainder=10000,s=>s.permanentBonus.sessions=[],s=>s.permanentBonus.sessions.push(s.permanentBonus.sessions[0]),s=>s.permanentBonus.rulesVersion=2,s=>s.receipts.at(-1).bonus.bps++,s=>s.receipts.at(-1).bonus.setIds=[],s=>s.receipts.at(-1).bonus.eligible++,s=>s.receipts.at(-1).bonus.remainderBefore++,s=>s.receipts.at(-1).bonus.remainderAfter++,s=>s.receipts.at(-1).bonus.temporaryMultiplier=1,s=>delete s.receipts.at(-1).bonus,s=>s.receipts.at(-1).permanentExtra=-1]){
  const broken=structuredClone(s);change(broken);const raw=JSON.stringify(broken),db={getItem:()=>raw,setItem:()=>assert.fail('beschadigde opslag overschreven')};
  assert.throws(()=>importGame(raw));assert.equal(load(db).writable,false);await assert.rejects(receiveResult(db,simulate(),{locks:lock()}));assert.equal(db.getItem(KEY),raw);
 }
 for(const mode of ['quota','readback']){
  const raw=exportGame(old());let value=raw,written;
  const db={getItem:()=>value,setItem:(k,v)=>{written=v;if(mode==='quota')throw Error('quota');}};
  await assert.rejects(receiveResult(db,simulate({correct:1,relation:'above'}),{locks:lock()}),/bevestigd/);assert.equal(value,raw);assert.ok(written);
 }
});
test('5G-2: gemengde reeks en onzekere write-read gevolgd door retry; verschillende tabs delen één rest',async()=>{
 const s=old(),mixed=simulate();mixed.results.forEach((a,i)=>{a.difficultyRelation=i<4?'below':i<8?'appropriate':'above';a.helped=true;});
 const receipt=reward(s,mixed);assert.equal(receipt.answers,18);assert.equal(receipt.bonus.eligible,14);assert.equal(receipt.extra,28);assert.equal(receipt.permanentExtra,2);assert.equal(s.permanentBonus.remainder,1000);assert.equal(s.progression.xpHighWater,old().progression.xpHighWater+24);validateGame(s);
 const db=dbFor(old()),locks=lock(),input=simulate({correct:1,relation:'above'});let reads=0;
 const uncertain={getItem:k=>{if(++reads===2)throw Error('readback');return db.getItem(k);},setItem:db.setItem};
 await assert.rejects(receiveResult(uncertain,input,{locks}),/bevestigd/);
 const retry=await receiveResult(db,input,{locks});assert.equal(retry.result.alreadyProcessed,true);assert.equal(retry.state.permanentBonus.remainder,4500);
 const receipts=await Promise.all([receiveResult(db,simulate({correct:1,relation:'above'}),{locks}),receiveResult(db,simulate({correct:1,relation:'above'}),{locks})]);
 const final=importGame(db.getItem(KEY));assert.equal(final.permanentBonus.remainder,3500);assert.equal(final.permanentBonus.sessions.length,3);assert.equal(receipts.reduce((n,t)=>n+t.result.receipt.permanentExtra,0),1);
});
test('5G-2: alle negen beschikbare sets echt kopen, claimen en met geldige bonnen exporteren',()=>{
 let s=newGame();for(let i=0;i<150;i++)reward(s,simulate({relation:'above'}));
 // A genuine pre-bonus balance gives a legacy pupil the existing album rights.
 s.schemaVersion=4;delete s.progression;delete s.permanentBonus;for(const r of s.receipts){delete r.bonus;delete r.permanentExtra;}
 s=importGame(JSON.stringify(s));let remainder=0;
 for(const [index,set] of sets.filter(set=>set.id!=='music').entries()){
  for(const id of set.ids)if(!s.inventory.some(item=>item.catalogId===id))buy(s,id);
  refreshProgression(s);assert.equal(s.progression.setAwards.length,index+1);
  const r=reward(s,simulate({correct:1,relation:'above'})),numerator=3*(expected[index+1]-10000)+remainder;
  assert.equal(r.bonus.bps,expected[index+1]);assert.equal(r.bonus.remainderBefore,remainder);assert.equal(r.permanentExtra,Math.floor(numerator/10000));remainder=numerator%10000;assert.equal(s.permanentBonus.remainder,remainder);
  validateGame(s);assert.deepEqual(importGame(exportGame(s)),s);
 }
});

test('5G-2: blijvend geblokkeerde readback bewaart de geschreven bon en fractie tot herstel',async()=>{
 const db=dbFor(old()),locks=lock(),input=simulate({correct:1,relation:'above'});let blocked=false;
 const unreadable={getItem:k=>{if(blocked)throw Error('readback blijft geblokkeerd');return db.getItem(k);},setItem:(k,v)=>{db.setItem(k,v);blocked=true;}};
 await assert.rejects(receiveResult(unreadable,input,{locks}),/bevestigd/);
 const written=importGame(db.getItem(KEY));assert.equal(written.permanentBonus.sessions.length,1);assert.equal(written.permanentBonus.remainder,4500);assert.equal(written.boosters.active,null);
 blocked=false;const retry=await receiveResult(db,input,{locks});assert.equal(retry.result.alreadyProcessed,true);assert.deepEqual(retry.state,written);
});
