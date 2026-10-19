const {app}=require('../hefbomen-work/test.cjs'),assert=require('node:assert/strict');
const a=app();let n=0;a.api.mode('practice');
for(let topic=0;topic<6;topic++){
 a.api.select(topic);
 for(let i=0;i<(topic===5?10:6);i++){
  const state=a.api.getState(),t=state.task;assert(t,`${topic}/${i}`);
  if(t.construct){const arm=a.api.model.arm(state.c.pivot,state.c.point,state.c.angle);a.click('drawArm');a.set('armX',arm.x);a.set('armY',arm.y);a.click('setArm');}
  if(t.choices)a.set('choice',t.answer,'change');else a.set('answer',t.answer);
  a.click('check');assert(a.api.getState().solved,`${topic}/${i}: ${a.$('feedback').textContent}`);n++;a.click('newTask');
 }
 a.api.mode('explain');a.set('understanding',topic===1?'juist':'onjuist','change');a.click('checkUnderstanding');assert.match(a.$('understandingResult').textContent,/Goed/);a.api.mode('practice');
}
a.close();assert.equal(n,40);console.log('PASS alle 40 opgaven en zes aanvullende begripscontroles');
