// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
export {rational,text,mul,div,numeriek,meerkeuze} from '../verhoudingen4b/gemeenschappelijk.js';
export function finish(q,id,t,v,s,key,hints,explanation){
 return {...q,presentation:q.options?'choice':'text',data:q.options?{options:q.options}:{},instruction:q.options?'Kies één antwoord.':q.instruction,hint:hints[0],hints,answer:{...q.answer,explanation},features:{contentKey:`${id}:${t}:${v}:${s}:${key}`,coverageKey:`${v}:${s}`},feedbackPatterns:{'basis-verwisseld':'Zoek de hoeveelheid die hier bij 100% hoort. Gebruik geen andere groep.','factor-honderd':'Procent betekent per honderd. Controleer de stap via 1%.','richting-verwisseld':'Is het deel, het percentage of het geheel gevraagd? Controleer door terug te rekenen.','deel-overig':'De verhouding is deel tot geheel. Het overige deel is een andere basis.','betekenis':'100% blijft het genoemde geheel. Boven 100% betekent meer dan één geheel.'}};
}
