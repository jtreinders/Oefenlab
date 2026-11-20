// Begin elke vaardigheid vanuit de gewone module- en vaardigheidskeuze.
const assert=require('node:assert/strict');
const {chromium,webkit}=require('playwright');

module.exports=async function foundation({browser,base,engine}){
  const {solveVisible}=await import('../bouwronde4m/orakel.mjs');
  const {generate}=await import('../../../site/wiskunde/rekenlab/generators.mjs');
  const {foundationIds}=await import('../integratie4m/runtime.mjs');
  for(const width of [390,1280]){
    const context=await browser.newContext({viewport:{width,height:860},hasTouch:width===390,isMobile:width===390});
    try{
      const page=await context.newPage(),errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.status()+' '+r.url());});
      page.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('data:'))errors.push('extern '+r.url());});
      const fields=page.locator('.ratio-value'),feedback=page.locator('#feedback');
      const saved=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('rekenlab_v1')));
      const fill=async values=>{
        for(let i=0;i<values.length;i++){
          await fields.nth(i).fill(String(values[i]));
          if(i<values.length-1){
            await fields.nth(i).press('Enter');
            assert.equal(await fields.nth(i+1).evaluate(el=>el===document.activeElement),true);
          }
        }
      };
      for(const id of foundationIds){
        await page.goto(base+'/wiskunde/rekenlab/');
        // Laat de worker zijn eerste herstel afronden vóór deze test opslag wist.
        await page.waitForFunction(()=>{
          const session=JSON.parse(localStorage.getItem('rekenlab_v1'))?.session;
          const view=session?.status==='active'?'exercise':session?'result':'setup';
          return !document.getElementById('start').disabled&&!document.getElementById(view).hidden;
        });
        await page.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith('rekenlab')).forEach(k=>localStorage.removeItem(k)));
        await page.reload();
        await page.waitForFunction(()=>!document.getElementById('start').disabled);
        await page.locator('#module').selectOption('G');
        await page.locator('#skill').selectOption(id);
        await page.locator('#start').press('Enter');
        await fields.first().waitFor().catch(async error=>{
          throw Error(id+' '+await page.locator('#storage').innerText()+' '+await feedback.textContent()+' '+errors.join(' '),{cause:error});
        });
        const {pending}=(await saved()).session;
        assert.equal(pending.skillId,id);
        const q=generate(pending),prompt=await page.locator('#prompt').innerText();
        assert.equal(await fields.count(),q.data.labels.length);
        if(q.data.visual){
          await page.locator('#visual svg').waitFor();
          await page.locator('#visual summary').press('Enter');
          assert.equal(await page.locator('#visual details').getAttribute('open'),'');
        }
        const good=solveVisible({prompt,fields:q.data.labels,visual:q.data.visual});
        await fill(good);
        await page.reload();
        await fields.first().waitFor();
        for(let i=0;i<good.length;i++)assert.equal(await fields.nth(i).inputValue(),String(good[i]));
        await fields.first().fill('9999');
        await fields.last().press('Enter');
        await page.locator('#next').waitFor({state:'visible'});
        assert.match(await feedback.innerText(),/Controleer/);
        assert.equal(await fields.first().getAttribute('aria-invalid'),'true');
        const first=(await saved()).session.results[0];
        assert.equal(first.correct,false);
        assert.equal(first.helped,false);
        const hints=new Set();
        for(let i=0;i<3;i++){
          const old=await feedback.innerText();
          await page.locator('#hint').press('Enter');
          await page.waitForFunction(previous=>document.querySelector('#feedback').textContent!==previous,old);
          hints.add(await feedback.innerText());
        }
        assert.equal(hints.size,3);
        await fill(good);
        await fields.last().press('Enter');
        await feedback.filter({hasText:'✓ Goed'}).waitFor();
        assert.deepEqual((await saved()).session.results[0],first);
        assert.equal((await saved()).session.improvements.at(-1).helped,true);
        await page.locator('#next').press('Enter');
        await page.locator('#progress').filter({hasText:'Opgave 2 van 10'}).waitFor();
        await page.reload();
        await page.locator('#progress').filter({hasText:'Opgave 2 van 10'}).waitFor();
        assert.deepEqual((await saved()).session.results[0],first);
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
      }
      assert.deepEqual(errors,[]);
      console.log(`PASS 4M echte leerlingroute ${engine} ${width}px, vijf vaardigheden`);
    }finally{
      await context.close();
    }
  }
};

if(require.main===module){
  const engine=process.env.REKENLAB_ENGINE||'chromium';
  const browserType={chromium,webkit}[engine];
  (async()=>{
    const browser=await browserType.launch(engine==='chromium'&&process.env.REKENLAB_BROWSER?{executablePath:process.env.REKENLAB_BROWSER}:{});
    try{await module.exports({browser,engine,base:'http://127.0.0.1:8099'});}
    finally{await browser.close();}
  })().catch(error=>{console.error(error);process.exitCode=1;});
}
