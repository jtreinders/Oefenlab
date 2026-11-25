// Echte UI/worker op een host die .mjs net als de productieserver verkeerd levert.
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'../../..'),base='http://127.0.0.1:8099';
let server,browser,answerStates,matrices;

async function runMatrices(){
 // Elk matrixproces heeft eigen browser, origin en opslag. Start de grootste
 // proeven op beide engines terwijl de basismatrix loopt. Geef daarna de
 // langzamere WebKit-matrix voor procenten de eerst vrijgekomen plaats.
 const tasks=[
  ['browser-percent-change.cjs',8144,'chromium'],
  ['browser-percent-change.cjs',8145,'webkit'],
  ['browser-percent.cjs',8143,'webkit'],
  ['browser-percent.cjs',8142,'chromium'],
 ];
 const failures=[];
 async function run(){
  for(let task=tasks.shift();task;task=tasks.shift()){
   const [matrix,port,engine]=task;
   try{
    await new Promise((resolve,reject)=>{
     const child=spawn(process.execPath,[path.join(__dirname,matrix)],{stdio:'inherit',env:{...process.env,REKENLAB_PORT:String(port),REKENLAB_ENGINE:engine}});
     child.once('error',reject);
     child.once('exit',(code,signal)=>code===0?resolve():reject(Error(`${matrix} (${engine}) mislukt: ${signal||code}`)));
    });
   }catch(error){failures.push(error);}
  }
 }
 await Promise.all([run(),run()]);
 if(failures.length)throw new AggregateError(failures,'Mobiele browsermatrices mislukt');
}

function runAnswerStates(){
 // Deze proef gebruikt een eigen server (8116) en browsercontexten.
 return require('./browser-answer-states.cjs')().then(()=>({ok:true}),error=>({ok:false,error}));
}

async function main(){
 const {generate}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/generators.mjs')));
 const {Practice}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/session.mjs')));
 const {skills}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/skills.mjs')));
 const python=`import http.server,functools
http.server.ThreadingHTTPServer.request_queue_size=128
class Host(http.server.SimpleHTTPRequestHandler):
 protocol_version = "HTTP/1.1"
 disable_nagle_algorithm = True
 def end_headers(self):
  if self.path.endswith((".js",".css",".woff2")):
   self.send_header("Cache-Control", "public, max-age=600, immutable")
  super().end_headers()
 def do_GET(self):
  if self.path=='/favicon.ico':
   self.send_response(204); self.end_headers(); return
  super().do_GET()
 def guess_type(self,path):
  return 'application/octet-stream' if path.endswith('.mjs') else super().guess_type(path)
 def log_message(self,*args): pass
http.server.ThreadingHTTPServer(('127.0.0.1',8099),functools.partial(Host,directory=${JSON.stringify(path.join(root,'site'))})).serve_forever()`;
 server=spawn(process.env.PYTHON||'python3',['-c',python],{stdio:'inherit'});
 const deadline=Date.now()+10000;
 while(true){try{if((await fetch(base)).ok)break;}catch{}if(Date.now()>deadline)throw Error('Testserver start niet');await new Promise(r=>setTimeout(r,100));}
 matrices=runMatrices().then(()=>({ok:true}),error=>({ok:false,error}));
 for(const engine of [chromium,webkit]){
  if(process.env.REKENLAB_ENGINE&&process.env.REKENLAB_ENGINE!==(engine===chromium?'chromium':'webkit'))continue;
  browser=await engine.launch(engine===chromium&&process.env.REKENLAB_BROWSER?{executablePath:process.env.REKENLAB_BROWSER}:{});
  // De oorspronkelijke entry faalt aantoonbaar met dezelfde MIME-fout als live.
  for(const width of [390,1280]){
   const ctx=await browser.newContext({viewport:{width,height:844}}),pg=await ctx.newPage();
   await ctx.route('**/wiskunde/rekenlab/',async r=>{const response=await r.fetch();await r.fulfill({response,body:(await response.text()).replace('src="bootstrap.js"','src="app.mjs"').replace('<option value="">Vaardigheden laden…</option>','')});});
   const moduleResponse=pg.waitForResponse(r=>r.url().endsWith('/app.mjs'));
   await pg.goto(base+'/wiskunde/rekenlab/');
   assert.equal((await moduleResponse).headers()['content-type'],'application/octet-stream');
   await pg.waitForFunction(()=>document.readyState==='complete');
   assert.equal(await pg.locator('#skill option').count(),0);
   await pg.locator('[data-tab="explain"]').click();assert.equal(await pg.locator('#explain').isVisible(),false);
   await ctx.close();
   console.log(`PASS ${engine.name()} ${width}px: oorspronkelijke MIME-blokkade gereproduceerd`);
  }
  for(const width of [375,390,430,768,1280]){
   const ctx=await browser.newContext({viewport:{width,height:844},isMobile:width<1000,hasTouch:true,locale:'nl-NL'}),pg=await ctx.newPage(),errors=[];
   pg.on('pageerror',e=>errors.push(e.message));
   pg.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
   pg.on('response',r=>{if(r.status()>=400)errors.push(`${r.status()} ${r.url()}`);});
   pg.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('blob:')&&!r.url().startsWith('data:'))errors.push('extern '+r.url());if(r.url().endsWith('.mjs'))errors.push('Browser vraagt .mjs op');});
   const saved=()=>pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenlab_v1')));
   const tab=async name=>{await pg.locator(`[data-tab="${name}"]`).tap();assert.equal(await pg.locator(`[data-tab="${name}"]`).getAttribute('aria-selected'),'true');assert.equal(await pg.locator('.spel-nav').getByRole('link',{name:'Rekenen, huidige spelomgeving',exact:true}).getAttribute('aria-current'),'page');};
   const ready=async()=>{await pg.goto(base+'/wiskunde/rekenlab/');await pg.waitForFunction(()=>!document.getElementById('start').disabled&&!!localStorage.getItem('rekenlab_v1'));};
   await ready();
   assert.equal((await pg.locator('#skill-count').innerText()).trim(),`Deze proef bevat ${Object.keys(skills).length} vaardigheden.`);
   for(const mod of ['A','B','C','G','D','V','M','all']){await pg.locator('#module').selectOption(mod);assert.equal(await pg.locator('#skill option').count(),1+Object.values(skills).filter(s=>mod==='all'||s.module===mod).length);}
   for(const mode of ['lesson','support','adaptive'])await pg.locator('#mode').selectOption(mode);
   await pg.locator('#module').selectOption('A');
   await tab('explain');assert.equal(await pg.locator('#explain').isVisible(),true);assert.equal(await pg.locator('#setup').isVisible(),false);
   await tab('free');await pg.locator('#start').tap();await pg.locator('#prompt').waitFor();assert.match(await pg.locator('#progress').innerText(),/telt niet mee/);
   await pg.locator('#hint').tap();await pg.locator('#feedback').waitFor();await pg.locator('#answer').fill('fout');await pg.locator('#check').tap();await pg.locator('#next').waitFor();await pg.locator('#next').tap();await pg.locator('#reset').tap();await pg.locator('#abort').tap();assert.equal((await saved()).session,null);
   await tab('practice');
   // Start met uitsluitend de standaard 'alle vaardigheden', zonder skillkeuze.
   assert.equal(await pg.locator('#skill').inputValue(),'all');await pg.locator('#start').tap();await pg.locator('#prompt').waitFor();assert.equal((await saved()).session.mode,'adaptive');
   await tab('explain');await tab('practice');assert.equal(await pg.locator('#exercise').isVisible(),true);
   for(let i=0;i<10;i++){
    await pg.locator('#progress').filter({hasText:`Opgave ${i+1} van 10`}).waitFor();
    const q=generate((await saved()).session.pending),a=q.answer;
    if(a.kind==='remainder'){await pg.locator('#groups').fill(String(a.quotient));await pg.locator('#remainder').fill(String(a.remainder));}else await pg.locator('#answer').fill(a.value);
    await pg.locator('#check').tap();await pg.locator('#feedback').filter({hasText:'✓ Goed'}).waitFor();
    if(i===4){await pg.reload();await pg.locator('#progress').filter({hasText:'Opgave 6 van 10'}).waitFor();}
    else await pg.locator('#next').tap();
   }
   await pg.locator('#result').waitFor();assert.equal((await saved()).session.results.length,10);assert.match(await pg.locator('#result-text').innerText(),/Reeks afgerond: 10 van 10/);
   await tab('explain');await tab('practice');assert.equal(await pg.locator('#setup').isVisible(),false);
   const download=pg.waitForEvent('download');await pg.locator('#export').tap();const stream=await(await download).createReadStream();let content='';for await(const chunk of stream)content+=chunk;assert.equal(JSON.parse(content).completedTen,true);
   await pg.locator('#again').tap();await pg.locator('#module').selectOption('all');await pg.locator('#start').tap();await pg.locator('#prompt').waitFor();assert.equal((await saved()).session.skillIds.length,Object.keys(skills).length);await pg.locator('#abort').tap();await pg.locator('#again').tap();
   // Fixtures gebruiken de echte herstelroute; alle bediening blijft via touch.
   async function fixture(id,tier,variant){const p=new Practice();p.start({skillIds:[id],seed:73});Object.assign(p.session.pending,{tier,variant,seed:73});const snap=p.snapshot();await pg.evaluate(s=>localStorage.setItem('rekenlab_v1',JSON.stringify(s)),snap);await pg.reload();await pg.locator('#prompt').waitFor();return generate((await saved()).session.pending);}
   await fixture('rk.g.005',1,'read-mark');await pg.locator('[data-line-right]').tap();assert.equal(await pg.locator('#integer-line').getAttribute('aria-valuenow'),'1');await pg.locator('[data-line-left]').tap();await pg.locator('#integer-line').tap();await pg.locator('#integer-line').press('End');await pg.locator('#reset').tap();assert.equal(await pg.locator('#integer-line').getAttribute('aria-valuenow'),'0');
   const choice=await fixture('rk.g.002',2,'number-to-name-choice');await pg.locator(`[data-choice="${choice.answer.value}"]`).tap();await pg.locator('#check').tap();await pg.locator('#feedback').filter({hasText:'✓ Goed'}).waitFor();
   const graph=await fixture('c.graph',2,'regel');await pg.locator('#apply-scale').tap();
   for(let i=0;i<graph.answer.values.length;i++)await pg.locator('.table-value').nth(i).fill(graph.answer.values[i]);
   async function point(p){await pg.locator('#plot').scrollIntoViewIfNeeded();const pos=await pg.locator('#plot').evaluate((svg,{p,s})=>{const v=new DOMPoint(54+(p.x-s.xMin)/(s.xMax-s.xMin)*510,340-(p.y-s.yMin)/(s.yMax-s.yMin)*310).matrixTransform(svg.getScreenCTM());return {x:v.x,y:v.y};},{p,s:graph.data.bounds});await pg.touchscreen.tap(pos.x,pos.y);}
   await point(graph.answer.points[0]);await pg.locator('#undo').tap();
   for(const p of graph.answer.points)await point(p);await pg.locator('#line-mode').tap();for(const p of [graph.answer.points[0],graph.answer.points.at(-1)])await point(p);await pg.locator('#point-mode').tap();await pg.locator('#check').tap();await pg.locator('#feedback').filter({hasText:'✓ Goed'}).waitFor();
   assert.ok(await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   assert.deepEqual(errors,[]);await ctx.close();console.log(`PASS ${engine.name()} ${width}px: tien opgaven, hervatten, export, alle tabs/dropdowns, touch, getalnamen, telhulp, grafiek`);
  }
  // Initialisatiefouten worden zichtbaar; nooit een stil leeg scherm.
  for(const target of ['skills.js','worker.js']){
   const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true}),pg=await ctx.newPage();
   await ctx.route('**/'+target,r=>r.fulfill({status:200,contentType:'text/plain',body:'geen module'}));
   await pg.goto(base+'/wiskunde/rekenlab/');await pg.locator('#storage').filter({hasText:/kon niet laden/}).waitFor();assert.equal(await pg.locator('#start').isDisabled(),true);await pg.locator('.spel-nav [data-bestemming=start]').click();await pg.waitForURL('**/rekenen/start/index.html');await ctx.close();
  }
  for(const corrupt of [false,true]){
   const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
   await ctx.addInitScript(corrupt=>{if(corrupt)localStorage.setItem('rekenlab_v1','{kapot');else Object.defineProperty(window,'localStorage',{get(){throw Error('geblokkeerd');}});},corrupt);
   const pg=await ctx.newPage();await pg.goto(base+'/wiskunde/rekenlab/');await pg.locator('#start').tap();await pg.locator('#prompt').waitFor();await pg.locator('#abort').tap();await pg.locator('#result').waitFor();await ctx.close();
  }
  await require('./browser-foundation.cjs')({browser,base,engine:engine.name()});
  await require('./browser-fractions.cjs')({browser,base,engine:engine.name()});
  await require('./browser-4o.cjs')({browser,base,engine:engine.name()});
  await browser.close();browser=null;
 }
 // De mobiele basis heeft haar browser gesloten. Start 4J op de eigen
 // contexten terwijl de procentmatrices op hun eigen origins afronden.
 const arithmetic=require('./browser-arithmetic.cjs')({base,part:'basis-tweede'})
  .then(()=>({ok:true}),error=>({ok:false,error}));
 // Start de korte antwoordtoestandproef zodra een plaats vrijkomt.
 await Promise.race([matrices,arithmetic]);
 answerStates=runAnswerStates();
 const outcomes=await Promise.all([answerStates,matrices,arithmetic]);
 const errors=outcomes.filter(outcome=>!outcome.ok).map(outcome=>outcome.error);
 if(errors.length)throw new AggregateError(errors,'Mobiele keten mislukt');
 console.log('PASS mobiele keten: antwoordtoestanden en volledige 4C/4D-matrices');
}
main().catch(e=>{console.error(e);process.exitCode=1;}).finally(async()=>{
 await browser?.close();
 if(matrices&&!answerStates)answerStates=runAnswerStates();
 const outcomes=await Promise.all([answerStates,matrices]);
 if(process.exitCode)for(const outcome of outcomes)if(outcome&&!outcome.ok)console.error(outcome.error);
 server?.kill();
});
