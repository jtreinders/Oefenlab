// Leerlingroute via browserversies van de app en de normale worker.
const assert=require('node:assert/strict');

module.exports=async function fractions({browser,base,engine}){
 const {solve}=await import('../integratie4n/orakel.mjs');
 const {generate,publicQuestion}=await import('../../../site/wiskunde/rekenlab/generators.mjs');
 const {validateResult}=await import('../../../site/wiskunde/rekenhuis/results.mjs');
 for(const width of [390,1280]){
  const context=await browser.newContext({viewport:{width,height:860},hasTouch:width===390,isMobile:width===390});
  try{
   const page=await context.newPage(),errors=[];
   page.on('pageerror',error=>errors.push(error.message));
   page.on('response',response=>{if(response.status()>=400&&!response.url().endsWith('favicon.ico'))errors.push(response.url());});
   const saved=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('rekenlab_v1')));
   const feedback=page.locator('#feedback');
   const field=i=>page.locator('.ratio-value').nth(i);
   const next=page.locator('#next');
   const progress=i=>page.locator('#progress').filter({hasText:`Opgave ${i} van 10`});
   const start=async(id,module)=>{
    await page.goto(base+'/wiskunde/rekenlab/');
    await page.waitForFunction(()=>{
     const session=JSON.parse(localStorage.getItem('rekenlab_v1'))?.session;
     const view=session?.status==='active'?'exercise':session?'result':'setup';
     return !document.getElementById('start').disabled&&!document.getElementById(view).hidden;
    });
    await page.evaluate(()=>Object.keys(localStorage).filter(key=>key.startsWith('rekenlab')).forEach(key=>localStorage.removeItem(key)));
    await page.reload();
    await page.waitForFunction(()=>!document.getElementById('start').disabled);
    await page.locator('#module').selectOption(module);
    await page.locator('#skill').selectOption(id);
    await page.locator('#start').press('Enter');
    await progress(1).waitFor();
    assert.equal((await saved()).session.pending.skillId,id);
   };
   const fill=async values=>{
    const visible=values.map((value,i)=>[value,i]).filter(([value])=>value!=='');
    for(const [j,[value,i]] of visible.entries()){
     await field(i).fill(value);
     if(j<visible.length-1){
      await field(i).press('Enter');
      assert.ok(await field(visible[j+1][1]).evaluate(el=>el===document.activeElement));
     }
    }
    return field(visible.at(-1)[1]);
   };
   const fixedQuestion=async(id,module,variant,seed,tier=1)=>{
    await start(id,module);
    await page.evaluate(({variant,seed,tier})=>{
     const snapshot=JSON.parse(localStorage.getItem('rekenlab_v1'));
     Object.assign(snapshot.session.pending,{variant,seed,tier});
     localStorage.setItem('rekenlab_v1',JSON.stringify(snapshot));
    },{variant,seed,tier});
    await page.reload();
    await progress(1).waitFor();
   };
   for(const id of ['rk.g.024','rk.g.054']){
    await start(id,'G');
    for(let i=1;i<=10;i++){
     const {pending}=(await saved()).session;
     const view=publicQuestion(generate(pending));
     assert.equal(await page.locator('#prompt').innerText(),view.prompt);
     if(id==='rk.g.024'&&i===1){
      await page.locator('#visual summary').press('Enter');
      assert.equal(await page.locator('#visual details').getAttribute('open'),'');
      assert.equal(await field(2).isVisible(),false);
     }
     const values=solve(view);
     const last=await fill(values);
     if(i===2){
      await page.reload();
      await progress(i).waitFor();
      assert.equal((await saved()).session.pending.questionId,pending.questionId);
      for(const [j,value] of values.entries())if(value!=='')assert.equal(await field(j).inputValue(),value);
     }
     if(i===1&&id==='rk.g.054'){
      await field(0).fill(values[1]);
      await field(1).fill(values[0]);
      await last.press('Enter');
      await feedback.filter({hasText:'Controleer Eerste getal'}).waitFor();
      await fill(values);
     }
     await last.press('Enter');
     await feedback.filter({hasText:'✓ Goed'}).waitFor();
     await next.press('Enter');
     if(i<10)await progress(i+1).waitFor();
    }
    await page.locator('#result-title').waitFor();
    assert.equal((await saved()).session.results.length,10);
    assert.equal((await saved()).session.status,'completed');
    assert.equal(await page.locator('#result-list li').count(),10);
    const exportEvent=page.waitForEvent('download');
    await page.locator('#export').press('Enter');
    const download=await exportEvent;
    const exported=JSON.parse(require('node:fs').readFileSync(await download.path(),'utf8'));
    assert.ok(validateResult(exported));
    assert.equal(exported.completedTen,true);
    assert.equal(exported.allTenCorrect,id==='rk.g.024');
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   }
   const unequal=Array.from({length:40},(_,seed)=>publicQuestion(generate({skillId:'rk.g.024',tier:3,variant:'redeneren',seed}))).find(q=>solve(q)[1]==='2');
   await fixedQuestion(unequal.skillId,'G',unequal.variant,unequal.seed,3);
   const last=await fill(solve(unequal));
   assert.equal(await field(2).isVisible(),false);
   assert.equal(await field(3).isVisible(),false);
   assert.equal(await field(4).isVisible(),true);
   await last.press('Enter');
   await feedback.filter({hasText:'✓ Goed'}).waitFor();

   await fixedQuestion('rk.g.043','D','to-decimal',7);
   const answer=page.locator('#answer');
   await answer.fill('4/5');
   await answer.press('Enter');
   await feedback.filter({hasText:'Je waarde klopt. Schrijf je antwoord als kommagetal.'}).waitFor();
   assert.equal((await saved()).session.results[0].correct,false);
   await answer.fill('0.8');
   await answer.press('Enter');
   await feedback.filter({hasText:'✓ Goed'}).waitFor();

   const rounded=Array.from({length:60},(_,seed)=>generate({skillId:'rk.g.043',tier:1,variant:'approximate',seed})).find(q=>q.prompt.startsWith('Benader 1/3 '));
   await fixedQuestion('rk.g.043','D','approximate',rounded.seed);
   await page.locator('#prompt').filter({hasText:'Rond af op 2 decimalen'}).waitFor();
   await answer.fill('0,333');
   await answer.press('Enter');
   await next.waitFor();
   assert.equal((await saved()).session.results[0].correct,false);
   await answer.fill('0,33');
   await answer.press('Enter');
   await feedback.filter({hasText:'bij benadering'}).waitFor();
   await feedback.filter({hasText:'✓ Goed'}).waitFor();

   await fixedQuestion('rk.v.010','V','aanvullen',7);
   for(const [i,value] of ['1/2','','2','4','50'].entries())await field(i).fill(value);
   await field(4).press('Enter');
   await feedback.filter({hasText:'Controleer Kommagetal.'}).waitFor();
   assert.equal((await saved()).session.results[0].correct,false);
   await field(1).fill('1/2');
   await field(4).press('Enter');
   await feedback.filter({hasText:'Je waarde klopt. Schrijf je antwoord als kommagetal.'}).waitFor();
   await feedback.filter({hasText:'Controleer Kommagetal.'}).waitFor();
   assert.equal(await field(1).getAttribute('aria-invalid'),'true');
   assert.equal(await field(0).getAttribute('aria-invalid'),'false');
   await field(1).fill('0,5');
   await field(4).press('Enter');
   await feedback.filter({hasText:'✓ Goed'}).waitFor();
   assert.equal((await saved()).session.results[0].correct,false);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   assert.deepEqual(errors,[]);
   console.log(`PASS 4N leerlingroute ${engine} ${width}px: twee reeksen, hervatting, export en notatie`);
  }finally{await context.close();}
 }
};
