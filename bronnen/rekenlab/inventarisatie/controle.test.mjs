import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {skills} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {heeftVakuitleg} from '../../../site/wiskunde/rekenlab/uitleg/index.mjs';
const matrix=JSON.parse(fs.readFileSync(new URL('./dekking.json',import.meta.url))),backlog=JSON.parse(fs.readFileSync(new URL('./backlog.json',import.meta.url)));
test('Inventarisatie: unieke bestaande ontwerp-IDs en controleerbare code-/testvindplaatsen',()=>{
 assert.equal(new Set(matrix.rows.map(x=>x.id)).size,matrix.rows.length);
 const domains=Object.fromEntries(['Getallen','Verhoudingen','Meten en meetkunde','Verbanden'].map(d=>[d,matrix.rows.filter(x=>x.domain===d).length]));assert.deepEqual(Object.values(domains),[54,26,42,40]);
 for(const row of matrix.rows){for(const id of row.activeRuntimeIds)assert.ok(Object.hasOwn(skills,id));if(row.status==='gedeeltelijke_runtimeoverlap')assert.equal(row.fullGoalCovered,false);for(const e of row.evidence)for(const p of [e.source,...e.tests])assert.ok(fs.existsSync(new URL('../../../'+p,import.meta.url)),p);if(row.sourcePrototype)assert.ok(fs.existsSync(new URL('../../../'+row.sourcePrototype,import.meta.url)));assert.deepEqual(row.referenceLevels.validatedClaims,[]);}
 for(const id of backlog.selection){const row=matrix.rows.find(x=>x.id===id);assert.ok(row);assert.equal(row.fullGoalCovered,false);assert.equal(row.selectedForNextRound,true);}
 assert.equal(matrix.activeSkillCount,Object.keys(skills).length);
 assert.equal(matrix.practiceReadyGoalCount,matrix.rows.filter(row=>row.practiceReady).length);
 assert.equal(matrix.completedGoalCount,matrix.rows.filter(row=>row.fullGoalCovered).length);
 for(const row of matrix.rows){
  const explained=row.activeRuntimeIds.filter(heeftVakuitleg);
  assert.deepEqual(row.vakuitleg.runtimeIds,explained);
  assert.equal(row.vakuitleg.aanwezig,explained.length>0&&explained.length===row.activeRuntimeIds.length);
  assert.equal(row.fullGoalCovered,row.practiceReady&&row.vakuitleg.aanwezig);
 }
});

test('Inventarisatie: 4K en 4L hebben actuele bindings- en bewijsgrenzen',()=>{
 for(const id of ['rk.m.010','rk.g.012','rk.g.022','rk.g.023','rk.g.026','rk.g.033','rk.g.034','rk.g.035']){
  const row=matrix.rows.find(item=>item.id===id);
  assert.deepEqual(row.activeRuntimeIds,[id]);
  assert.ok(row.evidence[0].boundary);
  assert.equal(row.sourcePrototype,null);
 }
});

test('Inventarisatie: de aangevulde antwoordvormen sluiten de 4V-ontwerpdoelen',()=>{
 for(const id of ['rk.g.010','rk.g.014']){
  const row=matrix.rows.find(item=>item.id===id);
  assert.deepEqual(row.activeRuntimeIds,[id]);
  assert.equal(row.practiceReady,true);
  assert.ok(row.evidence[0].boundary);
 }
});
