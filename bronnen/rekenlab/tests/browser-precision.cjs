// Gerichte runtimeacceptatie. Verplicht vanuit de bestaande eerste bedieningssuite.
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'../../..');
module.exports=async function run({base='http://127.0.0.1:8256',engines=['chromium','webkit'],sharedBrowser}={}){
 const {Practice}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/session.mjs')));
 const {generate,publicQuestion}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/generators.mjs')));
 const {solve}=await import(pathToFileURL(path.join(root,'bronnen/rekenlab/bouwronde4h/tests/orakel.mjs')));
 if(sharedBrowser)assert.deepEqual(engines,[sharedBrowser.browserType().name()]);
 const failures=[];let count=0;
 for(const engine of engines){const browser=sharedBrowser??await {chromium,webkit}[engine].launch();try{
  const url=base+'/wiskunde/rekenlab/';
  for(const width of [390,1280]){
   const ctx=await browser.newContext({viewport:{width,height:900}});
   try{
    const pg=await ctx.newPage();
    pg.on('pageerror',e=>failures.push(e.message));pg.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))failures.push(r.status()+' '+r.url());});pg.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('data:'))failures.push('extern '+r.url());});
    // Elke cel begint met lege leerlingopslag. Binnen dezelfde schermmaat
    // blijft de browsercache voor ongewijzigde modules en stijlen warm.
    for(let tier=1;tier<=5;tier++)for(const variant of ['vorm-a','vorm-b']){
     const p=new Practice();p.start({skillIds:['rk.m.010'],sessionId:`precision-${engine}-${width}-${tier}-${variant}`,now:1000});
     p.learner.skills['rk.m.010'].tier=tier;Object.assign(p.session.pending,{tier,variant,seed:17});p.internal=null;
     const q=generate(p.session.pending),pub=publicQuestion(q),expected=solve({...pub,fields:pub.data.fields}),values=pub.data.fields.map(f=>f.kind==='decision'?(expected[f.id]==='ja'?'1':'0'):expected[f.id]);
     await pg.goto(url+'?start='+tier+'-'+variant,{waitUntil:'domcontentloaded'});await pg.locator('#start').waitFor({state:'visible'});await pg.waitForFunction(()=>!document.getElementById('start').disabled);
     await pg.evaluate(s=>localStorage.setItem('rekenlab_v1',JSON.stringify(s)),p.snapshot());await pg.goto(url+'?proef='+tier+'-'+variant,{waitUntil:'domcontentloaded'});await pg.locator('.ratio-value').first().waitFor();
     const saved=()=>pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenlab_v1')));
     if(tier===1){
      assert.equal(await pg.locator('.precision-scale svg').count(),1);
      const box=await pg.locator('.precision-scale svg').boundingBox();assert.ok(box.width>=240);
      await pg.locator('.precision-scale').scrollIntoViewIfNeeded();if(process.env.REKENLAB_SCREENSHOTS)await pg.screenshot({path:path.join(process.env.REKENLAB_SCREENSHOTS,`${engine}-${width}-${variant}.png`),fullPage:false});
      await pg.locator('#precision-representation').selectOption('sequential');assert.equal(await pg.locator('.precision-scale li').count(),q.data.scale.count+1);
      assert.match(await pg.locator('.precision-scale').innerText(),/hier staat de wijzer/);
      await pg.locator('.ratio-value').first().fill(values[0]);await pg.reload();await pg.locator('.ratio-value').first().waitFor();
      assert.equal(await pg.locator('.ratio-value').first().inputValue(),values[0]);assert.equal(await pg.locator('#precision-representation').inputValue(),'sequential');
     }
     if(tier===5&&variant==='vorm-b'){assert.equal(await pg.locator('#visual tr').count(),4);for(const tool of q.data.instruments.tools)assert.ok((await pg.locator('#visual').innerText()).includes(tool.max));}
     for(let i=0;i<values.length;i++)await pg.locator('.ratio-value').nth(i).fill(values[i]);
     await pg.locator('.ratio-value').first().fill('onjuist');await pg.locator('#check').press('Enter');await pg.locator('#next').waitFor({state:'visible'});
     assert.ok((await pg.locator('#feedback').innerText()).includes(q.data.fields[0].label));assert.equal(await pg.locator('.ratio-value').first().getAttribute('aria-invalid'),'true');
     const first=(await saved()).session.results[0];assert.equal(first.correct,false);assert.equal(first.helped,false);
     if(tier===1)assert.deepEqual(first.features.representations,['visual','sequential']);
     const hints=[];for(let i=0;i<3;i++){const previous=await pg.locator('#feedback').innerText();await pg.locator('#hint').click();await pg.waitForFunction(old=>document.getElementById('feedback').textContent!==old,previous);hints.push(await pg.locator('#feedback').innerText());}assert.equal(new Set(hints).size,3);
     await pg.locator('.ratio-value').first().fill(values[0]);await pg.locator('.ratio-value').last().press('Enter');await pg.locator('#feedback').filter({hasText:'✓ Goed'}).waitFor();
     const after=await saved();assert.deepEqual(after.session.results[0],first);assert.equal(after.session.improvements.length,1);assert.equal(after.session.improvements[0].helped,true);
     await pg.locator('[data-tab="explain"]').click();await pg.locator('[data-tab="practice"]').click();assert.equal(await pg.locator('.ratio-value').first().inputValue(),values[0]);
     assert.ok(await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
     await pg.reload();await pg.locator('#prompt').waitFor();assert.deepEqual((await saved()).session.results[0],first);
     await pg.evaluate(() => localStorage.clear());
     count++;
    }
   }finally{await ctx.close();}
  }
 }finally{if(!sharedBrowser)await browser.close();}}
 assert.deepEqual(failures,[]);console.log(`PASS meetprecisie runtime: ${count} gevallen, ${engines.join('/')}, alle tiers/vormen, 390/1280, herstel, velden, drie hints, verbeteringen en representaties.`);
};
if(require.main===module){
 const server=spawn(process.env.PYTHON||'python3',['-m','http.server','8256','--bind','127.0.0.1','--directory',path.join(root,'site')],{stdio:'ignore'});
 (async()=>{const start=Date.now();while(true){try{if((await fetch('http://127.0.0.1:8256/wiskunde/rekenlab/')).ok)break;}catch{}if(Date.now()-start>10000)throw Error('Server start niet');await new Promise(r=>setTimeout(r,100));}await module.exports({engines:process.env.REKENLAB_ENGINE?[process.env.REKENLAB_ENGINE]:undefined});})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>server.kill());
}
