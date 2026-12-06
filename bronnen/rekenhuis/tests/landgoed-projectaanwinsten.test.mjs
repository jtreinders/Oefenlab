import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const base=new URL('../../../site/wiskunde/rekenhuis/',import.meta.url);
const get=name=>import(new URL(name+'.mjs',base));
const {projectType}=await get('estate-config');
const {newGame,exportGame,importGame}=await get('storage');
const {simulate}=await get('results');
const {reward}=await get('rewards');
const {fitsOutdoor,buyParcel,startProject,advanceProject,placeOutdoor,validateEstate}=await get('estate');
const {resolveVisual}=await get('visual-resolver');
const fitOutdoor=(s,type,x,y,rotation)=>fitsOutdoor(s,{id:'project:fit',catalogId:type},x,y,rotation);

for (const [type,cost,width,depth] of [['sport-multicourt',1180,8,6],['sport-arena',1900,14,10]]){
 test(type+': bouwfasen, volgorde, munten, draaien, opslaan en rasterbeelden',()=>{
  const data=projectType(type);
  assert.deepEqual([data.price,data.width,data.depth],[cost,width,depth]);
  const s=newGame();
  while(s.coins<4300) reward(s,simulate({relation:'above'}));
  const balance=s.coins;
  assert.equal(fitOutdoor(s,type,8,8,0),false,'Mag niet op tuinkavel');
  buyParcel(s,{id:'sportproef', anchorId:'garden-1', direction:'east',kind:'projects'});
  assert.equal(fitOutdoor(s,type,45,19,0),false,'Mag niet over kavelgrens');
  startProject(s,type,'test',21,1,1);
  assert.equal(s.coins,balance-1500-data.stages[0].price);
  assert.throws(()=>advanceProject(s,'test',3));
  assert.equal(s.coins,balance-1500-data.stages[0].price);
  advanceProject(s,'test',2);
  assert.throws(()=>advanceProject(s,'test',2));
  advanceProject(s,'test',3);
  assert.equal(s.coins,balance-1500-cost);
  assert.deepEqual(s.estate.receipts.filter(r=>r.kind==='stage').map(r=>r.amount),data.stages.map(p=>p.price));
  const assets=new Set();
  for(let p=1;p<=3;p++)for(let r=0;r<4;r++){
   const view=resolveVisual(data,r,'standard',{phase:p});
   assert.deepEqual(view,data.visual.phaseExact[p-1][r]);
   assert.equal(view.href,data.stages[p-1].views[r]);
   assert.equal(readFileSync(new URL(view.href,base)).toString('ascii',8,12),'WEBP');
   assets.add(view.href);
  }
  assert.equal(assets.size,12);
  placeOutdoor(s,'project:test',23,2,3);
  assert.equal(s.estate.projects[0].placement.rotation,3);
  assert.equal(s.coins,balance-1500-cost);
  validateEstate(s);
  assert.deepEqual(importGame(exportGame(s)).estate.projects,s.estate.projects);
 });
}
