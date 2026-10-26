// Alleen uitvoeren op de ongewijzigde main vóór integratie; nooit fixtures vernieuwen om een regressie op te lossen.
import {writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {skills,legacyVariants,v2Variants,v21Variants} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {generate} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
if(Object.keys(skills).length!==28||!(/^[a-f0-9]{40}$/.test(process.argv[2]||'')))throw Error('Alleen uitvoeren op de ongewijzigde 28-skill-main, met de volledige main-SHA als argument.');
const versions={'1.0.0':legacyVariants,'2.0.0':v2Variants,'2.1.0':v21Variants,'2.2.0':Object.fromEntries(Object.values(skills).map(s=>[s.id,s.variants]))};
const fixtures=[];
for(const [version,cohort] of Object.entries(versions)){
 const digest=createHash('sha256'),samples=[];let count=0;
 for(const [skillId,variants] of Object.entries(cohort))for(let tier=1;tier<=5;tier++)for(const variant of variants)for(let i=0;i<500;i++){
  const seed=i%2?Math.imul(i+1,2654435761)>>>0:i,q=generate({skillId,tier,variant,seed,generatorVersion:version});
  digest.update(JSON.stringify(q)+'\n');count++;if(i===499&&tier===5)samples.push(q);
 }
 const snapshots=[];
 for(const id of ['a.mul','b.add','c.graph',...(version==='2.2.0'?['rk.g.002','rk.g.005']:[])]){
  const p=new Practice();p.start({skillIds:[id,'a.divide'],sessionId:`historie-${version}-${id}`,seed:572,now:1000});
  p.session.generatorVersion=version;p.session.pending.generatorVersion=version;p.session.pending.variant=cohort[id][0];p.internal=null;
  p.hint();snapshots.push(p.snapshot());
 }
 fixtures.push({version,count,sha256:digest.digest('hex'),cohort,samples,snapshots});
}
writeFileSync(new URL('../tests/fixtures/v22-compat.json',import.meta.url),JSON.stringify({baseline:process.argv[2],fixtures},null,2)+'\n');
console.log(fixtures.map(({version,count,sha256})=>({version,count,sha256})));
