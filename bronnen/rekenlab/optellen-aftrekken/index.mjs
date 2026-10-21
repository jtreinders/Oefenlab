// Ontwerpgeneratoren optellen en aftrekken rk.g.007–rk.g.009.
// NIET geactiveerd: de app, skills.mjs en de engine laden dit bestand niet.
// Uitvoer heeft dezelfde vorm als generate() in site/wiskunde/rekenlab/generators.mjs,
// zodat check() en publicQuestion() ongewijzigd bruikbaar zijn.
import {seededRandom,maakOpgave,generatorId,generatorVersion,status} from './gemeenschappelijk.mjs';
import * as g007 from './rk-g-007-feiten.mjs';
import * as g008 from './rk-g-008-optellen.mjs';
import * as g009 from './rk-g-009-aftrekken.mjs';

const modules=Object.fromEntries([g007,g008,g009].map(m=>[m.meta.id,m]));
export {generatorId,generatorVersion,status};
export const skills=Object.fromEntries(Object.values(modules).map(({meta})=>[meta.id,{id:meta.id,label:meta.label,prerequisites:meta.prerequisites,variants:[...meta.variants],tiers:{...meta.tiers},beheersingsVariatie:meta.beheersingsVariatie,runtimeStatus:'not_activated'}]));

export function generate({skillId,tier=1,seed=1,variant}={}){
 const m=modules[skillId];
 if(!m||!Number.isInteger(tier)||tier<1||tier>5||!Number.isInteger(seed))throw Error('Ongeldige opgaveparameters');
 const v=variant??m.meta.variants[(seed>>>0)%m.meta.variants.length];
 if(!m.meta.variants.includes(v))throw Error('Onbekende variant');
 const raw=m.make(tier,v,seededRandom(seed));
 return maakOpgave(m.meta,{tier,variant:v,seed},{...raw,family:m.familie(raw),fase38:m.fase38(raw)});
}
// Uitleg na het antwoorden; bewust niet in de opgave, zodat publicQuestion() het antwoord niet meestuurt.
export function explain(q){return modules[q.skillId].explain(q);}
export const foutpatronen=Object.assign({},...Object.values(modules).map(m=>m.foutpatronen));
