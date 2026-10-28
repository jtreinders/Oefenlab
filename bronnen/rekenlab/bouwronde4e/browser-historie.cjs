// Aanvullend op de volledige mobiele ingang: echte oude saves via UI/worker.
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict'),fs=require('node:fs/promises'),path=require('node:path');
const {spawn}=require('node:child_process');
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'../../..');
async function main(){
 const {generate,publicQuestion}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/generators.mjs')));
 const {recover}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/recovery.mjs')));
 const cases=[];
 const add=(name,version,snapshots)=>{const snapshot=snapshots.find(s=>s.session.skillIds.includes('a.mul'));assert.ok(snapshot,name);const p=recover(structuredClone(snapshot)).practice;assert.equal(p.session.generatorVersion,version);assert.equal(p.session.sessionId,snapshot.session.sessionId);cases.push({name,version,snapshot});};
 for(const [file,version]of [['v1','1.0.0'],['v2','2.0.0'],['v21','2.1.0']]){const f=JSON.parse(await fs.readFile(path.join(__dirname,`../tests/fixtures/${file}-compat.json`),'utf8'));add(file+'-origineel',version,f.snapshots);}
 for(const file of ['v22','v23','v24','v25','v26']){const f=JSON.parse(await fs.readFile(path.join(__dirname,`../tests/fixtures/${file}-compat.json`),'utf8'));for(const v of f.fixtures)add(file+'-'+v.version,v.version,v.snapshots);}
 const v27=JSON.parse(await fs.readFile(path.join(__dirname,'v27-baseline.json'),'utf8'));for(const f of v27.fixtures)add('v27-'+f.version,f.version,f.snapshots);
 const serve="import http.server,functools,sys;http.server.ThreadingHTTPServer.request_queue_size=128;http.server.test(HandlerClass=functools.partial(http.server.SimpleHTTPRequestHandler,directory=sys.argv[1]),ServerClass=http.server.ThreadingHTTPServer,port=0,bind='127.0.0.1')";
 const server=spawn(process.env.PYTHON||'python3',['-u','-c',serve,path.join(root,'site')]);server.stderr.on('data',()=>{});
 let browser,checks=0,rounds=0;
 try{
  const base=await new Promise((resolve,reject)=>{const timeout=setTimeout(()=>reject(Error('Historietestserver start niet')),10000);server.once('error',e=>{clearTimeout(timeout);reject(e);});server.stdout.on('data',s=>{const m=String(s).match(/port (\d+)/);if(m){clearTimeout(timeout);resolve('http://127.0.0.1:'+m[1]);}});});
  for(const engine of [chromium,webkit]){
   browser=await engine.launch(engine===chromium?{executablePath:process.env.REKENLAB_BROWSER||'/usr/bin/chromium'}:{});
   for(const width of [375,390,430,768,1280]){
    const context=await browser.newContext({viewport:{width,height:900},hasTouch:true}),pg=await context.newPage(),errors=[];
    pg.on('pageerror',e=>errors.push(e.message));pg.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('/favicon.ico'))errors.push(r.status()+' '+r.url());});
    pg.on('request',r=>{if(!r.url().startsWith(base+'/')&&!/^(data:|blob:)/.test(r.url()))errors.push('extern '+r.url());});
    const saved=()=>pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenlab_v1')));
    for(const c of cases){
     await pg.goto(base+'/wiskunde/rekenlab/');await pg.waitForFunction(()=>!document.querySelector('#start').disabled);
     await pg.waitForFunction(()=>{const s=JSON.parse(localStorage.getItem('rekenlab_v1'))?.session;return !document.getElementById(s?.status==='active'?'exercise':s?'result':'setup').hidden;});
     await pg.evaluate(s=>localStorage.setItem('rekenlab_v1',JSON.stringify(s)),c.snapshot);await pg.reload();await pg.locator('#prompt').waitFor();
     let state=await saved();assert.equal(state.session.generatorVersion,c.version);assert.equal(state.session.sessionId,c.snapshot.session.sessionId);
     const initial=state.session.results.length,complete=width===390;
     for(let turn=0;turn<(complete?10:1)&&state.session.status==='active';turn++){
      const q=generate(state.session.pending);assert.equal(q.generatorVersion,c.version);assert.equal(await pg.locator('#prompt').innerText(),publicQuestion(q).prompt);
      const a=q.answer;
      if(a.kind==='remainder'){await pg.locator('#groups').fill(String(a.quotient));await pg.locator('#remainder').fill(String(a.remainder));}
      else if(a.kind==='choice')await pg.locator(`[data-choice="${a.value}"]`).click();
      else{assert.ok(['number','fraction'].includes(a.kind),c.name+' '+a.kind);await pg.locator('#answer').fill(a.value);}
      await pg.locator('#check').click();await pg.locator('#feedback').filter({hasText:'✓ Goed'}).waitFor();
      const answered=await saved();assert.equal(answered.session.results.length,state.session.results.length+1);assert.equal(answered.session.results.at(-1).correct,true);
      await pg.locator('#next').click();
      if(answered.session.results.length===10)await pg.locator('#result').waitFor();
      else await pg.locator('#progress').filter({hasText:`Opgave ${answered.session.results.length+1} van 10`}).waitFor();
      await pg.reload();
      if(answered.session.results.length===10)await pg.locator('#result').waitFor();else await pg.locator('#prompt').waitFor();
      state=await saved();assert.equal(state.session.generatorVersion,c.version);assert.deepEqual(state.session.results,answered.session.results,'Herlezen mag geen tweede antwoordbewijs maken');
      if(state.session.status==='active')assert.equal(state.session.pending.generatorVersion,c.version);
     }
     if(complete){assert.equal(state.session.status,'completed');assert.equal(state.session.results.length,10);rounds++;}else assert.equal(state.session.results.length,initial+1);
     assert.ok(await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));checks++;
     console.log(`PASS historie ${engine.name()} ${width}px ${c.name}: versie behouden, echt antwoord, Volgende, herladen zonder dubbel bewijs${complete?', volledige reeks':''}`);
    }
    assert.deepEqual(errors,[]);await context.close();
   }
   await browser.close();browser=null;
  }
  assert.equal(checks,cases.length*5*2);assert.equal(rounds,cases.length*2);
  console.log(JSON.stringify({historyCases:checks,fullRounds:rounds,fixtureCases:cases.length,versions:[...new Set(cases.map(c=>c.version))],engines:['chromium','webkit'],widths:[375,390,430,768,1280],passed:true}));
 }finally{await browser?.close();server.kill();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
