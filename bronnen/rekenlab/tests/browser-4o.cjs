// Zelfstandig plaatsen en schaalfactoren in de gewone leerlingroute.
const assert=require('node:assert/strict');

module.exports=async function round4o({browser,base,engine}){
 const {solve}=await import('../integratie4o/orakel.mjs');
 const {generate,publicQuestion}=await import('../../../site/wiskunde/rekenlab/generators.mjs');
 const {Practice}=await import('../../../site/wiskunde/rekenlab/session.mjs');
 for(const width of [390,1280]){
  const mobile=width===390;
  const context=await browser.newContext({viewport:{width,height:860},hasTouch:mobile,isMobile:mobile});
  try{
   const page=await context.newPage(),errors=[];
   page.on('pageerror',error=>errors.push(error.message));
   page.on('response',response=>{if(response.status()>=400&&!response.url().endsWith('favicon.ico'))errors.push(response.url());});
   page.on('request',request=>{if(!request.url().startsWith(base)&&!/^data:|^blob:/.test(request.url()))errors.push(request.url());});
   const saved=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('rekenlab_v1')));
   const feedback=page.locator('#feedback'),slider=page.getByRole('slider'),check=page.locator('#check');
   const pos=()=>slider.getAttribute('aria-valuenow');
   const control=i=>page.locator(`.ratio-value[data-index="${i}"]`);
   const assertFeedback=text=>feedback.filter({hasText:text}).waitFor();
   const fixture=async(skillId,tier,variant,seed)=>{
    const practice=new Practice();
    practice.start({skillIds:[skillId],seed});
    Object.assign(practice.session.pending,{tier,variant,seed});
    await page.evaluate(snapshot=>localStorage.setItem('rekenlab_v1',JSON.stringify(snapshot)),practice.snapshot());
    await page.reload();
    await page.locator('#prompt').waitFor();
    const view=publicQuestion(generate(practice.session.pending));
    assert.equal(await page.locator('#prompt').innerText(),view.prompt);
    assert.ok(await page.locator('#prompt').evaluate(el=>parseFloat(getComputedStyle(el).fontSize)>=24));
    return view;
   };
   await page.goto(base+'/wiskunde/rekenlab/');
   await page.waitForFunction(()=>!document.getElementById('start').disabled);
   assert.match(await page.getByRole('link',{name:'Terug naar Wiskunde'}).getAttribute('href'),/index\.html#vak-wiskunde$/);

   const line=await fixture('rk.g.025',5,'ijken',1),[tick,step,equivalent]=solve(line);
   await check.press('Enter');
   await assertFeedback('Wijs eerst een streepje');
   assert.equal(await slider.evaluate(el=>el===document.activeElement),true);
   assert.equal((await saved()).session.results.length,0);
   assert.equal(await slider.locator('.line-cursor').getAttribute('visibility'),'hidden');
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   assert.ok(await slider.locator('.line-label').evaluateAll(labels=>labels.every(label=>{
    const box=label.getBoundingClientRect();
    return box.left>=0&&box.right<=innerWidth;
   })));
   const xy=async i=>{
    await slider.scrollIntoViewIfNeeded();
    return slider.evaluate((el,{i,intervals})=>{
     const point=new DOMPoint(28+(el.viewBox.baseVal.width-56)*i/intervals,70).matrixTransform(el.getScreenCTM());
     return {x:point.x,y:point.y};
    },{i,intervals:line.data.placementLine.intervals});
   };
   const from=await xy(Number(tick)-1),to=await xy(Number(tick));
   if(mobile){
    await page.touchscreen.tap(from.x,from.y);
    assert.equal(await pos(),String(Number(tick)-1));
    await page.touchscreen.tap(to.x,to.y);
   }else{
    await page.mouse.move(from.x,from.y);
    await page.mouse.down();
    await page.mouse.move(to.x,to.y,{steps:5});
    assert.equal(await pos(),tick);
    await page.mouse.up();
   }
   assert.equal(await pos(),tick);
   assert.equal((await saved()).session.pending.helped,false);
   await slider.press('ArrowLeft');
   await slider.press('ArrowRight');
   assert.equal(await pos(),tick);
   await control(1).fill(step);
   await control(2).selectOption(equivalent);
   await page.locator('#hint').press('Enter');
   await assertFeedback('linker getal');
   const pending=(await saved()).session.pending;
   await page.reload();
   await slider.waitFor();
   assert.deepEqual((await saved()).session.pending,pending);
   assert.equal(await pos(),tick);
   assert.equal(await control(1).inputValue(),step);
   assert.equal(await control(2).inputValue(),equivalent);
   await page.locator('#hint').press('Enter');
   await assertFeedback('gelijke stappen');
   await control(1).fill('1');
   await check.press('Enter');
   await assertFeedback('Controleer Waarde van één stap');
   const first=(await saved()).session.results[0];
   assert.deepEqual(first.components,{position:true,step:false,equivalent:true});
   assert.equal(first.helped,true);
   await page.locator('#hint').press('Enter');
   await assertFeedback('Bereken hoeveel stappen');
   await control(1).fill(step);
   await check.press('Enter');
   await assertFeedback('✓ Goed');
   assert.deepEqual((await saved()).session.results,[first]);
   await page.locator('#reset').press('Enter');
   assert.equal(await slider.locator('.line-cursor').getAttribute('visibility'),'hidden');
   assert.equal(await control(1).inputValue(),'');
   assert.equal(await control(2).inputValue(),'');
   await page.reload();
   await page.locator('#progress').filter({hasText:'Opgave 2 van 10'}).waitFor();
   assert.deepEqual((await saved()).session.results,[first]);

   const factor=await fixture('rk.v.008',2,'bepalen',1);
   const [value,delta]=solve(factor);
   await control(0).fill(value);
   await control(0).press('Enter');
   assert.equal(await control(1).evaluate(el=>el===document.activeElement),true);
   await page.reload();
   await control(0).waitFor();
   assert.equal(await control(0).inputValue(),value);
   assert.equal((await saved()).session.results.length,0);
   await control(1).fill(delta);
   await control(1).press('Enter');
   await assertFeedback('✓ Goed');
   assert.equal((await saved()).learner.skills['rk.v.008'].history[0].coverageKey,'bepalen');

   const apply=await fixture('rk.v.008',5,'toepassen',2);
   const [end,direction,assessment]=solve(apply);
   await control(0).fill(end);
   await control(1).selectOption(direction);
   await control(2).selectOption(assessment);
   await check.press('Enter');
   await assertFeedback('✓ Goed');
   const [application]=(await saved()).learner.skills['rk.v.008'].history;
   assert.deepEqual(application.coverageSignals,['toepassen']);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   assert.deepEqual(errors,[]);
   console.log(`PASS 4O ${engine} ${width}px: plaatsing, toetsenbord, hervatting, hints, schaalfactor en bewijs`);
  }finally{await context.close();}
 }
};
