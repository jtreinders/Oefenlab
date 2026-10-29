// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {conversionTask} from './gemeenschappelijk.js';
export const structures=['omzetten','samenvoegen','verschil'];
export const meta={"id": "rk.m.003", "label": "Lengtematen omrekenen", "variants": ["invullen", "fout-herstellen"], "tiers": ["gehele ankers vooruit", "omgekeerde richting", "halve maten en grotere sprong", "tienden en nieuwe maatrelatie", "honderdsten en meerdere schaalstappen"], "priorKnowledge": ["plaatswaarde en exacte decimale bewerkingen", "betekenis van maatgetal en eenheid"]};
const config={"units": {"mm": 1, "cm": 10, "dm": 100, "m": 1000, "km": 1000000}, "pairs": [[["cm", "mm"], ["dm", "cm"]], [["mm", "cm"], ["cm", "dm"]], [["m", "cm"], ["cm", "m"]], [["km", "m"], ["m", "km"]], [["km", "cm"], ["mm", "m"]]], "rule": "Een stap tussen mm, cm, dm en m heeft factor 10; m naar km heeft factor 1000.", "code": "factor"};
export const make=(t,v,r,c,s,options)=>conversionTask(meta,t,v,r,c,s,config,options);
