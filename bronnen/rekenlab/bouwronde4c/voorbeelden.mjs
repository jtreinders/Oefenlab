import {writeFileSync} from 'node:fs';
import {generate,skills,publicQuestion,explain} from './index.mjs';
import {oracle} from './tests/orakel.mjs';
const rows=['# Voorbeeldopgaven bouwronde 4C','', 'Antwoorden zijn onafhankelijk uit de publieke tekst berekend. Eén voorbeeld per tier en variant; beide contexten wisselen af.',''];
for(const [id,m] of Object.entries(skills))for(let tier=1;tier<=5;tier++)for(const [i,variant] of m.variants.entries()){
 const q=generate({skillId:id,tier,variant,seed:170+tier+i,context:i});
 rows.push(`## ${id} — tier ${tier} — ${variant}`,q.prompt,'',q.instruction,...(q.data.options??[]).map(o=>`${o.value}. ${o.label}`),'',`Antwoord: ${oracle(publicQuestion(q))}`,'',...q.hints.map((h,i)=>`Hint ${i+1}: ${h}`),'',`Uitleg: ${explain(q)}`,'',`Foutpatronen: ${[...q.patterns,...(q.answer.misconceptions??[])].map(p=>p.code).join(', ')}`,`Bewijs: uitsluitend ${id}.`,'');
}
writeFileSync(new URL('voorbeelden.md',import.meta.url),rows.join('\n'));
