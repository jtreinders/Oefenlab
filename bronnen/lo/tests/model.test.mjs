import {test} from 'node:test';
import assert from 'node:assert/strict';
import {motionDefaults, running,jumpTiming,jumping,trajectory,ballAt,lifting,balancing,practicum} from '../../../site/natuurkunde/bewegingsanalyselab/model.mjs';
import {sports,formation,position,pointOnRoute,sceneAt,rotate,evidence} from '../../../site/natuurkunde/tactieklab/model.mjs';
import {profiles,energy,heart,load,interval,adaptation,sessionDays} from '../../../site/biologie/trainingslab/model.mjs';

function near(actual, expected, tolerance = 1e-8) {
  assert.ok(Math.abs(actual - expected) < tolerance, `${actual} ≈ ${expected}`);
}

test('loopcyclus: snelheid, paslengte, pasfrequentie en gewrichtshoeken', () => {
  for (const [speed,cadence] of [[2,140],[3.3,180],[8,220]]) {
    const config={...motionDefaults.lopen,speed,cadence};
    const start=running(0,config);
    near(start.metrics.step*cadence/60,speed);
    near(start.stride,120/cadence);
    const end=running(start.stride,config);
    near(start.pose.knee,end.pose.knee);
    for (let i=0;i<100;i++) {
      const pose=running(i*start.stride/100,config).pose;
      for (const key of ['knee','hipAngle','ankleAngle']) assert.ok(pose[key]>0 && pose[key]<=180);
    }
  }
});

test('sprong: ballistische top, continuïteit en remkracht', () => {
  const c={height:.62,land:.11,mass:90};
  const {velocity,takeoff,air}=jumpTiming(c);
  const a=jumping(takeoff,c);
  const top=jumping(takeoff+air/2,c);
  near(top.com.y-a.com.y,c.height);
  near(top.groundForce,0);
  near(top.vy,0);
  const impact=jumping(takeoff+air,c);
  near(impact.com.y,a.com.y);
  near(impact.vy,-velocity);
  assert.ok(impact.groundForce>jumping(takeoff+air,{...c,land:.30}).groundForce);
  near(jumping(takeoff+air+.30,c).groundForce,c.mass*9.81);
});

test('worp: idealebaanoplossing zonder weerstand en beëindiging op de vloer', () => {
  const c={angle:38,speed:14,drag:0};
  const ideal=trajectory(c);
  const first=ideal[0],last=ideal.at(-1);
  const exact=(first.vy+Math.sqrt(first.vy**2+2*9.81*first.y))/9.81;
  near(last.t,exact,.00002);
  near(last.x,first.x+first.vx*last.t,.0001);
  assert.equal(last.y,0);
  assert.deepEqual(ballAt(0,ideal),first);
  near(ballAt(last.t+1,ideal).x,last.x);
  const drag=trajectory({...c,drag:.08});
  assert.ok(drag.at(-1).x<last.x);
  assert.ok(drag.every(({vx,vy})=>Number.isFinite(vx+vy)));
});

test('kracht: bedoelde bewegingen tonen externe momenten bij een last en nul bij geen last', () => {
  for (const lift of ['squat','deadlift','uitvalpas']) {
    const loaded=lifting(1.4,{lift,depth:95,mass:50});
    assert.ok(loaded.hipArm>0);
    near(loaded.hipTorque,50*9.81*loaded.hipArm);
    near(lifting(1.4,{lift,depth:95,mass:0}).kneeTorque,0);
  }
});

test('balans: brede steun en verplaatsing buiten een smal steunvlak', () => {
  const c={...motionDefaults.balans,shift:100};
  assert.ok(balancing(1.6,{...c,support:'een'}).margin<0);
  const narrow=balancing(1.6,{...c,width:12});
  const wide=balancing(1.6,{...c,width:78});
  assert.ok(wide.margin>narrow.margin);
  assert.notEqual(balancing(1.6,{...c,arms:0}).com.x,balancing(1.6,{...c,arms:80}).com.x);
});

test('practicum: snelheid op de top nul, afgelegde weg bij landing tweemaal hoogte', () => {
  const config=motionDefaults.springen;
  const trial=practicum('springen',config);
  near(trial.value(trial.end/2).speed,0);
  near(trial.value(trial.end).distance,2*config.height);
  const run=practicum('lopen',motionDefaults.lopen);
  near(run.value(2).distance,2*run.value(0).speed);
  near(run.value(0).speed,motionDefaults.lopen.speed);
});

test('formaties: alle spelers en bal op het veld, inclusief grenzen bij slepen', () => {
  const counts={voetbal:11,basketbal:5,volleybal:6,hockey:11,handbal:7,korfbal:8};
  for (const [id,sport] of Object.entries(sports)) {
    assert.deepEqual(position(sport,-4,999),{x:0,y:sport.width});
    for (const name of Object.keys(sport.formations)) {
      const actors=formation(id,name);
      assert.equal(Object.keys(actors).length,2*counts[id]+1);
      for (const p of Object.values(actors)) assert.deepEqual(p,position(sport,p.x,p.y));
    }
  }
});

test('volleybal: positie 2 gaat naar 1, zes rotaties herstellen de opstelling', () => {
  const base=formation('volleybal','Posities 1 t/m 6');
  assert.deepEqual(rotate(base,'A').A2,base.A1);
  let pose=base;
  for (let i=0;i<6;i++) pose=rotate(pose,'A');
  assert.deepEqual(pose,base);
});

test('routes: speel op afstand en interpoleer opnamemomenten', () => {
  const route=[{x:0,y:0},{x:0,y:0},{x:3,y:0},{x:3,y:4}];
  assert.deepEqual(pointOnRoute(route,.5),{x:3,y:.5});
  const frames=[{t:0,actors:{bal:route[0]}},{t:2,actors:{bal:route[3]}}];
  assert.deepEqual(sceneAt(frames,1).bal,{x:1.5,y:2});
  assert.deepEqual(sceneAt(frames,9).bal,route[3]);
});

test('passlijn: loodrechte afstand tot het lijnstuk, ook voorbij het eindpunt', () => {
  const actors={bal:{x:0,y:0},A1:{x:0,y:0},A2:{x:4,y:0},B1:{x:2,y:1},B2:{x:5,y:0}};
  near(evidence(actors,'A2').lane,1);
  near(evidence(actors,'A2').pressure,Math.sqrt(5));
  assert.equal(evidence(actors,'B1').lane,undefined);
});

test('energiesystemen: bijdragen overlappen, samen 100% in het hele bereik', () => {
  for (const t of [0,5,20,180]) for (const intensity of [20,100]) {
    const values=Object.values(energy(t,intensity));
    assert.ok(values.every(x=>x>0));
    near(values.reduce((a,b)=>a+b),100);
  }
  assert.ok(energy(0,100).cp>energy(0,100).aerobic);
  assert.ok(energy(180,100).aerobic>energy(180,100).glycolysis);
});

test('hartslag: begint bij rust, loopt continu over en daalt tijdens herstel', () => {
  for (const [profile,p] of Object.entries(profiles)) {
    const c={profile,intensity:95,duration:90};
    near(heart(0,c).bpm,p.rest);
    const top=heart(90,c);
    near(top.bpm,heart(90.00001,c).bpm,.0001);
    assert.ok(top.reserve<95 && top.bpm>heart(150,c).bpm);
  }
});

test('belasting: spreiding verandert restbelasting, het weektotaal blijft gelijk', () => {
  const c={duration:40,intensity:60,frequency:3,pattern:'spread'};
  assert.deepEqual(sessionDays(7,'spread'),[0,1,2,3,4,5,6]);
  near(load(7,c).cumulative,72);
  near(load(7,{...c,pattern:'cluster'}).cumulative,72);
  assert.ok(load(2,{...c,pattern:'cluster'}).residue>load(4,c).residue);
});

test('interval: vermogen en vermoeidheid aan weerszijden van de tijdgrens', () => {
  const c={profile:'milan',intensity:90,work:30,rest:10,repeats:8,active:false};
  near(interval(0,c).fatigue,0);
  assert.equal(interval(29.999,c).inWork,true);
  assert.equal(interval(30,c).inWork,false);
  assert.equal(interval(30,c).power,0);
  assert.ok(interval(40,c).power<interval(0,c).power);
  assert.equal(interval(320,c).cycle,8);
  assert.ok(interval(40,c).fatigue>interval(90,{...c,rest:60}).fatigue);
});

test('adaptatie: dip, supercompensatie en terugkeer naar de basisindex', () => {
  for (const type of ['kracht','snelheid','duur']) {
    const c={type,load:70,spacing:4,sessions:1};
    assert.ok(adaptation(0,c).capacity<100);
    assert.ok(adaptation(7,c).capacity>100);
    near(adaptation(500,c).capacity,100,.00001);
  }
});

test('formaties: geen overlappende spelers en verschillende basketbalopstellingen', () => {
  for (const id of ['voetbal','hockey']) {
    for (const name of Object.keys(sports[id].formations)) {
      const actors=formation(id,name);
      const ids=Object.keys(actors).filter(key=>key!=='bal');
      for (const a of ids) for (const b of ids) {
        if (a<b) assert.ok(Math.hypot(actors[a].x-actors[b].x,actors[a].y-actors[b].y)>5,`${id} ${name}: ${a} en ${b} overlappen`);
      }
    }
  }
  const out=formation('basketbal','5 buiten'), inside=formation('basketbal','4 buiten, 1 binnen');
  assert.notDeepEqual(out,inside);
  const ring={x:1.575,y:7.5};
  const outside=p=>Math.hypot(p.x-ring.x,p.y-ring.y)>6.75 || Math.abs(p.y-ring.y)>6.6;
  assert.equal(['A1','A2','A3','A4','A5'].filter(k=>outside(out[k])).length,5);
  assert.equal(['A1','A2','A3','A4','A5'].filter(k=>outside(inside[k])).length,4);
});
