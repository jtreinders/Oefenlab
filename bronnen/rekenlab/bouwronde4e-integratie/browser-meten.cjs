// Echte UI/worker, onafhankelijke antwoorden uit zichtbare tekst, geen privaat antwoordmodel.
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict'),fs=require('node:fs/promises'),path=require('node:path');
const {spawn}=require('node:child_process');
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'../../..');
async function main(){
 const load=p=>import(pathToFileURL(path.join(root,p)));
 const {Practice}=await load('site/wiskunde/rekenlab/session.mjs');
 const {skills,measureIds}=await load('site/wiskunde/rekenlab/skills.mjs');
 const {publicQuestion,generate}=await load('site/wiskunde/rekenlab/generators.mjs');
 const {answerFromPublic}=await load('bronnen/rekenlab/bouwronde4e/tests/orakel.mjs');
 const out=path.join(root,'overdracht/rekenlab-bouwronde4e-integratie/beelden');await fs.mkdir(out,{recursive:true});
 const serve="import http.server,functools,sys;http.server.ThreadingHTTPServer.request_queue_size=128;http.server.test(HandlerClass=functools.partial(http.server.SimpleHTTPRequestHandler,directory=sys.argv[1]),ServerClass=http.server.ThreadingHTTPServer,port=0,bind='127.0.0.1')";
 const server=spawn(process.env.PYTHON||'python3',['-u','-c',serve,path.join(root,'site')]);server.stderr.on('data',()=>{});
 let browser,checks=0,rounds=0,serial=0;
 try{
  const base=await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Testserver start niet')),10000);server.once('error',reject);server.stdout.on('data',s=>{const m=String(s).match(/port (\d+)/);if(m){clearTimeout(timer);resolve('http://127.0.0.1:'+m[1]);}});});
  for(const engine of [chromium,webkit]){
   browser=await engine.launch(engine===chromium?{executablePath:process.env.REKENLAB_BROWSER||'/usr/bin/chromium'}:{});
   for(const width of [375,390,430,768,1280]){
    const ctx=await browser.newContext({viewport:{width,height:900},hasTouch:true,locale:'nl-NL'}),pg=await ctx.newPage(),errors=[];
    pg.setDefaultTimeout(15000);pg.on('pageerror',e=>errors.push(e.message));pg.on('request',r=>{if(!r.url().startsWith(base+'/')&&!/^(data:|blob:)/.test(r.url()))errors.push('extern '+r.url());});pg.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('/favicon.ico'))errors.push(r.status()+' '+r.url());});
    const saved=()=>pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenlab_v1')));
    const ready=async()=>{await pg.locator('#prompt').waitFor();await pg.waitForFunction(()=>document.querySelector('#prompt').textContent.length>0);};
    const answer=async q=>{const value=answerFromPublic(q);if(q.data.options)await pg.locator(`[data-choice="${value}"]`).click();else await pg.locator('#answer').fill(value);};
    const checkCorrect=async()=>{await pg.locator('#check').click();await pg.locator('#feedback').filter({hasText:'✓ Goed'}).waitFor();};
    await pg.goto(base+'/wiskunde/rekenlab/');await pg.waitForFunction(()=>!document.querySelector('#start').disabled);
    for(const id of measureIds)for(let tier=1;tier<=5;tier++)for(const variant of skills[id].variants){
     const p=new Practice();p.learner.skills[id]={tier,streak:0,errors:0,history:[],skillId:id,mastered:false,lastPractice:null,reviewPassedAt:null};
     p.start({skillIds:[id],sessionId:`browser-meet-${++serial}`,seed:serial*1777,now:1000});
     // Vastgelegde tier/variant uitsluitend voor de UI-dekkingsmatrix; de natuurlijke planner is apart bewezen.
     p.session.pending.variant=variant;p.internal=null;const q=p.question();
     await pg.evaluate(s=>localStorage.setItem('rekenlab_v1',JSON.stringify(s)),p.snapshot());await pg.reload();await ready();
     assert.equal(await pg.locator('#prompt').innerText(),q.prompt);
     if(q.data.fixedUnit){
      assert.equal(await pg.locator('.measurement-unit').innerText(),q.data.fixedUnit);assert.ok(await pg.locator('.measurement-unit').isVisible());
      await pg.locator('#answer').fill('123,45');await pg.locator('#fraction-keyboard').click();assert.equal(await pg.locator('#answer').getAttribute('inputmode'),'text');
      await pg.reload();await ready();assert.equal(await pg.locator('#answer').inputValue(),'123,45');assert.equal(await pg.locator('#answer').getAttribute('inputmode'),'text');
      if(width===390){await pg.locator('#answer').fill('1 kg');await pg.locator('#check').click();await pg.locator('#feedback').filter({hasText:/vaste eenheid/}).waitFor();}
     }
     if(width===390){await pg.locator('#hint').click();await pg.locator('#feedback').filter({hasText:'!'}).waitFor();}
     await answer(q);
     if([390,1280].includes(width)&&tier===5&&variant===skills[id].variants.at(-1))await pg.screenshot({path:path.join(out,`${id}-${engine.name()}-${width}.png`),fullPage:true});
     await checkCorrect();
     let state=await saved();assert.equal(state.session.results.length,1);assert.equal(state.session.results[0].correct,!(width===390&&q.data.fixedUnit));
     await pg.locator('#next').click();await pg.locator('#progress').filter({hasText:'Opgave 2 van 10'}).waitFor();await pg.reload();await ready();state=await saved();assert.equal(state.session.results.length,1);
     assert.ok(await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${id} ${width}`);checks++;
     console.log(`PASS meet ${engine.name()} ${width}px ${id} tier ${tier} ${variant}: antwoordvorm, feedback, Volgende, hervatten`);
    }
    if(width===390)for(const id of measureIds){
     await pg.evaluate(()=>localStorage.removeItem('rekenlab_v1'));await pg.reload();await pg.waitForFunction(()=>!document.querySelector('#start').disabled);
     await pg.locator('#module').selectOption(skills[id].module);await pg.locator('#skill').selectOption(id);await pg.locator('#start').click();await ready();
     for(let i=0;i<10;i++){
      const state=await saved(),q=publicQuestion(generate(state.session.pending));await answer(q);await checkCorrect();await pg.locator('#next').click();
      if(i<9)await pg.locator('#progress').filter({hasText:`Opgave ${i+2} van 10`}).waitFor();
     }
     await pg.locator('#reward-status').filter({hasText:'Beloning verwerkt en opgeslagen'}).waitFor();
     const before=await pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')));const state=await saved();assert.equal(state.session.results.length,10);assert.ok(before.receipts.some(r=>r.sessionId===state.session.sessionId));
     await pg.reload();await pg.locator('#reward-status').filter({hasText:'Deze reeks was al verwerkt'}).waitFor();
     const after=await pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')));assert.deepEqual(after,before);rounds++;console.log(`PASS reeks ${engine.name()} ${id}: tien opgaven, echte Rekenhuis-ontvangst, herladen zonder dubbele munten`);
    }
    assert.deepEqual(errors,[]);await ctx.close();
   }
   await browser.close();browser=null;
  }
  assert.equal(checks,measureIds.reduce((n,id)=>n+skills[id].variants.length*5,0)*10);assert.equal(rounds,16);console.log(JSON.stringify({checks,rounds,passed:true}));
 }finally{await browser?.close();server.kill();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
