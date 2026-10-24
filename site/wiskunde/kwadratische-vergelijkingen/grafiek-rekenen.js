/* Pure grafiekwiskunde. Rationale invoer en discriminant exact met BigInt. */
(function(root){
'use strict';
const S=typeof module!=='undefined'&&module.exports?require('./tussenstappen.js'):root.KwadratischeStappen;
function rat(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error('Delen door nul.');if(d<0n){n=-n;d=-d;}let a=n<0n?-n:n,b=d;while(b)[a,b]=[b,a%b];return [n/(a||1n),d/(a||1n)];}
const add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]);
const div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]);
const num=r=>Number(r[0])/Number(r[1]);
const text=r=>r[1]===1n?String(r[0]):r[0]+'/'+r[1];
function decimals(s){
 return s.replace(/\d+(?:[.,]\d+)?(?:[eE][+\-]?\d+)?/g,t=>{
  const [base,exp='0']=t.replace(',','.').toLowerCase().split('e'),parts=base.split('.'),power=Number(exp)-(parts[1]?.length||0);
  if(!Number.isInteger(power)||Math.abs(power)>6)throw Error('Gebruik maximaal zes decimalen of een breuk.');
  const r=power>=0?rat(BigInt(parts.join(''))*10n**BigInt(power)):rat(BigInt(parts.join('')),10n**BigInt(-power));
  if(!Number.isSafeInteger(Number(r[0]))||!Number.isSafeInteger(Number(r[1])))throw Error('Deze invoer is te groot.');return r[1]===1n?String(r[0]):'('+text(r)+')';
 });
}
function rational(value){
 if(Array.isArray(value)){if(value.length!==2||!value.every(Number.isSafeInteger))throw Error('Ongeldige breuk.');return rat(...value);}
 if(typeof value!=='string'&&typeof value!=='number')throw Error('Vul een getal in.');
 const s=String(value).trim();if(!s||s.length>100||/[xX]/.test(s))throw Error('Vul een getal, decimaal getal of breuk in.');
 const p=S.polynomial(decimals(s));if(p[1][0]||p[2][0])throw Error('Hier hoort alleen een getal.');return rat(...p[0]);
}
function validate(r,name){const n=num(r);if(!Number.isFinite(n)||Math.abs(n)>1e6)throw Error('Vul geldige getallen van −1000000 tot 1000000 in.');if(name==='a'&&n!==0&&Math.abs(n)<1e-6)throw Error('Gebruik voor a nul of een absolute waarde van minstens 0,000001.');return r;}
function coefficients(a,b,c){return Object.fromEntries([['a',a],['b',b],['c',c]].map(([key,v])=>{const r=validate(rational(v),key);return [key,[Number(r[0]),Number(r[1])]];}));}
function parseFormula(input){
 if(typeof input!=='string'||input.length>180)throw Error('Gebruik een korte formule zoals y = 2x² − 4x − 6.');
 let s=input.trim().replace(/^(?:y|f\(x\))\s*=\s*/i,'');if(s.includes('='))throw Error('Schrijf y = een uitdrukking met x.');
 const p=S.polynomial(decimals(s));return coefficients(p[2],p[1],p[0]);
}
function formula(coef){
 const parts=[];for(const [key,v] of [['a','x²'],['b','x'],['c','']]){const r=rational(coef[key]),n=r[0];if(!n)continue;const abs=rat(n<0n?-n:n,r[1]),body=(abs[0]===abs[1]&&v?'':abs[1]===1n?String(abs[0]):'('+text(abs)+')')+v;parts.push((parts.length?(n<0n?' − ':' + '):(n<0n?'−':''))+body);}return 'y = '+(parts.join('')||'0');
}
function analyze(coef,level=0){
 const parsed=coefficients(coef.a,coef.b,coef.c),a=rational(parsed.a),b=rational(parsed.b),c=rational(parsed.c),k=validate(rational(level),'k');
 const A=num(a),B=num(b),C=num(c),K=num(k),shift=sub(c,k),D=sub(mul(b,b),mul(rat(4),mul(a,shift)));
 if(!a[0]){
  const all=!b[0]&&!shift[0],roots=b[0]?[num(div(neg(shift),b))]:[];
  return {a:A,b:B,c:C,level:K,coefficients:parsed,kind:b[0]?'lijn':'constant',direction:'rechte lijn',axis:null,vertex:null,count:all?Infinity:roots.length,intersections:roots.map(x=>({x,y:K})),discriminant:null,exact:{D:null,axis:null,vertex:null}};
 }
 const axis=div(neg(b),mul(rat(2),a)),vertex=sub(c,div(mul(b,b),mul(rat(4),a)));let roots=[];
 if(D[0]===0n)roots=[num(axis)];else if(D[0]>0n){const sqrt=Math.sqrt(num(D)),q=-.5*(B+(B>=0?sqrt:-sqrt));roots=[q/A,num(shift)/q].sort((x,y)=>x-y);}
 return {a:A,b:B,c:C,level:K,coefficients:parsed,kind:'parabool',direction:A>0?'omhoog':'omlaag',axis:num(axis),vertex:{x:num(axis),y:num(vertex)},count:roots.length,intersections:roots.map(x=>({x,y:K})),discriminant:num(D),exact:{D:text(D),axis:text(axis),vertex:text(vertex)}};
}
function value(info,x){return info.vertex?info.a*(x-info.axis)**2+info.vertex.y:info.b*x+info.c;}
function rootsAt(info,y){
 if(!info.vertex)return info.b?[(y-info.c)/info.b]:[];
 const ratio=(y-info.vertex.y)/info.a;if(ratio<0)return [];const d=Math.sqrt(ratio);return d?[info.axis-d,info.axis+d]:[info.axis];
}
function features(curves,level){const seen=new Set();return curves.flatMap(curve=>{const i=analyze(curve,level),zero=analyze(curve,0);return [...(i.vertex?[i.vertex]:[]),...zero.intersections,...i.intersections];}).filter(p=>{const key=p.x+':'+p.y;if(seen.has(key))return false;seen.add(key);return true;});}
function bounds(curves,level=0,origin=false){
 const list=curves.map(c=>analyze(c,level)),points=features(curves,level),xs=points.map(p=>p.x),ys=[0,num(rational(level)),...points.map(p=>p.y)];if(origin)xs.push(0);
 const vertical=Math.max(...ys)-Math.min(...ys);for(const info of list){if(info.vertex){const radius=Math.sqrt((vertical||1)/Math.abs(info.a));xs.push(info.axis-radius,info.axis+radius);}}
 if(!xs.length)xs.push(-5,5);
 let xmin=Math.min(...xs),xmax=Math.max(...xs),ymin=Math.min(...ys),ymax=Math.max(...ys);
 if(xmax===xmin){const scale=Math.max(1,ymax-ymin),span=Math.max(...list.map(i=>i.a?Math.sqrt(scale/Math.abs(i.a)):1),1e-6);xmin-=span;xmax+=span;}
 if(ymax===ymin){ymin-=1;ymax+=1;}
 const dx=Math.max((xmax-xmin)*.16,Math.max(Math.abs(xmin),Math.abs(xmax))*Number.EPSILON*32,1e-100),dy=Math.max((ymax-ymin)*.16,Math.max(Math.abs(ymin),Math.abs(ymax))*Number.EPSILON*32,1e-100);
 return {xmin:xmin-dx,xmax:xmax+dx,ymin:ymin-dy,ymax:ymax+dy};
}
function validView(v){return v&&['xmin','xmax','ymin','ymax'].every(k=>Number.isFinite(v[k]))&&v.xmax>v.xmin&&v.ymax>v.ymin;}
function zoom(view,factor){if(!validView(view)||!Number.isFinite(factor)||factor<=0)throw Error('Ongeldig zoomvenster.');const x=(view.xmin+view.xmax)/2,y=(view.ymin+view.ymax)/2,dx=(view.xmax-view.xmin)*factor/2,dy=(view.ymax-view.ymin)*factor/2;const next={xmin:x-dx,xmax:x+dx,ymin:y-dy,ymax:y+dy};return validView(next)&&Object.values(next).every(n=>Math.abs(n)<=1e24)&&dx>1e-100&&dy>1e-100&&dx>Math.abs(x)*Number.EPSILON*64&&dy>Math.abs(y)*Number.EPSILON*64?next:view;}
function ticks(min,max,target=6){const raw=(max-min)/target,power=10**Math.floor(Math.log10(raw)),unit=raw/power,step=(unit<=1.5?1:unit<=3?2:unit<=7?5:10)*power;const out=[];for(let n=Math.ceil(min/step),i=0;i<30&&n*step<=max+step*1e-10;n++,i++)out.push(Object.is(n*step,-0)?0:n*step);return out;}
function fmt(n,digits=5){if(n===0)return '0';if(!Number.isFinite(n))return 'onbepaald';if(Math.abs(n)>=1e6||Math.abs(n)<1e-4)return n.toExponential(1).replace('.0e','e').replace('e+','e').replace('.',',');return Number(n.toPrecision(digits)).toLocaleString('nl-NL',{maximumFractionDigits:8,useGrouping:false});}
const api=Object.freeze({coefficients,parseFormula,formula,analyze,value,rootsAt,features,bounds,zoom,ticks,validView,fmt});if(typeof module!=='undefined'&&module.exports)module.exports=api;root.KwadratischeGrafiekRekenen=api;
})(globalThis);
