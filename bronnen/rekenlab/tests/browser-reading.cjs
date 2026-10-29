// Aanvullende echte-workerproeven voor de twee 1b-routes. Geen testorakel in de app.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
module.exports=async function readingBrowser({context,fixture,load,saved,fill,skills,Practice,generate,root,base}){
 const {generatorVersion}=await import('../../../site/wiskunde/rekenlab/versions.mjs');
 let count=0;
 function seedFor(id,tier,variant,predicate){for(let seed=0;seed<5000;seed++){const q=generate({skillId:id,tier,variant,seed});if(predicate(q))return seed;}throw Error('Geen randgeval');}
 function noModels(obj){if(!obj||typeof obj!=='object')return;for(const [k,v] of Object.entries(obj)){assert.ok(!['answer','patterns','hints','explanation'].includes(k),'Antwoordmodel in workerbericht: '+k);noModels(v);}}
 for(const width of [390,768,1280]){const {ctx,pg}=await context(width,width===390);
  await ctx.addInitScript(()=>{window.__readingMessages=[];const Original=window.Worker;window.Worker=class extends Original{constructor(...args){super(...args);this.addEventListener('message',e=>window.__readingMessages.push(structuredClone(e.data)));}};});
  for(const id of ['rk.g.002','rk.g.005'])for(let tier=1;tier<=5;tier++)for(const variant of skills[id].variants){
   const seed=seedFor(id,tier,variant,q=>id==='rk.g.002'?tier===1?q.answer.kind==='number'?q.answer.value==='0':q.data.n===0:tier===2?q.features.coverageKey==='reversed-tens':q.features.coverageKey==='hundreds-or-more':variant==='missing-label'&&tier>=3?q.features.coverageKey==='infer-step':true);
   const q=await fixture(pg,id,tier,variant,seed);
   const messages=await pg.evaluate(()=>window.__readingMessages);messages.forEach(noModels);
   assert.ok(await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id+' '+width+' overflow');
   if(q.presentation==='whole-numberline'){
    assert.equal(await pg.locator('#integer-line').getAttribute('role'),'slider');
    await pg.locator('summary').filter({hasText:'Getallenlijn in woorden'}).press('Enter');assert.equal(await pg.locator('#line-description').innerText(),q.data.description);
    const checks=await pg.locator('#integer-line').evaluate(svg=>{const w=svg.viewBox.baseVal.width,boxes=[...svg.querySelectorAll('.line-label')].map(t=>{const b=t.getBBox();return{x:b.x,y:b.y,w:b.width,h:b.height};});return{inside:boxes.every(b=>b.x>=-1&&b.x+b.w<=w+1),overlap:boxes.some((a,i)=>boxes.some((b,j)=>j>i&&a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y))};});assert.equal(checks.inside,true);assert.equal(checks.overlap,false);
    await pg.locator('#integer-line').focus();await pg.keyboard.press('Home');await pg.keyboard.press('ArrowRight');assert.equal(await pg.locator('#integer-line').getAttribute('aria-valuenow'),'1');assert.match(await pg.locator('#integer-line').getAttribute('aria-valuetext'),/geen getalwaarde/);
    await pg.waitForFunction(()=>JSON.parse(localStorage.getItem('rekenlab_v1')).session.pending.helped===true);
    await pg.keyboard.press('End');assert.equal(await pg.locator('#integer-line').getAttribute('aria-valuenow'),String(q.data.intervals));await pg.keyboard.press('ArrowRight');assert.equal(await pg.locator('#integer-line').getAttribute('aria-valuenow'),String(q.data.intervals));
    const svg=pg.locator('#integer-line');await svg.scrollIntoViewIfNeeded();const box=await svg.boundingBox();const x=box.x+box.width/2,y=box.y+70;if(width===390)await pg.touchscreen.tap(x,y);else await pg.mouse.click(x,y);assert.ok(+await svg.getAttribute('aria-valuenow')>=1);
    await pg.locator('#reset').click();assert.equal(await svg.getAttribute('aria-valuenow'),'0');assert.equal((await saved(pg)).session.pending.helped,true);
   }
   if(q.answer.kind==='choice'){
    assert.equal(await pg.locator('[data-choice]').count(),q.data.options.length);await pg.locator('#check').press('Enter');assert.equal((await saved(pg)).session.results.length,0);assert.match(await pg.locator('#feedback').innerText(),/Kies eerst/);
    for(const o of q.data.options){assert.ok(await pg.getByRole('button',{name:o.label,exact:true}).isVisible());const rect=await pg.getByRole('button',{name:o.label,exact:true}).boundingBox();assert.ok(rect.height>=44);}
    const correct=pg.locator(`[data-choice="${q.answer.value}"]`);await correct.focus();await pg.keyboard.press('Space');assert.equal(await correct.getAttribute('aria-pressed'),'true');await pg.locator('#check').press('Enter');await pg.locator('#feedback').filter({hasText:'✓ Goed'}).waitFor();
   }else if(q.answer.kind==='number'&&+q.answer.value>=1000){await pg.locator('#answer').fill(q.answer.value.replace(/\B(?=(\d{3})+(?!\d))/g,' '));await pg.locator('#check').press('Enter');await pg.locator('#feedback').filter({hasText:'✓ Goed'}).waitFor();}
   else await fill(pg,q);
   assert.match(await pg.locator('#feedback').innerText(),/Uitleg:/);const state=await saved(pg);assert.equal(state.session.results.length,1);assert.equal(state.session.results[0].helped,q.presentation==='whole-numberline');assert.equal(state.session.results[0].generatorVersion,generatorVersion);count++;
  }
  await ctx.close();
 }
 // Ontbrekend label, niet alleen de stapvariant, met drie toenemende hints na herstel.
 {const {ctx,pg}=await context(390),seed=seedFor('rk.g.005',4,'missing-label',q=>q.features.coverageKey==='missing-label');const q=await fixture(pg,'rk.g.005',4,'missing-label',seed);
  await pg.locator('#hint').click();await pg.locator('#feedback').waitFor();const first=await pg.locator('#feedback').innerText();await pg.reload();await pg.locator('#prompt').waitFor();await pg.locator('#hint').click();await pg.locator('#feedback').waitFor();assert.notEqual(await pg.locator('#feedback').innerText(),first);assert.equal((await saved(pg)).session.pending.hintLevel,2);
  await pg.locator('#answer').fill('fout');await pg.locator('#check').click();await pg.locator('#next').waitFor({state:'visible'});await fill(pg,q);const s=await saved(pg);assert.equal(s.session.results.length,1);assert.equal(s.session.results[0].correct,false);assert.equal(s.session.results[0].helped,true);assert.equal(s.session.improvements.length,1);await ctx.close();
 }
 // De kernel geeft een actieve vraag niet via de previewroute vrij als nagekeken voorbeeld.
 {const {ctx,pg}=await context(1280);await ctx.addInitScript(()=>{window.__readingMessages=[];const Original=window.Worker;window.Worker=class extends Original{constructor(...args){super(...args);this.addEventListener('message',e=>window.__readingMessages.push(structuredClone(e.data)));}};});
  await fixture(pg,'rk.g.002',3,'word-to-number',6);const pending=(await saved(pg)).session.pending,worker=pg.workers()[0];await worker.evaluate(p=>self.onmessage({data:{id:-17,method:'checkPreview',args:[p,'fout']}}),pending);
  await pg.waitForFunction(()=>window.__readingMessages.some(m=>m.id===-17));assert.match((await pg.evaluate(()=>window.__readingMessages.find(m=>m.id===-17))).error,/actieve reeks/);assert.equal((await saved(pg)).session.results.length,0);
  await worker.evaluate(p=>self.onmessage({data:{id:-18,method:'hintPreview',args:[p,0]}}),pending);await pg.waitForFunction(()=>window.__readingMessages.some(m=>m.id===-18));const r=await pg.evaluate(()=>window.__readingMessages.find(m=>m.id===-18));assert.equal(r.snapshot.session.pending.helped,true);noModels(r);await ctx.close();
 }
 // Nieuwe keuzevraag hervat dezelfde opties; reeds ingediend antwoord wordt niet opnieuw geteld.
 {const {ctx,pg}=await context(768),q=await fixture(pg,'rk.g.002',5,'number-to-name-choice',12);const before=(await saved(pg)).session.pending,labels=await pg.locator('[data-choice]').allTextContents();await pg.reload();await pg.locator('#prompt').waitFor();assert.deepEqual((await saved(pg)).session.pending,before);assert.deepEqual(await pg.locator('[data-choice]').allTextContents(),labels);await fill(pg,q);await pg.reload();await pg.locator('#progress').filter({hasText:'Opgave 2 van 10'}).waitFor();assert.equal((await saved(pg)).session.results.length,1);await ctx.close();}
 {const {ctx,pg}=await context(390,false,true);await pg.goto(base+'/wiskunde/rekenlab/');await pg.locator('#module').selectOption('G');await pg.locator('#skill').selectOption('rk.g.005');await pg.locator('#start').click();await pg.locator('#integer-line').waitFor();await pg.locator('[data-line-right]').click();await pg.locator('#storage').filter({hasText:/geblokkeerd/}).waitFor();await ctx.close();}
 // Alle oude sessieversies blijven ook via de echte worker hervatten.
 {const {ctx,pg}=await context(1280),old=JSON.parse(fs.readFileSync(path.join(root,'bronnen/rekenlab/tests/fixtures/v21-compat.json'),'utf8'));for(const s of old.snapshots){const p=new Practice(structuredClone(s.learner),structuredClone(s.session)),q=generate(p.session.pending);await load(pg,p);await fill(pg,q);await pg.reload();await pg.locator('#progress').filter({hasText:'Opgave 2 van 10'}).waitFor();assert.equal((await saved(pg)).session.pending.generatorVersion,'2.1.0');}await ctx.close();}
 console.log(`PASS 1b: ${count} aanvullende tier/variant/schermgevallen, toetsenbord/muis/touch, leesbare tekstalternatieven, hintlagen, privé-workerdata, groepnotatie en v2.1-herstel.`);
};
