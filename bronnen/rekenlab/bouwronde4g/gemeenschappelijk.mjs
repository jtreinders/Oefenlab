// Gebruik bestaande exacte kern, RNG en centrale corrector; geen nieuwe engine.
export {R,add,sub,mul,div,show,text,pick,choiceTask,numericTask} from '../bouwronde4e/gemeenschappelijk.mjs';
import {show} from '../bouwronde4e/gemeenschappelijk.mjs';
export const dimensions=['lengte','massa','inhoud'];
export const units={lengte:'mm',massa:'g',inhoud:'ml'};
export function sequence(prompt,values,unit,hints,explanation){
 return {prompt,instruction:`Vul de getallen in de gevraagde volgorde in, gescheiden door ;. De vaste eenheid is ${unit}. Gelijkwaardige breuken mogen.`,presentation:'text',data:{unit},answer:{kind:'sequence',values:values.map(x=>typeof x==='string'?x:show(x)),explanation},hints,hint:hints[0],patterns:[]};
}
export function attach(q,action,extra={}){return {...q,action,...extra};}
