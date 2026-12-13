/* Tekent een sporter in zijaanzicht (en een eenvoudig vooraanzicht) op een canvas.
   Wereldcoördinaten in meter: x naar voren, y omhoog. F(p) zet een punt om naar schermpixels.
   Lengtes van de lichaamsdelen volgen de verhoudingen van Winter (2009) voor iemand van ongeveer 1,80 m. */
import {muscles, joints} from './anatomie.js';

const sub = (a,b) => ({x:a.x-b.x,y:a.y-b.y});
const add = (a,b) => ({x:a.x+b.x,y:a.y+b.y});
const mul = (a,k) => ({x:a.x*k,y:a.y*k});
const len = a => Math.hypot(a.x,a.y) || 1;
const unit = a => mul(a,1/len(a));
const lerp = (a,b,f) => a+(b-a)*f;
const between = (a,b,f) => ({x:lerp(a.x,b.x,f),y:lerp(a.y,b.y,f)});

const SKIN = {near:'#e9b893',far:'#c48a68',line:'#75452f'};
export const MUSCLE = {kort:'#b3261e',lang:'#b3261e',vast:'#d9725f',rust:'#f3d6ca',rustlijn:'#c9a08f'};
export const JOINT = '#1f4e96';

/* De delen van het lichaam als assen met een dikte (halve breedte, in meter) boven en onder. */
function segments(pose) {
  const leg = pose.legs[0], arm = pose.arms[0];
  return {
    dij:{a:pose.hip,b:leg.knee,w0:.078,w1:.052,down:true},
    scheen:{a:leg.knee,b:leg.ankle,w0:.054,w1:.032,down:true},
    bovenarm:{a:pose.shoulder,b:arm.elbow,w0:.047,w1:.036,down:true},
    onderarm:{a:arm.elbow,b:arm.hand,w0:.038,w1:.026,down:true},
    romp:{a:pose.hip,b:pose.shoulder,w0:.11,w1:.11,down:false}
  };
}

function frame(seg) {
  const d = sub(seg.b,seg.a);
  const L = len(d);
  const dir = mul(d,1/L);
  const front = seg.down ? {x:-dir.y,y:dir.x} : {x:dir.y,y:-dir.x};
  return {L,dir,front,at:(u,off=0)=>add(add(seg.a,mul(dir,u*L)),mul(front,off))};
}

function pathFrom(ctx,F,points) {
  ctx.beginPath();
  points.forEach((p,i)=>{const [x,y]=F(p); i?ctx.lineTo(x,y):ctx.moveTo(x,y);});
  ctx.closePath();
}

/* Een ledemaat met een lichte spierbolling: front = bolling voorkant, back = bolling achterkant. */
function limbPoints(seg,{front=.15,back=.15,peakF=.35,peakB=.35}={}) {
  const f = frame(seg);
  const width = u => lerp(seg.w0,seg.w1,u);
  const bulge = (u,peak) => Math.sin(Math.PI*Math.min(1,u/(2*peak)))**1.2;
  const side = [], other = [];
  const n = 14;
  for (let i=0;i<=n;i++) {
    const u=i/n;
    side.push(f.at(u,width(u)*(1+front*bulge(u,peakF))));
    other.push(f.at(u,-width(u)*(1+back*bulge(u,peakB))));
  }
  // ronde uiteinden
  const cap = (u,w,sign) => Array.from({length:6},(_,k)=>{
    const a=Math.PI*(k+1)/7;
    return add(f.at(u),add(mul(f.front,Math.cos(a)*w*(sign>0?1:-1)),mul(f.dir,Math.sin(a)*w*.7*sign)));
  });
  return [...side,...cap(1,seg.w1,1),...other.reverse(),...cap(0,seg.w0,-1)];
}

function fill(ctx,color,line,width=1.2) {
  ctx.fillStyle=color; ctx.fill();
  if (line) { ctx.strokeStyle=line; ctx.lineWidth=width; ctx.stroke(); }
}

function torsoPoints(pose) {
  const seg={a:pose.hip,b:pose.shoulder,down:false};
  const f=frame(seg);
  const front=[[0,.11],[.18,.11],[.35,.115],[.55,.112],[.75,.13],[.9,.115],[1,.07]];
  const back=[[1.04,.05],[.92,.1],[.75,.12],[.5,.095],[.32,.09],[.12,.115],[-.04,.12]];
  return [...front.map(([u,w])=>f.at(u,w)),...back.map(([u,w])=>f.at(u,-w)),f.at(-.1,0)];
}

function shoePoints(leg) {
  const dir = unit(sub(leg.toe,leg.ankle));
  const down = {x:dir.y,y:-dir.x};
  const P = (u,v) => add(add(leg.ankle,mul(dir,u)),mul(down,v));
  return {sole:[P(-.045,-.035),P(-.08,.025),P(-.072,.07),P(.18,.07),P(.215,.045),P(.17,.018),P(.06,-.022)],
    stripe:[P(-.07,.06),P(.19,.06)], P};
}

function headDraw(ctx,F,pose,scale,skin,opacity) {
  const c = pose.head;
  const up = unit(sub(pose.head,pose.neck));
  const fw = {x:up.y,y:-up.x};
  const r = .105;
  const P = (u,v) => add(add(c,mul(fw,u*r)),mul(up,v*r));
  // nek
  const neck=[add(pose.shoulder,mul(fw,.045)),add(pose.neck,mul(fw,.04)),add(pose.neck,mul(fw,-.045)),add(pose.shoulder,mul(fw,-.05))];
  pathFrom(ctx,F,neck); fill(ctx,skin,SKIN.line);
  const face=[P(-.85,-.55),P(-1,.1),P(-.75,.8),P(0,1.05),P(.7,.8),P(.92,.25),P(1.08,-.05),P(.95,-.15),P(.9,-.45),P(.6,-.95),P(0,-1.05),P(-.5,-.9)];
  pathFrom(ctx,F,face); fill(ctx,skin,SKIN.line);
  const hair=[P(-1.02,-.25),P(-1,.35),P(-.6,.95),P(.1,1.12),P(.75,.82),P(.85,.45),P(.35,.55),P(-.1,.35),P(-.4,.05),P(-.55,-.35)];
  pathFrom(ctx,F,hair); fill(ctx,'#3a2c2a');
  const eye=F(P(.55,.18));
  ctx.beginPath(); ctx.arc(eye[0],eye[1],Math.max(1.2,scale*.009),0,2*Math.PI); ctx.fillStyle='#2b2120'; ctx.fill();
  const ear=F(P(-.2,0));
  ctx.beginPath(); ctx.ellipse(ear[0],ear[1],scale*.016,scale*.026,0,0,2*Math.PI); ctx.fillStyle='#d79c78'; ctx.fill();
  ctx.strokeStyle=SKIN.line; ctx.lineWidth=1; ctx.stroke();
}

let patternCache = new WeakMap();
function stripes(ctx) {
  if (patternCache.has(ctx)) return patternCache.get(ctx);
  const tile=document.createElement('canvas');
  tile.width=tile.height=10;
  const t=tile.getContext('2d');
  t.fillStyle='#f6cdc4'; t.fillRect(0,0,10,10);
  t.strokeStyle=MUSCLE.lang; t.lineWidth=3.2;
  t.beginPath(); t.moveTo(-2,12); t.lineTo(12,-2); t.moveTo(-7,7); t.lineTo(3,-3); t.moveTo(7,17); t.lineTo(17,7); t.stroke();
  const pattern=ctx.createPattern(tile,'repeat');
  patternCache.set(ctx,pattern);
  return pattern;
}

export function muscleShape(pose,id) {
  const m = muscles[id];
  const seg = segments(pose)[m.seg];
  const f = frame(seg);
  const width = u => seg.down ? lerp(seg.w0,seg.w1,Math.max(0,Math.min(1,u))) : .1;
  const top=[], bottom=[];
  const n=12;
  for (let i=0;i<=n;i++) {
    const t=i/n, u=lerp(m.s0,m.s1,t);
    const w=width(u);
    const c=m.kant*w*.42;
    const h=w*m.breed*.5*Math.sin(Math.PI*t)**.55;
    top.push(f.at(u,c+h)); bottom.push(f.at(u,c-h));
  }
  const tendon = m.pees ? [f.at(m.s1-.04,m.kant*seg.w1*.55),f.at(1.02,m.kant*seg.w1*.7)] : null;
  const mid = f.at((m.s0+m.s1)/2,m.kant*width((m.s0+m.s1)/2)*.42);
  return {points:[...top,...bottom.reverse()],mid,tendon};
}

export function jointPoint(pose,id) {
  const leg=pose.legs[0], arm=pose.arms[0];
  if (id==='enkel') return leg.ankle;
  if (id==='knie') return leg.knee;
  if (id==='heup') return pose.hip;
  if (id==='schouder') return pose.shoulder;
  if (id==='elleboog') return arm.elbow;
  if (id==='pols') return arm.hand;
  const f=frame({a:pose.hip,b:pose.shoulder,down:false});
  return f.at(.2,-.07);
}

/* Teken de hele sporter. opts: muscles {id:'kort'|'lang'|'vast'}, joints {id:1..3}, showMuscles, showJoints, ghost, numbers */
export function drawAthlete(ctx,F,pose,scale,opts={}) {
  const {active={},load={},showMuscles=false,showJoints=false,ghost=false,numbers=null,k=1} = opts;
  ctx.save();
  if (ghost) ctx.globalAlpha=.25;
  const segs = segments(pose);
  const farLeg = pose.legs[1], farArm = pose.arms[1];
  const farSegs = {
    dij:{a:{x:pose.hip.x-.02,y:pose.hip.y},b:farLeg.knee,w0:.074,w1:.05,down:true},
    scheen:{a:farLeg.knee,b:farLeg.ankle,w0:.052,w1:.031,down:true},
    bovenarm:{a:{x:pose.shoulder.x-.03,y:pose.shoulder.y},b:farArm.elbow,w0:.045,w1:.035,down:true},
    onderarm:{a:farArm.elbow,b:farArm.hand,w0:.036,w1:.025,down:true}
  };
  const clothAlpha = showMuscles && !ghost ? .28 : 1;
  const drawArm = (s,skin) => {
    pathFrom(ctx,F,limbPoints(s.bovenarm,{front:.18,back:.2,peakF:.55,peakB:.45})); fill(ctx,skin,SKIN.line);
    pathFrom(ctx,F,limbPoints(s.onderarm,{front:.2,back:.12,peakF:.25,peakB:.25})); fill(ctx,skin,SKIN.line);
    const hand=s.onderarm.b, dir=unit(sub(s.onderarm.b,s.onderarm.a));
    const [hx,hy]=F(add(hand,mul(dir,.045)));
    ctx.beginPath(); ctx.ellipse(hx,hy,scale*.05,scale*.032,Math.atan2(-dir.y,dir.x),0,2*Math.PI); fill(ctx,skin,SKIN.line);
  };
  const drawLeg = (s,leg,skin) => {
    pathFrom(ctx,F,limbPoints(s.scheen,{front:.08,back:.5,peakF:.4,peakB:.28})); fill(ctx,skin,SKIN.line);
    pathFrom(ctx,F,limbPoints(s.dij,{front:.22,back:.18,peakF:.45,peakB:.35})); fill(ctx,skin,SKIN.line);
    const shoe=shoePoints(leg);
    pathFrom(ctx,F,shoe.sole); fill(ctx,'#2a3f54','#17283a');
    ctx.beginPath(); shoe.stripe.forEach((p,i)=>{const [x,y]=F(p); i?ctx.lineTo(x,y):ctx.moveTo(x,y);});
    ctx.strokeStyle='#f3e6d4'; ctx.lineWidth=Math.max(1.5,scale*.012); ctx.stroke();
    // broekspijp
    ctx.save(); ctx.globalAlpha*=clothAlpha;
    const short={...s.dij,b:between(s.dij.a,s.dij.b,.42),w0:s.dij.w0*1.18,w1:s.dij.w0*1.08};
    pathFrom(ctx,F,limbPoints(short,{front:.05,back:.05})); fill(ctx,'#2f4b68','#1b2f45');
    ctx.restore();
  };
  drawArm(farSegs,SKIN.far);
  drawLeg(farSegs,farLeg,SKIN.far);
  // romp
  pathFrom(ctx,F,torsoPoints(pose)); fill(ctx,SKIN.near,SKIN.line);
  ctx.save(); ctx.globalAlpha*=clothAlpha;
  const tp=torsoPoints(pose);
  pathFrom(ctx,F,tp); fill(ctx,'#2f7a8f','#1a4a5a');
  ctx.restore();
  drawLeg(segs,pose.legs[0],SKIN.near);
  headDraw(ctx,F,pose,scale,SKIN.near);
  // spieren van romp en been (vóór de arm)
  const order = Object.keys(muscles);
  const legend = numbers || [];
  const paintMuscle = id => {
    const state = active[id];
    if (!state && !showMuscles) return;
    const shape = muscleShape(pose,id);
    pathFrom(ctx,F,shape.points);
    if (!state) { ctx.fillStyle=MUSCLE.rust; ctx.globalAlpha=ghost ? .25 : .85; ctx.fill(); ctx.globalAlpha=ghost ? .25 : 1; ctx.strokeStyle=MUSCLE.rustlijn; ctx.lineWidth=1; ctx.stroke(); }
    else {
      ctx.fillStyle = state==='lang' ? stripes(ctx) : MUSCLE[state];
      ctx.fill();
      ctx.strokeStyle = state==='vast' ? '#7d2017' : '#5e130e';
      ctx.lineWidth = 1.6;
      ctx.setLineDash(state==='vast'?[4,3]:[]);
      ctx.stroke(); ctx.setLineDash([]);
    }
    if (shape.tendon && (state || showMuscles)) {
      const [a,b]=shape.tendon.map(F);
      ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b);
      ctx.strokeStyle=state?'#7d2017':MUSCLE.rustlijn; ctx.lineWidth=Math.max(2,scale*.014); ctx.stroke();
    }
  };
  const armMuscles = ['deltaspier','biceps','triceps'];
  if (!ghost) order.filter(id=>!armMuscles.includes(id)).forEach(paintMuscle);
  drawArm(segs,SKIN.near);
  ctx.save(); ctx.globalAlpha*=clothAlpha;
  const sleeve={...segs.bovenarm,b:between(segs.bovenarm.a,segs.bovenarm.b,.18),w0:.055,w1:.05};
  pathFrom(ctx,F,limbPoints(sleeve,{front:0,back:0})); fill(ctx,'#2f7a8f','#1a4a5a');
  ctx.restore();
  if (!ghost) armMuscles.forEach(paintMuscle);
  // nummers bij de actieve spieren
  if (!ghost && legend.length) {
    legend.forEach((id,i)=>{
      if (!muscles[id]) return;
      const [x,y]=F(muscleShape(pose,id).mid);
      label(ctx,x,y,String(i+1),'#5e130e',k);
    });
  }
  if (showJoints && !ghost) {
    for (const id of Object.keys(joints)) {
      const level = load[id];
      if (!level) continue;
      const [x,y]=F(jointPoint(pose,id));
      ring(ctx,x,y,scale,level,k);
      ctx.beginPath(); ctx.arc(x,y,2.5,0,2*Math.PI); ctx.fillStyle=JOINT; ctx.fill();
    }
  }
  ctx.restore();
}

function ring(ctx,x,y,scale,level,k) {
  const r=Math.min(14,Math.max(6,scale*.042));
  ctx.beginPath(); ctx.arc(x,y,r,0,2*Math.PI);
  ctx.strokeStyle='#ffffff'; ctx.lineWidth=([0,4,7,11][level]+3)*k; ctx.stroke();
  ctx.strokeStyle=JOINT; ctx.lineWidth=[0,2.5,5,8.5][level]*k; ctx.stroke();
  ctx.beginPath(); ctx.arc(x,y,2.5*k,0,2*Math.PI); ctx.fillStyle=JOINT; ctx.fill();
}

export function label(ctx,x,y,text,color='#16233b',k=1) {
  ctx.save();
  const size=Math.round(13*k), hh=Math.round(18*k);
  ctx.font=`700 ${size}px "Atkinson Hyperlegible", sans-serif`;
  const w=Math.max(hh,ctx.measureText(text).width+8*k);
  ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x-w/2,y-hh/2,w,hh,hh/2) : ctx.rect(x-w/2,y-hh/2,w,hh);
  ctx.fillStyle='#ffffff'; ctx.fill();
  ctx.strokeStyle=color; ctx.lineWidth=1.5; ctx.stroke();
  ctx.fillStyle=color; ctx.textAlign='center'; ctx.textBaseline='middle';
  ctx.fillText(text,x,y+.5);
  ctx.restore();
}

/* Vooraanzicht van een landing: laat zien of de knieën boven de voeten blijven. */
export function drawFront(ctx,F,pose,scale,{kneeIn=0,active={},load={},showMuscles=false,showJoints=false,numbers=[],k=1}={}) {
  const hipY=pose.hip.y, ankleY=pose.legs[0].ankle.y;
  // Van voren lijkt een gebogen bovenbeen korter; houd een minimale lengte zodat het been leesbaar blijft.
  const kneeY=Math.min(pose.legs[0].knee.y,hipY-.26);
  const sh=pose.shoulder.y;
  const kneeX = .11-kneeIn*.13;
  const parts = side => {
    const s = side;
    const hip={x:.095*s,y:hipY}, knee={x:kneeX*s,y:kneeY}, ankle={x:.12*s,y:ankleY};
    return {hip,knee,ankle};
  };
  const legs=[parts(-1),parts(1)];
  // romp
  const torso=[{x:-.17,y:sh},{x:.17,y:sh},{x:.14,y:sh-.25},{x:.15,y:hipY+.02},{x:-.15,y:hipY+.02},{x:-.14,y:sh-.25}];
  pathFrom(ctx,F,torso); fill(ctx,SKIN.near,SKIN.line);
  ctx.save(); if (showMuscles) ctx.globalAlpha=.28; pathFrom(ctx,F,torso); fill(ctx,'#2f7a8f','#1a4a5a'); ctx.restore();
  for (const s of [-1,1]) {
    const arm={a:{x:.19*s,y:sh-.02},b:{x:.24*s,y:sh-.33},w0:.045,w1:.036,down:true};
    const fore={a:arm.b,b:{x:.26*s,y:sh-.6},w0:.037,w1:.026,down:true};
    pathFrom(ctx,F,limbPoints(arm)); fill(ctx,SKIN.near,SKIN.line);
    pathFrom(ctx,F,limbPoints(fore)); fill(ctx,SKIN.near,SKIN.line);
  }
  const [hx,hy]=F({x:0,y:pose.head.y});
  ctx.beginPath(); ctx.ellipse(hx,hy,scale*.085,scale*.11,0,0,2*Math.PI); fill(ctx,SKIN.near,SKIN.line);
  ctx.beginPath(); ctx.ellipse(hx,hy-scale*.05,scale*.088,scale*.07,0,Math.PI,2*Math.PI); fill(ctx,'#3a2c2a');
  legs.forEach(l=>{
    const thigh={a:l.hip,b:l.knee,w0:.075,w1:.05,down:true}, shin={a:l.knee,b:l.ankle,w0:.05,w1:.032,down:true};
    pathFrom(ctx,F,limbPoints(shin)); fill(ctx,SKIN.near,SKIN.line);
    pathFrom(ctx,F,limbPoints(thigh)); fill(ctx,SKIN.near,SKIN.line);
    const [ax,ay]=F(l.ankle);
    ctx.beginPath(); ctx.ellipse(ax+(l.ankle.x>0?4:-4),ay+scale*.045,scale*.06,scale*.035,0,0,2*Math.PI); fill(ctx,'#2a3f54','#17283a');
    if (active.quadriceps || showMuscles) {
      const f=frame(thigh);
      const pts=[]; for(let i=0;i<=10;i++){const u=.2+.75*i/10;pts.push(f.at(u,.03*Math.sin(Math.PI*i/10)));}
      for(let i=10;i>=0;i--){const u=.2+.75*i/10;pts.push(f.at(u,-.03*Math.sin(Math.PI*i/10)));}
      pathFrom(ctx,F,pts);
      if (active.quadriceps) { ctx.fillStyle=active.quadriceps==='lang'?stripes(ctx):MUSCLE[active.quadriceps]; ctx.fill(); ctx.strokeStyle='#5e130e'; ctx.lineWidth=1.4; ctx.stroke(); }
      else { ctx.fillStyle=MUSCLE.rust; ctx.fill(); }
    }
    ctx.save(); if (showMuscles) ctx.globalAlpha=.28;
    pathFrom(ctx,F,limbPoints({...thigh,b:between(thigh.a,thigh.b,.3),w0:.085,w1:.08})); fill(ctx,'#2f4b68','#1b2f45');
    ctx.restore();
  });
  if (numbers.includes('quadriceps')) {
    const [x,y]=F(between(legs[1].hip,legs[1].knee,.6));
    label(ctx,x,y,String(numbers.indexOf('quadriceps')+1),'#5e130e',k);
  }
  if (showJoints && load.knie) legs.forEach(l=>{
    const [x,y]=F(l.knee);
    ring(ctx,x,y,scale,load.knie,k);
  });
  // hulplijn: knie boven de voet?
  return legs;
}
