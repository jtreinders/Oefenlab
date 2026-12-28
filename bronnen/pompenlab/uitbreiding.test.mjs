import test from 'node:test';
import assert from 'node:assert/strict';
import {solveNetwork,networkExample} from '../../site/techniek/pompenlab/netmodel.js';
import {waterHammer,rhoWater,waveSpeed} from '../../site/techniek/pompenlab/stromingsmodel.js';
import {connectionGeometry} from '../../site/techniek/pompenlab/netroutes.js';
import {modules} from '../../site/techniek/pompenlab/modules.js';
import {maakVraag,maakRng,metingen,modelvragen,juistAntwoord} from '../../site/techniek/oefenen/motor.js';
import {debieten} from '../../site/techniek/pompenlab/net-oefenen.js';
import {lateUitslag,piekdruk} from '../../site/techniek/pompenlab/waterslag-oefenen.js';
import {hammerExperiment,vaporPressure} from '../../site/techniek/pompenlab/waterslag-demping.js';

const near = (a,b,tolerance=1e-6) => assert.ok(Math.abs(a-b)<tolerance,`${a} vs. ${b}`);
const reservoir = (id,head) => ({id,head,type:'Reservoir'});
const junction = id => ({id,type:'Knooppunt'});
const pipe = (from,to,props={}) => ({from,to,type:'Buis',resistance:.08,...props});

test('Two pumps and three branches balance at both junctions with backflow',()=>{
  const {nodes,edges}=networkExample;
  const r=solveNetwork(nodes,edges);
  near(r.balance[1],0); near(r.balance[2],0);
  near(r.balance.filter((_,i)=>nodes[i].type==='Reservoir').reduce((a,b)=>a+b),0);
  assert.ok(r.flows[0].q>0 && r.flows[2].q>0 && r.flows[1].q<0);
  const turnedOff=edges.map((e,i)=>i===2?{...e,rpm:0,closed:true}:e);
  const off=solveNetwork(nodes,turnedOff);
  near(off.error,0); assert.equal(off.flows[2].q,0);
  assert.ok(off.flows[1].q>0);
});

test('Negative head drives backflow, check valve and shutoff block it',()=>{
  const nodes=[reservoir(1,0),reservoir(2,8)];
  const reverse=solveNetwork(nodes,[pipe(1,2)]).flows[0].q;
  assert.ok(reverse<0);
  near((.08 * Math.abs(reverse)+.02)*reverse,-8);
  assert.equal(solveNetwork(nodes,[pipe(1,2,{check:true})]).flows[0].q,0);
  assert.equal(solveNetwork(nodes,[pipe(2,1,{closed:true})]).flows[0].q,0);
});

test('A pipe avoids an unconnected node between its ports',()=>{
  const a={x:62,y:140}, b={x:578,y:140}, outside={x:320,y:140};
  const route=connectionGeometry(a,b,[a,b,outside]);
  assert.match(route.path,/^M62.00 140.00 .*578.00 140.00$/);
  assert.ok(Math.abs(route.mid.y-140)>=29);
  assert.match(route.flowPath(true),/^M578.00 140.00/);
});

test('A check valve need not open while another pump provides the through-flow',()=>{
  const nodes=[reservoir(1,0),junction(2),junction(3),reservoir(4,22),reservoir(5,0)];
  const edges=[pipe(1,2,{type:'Pomp',rpm:650}),pipe(4,2,{type:'Pomp',rpm:1800}),
    pipe(2,3),pipe(3,5),pipe(3,4,{check:true})];
  const r=solveNetwork(nodes,edges);
  near(r.error,0);
  assert.equal(r.flows[0].q,0);
  assert.ok(r.flows[1].q>0);
  near(r.flows[1].q,r.flows[2].q);
});

test('Isolated junctions and a pumped loop conserve volume',()=>{
  const nodes=[junction(1), junction(2),junction(3),junction(4)];
  const r=solveNetwork(nodes,[pipe(1,2,{type:'Pomp',rpm:1500}),pipe(2,3),pipe(3,1)]);
  near(r.error,0);
  assert.ok(r.flows[0].q>0);
  near(r.flows[0].q,r.flows[2].q);
  near(r.balance[3],0);
});

const settings={lengte:160,sluit:.07,snelheid:.4,begindruk:900,demping:0};
test('Frictionless wave matches Joukowsky, finite travel time and fixed reservoir pressure',()=>{
  const r=hammerExperiment(settings);
  assert.equal(r.limit,null);
  near(r.at(.07,1).dp,rhoWater*waveSpeed*settings.snelheid);
  near(r.at(.03,.5).dp,0);
  for (const t of [.1,.24,.49,1.3]) {
    near(r.at(t,0).dp,0);
    near(r.at(t,1).v,0);
    near(r.at(t,.5).dp,waterHammer(settings,t,80).dp);
  }
});

test('Friction damps later reflections and low absolute pressure stops the model',()=>{
  const dry=hammerExperiment({...settings,begindruk:120});
  assert.ok(dry.limit.t>settings.sluit);
  assert.ok(dry.min <= vaporPressure);
  assert.equal(dry.duration,dry.limit.t);
  const damped=hammerExperiment({...settings,demping:4});
  const noDrag=hammerExperiment(settings);
  near(damped.at(0,0).dp,0);
  near(damped.at(.4,1).v,0);
  near(damped.at(.6,0).dp,0);
  assert.ok(Math.abs(damped.at(1.36,1).absolute-900000)<Math.abs(noDrag.at(1.36,1).dp)/3);
  const still=hammerExperiment({...settings,demping:4,snelheid:0});
  near(still.at(.6,1).absolute,900000);
});

test('Exercises on damped water hammer start above vapour pressure and follow the model',()=>{
  const module=modules.find(m=>m.id==='waterslag-demping');
  for (const {id} of modelvragen(module)) for (let seed=0; seed<12; seed++) {
    const v=maakVraag(module,id,seed%3,maakRng(seed));
    for (const p of [v.params,v.na?.params].filter(Boolean)) {
      assert.ok(metingen(module,p,0).get('Gemeten absolute druk').value*1000>vaporPressure,`${id}: begindruk`);
    }
    const antwoord=juistAntwoord(v.stappen.at(-1));
    if (id==='eigen:dampdruk') assert.equal(antwoord==='De druk bereikt de dampdruk',Boolean(hammerExperiment(v.params).limit));
    const meet=id==='eigen:demping-uitslag'?lateUitslag:id.endsWith('-piek')?piekdruk:null;
    if (meet) {
      assert.equal(hammerExperiment(v.params).limit,null);
      assert.equal(hammerExperiment(v.na.params).limit,null);
      assert.equal(antwoord,meet(v.na.params)>meet(v.params)?'Neemt toe':'Neemt af');
    }
  }
});

test('Exercises on the pipe network follow the solved flows',()=>{
  const module=modules.find(m=>m.id==='net-montage');
  const count=modelvragen(module).length;
  assert.equal(count,module.oefenen.vragen.length,'elk sjabloon levert een vraag op');
  for (const {id} of modelvragen(module)) for (let seed=0; seed<20; seed++) {
    const v=maakVraag(module,id,seed%3,maakRng(seed));
    assert.ok(v.svg.includes('<'),id);
    if (!v.netNa) continue;
    const before=debieten(v.voor)[v.tak-1], after=debieten(v.netNa)[v.tak-1];
    assert.ok(Math.abs(after-before)>.3,`${id}: verschil is zichtbaar`);
    assert.equal(juistAntwoord(v.stappen[0]),after>before?'Neemt toe':'Neemt af',id);
  }
});
