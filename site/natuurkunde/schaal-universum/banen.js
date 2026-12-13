// Posities in kpc, tijd in Gyr, massa's in 10¹² zonsmassa's.
const G = 4.4985e6;
const KM_S = 1.022712165;
const KLY = .306601394;
const softening = 24;
const add = (a,b) => a.map((v,i)=>v+b[i]);
const sub = (a,b) => a.map((v,i)=>v-b[i]);
const mul = (a,k) => a.map(v=>v*k);
const dot = (a,b) => a.reduce((sum,v,i)=>sum+v*b[i],0);
const norm = a => Math.hypot(...a);
const unit = a => mul(a,1/norm(a));
const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];

function forces(x,y,z, centers, skip, soft) {
  let ax=0, ay=0, az=0;
  for (let i=0;i<centers.length;i++) {
    if (i===skip) continue;
    const {p,m} = centers[i];
    const dx=p[0]-x, dy=p[1]-y, dz=p[2]-z;
    const f=G*m/(dx*dx+dy*dy+dz*dz+soft*soft)**1.5;
    ax+=f*dx; ay+=f*dy; az+=f*dz;
  }
  return [ax,ay,az];
}
function accelerations(centers,soft) {
  return centers.map(({p},i)=>forces(...p,centers,i,soft));
}
function moveCenters(centers,acc,dt,soft) {
  for (const [i,c] of centers.entries()) {
    c.v=add(c.v,mul(acc[i],dt/2));
    c.p=add(c.p,mul(c.v,dt));
  }
  const next=accelerations(centers,soft);
  for (const [i,c] of centers.entries()) c.v=add(c.v,mul(next[i],dt/2));
  return next;
}
export const namen = ['Melkweg','Andromeda (M31)','Driehoekstelsel (M33)','Grote Magelhaense Wolk'];
export const volgen = ['Melkweg','Andromeda (','Driehoek','Grote Magelhaense Wolk'];

export function berekenBanen(catalogus,tangent,metSatellieten=true) {
  const xyz = volgen.map(naam=>catalogus.stelsels.find(s=>s[0].startsWith(naam)).slice(1,4).map(n=>n*KLY));
  const ex=unit(sub(xyz[1],xyz[0]));
  const ez=unit(cross(ex,sub(xyz[2],xyz[1])));
  const ey=cross(ez,ex);
  const p=xyz.map(row=>[dot(row,ex),dot(row,ey),dot(row,ez)]);
  const v1=mul([-109,tangent,0],KM_S);
  const offset33=sub(p[2],p[1]), offsetLmc=sub(p[3],p[0]);
  const startSpeeds = [
    [0,0,0],v1,
    add(v1,mul(unit(cross([0,0,1],offset33)),140*KM_S)),
    mul(add(mul(unit(offsetLmc),65),mul(unit(cross([0,1,0],offsetLmc)),310)),KM_S),
  ];
  const masses=[1.0,1.3,.22,.15];
  const count=metSatellieten ? p.length : 2;
  const totalMass=masses.slice(0,count).reduce((s,v)=>s+v,0);
  const mean = values => values.slice(0,count).reduce((a,v,i)=>add(a,mul(v,masses[i]/totalMass)),[0,0,0]);
  const com=mean(p), bulk=mean(startSpeeds);
  const centers=p.slice(0,count).map((position,i)=>({p:sub(position,com),v:sub(startSpeeds[i],bulk),m:masses[i]}));
  const dt=.005, frames=[];
  let acc=accelerations(centers,softening);
  let nearest={distance:Infinity,time:0}, second={distance:Infinity,time:0};
  for (let i=0;i<=2000;i++) {
    const d=norm(sub(centers[0].p,centers[1].p));
    if (d<nearest.distance) nearest={distance:d,time:i*dt};
    if (metSatellieten) {
      const d33=norm(sub(centers[1].p,centers[2].p));
      if (d33<second.distance) second={distance:d33,time:i*dt};
    }
    if (i%10===0) frames.push({positions:centers.map(c=>c.p),speeds:centers.map(c=>mul(c.v,1/KM_S)),
      distances:[d,metSatellieten?norm(sub(centers[1].p,centers[2].p)):0]});
    if (i<2000) acc=moveCenters(centers,acc,dt,softening);
  }
  return {frames,nearest,second,interval:.05};
}

function random(seed) {
  return () => {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296;
  };
}

// Botsingsvoorbeeld met massaloze teststerren in twee schijven. Geen gas of dynamische wrijving.
export function berekenGetijden(n=850) {
  const centers=[
    {m:.42,p:[-88,-13,0],v:[112,6,0]},
    {m:.34,p:[108,16,6],v:[-138,-7,-7]},
  ];
  const soft=12, dt=.0025, stride=8, frames=[];
  const rng=random(536);
  const bodies=[];
  for (const [i,c] of centers.entries()) {
    for (let j=0;j<n;j++) {
      const core=j<n*.19;
      const r=core ? 1+11*rng()**2 : 7+33*rng()**1.25;
      const arm=j%2*Math.PI;
      const angle=core ? rng()*2*Math.PI : arm+2.9*Math.log(r/7)+(rng()-.5)*.8;
      const inc=i ? -.39 : .12;
      const uy=Math.sin(angle)*r;
      const rel=[r*Math.cos(angle),uy*Math.cos(inc),uy*Math.sin(inc)+(rng()-.5)*(core?3:1.6)];
      const circular=Math.sqrt(G*c.m*r*r/(r*r+soft*soft)**1.5);
      const vy=Math.cos(angle)*circular;
      const v=[-Math.sin(angle)*circular,vy*Math.cos(inc),vy*Math.sin(inc)];
      bodies.push({p:add(c.p,rel),v:add(c.v,v),group:i});
    }
  }
  let acc=accelerations(centers,soft);
  let tracers=bodies.map(({p})=>forces(...p,centers,-1,soft));
  for (let i=0;i<=800;i++) {
    if (i%stride===0) {
      const stars=new Float32Array(bodies.length*3);
      bodies.forEach(({p},j)=>stars.set(p,j*3));
      frames.push({stars,positions:centers.map(c=>c.p)});
    }
    if (i===800) break;
    for (const [j,b] of bodies.entries()) {
      b.v=add(b.v,mul(tracers[j],dt/2));
      b.p=add(b.p,mul(b.v,dt));
    }
    acc=moveCenters(centers,acc,dt,soft);
    tracers=bodies.map(({p})=>forces(...p,centers,-1,soft));
    for (const [j,b] of bodies.entries()) b.v=add(b.v,mul(tracers[j],dt/2));
  }
  return {frames,interval:dt*stride,n};
}
