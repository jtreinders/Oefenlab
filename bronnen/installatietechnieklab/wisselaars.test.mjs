import test from 'node:test';
import assert from 'node:assert/strict';
import {exchanger,CP} from '../../site/techniek/installatietechnieklab/model.js';

const base = {hot:75,cold:18,hotFlow:.12,coldFlow:.1,ua:.9};
const near=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<tol,`${a} vs. ${b}`);

for (const kind of ['shell','cross']) {
  test(`${kind}: beide waterstromen behouden energie; het profiel sluit aan`,()=>{
    for (const [hotFlow,coldFlow,ua] of [[.05,.05,1.5],[.3,.05,.1],[.05,.3,1.5],[.12,.1,.9]]) {
      const r=exchanger({...base,kind,hotFlow,coldFlow,ua});
      near(r.heat,r.coldHeat);
      near(r.heat,(base.hot-r.hotOut)*hotFlow*CP);
      near(r.heat,(r.coldOut-base.cold)*coldFlow*CP);
      near(r.heat,ua*r.lmtd*r.correction);
      assert.ok(r.effect>0 && r.effect<100);
      assert.ok(r.correction>0 && r.correction<=1);
      const coldKey=kind==='shell'?'return':'cold';
      near(r.profile[0].hot,base.hot);
      near(r.profile.at(-1)[coldKey],r.coldOut);
      if (kind==='shell') {
        near(r.profile[0].cold,r.profile[0].return);
        near(r.profile.at(-1).cold,base.cold);
      } else {
        near(r.profile[0].cold,base.cold);
        assert.ok(r.streamProfiles[4].at(-1)>r.streamProfiles[7].at(-1));
      }
    }
  });

  test(`${kind}: zonder temperatuurverschil, doorstroming of UA geen overdracht`,()=>{
    for (const changes of [{hot:18},{coldFlow:0},{ua:0}]) {
      const r=exchanger({...base,...changes,kind});
      near(r.heat,0);
      assert.ok(r.profile.every(cell=>Object.values(cell).every(Number.isFinite)));
    }
  });
}
