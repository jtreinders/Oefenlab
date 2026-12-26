import test from 'node:test';
import assert from 'node:assert/strict';
import {ballast,ballastStep} from '../../site/techniek/scheepvaarttechnieklab/model.js';
import {draw} from '../../site/techniek/scheepvaarttechnieklab/beeld.js';
import {ballastRoutes,ballastRoute,ballastChannel,ballastPitch,ballastShift,tankView,pointsPath} from '../../site/techniek/scheepvaarttechnieklab/ballastbeeld.js';

const base={mode:'Handmatig',cargo:5000,offset:6,pump:10,fore:45,aft:-25,target:50};
const channel=(svg,name)=>svg.match(new RegExp(`<g data-ballast-channel="${name}" data-direction="(-?\\d+)"`))?.[1];

test('Ballastbeeld: beide paden lopen door eigen rompdoorvoer tot in de juiste tank',()=>{
 for(const [name,route] of Object.entries(ballastRoutes)){
  const [outside,port,...rest]=route.points;
  assert.equal(outside[0],route.port[0]);
  assert.ok(outside[1]>254);
  assert.deepEqual(port,route.port);
  assert.deepEqual(rest.at(-1),route.tank);
  const x=name==='aft'?136:397;
  assert.ok(route.tank[0]>x+7&&route.tank[0]<x+93&&route.tank[1]>201&&route.tank[1]<238);
  assert.deepEqual(ballastRoute(name,-1),[...route.points].reverse());
  assert.deepEqual(ballastRoute(name,1),route.points);
  for(const [px,py] of route.points.slice(2))assert.ok(name==='aft'?px<320:px>320);
  assert.equal(route.pump[1],242);
  assert.equal(route.valve[1],242);
  // De metalen leiding en zichtbare waterbaan hebben dezelfde geometrie;
  // de waterbaan loopt nog 14 px buiten de doorvoer door.
  for(const q of [-3,3]){
   const svg=ballastChannel(name,q,1);
   assert.ok(svg.includes(`d="${pointsPath(route.points.slice(1))}"`));
   assert.ok(svg.includes(`d="${pointsPath(ballastRoute(name,q))}"`));
  }
 }
});

test('Ballastbeeld: negen handmatige richtingscombinaties volgen debieten en massabalans',()=>{
 for(const fore of [-50,0,50])for(const aft of [-50,0,50]){
  const p={...base,fore,aft}, state={fore:.5,aft:.5}, r=ballast(p,state);
  const svg=draw('ballast',p,r,1), next=ballastStep(p,state,1);
  assert.equal(channel(svg,'fore'),String(Math.sign(r.qFore)));
  assert.equal(channel(svg,'aft'),String(Math.sign(r.qAft)));
  assert.equal(svg.includes('data-ballast-flow="fore"'),r.qFore!==0);
  assert.equal(svg.includes('data-ballast-flow="aft"'),r.qAft!==0);
  assert.ok(Math.abs((next.fore+next.aft-state.fore-state.aft)*850-r.qFore-r.qAft)<1e-8);
 }
});

test('Ballastbeeld: nul pomp, automatische doelen en tankgrenzen tonen geen fictieve stroming',()=>{
 const scenarios=[
  [{...base,pump:0},{fore:.5,aft:.5}],
  [{...base,fore:100,aft:-100},{fore:1,aft:0}],
  [{...base,fore:-100,aft:100},{fore:0,aft:1}],
  [{...base,mode:'Automatisch',cargo:0,target:50},{fore:.5,aft:.5}],
  [{...base,mode:'Automatisch',cargo:7000,target:50},{fore:.3,aft:.3}]
 ];
 for(const [p,s] of scenarios){
  const r=ballast(p,s), svg=draw('ballast',p,r,1);
  assert.equal(channel(svg,'fore'),String(Math.sign(r.qFore)));
  assert.equal(channel(svg,'aft'),String(Math.sign(r.qAft)));
  assert.equal(svg.includes('data-ballast-flow="fore"'),r.qFore!==0);
  assert.equal(svg.includes('data-ballast-flow="aft"'),r.qAft!==0);
 }
 assert.equal(ballastChannel('fore',0,1),ballastChannel('fore',0,2));
 assert.notEqual(ballastChannel('fore',2,1),ballastChannel('fore',2,2));
});

test('Ballastbeeld: boegtrim zichtbaar in juiste richting; beide zeeopeningen onder waterlijn',()=>{
 assert.ok(ballastPitch(1)>0); // SVG y-as omlaag, boeg rechts
 for(const cargo of [0,500,5000,12000])for(const offset of [-20,0,20])for(const fore of [0,.5,1])for(const aft of [0,.5,1]){
  const r=ballast({...base,cargo,offset},{fore,aft});
  const pitch=ballastPitch(r.trim), angle=pitch*Math.PI/180;
  const y=([x,y])=>225+ballastShift(r.draft)+(x-320)*Math.sin(angle)+(y-225)*Math.cos(angle);
  for(const route of Object.values(ballastRoutes))assert.ok(y(route.port)>237);
  assert.equal(Math.sign(y([480,225])-y([160,225])),Math.sign(r.trim));
  // Een tank draait mee, maar het vloeistofvlak wordt tegengesteld gedraaid.
  assert.ok(tankView('fore',397,.5,pitch).includes(`rotate(${-pitch} 448 `));
 }
});
