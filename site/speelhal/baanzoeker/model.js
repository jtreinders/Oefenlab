/** Dimensionless playfield. Clear of planet surfaces, a = -mu r / |r|^3; velocity Verlet at 120 Hz. */
export const W=720, H=440, DT=1/120, MAX_T=13, MIN=65, MAX=225;
export const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,n));
export const make=(l,deg,v)=>{
 const a=deg*Math.PI/180;
 return {x:l.start[0],y:l.start[1],vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,got:l.rings.map(()=>false),result:''};
};
export function accel(l,x,y){
 let ax=0,ay=0;
 for(const p of l.planets){
  const dx=p.x-x,dy=p.y-y,rr=Math.max(dx*dx+dy*dy,p.r*p.r),g=p.mu/(rr*Math.sqrt(rr));
  ax+=dx*g;ay+=dy*g;
 }
 return [ax,ay];
}
const radius=(o,x,y,r=o.r)=>((x-o.x)**2+(y-o.y)**2)<=r*r;
export function step(l,s){
 if(s.result)return s;
 const [ax,ay]=accel(l,s.x,s.y);
 s.x+=s.vx*DT+.5*ax*DT*DT;s.y+=s.vy*DT+.5*ay*DT*DT;s.t+=DT;
 const [bx,by]=accel(l,s.x,s.y);s.vx+=(ax+bx)*DT*.5;s.vy+=(ay+by)*DT*.5;
 if(l.planets.some(p=>radius(p,s.x,s.y,p.r+4)))s.result='planeet';
 else if(s.x< -6||s.y< -6||s.x>W+6||s.y>H+6)s.result='ruimte';
 else if(s.t>=MAX_T)s.result='tijd';
 else{
  l.rings.forEach((g,i)=>{if(!s.got[i]&&radius(g,s.x,s.y))s.got[i]=true;});
  if(radius(l.goal,s.x,s.y))s.result=s.got.every(Boolean)?'gelukt':'ringen';
 }
 return s;
}
export function trace(l,deg,v,count=Math.ceil(MAX_T/DT),stride=6){
 const s=make(l,deg,v), path=[[s.x,s.y]];
 for(let i=0;i<count&&!s.result;i++){step(l,s);if(i%stride===0||s.result)path.push([s.x,s.y]);}
 return {path,state:s};
}
