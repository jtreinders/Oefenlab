import test from 'node:test';
import assert from 'node:assert/strict';
import {rankineDetail} from '../../site/techniek/turbinelab/rankinedetail.js';
const base={ketel:'80 bar',condens:'0,1 bar',stoom:480,cycle:'Werkelijk',eff:84};
const near=(a,b,tol=1e-9)=>assert.ok(Math.abs(a-b)<tol,`${a} vs. ${b}`);

test('Rankine: tabelwaarden en gesloten energiebalans op referentiewerkpunt',()=>{
  const r=rankineDetail(base);
  const [a,b,c,d]=r.states;
  near(a.h,191.806);
  near(c.h,3349.56,.04);
  near(c.t,480,1e-5);
  near(r.heat,r.loss+r.work);
  near(r.work,r.turbine-r.pump);
  assert.ok(b.h>a.h && d.x>0 && d.x<1);
  assert.ok(d.s>c.s);
});

test('Fases sluiten aan op de toestanden voor alle ingestelde drukken',()=>{
  for (const ketel of ['80 bar','40 bar','20 bar']) {
    for (const condens of ['0,1 bar','0,5 bar','1 bar']) {
      for (const stoom of [350,525]) {
        const r=rankineDetail({...base,ketel,condens,stoom});
        near(r.heat,r.loss+r.work);
        assert.ok(r.work>0 && r.loss>0 && r.heat>0);
        assert.deepEqual(r.at('Ketel',1),r.states[2]);
        assert.deepEqual(r.at('Condensor',1),r.states[0]);
        const heating=[.45,.55,.65].map(x=>r.at('Ketel',x));
        assert.ok(heating.every((s,i)=>i===0||s.x>=heating[i-1].x));
        const condensing=[.4,.6,.8].map(x=>r.at('Condensor',x));
        assert.ok(condensing.every((s,i)=>i===0||s.x<=condensing[i-1].x));
        assert.ok(r.states.every(s=>Number.isFinite(s.h)&&Number.isFinite(s.t)));
      }
    }
  }
});

test('Isentropisch ideaal: s blijft gelijk door de turbine en uitlaat is natter',()=>{
  const ideal=rankineDetail({...base,cycle:'Ideaal'});
  near(ideal.states[2].s,ideal.states[3].s);
  assert.ok(ideal.states[3].x<rankineDetail(base).states[3].x);
});

test('De koelwaterbaan van de centrale loopt aaneengesloten tussen beide wandpoorten', async ()=>{
  const {centraleBeeld}=await import('../../site/techniek/turbinelab/centrales.js');
  const svg=centraleBeeld('Stoomcentrale',.5,true,true,rankineDetail(base));
  const coolant=svg.match(/<g data-koelwater>(.*?)<\/g>/s)[1];
  const paths=[...coolant.matchAll(/d="([^"]+)"/g)].map(([,d])=>d);
  assert.equal(new Set(paths).size,1);
  assert.match(paths[0],/^M640 [\d.]+L.+L640 [\d.]+$/);
});
