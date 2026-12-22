import test from 'node:test';
import assert from 'node:assert/strict';
import {cylinderRoutes,cylinderView,valveView} from '../../site/techniek/pneumatieklab/beeld.js';
import {cylinder,valve} from '../../site/techniek/pneumatieklab/model.js';

const base={type:'Dubbelwerkend',pressure:6,d:50,load:50,q:48,stroke:300};
test('cilinder: iedere bewegingsrichting heeft aanvoer/afvoer; enkelwerkend ademt',()=>{
  for(const type of ['Dubbelwerkend','Enkelwerkend','Met einddemping'])
    for(const direction of ['Uitschuiven','Inschuiven']) {
      const p={...base,type,direction};
      for(const t of [0,.03,.1,.2,.3,.5,1,2,10]) {
        const r=cylinder(p,t);
        const {x,routes}=cylinderRoutes(p,r);
        assert.ok(x-7>150+2 && x+9<380-2);
        if(!r.speed) assert.equal(routes.length,0);
        else {
          assert.equal(routes.length,2);
          assert.equal(routes[0].kind,r.extend?'toevoer':'afvoer');
          assert.equal(routes[1].kind,type==='Enkelwerkend'?'ontluchting':r.extend?'afvoer':'toevoer');
          assert.match(routes[0].d,r.extend?/^M63 .*V202$/:/^M150 202 .*H63$/);
          assert.match(routes[1].d,r.extend?/^M380 202 .*H499$/:/^M499 .*V202$/);
        }
        const img=cylinderView(p,r,t,{flow:true,overlay:'Druk'});
        assert.equal((img.match(/stroke-dasharray="9 12"/g)||[]).length,r.speed?2:0);
        assert.doesNotMatch(cylinderView(p,r,t,{flow:false}),/stroke-dasharray="9 12"/);
      }
    }
  for(const p of [{...base,q:0,direction:'Uitschuiven'},{...base,load:2000,direction:'Uitschuiven'}])
    assert.equal(cylinderRoutes(p,cylinder(p,.1)).routes.length,0);
});
test('richtingsventielen: getekende route = model en blijft buiten de dichte afdichtingen',()=>{
  for(const type of ['2/2 (NC)','3/2 (NC)','5/2','5/3 (gesloten midden)'])
    for(const position of type.startsWith('5/3')?['A','Midden','B']:['A','B']){
      const p={type,position};
      const links=valve(p);
      const img=valveView(p,links,.2,{flow:true});
      const actual=[...img.matchAll(/data-route="([^"]+)"/g)].map(m=>m[1]);
      assert.deepEqual(actual,links.map(pair=>pair.join('-')));
      const lands=[...img.matchAll(/data-land="(\d+)"/g)].map(m=>Number(m[1]));
      const coords=type.startsWith('5/')?{'1':320,'2':259,'3':198,'4':381,'5':442}:{'1':343,'2':277,'3':211};
      for(const [a,b] of links) for(const land of lands){
        assert.ok(Math.max(coords[a],coords[b])+8 < land-13 || Math.min(coords[a],coords[b])-8 > land+13, `${type} ${position}: ${a}→${b} kruist ${land}`);
      }
      assert.doesNotMatch(valveView(p,links,.2,{flow:false}),/data-route=/);
    }
});
