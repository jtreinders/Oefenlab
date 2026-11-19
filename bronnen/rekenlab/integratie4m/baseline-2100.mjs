// Bevries uitsluitend de aangewezen productiecommit. Bestaande fixtures blijven staan.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {existsSync,mkdtempSync,readFileSync,writeFileSync,rmSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
const baseline='3cc7229a3db1728ff95bc8a89fce481d13e695e4';
const dest=new URL('./v210-baseline.json',import.meta.url),capture=process.argv.includes('--capture');
if(capture)assert.equal(existsSync(dest),false,'Een bevroren baseline nooit overschrijven');
const directory=mkdtempSync(join(tmpdir(),'rekenlab-290-'));
try{
 const archive=join(directory,'baseline.tar');
 writeFileSync(archive,execFileSync('git',['archive',baseline,'site/wiskunde/rekenlab'],{maxBuffer:32*1024*1024}));
 execFileSync('tar',['-xf',archive,'-C',directory]);
 const root=join(directory,'site/wiskunde/rekenlab/');
 const {generate,generatorVersion}=await import(pathToFileURL(root+'generators.mjs'));
 const {skills}=await import(pathToFileURL(root+'skills.mjs'));
 const {Practice}=await import(pathToFileURL(root+'session.mjs'));
 assert.equal(generatorVersion,'2.10.0');assert.equal(Object.keys(skills).length,69);
 const cohort=Object.fromEntries(Object.values(skills).map(s=>[s.id,[...s.variants]])),digest=createHash('sha256');let count=0;
 for(const [skillId,variants] of Object.entries(cohort))for(let tier=1;tier<=5;tier++)for(const variant of variants)for(let i=0;i<500;i++){
  const seed=i%2?Math.imul(i+1,2654435761)>>>0:i;
  digest.update(JSON.stringify(generate({skillId,tier,variant,seed,generatorVersion}))+'\n');count++;
 }
 const snapshots=[];
 for(const id of Object.keys(cohort)){
  const p=new Practice();p.start({skillIds:[id,'a.divide'],sessionId:`historie-${generatorVersion}-${id}`,seed:572,now:1000});
  p.session.pending.variant=cohort[id][0];p.internal=null;p.hint();snapshots.push(p.snapshot());
 }
 const fixture={baseline,fixtures:[{version:generatorVersion,count,sha256:digest.digest('hex'),cohort,snapshots}]},bytes=JSON.stringify(fixture,null,2)+'\n';
 if(capture)writeFileSync(dest,bytes,{flag:'wx'});
 else assert.equal(readFileSync(dest,'utf8'),bytes,'Herkomstbaseline moet bytegelijk zijn');
 console.log(JSON.stringify({baseline,version:generatorVersion,count,sha256:fixture.fixtures[0].sha256,saves:snapshots.length,capture,exact:true}));
}finally{rmSync(directory,{recursive:true,force:true});}
