import {test} from 'node:test';
import assert from 'node:assert/strict';
import {catalog,product} from '../../../site/wiskunde/rekenhuis/config.mjs';
import {roomShell} from '../../../site/wiskunde/rekenhuis/room-shell.mjs';

test('Urban heeft drie afzonderlijke artikelen met vier aanzichten',()=>{
 const items=catalog.filter(item=>item.style==='urban-street');
 assert.equal(items.length,3);
 for(const item of items){assert.equal(item.visual.views.length,4);assert.equal(item.rotations.length,4);}
 assert.equal(product('desk').style,'cozy-nature');
});

test('Urban-proef wijzigt uitsluitend de visuele kamerschil',()=>{
 const room={id:'room-1',style:'urban-street',width:6,depth:6,wallFinish:'cream',floorFinish:'oak'};
 const world={rooms:[room],doors:[]};
 const standard=roomShell(room,world,'test','standard');
 const urban=roomShell(room,world,'test','urban-trial');
 assert.notEqual(standard,urban);
 assert.match(urban,/urban-floor/);
 assert.equal(room.style,'urban-street');
});
