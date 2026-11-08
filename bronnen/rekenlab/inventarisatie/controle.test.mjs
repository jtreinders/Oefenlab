import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {skills} from '../../../site/wiskunde/rekenlab/skills.mjs';
const matrix=JSON.parse(fs.readFileSync(new URL('./dekking.json',import.meta.url))),backlog=JSON.parse(fs.readFileSync(new URL('./backlog.json',import.meta.url)));
test('Inventarisatie: unieke bestaande ontwerp-IDs en controleerbare code-/testvindplaatsen',()=>{
 assert.equal(new Set(matrix.rows.map(x=>x.id)).size,matrix.rows.length);
 const domains=Object.fromEntries(['Getallen','Verhoudingen','Meten en meetkunde','Verbanden'].map(d=>[d,matrix.rows.filter(x=>x.domain===d).length]));assert.deepEqual(Object.values(domains),[54,26,42,40]);
 for(const row of matrix.rows){for(const id of row.activeRuntimeIds)assert.ok(Object.hasOwn(skills,id));if(row.status==='gedeeltelijke_runtimeoverlap')assert.equal(row.fullGoalCovered,false);for(const e of row.evidence)for(const p of [e.source,...e.tests])assert.ok(fs.existsSync(new URL('../../../'+p,import.meta.url)),p);if(row.sourcePrototype)assert.ok(fs.existsSync(new URL('../../../'+row.sourcePrototype,import.meta.url)));assert.deepEqual(row.referenceLevels.validatedClaims,[]);}
 for(const id of backlog.selection){const row=matrix.rows.find(x=>x.id===id);assert.ok(row);assert.equal(row.fullGoalCovered,false);assert.equal(row.selectedForNextRound,true);}
 assert.equal(matrix.activeSkillCount,Object.keys(skills).length);
});
