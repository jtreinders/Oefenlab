const decimaal = getal => Number(getal.replace(',','.'));
const centen = getal => Math.round(decimaal(getal)*100);
export const orakels = {
 'rk.g.047': ({prompt,variant})=>{
  const [,grondtal,macht]=prompt.match(/(\d+)\^\((-?\d+)\)/)??[];
  if(variant==='waarde') return {antwoord:Number(macht)<0
   ? `1/${Number(grondtal)**-Number(macht)}` : Number(grondtal)**Number(macht)};
  const [,basis,waarde,noemer]=prompt.match(/(\d+)\^\? = (\d+)(?:\/(\d+))?/);
  const x = noemer ? Number(waarde)/Number(noemer) : Number(waarde);
  return {antwoord:Math.round(Math.log(x)/Math.log(Number(basis)))};
 },
 'rk.g.048': ({prompt,variant})=>{
  const getal=Number(prompt.match(/√(\d+)/)[1]);
  const wortel=Math.sqrt(getal);
  return variant==='hoofdwortel'?{wortel}:{onder:Math.floor(wortel),boven:Math.ceil(wortel)};
 },
 'rk.g.049': ({prompt})=>{
  const [,coefficient,woord,exponent]=prompt.match(/Schrijf ([\d,]+) (?:(miljard|miljoen)|× 10\^\((-?\d+)\))/);
  const e=woord==='miljard'?9:woord==='miljoen'?6:Number(exponent);
  return {waarde:(decimaal(coefficient)*10**e).toFixed(e<0?Math.abs(e)+2:0)};
 },
 'rk.v.021': ({prompt,variant})=>{
  const [,teller,noemer='1',maat]=prompt.match(/met (\d+)(?:\/(\d+))?\. De oorspronkelijke \w+ is (\d+)/);
  const dimensie=variant==='oppervlakte'?2:3;
  const n=Number(teller)**dimensie,d=Number(noemer)**dimensie;
  return {factor:`${n}/${d}`,maat:Number(maat)*n/d};
 },
 'rk.v.026': ({prompt,variant})=>{
  const [,koers,vreemd,bedrag,invoer]=prompt.match(/1 euro = ([\d,]+) (Britse ponden|Amerikaanse dollars)\. Je wisselt ([\d,]+) (euro|\w+ \w+)/);
  const kosten=variant==='vaste-kosten'?centen(prompt.match(/kost ([\d,]+) euro/)[1]):0;
  const saldo=invoer===vreemd?100*centen(bedrag)/centen(koers)-kosten
   :(centen(bedrag)-kosten)*centen(koers)/100;
  return {bedrag:`${saldo}/100`};
 },
};
