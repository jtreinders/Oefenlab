// Ontwerpgeneratoren getalbegrip rk.g.002–rk.g.006.
// NIET geactiveerd: dit bestand wordt door de app, skills.mjs en de engine niet geladen.
// Uitvoer heeft dezelfde vorm als generate() in site/wiskunde/rekenlab/generators.mjs,
// zodat check() en publicQuestion() ongewijzigd bruikbaar zijn.
import {seededRandom,maakOpgave,generatorId,generatorVersion,status} from './gemeenschappelijk.mjs';
import * as g002 from './rk-g-002-lezen-schrijven.mjs';
import * as g003 from './rk-g-003-plaatswaarde.mjs';
import * as g004 from './rk-g-004-vergelijken-ordenen.mjs';
import * as g005 from './rk-g-005-getallenlijn.mjs';
import * as g006 from './rk-g-006-afronden.mjs';

const modules=Object.fromEntries([g002,g003,g004,g005,g006].map(m=>[m.meta.id,m]));
export {generatorId,generatorVersion,status};
export const skills=Object.fromEntries(Object.values(modules).map(({meta})=>[meta.id,{id:meta.id,label:meta.label,prerequisites:meta.prerequisites,variants:[...meta.variants],tiers:{...meta.tiers},runtimeStatus:'not_activated'}]));

export function generate({skillId,tier=1,seed=1,variant}={}){
 const m=modules[skillId];
 if(!m||!Number.isInteger(tier)||tier<1||tier>5||!Number.isInteger(seed))throw Error('Ongeldige opgaveparameters');
 const v=variant??m.meta.variants[(seed>>>0)%m.meta.variants.length];
 if(!m.meta.variants.includes(v))throw Error('Onbekende variant');
 return maakOpgave(m.meta,{tier,variant:v,seed},m.make(tier,v,seededRandom(seed)));
}
// Uitgewerkte uitleg na het antwoorden. Staat bewust niet in de opgave zelf,
// zodat publicQuestion() het antwoord niet meestuurt.
export function explain(q){return modules[q.skillId].explain(q);}
export const foutpatronen=Object.assign({},...Object.values(modules).map(m=>m.foutpatronen));
