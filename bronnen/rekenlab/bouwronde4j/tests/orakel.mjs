// Onafhankelijk van makerrekenkunde en privéantwoorden; alleen openbare gegevens.
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){const t=b;b=a%b;a=t;}return a;};
const fmt=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d;}const g=gcd(n,d);return `${n/g}/${d/g}`;};
const lcm=(a,b)=>a*b/gcd(a,b);
export function solve(q){
 const d=q.data,out={};
 if(q.skillId==='rk.g.012'){
  for(const [key,value]of [['honderden',Math.floor(d.a/100)*100],['tientallen',Math.floor(d.a/10)%10*10],['eenheden',d.a%10]])if(q.fields.some(f=>f.id===key))out[key]=String(value*d.b);
  out.uitkomst=String(d.a*d.b);
 }else if(q.skillId==='rk.g.014'){
  if('first' in d)out.tussen=String(d.operation==='-'?d.first-d.offset:d.first+d.offset);
  const total='first' in d?Number(out.tussen):d.total;out.uitkomst=String(total/d.divisor);if(q.fields.some(f=>f.id==='terug'))out.terug=String(total);
 }else if(q.skillId==='rk.g.022'){
  for(const divisor of d.divisors){const quotient=Math.floor(d.n/divisor),rest=d.n-quotient*divisor;
   if(q.variant==='deelbaar'){out['rest'+divisor]=String(rest);out['keuze'+divisor]=rest===0?'ja':'nee';}
   else out['veelvoud'+divisor]=String((quotient+(rest?1:0))*divisor);
  }
 }else if(q.skillId==='rk.g.023'){
  const numbers=d.numbers.map(BigInt);out.uitkomst=String(numbers.reduce(d.operation==='gcd'?gcd:lcm));
 }else if(q.skillId==='rk.g.026'){
  const n=BigInt(d.n),den=BigInt(d.d);
  if(q.variant==='naar-breuk')out.uitkomst=`${n}/${den}`;
  else{out.teken=n<0n?'-1':'1';out.gehelen=String(abs(n)/den);out.rest=fmt(abs(n)%den,den);}
 }else if(q.skillId==='rk.g.033'){
  out.uitkomst=fmt(BigInt(d.an)*BigInt(d.count+d.extra),BigInt(d.ad));if(d.extra)out.aantal=String(d.count+d.extra);
 }else if(q.skillId==='rk.g.034'){
  out.uitkomst=fmt(BigInt(d.an)*BigInt(d.bn),BigInt(d.ad)*BigInt(d.bd));if(q.variant==='ontleden'){out.tellerproduct=String(d.an*d.bn);out.noemerproduct=String(d.ad*d.bd);}
 }else if(q.skillId==='rk.g.035'){
  out.uitkomst=fmt(BigInt(d.an)*BigInt(d.bd),BigInt(d.ad)*BigInt(d.bn));if(q.variant==='omkeerfactor')out.factor=fmt(BigInt(d.bd),BigInt(d.bn));
 }else throw Error('Geen orakel voor ID');
 return out;
}
