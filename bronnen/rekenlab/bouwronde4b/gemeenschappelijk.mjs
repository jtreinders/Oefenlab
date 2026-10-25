import {rational,parse,text,equal} from '../../../site/wiskunde/rekenlab/rational.mjs';
export {rational,parse,text};
export {meerkeuze} from '../bouwronde2a/gemeenschappelijk.mjs';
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
