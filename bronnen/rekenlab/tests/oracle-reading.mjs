// Alleen zichtbare opgavegegevens; geen generator, antwoordmodel of productrekenhulp.
import {leesNaam} from '../getalbegrip/tests/orakel.mjs';
export function readingOracle(q){
 if(q.skillId==='rk.g.002'){
  if(q.data.words)return String(leesNaam(q.data.words));
  const choices=q.data.options.filter(o=>leesNaam(o.label)===q.data.n);if(choices.length!==1)throw Error('Niet één juiste naam');return choices[0].value;
 }
 const {labels,marker,task}=q.data,known=Object.entries(labels).filter(([,v])=>v!=='?').map(([i,v])=>[+i,v]);
 const [[i1,n1],[i2,n2]]=known,step=(n2-n1)/(i2-i1);if(!Number.isInteger(step)||step<=0)throw Error('Ongeldige schaal');
 if(task==='step')return String(step);
 const k=task==='mark'?marker:+Object.entries(labels).find(([,v])=>v==='?')[0];return String(n1+(k-i1)*step);
}
