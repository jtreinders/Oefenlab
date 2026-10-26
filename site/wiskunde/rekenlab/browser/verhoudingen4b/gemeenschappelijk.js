// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {rational,parse,text,equal} from '../rational.js';
export {rational,parse,text};
export {meerkeuze} from '../kommagetallen/bouwronde2a/gemeenschappelijk.js';
export const mul=(a,b)=>rational(a.n*b.n,a.d*b.d);
export const div=(a,b)=>rational(a.n*b.d,a.d*b.n);
// Kandidaatfouten mogen geen juiste of onderling gelijkwaardige antwoorden zijn.
export function fouten(correct,items){
 const seen=new Set();
 return items.filter(m=>{
  const values=m.values||[m.value],key=values.map(x=>text(parse(x))).join(';');
  if(seen.has(key)||values.every((x,i)=>equal(parse(x),parse(correct[i]))))return false;
  seen.add(key);return true;
 });
}
export function numeriek(values,items,explanation){
 const multiple=values.length>1;
 const mistakes=fouten(values,items);
 return {answer:multiple?{kind:'sequence',values,misconceptions:mistakes,explanation}:{kind:'number',value:values[0],explanation},patterns:multiple?[]:mistakes};
}
