import test from 'node:test';
import assert from 'node:assert/strict';
import { chamberArea, newLock, lockAction, lockAt, dike, pipeGrowth, polderArea, polderFlows, polderAt, newPolder, treatment } from '../../../site/aardrijkskunde/waterbouwlab/model.mjs';
import { modules, levels } from '../../../site/aardrijkskunde/waterbouwlab/inhoud.mjs';

const close = (actual,expected) => assert.ok(Math.abs(actual-expected)<1e-7, `${actual} ≠ ${expected}`);

test('lock interlocks and volume conservation in both directions', () => {
  for (const direction of ['low','high']) {
    const p={direction,lift:4,flow:20};
    const destination=direction==='low'?'High':'Low';
    const startDoor=direction==='low'?'Low':'High';
    const valve=direction==='low'?'fill':'empty';
    let s=newLock(p);
    const command=action=>{s={...s,...lockAction(p,s,action)};};
    command('open'+destination);
    assert.equal(s.gate,null);
    command('open'+startDoor);
    assert.equal(s.gate,direction);
    command(valve);
    assert.equal(s.target,null);
    command('sail');
    assert.equal(s.ship,'chamber');
    command('close');
    command(valve);
    const seconds=p.lift*chamberArea/p.flow;
    s=lockAt(p,s,seconds/2);
    close(s.level,p.lift/2);
    command('open'+destination);
    assert.equal(s.gate,null);
    s=lockAt(p,s,seconds);
    assert.equal(s.target,null);
    assert.equal(s.level,direction==='low'?p.lift:0);
    command('open'+destination);
    command('sail');
    assert.equal(s.ship,'end');
  }
});

test('Darcy discharge, pressure and filter are distinct responses', () => {
  const p={river:6,inside:1,width:25,cutoff:0,soil:'coarse',exit:'open'};
  const a=dike(p);
  close(a.pressure,58.86);
  close(a.gradient,.2);
  assert.equal(a.transportPossible,true);
  close(dike({...p,soil:'fine'}).discharge,a.discharge/10);
  assert.ok(dike({...p,cutoff:6}).discharge<a.discharge);
  const filter=dike({...p,exit:'filter'});
  assert.equal(filter.transportPossible,false);
  assert.equal(filter.discharge,a.discharge);
  const start = pipeGrowth(p,0,2);
  assert.ok(start>0);
  assert.equal(pipeGrowth({...p,exit:'filter'},start,4),start);
  assert.ok(pipeGrowth(p,start,2000)<=a.length*.85);
});

test('polder conserves volume and switches independently of step size', () => {
  const p={rain:4,catchment:.4,seepage:.15,target:-1.6,pumps:2,capacity:.95};
  const first=newPolder();
  const next=polderAt(p,first,24);
  let split=first;
  for(let i=0;i<2400;i++) split=polderAt(p,split,.01);
  const flow=polderFlows(p);
  close(next.level,split.level);
  close(next.drained,split.drained);
  close(next.level,first.level+(flow.input*24*3600-next.drained)/polderArea);
  const stopped=polderAt({...p,pumps:0},first,5);
  assert.equal(stopped.pumping,false);
  assert.ok(stopped.level>first.level);
  const flooded=polderAt({...p,rain:12,catchment:.8},first,24);
  assert.equal(flooded.pumping,true);
  assert.ok(flooded.level>p.target+.05);
});

test('treatment uses loading, residence time and aeration', () => {
  const p={air:1,flow:700,concentration:400};
  const a=treatment(p);
  close(a.inlet,280);
  close(a.hours[2],6);
  assert.ok(a.effluent>0 && a.effluent<a.inlet);
  assert.equal(treatment({...p,air:0}).bio,0);
  assert.ok(treatment({...p,air:0}).concentration>a.concentration);
  assert.ok(treatment({...p,flow:1400}).concentration>a.concentration);
  close(treatment({...p,flow:1400}).hours[2],3);
});

test('all lesson snapshots and six-item practice banks are complete', () => {
  for (const module of modules) {
    for (let i=0;i<module.steps.length;i++) {
      const params=Object.fromEntries(module.fields.map(f=>[f.id,f.value]));
      const picture=module.view(params,module.example(params,i),String);
      assert.doesNotMatch(picture.svg,/NaN|undefined|Infinity/);
      assert.ok(picture.caption && picture.metrics.length>=3);
    }
  }
  for (const level of levels) {
    assert.equal(level.questions().length,6);
    for(const q of level.questions()) assert.equal(new Set(q.slice(1,4)).size,3);
  }
});
