const assert=require('node:assert/strict'),m=require('../hefbomen-work/model.js');
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} ≠ ${b}`);
for(const [a,l,sign] of [[-90,2,-1],[-30,1,-1],[0,0,0],[90,2,1],[180,0,0]]){const r=m.arm(.5,2.5,a);near(r.l,l);assert.equal(r.momentSign,sign);near((r.x-.5)*Math.cos(a*Math.PI/180)+r.y*Math.sin(a*Math.PI/180),0);}
let b=m.balance({pivot:.8,left:.2,right:2.8,F1:200,F2:25,mass:10});near(b.ccw,120);near(b.cw,120);near(b.net,0);
b=m.balance({pivot:1.5,weights:[{x:.5,mass:5},{x:2,mass:10}],mass:20});near(b.net,0);near(b.items.at(-1).moment,0);
for(const kind of Object.keys(m.kinds)){
 const base=m.pulleyGeometry(kind,0);
 for(const s of [0,.1,.5,1]){
  const geo=m.pulleyGeometry(kind,s),p=m.pulley(geo.n,30,s);
  assert.equal(geo.n,m.kinds[kind].n);near(geo.ropeLength,base.ropeLength);near(p.force*s,p.load*geo.height);near(geo.height,p.height);
  assert.equal(geo.free.direction,kind==='loose'?-1:1);
  if(s>0)assert.equal(Math.sign(geo.free.y-base.free.y),geo.free.direction);
  const last=geo.segments.at(-1);assert.deepEqual(last.b,[geo.free.x,geo.free.y]);
  assert(geo.segments.every(t=>t.a[0]===t.b[0]));
 }
}
assert.equal(m.buildPulley(1,true,'moving').kind,'three');assert.equal(m.buildPulley(3,true,'ceiling').kind,'six');assert(m.buildPulley(2,false,'ceiling').error);assert(m.buildPulley(3,true,'moving').error);
console.log('PASS: armen, momenttekens, balkmassa, gewichten, zes touwvoeringen, constante touwlengte, arbeid en bouwvalidatie');
