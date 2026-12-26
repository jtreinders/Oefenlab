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

test('all lesson snapshots and practice banks are complete', () => {
  for (const module of modules) {
    for (let i=0;i<module.steps.length;i++) {
      const params=Object.fromEntries(module.fields.map(f=>[f.id,f.value]));
      const picture=module.view(params,module.example(params,i),String);
      assert.doesNotMatch(picture.svg,/NaN|undefined|Infinity/);
      assert.ok(picture.caption && picture.metrics.length>=3);
    }
  }
  const plekken = ['IJsland','Andes','Himalaya','San Andreas','Marianen'];
  for (const level of levels) {
    const pool = level.vragen();
    assert.ok(pool.length >= 10, level.title + ' heeft minstens tien vragen');
    assert.equal(new Set(pool.map(q => q.id)).size, pool.length);
    for (const q of pool) {
      assert.ok(q.v && q.uitleg && q.hint, q.id);
      if (q.soort === 'getal') {
        assert.ok(Number.isFinite(q.antwoord), q.id);
        for (const [fout] of q.fouten || []) assert.ok(Math.abs(fout - q.antwoord) > Math.abs(q.antwoord) * 0.05, q.id + ' fout ligt te dicht bij het goede antwoord');
      } else if (q.soort === 'kaart') {
        assert.ok(plekken.includes(q.goed), q.id);
        for (const plek of plekken.filter(p => p !== q.goed)) assert.ok(q.fout[plek], q.id + ' feedback voor ' + plek);
      } else {
        assert.equal(new Set([q.goed, ...q.fout.map(([o]) => o)]).size, 3, q.id);
        for (const [, feedback] of q.fout) assert.ok(feedback.length > 20, q.id);
      }
      if (q.beeld) {
        const module = modules.find(m => m.id === q.beeld.module);
        assert.ok(module, q.id + ' beeld');
        const p = { ...Object.fromEntries(module.fields.map(f=>[f.id,f.value])), ...(q.beeld.p || {}) };
        assert.doesNotMatch(module.view(p, { time: q.beeld.t || 0 }, String).svg, /NaN|undefined|Infinity/);
      }
    }
  }
});

test('rekenvragen kloppen met het model', () => {
  for (let i = 0; i < 30; i++) {
    const pool = levels.at(-1).vragen();
    const pyth = pool.find(q => q.id === 'r-pyth');
    const { depth, station } = pyth.beeld.p;
    close(quakeAt({ depth, station }, 0).distance, pyth.antwoord);
    const sp = pool.find(q => q.id === 'r-sp');
    const d = Number(sp.v.match(/ligt (\d+) km/)[1]);
    close(d / waveSpeeds.s - d / waveSpeeds.p, sp.antwoord);
    const nad = pool.find(q => q.id === 'r-nadering');
    const { leftSpeed, rightSpeed } = nad.beeld.p;
    const t = Number(nad.v.match(/in (\d+) miljoen/)[1]);
    close(platesAt({ ...p, leftSpeed, rightSpeed, boundary:'close' }, t).normalDistance, nad.antwoord);
  }
});

test('praktijkfoto en model onderscheiden waarneming van afgeleide beweging', async()=>{
  const {readFileSync}=await import('node:fs');
  const app=readFileSync(new URL('../../../site/aardrijkskunde/platentektonieklab/app.js',import.meta.url),'utf8');
  // Gebruik de werkelijke Uitleg-renderfunctie, met alleen DOM- en navigatiestubs.
  const bron=app.slice(app.indexOf('function renderLesson()'),app.indexOf('let lessonTimer;'));
  const {runInNewContext}=await import('node:vm');
  const {HULP}=await import('../../../site/aardrijkskunde/platentektonieklab/uitleghulp.js');
  const context={window:{},document:{getElementById:()=>({}),addEventListener:()=>{},querySelectorAll:()=>[]},addEventListener:()=>{}};
  runInNewContext(readFileSync(new URL('../../../site/gedeeld/uitleghulp.js',import.meta.url),'utf8'),context);
  const UitlegHulp=context.window.UitlegHulp;
  const panel={innerHTML:'',querySelectorAll:()=>[]};
  const render=new Function('active','seen','panel','scenario','auto','reduced','bindScenario','$','UitlegHulp','HULP','modules',bron+'\nrenderLesson();');
  for(const id of ['ijsland','san-andreas']){
    const m=modules.find(x=>x.id===id);
    const photo=m.steps[0][2], seen=new Map([[m,0]]);
    const nodes=new Map();
    const $=s=>{if(!nodes.has(s))nodes.set(s,{});return nodes.get(s);};
    render(m,seen,panel,()=>'',false,{matches:true},()=>{},$,UitlegHulp,HULP,modules);
    assert.match(panel.innerHTML,/Wat zie je op de foto\?/);
    assert.match(panel.innerHTML,/Wat laat het model zien\?/);
    assert.match(panel.innerHTML,/<details><summary>Kun je/);
    assert.match(panel.innerHTML,/niet(?: rechtstreeks)? op deze ene foto/i);
    assert.ok(panel.innerHTML.includes(photo.contextUrl));
    assert.ok(panel.innerHTML.includes(photo.author));
    assert.ok(panel.innerHTML.includes('beelden/'+photo.file));
    assert.match(photo.modelNote,/kompasrichtingen/);
    if(id==='ijsland') assert.match(photo.modelNote,/uit elkaar/);
    else assert.match(photo.modelNote,/langs elkaar/);
    const p=Object.fromEntries(m.fields.map(f=>[f.id,f.value]));
    const moved=platesAt(p,3);
    if(id==='ijsland'){assert.ok(moved.normalDistance>0);assert.equal(moved.slipDistance,0);}
    else {assert.equal(moved.normalDistance,0);assert.ok(moved.slipDistance>0);}
    seen.set(m,1);
    render(m,seen,panel,()=>'',false,{matches:true},()=>{},$,UitlegHulp,HULP,modules);
    assert.doesNotMatch(panel.innerHTML,/Wat zie je op de foto\?/);
  }
});
