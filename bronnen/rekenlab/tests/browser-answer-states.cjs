// Echte productie-UI/worker: antwoordtoestanden, eerste bewijs en herstel.
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const startBrowserServer=require('./browser-server.cjs');
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'../../..');
module.exports=async function answerStates({engine:onlyEngine=process.env.REKENLAB_ENGINE,port=8116,sharedBrowser}={}){
 const base=`http://127.0.0.1:${port}`;
 const url=base+'/wiskunde/rekenlab/';
 if(sharedBrowser)assert.equal(onlyEngine,sharedBrowser.browserType().name());
 const {Practice}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/session.mjs')));
 const {generate}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/generators.mjs')));
 const server=startBrowserServer(port);
 let browser,count=0;
 try{
  const deadline=Date.now()+10000;while(true){try{if((await fetch(base)).ok)break;}catch{}if(Date.now()>deadline)throw Error('Testserver start niet');await new Promise(r=>setTimeout(r,100));}
  for(const engine of [chromium,webkit]){
   if(onlyEngine&&onlyEngine!==engine.name())continue;
   browser=sharedBrowser??await engine.launch(engine===chromium&&process.env.REKENLAB_BROWSER?{executablePath:process.env.REKENLAB_BROWSER}:{});
   for(const width of [375,390,430,768,1280]){
    const ctx=await browser.newContext({viewport:{width,height:900},hasTouch:true,isMobile:width<768}),pg=await ctx.newPage(),errors=[];
    pg.on('pageerror',e=>errors.push(e.message));
    pg.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.status()+' '+r.url());});
    pg.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('blob:')&&!r.url().startsWith('data:'))errors.push('extern '+r.url());});
    const saved=()=>pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenlab_v1')));
    await pg.goto(url);
    async function load(id,variant){
     const p=new Practice();p.start({skillIds:[id],seed:73});if(variant)p.session.pending.variant=variant;
     await pg.waitForFunction(()=>!document.getElementById('start').disabled);
     await pg.waitForFunction(()=>{const s=JSON.parse(localStorage.getItem('rekenlab_v1'))?.session;return !document.getElementById(s?.status==='active'?'exercise':s?'result':'setup').hidden;});
     await pg.evaluate(s=>localStorage.setItem('rekenlab_v1',JSON.stringify(s)),p.snapshot());
     // Een nieuw proefgeval opent een document met dezelfde origin en assetcache.
     await pg.goto(url+'?proef='+id);
     await pg.locator('#prompt').waitFor();return generate(p.session.pending);
    }
    async function buttons(state){
     if(state==='correct'){
      assert.equal(await pg.locator('#check').isVisible(),false);assert.equal(await pg.locator('#next').isVisible(),true);assert.equal(await pg.locator('#next').evaluate(e=>e.classList.contains('ol-btn')),true);
     }else{
      assert.equal(await pg.locator('#check').isVisible(),true);assert.equal(await pg.locator('#check').innerText(),state==='initial'?'Controleer':'Controleer verbeterd antwoord');assert.equal(await pg.locator('#check').evaluate(e=>e.classList.contains('ol-btn')),true);
      assert.equal(await pg.locator('#next').isVisible(),state!=='initial');assert.equal(await pg.locator('#next').evaluate(e=>e.classList.contains('ol-btn-ghost')),true);
     }
    }
    async function fill(q,wrong=false){
     if(q.answer.kind==='remainder'){await pg.locator('#groups').fill(wrong?'999':String(q.answer.quotient));await pg.locator('#remainder').fill(String(q.answer.remainder));}
     else await pg.locator('#answer').fill(wrong?'onjuist':q.answer.value);
     await pg.locator('#check').click();
     await pg.waitForFunction(wrong=>wrong?document.getElementById('check').textContent==='Controleer verbeterd antwoord'&&!document.getElementById('next').hidden:document.getElementById('check').hidden,wrong);
     await pg.locator('#feedback').filter({hasText:wrong?'!':'✓ Goed'}).waitFor();await buttons(wrong?'wrong':'correct');
    }
    for(const [id,variant]of [['a.mul','direct'],['a.context','multiply'],['a.remainder','direct']]){
     const q=await load(id,variant);await buttons('initial');
     if(id==='a.mul'){
      assert.equal(await pg.locator('#prompt').evaluate(e=>e.classList.contains('is-short-calculation')),true);
      assert.ok(await pg.locator('#prompt').evaluate(e=>parseFloat(getComputedStyle(e).fontSize))>=33);
     }
     await fill(q);const correct=await saved();assert.equal(correct.session.results.length,1);assert.equal(correct.session.results[0].correct,true);assert.equal(correct.session.improvements.length,0);
     await pg.locator('#next').press('Enter');await pg.locator('#progress').filter({hasText:'Opgave 2 van 10'}).waitFor();await buttons('initial');
     const next=generate((await saved()).session.pending);await pg.locator('#hint').click();await fill(next,true);const first=await saved();
     assert.equal(first.session.results[1].correct,false);assert.equal(first.session.results[1].helped,true);
     await fill(next);const improved=await saved();assert.deepEqual(improved.learner,first.learner);assert.deepEqual(improved.session.results,first.session.results);assert.equal(improved.session.improvements.length,1);
     if(process.env.REKENLAB_SCREENSHOTS){fs.mkdirSync(process.env.REKENLAB_SCREENSHOTS,{recursive:true});await pg.screenshot({path:path.join(process.env.REKENLAB_SCREENSHOTS,`${engine.name()}-${width}-${id}.png`),fullPage:true});}
     await pg.locator('#reset').click();await buttons('wrong');assert.deepEqual((await saved()).session.results,first.session.results);
     await fill(next);await pg.reload();await pg.locator('#progress').filter({hasText:'Opgave 3 van 10'}).waitFor();await buttons('initial');
     assert.ok(await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));count++;
    }
    assert.deepEqual(errors,[]);await ctx.close();console.log(`PASS ${engine.name()} ${width}px: alle antwoordtoestanden, context, restvelden, hint, eerste bewijs, verbetering, Opnieuw en hervatten`);
   }
   if(!sharedBrowser)await browser.close();browser=null;
  }
  console.log(`PASS ${count} antwoordtoestandscenario's`);
 }finally{if(!sharedBrowser)await browser?.close();server.kill();}
};
if(require.main===module)module.exports().catch(e=>{console.error(e);process.exitCode=1;});
