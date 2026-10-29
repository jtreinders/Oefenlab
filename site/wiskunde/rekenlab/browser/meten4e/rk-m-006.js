// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {conversionTask} from './gemeenschappelijk.js';
export const structures=['omzetten','samenvoegen','verschil'];
export const meta={"id": "rk.m.006", "label": "Oppervlaktematen omrekenen", "variants": ["invullen", "fout-herstellen"], "tiers": ["gehele ankers vooruit", "omgekeerde richting", "halve maten en grotere sprong", "tienden en nieuwe maatrelatie", "honderdsten en meerdere schaalstappen"], "priorKnowledge": ["plaatswaarde en exacte decimale bewerkingen", "betekenis van eenheidsvierkant"]};
const config={"units": {"mm²": 1, "cm²": 100, "dm²": 10000, "m²": 1000000, "ha": 10000000000}, "pairs": [[["m²", "dm²"], ["dm²", "cm²"]], [["dm²", "m²"], ["cm²", "dm²"]], [["m²", "cm²"], ["cm²", "m²"]], [["ha", "m²"], ["m²", "ha"]], [["m²", "mm²"], ["ha", "dm²"]]], "rule": "Een lengtestap van 10 geeft een oppervlaktestap van 100. 1 ha = 10000 m².", "code": "kwadraat"};
export const make=(t,v,r,c,s,options)=>conversionTask(meta,t,v,r,c,s,config,options);
