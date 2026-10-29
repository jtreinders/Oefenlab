const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict'),path=require('node:path');
const {spawn}=require('node:child_process');
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'../../..');
async function main(){
 const {measureIds,skills}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/skills.mjs')));
 const {answerFromPublic}=await import(pathToFileURL(path.join(root,'bronnen/rekenlab/bouwronde4e/tests/orakel.mjs')));
 const server=spawn(process.env.PYTHON||'python3',['-u','-c',"import http.server,functools,sys;http.server.test(HandlerClass=functools.partial(http.server.SimpleHTTPRequestHandler,directory=sys.argv[1]),ServerClass=http.server.ThreadingHTTPServer,port=0,bind='127.0.0.1')",path.join(root,'site')]);server.stderr.on('data',()=>{});
 let browser,checks=0;
 try{
  const base=await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Geen testserver')),10000);server.once('error',reject);server.stdout.on('data',s=>{const m=String(s).match(/port (\d+)/);if(m){clearTimeout(timer);resolve('http://127.0.0.1:'+m[1]);}});});
  for(const engine of [chromium,webkit]){
   browser=await engine.launch(engine===chromium?{executablePath:process.env.REKENLAB_BROWSER||'/usr/bin/chromium'}:{});
   for(const mode of ['normal','blocked','corrupt'])for(const id of measureIds){
    const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true}),pg=await ctx.newPage(),errors=[];pg.setDefaultTimeout(15000);pg.on('pageerror',e=>errors.push(e.message));
    if(mode==='blocked')await ctx.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Opslag geblokkeerd','SecurityError');}});});
    if(mode==='corrupt')await ctx.addInitScript(()=>{if(!sessionStorage.getItem('seeded')){localStorage.setItem('rekenlab_v1','{beschadigd-4e');sessionStorage.setItem('seeded','true');}});
    await pg.goto(base+'/wiskunde/rekenlab/');await pg.waitForFunction(()=>!document.querySelector('#start').disabled);
    if(mode==='corrupt'){assert.equal(await pg.evaluate(()=>localStorage.getItem('rekenlab_recovery_v1')),'{beschadigd-4e');await pg.locator('#storage').filter({hasText:/beschadigd/}).waitFor();}
    if(mode==='blocked')await pg.locator('#storage').filter({hasText:/geblokkeerd/}).waitFor();
    await pg.locator('#module').selectOption(skills[id].module);await pg.locator('#skill').selectOption(id);await pg.locator('#start').click();await pg.locator('#prompt').waitFor();
    assert.equal(await pg.locator('#prompt').evaluate(el=>el===document.activeElement),true);
    for(let i=0;i<2;i++){
     const q={skillId:id,prompt:await pg.locator('#prompt').innerText(),data:{}};
     const choices=await pg.locator('[data-choice]').evaluateAll(nodes=>nodes.map(el=>({value:el.dataset.choice,label:el.textContent})));
     if(choices.length)q.data.options=choices;
     const answer=answerFromPublic(q);
     if(choices.length){await pg.locator(`[data-choice="${answer}"]`).focus();await pg.keyboard.press('Enter');await pg.locator('#check').focus();await pg.keyboard.press('Enter');}
     else{await pg.locator('#answer').focus();await pg.keyboard.type(i===0?'999999999':answer);await pg.keyboard.press('Enter');}
     await pg.locator('#feedback').filter({hasText:i===0?'!':'✓ Goed'}).waitFor();
     if(i===0){
      await pg.locator('#check').filter({hasText:'Controleer verbeterd antwoord'}).waitFor();
      await pg.locator('#hint').focus();await pg.keyboard.press('Enter');await pg.locator('#feedback').filter({hasText:'!'}).waitFor();
      await pg.locator('#answer').focus();await pg.keyboard.press('ControlOrMeta+A');await pg.keyboard.type(answer);await pg.keyboard.press('Enter');await pg.locator('#feedback').filter({hasText:'✓ Goed'}).waitFor();
     }
     await pg.locator('#next').focus();await pg.keyboard.press('Enter');await pg.locator('#progress').filter({hasText:`Opgave ${i+2} van 10`}).waitFor();
    }
    if(mode!=='blocked'){const before=await pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenlab_v1')));assert.equal(before.session.results.length,2);assert.equal(before.session.results[0].correct,false);assert.equal(before.session.results[1].correct,true);await pg.reload();await pg.locator('#progress').filter({hasText:'Opgave 3 van 10'}).waitFor();assert.deepEqual(await pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenlab_v1')).session.results),before.session.results);}
    else{await pg.reload();await pg.locator('#setup').waitFor();await pg.waitForFunction(()=>!document.querySelector('#start').disabled);}
    assert.deepEqual(errors,[]);await ctx.close();checks++;console.log(`PASS ${engine.name()} ${id} ${mode}: Enter, focus, fout/hint/verbetering, Volgende, opslaggedrag`);
   }
   await browser.close();browser=null;
  }
  assert.equal(checks,48);console.log(JSON.stringify({checks,passed:true}));
 }finally{await browser?.close();server.kill();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
