const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict'),fs=require('node:fs/promises'),path=require('node:path');
const {spawn}=require('node:child_process');
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'../../..');
async function main(){
 const load=p=>import(pathToFileURL(path.join(root,p)));
 const {Practice}=await load('site/wiskunde/rekenlab/session.mjs');
 const {skills,measureIds}=await load('site/wiskunde/rekenlab/skills.mjs');
 const {solve,answerFromPublic}=await load('bronnen/rekenlab/bouwronde4e/tests/orakel.mjs');
 const out=path.join(root,'overdracht/rekenlab-bouwronde4e-integratie/beelden-definitief');await fs.mkdir(out,{recursive:true});
 const server=spawn(process.env.PYTHON||'python3',['-u','-c',"import http.server,functools,sys;http.server.test(HandlerClass=functools.partial(http.server.SimpleHTTPRequestHandler,directory=sys.argv[1]),ServerClass=http.server.ThreadingHTTPServer,port=0,bind='127.0.0.1')",path.join(root,'site')]);server.stderr.on('data',()=>{});
 let browser,checks=0,serial=0;
 try{
  const base=await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Geen testserver')),10000);server.once('error',reject);server.stdout.on('data',s=>{const m=String(s).match(/port (\d+)/);if(m){clearTimeout(timer);resolve('http://127.0.0.1:'+m[1]);}});});
  for(const engine of [chromium,webkit]){
   browser=await engine.launch(engine===chromium?{executablePath:process.env.REKENLAB_BROWSER||'/usr/bin/chromium'}:{});
   for(const width of [390,1280]){
    const ctx=await browser.newContext({viewport:{width,height:900},hasTouch:true}),pg=await ctx.newPage(),errors=[];pg.on('pageerror',e=>errors.push(e.message));
    await pg.goto(base+'/wiskunde/rekenlab/');await pg.waitForFunction(()=>!document.querySelector('#start').disabled);
    for(const id of measureIds){
     let p,q,solution,value;
     for(let seed=1;seed<=200;seed++){
      p=new Practice();p.learner.skills[id]={tier:5,streak:0,errors:0,history:[],skillId:id,mastered:false,lastPractice:null,reviewPassedAt:null};q=p.start({skillIds:[id],sessionId:`units-${++serial}`,seed,now:1000});
      if(id==='rk.m.021'){p.session.pending.variant=skills[id].variants[1];p.internal=null;q=p.question();}
      solution=solve(q);if(solution.kind!=='number'||q.data.options)continue;
      value=Number(solution.value.n)/Number(solution.value.d);if(!Number.isSafeInteger(value*1e6)||Number.isInteger(value))continue;
      break;
     }
     assert.ok(q.data.fixedUnit);assert.ok(Number.isSafeInteger(value*1e6)&&!Number.isInteger(value),id);
     await pg.evaluate(s=>localStorage.setItem('rekenlab_v1',JSON.stringify(s)),p.snapshot());await pg.reload();await pg.locator('#prompt').waitFor();
     assert.equal(await pg.locator('#answer').getAttribute('inputmode'),'decimal');
     assert.ok((await pg.locator('label[for="answer"]').innerText()).includes(q.data.unitName));
     await pg.locator('#answer').fill(String(value).replace('.',','));
     await pg.evaluate(()=>scrollTo(0,0));await pg.waitForFunction(()=>scrollY===0);
     await pg.screenshot({path:path.join(out,`${id}-vast-veld-${engine.name()}-${width}.png`),fullPage:true});
     for(const input of [String(value),String(value).replace('.',','),answerFromPublic(q),` ${answerFromPublic(q)} `]){
      await pg.locator('#reset').click();await pg.locator('#answer').fill(input);await pg.locator('#answer').press('Enter');await pg.locator('#feedback').filter({hasText:'✓ Goed'}).waitFor();
     }
     const results=await pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenlab_v1')).session.results);assert.equal(results.length,1);assert.equal(results[0].correct,true);
     assert.ok((await pg.locator('#next').getAttribute('class')).split(/\s+/).includes('ol-btn'));assert.equal(await pg.locator('#check').isVisible(),false);
     if(engine===chromium){await pg.locator('#next').evaluate(el=>el.scrollIntoView({block:'center'}));await pg.locator('#next').focus();await pg.screenshot({path:path.join(out,`${id}-feedback-goed-${engine.name()}-${width}.png`)});}

     await pg.locator('#reset').click();await pg.locator('#answer').fill(value+' kg');await pg.locator('#answer').press('Enter');await pg.locator('#feedback').filter({hasText:/vaste eenheid/}).waitFor();
     assert.deepEqual(await pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenlab_v1')).session.results),results);
     assert.ok((await pg.locator('#next').getAttribute('class')).split(/\s+/).includes('ol-btn-ghost'));assert.ok(await pg.locator('#check').isVisible());
     if(engine===chromium){await pg.locator('#check').evaluate(el=>el.scrollIntoView({block:'center'}));await pg.locator('#check').focus();await pg.screenshot({path:path.join(out,`${id}-feedback-eenheid-${engine.name()}-${width}.png`)});}

     // Actuele tweede antwoordvorm en rustig beeld vanaf de paginabovenkant.
     const alternateSeed=p.session.pending.seed;
     p.start({skillIds:[id],sessionId:`units-alternate-${++serial}`,seed:1,now:1000});
     Object.assign(p.session.pending,{variant:skills[id].variants.at(-1),seed:alternateSeed});p.internal=null;q=p.question();
     await pg.evaluate(s=>localStorage.setItem('rekenlab_v1',JSON.stringify(s)),p.snapshot());await pg.reload();await pg.locator('#prompt').waitFor();
     const alternate=answerFromPublic(q);
     if(q.data.options)await pg.locator(`[data-choice="${alternate}"]`).click();else await pg.locator('#answer').fill(alternate);
     assert.ok((await pg.getByText('Deze proef bevat',{exact:false}).innerText()).includes(`${Object.keys(skills).length} vaardigheden`));
     await pg.evaluate(()=>scrollTo(0,0));await pg.waitForFunction(()=>scrollY===0);
     await pg.screenshot({path:path.join(out,`${id}-${engine.name()}-${width}.png`),fullPage:true});
     await pg.locator('#check').click();await pg.locator('#feedback').filter({hasText:'✓ Goed'}).waitFor();
     if(id==='rk.m.021'){
      let exact;p.start({skillIds:[id],sessionId:`units-exact-time-${++serial}`,seed:1,now:1000});p.session.pending.variant=skills[id].variants.at(-1);
      for(let seed=0;seed<500;seed++){p.session.pending.seed=seed;p.internal=null;q=p.question();exact=solve(q);if(q.data.fixedUnit==='uur'&&exact.kind==='number'&&exact.value.d%3n===0n)break;}
      assert.equal(q.data.fixedUnit,'uur');assert.equal(exact.value.d%3n,0n);
      await pg.evaluate(s=>localStorage.setItem('rekenlab_v1',JSON.stringify(s)),p.snapshot());await pg.reload();await pg.locator('#prompt').waitFor();
      await pg.locator('#fraction-keyboard').click();await pg.keyboard.type(answerFromPublic(q));
      await pg.reload();await pg.locator('#prompt').waitFor();assert.equal(await pg.locator('#answer').inputValue(),answerFromPublic(q));assert.equal(await pg.locator('#answer').getAttribute('inputmode'),'text');
      await pg.evaluate(()=>scrollTo(0,0));await pg.waitForFunction(()=>scrollY===0);await pg.screenshot({path:path.join(out,`tijd-exacte-breuk-${engine.name()}-${width}.png`),fullPage:true});
      await pg.locator('#answer').press('Enter');await pg.locator('#feedback').filter({hasText:'✓ Goed'}).waitFor();
      console.log(`PASS ${engine.name()} ${width}px tijd: niet-eindige decimaal exact als breuk getypt, herladen en gecontroleerd`);
     }
     assert.ok(await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));checks++;console.log(`PASS ${engine.name()} ${width}px ${id}: vaste eenheid, komma/punt/breuk/spaties, Enter, eerste bewijs behouden`);
    }
    assert.deepEqual(errors,[]);await ctx.close();
   }
   await browser.close();browser=null;
  }
  assert.equal(checks,32);console.log(JSON.stringify({checks,passed:true}));
 }finally{await browser?.close();server.kill();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
