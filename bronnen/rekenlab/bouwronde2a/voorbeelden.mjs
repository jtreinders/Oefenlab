// Reproduceerbare steekproef voor didactische beoordeling: per vaardigheid, tier en variant twee opgaven.
// Draaien vanuit de repositoryroot: node bronnen/rekenlab/bouwronde2a/voorbeelden.mjs
import {writeFileSync} from 'node:fs';
import {generate,skills,explain,foutpatronen} from './index.mjs';
const regels=['# Bouwronde 2a — steekproef van opgaven','','Automatisch gemaakt met `node bronnen/rekenlab/bouwronde2a/voorbeelden.mjs` (seeds 1 en 2). Antwoorden staan hier wel; in de app gaan ze niet naar het scherm.',''];
const tel={};
for(const s of Object.values(skills)){
 regels.push(`## ${s.id} ${s.label}`,'');
 for(let tier=1;tier<=5;tier++){
  regels.push(`### Tier ${tier}`,'',`*${s.tiers[tier-1]}*`,'','| Variant | Opgave | Antwoord | Foutpatronen |','|---|---|---|---|');
  for(const v of s.variants)for(const seed of [1,2]){
   const q=generate({skillId:s.id,tier,variant:v,seed}),a=q.answer.kind==='choice'?`${q.answer.value}: ${q.data.options.find(o=>o.value===q.answer.value).label}`:(q.answer.display||q.answer.value.replace('.',','));
   const opts=q.data.options&&v!=='vergelijken'?' — '+q.data.options.map(o=>`${o.value}: ${o.label}`).join(' · '):'';
   const lijn=q.data.labels?` — lijn: ${q.data.intervals} intervallen, labels ${Object.entries(q.data.labels).map(([i,l])=>`${i}→${l}`).join(', ')}${q.data.marker!=null?`, pijl bij ${q.data.marker}`:''}${q.data.letters?', letters '+Object.entries(q.data.letters).map(([i,c])=>`${c}@${i}`).join(' '):''}`:'';
   regels.push(`| ${v} | ${(q.prompt+opts+lijn).replace(/\|/g,'/')} | ${a} | ${q.patterns.map(p=>p.code).join(', ')||'—'} |`);
   tel[s.id]=(tel[s.id]||0)+1;
  }
  regels.push('');
 }
 const q=generate({skillId:s.id,tier:3,variant:s.variants[0],seed:5});
 regels.push(`**Voorbeeld hints en uitleg (tier 3, ${s.variants[0]}):** ${q.prompt}`,'',...q.answer.hints.map((h,i)=>`${i+1}. ${h}`),'',`Uitleg: ${explain(q)}`,'');
}
regels.push('## Feedbackteksten per foutpatroon','','| Code | Feedback |','|---|---|',...Object.entries(foutpatronen).map(([k,v])=>`| \`${k}\` | ${v} |`),'');
writeFileSync(new URL('../../../overdracht/rekenlab-bouwronde2a-kommagetallen/voorbeelden.md',import.meta.url),regels.join('\n'));
console.log(`${Object.values(tel).reduce((a,b)=>a+b,0)} voorbeeldopgaven geschreven.`);
