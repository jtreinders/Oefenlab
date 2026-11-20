// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// Canonieke makers en registratiegegevens voor de bestaande engine.
import * as g040 from './rk-g-040.js';
import * as g041 from './rk-g-041.js';
import * as g043 from './rk-g-043.js';
import {text,equal,hash} from './exact.js';
export const modules=Object.fromEntries([g040,g041,g043].map(m=>[m.meta.id,m]));
export const coverageKeys=Object.fromEntries(Object.values(modules).map(({meta})=>[meta.id,meta.variants.flatMap(v=>Array.from({length:5},(_,i)=>`${v}:${meta.id==='rk.g.040'?['whole-tenths','tenths-tenths','tenths-hundredths','mixed-scale','hundredths-hundredths'][i]:i+1}`))]));
export const skills=Object.fromEntries(Object.values(modules).map(({meta})=>[meta.id,{
 ...meta,tiers:Object.fromEntries(meta.tiers.map((s,i)=>[i+1,s])),runtimeStatus:'not_activated',
 prerequisites:[],evidenceSkills:[meta.id],tierBasis:'rekenhandeling; geen leerjaarindeling'
}]));
export const foutpatronen={
 'rounding-neighbour':'Vergelijk het product met de halve grens tussen de twee omliggende hele getallen. Rond het product één keer af.',
 'decimal-shift':'Controleer de plaats van de komma met een schatting. Wat verandert er als je een getal tien keer zo groot maakt?',
 'one-sided-shift':'Vermenigvuldig bij delen beide getallen met dezelfde macht van 10. Controleer of je dat bij allebei hebt gedaan.',
 'multiply-add':'Je lijkt op te tellen. Bereken gelijke groepjes met vermenigvuldigen.',
 'wrong-inverse':'Zoek de ontbrekende factor met delen. Vul je factor daarna terug in de keersom in.',
 'divide-as-multiply':'Controleer wat delen door een getal kleiner dan 1 betekent. Hoeveel van zulke delen passen in de hoeveelheid?',
 'truncate':'Kijk naar het eerste weggelaten cijfer. Bij 5 of meer gaat het laatste bewaarde cijfer één omhoog.',
 'fraction-inverted':'Deel de teller door de noemer. Controleer of je de twee getallen hebt omgewisseld.'
};
export function makeProductQuestion(skillId,tier,variant,r,options){
 const raw=modules[skillId].make(tier,variant,r,options),value=text(raw.target),seen=[];
 const patterns=raw.patterns.filter(p=>!equal(p.x,raw.target)&&!seen.some(x=>equal(x,p.x))&&(seen.push(p.x),true)).map(({x,code})=>({value:text(x),code}));
 const answer={kind:raw.fraction?'fraction':'number',value,explanation:raw.explanation,...(raw.fraction?{simplified:true}:{})};
 return {prompt:raw.prompt,presentation:'text',data:{},answer,patterns,
 hint:raw.hints[0],hints:raw.hints,
 features:{contentKey:`${skillId}:fam-${hash(JSON.stringify([variant==='estimate'?'round:0':'value',...raw.family]))}`,coverageKey:raw.structure,
 prerequisiteSkills:raw.prerequisites,priorKnowledge:raw.prerequisites,evidenceSkills:[skillId],
 difficulty:{arithmetic:tier,conceptual:raw.structure,contextual:variant==='context'?1:0},
 exactness:variant==='round'||variant==='approximate'||variant==='estimate'?'rounded':'exact',
 tierBasis:'vaardigheidsspecifiek; geen leerjaar',automatization:'not-measured'},rules:{numeric:'exact-rational',geometricTolerance:0.12}};
}
