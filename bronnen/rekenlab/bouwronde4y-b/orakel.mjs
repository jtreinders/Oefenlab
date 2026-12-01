const xs=prompt=>[...prompt.matchAll(/x = (-?\d+)/g)].map(([,x])=>Number(x));
const yOp=(punten,x)=>punten.find(punt=>punt.x===x).y;
export const orakels={
 'rk.b.011':({prompt,variant,visual:{punten}})=>{
  const [a,b]=xs(prompt);
  if(variant==='y-aflezen')return {waarde:yOp(punten,a)};
  const ys=punten.filter(punt=>punt.x>=a&&punt.x<=b).map(punt=>punt.y);
  return {waarde:prompt.includes('kleinste')?Math.min(...ys):Math.max(...ys)};
 },
 'rk.b.012':({prompt,variant,visual:{punten}})=>{
  if(variant==='richting'){
   const [a,b]=xs(prompt);
   const teken=Math.sign(yOp(punten,b)-yOp(punten,a));
   return {verloop:['Daalt','Blijft gelijk','Stijgt'][teken+1]};
  }
  const hoogste=Math.max(...punten.map(punt=>punt.y));
  const [a,b]=punten.filter(punt=>punt.y===hoogste);
  return {periode:b.x-a.x};
 },
 'rk.b.013':({prompt,variant,visual:{punten}})=>{
  const [a,b]=xs(prompt);
  const verschil=yOp(punten,b)-yOp(punten,a);
  return variant==='verschil'?{verschil}:{verschil,gemiddeld:`${verschil}/${b-a}`};
 },
};
