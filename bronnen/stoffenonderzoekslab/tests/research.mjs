import assert from 'node:assert/strict';
import {initial} from '../engine.mjs';
import {createResearch,restoreSession,invalidate,takeMeasurement,taskReady} from '../research.mjs';
const s={...initial(),mode:'density',experiment:true,research:createResearch('guided')};
s.research.fields.predictionNote='De dichtheid blijft gelijk.';
for(const volume of [10,20,40]){s.volume=volume;s.experiment=true;const row=takeMeasurement(s);assert.equal(row.values.mass,2.7*volume);assert.equal(row.calculated,null);row.calculated='2,7 g/cm³';s.research.rows.push(row);}
assert.equal(taskReady(s),true);
s.research.fields.conclusion='2,7';s.research.checked=true;invalidate(s,'Volume');
assert.equal(s.research.fields.predictionNote,'De dichtheid blijft gelijk.');assert.equal(s.research.fields.conclusion,undefined);assert.equal(s.research.checked,false);assert.equal(s.research.rows.length,3);
const restored=restoreSession({version:2,module:3,state:s});assert.equal(restored.state.research.rows.length,3);assert.equal(restored.state.research.fields.predictionNote,s.research.fields.predictionNote);assert.equal(restored.state.playing,false);
assert.equal(restoreSession({version:99,module:3,state:s}),null);assert.equal(restoreSession({version:2,module:3,state:{...s,material:'onbekend'}}),null);
assert.equal(createResearch().rows.length,0);
const submerged={...initial(),mode:'immersion',experiment:true,t:1,research:createResearch('challenge')};
for(const begin of [40,50,60]){submerged.begin=begin;const row=takeMeasurement(submerged);assert.ok(Math.abs(row.values.end-begin-20)<1e-8);row.calculated='20 cm³';submerged.research.rows.push(row);}assert.equal(taskReady(submerged),true);
const wrong={...initial(),mode:'compare',experiment:true,research:createResearch('independent')};
for(const volume of [10,20]){wrong.volume=volume;const row=takeMeasurement(wrong);row.calculated='Gecontroleerd';wrong.research.rows.push(row);}assert.equal(taskReady(wrong),true);wrong.research.rows[1].values.compare='ijzer';assert.equal(taskReady(wrong),false);
assert.equal(taskReady({...s,research:{...createResearch('guided'),rows:[s.research.rows[0],s.research.rows[0],s.research.rows[0]]}}),false);
console.log('PASS onderzoeksstatus, versievalidatie, notities, meetreeksen, berekeningen en drie onderzoeksopdrachten');
