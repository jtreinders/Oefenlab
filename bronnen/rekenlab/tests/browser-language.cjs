// Productie-.js in Chromium en WebKit, twee invoervelden en ongewijzigd bewijs.
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const startBrowserServer=require('./browser-server.cjs');
const {spawn}=require('node:child_process');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs');
const root=path.resolve(__dirname,'../../..'),base='http://127.0.0.1:8102';
let server;
async function main(){
 const {Practice}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/session.mjs')));
 const {generate}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/generators.mjs')));
 const fixtures={};
 for(const [n,d] of [[10,5],[5,2]]){
  const p=new Practice();p.start({skillIds:['a.remainder'],seed:42});
  for(let seed=1;seed<10000;seed++){p.session.pending.seed=seed;p.internal=null;const q=generate(p.session.pending);if(q.data.n===n&&q.data.divisor===d){fixtures[n]=p.snapshot();break;}}
  assert.ok(fixtures[n]);
 }
 server=startBrowserServer(8102);
 const start=Date.now();while(true){try{if((await fetch(base)).ok)break;}catch{}if(Date.now()-start>10000)throw Error('Testserver start niet');await new Promise(r=>setTimeout(r,100));}
 const out=process.env.REKENLAB_SCREENSHOTS||path.join(root,'overdracht/rekenlab-taal-antwoordvormen/beelden');fs.mkdirSync(out,{recursive:true});
 // Elke engine heeft eigen leerling- en verhoudingensessies. Per engine
 // draait één verhoudingsmatrix tegelijk naast de leerlingbrowser.
 const outcomes=await Promise.allSettled([
  runLearnerRoutes(chromium,fixtures,generate,out),runLearnerRoutes(webkit,fixtures,generate,out),
  runRatios('chromium',0),runRatios('webkit',2),
 ]);
 const errors=outcomes.filter(result=>result.status==='rejected').map(result=>result.reason);
 if(errors.length)throw new AggregateError(errors,'Taal-, verhoudings- en rekenproeven mislukt');
 const count=outcomes[0].value+outcomes[1].value;
 console.log(`PASS ${count} invoerproeven: Chromium en WebKit op 375/390/430/1280 px, labels, Tab/Enter, touch, nulrest, decimale rest, verbeteren, bewijs, geen overloop of netwerk-/consolefouten.`);
}

async function runLearnerRoutes(engine,fixtures,generate,out){
 const browser=await engine.launch(engine===chromium&&process.env.REKENLAB_BROWSER?{executablePath:process.env.REKENLAB_BROWSER}:{});
 let count=0;
 let arithmetic;
 try{
  for(const width of [375,390,430,1280]){
   const ctx=await browser.newContext({viewport:{width,height:844},hasTouch:true,isMobile:width<1000,locale:'nl-NL'}),pg=await ctx.newPage(),errors=[];
   pg.on('pageerror',e=>errors.push(e.message));pg.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.status()+' '+r.url());});
   pg.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('data:')&&!r.url().startsWith('blob:'))errors.push('extern '+r.url());});
   const saved=()=>pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenlab_v1')));
   async function load(n){if(pg.url()!==base+'/wiskunde/rekenlab/')await pg.goto(base+'/wiskunde/rekenlab/');await pg.waitForFunction(()=>!document.getElementById('start').disabled);await pg.evaluate(s=>localStorage.setItem('rekenlab_v1',JSON.stringify(s)),fixtures[n]);await pg.reload();await pg.locator('#groups').waitFor();assert.equal(await pg.locator('#answer').count(),0);assert.match(await pg.locator('#prompt').innerText(),/Hoeveel volle groepjes/);assert.equal(await pg.locator('#remainder').getAttribute('inputmode'),'numeric');}
   async function input(groups,rest,fragment){await pg.getByLabel('Aantal volle groepjes',{exact:true}).fill(groups);await pg.getByLabel('Aantal dat overblijft (rest)',{exact:true}).fill(rest);await pg.locator('#groups').focus();await pg.keyboard.press('Tab');assert.equal(await pg.locator('#remainder').evaluate(el=>el===document.activeElement),true);await pg.keyboard.press('Enter');await pg.locator('#feedback').filter({hasText:fragment}).waitFor();count++;}
   await load(5);
   await pg.locator('#groups').fill('2');await pg.locator('#groups').press('Enter');
   assert.equal(await pg.locator('#remainder').evaluate(el=>el===document.activeElement),true);
   assert.equal((await saved()).session.results.length,0);
   assert.equal(await pg.locator('#groups').getAttribute('enterkeyhint'),'next');
   assert.equal(await pg.locator('#remainder').getAttribute('enterkeyhint'),'done');
   await pg.reload();await pg.locator('#groups').waitFor();
   assert.equal(await pg.locator('#groups').inputValue(),'2');assert.equal(await pg.locator('#remainder').inputValue(),'');
   await pg.locator('#remainder').fill('0,5');await pg.reload();await pg.locator('#groups').waitFor();
   assert.equal(await pg.locator('#remainder').inputValue(),'0,5');assert.equal((await saved()).session.results.length,0);
   await input('3','','rest ontbreekt');assert.equal(await pg.locator('#answer-instruction').isVisible(),true);
   await pg.locator('#reset').tap();await pg.reload();await pg.locator('#groups').waitFor();
   assert.equal(await pg.locator('#groups').inputValue(),'');assert.equal(await pg.locator('#remainder').inputValue(),'');
   await load(10);await input('2','','Schrijf ook de rest');let first=await saved();assert.equal(first.session.results[0].correct,false);assert.deepEqual(first.session.results[0].components,{groups:true,rest:false});const learner=first.learner;
   await pg.locator('#hint').tap();await pg.locator('#feedback').filter({hasText:'Je eerste antwoord blijft voor de voortgang staan.'}).waitFor();assert.match(await pg.locator('#feedback').innerText(),/rest is 0/);
   await input('2','0','✓ Goed');let state=await saved();assert.equal(state.session.results.length,1);assert.deepEqual(state.learner,learner);assert.equal(state.session.results[0].correct,false);
   await pg.locator('#reset').tap();assert.equal(await pg.locator('#groups').inputValue(),'');assert.equal(await pg.locator('#remainder').inputValue(),'');
   await load(5);await input('2','0,5','geen decimaal');state=await saved();assert.deepEqual(state.session.results[0].components,{groups:true,rest:false});const before=state.learner;
   await pg.locator('#hint').tap();await pg.locator('#feedback').filter({hasText:'Je eerste antwoord blijft voor de voortgang staan.'}).waitFor();assert.match(await pg.locator('#feedback').innerText(),/hele groepen goed: 2/);assert.doesNotMatch(await pg.locator('#feedback').innerText(),/Vul in: 2 rest 1/);
   await pg.screenshot({path:path.join(out,`rest-decimaal-${engine.name()}-${width}.png`),fullPage:true});
   await input('2','1','✓ Goed');assert.deepEqual((await saved()).learner,before);
   await pg.locator('#reset').tap();await input('1','2','nog een hele groep');await input('','1','Je rest klopt');
   assert.ok(await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await load(5);await input('2','1','✓ Goed');assert.equal((await saved()).session.results[0].correct,true);
   await load(10);await input('2','0','✓ Goed');assert.equal((await saved()).session.results[0].correct,true);
   await load(5);await input('2 rest 1','','Ik herken de rest niet');assert.equal((await saved()).session.results[0].correct,false);
   await pg.locator('#next').tap();await pg.locator('#progress').filter({hasText:'Opgave 2'}).waitFor();
   assert.equal(await pg.locator('#groups').inputValue(),'');assert.equal(await pg.locator('#remainder').inputValue(),'');
   assert.deepEqual(errors,[]);await ctx.close();
  }
  arithmetic=require('./browser-arithmetic.cjs')({base,engines:[engine.name()],part:'vervolg',sharedBrowser:browser})
   .then(()=>null,error=>error);
  await require('./browser-4p.cjs')({browser,base,engine:engine.name()});
  await require('./browser-4q.cjs')({browser,base,engine:engine.name()});
  await require('./browser-classificatie.cjs')({browser,base,engine:engine.name()});
  await require('./browser-4s.cjs')({browser,base,engine:engine.name()});
  await require('../integratie4t/browser.cjs')({browser,base,engine:engine.name()});
  const arithmeticError=await arithmetic;
  if(arithmeticError)throw arithmeticError;
  return count;
 }finally{
  await arithmetic;
  await browser.close();
 }
}
// Beide verhoudingsmatrices gebruiken eigen hosts en browseropslag.
async function runRatios(engine,offset){
 const errors=[];
 for(const [name,port] of [['browser-ratios4b.cjs',8104],['browser-ratios.cjs',8103]]){
  await new Promise((resolve,reject)=>{
   const child=spawn(process.execPath,[path.join(__dirname,name)],{stdio:'inherit',env:{...process.env,REKENLAB_PORT:String(port+offset),REKENLAB_ENGINE:engine}});
   child.once('error',reject);
   child.once('exit',(code,signal)=>code===0?resolve():reject(Error(`${name} ${engine} mislukt: ${signal||code}`)));
  }).catch(error=>errors.push(error));
 }
 if(errors.length)throw new AggregateError(errors,`Verhoudingsmatrices ${engine} mislukt`);
}
main().catch(error=>{console.error(error);process.exitCode=1;}).finally(()=>server?.kill());
