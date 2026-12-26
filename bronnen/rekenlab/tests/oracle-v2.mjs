// Onafhankelijke testrekenkunde: geen product-rational of interne antwoordwaarden.
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const norm=([a,b])=>{if(b<0n){a=-a;b=-b;}const g=gcd(a,b)||1n;return [a/g,b/g];};
export function f(value){const s=String(value).replace(',','.');if(s.includes('/'))return norm(s.split('/').map(BigInt));if(s.includes('.')){const places=s.length-s.indexOf('.')-1;return norm([BigInt(s.replace('.','')),10n**BigInt(places)]);}return [BigInt(s),1n];}
const op=(a,b,sign)=>norm(sign==='+'?[a[0]*b[1]+b[0]*a[1],a[1]*b[1]]:sign==='-'?[a[0]*b[1]-b[0]*a[1],a[1]*b[1]]:sign==='*'?[a[0]*b[0],a[1]*b[1]]:[a[0]*b[1],a[1]*b[0]]);
export const str=a=>a[1]===1n?String(a[0]):a.join('/');
export const compare=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
export function expression(source){
 const tokens=source.replace(/×/g,'*').replace(/:/g,'/').replace(/−/g,'-').match(/\d+(?:\.\d+)?|[()+*/-]/g);let i=0;
 function atom(){if(tokens[i]==='('){i++;const a=sum();if(tokens[i++]!==')')throw Error('Haakje');return a;}return f(tokens[i++]);}
 function product(){let a=atom();while(['*','/'].includes(tokens[i])){const sign=tokens[i++];a=op(a,atom(),sign);}return a;}
 function sum(){let a=product();while(['+','-'].includes(tokens[i])){const sign=tokens[i++];a=op(a,product(),sign);}return a;}
 const a=sum();if(i!==tokens.length)throw Error('Resttokens');return str(a);
}
export function formula(q){const match=/y = (-?\d+(?:\.\d+)?) × x ([+−]) (\d+)/.exec(q.prompt);if(!match)throw Error(q.prompt);return {m:f(match[1]),b:f((match[2]==='−'?'-':'')+match[3])};}
export function oracle(q){
 const id=q.skillId,d=q.data,v=q.variant;
 if(id==='a.mul')return String(d.a*d.b);
 if(id==='a.divide'||id==='a.missing')return String(d.product/d.a);
 if(id==='a.remainder'){const whole=Math.floor(d.n/d.divisor),rest=d.n-whole*d.divisor;return d.task==='quotient-remainder'?`${whole} rest ${rest}`:String(d.task==='containers'?Math.ceil(d.n/d.divisor):rest);}
 if(id==='a.context')return String(d.task==='remaining-total'?d.a*d.b-d.extra:d.task==='divide-after-removal'?(d.total-d.extra)/d.a:d.task==='total'?d.a*d.b:d.a*d.b/d.a);
 if(id==='a.order')return expression(d.expression);
 if(id==='b.recognize')return str(f(`${d.n}/${d.d}`));
 if(id==='b.simplify'){
  const reduced=f(`${d.n}/${d.d}`),breuk=reduced.join('/');
  if(!d.fields?.some(field=>field.id==='deler'))return breuk;
  const keuze=d.fields.find(field=>field.id==='voorstel');
  const voorstel=keuze?keuze.options.find(option=>compare(f(option),reduced)===0):q.prompt.match(/ als (\d+\/\d+)/)[1];
  return {breuk,deler:String(gcd(...voorstel.split('/').map(BigInt))),...(keuze?{voorstel}:{})};
 }
 if(id==='b.equivalent')return d.task==='missing-numerator'?String(d.n*d.k):d.task==='missing-denominator'?String(d.d*d.k):`${d.n*d.k}/${d.d*d.k}`;
 if(id==='b.compare'){const c=d.n*d.d2-d.n2*d.d;return c<0?'<':c>0?'>':'=';}
 if(id==='b.order'){const ordered=d.shown.map(f).sort(compare);if(v==='descending')ordered.reverse();return ordered.map(str).join(';');}
 if(id==='b.add'||id==='b.subtract')return str(op(f(d.left),f(d.right),id==='b.add'?'+':'-'));
 if(id==='b.quantity')return str(op(op(f(d.amount),f(d.d),'/'),f(d.n),'*'));
 if(id==='c.read')return String(d.task==='value'?d.ys[d.index]:d.task==='difference'?d.ys[d.index+1]-d.ys[d.index]:d.xs[d.ys.indexOf(d.task==='min-x'?Math.min(...d.ys):Math.max(...d.ys))]);
 if(id==='c.fill'){
  const known=d.ys.flatMap((y,i)=>y===null?[]:[{x:f(d.xs[i]),y:f(y)}]);
  const slope=op(op(known[1].y,known[0].y,'-'),op(known[1].x,known[0].x,'-'),'/');
  return str(op(known[0].y,op(slope,op(f(d.xs[d.missing]),known[0].x,'-'),'*'),'+'));
 }
 if(id==='c.point')return [...q.prompt.matchAll(/\((-?[\d.]+); (-?[\d.]+)\)/g)].map(m=>({x:Number(m[1]),y:Number(m[2])}));
 if(id==='c.formula'||id==='c.graph'){
  const {m,b}=formula(q),values=d.xs.map(x=>str(op(op(m,f(x),'*'),b,'+')));
  if(id==='c.formula')return values;
  const points=d.xs.map((x,i)=>{const y=f(values[i]);return {x,y:Number(y[0])/Number(y[1])};});
  return {values,points,line:[points[0],points.at(-1)],scale:{...d.bounds,xStep:1,yStep:2}};
 }
 if(id==='c.interpret')return d.task==='direction'?(d.shown.at(-1).y>d.shown[0].y?'stijgt':'daalt'):String(d.task==='value'?d.shown[d.index].y:d.shown[d.end].y-d.shown[d.index].y);
 throw Error(id);
}
