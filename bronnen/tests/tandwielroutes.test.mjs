import test from 'node:test';
import assert from 'node:assert/strict';
import {TANDWIEL as g,KAMER,TANDWIELROUTES,pad} from '../../site/techniek/pompenlab/tandwielroutes.js';
import {gearView} from '../../site/techniek/pompenlab/beeld.js';
const eps=1e-2;
test('beide tandwielpaden blijven buiten de draaiende tandtoppen en binnen de pompkamer',()=>{
  const {x,boven,onder,tandtop,kamer}=g;
  for(const [index,points] of TANDWIELROUTES.entries()){
    assert.deepEqual(points[0],[60,193]);assert.deepEqual(points.at(-1),[571,193]);
    const cy=index?onder:boven;
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i];
      for(let j=0;j<=50;j++){
        const t=j/50,px=a[0]+(b[0]-a[0])*t,py=a[1]+(b[1]-a[1])*t;
        for(const y of [boven,onder])assert.ok(Math.hypot(px-x,py-y)>=tandtop+1+1.5-eps,'getekende flow raakt tandmetaal');
        if(py<boven||py>onder)assert.ok(Math.hypot(px-x,py-cy)+1.5<=kamer-1.5+eps,'getekende flow raakt kamerwand');
        else if(px>=172&&px<=390&&!(py>=172&&py<=214))assert.ok(px>=x-kamer+3-eps&&px<=x+kamer-3+eps,'getekende flow raakt zijwand');
      }
    }
  }
});
test('doorsnede gebruikt de geteste kamer en paden in elke fase, zonder stroom bij nuldebiet',()=>{
  for(let i=0;i<60;i++){
    const svg=gearView({}, {q:1},i/60,{flow:true,overlay:'Geen'});
    assert.ok(svg.includes(KAMER));
    for(const points of TANDWIELROUTES)assert.ok(svg.includes(pad(points)));
  }
  const stil=gearView({}, {q:0},0,{flow:true,overlay:'Geen'});
  for(const points of TANDWIELROUTES)assert.ok(!stil.includes(pad(points)));
});
