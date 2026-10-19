const {app}=require('../hefbomen-work/test.cjs'),assert=require('node:assert/strict');
const a=app();a.api.select(5);a.api.mode('free');
for(const [kind,k] of Object.entries(a.api.model.kinds)){
 a.set('kind',kind,'change');if(!a.api.getState().c.highlight)a.click('countRopes');assert.equal(a.$('drawing').querySelectorAll('[data-support]').length,k.n);
 a.set('pull',.5);assert.match(a.$('live').textContent,new RegExp('n = '+k.n));
 a.click('stepMotion');assert(Math.abs(a.api.getState().c.pull-.6)<1e-8);
 const g=a.api.model.pulleyGeometry(kind,.6);assert.equal(g.n,k.n);
}
a.set('buildMoving','2','change');a.click('buildRedirect');const old=a.api.getState().c.kind;a.click('buildPulley');assert.equal(a.api.getState().c.kind,old);assert.match(a.$('buildFeedback').textContent,/bovenblok/);
a.set('buildMoving','1','change');a.click('buildRedirect');a.set('buildAnchor','moving','change');a.click('buildPulley');assert.equal(a.api.getState().c.kind,'three');assert.match(a.$('buildFeedback').textContent,/Verbonden/);
a.close();console.log('PASS katrolwerkplaats: zes opstellingen, markering, stappen en geldige/ongeldige bouwstenen');
