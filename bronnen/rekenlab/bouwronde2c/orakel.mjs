// Alleen zichtbare taakgegevens; BigInt-orakels uit beide makersuites.
import {orakel,F,lees,verschil,deel,str} from '../bouwronde2a/tests/orakel.mjs';
import {read} from '../bouwronde2b/tests/orakel.mjs';
export function oracle(q){
 if(['rk.g.040','rk.g.041','rk.g.043'].includes(q.skillId)){
  const [n,d]=F(...read(q.prompt).answer);
  if(q.skillId==='rk.g.043'&&['to-decimal','approximate'].includes(q.variant)){
   const decimal=String(Number(n)/Number(d));
   return decimal.includes('.')?decimal:decimal+',0';
  }
  return `${n}/${d}`;
 }
 if(q.data.task==='place'&&!q.data.options){
  const [[i,a],[j,b]]=Object.entries(q.data.labels).map(([i,v])=>[BigInt(i),lees(v)]);
  const goal=lees(/Plaats ([\d,]+)/.exec(q.prompt)[1]);
  const step=deel(verschil(b,a),[j-i,1n]);
  return String(i+BigInt(str(deel(verschil(goal,a),step))));
 }
 return orakel(q);
}
