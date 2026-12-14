import test from 'node:test';
import assert from 'node:assert/strict';
import {modules as pumps} from '../../site/techniek/pompenlab/modules.js';
import {modules as pneumatics} from '../../site/techniek/pneumatieklab/modules.js';
import {modules as turbines} from '../../site/techniek/turbinelab/modules.js';
import {cavitation, centrifugal, gear, reciprocating, vaporPressure} from '../../site/techniek/pompenlab/model.js';
import {atmospheric, compressor, cylinder, vacuum, valve, diagnoseMotion} from '../../site/techniek/pneumatieklab/model.js';
import {solve} from '../../site/techniek/pneumatieklab/schakeling.js';
import {brayton, plant, propulsion, water} from '../../site/techniek/turbinelab/model.js';

const near=(actual,expected,tolerance=1e-8)=>assert.ok(Math.abs(actual-expected)<tolerance,`${actual} ≈ ${expected}`);

test('pompen: pomp- en systeemhoogte vallen samen in elk werkpunt',()=>{
  const base={n:1500,k:0.035};
  const single=centrifugal(base);
  const series=centrifugal({...base,arrangement:'Serie'});
  const parallel=centrifugal({...base,arrangement:'Parallel'});
  for(const r of [single,series,parallel]){
    near(r.head,r.shutoff-r.curvature*r.q**2);
    near(r.head,r.resistance*r.q**2);
    near(r.power,r.dp*1000*r.q/3600);
    assert.ok(r.shaft>=r.power);
  }
  near(series.shutoff,2*single.shutoff);
  near(parallel.free,2*single.free);
  near(centrifugal({...base,n:0}).power,0);
  near(centrifugal({...base,n:750}).q,single.q/2);
});

test('pompen: volumebalans, klepfasen en cavitatiedrempel',()=>{
  const g=gear({n:1500,v:12,back:5,leak:0.1});
  near(g.q+g.slip,g.theoretical);
  const p={d:62,s:45,n:80,back:5};
  assert.ok(reciprocating(p,.2).intake);
  assert.ok(reciprocating(p,.8).delivery);
  near(reciprocating({...p,n:0},.8).instant,0);
  near(Array.from({length:2000},(_,i)=>reciprocating(p,i/2000).instant).reduce((a,b)=>a+b)/2000,reciprocating(p,.2).q,0.0001);
  near(vaporPressure(20),2.339,0.025);
  const safe=cavitation({suction:140,temp:60,n:1500,k:0.012});
  const poor=cavitation({suction:52,temp:60,n:1500,k:0.012});
  assert.equal(safe.severity,0);
  assert.ok(poor.severity>0 && poor.head<safe.head && poor.q<safe.q);
  assert.equal(cavitation({suction:9,temp:80,n:0,k:0.05}).severity,0);
  const boiling=cavitation({suction:12,temp:90,n:1500,k:0.012});
  assert.ok(boiling.bulkBoiling);
  near(boiling.q,0);
});

test('pneumatiek: aparte drukreferenties, werkzame oppervlakken en houdkracht',()=>{
  const comp={type:'Zuigercompressor',n:900,temp:20,pressure:6};
  near(compressor(comp,.48).pressure,atmospheric);
  near(compressor(comp,.99).pressure,6+atmospheric);
  near(compressor({...comp,n:0},.99).intake,0);
  const p={type:'Dubbelwerkend',pressure:6,d:50,load:100,q:50,stroke:300};
  const extension=cylinder({...p,direction:'Uitschuiven'},.2);
  const retraction=cylinder({...p,direction:'Inschuiven'},.2);
  assert.ok(extension.force>retraction.force && extension.speed<retraction.speed);
  near(cylinder({...p,direction:'Uitschuiven',load:2000},1).position,0);
  near(cylinder({...p,direction:'Uitschuiven'},10).speed,0);
  const cup={object:'Glasplaat',d:60,supply:6,leak:0};
  const r=vacuum(cup);
  near(r.theory,r.delta*1000*Math.PI*0.03**2);
  assert.ok(vacuum({...cup,leak:2}).theory<r.theory);
  near(diagnoseMotion(4,4,270).position,135);
  near(diagnoseMotion(4,8,270).position,270);
  near(diagnoseMotion(4,8,270).speed,0);
  near(diagnoseMotion(5,8,270).position,135);
});

test('pneumatiek: ventielstanden en netwerkdruk',()=>{
  assert.deepEqual(valve({type:'5/3 (gesloten midden)',position:'Midden'}),[]);
  assert.deepEqual(valve({type:'5/2',position:'A'}),[['1','2'],['4','5']]);
  assert.deepEqual(valve({type:'5/2',position:'B'}),[['1','4'],['2','3']]);
  assert.deepEqual(valve({type:'3/2 (NC)',position:'A'}),[['2','3']]);
  assert.deepEqual(valve({type:'Smoor-terugslag',position:'A',open:0}),[]);
  assert.deepEqual(valve({type:'Smoor-terugslag',position:'B',open:0}),[['2','1']]);
  const parts=[{type:'Persluchtbron'},{type:'Drukregelaar'},{type:'5/2-ventiel'},{type:'Cilinder'}];
  const wires=[['0:1','1:1'],['1:2','2:1'],['2:2','3:A'],['2:4','3:B']];
  let r=solve(parts,wires);
  assert.equal(r.pressures.get('3:A'),4);
  assert.equal(r.pressures.get('3:B'),0);
  parts[2].on=true;
  r=solve(parts,wires);
  assert.equal(r.pressures.get('3:A'),0);
  assert.equal(r.pressures.get('3:B'),4);
  assert.ok(solve(parts,[...wires,['0:1','2:3']]).short);
  assert.equal(solve([{type:'Persluchtbron'},{type:'Terugslagventiel'},{type:'Drukmeter'}],[['0:1','1:2'],['1:1','2:P']]).pressures.get('2:P'),0);
});

test('turbines: massastroom, arbeid en sluitende energiebalans',()=>{
  const gas={ambient:15,hot:1150,flow:1,ratio:9};
  const ideal=brayton({...gas,cycle:'Ideaal'});
  const actual=brayton({...gas,cycle:'Werkelijk'});
  near(ideal.efficiency,1-gas.ratio**(-2/7));
  near(actual.turbine-actual.compressor,actual.net);
  near(actual.net+actual.waste,actual.input);
  assert.ok(actual.efficiency<ideal.efficiency);
  for(const cycle of ['Ideaal','Werkelijk'])for(const type of ['Stoomcentrale','Gasturbinecentrale','Combinatiecentrale','Waterkrachtcentrale']){
    const r=plant({type,cycle,ratio:9,input:120});
    near(r.electrical+r.loss,r.input);
    assert.ok(r.efficiency>=0&&r.efficiency<=1);
  }
  const engine={type:'Turbofan',flow:90,bypass:5,ambient:15,ambientPressure:101,speed:80,fuel:20};
  const jet=propulsion(engine);
  near(jet.core,15);
  assert.ok(jet.useful<jet.thermal);
  near(propulsion({...engine,flow:0}).thrust,0);
  near(propulsion({...engine,fuel:0}).thrust,0);
  assert.ok(propulsion({...engine,speed:0},true).secondaryThrust>0);
  near(water({type:'Francis',head:20,flow:5,load:100,blade:100}).hydraulic,981);
});

test('alle vrije modules geven bij standaard- en grenswaarden geldige metingen en oefenvragen',()=>{
  const titles=new Set();
  for(const module of [...pumps,...pneumatics,...turbines]){
    const p=Object.fromEntries(module.inputs.map(f=>[f.id,f.value]));
    const combinations=[p];
    for(const f of module.inputs){
      for(const value of f.values??[f.min,f.max])combinations.push({...p,[f.id]:value});
    }
    for(const params of combinations)for(const step of [0,.25,.5,.75,1,100]){
      const r=module.model(params,step);
      for(const metric of module.metrics(r,params)){
        assert.ok(typeof metric.value==='string'||Number.isFinite(metric.value),`${module.id}: ${metric.name}`);
      }
      if(module.draw)assert.doesNotMatch(module.draw(params,r,step,{overlay:module.overlays[0],flow:true}),/NaN|Infinity|undefined/,`SVG ${module.id}`);
    }
    assert.equal(module.questions.length,8);
    for(const {prompt,options,feedback,answer,unit} of module.questions){
      // Meerkeuze, of een rekenvraag uit productietechniek/les.js (zoals bij warmte-krachtkoppeling).
      assert.ok(prompt&&feedback&&(options?options.every(Boolean)&&new Set(options).size===3:Number.isFinite(answer)&&unit),module.id);
      assert.ok(!titles.has(prompt));titles.add(prompt);
    }
    if(module.calculate)for(let i=0;i<5;i++){
      const q=module.calculate();
      assert.ok(q.prompt&&q.unit&&Number.isFinite(q.answer));
    }
  }
});
