// Alleen draaien op de vastgelegde main vóór 4D; nooit fixtures vernieuwen.
import {writeFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {skills} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {generate,generatorVersion} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
const dest=new URL('../tests/fixtures/v26-compat.json',import.meta.url);
assert.equal(existsSync(dest),false,'Een bevroren fixture nooit overschrijven');
assert.equal(generatorVersion,'2.6.0');assert.equal(Object.keys(skills).length,47);
const cohort=Object.fromEntries(Object.values(skills).map(s=>[s.id,[...s.variants]])),digest=createHash('sha256');let count=0;
for(const [skillId,variants]of Object.entries(cohort))for(let tier=1;tier<=5;tier++)for(const variant of variants)for(let i=0;i<500;i++){
 const seed=i%2?Math.imul(i+1,2654435761)>>>0:i;
 digest.update(JSON.stringify(generate({skillId,tier,variant,seed,generatorVersion}))+'\n');count++;
}
const snapshots=[];
for(const id of Object.keys(cohort)){
 const p=new Practice();p.start({skillIds:[id,'a.divide'],sessionId:`historie-${generatorVersion}-${id}`,seed:572,now:1000});
 p.session.pending.variant=cohort[id][0];p.internal=null;p.hint();snapshots.push(p.snapshot());
}
const sha256=digest.digest('hex');
writeFileSync(dest,JSON.stringify({baseline:'16611a9796159bbe63a17f2e9d3228f89503baa3',fixtures:[{version:generatorVersion,count,sha256,cohort,snapshots}]},null,2)+'\n');
console.log(JSON.stringify({version:generatorVersion,count,sha256,saves:snapshots.length}));
