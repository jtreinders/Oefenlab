import './landgoed-projectaanwinsten.test.mjs';
import './landgoed-aanwinsten.test.mjs';
import './winkelreferenties.test.mjs';
import './feestfiguren.test.mjs';
import './parkeren.test.mjs';
import './landgoed-kwaliteit.test.mjs';
import './collecties.test.mjs';
import './urban-assets.test.mjs';
import './urban-integration.test.mjs';
import './cozy.test.mjs';
import './permanent-bonus.test.mjs';
import './phase5g.test.mjs';
import './phase5a.test.mjs';
import {test} from 'node:test';
import './phase2.test.mjs';
import './phase3.test.mjs';
import './phase4.test.mjs';
import './visual-quality.test.mjs';
import './tree-quality.test.mjs';
import './garden-quality.test.mjs';
import './visual-refresh.test.mjs';
import './urban-visual-refresh.test.mjs';
import './groningen-afwerking.test.mjs';
import assert from 'node:assert/strict';
import {newGame,validateGame,load,save,exportGame,importGame} from '../../../site/wiskunde/rekenhuis/storage.mjs';
import {simulate} from '../../../site/wiskunde/rekenhuis/results.mjs';
import {reward} from '../../../site/wiskunde/rekenhuis/rewards.mjs';
import {buy} from '../../../site/wiskunde/rekenhuis/shop.mjs';
import {activate} from '../../../site/wiskunde/rekenhuis/boosters.mjs';
import {place,store,fits} from '../../../site/wiskunde/rekenhuis/world.mjs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {generate} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {catalog} from '../../../site/wiskunde/rekenhuis/config.mjs';
test('99 combinaties: 0–10 goed × 3 niveaus × zonder/×2/×3',()=>{
 for(let correct=0;correct<=10;correct++)for(const relation of ['below','appropriate','above'])for(const multiplier of [1,2,3]){
  const s=newGame();if(multiplier>1){const type=multiplier===2?'double':'triple';s.boosters.stock[type]=1;activate(s,type);}
  const expected=correct*({below:1,appropriate:2,above:3}[relation])*(relation==='below'?1:multiplier)+5+(correct===10?5:0);
  assert.equal(reward(s,simulate({correct,relation})).total,expected);validateGame(s);
 }
});
test('alle catalogusobjecten passen in beschikbare draaiingen en respecteren de kamerrand',()=>{
 for(const item of catalog.filter(i=>i.assetVersion===2&&i.locations.includes('indoor')))for(const rotation of item.rotations){
  const s=newGame(),id=buy(s,item.id),instance=s.inventory.find(i=>i.id===id);
  const start=Array.from({length:36},(_,n)=>({x:n%6,y:Math.floor(n/6)})).find(p=>fits(s,instance,'room-1',p.x,p.y,rotation));
  assert.ok(start,item.id+' heeft een geldige wand-/vloerplaats');place(s,id,'room-1',start.x,start.y,rotation);validateGame(s);
  const w=rotation%2?item.depth:item.width,d=rotation%2?item.width:item.depth;
  const x=item.layer==='wall'&&rotation%2?0:6-w,y=item.layer==='wall'&&rotation%2===0?0:6-d;
  place(s,id,'room-1',x,y,rotation);assert.throws(()=>place(s,id,'room-1',7-w,y,rotation));validateGame(s);
 }
});
test('startmunten tellen niet als verdiend; niveaus en bonussen',()=>{
 for(const [relation,expected] of [['below',20],['appropriate',30],['above',40]]){const s=newGame();assert.equal(s.earnedCoins,0);assert.equal(reward(s,simulate({relation})).total,expected);assert.equal(s.coins,25+expected);validateGame(s);}
 const s=newGame();assert.equal(reward(s,simulate({correct:0})).total,5);assert.equal(reward(s,simulate({correct:7,relation:'above'})).total,26);
});
test('×2 en ×3 vermenigvuldigen uitsluitend passende/hogere goede antwoorden',()=>{
 for(const [type,multiplier] of [['double',2],['triple',3]])for(const relation of ['below','appropriate','above']){const s=newGame();s.boosters.stock[type]=1;activate(s,type);const r=reward(s,simulate({relation,mastery:true}));const base={below:10,appropriate:20,above:30}[relation];assert.equal(r.total,base*(relation==='below'?1:multiplier)+30);assert.equal(s.boosters.active?.remaining,relation==='below'?1:undefined);validateGame(s);}
 const s=newGame();activate(s,'double');s.boosters.stock.triple=1;assert.throws(()=>activate(s,'triple'));assert.equal(reward(s,simulate({correct:0})).total,5);assert.equal(s.boosters.active,null);
});
test('gemengde reeks, hint, dubbele sessie en eerste beheersing',()=>{
 const s=newGame();activate(s,'double');const r=simulate({mastery:true});r.results[0].difficultyRelation='below';r.results[1].difficultyRelation='above';r.results[2].correct=false;r.results[3].helped=true;r.allTenCorrect=false;
 assert.equal(reward(s,r).total,60);const before=exportGame(s);assert.throws(()=>reward(s,r));assert.equal(exportGame(s),before);assert.throws(()=>reward(s,{...r,eventId:'changed'}));
 assert.equal(reward(s,simulate({mastery:true})).mastery,0);const changed=simulate({mastery:true});changed.firstMasteredSkills[0].eventId='different';assert.equal(reward(s,changed).mastery,0);validateGame(s);
});
test('afgebroken en ongeldige resultaten; misvormde invoer wijzigt niets',()=>{
 const s=newGame();activate(s,'double');const r=simulate();r.status='aborted';r.completedTen=false;r.allTenCorrect=false;r.results=r.results.slice(0,3);assert.throws(()=>reward(s,r),/afgeronde reeks/);assert.equal(s.boosters.active.remaining,1);
 for(const alter of [r=>r.status='active',r=>r.results[0].difficultyRelation='easy',r=>r.results[0].correct='yes',r=>r.results[1].eventId=r.results[0].eventId,r=>r.allTenCorrect=false,r=>r.results.pop()]){const bad=simulate(),before=exportGame(s);alter(bad);assert.throws(()=>reward(s,bad));assert.equal(exportGame(s),before);}
});
test('echte Practice.summary zonder wijzigingen aan rekengenerator',()=>{
 const p=new Practice();p.start({skillIds:['a.mul'],sessionId:'actual-practice'});for(let i=0;i<10;i++){const q=p.question()||p.next();p.submit(q.questionId,generate(q).answer.value);if(i<9)p.next();}
 const state=newGame();assert.equal(reward(state,p.summary()).total,30);assert.throws(()=>reward(state,p.summary()));validateGame(state);
});
test('aankopen, saldo, onbekende producten en unieke inventaris',()=>{
 const s=newGame();buy(s,'desk','desk');assert.equal(s.coins,13);assert.equal(s.earnedCoins,0);assert.equal(s.inventory.length,1);assert.throws(()=>buy(s,'bed'));assert.throws(()=>buy(s,'unknown'));assert.throws(()=>buy(s,'plant','desk'));assert.equal(s.coins,13);validateGame(s);
});
test('plaatsen, bezetting, rand, draaien, verplaatsen en opbergen',()=>{
 const s=newGame();buy(s,'desk','desk');buy(s,'plant','plant');place(s,'desk','room-1',4,5);assert.throws(()=>place(s,'plant','room-1',5,5));assert.throws(()=>place(s,'desk','room-1',4,5,1));assert.throws(()=>place(s,'plant','room-1',-1,0));assert.throws(()=>place(s,'plant','missing',0,0));assert.throws(()=>place(s,'plant','room-1',0.5,0));place(s,'desk','room-1',0,0,1);place(s,'plant','room-1',4,5);store(s,'desk');assert.equal(s.inventory[0].placement,null);validateGame(s);
});
test('opslag, export/import, dubbele resultaten na herstel en beschadiging',()=>{
 const s=newGame(),r=simulate({mastery:true});reward(s,r);buy(s,'cabinet','cabinet');place(s,'cabinet','room-1',2,2,3);let value;const storage={getItem:()=>value,setItem:(k,v)=>value=v};assert.equal(save(storage,s),true);assert.deepEqual(load(storage).state,s);const restored=importGame(exportGame(s));assert.throws(()=>reward(restored,r));assert.equal(reward(restored,simulate({mastery:true})).mastery,0);
 for(const alter of [s=>s.coins++,s=>s.schemaVersion=999,s=>s.inventory[0].catalogId='missing',s=>s.inventory[0].placement.x=6,s=>s.receipts.push(s.receipts[0]),s=>s.boosters.active={type:'unknown',remaining:1}]){const bad=structuredClone(s);alter(bad);assert.throws(()=>importGame(JSON.stringify(bad)));}
 const blocked={getItem(){throw Error();},setItem(){throw Error();}};assert.equal(load(blocked).writable,false);assert.equal(save(blocked,s),false);value='broken';assert.equal(load(storage).writable,false);assert.equal(value,'broken');
});
test('actieve booster en voorraad blijven behouden na export/import; duplicaat verbruikt niets',()=>{
 const s=newGame();buy(s,'triple');activate(s,'triple');const restored=importGame(exportGame(s));assert.deepEqual(restored.boosters,s.boosters);
 const below=simulate({relation:'below'});reward(restored,below);const snapshot=exportGame(restored);assert.throws(()=>reward(restored,below));assert.equal(exportGame(restored),snapshot);
 const receipt=reward(restored,simulate({mastery:true}));assert.equal(receipt.total,90);assert.equal(restored.boosters.active,null);validateGame(restored);
});
test('plaatsing blijft gelijk bij andere afbeelding- en animatiemetadata',()=>{
 const original=catalog.find(i=>i.id==='desk'),index=catalog.indexOf(original),s=newGame();buy(s,'desk','desk');buy(s,'plant','plant');
 function exercise(){const copy=structuredClone(s);place(copy,'desk','room-1',1,1,1);assert.throws(()=>place(copy,'plant','room-1',1,2));place(copy,'plant','room-1',4,4);validateGame(copy);return exportGame(copy);}
 const before=exercise();
 try{catalog[index]={...original,color:'#17703f',height:150,assetVersion:2,visual:{views:['a.svg','b.webp','c.svg','d.webp'],anchor:{x:80,y:120},animation:{frames:['a.webp','b.webp'],frameMs:160}}};assert.equal(exercise(),before);}finally{catalog[index]=original;}
});
