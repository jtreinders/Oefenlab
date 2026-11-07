import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {newGame,importGame,exportGame} from '../../site/wiskunde/rekenhuis/storage.mjs';
import {migrate,validate} from './contract.mjs';
for(const name of ['phase1','phase2','phase3','phase5'])test(`dragerontwerp: ${name} behoudt volledig gemigreerd spel`,()=>{
 const raw=readFileSync(new URL(`../../bronnen/rekenhuis/tests/fixtures/${name}.json`,import.meta.url),'utf8'),old=importGame(raw),candidate=migrate(raw);
 assert.deepEqual(candidate.game,old);assert.deepEqual(candidate.supports,[]);assert.deepEqual(migrate(candidate),candidate);assert.equal(exportGame(candidate.game),exportGame(old));
});
const setup=()=>{const game=newGame();game.inventory=[{id:'desk',catalogId:'gaming-desk',placement:{roomId:'room-1',x:3,y:0,rotation:0}},{id:'monitor',catalogId:'gaming-monitors',placement:null}];return {supportVersion:1,game,supports:[{childId:'monitor',parentId:'desk',rotation:0}]};};
test('dragerontwerp: afzonderlijk bezit en munten blijven gelijk; fouten worden atomair geweigerd',()=>{
 const p=setup(),coins=p.game.coins;validate(p);assert.equal(p.game.coins,coins);assert.equal(p.game.inventory.length,2);
 for(const mutate of [q=>q.supports.push(q.supports[0]),q=>q.supports[0].parentId='missing',q=>q.game.inventory[0].placement=null,q=>q.game.inventory.push({...q.game.inventory[1]}),q=>q.supports[0].rotation=4]){const q=structuredClone(p);mutate(q);const before=JSON.stringify(q);assert.throws(()=>validate(q));assert.equal(JSON.stringify(q),before);}
});
