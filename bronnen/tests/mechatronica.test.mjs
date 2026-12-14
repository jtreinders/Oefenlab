import test from 'node:test';
import assert from 'node:assert/strict';
import {forward,inverse,dist,trajectory,collision,limits,home,grip,objects} from '../../site/techniek/roboticalab/model.js';
import {parse,execute,tasks,stations} from '../../site/techniek/roboticalab/programma.js';
import {modules as robot} from '../../site/techniek/roboticalab/lessen.js';
import {modules as control} from '../../site/techniek/regeltechnieklab/lessen.js';
import {defaults,initial,step,dt,flows,response,frequency,margins} from '../../site/techniek/regeltechnieklab/model.js';
import {systems} from '../../site/techniek/storingsdiagnoselab/scenarios.js';
import {electrical,heatPump,vibrations} from '../../site/techniek/storingsdiagnoselab/scenario-model.js';
import {investigation,measure,compatible,diagnose,repair,quality} from '../../site/techniek/mechatronica/diagnose.js';

const near=(actual,expected,tol=1e-8)=>assert.ok(Math.abs(actual-expected)<tol,`${actual} ≠ ${expected}`);
const sim=(p,seconds)=>{
  const s=initial(p);
  for(let i=0;i<Math.round(seconds/dt);i++)step(p,s);
  return s;
};

test('Directe robotkinematica, dimensies en rotatiematrix',()=>{
  assert.ok(dist(forward([0,0,0,0,0,0]).tcp,[1.11,0,.37])<1e-10);
  assert.ok(dist(forward([90,0,0,0,0,0]).tcp,[0,1.11,.37])<1e-10);
  const a=forward(home), b=forward([...home.slice(0,3),37,-51,91]);
  assert.deepEqual(a.tcp,b.tcp);
  b.rotation.forEach(row=>near(Math.hypot(...row),1));
  near(b.rotation[0].reduce((acc,v,i)=>acc+v*b.rotation[1][i],0),0);
});
test('Inverse robotkinematica neemt ook de achterwaartse orientatie mee',()=>{
  let seed=444;
  const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32);
  for(let i=0;i<512;i++){
    const q=limits.map(([min,max])=>min+(max-min)*rand());
    const tcp=forward(q).tcp;
    const solutions=inverse(tcp).solutions;
    assert.ok(solutions.some(sol=>dist(sol.q.slice(0,3),q.slice(0,3))<1e-7));
    for(const result of solutions){
      assert.ok(dist(forward(result.q).tcp,tcp)<1e-7);
      assert.ok(result.q.every((v,i)=>v>=limits[i][0]&&v<=limits[i][1]));
    }
  }
  assert.equal(inverse([2,0,.37]).solutions.length,0);
  assert.equal(inverse([1.11,0,.37]).singular,true);
  assert.ok(inverse([.81,-.22,.68]).solutions.length>=2);
  assert.ok(inverse([-.14,0,.37]).reason.includes('gewrichtsstanden'));
});
test('Traject behoudt eindpunten, snelheids- en versnellingsschaling',()=>{
  const points=[[.82,-.3,.52],[.75,.22,.59]];
  const fast=trajectory(points,{seconds:2}), slow=trajectory(points,{seconds:4});
  for(const plan of [fast,slow,trajectory(points,{space:'joint'}),trajectory([points[0],[.7,0,.84],[.75,.1,.76],points[1]],{shape:'curve'})]){
    assert.equal(plan.error,undefined);
    assert.ok(dist(plan.frames[0].tcp,points[0])<1e-8);
    assert.ok(dist(plan.frames.at(-1).tcp,points[1])<1e-8);
  }
  const max=(plan,key)=>Math.max(...plan.frames.map(f=>f[key]));
  near(max(fast,'speed')/max(slow,'speed'),2,.01);
  near(max(fast,'acceleration')/max(slow,'acceleration'),4,.01);
  const cartMid=fast.frames[fast.frames.length>>1].tcp;
  const joint=trajectory(points,{space:'joint',seconds:2});
  assert.ok(dist(cartMid,joint.frames[joint.frames.length>>1].tcp)>.01);
  assert.ok(trajectory([points[0],[1.5,0,.9]]).error);
});
test('Virtuele cel detecteert een botsing onderweg en laat een omweg passeren',()=>{
  const a=[.88,-.39,.46],b=[.88,.36,.46],m=[.72,-.03,.86];
  assert.equal(collision(inverse(a).solutions[0].q),'');
  assert.equal(collision(inverse(b).solutions[0].q),'');
  assert.equal(trajectory([a,b],{cell:true}).collisionAt?.hit,'Opslagbak');
  assert.equal(trajectory([a,m,b],{cell:true}).collisionAt,null);
});
test('Grijpkracht schaalt met massa en materiaalkeuze',()=>{
  near(grip('parallel',objects.box,100,.5,0).required,19.62);
  near(grip('parallel',{...objects.box,mass:2},100,.5,0).required,39.24);
  assert.equal(grip('magnet',objects.plate,100,.5,0).ok,false);
  assert.equal(grip('vacuum',objects.carton,100,.5,0).ok,false);
  assert.equal(grip('parallel',objects.box,100,.5,.1).ok,false);
});
test('Alle begeleide programmaopdrachten hebben een uitvoerbare oplossing',()=>{
  const programs=[
    'GA PAK\nGA THUIS','GA PAK\nGRIJP DICHT','GA HOOG\nWACHT 2',
    'GA PAK\nGRIJP DICHT\nGA HOOG\nGA LEG\nGRIJP OPEN',
    'HERHAAL 3\nGA HOOG\nEINDE','GA PAK\nALS SENSOR\nGRIJP DICHT\nEINDE',
    'ZET TELLER 0\nHERHAAL 3\nTEL TELLER 1\nEINDE',
    'ZET TELLER 2\nALS TELLER >= 2\nGA LEG\nEINDE'
  ];
  tasks.forEach((task,i)=>{const p=parse(programs[i]);assert.ok(task[3](execute(p),p),task[0]);});
  assert.equal(execute(parse('ALS SENSOR\nGRIJP DICHT\nEINDE')).state.part,'PAK');
  assert.throws(()=>parse('HERHAAL 2\nGA PAK'),/EINDE/);
  assert.throws(()=>parse('GA ANDERE'),/onbekende/);
  assert.throws(()=>execute(parse('HERHAAL 12\nHERHAAL 12\nTEL TELLER 1\nTEL TELLER 1\nEINDE\nEINDE')),/160/);
  for(const point of Object.values(stations)) assert.ok(inverse(point).solutions.length);
});
test('Energiebalans en analytische eerste-ordetijdconstante zijn consistent',()=>{
  const p={...defaults,kind:'Open',power:1000,ambient:20,loss:100,capacity:400,open:.6,disturbance:0};
  const s=sim(p,4);
  near(s.y,20+6*(1-Math.exp(-1)));
  near(s.energy,2400);
  near(response(6,{order:'1',delay:2,tau:4}),1-Math.exp(-1));
});
test('Niveaumodel gebruikt massabalans en uitstroming door drukhoogte',()=>{
  const p={...defaults,plant:'tank',kind:'Open',open:.52,disturbance:0};
  const s=initial(p);
  s.u=p.open;
  const [a,b]=flows(p,s),volume=s.y*p.area;
  step(p,s);
  near(s.y*p.area-volume,(a-b)*dt);
  near(b,p.outlet*Math.sqrt(2*9.81*.24));
});
test('PID-action met teken, sample-hold, integrator en verzadiging',()=>{
  const p={...defaults,plant:'second',kind:'PID',kp:.35,ki:.2,kd:.12,target:.65,disturbance:0,period:.1};
  const s=initial(p);
  step(p,s);
  near(s.terms[0],.35*.65);near(s.terms[1],.2*.65*.1);assert.equal(s.terms[2],0);
  const old=s.u;
  for(let i=1;i<5;i++){step(p,s);near(s.u,old);}
  step(p,s);
  assert.ok(s.terms[2]<0);
  const capped={...p,kp:4,ki:2,target:15};
  assert.equal(sim(capped,6).sum,0);
  assert.ok(sim({...capped,anti:false},6).sum>20);
});
test('PI vermindert stationaire fout, hysterese beperkt onnodig schakelen',()=>{
  const p={...defaults,disturbance:0};
  const proportional=sim({...p,kind:'P'},60);
  const integral=sim({...p,kind:'PI'},60);
  assert.ok(Math.abs(integral.y-p.target)<Math.abs(proportional.y-p.target));
  const thermostat={...p,kind:'Aan-uit',capacity:550};
  assert.ok(sim({...thermostat,hysteresis:2},30).switches < sim({...thermostat,hysteresis:0},30).switches);
});
test('Numerieke grensgevallen blijven eindig en begrensd',()=>{
  for(const plant of ['heat','tank','motor','second']) for(const kind of ['Open','Aan-uit','P','PI','PID']){
    for(const period of [.02,.1,2]){
      const p={...defaults,plant,kind,delay:0,period,omega:3,damping:.05,kp:4,ki:2,kd:3,noise:2,quant:.1,disturbance:3,
        target:{heat:35,tank:1.3,motor:250,second:1.1}[plant]};
      const s=sim(p,60);
      assert.ok(Object.values(s).filter(v=>typeof v==='number').every(Number.isFinite));
      assert.ok(Math.abs(s.u)<=1);
      if(plant==='tank')assert.ok(s.y>=0&&s.y<=1.4);
      if(plant==='motor')assert.ok(s.y>=0);
    }
  }
});
test('Analytische stapresponsen en margepunten',()=>{
  near(response(1,{order:'2',omega:1,damping:1,delay:0}),1-2/Math.E);
  const z=.4,w=2,tp=Math.PI/(w*Math.sqrt(1-z*z));
  near(response(tp,{order:'2',omega:w,damping:z,delay:0})-1,Math.exp(-z*Math.PI/Math.sqrt(1-z*z)));
  near(response(40,{order:'2',omega:2,damping:1.5,delay:1}),1,1e-7);
  const unstable={order:'2',omega:1,damping:-.2,delay:0};
  const firstPeak=Math.PI/Math.sqrt(1-unstable.damping**2);
  assert.ok(response(3*firstPeak,unstable)>response(firstPeak,unstable));
  near(response(Math.PI,{...unstable,damping:0}),2);
  const p={gain:3,tau:1.5,delay:.35};
  assert.ok(margins(p).gain>0&&margins(p).phase>0);
  assert.ok(margins({...p,gain:10,delay:1.5}).phase<0);
  assert.equal(margins({...p,delay:0}).gain,Infinity);
  near(frequency(1,p).phase-frequency(1,{...p,delay:0}).phase,-p.delay);
});
test('Schakeling, drukmodel en FFT komen overeen met bronwaarden',()=>{
  const v=electrical();
  near(v.wire+v.relay+v.switch+v.load+v.return,v.source,.025);
  assert.ok(electrical(24,1e9).current<.01);
  const w=heatPump();
  assert.ok(w.low<w.high);
  near(w.cop,w.heat/w.power,.006);
  const {spectrum,rms}=vibrations([[25,3],[87,.5]]);
  near(spectrum[25].a,3);near(spectrum[87].a,.5);
  near(rms,Math.sqrt((3**2+.5**2)/2));
});
test('Iedere diagnose is onderscheidbaar, reproduceerbaar en controleerbaar na herstel',()=>{
  for(const system of systems)for(const current of system.cases){
    const state=investigation(system,current);
    assert.equal(diagnose(state,current.id).ok,false);
    assert.equal(repair(state),false);
    state.hypothesis.add(current.id);
    for(const p of system.points){
      assert.notEqual(current.normal[p.id],undefined);
      assert.notEqual(current.values[p.id],undefined);
      assert.equal(measure(state,p.id,p.mode).value,current.values[p.id]);
    }
    const candidate=system.cases.find(x=>x!==current);
    assert.equal(compatible(state,candidate),false);
    state.excluded.add(candidate.id);
    assert.equal(diagnose(state,current.id).ok,true,current.id);
    assert.equal(repair(state),true);
    const point=system.points.find(p=>!Object.is(current.values[p.id],current.normal[p.id]));
    assert.equal(measure(state,point.id,point.mode).value,current.normal[point.id]);
    assert.ok(quality(state).every(([,passed])=>passed),current.id);
  }
});
test('Diagnose telt onjuiste metingen en ondersteunt meerdere meetpaden',()=>{
  const electricalLab=systems[0], current=electricalLab.cases[0];
  const a=investigation(electricalLab,current), b=investigation(electricalLab,current);
  const measureBy=(state,id)=>{
    const point=state.system.points.find(p=>p.id===id);
    return measure(state,id,point.mode);
  };
  measureBy(a,'wire');assert.ok(diagnose(a,current.id).ok);
  measureBy(b,'current');measureBy(b,'wire');assert.ok(diagnose(b,current.id).ok);
  assert.equal(measure(b,'source','Stroom').valid,false);
  measureBy(b,'wire');assert.equal(b.unnecessary,2);
});
test('Eenendertig modules en 248 verschillende opdrachten (met de thermostaat-instap)',()=>{
  assert.equal(robot.length+control.length+systems.length,31);
  assert.equal(control[0].id,'thermostaat');
  const questions=[...robot,...control].flatMap(m=>m.questions);
  assert.equal(questions.length+tasks.length+systems.flatMap(s=>s.cases).length,248);
  assert.equal(new Set(questions.map(q=>q.prompt)).size,questions.length);
  assert.ok(questions.every(q=>q.options.length===3&&q.options.every(Boolean)&&q.feedback));
  for(const system of systems)assert.equal(new Set(system.cases.map(c=>c.cause)).size,8);
});
