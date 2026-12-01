export const orakels={
 'rk.g.017':({prompt,variant})=>{
  const [a,b]=prompt.match(/\d+/g).map(Number);
  return {uitkomst:variant==='rest'?a%b:variant==='capaciteit'?Math.ceil(a/b):Math.floor(a/b)};
 },
 'rk.b.002':({prompt,variant,visual})=>{
  const rows=visual.tafels[0].rows;
  if(variant==='verschil'){
   const [a,b]=rows.filter(([dag])=>prompt.includes(dag)).map(([,n])=>n);
   return {aantal:Math.abs(a-b)};
  }
  rows.sort((a,b)=>a[1]-b[1]);
  const [dag,aantal]=variant==='minimum'?rows[0]:rows.at(-1);
  return {dag,aantal};
 },
 'rk.b.008':({prompt})=>{
  const [,a,stap,teken,b,x]=prompt.match(/y = ([\d,]+) × x(²?) ([+−]) (\d+)\. Wat is y bij x = (-?\d+)/);
  return {waarde:Number(a.replace(',','.'))*Number(x)**(stap?2:1)+(teken==='+'?1:-1)*Number(b)};
 },
 'rk.b.009':({prompt,variant,visual})=>{
  const [[x1,y1],[x2,y2]]=variant==='tabel'?visual.tafels[0].rows
   : [...prompt.matchAll(/(\d+) uur betaal je (\d+)/g)].map(([,x,y])=>[Number(x),Number(y)]);
  const a=(y2-y1)/(x2-x1);
  return {a,b:y1-a*x1};
 },
};
