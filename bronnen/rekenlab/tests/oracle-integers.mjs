// Onafhankelijk orakel: geen productgenerator/rekenhelper of antwoordmodel importeren.
export function integerOracle(q){
 const d=q.data,id=q.skillId;
 if(id==='rk.g.003'){
  if(d.parts)return String(d.parts.reduce((n,p)=>n+p.count*10**p.place,0));
  const digits=String(d.n).split('').reverse();
  if(d.powers)return d.powers.map(k=>String(Number(digits[k]||0)*10**k)).join(';');
  return String(Number(digits[d.place]||0)*10**d.place);
 }
 if(id==='rk.g.004'){
  if(d.shown){const sorted=[...d.shown].sort((x,y)=>x-y);return (d.ascending?sorted:sorted.reverse()).join(';');}
  return d.a<d.b?'<':d.a>d.b?'>':'=';
 }
 if(id==='rk.g.006'){
  const {n,unit:k}=d;let lower=n-n%k;return String(n-lower<k/2?lower:lower+k);
 }
 if(id.startsWith('rk.g.00')){
  if(d.operation==='add')return String(d.left===null?d.total-d.right:d.right===null?d.total-d.left:d.left+d.right);
  return String(d.left===null?d.total+d.right:d.right===null?d.left-d.total:d.left-d.right);
 }
 throw Error('Onbekende integeroracle: '+id);
}
