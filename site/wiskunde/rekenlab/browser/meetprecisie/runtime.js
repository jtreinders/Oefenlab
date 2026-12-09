// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
// Adapter van #418; de vrijgegeven 4H-maker blijft de inhoudelijke bron.
import {make,variantsByTier} from './meetprecisie.js';
import {random} from '../random.js';
export function makePrecisionQuestion(tier,variant,seed,herzien){
 let mixed=seed>>>0;mixed=Math.imul(mixed^(mixed>>>16),0x45d9f3b);mixed=Math.imul(mixed^(mixed>>>16),0x45d9f3b);mixed^=mixed>>>16;
 const sourceVariant=variantsByTier[tier-1][variant==='vorm-a'?0:1];
 const source=make(tier,sourceVariant,random(mixed),['lengte','massa','inhoud'][(seed>>>0)%3],herzien);
 const fields=source.fields.map(f=>({id:f.id,label:f.kind==='decision'?`${f.label} (1 = ja; 0 = nee)`:f.label,kind:f.kind,feedback:f.help}));
 return {prompt:source.prompt,instruction:source.instruction+' Beslissingen: 1 is ja, 0 is nee.',presentation:'unit-values',
  data:{...source.data,fields,labels:fields.map(f=>f.label),legend:'Meetgegevens en afzonderlijke beslissingen',measurement4e:true,measurementPrecision:true},
  features:{contentKey:JSON.stringify([sourceVariant,source.data]),coverageKey:variant,coverageSignals:[`meetprecisie:t${tier}:${variant}`],primaryEvidenceEligible:true,operations:['measure','calculate','interpret'],steps:fields.length,strategy:'begrensde-meetmodellen',conceptualComplexity:sourceVariant,contextComplexity:1},
  answer:{kind:'sequence',values:source.fields.map(f=>f.kind==='decision'?(source.expected[f.id]==='ja'?'1':'0'):source.expected[f.id]),hints:source.hints,explanation:source.solution.join(' ')},patterns:[]};
}
