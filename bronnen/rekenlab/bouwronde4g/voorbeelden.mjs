import {writeFileSync,readFileSync} from 'node:fs';
import {generate,skills,publicQuestion} from './index.mjs';
import {answers} from './tests/orakel.mjs';
const rows=[],seen=new Set(),contents=new Set();
// 2 voorbeelden per cel: 2 IDs × 5 tiers × 2 vormen × 3 dimensies × 2 = 120.
for(const [id,s]of Object.entries(skills))for(let tier=1;tier<=5;tier++)for(const variant of s.variantsByTier[tier-1])for(const structure of s.structures)for(const initialSeed of [17,20261029]){
 let seed=initialSeed,q,p;do{q=generate({skillId:id,tier,variant,structure,seed});p=publicQuestion(q);if(seen.has(p.prompt))seed++;else break;}while(seed<initialSeed+1000);
 if(seen.has(p.prompt))throw Error('Geen nieuw voorbeeld gevonden');seen.add(p.prompt);contents.add(q.features.contentKey);
 const calculation=q.requiresReview?publicQuestion(q,{phase:'calculation'}):p;
 const raw=answers(calculation)[0],correct=calculation.data.options?.find(x=>x.value===raw)?.label??raw;
 rows.push({skillId:id,tier,variant,structure,seed,question:p,calculation:q.requiresReview?calculation:null,correct,hints:q.hints,explanation:q.answer.explanation,requiresTeacherReview:!!q.requiresReview});
}
const files={'voorbeelden.json':JSON.stringify(rows,null,2)+'\n','voorbeelden.md':'# 120 reproduceerbare docentvoorbeelden\n\n60 per vaardigheid; 12 per tier, twee per vorm/dimensiecel. Geen docentacceptatie of formele niveaubepaling. Een T5-meetplan vraagt eigen onderbouwing; het rekenantwoord hieronder is uitsluitend het latere controlegeval.\n\n'+rows.map((x,i)=>`## ${i+1}. ${x.skillId} T${x.tier} — ${x.variant}/${x.structure}, seed ${x.seed}\n\n${x.question.prompt}\n\n${x.question.answerInstruction}\n\n${(x.question.data.options??[]).map(o=>`- ${o.value}: ${o.label}`).join('\n')}${x.calculation?'\n\nNa het vastleggen van het eigen plan: '+x.calculation.prompt.slice(x.calculation.prompt.indexOf('Reken daarna')):''}\n\nAntwoord${x.requiresTeacherReview?' controlegeval; eigen plan nog door docent te beoordelen':''}: **${x.correct}**.\n\n${x.explanation}\n\nHints:\n\n${x.hints.map((h,j)=>`${j+1}. ${h}`).join('\n')}\n`).join('\n')};
for(const [name,content]of Object.entries(files)){const url=new URL(name,import.meta.url);if(process.argv.includes('--check')){if(readFileSync(url,'utf8')!==content)throw Error('Voorbeelden verouderd: '+name);}else writeFileSync(url,content);}
console.log(`${rows.length} reproduceerbare voorbeeldcellen; ${new Set(rows.map(x=>x.question.prompt)).size} unieke eerste-fasevragen; ${contents.size} canonieke inhoudssleutels`);
