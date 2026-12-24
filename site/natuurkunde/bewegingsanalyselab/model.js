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
  const shoulder = segment(hip,-.52,-lean);
  const neck = segment(shoulder,-.12,-lean*.7);
  const head = segment(neck,-.115,-lean*.4);
  const legs = feet.map((foot,i) => {
    const {knee,ankle} = twoLinks(hip,foot,.44,.44);
    return {knee,ankle,toe:segment(ankle,.18,90-toes[i]),heel:p(ankle.x-.075,ankle.y-.043)};
  });
  const upper = arms.map(([upperAngle,lowerAngle]) => {
    const elbow = segment(shoulder,.335,upperAngle);
    return {elbow,hand:segment(elbow,.265,lowerAngle)};
  });
  const angle = jointAngle(hip,legs[0].knee,legs[0].ankle);
  return {hip,shoulder,neck,head,legs,arms:upper,knee:angle,hipAngle:jointAngle(shoulder,hip,legs[0].knee),
    ankleAngle:jointAngle(legs[0].knee,legs[0].ankle,legs[0].toe)};
}

/* Hardlopen. Instellingen: snelheid (m/s), pasfrequentie (passen per minuut), voetlanding en romphelling.
   Bij dezelfde snelheid geeft een hogere pasfrequentie een kortere pas. De voet landt dan dichter onder het
   lichaam (Heiderscheit e.a. 2011). De steunfase hangt af van het tempo: hoe sneller, hoe korter de voet op de grond
   staat (Novacheck 1998). De getallen zijn een eenvoudig lesmodel, geen meting. */
const HIP_CONTACT = .92;
export function runMetrics(c) {
  const v = c.speed, stepTime = 60/c.cadence, step = v*stepTime;
  const land = clamp(.35*step-.22,.04,.4);
  const off = .5+.004*v;
  const contact = Math.min((land+off)/v,.85*stepTime);
  const flight = stepTime-contact;
  const reach = land+off;
  const sink = .55*(.95-Math.sqrt(Math.max(0,.95**2-(reach/2)**2)))+.015;
  const bounce = sink+g*flight*flight/8;
  const peak = Math.PI*stepTime/(2*contact);
  const brake = .7*peak*(land/2)/.9;
  return {speed:v,cadence:c.cadence,step,stepTime,stride:2*stepTime,land,off,contact,flight,
    stance:contact/(2*stepTime),sink,bounce,peak,brake};
}

const strikeToe = {hiel:-14,midvoet:3,voorvoet:17};

function runFoot(f,m,c,hipY) {
  const s = m.contact/m.stride;
  const T = m.stride;
  if (f <= s) {
    const u = f/s;
    const x = m.land-m.speed*f*T;
    let ankle = p(x,.075);
    const dy = hipY-ankle.y, dist = Math.hypot(x,dy), max = .875;
    if (dist > max && Math.abs(x) < max) ankle = p(x,hipY-Math.sqrt(max*max-x*x));
    const startToe = strikeToe[c.strike] ?? 3;
    let toe = lerp(startToe,3,clamp(u/.25,0,1));
    if (ankle.y > .076) toe = Math.asin(clamp((ankle.y-.03)/.18,0,1))/rad;
    return {ankle,toe,ground:true};
  }
  const d = (f-s)/(1-s);
  const lift = .25+.07*m.speed;
  const startY = Math.max(.075,hipY-Math.sqrt(Math.max(0,.875**2-m.off**2)));
  const x = lerp(-m.off,m.land,ease(d))-(.12+.04*m.speed)*Math.sin(Math.PI*d);
  const y = lerp(startY,.075,ease(d))+lift*Math.sin(Math.PI*Math.min(1,d*1.15))**1.4;
  const toe = d < .8 ? 22 : lerp(22,strikeToe[c.strike] ?? 3,(d-.8)/.2);
  return {ankle:p(x,y),toe,ground:false};
}

function runHip(f,m) {
  const s = m.contact/m.stride;
  const half = ((f%.5)+.5)%.5;
  const sStep = m.contact/m.stepTime*.5;
  if (half <= sStep) return HIP_CONTACT-m.sink*Math.sin(Math.PI*half/sStep);
  const tau = (half-sStep)*m.stride;
  return HIP_CONTACT+.5*g*tau*(m.flight-tau);
}

export function running(t,c) {
  const m = runMetrics(c);
  const fraction = ((t/m.stride)%1+1)%1;
  const s = m.contact/m.stride;
  const hipY = runHip(fraction,m);
  const hip = p(0,hipY);
  const feet = [fraction,(fraction+.5)%1].map(f => runFoot(f,m,c,hipY));
  const arm = Math.sin(2*Math.PI*(fraction-s/2));
  const pose = body({hip,lean:c.lean ?? 8,feet:feet.map(f=>f.ankle),
    arms:[[-32*arm,-32*arm+88],[32*arm,32*arm+88]],toes:feet.map(f=>f.toe)});
  const phaseKey = fraction < s/2 ? 'opvang' : fraction < s ? 'afzet' : fraction < s+(1-s)*.5 ? 'zwaai' : 'voorbereiding';
  const phase = {opvang:'Landen en opvangen',afzet:'Afzetten',zwaai:'Zwaaien: been naar voren',voorbereiding:'Zwaaien: klaar voor de landing'}[phaseKey];
  return {pose,phase,phaseKey,speed:m.speed,distance:m.speed*t,stride:m.stride,metrics:m,fraction,
    airborne:!feet.some(f=>f.ground),stanceFoot:feet[0].ground?0:feet[1].ground?1:-1};
}

/* Kniehoek van het voorste been op het moment dat de voet landt. */
export function landingKnee(c) {
  return running(0,c).pose.knee;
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
  // Hoe ver het lichaam zakt, volgt uit de remtijd: zakken = v × remtijd / 2.
  const depth = t >= landing ? clamp(velocity*brake/2/.36,.2,1.15) : 1;
  const pose=body({hip:p(-.07*bend*depth,y),lean:8+20*bend*depth,feet:[p(.01,footY),p(-.09,footY)],
    arms:[[115-81*bend,124-63*bend],[96-88*bend,103-70*bend]],toes:[18,15]});
  const phaseKey = t < takeoff ? 'afzet' : t < landing ? 'zweef' : t < landing+brake ? 'landen' : 'stil';
  return {pose,phase,phaseKey,com:p(pose.hip.x,y+.17),groundForce:c.mass*(g+accel),gravity:c.mass*g,vy,landing,velocity,
    rising:t<takeoff+velocity/g,bend,kneeIn:c.knie==='binnen'?bend:0,
    landingPeak:c.mass*(g+velocity/brake),peakForce:c.mass*(g+velocity/Math.min(takeoff,brake)),sink:velocity*brake/2};
}

/* Werpen. Twee uitvoeringen:
   keten = afzetten met de benen, eerst de heup draaien, dan de romp, dan schouder, elleboog en pols (Seroyer e.a. 2010);
   arm   = de voeten naast elkaar en geen heup- of rompdraai: alleen de arm werkt.
   De tijd loopt van 0 tot 1 s; de bal laat los op 0,62 s. */
export const release = .62;
export const throwSpeed = {keten:20,arm:14};
const bump = (u,at,width) => Math.exp(-(((u-at)/width)**2));

export function throwPose(t,style='keten') {
  const u = clamp(t,0,1.1);
  const chain = style !== 'arm';
  const stride = chain ? ease(u/.35) : 0;
  const drive = chain ? ease((u-.3)/.32) : 0;
  const after = ease((u-release)/.3);
  const hip = chain ? p(lerp(-.05,.22,stride)+.14*drive+.06*after,.9-.05*stride+.02*drive-.03*after) : p(0,.92);
  const lean = chain ? lerp(-12,-4,stride)+30*drive+16*after : 4+8*after;
  // De werparm: eerst naar achteren en omhoog, dan over de top naar voren (hoeken in graden vanaf recht omlaag).
  const cock = ease(u/.45);
  const whip = ease((u-.45)/(release-.45));
  const upper = -40-75*cock-95*whip-100*after;
  const lower = upper-(1-whip)*cock*72-(1-cock)*20+12*after;
  const otherArm = chain ? [lerp(30,100,cock)-120*whip-20*after,lerp(50,105,cock)-140*whip] : [20,40];
  const feet = chain ? [p(-.32+.06*after,.075+.04*after),p(lerp(.05,.62,stride),.075+.10*Math.sin(Math.PI*clamp(u/.35,0,1)))]
    : [p(.02,.075),p(-.04,.075)];
  const pose = body({hip,lean,feet,arms:[[upper,lower],otherArm],toes:chain?[8+30*after,8]:[8,8]});
  return pose;
}

export function throwChain(t,style='keten') {
  const u = clamp(t,0,1.1);
  const chain = style !== 'arm';
  const rot = (from,to,start,end) => lerp(from,to,ease((u-start)/(end-start)));
  return {
    // relatieve snelheid van elk lichaamsdeel (hand bij keten = 1)
    heup: chain ? .3*bump(u,.4,.07) : 0,
    romp: chain ? .5*bump(u,.5,.07) : .04*bump(u,.52,.08),
    elleboog: (chain ? .72 : .7)*bump(u,.58,.05),
    hand: (chain ? 1 : .7)*bump(u,release,.04),
    // draaihoek van heup en schouders in bovenaanzicht: 90° = zijwaarts naar het doel, 0° = met de borst naar het doel
    heupHoek: chain ? rot(90,0,.3,.48) : 25,
    schouderHoek: chain ? rot(100,-10,.4,.6) : 25
  };
}


export function trajectory(c) {
  const {x,y} = throwPose(release,c.style).arms[0].hand;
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
  const worse=c.techniek==='minder';
  const angle=8+f*(squat?26:lunge?9:60)+(worse&&c.lift!=='deadlift'?f*24:0);
  const feet=lunge?[p(.39,.075),p(-.40+.25*f,.075+.17*f)]:[p(.05,.075),p(-.04,.075)];
  const pose=body({hip,lean:angle,feet,arms:squat?[[136,160],[133,166]]:lunge?[[21,156],[25,152]]:[[5,4],[5,4]],toes:[12,13]});
  if (worse && c.lift==='deadlift') {
    // De stang hangt ver voor de voeten: de armen staan schuin naar voren.
    for (const arm of pose.arms) {
      const target=p(arm.hand.x+.24,arm.hand.y);
      const d=length(pose.shoulder,target);
      const dir=p((target.x-pose.shoulder.x)/d,(target.y-pose.shoulder.y)/d);
      arm.elbow=p(pose.shoulder.x+dir.x*.335,pose.shoulder.y+dir.y*.335);
      arm.hand=p(pose.shoulder.x+dir.x*.6,pose.shoulder.y+dir.y*.6);
    }
  }
  const bar=squat?p(pose.shoulder.x-.09,pose.shoulder.y+.02):lunge?pose.arms[0].hand:p(pose.arms[0].hand.x+.03,Math.max(.115,pose.arms[0].hand.y));
  const force=c.mass*g;
  const hipArm=Math.abs(bar.x-pose.hip.x);
  const kneeArm=Math.abs(bar.x-pose.legs[0].knee.x);
  const back=between(pose.hip,pose.shoulder,.12);
  const backArm=Math.abs(bar.x-back.x);
  return {pose,bar,force,hipArm,kneeArm,hipTorque:force*hipArm,kneeTorque:force*kneeArm,backArm,backTorque:force*backArm,
    phaseKey:t<1.4?'zakken':t===1.4?'keerpunt':'omhoog',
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
  return {pose,com,support,margin,phaseKey:margin>=0?'binnen':'buiten',lean,phase:margin>=0?'Zwaartepunt boven het steunvlak':'Zwaartepunt buiten het steunvlak'};
}

export const motionDefaults = {
  lopen:{speed:3.3,cadence:180,strike:'hiel',lean:8}, springen:{height:.35,land:.24,mass:60,knie:'recht'},
  werpen:{style:'keten',angle:38,speed:20,drag:.02}, kracht:{lift:'squat',techniek:'goed',depth:72,mass:25},
  balans:{support:'twee',width:54,shift:68,arms:23}
};

export const motion = {
  lopen:{sample:running,end:c=>runMetrics(c).stride},
  springen:{sample:jumping,end:c=>{const j=jumpTiming(c);return j.takeoff+j.air+j.brake+.12;}},
  werpen:{sample:(t,c,path)=>{
    const pose=throwPose(t,c.style);
    const flight=t-release;
    const u=clamp(t,0,1.1);
    const phaseKey=c.style==='arm'?(u<.45?'klaar':u<release?'versnellen':'uitzwaaien'):(u<.35?'pas':u<.48?'opspannen':u<release?'versnellen':'uitzwaaien');
    const names={pas:'Pas naar voren',klaar:'Arm naar achteren',opspannen:'Heup draait, arm naar achteren',versnellen:'Versnellen en loslaten',uitzwaaien:'Afremmen en uitzwaaien'};
    return {pose,chain:throwChain(t,c.style),ball:t<release?pose.arms[0].hand:ballAt(flight,path),phaseKey,
      phase:t>=release&&flight>=path.at(-1).t?'Bal is geland':names[phaseKey]};
  },end:(c,path)=>release+Math.max(.5,path.at(-1).t)},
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
  const v=c.speed;
  return {end:3,value:t=>({distance:v*t,speed:v})};
}

/* Het moment (in s) dat bij een fase hoort; gebruikt door Uitleg en Oefenen. */
export function phaseTime(id, c, key) {
  if (typeof key === 'number') return key;
  if (id === 'lopen') {
    const m = runMetrics(c), s = m.contact/m.stride;
    return ({contact:0, opvang:.4*s, afzet:.8*s, zwaai:s + .28*(1 - s), voorbereiding:s + .82*(1 - s)}[key] ?? 0)*m.stride;
  }
  if (id === 'springen') {
    const j = jumpTiming(c), land = j.takeoff + j.air;
    return {afzet:.1, zweef:j.takeoff + j.air/2, landen:land + j.brake*.65, stil:land + j.brake + .1}[key] ?? 0;
  }
  if (id === 'werpen') return {pas:.2, opspannen:.44, versnellen:.57, loslaten:release, uitzwaaien:.82}[key] ?? .5;
  if (id === 'kracht') return {zakken:.75, keerpunt:1.4, omhoog:2.05}[key] ?? 1.4;
  return {begin:0, eind:1.6}[key] ?? 1.6;
}

/* ---------- Meetwaarden als richting ----------
   Besluit JT (13-12-2026): het beeld toont geen exacte lesgetallen, alleen een richting.
   Het model rekent intern met getallen; hier worden die omgezet naar woorden als hoger/lager.
   Elke meetwaarde: {label, value, pair:[woord als groter, woord als kleiner]} of {label, text} (vaste tekst). */
const SAME = 'gelijk';
export function measures(id, r, c, path) {
  const q = (label, value, up = 'hoger', down = 'lager') => ({label, value, pair:[up, down]});
  if (id === 'lopen') {
    const m = r.metrics;
    return [q('Snelheid', m.speed), q('Pasfrequentie', m.cadence), q('Paslengte', m.step, 'langer', 'korter'),
      q('Voet landt vóór heup', m.land, 'verder vóór', 'dichter onder'), q('Kniehoek bij landen', landingKnee(c), 'groter (rechter)', 'kleiner (meer gebogen)'),
      q('Contacttijd', m.contact, 'langer', 'korter'), q('Steunfase', m.stance, 'langer', 'korter'),
      q('Op en neer', m.bounce, 'meer', 'minder'), q('Remkracht', m.brake, 'meer', 'minder')];
  }
  if (id === 'springen') {
    const air = r.phaseKey === 'zweef';
    const floor = air ? 'geen: je raakt de vloer niet' : versus(r.groundForce, r.gravity, ['groter dan de zwaartekracht', 'kleiner dan de zwaartekracht'], 'even groot als de zwaartekracht');
    return [{label:'Kracht van de vloer nu', text:floor}, q('Grootste kracht bij landen', r.landingPeak, 'groter', 'kleiner'),
      q('Zwaartekracht', r.gravity, 'groter', 'kleiner'), q('Remtijd', c.land, 'langer', 'korter'), q('Zakken bij landen', r.sink, 'dieper', 'minder diep'),
      q('Kniehoek nu', r.pose.knee, 'groter', 'kleiner'), {label:'Knieën', text:c.knie === 'binnen' ? 'naar binnen' : 'boven de voeten'}];
  }
  if (id === 'werpen') return [q('Balsnelheid bij loslaten', c.speed), q('Afwerphoek', c.angle, 'groter', 'kleiner'),
    q('Bereik', path.at(-1).x - path[0].x, 'verder', 'minder ver'), q('Vluchtduur', path.at(-1).t, 'langer', 'korter'),
    {label:'Heupdraai', text:c.style === 'arm' ? 'geen' : 'ja'}, {label:'Rompdraai', text:c.style === 'arm' ? 'geen' : 'ja'}];
  if (id === 'kracht') return [q('Last', r.force, 'zwaarder', 'lichter'), q('Momentarm heup', r.hipArm, 'langer', 'korter'), q('Moment op heup', r.hipTorque, 'groter', 'kleiner'),
    q('Momentarm knie', r.kneeArm, 'langer', 'korter'), q('Moment op knie', r.kneeTorque, 'groter', 'kleiner'), q('Moment op onderrug', r.backTorque, 'groter', 'kleiner')];
  return [q('Marge tot de rand', r.margin, 'groter', 'kleiner'), q('Steunvlak voor–achter', r.support[1] - r.support[0], 'groter', 'kleiner'),
    {label:'Zwaartepunt', text:r.margin >= 0 ? 'boven het steunvlak' : 'buiten het steunvlak'}];
}

/* Vergelijk a met b: het woord voor groter, kleiner of gelijk. Verschillen onder 2 % tellen als gelijk. */
export function versus(a, b, [up, down], same = SAME) {
  const tol = Math.max(1e-6, .02*Math.max(Math.abs(a), Math.abs(b)));
  return Math.abs(a - b) <= tol ? same : a > b ? up : down;
}

/* Zet de meetwaarden van één of twee uitvoeringen om naar richtingen.
   Twee uitvoeringen: elke cel zegt hoe die uitvoering zich verhoudt tot de andere.
   Eén uitvoering: vergeleken met de referentie (ref, dezelfde meetwaarden van een andere uitvoering). */
export function directionTable(lists, ref = null) {
  const others = lists.length > 1 ? lists.map((_, i) => lists[1 - i]) : [ref];
  return lists[0].map((row, k) => [row.label, ...lists.map((list, i) => {
    const item = list[k];
    if ('text' in item) return item.text;
    const other = others[i]?.[k];
    return other && 'value' in other ? versus(item.value, other.value, item.pair) : '–';
  })]);
}
