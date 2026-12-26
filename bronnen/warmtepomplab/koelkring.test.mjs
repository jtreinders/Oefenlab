import test from 'node:test';
import assert from 'node:assert/strict';
import {refrigeration} from '../../site/techniek/warmtepomplab/koelkring.js';
import {TOESTELLEN,tCondensor,tVerdamper,copWarmMax} from '../../site/techniek/warmtepomplab/kern.js';

const near=(a,b,tol=1e-10)=>assert.ok(Math.abs(a-b)<tol,`${a} vs. ${b}`);

test('R290: warmtebalans, isenthalpisch ventiel en COP over alle toestelgrenzen',()=>{
  for (const t of TOESTELLEN) {
    for (const cold of [t.koud.min,t.koud.std,t.koud.max]) {
      for (const warm of [t.warm.min,t.warm.std,t.warm.max]) {
        const r=refrigeration(cold,warm);
        const [a,b,c,d]=r.states;
        assert.ok(b.p>a.p && b.t>a.t && c.x===0 && d.x>0 && d.x<1);
        near(a.p,d.p); near(b.p,c.p); near(c.h,d.h);
        near(r.cooling+r.work,r.rejection);
        near(r.at('expansieventiel',.45).h,c.h);
        assert.ok(r.heatCOP<=copWarmMax(tCondensor(warm),tVerdamper(cold)),[t.id,cold,warm,r.heatCOP]);
      }
    }
  }
});

test('R290: verdamper loopt naar damp en condensor terug naar vloeistof',()=>{
  const r=refrigeration(5,35);
  for(const [part,direction] of [['verdamper',1],['condensor',-1]]) {
    let last=r.at(part,0);
    for(let i=1;i<=100;i++) {
      const next=r.at(part,i/100);
      near(next.p,last.p);
      assert.ok(direction*(next.x-last.x)>=0);
      if(last.x>0 && last.x<1 && next.x>0 && next.x<1) near(last.t,next.t);
      last=next;
    }
  }
  near(r.states[0].p,4.6047,.04);
  near(r.states[1].p,14.0196,.03);
});
