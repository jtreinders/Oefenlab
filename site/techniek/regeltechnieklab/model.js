const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
export const dt = 0.02;
export const rpm = 60 / (2 * Math.PI);
export const defaults = {
  plant:'heat', kind:'PI', target:25, kp:0.23, ki:0.035, kd:0.02, ambient:19,
  power:3000, loss:140, capacity:2100, hysteresis:1, open:0.35,
  area:0.45, inflow:0.075, outlet:0.013, maxTorque:7, inertia:0.28, friction:0.022,
  load:1.5, disturbance:1, noise:0, tau:4, damping:0.37, omega:0.8, delay:0,
  period:dt, quant:0, filter:0, anti:true, feed:false
};
export const initial = p => ({
  t:0, n:0, angle:0, moved:[0,0], y:{heat:p.ambient,tank:0.24,motor:0,second:0}[p.plant], velocity:0,
  measured:null, error:0, sum:0, u:0, terms:[0,0,0,0], switches:0, energy:0,
  absError:0, peak:0, lastOutside:0
});
export const targetFor = {heat:25,tank:0.78,motor:135,second:0.65};
export const targetUnit = {heat:'°C',tank:'m',motor:'omw/min',second:''};
export function disturbanceAt(p,t){return t >= 12 ? p.disturbance : 0;}
export function flows(p,s) {
  const d=disturbanceAt(p,s.t);
  return [p.inflow*Math.max(0,s.u),p.outlet*(1+d)*Math.sqrt(2*9.81*Math.max(0,s.y))];
}
function feedforward(p,d) {
  if (!p.feed) return 0;
  if (p.plant==='heat') return (p.loss*(p.target-p.ambient)+300*d)/p.power;
  if (p.plant==='tank') return p.outlet*(1+d)*Math.sqrt(2*9.81*p.target)/p.inflow;
  if (p.plant==='motor') return (p.load+d+p.friction*p.target/rpm)/p.maxTorque;
  return p.target-d*0.18;
}
export function step(p,s) {
  const periodSteps=Math.max(1,Math.round(p.period/dt));
  const d=disturbanceAt(p,s.t);
  const schakel=p.kind==='Aan-uit'||p.kind==='Thermostaat';
  const low=schakel || p.plant!=='heat'?0:-1;
  if (s.n % periodSteps===0) {
    const sample=periodSteps*dt;
    const raw=s.y+p.noise*(0.62*Math.sin(23*s.t)+0.38*Math.sin(41*s.t));
    const quantized=p.quant ? Math.round(raw/p.quant)*p.quant : raw;
    const old=s.measured;
    s.measured=old===null ? quantized : old+sample/(sample+p.filter)*(quantized-old);
    s.error=p.target-s.measured;
    const [P,I,D,F]=[p.kp*s.error, (p.kind==='PI'||p.kind==='PID')?p.ki:0,
      p.kind==='PID'&&old!==null?-p.kd*(s.measured-old)/sample:0,feedforward(p,d)];
    const candidate=s.sum+I*s.error*sample;
    const requested=P+candidate+D+F;
    if (!p.anti || (requested<=1 && requested>=low) || (requested>1 && s.error<0) || (requested<low && s.error>0)) s.sum=candidate;
    s.terms=[p.kind==='Open'||schakel?0:P,s.sum,D,F];
    const oldU=s.u;
    if (p.kind==='Open') s.u=p.open;
    else if (schakel) {
      // Aan-uit verwarmt of koelt; een thermostaat thuis zet de kachel alleen aan of uit.
      if (s.measured<=p.target-p.hysteresis/2) s.u=1;
      else if (s.measured>=p.target+p.hysteresis/2) s.u=p.kind==='Thermostaat'?0:-1;
    } else s.u=clamp(s.terms.reduce((a,b)=>a+b,0),low,1);
    if (schakel&&oldU!==s.u) s.switches++;
  }
  let watts;
  switch (p.plant) {
    case 'heat': {
      const equilibrium=p.ambient+(s.u*p.power-300*d)/p.loss;
      s.y=equilibrium+(s.y-equilibrium)*Math.exp(-dt*p.loss/p.capacity);
      watts=p.power*Math.abs(s.u);
      break;
    }
    case 'tank': {
      const [inlet,outlet]=flows(p,s);
      s.y=clamp(s.y+(inlet-outlet)*dt/p.area,0,1.4);
      s.moved=[s.moved[0]+inlet*dt,s.moved[1]+outlet*dt]; // doorgestroomd volume voor het beeld
      watts=150*Math.abs(s.u); // onderwijsaanname voor de pomp
      break;
    }
    case 'motor': {
      const balance=(s.u*p.maxTorque-p.load-d)/p.friction;
      s.y=Math.max(0,(balance+(s.y/rpm-balance)*Math.exp(-dt*p.friction/p.inertia))*rpm);
      s.angle=(s.angle+s.y/60*360*dt)%3600;
      watts=s.u*p.maxTorque*s.y/rpm;
      break;
    }
    default:
      s.velocity+=dt*(p.omega**2*(s.u+d*0.18-s.y)-2*p.damping*p.omega*s.velocity);
      s.y+=dt*s.velocity;
      watts=s.u**2; // inspanningsindex voor genormaliseerd model
  }
  s.n++;
  s.t=s.n*dt;
  s.energy+=watts*dt;
  const error=Math.abs(p.target-s.y);
  s.absError+=dt*error;
  s.peak=Math.max(s.peak,(s.y-p.target)/Math.max(Math.abs(p.target),0.01));
  if (error>0.02*Math.abs(p.target)) s.lastOutside=s.t;
  return s;
}

export function response(t,{order,tau,omega,damping,delay}) {
  const x = t - delay;
  if (x<=0) return 0;
  if (order==='1') return 1-Math.exp(-x/tau);
  const z=damping;
  if (Math.abs(z-1)<1e-8) return 1-Math.exp(-omega*x)*(1+omega*x);
  const q=omega*Math.sqrt(Math.abs(1-z*z));
  if (z<1) return 1-Math.exp(-z*omega*x)*(Math.cos(q*x)+z*omega*Math.sin(q*x)/q);
  const a=-z*omega+q, b=-z*omega-q;
  return 1+(b*Math.exp(a*x)-a*Math.exp(b*x))/(a-b);
}
export function frequency(w,p) {
  const taus=[p.tau,p.tau/3];
  const gain=p.gain/taus.reduce((a,t)=>a*Math.hypot(1,w*t),1);
  const phase=-taus.reduce((a,t)=>a+Math.atan(w*t),w*p.delay);
  return {gain, db:20*Math.log10(gain), phase, degrees:phase*180/Math.PI};
}
function crossing(fn,target) {
  let lo=1e-8, hi=1;
  if (fn(lo)<=target) return null;
  while (fn(hi)>target && hi<1e6) hi*=2;
  if (fn(hi)>target) return null;
  for(let i=0;i<60;i++) {
    const mid=Math.sqrt(lo*hi);
    if(fn(mid)>target) lo=mid; else hi=mid;
  }
  return Math.sqrt(lo*hi);
}
export function margins(p) {
  const wg=crossing(w=>frequency(w,p).db,0);
  const wp=p.delay>0?crossing(w=>frequency(w,p).degrees,-180):null;
  return {phase:wg===null?null:180+frequency(wg,p).degrees,
    gain:wp===null?Infinity:-frequency(wp,p).db};
}
