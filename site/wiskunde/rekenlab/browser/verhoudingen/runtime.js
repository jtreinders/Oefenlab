// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// Adapter voor de bestaande runtime; de zelfstandige ontwerp-API blijft behouden.
import * as taal from './rk-v-001.js';
import * as gelijk from './rk-v-002.js';
import * as tabel from './rk-v-003.js';
import * as eenheid from './rk-v-004.js';
const makers=[taal,gelijk,tabel,eenheid];
export const ratioRows=makers.map(m=>({...m.meta,module:'V',prerequisites:[]}));
export const ratioPolicies=Object.fromEntries(ratioRows.map(s=>[s.id,{minContents:6,minStructures:2,allowedStructures:s.id==='rk.v.004'?['per-beginhoeveelheid','per-eindhoeveelheid']:s.variants}]));
export function makeRatioQuestion(id,tier,variant,random){
 const maker=makers.find(m=>m.meta.id===id),q=maker.make(tier,variant,random,random(0,1));
 q.answer.hints=q.hints;delete q.hints;
 if(id==='rk.v.003'){
  const [prompt,...rows]=q.prompt.split('\n');
  q.data={rows:rows.map(row=>row.split('|').map(s=>s.trim())),factors:variant==='schaalstap'};
  q.prompt=prompt;q.presentation='ratio-table';
 }
 if(id==='rk.v.004'){
  const [,from,to]=q.prompt.match(/per (\w+) \(eenheid: (\w+)\)/);
  const wanted=q.prompt.match(/voor ([\d/]+) eenheden/)[1];
  q.data={labels:[`Waarde per ${from} (${to})`,`Waarde voor ${wanted} ${from} (${to})`]};
  q.presentation='unit-values';
 }
 const numbers=[...q.prompt.matchAll(/\d+(?:[.,]\d+)?/g)].map(m=>Number(m[0].replace(',','.')));
 for(const row of q.data.rows||[])for(const cell of row.slice(1))if(cell!=='?')numbers.push(Number(cell));
 q.features={numberRange:numbers.length?[Math.min(...numbers),Math.max(...numbers)]:[0,0],...q.features,coverageKey:id==='rk.v.004'?(/per (euro|meter|gram)/.test(q.prompt)?'per-eindhoeveelheid':'per-beginhoeveelheid'):variant,
  evidenceSkills:[id],operations:id==='rk.v.001'?['compare','add']:['multiply','divide'],steps:id==='rk.v.004'?2:1,
  strategy:id==='rk.v.001'?'identify-reference':id==='rk.v.004'?'via-unit-value':'same-scale-factor',
  conceptualComplexity:maker.meta.tiers[tier-1],contextComplexity:1,prerequisiteSkills:[],priorKnowledge:['tellen, vermenigvuldigen en exact delen']};
 return q;
}
