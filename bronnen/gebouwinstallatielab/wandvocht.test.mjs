import test from 'node:test';
import assert from 'node:assert/strict';
import {wallClimate} from '../../site/techniek/gebouwinstallatielab/wandvochtmodel.js';
const p={binnen:24,buiten:4,rvbinnen:84,rvbuiten:75,hbinnen:7.5,hbuiten:20,laag1:'Pleister',
  laag2:'Baksteen',laag3:'Luchtspouw',laag4:'Geen',laag5:'Geen',afvoer:'Open'};
const sum=values=>values.reduce((a,b)=>a+b,0);
const near=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<tol,`${a} vs. ${b}`);

test('Temperatuurval en droge warmtestroom voor een wand met luchtspouw',()=>{
  const dry={...p,rvbinnen:20,rvbuiten:20};
  const r=wallClimate(dry,0);
  assert.ok(sum(r.moisture.condensate)<1e-12);
  near(r.heat.flux[0],20/(1/7.5+.012/.35+.19/.77+.18+1/20));
  const other=wallClimate({...dry,laag1:'Luchtspouw',laag3:'Pleister'},0);
  near(other.heat.flux[0],r.heat.flux[0]);
  assert.ok(Math.abs(r.heat.t[2]-other.heat.t[2])>2);
});

test('Condens verandert de warmtebalans en afvoer verandert de wateropslag',()=>{
  const r=wallClimate(p,700);
  const closed=wallClimate({...p,afvoer:'Dicht'},700);
  assert.ok(r.ends[0]>0 && r.drained[0]>0);
  near(sum(r.retained)+sum(r.drained),sum(r.ends)*700);
  near(sum(closed.drained),0);
  near(sum(closed.retained),sum(r.ends)*700);
  const m=sum(r.moisture.condensate);
  near(r.moisture.flux[0]-r.moisture.flux.at(-1),m,1e-12);
  near(r.heat.flux.at(-1)-r.heat.flux[0],2.45e6*m,1e-5);
  r.moisture.pressure.forEach((value,i)=>assert.ok(value<=r.moisture.saturation[i]+1e-9));
});

test('Vocht kan van buiten naar binnen bewegen; nul lagen geven geen wandbalans',()=>{
  const r=wallClimate({...p,binnen:12,buiten:30,rvbinnen:30,rvbuiten:96},10);
  assert.ok(r.moisture.flux.some(q=>q<0));
  assert.ok(r.heat.flux.some(q=>q<0));
  const open=wallClimate({...p,laag1:'Geen',laag2:'Geen',laag3:'Geen'},10);
  assert.deepEqual(open.heat.flux,[0,0]);
});
