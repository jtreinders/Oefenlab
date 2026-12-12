const g = 9.81;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const rad = Math.PI / 180;
const lerp = (a,b,f) => a+(b-a)*f;
const p = (x,y) => ({x,y});
const between = (a,b,f) => p(lerp(a.x,b.x,f),lerp(a.y,b.y,f));
const length = (a,b) => Math.hypot(a.x-b.x,a.y-b.y);
const segment = (a, size, angle) => p(a.x + size*Math.sin(angle*rad),a.y - size*Math.cos(angle*rad));
const ease = f => .5 - .5*Math.cos(clamp(f,0,1)*Math.PI);

export function jointAngle(a,b,c) {
  const product = length(a,b)*length(b,c);
  if (!product) return 0;
  return Math.acos(clamp(((a.x-b.x)*(c.x-b.x)+(a.y-b.y)*(c.y-b.y))/product,-1,1))/rad;
}

function twoLinks(from,target,a,b) {
  const raw = length(from,target);
  const reach = clamp(raw,Math.abs(a-b)+1e-6,a+b-1e-6);
  const dx = raw ? (target.x-from.x)/raw : 0;
  const dy = raw ? (target.y-from.y)/raw : -1;
  const along = (a*a-b*b+reach*reach)/(2*reach);
  const normal = Math.sqrt(Math.max(0,a*a-along*along));
  return {
    knee:p(from.x+dx*along-dy*normal,from.y+dy*along+dx*normal),
    ankle:p(from.x+dx*reach,from.y+dy*reach)
  };
}

function body({hip,lean,feet,arms=[[2,-69],[-17,-83]],toes=[10,-3]}) {
  const shoulder = segment(hip,-.49,-lean);
  const neck = segment(shoulder,-.12,-lean*.7);
  const head = segment(neck,-.115,-lean*.4);
  const legs = feet.map((foot,i) => {
    const {knee,ankle} = twoLinks(hip,foot,.46,.455);
    return {knee,ankle,toe:segment(ankle,.18,90-toes[i]),heel:p(ankle.x-.075,ankle.y-.043)};
  });
  const upper = arms.map(([upperAngle,lowerAngle]) => {
    const elbow = segment(shoulder,.305,upperAngle);
    return {elbow,hand:segment(elbow,.28,lowerAngle)};
  });
  const angle = jointAngle(hip,legs[0].knee,legs[0].ankle);
  return {hip,shoulder,neck,head,legs,arms:upper,knee:angle,hipAngle:jointAngle(shoulder,hip,legs[0].knee),
    ankleAngle:jointAngle(legs[0].knee,legs[0].ankle,legs[0].toe)};
}

export function running(t,c) {
  const stride = 120/c.cadence;
  const speed = c.step*c.cadence/60;
  const fraction = ((t/stride)%1+1)%1;
  const stance = .39;
  const strideLength = speed*stride;
  const feet = [fraction,(fraction+.5)%1].map(f => {
    const d = (f-stance)/(1-stance);
    const reach = strideLength*stance/2;
    return f <= stance ? p(reach-speed*f*stride,.075) :
      p(lerp(-reach,reach,ease(d))-.23*Math.sin(Math.PI*d), .075 + .43*Math.sin(Math.PI*d)**1.55);
  });
  const reachHeight = Math.min(...feet.map(foot => foot.y + Math.sqrt(.908**2 - foot.x**2)));
  const hip = p(0, Math.min(reachHeight,.912 - .055*(c.step/1.7)**2 + .029*Math.sin(4*Math.PI*(fraction-.11))));
  const arm = Math.sin(2*Math.PI*fraction);
  const pose = body({hip,lean:c.lean,feet,arms:[[30*arm,30*arm+83],[-30*arm,-30*arm+83]],toes:[9,10]});
  const phase = fraction < .17 ? 'Steun · opvang' : fraction < stance ? 'Steun · afzet' :
    fraction < .69 ? 'Zwaai · voet komt los' : 'Zwaai · voorbereiding contact';
  return {pose,phase,speed,distance:speed*t, stride, airborne: fraction > stance && fraction < .5 || fraction > .5+stance};
}

export function jumpTiming(c) {
  const velocity = Math.sqrt(2*g*c.height);
  return {velocity, takeoff:.18, air:2*velocity/g, brake:c.land};
}

export function jumping(t,c) {
  const {velocity,takeoff,air,brake} = jumpTiming(c);
  const landing = takeoff+air;
  const relative = t-takeoff;
  let y,vy,accel,phase,bend;
  if (t < takeoff) {
    y=.9-.5*velocity*takeoff+.5*(velocity/takeoff)*t*t;
    vy=(velocity/takeoff)*t;
    accel=velocity/takeoff;
    phase='Afzet';
    bend=1-t/takeoff;
  } else if (t < landing) {
    y=.9+velocity*relative-.5*g*relative*relative;
    vy=velocity-g*relative;
    accel=-g;
    phase='Zweeffase';
    bend=.88*Math.sin(Math.PI*relative/air);
  } else {
    const contact = clamp(t-landing,0,brake);
    y=.9-velocity*contact+.5*(velocity/brake)*contact**2;
    vy=-velocity+velocity*contact/brake;
    accel=t<landing+brake?velocity/brake:0;
    phase=t<landing+brake?'Landing · afremmen':'Landing · stilstand';
    bend=contact/brake;
  }
  const grounded = t < takeoff || t >= landing;
  const footY = grounded ? .075 : Math.max(.075, .075 + (y-.9) + .13*bend);
  const pose=body({hip:p(-.07*bend,y),lean:8+17*bend,feet:[p(.01,footY),p(-.09,footY)],
    arms:[[115-81*bend,124-63*bend],[96-88*bend,103-70*bend]],toes:[18,15]});
  return {pose,phase,com:p(pose.hip.x,y+.17),groundForce:c.mass*(g+accel),gravity:c.mass*g,vy,landing,velocity,
    rising:t<takeoff+velocity/g};
}

export function throwPose(t) {
  const swing = ease(t/.58);
  const after = ease((t-.58)/.28);
  const hip = p(lerp(-.15,.06,swing)+.18*after,.86-.06*after);
  return body({hip,lean:lerp(-13,15,swing)+20*after,feet:[p(.37,.075),p(-.34+.16*swing,.075+.035*after)],
    arms:[[-118+232*swing-66*after, -130+237*swing-86*after],[54-84*swing,115-147*swing]],toes:[12,10]});
}

export const release = .58;
export function trajectory(c) {
  const {x,y} = throwPose(release).arms[0].hand;
  const angle=c.angle*rad;
  const drag=c.drag;
  const points=[{t:0,x,y,vx:c.speed*Math.cos(angle),vy:c.speed*Math.sin(angle),distance:0}];
  const dt=.005;
  while (points.at(-1).y>0 && points.length<5000) {
    const a=points.at(-1);
    const norm=Math.hypot(a.vx,a.vy);
    const mx=a.vx*(1-.5*dt*drag*norm), my=a.vy-.5*dt*(g+drag*norm*a.vy);
    const mid=Math.hypot(mx,my);
    const next={t:a.t+dt,x:a.x+dt*mx,y:a.y+dt*my,
      vx:a.vx-dt*drag*mid*mx,vy:a.vy-dt*(g+drag*mid*my),distance:a.distance+dt*mid};
    if (next.y<=0) {
      const f=a.y/(a.y-next.y);
      for (const key of Object.keys(next)) next[key]=lerp(a[key],next[key],f);
      next.y=0;
    }
    points.push(next);
  }
  return points;
}

export function ballAt(t,points) {
  const time=clamp(t,0,points.at(-1).t);
  const i=Math.min(points.length-2,Math.floor(time/.005));
  const a=points[i],b=points[i+1];
  const f=clamp((time-a.t)/(b.t-a.t),0,1);
  return Object.fromEntries(Object.keys(a).map(k=>[k,lerp(a[k],b[k],f)]));
}

export function lifting(t,c) {
  const f=ease(t <= 1.4 ? t/1.4 : (2.8-t)/1.4);
  const squat=c.lift==='squat';
  const lunge=c.lift==='uitvalpas';
  const hip=p(-f*(squat?.25:lunge?.12:.29),.956-f*(c.depth/100)*(squat?.51:lunge?.43:.34));
  const angle=8+f*(squat?26:lunge?9:60);
  const feet=lunge?[p(.39,.075),p(-.40+.25*f,.075+.17*f)]:[p(.05,.075),p(-.04,.075)];
  const pose=body({hip,lean:angle,feet,arms:squat?[[136,160],[133,166]]:lunge?[[21,156],[25,152]]:[[5,4],[5,4]],toes:[12,13]});
  const bar=squat?p(pose.shoulder.x-.09,pose.shoulder.y+.02):lunge?pose.arms[0].hand:p(pose.arms[0].hand.x+.03,Math.max(.115,pose.arms[0].hand.y));
  const force=c.mass*g;
  const hipArm=Math.abs(bar.x-pose.hip.x);
  const kneeArm=Math.abs(bar.x-pose.legs[0].knee.x);
  return {pose,bar,force,hipArm,kneeArm,hipTorque:force*hipArm,kneeTorque:force*kneeArm,
    phase:t===0?'Beginstand':t<1.4?'Zakken':t===1.4?'Keerpunt':t<2.8?'Omhoog':'Eindstand'};
}

export function balancing(t,c) {
  const lean=c.shift/100;
  const shift=lean*.36*ease(t/1.6);
  const footA=c.support==='een'?.06:c.width/200;
  const footB=c.support==='een'?.06:-c.width/200;
  const hip=p(shift,.89-.025*Math.abs(lean));
  const pose=body({hip,lean:shift*58,feet:[p(footA,.075),p(footB,c.support==='een'?.37:.075)],
    arms:[[26-c.arms*.98*Math.sign(lean),47-c.arms*1.35*Math.sign(lean)],
      [-25-c.arms*.64*Math.sign(lean),-11-c.arms*.93*Math.sign(lean)]],toes:[12,16]});
  const leg = (segment,i) => i ? segment.ankle : segment.knee;
  const centers=[[.50,between(pose.hip,pose.shoulder,.57)],[.08,pose.head],
    ...pose.legs.flatMap(l=>[[.10,between(pose.hip,leg(l,0),.44)],[.058,between(l.knee,leg(l,1),.5)]]),
    ...pose.arms.map(a=>[.052,between(a.elbow,a.hand,.55)])];
  const com=p(centers.reduce((sum,[w,q])=>sum+w*q.x,0),centers.reduce((sum,[w,q])=>sum+w*q.y,0));
  const support=[Math.min(footA,footB)-.075,Math.max(footA,footB)+.17];
  const margin=Math.min(com.x-support[0],support[1]-com.x);
  return {pose,com,support,margin,phase:margin>=0?'Projectie binnen steunvlak':'Projectie buiten steunvlak'};
}

export const motionDefaults = {
  lopen:{step:1.24,cadence:168,lean:10}, springen:{height:.35,land:.19,mass:68},
  werpen:{angle:38,speed:14,drag:.025}, kracht:{lift:'squat',depth:72,mass:25},
  balans:{support:'twee',width:54,shift:68,arms:23}
};

export const motion = {
  lopen:{sample:running,end:c=>120/c.cadence},
  springen:{sample:jumping,end:c=>{const j=jumpTiming(c);return j.takeoff+j.air+j.brake+.12;}},
  werpen:{sample:(t,c,path)=>({pose:throwPose(t),ball:t<release?throwPose(t).arms[0].hand:ballAt(t-release,path),
    phase:t<.24?'Voorbereiding':t<release?'Versnellen':t-release>=path.at(-1).t?'Neerkomen':'Balvlucht'}),end:(c,path)=>release+path.at(-1).t},
  kracht:{sample:lifting,end:()=>2.8},
  balans:{sample:balancing,end:()=>1.6}
};

export function practicum(kind,c) {
  if (kind==='werpen') {
    const path=trajectory(c);
    return {end:path.at(-1).t, value:t=>{const a=ballAt(t,path);return {distance:a.distance,speed:Math.hypot(a.vx,a.vy)};}};
  }
  if (kind==='springen') {
    const {air,velocity}=jumpTiming(c);
    const top=velocity/g;
    return {end:air,value:t=>{
      const height=velocity*t-.5*g*t*t;
      return {distance:t<=top?height:2*c.height-height,speed:Math.abs(velocity-g*t)};
    }};
  }
  const v=running(0,c).speed;
  return {end:3,value:t=>({distance:v*t,speed:v})};
}
