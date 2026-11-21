// Wiskunde van waterstofachtige orbitalen voor het 3D-beeld van het Orbitallab. Geen DOM, geen three.js.
// Atomaire eenheden: a₀ = 1, Z = 1. Tests: node --test bronnen/tests/orbitallab.test.mjs

// Reële bolfuncties (hoekdeel), onnormeerd, in chemische assen x, y, z (z omhoog).
// Reële orbitalen zijn combinaties van complexe toestanden met +mₗ en −mₗ; alleen mₗ = 0 is zelf reëel.
export const REEEL={
  0:[{naam:'',f:()=>1,ml:'0'}],
  1:[{naam:'x',f:(x,y,z)=>x,ml:'±1'},{naam:'y',f:(x,y,z)=>y,ml:'±1'},{naam:'z',f:(x,y,z)=>z,ml:'0'}],
  2:[{naam:'xy',f:(x,y,z)=>x*y,ml:'±2'},{naam:'xz',f:(x,y,z)=>x*z,ml:'±1'},{naam:'yz',f:(x,y,z)=>y*z,ml:'±1'},
     {naam:'x²−y²',f:(x,y,z)=>x*x-y*y,ml:'±2'},{naam:'z²',f:(x,y,z)=>3*z*z-1,ml:'0'}],
  3:[{naam:'z³',f:(x,y,z)=>z*(5*z*z-3),ml:'0'},{naam:'xz²',f:(x,y,z)=>x*(5*z*z-1),ml:'±1'},{naam:'yz²',f:(x,y,z)=>y*(5*z*z-1),ml:'±1'},
     {naam:'xyz',f:(x,y,z)=>x*y*z,ml:'±2'},{naam:'z(x²−y²)',f:(x,y,z)=>z*(x*x-y*y),ml:'±2'},
     {naam:'x(x²−3y²)',f:(x,y,z)=>x*(x*x-3*y*y),ml:'±3'},{naam:'y(3x²−y²)',f:(x,y,z)=>y*(3*x*x-y*y),ml:'±3'}]
};
const MAX={};
/** Hoekdeel, geschaald zodat de grootste |Y| op de bol 1 is. (x, y, z) is een eenheidsvector. */
export function hoek(l,i,x,y,z){
  const o=REEEL[l][i],k=l+','+i;
  if(MAX[k]===undefined){let m=0;const n=6000;
    for(let j=0;j<n;j++){const zz=1-2*(j+.5)/n,r=Math.sqrt(1-zz*zz),f=j*2.399963;m=Math.max(m,Math.abs(o.f(r*Math.cos(f),r*Math.sin(f),zz)));}MAX[k]=m;}
  return o.f(x,y,z)/MAX[k];
}

/** Gegeneraliseerde Laguerre-polynoom L_k^α(x). */
export function laguerre(k,a,x){
  if(k===0)return 1;let p0=1,p1=1+a-x;
  for(let j=1;j<k;j++){const p2=((2*j+1+a-x)*p1-(j+a)*p0)/(j+1);p0=p1;p1=p2;}
  return p1;
}
/** Radiale functie R_nl(r) van waterstof (onnormeerd; het teken klopt). */
export function radiaal(n,l,r){const rho=2*r/n;return Math.pow(rho,l)*Math.exp(-rho/2)*laguerre(n-l-1,2*l+1,rho);}
export const rMax=n=>6*n*n+12;

/** Radiale kansverdeling P(r) = r²R² op een rooster, genormeerd (∫P dr = 1). */
const TAB={};
export function radialeVerdeling(n,l,stappen=4000){
  const k=n+','+l;if(TAB[k])return TAB[k];
  const R=rMax(n),dr=R/stappen,r=[],p=[];
  for(let i=0;i<=stappen;i++){const x=i*dr,v=radiaal(n,l,x);r.push(x);p.push(x*x*v*v);}
  let som=0;const cdf=[0];for(let i=1;i<=stappen;i++){som+=(p[i]+p[i-1])/2*dr;cdf.push(som);}
  for(let i=0;i<=stappen;i++){p[i]/=som;cdf[i]/=som;}
  return TAB[k]={r,p,cdf,dr};
}
/** Straal waarbinnen een fractie f van de kans ligt. */
export function straalVoor(n,l,f){const t=radialeVerdeling(n,l);const i=t.cdf.findIndex(c=>c>=f);return t.r[i];}
/** Trek een afstand r volgens P(r) (inverse verdelingsfunctie). */
export function trekR(n,l,u=Math.random()){
  const t=radialeVerdeling(n,l);let lo=0,hi=t.cdf.length-1;
  while(hi-lo>1){const m=(lo+hi)>>1;if(t.cdf[m]<u)lo=m;else hi=m;}
  const f=(u-t.cdf[lo])/((t.cdf[hi]-t.cdf[lo])||1);return t.r[lo]+f*t.dr;
}
/** Aantal radiale knopen (tekenwisselingen van R tussen 0 en rMax). */
export function radialeKnopen(n,l){
  let k=0,vorig=null;const R=rMax(n);
  for(let i=1;i<=20000;i++){const v=radiaal(n,l,i*R/20000);if(Math.abs(v)<1e-12)continue;const s=Math.sign(v);if(vorig!==null&&s!==vorig)k++;vorig=s;}
  return k;
}
/**
 * Trek één punt uit |ψ|² = R(r)² · Y(θ,φ)². Richting: verwerpingsmethode met kans Y²; afstand: P(r).
 * Geeft {x, y, z, teken} in a₀ (chemische assen); teken = teken van ψ (fase).
 */
export function trekPunt(n,l,i,rnd=Math.random){
  let x,y,z,v;
  do{z=rnd()*2-1;const f=rnd()*2*Math.PI,s=Math.sqrt(1-z*z);x=s*Math.cos(f);y=s*Math.sin(f);v=hoek(l,i,x,y,z);}while(rnd()>v*v);
  const r=trekR(n,l,rnd());
  return {x:x*r,y:y*r,z:z*r,teken:Math.sign(v*radiaal(n,l,r))||1};
}

/** Vlak voor de doorsnede: de as loodrecht op het vlak met de meeste kans (kleinste ⟨as²⟩ onder Y²). */
export function snedeAs(l,i){
  const m={x:0,y:0,z:0};const n=4000;
  for(let j=0;j<n;j++){const z=1-2*(j+.5)/n,r=Math.sqrt(1-z*z),f=j*2.399963,x=r*Math.cos(f),y=r*Math.sin(f),w=hoek(l,i,x,y,z)**2;m.x+=w*x*x;m.y+=w*y*y;m.z+=w*z*z;}
  // bij gelijke waarden: liefst het xz-vlak (z omhoog), dan yz, dan xy
  return ['y','x','z'].reduce((b,a)=>m[a]<m[b]-1e-6*n?a:b,'y');
}
export const VLAK={x:'yz',y:'xz',z:'xy'};
