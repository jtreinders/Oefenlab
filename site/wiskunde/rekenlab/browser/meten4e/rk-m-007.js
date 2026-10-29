// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {conversionTask} from './gemeenschappelijk.js';
export const structures=['omzetten','samenvoegen','verschil'];
export const meta={"id": "rk.m.007", "label": "Kubieke maten en liters verbinden", "variants": ["invullen", "fout-herstellen"], "tiers": ["gehele ankers vooruit", "omgekeerde richting", "halve maten en grotere sprong", "tienden en nieuwe maatrelatie", "honderdsten en meerdere schaalstappen"], "priorKnowledge": ["plaatswaarde en exacte decimale bewerkingen", "betekenis van eenheidskubus"]};
const config={"units": {"cm³": 1, "ml": 1, "dm³": 1000, "l": 1000, "m³": 1000000}, "pairs": [[["dm³", "l"], ["cm³", "ml"]], [["dm³", "cm³"], ["cm³", "dm³"]], [["m³", "l"], ["l", "m³"]], [["l", "cm³"], ["cm³", "l"]], [["m³", "cm³"], ["ml", "m³"]]], "rule": "Een lengtestap van 10 geeft een kubieke stap van 1000. 1 dm³ = 1 l en 1 cm³ = 1 ml.", "code": "kubiek"};
export const make=(t,v,r,c,s,options)=>conversionTask(meta,t,v,r,c,s,config,options);
