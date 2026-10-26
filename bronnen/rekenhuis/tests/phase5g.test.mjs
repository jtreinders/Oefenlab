import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {newGame,importGame,exportGame,validateGame,load,KEY} from '../../../site/wiskunde/rekenhuis/storage.mjs';
import {reward} from '../../../site/wiskunde/rekenhuis/rewards.mjs';
import {simulate} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {levels,sets,rights} from '../../../site/wiskunde/rekenhuis/progression-config.mjs';
import * as design from '../voortgang/ontwerp.mjs';
import {refreshProgression,proofSkills,setOverview} from '../../../site/wiskunde/rekenhuis/progression.mjs';
import {mergeRewardHistory,receiveResult,updateGame} from '../../../site/wiskunde/rekenhuis/transactions.mjs';
import {buy} from '../../../site/wiskunde/rekenhuis/shop.mjs';
const historical=s=>{delete s.permanentBonus;for(const r of s.receipts){delete r.bonus;delete r.permanentExtra;}return s;};
const locks=()=>{let q=Promise.resolve();return {request(k,o,fn){const p=q.then(fn);q=p.catch(()=>{});return p;}};};
const storage=()=>{let raw=null;return {getItem:()=>raw,setItem:(k,s)=>raw=s};};
const round=(variant='a')=>{const r=simulate();r.results.forEach((a,i)=>a.variant=i%2?variant:'b');return r;};
test('5G: exacte twintig levels, tachtig rechten en tien sets uit 5F',()=>{
 assert.deepEqual(levels,design.levels);assert.deepEqual(sets,design.sets);assert.equal(rights.size,80);
});
test('5G: XP onafhankelijk van booster, hulp, beheersing en onder-niveau munten',()=>{
 for(const relation of ['below','appropriate','above'])for(const boost of [false,true]){
  const s=newGame(),r=simulate({relation,mastery:true});if(boost)s.boosters.active={type:'double',remaining:1};r.results.forEach(a=>a.helped=true);
  reward(s,r);assert.equal(s.progression.xpHighWater,relation==='below'?0:relation==='above'?40:30);assert.equal(proofSkills(s).size,1);validateGame(s);
 }
});
test('5G: vier eerste antwoorden, twee reeksen en varianten; bewijs blijft',()=>{
 const s=newGame();reward(s,round());assert.equal(proofSkills(s).size,0);reward(s,round());assert.equal(proofSkills(s).size,1);
 const xp=s.progression.xpHighWater;buy(s,'chair');refreshProgression(s);assert.equal(s.progression.xpHighWater,xp);
 reward(s,simulate({correct:0}));assert.equal(proofSkills(s).size,1);assert.deepEqual(importGame(exportGame(s)),s);
});
test('5G: geen bewijs met hints, onder niveau, één variant of herhaalde vragen',()=>{
 for(const mode of ['hint','below','variant','question']){const s=newGame();let previous;
  for(let n=0;n<2;n++){const r=simulate({relation:mode==='below'?'below':'appropriate'});r.results.forEach((a,i)=>{a.variant=mode==='variant'?'one':i%2?'a':'b';a.helped=mode==='hint';if(mode==='question'&&previous)a.questionId=previous.results[i].questionId;});reward(s,r);previous=r;}
  assert.equal(proofSkills(s).size,0,mode);
 }
});
test('5G: oud schema 1–4 behoudt alle economie en bezit; migratie is idempotent',()=>{
 for(const name of ['phase1','phase2','phase3']){const old=JSON.parse(readFileSync(new URL('./fixtures/'+name+'.json',import.meta.url)));const s=importGame(JSON.stringify(old));assert.equal(s.schemaVersion,6);for(const k of ['coins','earnedCoins','spentCoins','inventory','receipts','mastered','boosters'])assert.deepEqual(s[k],old[k]);assert.deepEqual(importGame(exportGame(s)),s);assert.equal(s.progression.legacyRights.length,60);}
 const old=newGame();reward(old,simulate());old.schemaVersion=4;delete old.progression;historical(old);
 const s=importGame(JSON.stringify(old));assert.equal(s.schemaVersion,6);assert.deepEqual(importGame(exportGame(s)),s);assert.equal(s.progression.xpHighWater,30);assert.equal(proofSkills(s).size,0);
});
test('5G: legacysets uit eigen bezit, voorbeelden en duplicaten tellen niet; claims blijven',()=>{
 const s=newGame();assert.equal(setOverview(s).filter(s=>s.awarded).length,0);
 for(let i=0;i<3;i++)reward(s,simulate());for(const id of sets.find(s=>s.id==='reading').ids)buy(s,id);
 s.schemaVersion=4;delete s.progression;historical(s);const old=importGame(JSON.stringify(s));assert.equal(old.progression.setAwards.length,1);
 const award=structuredClone(old.progression.setAwards);refreshProgression(old);assert.deepEqual(old.progression.setAwards,award);
 const fresh=newGame();fresh.profile=old.profile;const merged=mergeRewardHistory(fresh,old);assert.deepEqual(merged.progression.setAwards,award);assert.equal(merged.inventory.length,5);
});
test('5G: nieuwe set wacht op albumrecht zonder aankopen te blokkeren',()=>{
 const s=newGame();for(let i=0;i<3;i++)reward(s,simulate());for(const id of sets[0].ids)buy(s,id);refreshProgression(s);assert.equal(s.progression.setAwards.length,0);
 reward(s,simulate());assert.equal(s.progression.setAwards.length,1);validateGame(s);
});
test('5G: dubbele ontvangst/twee tabs en oude backup behouden XP precies eenmaal',async()=>{
 const db=storage(),lock=locks(),r=round();await Promise.all([receiveResult(db,r,{locks:lock}),receiveResult(db,r,{locks:lock})]);
 const s=importGame(db.getItem(KEY));assert.equal(s.receipts.length,1);assert.equal(s.progression.xpHighWater,30);
 const backup=newGame();backup.profile=s.profile;for(const [a,b]of [[backup,s],[s,backup]]){const m=mergeRewardHistory(a,b);assert.equal(m.progression.xpHighWater,30);assert.equal(m.receipts.length,1);}
 await assert.rejects(updateGame(db,()=>({}),{locks:lock,expected:'stale'}));
});
test('5G: oude/nieuwe baseline menging behoudt hoogwater in beide importvolgorden',()=>{
 const s=newGame();reward(s,simulate({relation:'below'}));historical(s);s.permanentBonus={rulesVersion:1,remainder:0,sessions:[]};const raw=structuredClone(s);raw.schemaVersion=4;delete raw.progression;historical(raw);const old=importGame(JSON.stringify(raw));
 for(const [a,b]of [[s,old],[old,s]]){const m=mergeRewardHistory(a,b);assert.equal(m.progression.xpHighWater,20);validateGame(m);assert.deepEqual(importGame(exportGame(m)),m);}
});
test('5G: beschadigde XP, bewijs, rechten, claims en onbekende versie geweigerd',()=>{
 const s=newGame();reward(s,round());
 for(const mutate of [p=>p.xpHighWater++,p=>p.levelHighWater=20,p=>p.rulesVersion=99,p=>p.unlockedRights.push('made-up'),p=>p.entries[0].xp++,p=>p.entries[0].evidence[0].variant='forged',p=>p.setAwards.push({setId:'fake'})]){const broken=structuredClone(s);mutate(broken.progression);assert.throws(()=>importGame(JSON.stringify(broken)));const raw=JSON.stringify(broken),db={getItem:()=>raw};assert.equal(load(db).writable,false);assert.equal(db.getItem(),raw);}
});

test('5G: voldoende XP zonder bewijs stopt op 8; basisbouw blijft open; vier vaardigheden openen 20',()=>{
 const s=newGame();for(let n=0;n<102;n++){const r=simulate();r.results.forEach(a=>a.helped=true);reward(s,r);}
 assert.equal(s.progression.levelHighWater,8);assert.ok(s.progression.unlockedRights.includes('sport-pool:4'));assert.ok(!s.progression.unlockedRights.includes('set:music'));
 for(let n=0;n<4;n++){const r=simulate({mastery:true});r.firstMasteredSkills[0].skillId='skill-'+n;r.firstMasteredSkills[0].eventId='mastery-'+n;reward(s,r);}
 assert.equal(s.progression.levelHighWater,20);assert.equal(s.progression.unlockedRights.length,80);validateGame(s);
});
test('5G: vier-naar-vijf bewaart tuinplaatsing, booster en alle negen oude sets',()=>{
 const s=newGame();for(let n=0;n<150;n++)reward(s,simulate({relation:'above'}));
 for(const id of new Set(sets.filter(s=>s.id!=='music').flatMap(s=>s.ids)))buy(s,id);
 const tree=s.inventory.find(i=>i.catalogId==='garden-tree');tree.placement={roomId:'outdoors',x:0,y:10,rotation:0};
 s.boosters.active={type:'double',remaining:1};s.schemaVersion=4;delete s.progression;historical(s);
 const migrated=importGame(JSON.stringify(s));assert.equal(migrated.progression.setAwards.length,9);
 for(const key of Object.keys(s).filter(k=>k!=='schemaVersion'))assert.deepEqual(migrated[key],s[key]);
 assert.deepEqual(importGame(exportGame(migrated)),migrated);
});
