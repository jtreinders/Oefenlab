import test from 'node:test';
import assert from 'node:assert/strict';
import { chamberArea, newLock, lockAction, lockAt, dike, pipeGrowth, polderArea, polderFlows, polderAt, newPolder, treatment, polderLand, newLozing, lozing, lozingAt } from '../../../site/aardrijkskunde/waterbouwlab/model.mjs';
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
  const p={rain:4,catchment:.4,seepage:.15,target:-6,pumps:2,capacity:.95};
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

test('all lesson snapshots and practice banks are complete', () => {
  for (const module of modules) {
    for (let i=0;i<module.steps.length;i++) {
      const params=Object.fromEntries(module.fields.map(f=>[f.id,f.value]));
      const picture=module.view(params,module.example(params,i),String);
      assert.doesNotMatch(picture.svg,/NaN|undefined|Infinity/);
      assert.ok(picture.caption && picture.metrics.length>=3);
    }
  }
  for (const level of levels) {
    const pool = level.vragen();
    assert.ok(pool.length >= 10, level.title + ' heeft minstens tien vragen');
    assert.equal(new Set(pool.map(q => q.id)).size, pool.length);
    for (const q of pool) {
      assert.ok(q.v && q.uitleg && q.hint, q.id);
      if (q.soort === 'getal') {
        assert.ok(Number.isFinite(q.antwoord), q.id);
        for (const [fout] of q.fouten || []) assert.ok(Math.abs(fout - q.antwoord) > Math.abs(q.antwoord) * 0.05, q.id);
      } else {
        assert.equal(new Set([q.goed, ...q.fout.map(([o]) => o)]).size, 3, q.id);
        for (const [, feedback] of q.fout) assert.ok(feedback.length > 20, q.id);
      }
      if (q.beeld) {
        const module = modules.find(m => m.id === q.beeld.module);
        assert.ok(module, q.id);
        const p = { ...Object.fromEntries(module.fields.map(f=>[f.id,f.value])), ...(q.beeld.p || {}) };
        const sim = q.beeld.sim ? { ...module.init(p), ...q.beeld.sim } : module.example(p, q.beeld.stap || 0);
        assert.doesNotMatch(module.view(p, sim, String).svg, /NaN|undefined|Infinity/, q.id);
      }
    }
  }
});

test('rooster haalt weinig organische stof weg, voorbezinking ongeveer een derde', () => {
  const t = treatment({ flow:700, concentration:390, air:1 });
  assert.ok(t.fractions[1] >= 0.95);
  const voor = 1 - t.fractions[2] / t.fractions[1];
  assert.ok(voor > 0.25 && voor < 0.4);
});

test('rekenvragen: vultijd en vracht', () => {
  for (let i = 0; i < 20; i++) {
    const pool = levels.find(l => l.title.includes('Rekenen')).vragen();
    const vul = pool.find(q => q.id === 'r-vul');
    const [, h, q] = vul.v.match(/vult (\d+) m bij met (\d+) m/).map(Number);
    close(chamberArea * h / q, vul.antwoord);
    const vr = pool.find(q => q.id === 'r-vracht');
    const [, c, d] = vr.v.match(/(\d+) mg\/L .* bij (\d+) m/).map(Number);
    close(treatment({ flow:d, concentration:c, air:1 }).inlet, vr.antwoord);
  }
});

test('soorten polders: veen daalt door, hoog peil remt, droogmakerij ligt het diepst', () => {
  const nu = soort => polderLand({ soort, peil: 'laag' }, 2025).land;
  assert.ok(nu('droog') < nu('veen') && nu('veen') < nu('klei'));
  assert.ok(polderLand({ soort: 'veen', peil: 'hoog' }, 2100).land > polderLand({ soort: 'veen', peil: 'laag' }, 2100).land);
  close(polderLand({ soort: 'veen', peil: 'laag' }, 2000).land - polderLand({ soort: 'veen', peil: 'laag' }, 2010).land, .08);
});

test('lozen: sluisje alleen bij lager buitenwater, scheprad tot 1,6 m, pomp altijd', () => {
  const s = newLozing(), z = { regen: 2, wind: 6, pomp: 'aan' };
  assert.equal(lozing({ ...z, werk: 'sluis', buiten: 2 }, s), 0);
  assert.ok(lozing({ ...z, werk: 'sluis', buiten: .4 }, { ...s, t: 6.2 }) > 0);
  assert.ok(lozing({ ...z, werk: 'molen', buiten: 1 }, s) > 0);
  assert.equal(lozing({ ...z, werk: 'molen', buiten: 2.5 }, s), 0);
  assert.equal(lozing({ ...z, werk: 'molen', buiten: 1, wind: 1 }, s), 0);
  assert.ok(lozing({ ...z, werk: 'gemaal', buiten: 3 }, s) > 0);
  assert.equal(lozing({ ...z, werk: 'gemaal', buiten: 3, pomp: 'uit' }, s), 0);
  const p = { ...z, werk: 'gemaal', buiten: 2, pomp: 'uit' }, na = lozingAt(p, s, 10);
  close(na.peil, s.peil + .2); assert.equal(na.hoek, 0); assert.equal(na.weg, 0);
});

test('schutsluis laat eerst voorspellen en toont beide stromingsrichtingen op hetzelfde kanaal',()=>{
  const lock=modules.find(m=>m.id==='sluis');
  const p=()=>Object.fromEntries(lock.fields.map(f=>[f.id,f.value]));
  const view=(par,s)=>lock.view(par,s,String);
  const meting=(v,label)=>v.metrics.find(([l])=>l===label)[1];
  const voorspel=p(), gesloten=lock.example(voorspel,1);
  assert.match(lock.steps[1][1],/Voorspel:/);
  assert.equal(gesloten.target,null);
  assert.equal(gesloten.level,0);
  assert.doesNotMatch(view(voorspel,gesloten).svg,/marker-end="url\(#pijl\)"/);
  const vol=p(), vullen=lock.example(vol,2), hoog=view(vol,vullen);
  assert.equal(vullen.target,'high');
  assert.match(hoog.svg,/d="M496 221V254H371V221".*marker-end="url\(#pijl\)"/);
  assert.match(hoog.svg,/d="M111 221v33H233v-33 M371 221v33H496v-33"/);
  assert.ok(lockAt(vol,vullen,5).level>vullen.level);
  const gelijk=p(), klaar=lock.example(gelijk,3), stil=view(gelijk,klaar);
  assert.equal(klaar.level,gelijk.lift);
  assert.equal(klaar.target,null);
  assert.equal(meting(stil,'Debiet door schuif'),'0 m³/s');
  assert.match(meting(stil,'Peilverschil kolk met links / rechts'),/\/ 0 m$/);
  assert.match(lock.steps[3][1],/geen netto stroming/);
  const terug=p(), leeg=lock.example(terug,4), laag=view(terug,leeg);
  assert.equal(terug.direction,'high');
  assert.equal(leeg.target,'low');
  assert.match(laag.svg,/d="M233 221V254H111V221".*marker-end="url\(#pijl\)"/);
  assert.ok(lockAt(terug,leeg,5).level<leeg.level);
  assert.equal(lockAt(terug,leeg,1e6).level,0);
  assert.match(lock.steps[4][1],/linkerdeur/);
});
