import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {catalog} from '../../../site/wiskunde/rekenhuis/config.mjs';
import {resolveVisual} from '../../../site/wiskunde/rekenhuis/visual-resolver.mjs';
import {roomShell} from '../../../site/wiskunde/rekenhuis/room-shell.mjs';
test('Cozy-profiel behoudt geometrie en laat overige collecties en standaardbeelden intact',async()=>{
 for(const item of catalog)for(let r=0;r<4;r++){
  const standard=resolveVisual(item,r),trial=resolveVisual(item,r,'cozy-trial');
  assert.equal(standard.href,item.visual.views[r]);
  assert.deepEqual(trial.size,standard.size);assert.deepEqual(trial.anchor,standard.anchor);
  if(item.style!=='cozy-nature'){assert.deepEqual(trial,standard);continue;}
  const svg=await readFile(new URL('../../../site/wiskunde/rekenhuis/'+trial.href,import.meta.url),'utf8');
  assert.match(svg,/viewBox="-160 -180 320 320"/);assert.doesNotMatch(svg,/<script|https?:\/\/(?!www.w3.org)/);
 }
 const room={id:'room-1',style:'hardcore-gaming',width:6,depth:6,x:0,y:0},world={rooms:[room],doors:[]};
 assert.equal(roomShell(room,world),roomShell(room,world,'room','cozy-trial'));
});
