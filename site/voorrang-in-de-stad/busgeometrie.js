// Gedeeld scharnier voor beeld en botsingsvakken. Illustratief 18 m lagevloermodel.
export const GELEED=Object.freeze({lengte:18,breedte:2.55,scharnier:10.15,voor:10.15,achter:7.85,balg:.35});
export const busHoofdweg=w=>w?.t==='RB'&&w.f>=3&&w.f<=5&&w.w>=6.8&&w.au&&!w.e;
const hoek=(y,x)=>Math.atan2(y,x);
const norm=h=>Math.atan2(Math.sin(h),Math.cos(h));
export function busHouding(a,k,b){
 const hf=hoek(a.y-k.y,a.x-k.x),ha=hoek(k.y-b.y,k.x-b.x);
 return{x:k.x,y:k.y,z:k.z,voor:hf,achter:ha,knik:norm(ha-hf),pVoor:hoek(a.z-k.z,Math.hypot(a.x-k.x,a.y-k.y)),pAchter:hoek(k.z-b.z,Math.hypot(k.x-b.x,k.y-b.y))};
}
export function busVakken(H){
 const vak=(h,l,richting)=>{const C=Math.cos(h),S=Math.sin(h),r=GELEED.breedte/2,L=l/2,cx=H.x+richting*L*C,cy=H.y+richting*L*S;
 return {cx,cy,h,l:L,b:r,poly:[[L,r],[L,-r],[-L,-r],[-L,r]].map(([x,y])=>[cx+x*C-y*S,cy+x*S+y*C])};};
 return[vak(H.voor,GELEED.voor,1),vak(H.achter,GELEED.achter,-1)];
}
export function dichtBijBus(H,x,y,r){return busVakken(H).some(v=>{const dx=x-v.cx,dy=y-v.cy,C=Math.cos(v.h),S=Math.sin(v.h);return Math.abs(dx*C+dy*S)<=v.l+r&&Math.abs(-dx*S+dy*C)<=v.b+r;});}
export function balgPunten(knik,ringen=9,helling=0){
 const omtrek=[[-1.10,.58],[-1.23,.74],[-1.23,2.77],[-1.08,2.94],[1.08,2.94],[1.23,2.77],[1.23,.74],[1.10,.58]],q=[],L=GELEED.balg,ca=Math.cos(knik),sa=Math.sin(knik);
 for(let i=0;i<ringen;i++){const t=i/(ringen-1),h=knik*t,p=helling*t,ridge=i===0||i===ringen-1?1:i%2?.94:1.02;
 const cx=(1-t)*L-t*L*ca,cz=t*L*sa,cy=-t*L*Math.sin(helling);
 for(const[z,y]of omtrek){const zz=z*ridge,yy=1.76+(y-1.76)*ridge,xx=-Math.sin(p)*(yy-1.76);q.push(cx+Math.cos(h)*xx+Math.sin(h)*zz,cy+Math.cos(p)*(yy-1.76)+1.76,cz+Math.cos(h)*zz-Math.sin(h)*xx);}}
 return q;
}
