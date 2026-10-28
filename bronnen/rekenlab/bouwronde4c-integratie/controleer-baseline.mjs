// Verifieer de herkomst van de bevroren fixture zonder van branch te wisselen.
import {readFileSync,mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const fixture=JSON.parse(readFileSync(new URL('../tests/fixtures/v25-compat.json',import.meta.url)));
assert.match(fixture.baseline,/^[a-f0-9]{40}$/);
const directory=mkdtempSync(join(tmpdir(),'rekenlab-4c-baseline-'));
try{
 const archive=join(directory,'baseline.tar');
 writeFileSync(archive,execFileSync('git',['archive',fixture.baseline,'site/wiskunde/rekenlab'],{maxBuffer:32*1024*1024}));
 execFileSync('tar',['-xf',archive,'-C',directory]);
 const {generate}=await import(pathToFileURL(join(directory,'site/wiskunde/rekenlab/generators.mjs')));
 const {Practice}=await import(pathToFileURL(join(directory,'site/wiskunde/rekenlab/session.mjs')));
 for(const f of fixture.fixtures){
  const digest=createHash('sha256');let count=0;
  for(const [skillId,variants] of Object.entries(f.cohort))for(let tier=1;tier<=5;tier++)for(const variant of variants)for(let i=0;i<500;i++){
   const seed=i%2?Math.imul(i+1,2654435761)>>>0:i;
   digest.update(JSON.stringify(generate({skillId,tier,variant,seed,generatorVersion:f.version}))+'\n');count++;
  }
  const actual=digest.digest('hex');assert.equal(count,f.count);assert.equal(actual,f.sha256);
  const snapshots=[];
  for(const id of Object.keys(f.cohort)){
   const p=new Practice();p.start({skillIds:[id,'a.divide'],sessionId:`historie-${f.version}-${id}`,seed:572,now:1000});
   p.session.generatorVersion=f.version;p.session.pending.generatorVersion=f.version;p.session.pending.variant=f.cohort[id][0];p.internal=null;
   p.hint();snapshots.push(p.snapshot());
  }
  assert.deepEqual(snapshots,f.snapshots);
  console.log(JSON.stringify({baseline:fixture.baseline,version:f.version,count,sha256:actual,saves:snapshots.length,exact:true}));
 }
}finally{rmSync(directory,{recursive:true,force:true});}
