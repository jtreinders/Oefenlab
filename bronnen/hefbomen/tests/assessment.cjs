const {app}=require('../hefbomen-work/test.cjs'),assert=require('node:assert/strict');
const a=app();a.set('level','independent','change');a.api.mode('practice');
const correct=()=>{const {task:t,c}=a.api.getState();if(t.construct){const arm=a.api.model.arm(c.pivot,c.point,c.angle);a.click('drawArm');a.set('armX',arm.x);a.set('armY',arm.y);a.click('setArm');}if(t.interactive){a.set('practiceValue',t.answer);assert.equal(a.$('practiceControl').querySelector('[data-numeric]').value,String(t.answer).replace('.',','));}else if(t.choices)a.set('choice',t.answer,'change');else a.set('answer',String(t.answer).replace('.',',')+' '+t.unit);a.click('check');assert(a.api.getState().solved,a.$('feedback').textContent);};
let total=0;
for(let topic=0;topic<6;topic++){
 a.api.select(topic);
 for(let i=0;i<(topic===5?12:topic===3||topic===4?6:8);i++){
  const t=a.api.getState().task;if(t.interactive){a.click('check');assert(!a.api.getState().solved);assert(!a.$('live').textContent.includes('N·m'));}
  correct();total++;a.click('newTask');
 }
}
assert.equal(total,48);
// Each help category gets its own counter, correcting a mistake remains independent.
a.api.select(1);let before=a.api.getState().stats[1];a.set('answer','999');a.click('check');assert(!a.api.getState().solved);correct();let after=a.api.getState().stats[1];assert.equal(after.own,before.own+1);assert.equal(after.corrected,(before.corrected||0)+1);
a.click('newTask');a.click('hint');correct();assert.equal(a.api.getState().stats[1].hint,1);
a.click('newTask');a.click('solution');assert.equal(a.api.getState().stats[1].solution,1);
a.api.select(2);for(let i=0;i<7;i++)a.click('newTask');a.click('solution');assert.equal(a.api.getState().c.right,2);assert(a.$('practiceValue').disabled);assert(a.$('practiceControl').querySelector('[data-numeric]').disabled);
const seed=JSON.parse(a.w.localStorage.getItem('hefbomen_progress'));const b=app({seed});assert.equal(b.api.getState().stats[1].corrected,after.corrected);b.close();
// Counts are exact; units are checked without consuming a hint.
a.api.select(5);a.click('newTask');a.set('answer','2,01');a.click('check');assert(!a.api.getState().solved);a.set('answer','2 kg');a.click('check');assert.match(a.$('feedback').textContent,/eenheid/);correct();
// Cartesian positive torque must produce negative SVG rotation, for either side and direction.
a.api.select(1);a.api.mode('free');for(const [pivot,point,angle] of [[.5,2.5,90],[.5,2.5,-90],[2.5,.5,90],[2.5,.5,-30],[1,1,90],[.5,2.5,0]]){
 a.set('pivot',pivot);a.set('point',point);a.set('angle',angle);a.click('stepMotion');const st=a.api.getState(),cross=(point-pivot)*100*Math.sin(angle*Math.PI/180);assert.equal(Math.sign(st.tilt)||0,Math.abs(cross)<1e-8?0:-Math.sign(cross));
}
a.set('angle',-30);assert.match(a.$('live').textContent,/N·m/);a.click('showGuides');assert(!a.$('drawing').querySelector('.armLine'));assert(!a.$('live').textContent.includes('N·m'));
// Numeric alternatives accept comma; range and physics stay synchronized.
a.$('controls').querySelector('[data-numeric="pivot"]').value='1,2';a.$('controls').querySelector('[data-numeric="pivot"]').dispatchEvent(new a.w.Event('change'));assert.equal(a.api.getState().c.pivot,1.2);
assert.equal(a.errs.length,0,a.errs.join('\n'));a.close();console.log('PASS 48 varianten, interactieve instellingen, vier voortgangscategorieën, eenheden, exacte telling, numerieke invoer, hulplijnen en draairichting');
