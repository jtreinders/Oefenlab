// Reproduceerbare steekproef naast de handmatige beoordeling in de overdracht.
import {writeFileSync} from 'node:fs';
import {generate,publicQuestion} from '../../site/wiskunde/rekenlab/generators.mjs';
import {skills} from '../../site/wiskunde/rekenlab/skills.mjs';
const report={mainBasis:'bc861e8',seedsPerTierVariant:40,total:0,skills:[]};
for(const skill of Object.values(skills)){
 const row={id:skill.id,label:skill.label,cases:0,forms:new Set(),structures:new Set(),contextTemplates:new Set(),contextExamples:[],examples:[]};
 for(let tier=1;tier<=5;tier++)for(const variant of skill.variants)for(let seed=1;seed<=40;seed++){
  const q=generate({skillId:skill.id,tier,variant,seed}),p=publicQuestion(q);row.cases++;report.total++;
  row.forms.add(p.answerForm);row.structures.add(q.features.coverageKey);
  if((q.features.contextComplexity||0)>0){
   const shape=p.prompt.replace(/\d+(?:[.,]\d+)?/g,'#');
   if(!row.contextTemplates.has(shape)&&row.contextExamples.length<4)row.contextExamples.push({tier,variant,seed,prompt:p.prompt});
   row.contextTemplates.add(shape);
  }
  if(seed===1&&tier===1)row.examples.push({tier,variant,prompt:p.prompt,instruction:p.answerInstruction});
 }
 report.skills.push({...row,forms:[...row.forms],structures:[...row.structures],contextTemplates:[...row.contextTemplates]});
}
writeFileSync(new URL('../../overdracht/rekenlab-taal-antwoordvormen/taalsteekproef.json',import.meta.url),JSON.stringify(report,null,2)+'\n');
console.log(`${report.total} opgaven gecontroleerd; ${report.skills.length} vaardigheden beschreven.`);
