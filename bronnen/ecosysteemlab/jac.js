global.ECO_DATA=require('./data.js');const E=require('./engine.js');
const cfg=JSON.parse(process.argv[3]||'{}'); Object.assign(E.CFG,cfg);
const m=E.design(ECO_DATA[process.argv[2]||'bos']); const P=m.P,n=m.n,S=E.CFG.sat;
function rhs(B){const d=new Array(n).fill(0);
 for(let i=0;i<n;i++){const p=P[i];
  if(p.prod){d[i]+=p.r*B[i]*(1-B[i]/p.K)-p.m*B[i];continue;}
  let F=0;p.diet.forEach(q=>F+=q.w*B[q.j]);const sat=F/(F+p.H);const want=p.cmax*B[i]*sat;
  p.diet.forEach(q=>{const c=want*q.w*B[q.j]/F;d[q.j]-=c;d[i]+=p.e*c;});
  const ratio=sat/S;const hm=1+1.5*Math.min(1,Math.max(0,(0.6-ratio)/0.6));
  d[i]-=(p.mLin*hm+p.q*B[i])*B[i];}
 return d;}
const B0=P.map(p=>p.B0);const r0=rhs(B0);
const J=[];for(let i=0;i<n;i++){J.push([]);}
for(let j=0;j<n;j++){const B=B0.slice();const h=1e-6*B0[j];B[j]+=h;const r=rhs(B);for(let i=0;i<n;i++)J[i][j]=(r[i]-r0[i])/h;}
console.log(JSON.stringify({J,B:B0,ids:P.map(p=>p.id),res:Math.max(...r0.map((x,i)=>Math.abs(x)/B0[i]))}));
