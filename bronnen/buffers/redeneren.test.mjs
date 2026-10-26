import test from 'node:test';
import assert from 'node:assert/strict';
import {redeneerVragen,beoordeelRedenering,trekRedeneervraag} from './redeneren.mjs';
test('alle redeneervragen hebben unieke juiste optie en feedback',()=>{for(const q of redeneerVragen){assert(q.opties.length>=3);assert(q.goed>=0&&q.goed<q.opties.length);assert.equal(new Set(q.opties).size,q.opties.length);assert(beoordeelRedenering(q,q.goed).ok);for(let i=0;i<q.opties.length;i++)if(i!==q.goed)assert(!beoordeelRedenering(q,i).ok);assert(q.toelichting.length>25)}});
test('trekken vermijdt directe herhaling',()=>{for(let j=0;j<redeneerVragen.length;j++){const r=trekRedeneervraag(()=>j/redeneerVragen.length,j);assert.notEqual(r.index,j)}});
