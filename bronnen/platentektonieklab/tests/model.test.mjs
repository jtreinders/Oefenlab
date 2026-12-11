import test from 'node:test';
import assert from 'node:assert/strict';
import { platesAt, quakeAt, tsunamiAt, waveSpeeds } from '../../../site/aardrijkskunde/platentektonieklab/model.mjs';
import { modules, levels } from '../../../site/aardrijkskunde/platentektonieklab/inhoud.mjs';

const p = { boundary:'open', leftSpeed:2, rightSpeed:3, leftCrust:'oceaan', rightCrust:'oceaan', oblique:0, dip:45, olderOcean:'left' };
const close = (actual, expected) => assert.ok(Math.abs(actual-expected)<1e-8, `${actual} ≠ ${expected}`);

test('separation, shortening and strike-slip use cm/yr to km/Myr', () => {
  const opening = platesAt(p, 4);
  assert.equal(opening.process, 'ridge');
  close(opening.normalDistance,200);
  close(opening.leftDistance+opening.rightDistance,opening.normalDistance);
  const transform = platesAt({...p,boundary:'transform'},4);
  assert.equal(transform.normalDistance,0);
  assert.equal(transform.slipDistance,200);
  assert.equal(platesAt({...p,boundary:'transform',sense:'reverse'},4).slipDirection,-1);
  const oblique = platesAt({...p,oblique:60,boundary:'close'},4);
  close(oblique.normalDistance,100);
  close(Math.hypot(oblique.normalDistance,oblique.slipDistance),200);
  close(platesAt({...p,leftSpeed:0,rightSpeed:0},7).normalDistance,0);
});

test('both land/ocean arrangements, ocean age and alternative processes', () => {
  assert.equal(platesAt({...p,boundary:'close',leftCrust:'land'},4).subducting,'right');
  assert.equal(platesAt({...p,boundary:'close',rightCrust:'land'},4).subducting,'left');
  assert.equal(platesAt({...p,boundary:'close',olderOcean:'right'},4).subducting,'right');
  assert.equal(platesAt({...p,boundary:'close',leftCrust:'land',rightCrust:'land'},4).process,'collision');
  assert.equal(platesAt({...p,leftCrust:'land'},4).process,'rift');
  assert.ok(platesAt({...p,boundary:'close',dip:55},4).slabDepth > platesAt({...p,boundary:'close',dip:25},4).slabDepth);
});

test('wave arrival uses slanted source-to-station distance and catches P first', () => {
  const q = quakeAt({depth:30,station:40},9);
  assert.equal(q.distance,50);
  assert.equal(q.pArrival,50/waveSpeeds.p);
  assert.equal(q.sArrival,50/waveSpeeds.s);
  assert.equal(q.pReached,true);
  assert.equal(q.sReached,false);
  assert.equal(quakeAt({depth:30,station:40},q.sArrival).sReached,true);
  const farther = quakeAt({depth:30,station:80},0);
  assert.ok(farther.sArrival-farther.pArrival > q.sArrival-q.pArrival);
});

test('tsunami source, depth and two-zone travel time', () => {
  const withLift = {lift:2,ocean:4000,shelf:80};
  const a = tsunamiAt(withLift,0);
  close(a.deepSpeed,Math.sqrt(9.81*4000));
  close(a.arrival,240000/a.deepSpeed+40000/a.shelfSpeed);
  assert.ok(a.shelfHeight>a.sourceHeight);
  assert.equal(tsunamiAt(withLift,a.deepTime).onShelf,true);
  assert.equal(tsunamiAt(withLift,a.arrival).atStation,true);
  assert.equal(tsunamiAt({...withLift,lift:0},a.arrival).atStation,false);
  assert.ok(tsunamiAt({...withLift,shelf:40},0).arrival>a.arrival);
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
