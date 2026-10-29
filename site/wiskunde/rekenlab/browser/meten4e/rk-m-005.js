// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {conversionTask} from './gemeenschappelijk.js';
export const structures=['omzetten','samenvoegen','verschil'];
export const meta={"id": "rk.m.005", "label": "Litermaten omrekenen", "variants": ["invullen", "fout-herstellen"], "tiers": ["gehele ankers vooruit", "omgekeerde richting", "halve maten en grotere sprong", "tienden en nieuwe maatrelatie", "honderdsten en meerdere schaalstappen"], "priorKnowledge": ["plaatswaarde en exacte decimale bewerkingen", "betekenis van maatgetal en eenheid"]};
const config={"units": {"ml": 1, "cl": 10, "dl": 100, "l": 1000}, "pairs": [[["cl", "ml"], ["dl", "cl"]], [["ml", "cl"], ["cl", "dl"]], [["l", "ml"], ["ml", "l"]], [["l", "cl"], ["dl", "l"]], [["l", "ml"], ["ml", "dl"]]], "rule": "Litermaten l, dl, cl en ml hebben per stap factor 10.", "code": "factor"};
export const make=(t,v,r,c,s,options)=>conversionTask(meta,t,v,r,c,s,config,options);
