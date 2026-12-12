import test from 'node:test';
import assert from 'node:assert/strict';
import * as ship from '../../site/techniek/scheepvaarttechnieklab/model.js';
import * as air from '../../site/techniek/luchtvaarttechnieklab/model.js';
import {modules as ships} from '../../site/techniek/scheepvaarttechnieklab/lessen.js';
import {modules as planes} from '../../site/techniek/luchtvaarttechnieklab/lessen.js';
import {makeQuestion,readMetric,plot} from './werkvormen.js';
import {values} from './lesbouw.js';
import {calculations as nautical} from '../../site/techniek/scheepvaarttechnieklab/rekenvragen.js';
import {calculations as aviation} from '../../site/techniek/luchtvaarttechnieklab/rekenvragen.js';

const parameters = module=>values(module.inputs);
const close=(actual,expected,tol=1e-8)=>assert.ok(Math.abs(actual-expected)<tol,`${actual} ≠ ${expected}`);
const p=(modules,i)=>parameters(modules[i]);

test('Archimedes: zout water, evenwicht en ontoereikend volume',()=>{
  const base=p(ships,0);
  const a=ship.flotation({...base,rho:1000}), b=ship.flotation(base);
  close(a.lift,a.weight);
  assert.ok(b.draft<a.draft);
  assert.equal(ship.flotation({...base,volume:12000}).afloat,false);
  close(ship.flotation({...base,volume:12000}).displaced,12000);
});
test('Stabiliteit: neutrale arm, symmetrie en vrije vloeistof',()=>{
  const base=p(ships,1);
  close(ship.stability({...base,heel:0}).moment,0);
  close(ship.stability({...base,heel:-12}).moment,-ship.stability(base).moment);
  assert.ok(ship.stability(base).fsc>0);
  close(ship.stability({...base,fill:100}).fsc,0);
  assert.ok(ship.stability({...base,heel:0,offset:2}).gz<0);
});
test('Ballast: massabalans en vastlopen tegen tankgrenzen',()=>{
  const base=p(ships,2), s=ship.ballastStart();
  const r=ship.ballast(base,s);
  const next=ship.ballastStep(base,s,1);
  close(ship.ballast(base,next).ballastMass-r.ballastMass,r.qFore+r.qAft);
  assert.equal(ship.ballastStep(base,{fore:1,aft:0},1).fore,1);
  assert.equal(ship.ballastStep(base,{fore:1,aft:0},1).aft,0);
  const auto={...base,mode:'Automatisch'};
  assert.ok(ship.ballast(auto,s).qAft>ship.ballast(auto,s).qFore);
});
test('Schroef: nulstand, omkeerbare stuwkracht en P = 2πnQ',()=>{
  const base=p(ships,3);
  const r=ship.screw(base);
  assert.equal(ship.screw({...base,rpm:0}).thrust,0);
  const astern=ship.screw({...base,direction:'Achteruit'});
  close(astern.thrust,-r.thrust);
  close(astern.rotation,r.rotation);
  close(r.power,2*Math.PI*base.rpm/60*r.torque);
  assert.ok(r.efficiency>=0&&r.efficiency<=100);
});
test('Cavitatie: absolute dampdrempel en temperatuur',()=>{
  const base=p(ships,4);
  const rest=ship.cavitation({...base,rpm:0});
  assert.equal(rest.index,0);
  close(rest.local,base.pressure);
  assert.ok(ship.cavitation({...base,temp:62}).vapor>rest.vapor);
  assert.ok(ship.cavitation({...base,rpm:180}).index>0);
});
test('Manoeuvreren: teken giermoment en constante stopvertraging',()=>{
  const base=p(ships,5);
  assert.ok(ship.maneuver(base).yaw>0);
  close(ship.maneuver({...base,rudder:-base.rudder}).yaw,-ship.maneuver(base).yaw);
  let s={...ship.maneuverStart(base),brake:true};
  for(let i=0;i<2000;i++) s=ship.maneuverStep(base,s,.02,i*.02);
  assert.equal(s.speed,0);
  assert.ok(s.trail.length<=90);
});
test('Aandrijflijnen: energie sluit voor alle vijf ketens',()=>{
  const base=p(ships,6);
  for(const type of ships[6].inputs[0].values) {
    const result=ship.drivetrain({...base,type});
    close(result.fuel+result.battery,result.demand);
    close(result.useful+result.loss,result.demand);
    assert.ok(result.shaft<=result.demand);
  }
});
test('Rompweerstand: stilstand en Fv',()=>{
  const base=p(ships,7);
  close(ship.resistance({...base,speed:0}).power,0);
  const r=ship.resistance(base);
  close(r.power,r.total*base.speed);
  assert.ok(ship.resistance({...base,bulb:'Ja'}).wave<r.wave);
});
test('Onderzeeër: neutraal en hydrostatische gradiënt',()=>{
  const base=p(ships,8);
  const s=ship.subStart();
  close(ship.submarine(base,s).net,0);
  close(ship.subStep(base,s,.1).velocity,0);
  const deep={...s,depth:s.depth+10};
  close(ship.submarine(base,deep).pressure-ship.submarine(base,s).pressure,1.025*9.81*10);
  assert.ok(ship.subStep({...base,ballast:90},s,.5).velocity>0);
});
test('Vleugel: nul bij symmetrie, stall en kwadratische snelheidswet',()=>{
  const base=p(planes,0);
  close(air.aero({...base,profile:'Symmetrisch',alpha:0}).lift,0);
  const clean=air.aero(base);
  close(air.aero({...base,speed:base.speed*2}).lift,4*clean.lift);
  assert.ok(air.aero({...base,alpha:30}).cl < air.aero({...base,alpha:16}).cl);
});
test('Vliegkrachten: langskracht, vermogen en richting hoogteverandering',()=>{
  const base=p(planes,1);
  const r=air.flight(base);
  close(r.thrustNet,r.thrust-r.drag);
  close(r.power,r.thrust*r.speed);
  const start=air.flightStart(base);
  assert.ok(air.flightStep({...base,path:-6},start,.2).height<start.height);
});
test('Stuurvlakken: onafhankelijk en tegengesteld in dit model',()=>{
  const base=p(planes,2);
  assert.ok(air.controls(base).rollMoment>0);
  close(air.controls(base).yawMoment,0);
  close(air.controls({...base,aileron:-base.aileron}).rollMoment,-air.controls(base).rollMoment);
});
test('Flaps, slats, spoilers veranderen lift en weerstand in de juiste richting',()=>{
  const base={...p(planes,0),alpha:9};
  const r=air.aero(base);
  assert.ok(air.aero({...base,flap:30}).cl>r.cl);
  assert.ok(air.aero({...base,slat:25}).posStall>r.posStall);
  assert.ok(air.aero({...base,spoiler:50}).cl<r.cl);
  assert.ok(air.aero({...base,spoiler:50}).cd>r.cd);
});
test('Straalmotor: bypass, thermische balans en ideale T-s compressie',()=>{
  const base=p(planes,4);
  const r=air.jet({...base,cycle:'Ideaal'});
  close(r.core,base.flow/(1+base.bypass));
  close(r.cycle.input,r.cycle.net+r.cycle.waste);
  close(r.ts[1][0],0,1e-3);
  assert.ok(r.thrust>0&&r.effect<100);
});
test('Propeller: nulkoppel bij stilstaande as en beperkt rendement',()=>{
  const base=p(planes,5);
  const r=air.propeller(base);
  close(air.propeller({...base,rpm:0}).thrust,0);
  close(air.propeller({...base,speed:0}).efficiency,0);
  close(r.power*1000,r.torque*2*Math.PI*base.rpm/60);
  assert.ok(r.efficiency<=100);
});
test('Rotor: cyclische dwarskracht, coaxiale compensatie en autorotatie',()=>{
  const base=p(planes,6);
  assert.ok(air.rotor(base).horizontal>0);
  assert.equal(air.rotor({...base,layout:'Coaxiaal'}).tail,0);
  assert.equal(air.rotor({...base,mode:'Autorotatie'}).power,0);
  assert.ok(air.rotor({...base,mode:'Autorotatie'}).autoPower>0);
});
test('Landing: nat/droog, antiskid en geïntegreerde remweg',()=>{
  const base=p(planes,7);
  const r=air.landing(base);
  assert.ok(air.landing({...base,runway:'Nat'}).stop>r.stop);
  assert.ok(air.landing({...base,skid:'Uit'}).stop>r.stop);
  let s={...air.gearStart(base),land:true};
  for(let i=0;i<8000&&s.speed>0;i++) s=air.gearStep(base,s,.07);
  close(s.distance,r.stop,1e-6);
  assert.equal(s.speed,0);
});
test('Cabine: drukken en regelrichting bij hogere druk',()=>{
  const base=p(planes,8);
  close(air.atmosphere(0).pressure,101.325);
  assert.ok(air.atmosphere(12000).pressure<air.atmosphere(10000).pressure);
  const lo=air.cabin(base,{pressure:70,temperature:22});
  const hi=air.cabin(base,{pressure:90,temperature:22});
  assert.ok(lo.opening<hi.opening);
  let s=air.cabinStart();
  for(let i=0;i<9000;i++) s=air.cabinStep(base,s,.05);
  close(s.pressure,hi.target,.01);
});
test('Alle regelgrenzen, diagramreeksen en oefenvarianten leveren geldige waarden',()=>{
  for(const module of [...ships,...planes]) {
    const base=parameters(module);
    const cases=[base,...module.inputs.flatMap(f=>(f.values??[f.min,f.max]).map(value=>({...base,[f.id]:value})))];
    for(const input of cases) {
      const state=module.initial?.(input)??{};
      const result=module.model(input,state);
      for(const metric of module.metrics) {
        const value=readMetric(metric,result);
        assert.ok(value===null||Number.isFinite(value),module.id+'/'+metric.name);
      }
    }
    for(const graph of module.graphs) {
      const chart=plot(graph,base,module.initial?.(base)??{},[]);
      assert.doesNotMatch(chart.drawing,/NaN|Infinity/,module.id);
    }
    for(let level=0;level<3;level++) for(let i=0;i<6;i++) for(let seed=0;seed<17;seed++) {
      const calculation=nautical[module.id]??aviation[module.id];
      assert.equal(typeof calculation,'function',module.id);
      const question=makeQuestion(module,level,i,seed,calculation);
      assert.ok(Number.isFinite(question.answer),module.id+' vraag');
      if(question.options) assert.ok(question.options[question.answer]);
    }
  }
});
