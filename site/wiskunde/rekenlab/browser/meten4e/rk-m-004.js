// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {conversionTask} from './gemeenschappelijk.js';
export const structures=['omzetten','samenvoegen','verschil'];
export const meta={"id": "rk.m.004", "label": "Massamaten omrekenen", "variants": ["invullen", "fout-herstellen"], "tiers": ["gehele ankers vooruit", "omgekeerde richting", "halve maten en grotere sprong", "tienden en nieuwe maatrelatie", "honderdsten en meerdere schaalstappen"], "priorKnowledge": ["plaatswaarde en exacte decimale bewerkingen", "betekenis van maatgetal en eenheid"]};
const config={"units": {"mg": 1, "g": 1000, "kg": 1000000, "ton": 1000000000}, "pairs": [[["kg", "g"], ["g", "mg"]], [["g", "kg"], ["mg", "g"]], [["kg", "g"], ["g", "kg"]], [["ton", "kg"], ["kg", "ton"]], [["ton", "g"], ["mg", "kg"]]], "rule": "1 kg = 1000 g; 1 g = 1000 mg; 1 ton = 1000 kg. Massa is geen inhoud.", "code": "factor"};
export const make=(t,v,r,c,s,options)=>conversionTask(meta,t,v,r,c,s,config,options);
