// Volledige leerlingroute op de productie-.js, ook bij fout .mjs-MIME.
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
const {pathToFileURL}=require('node:url');
const path=require('node:path'),fs=require('node:fs');
const root=path.resolve(__dirname,'../../..'),out=process.env.REKENHUIS_SCREENSHOT_DIR;
let server,browser,base;
const errors=[];
async function main(){
 const {simulate}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenhuis/results.mjs')));
 const {generate}=await import(pathToFileURL(path.join(root,'site/wiskunde/rekenlab/generators.mjs')));
 const serve=`import http.server,functools,sys
class Host(http.server.SimpleHTTPRequestHandler):
 def guess_type(self,path):
  return 'application/octet-stream' if path.endswith('.mjs') else super().guess_type(path)
 def log_message(self,*args): pass
http.server.ThreadingHTTPServer.request_queue_size=128
http.server.test(HandlerClass=functools.partial(Host,directory=sys.argv[1]),ServerClass=http.server.ThreadingHTTPServer,port=0,bind='127.0.0.1')`;
 server=spawn(process.env.PYTHON||'python3',['-u','-c',serve,path.join(root,'site')]);
 base=await new Promise((resolve,reject)=>{server.once('error',reject);server.once('exit',c=>reject(Error('Server '+c)));server.stdout.on('data',b=>{const m=String(b).match(/port (\d+)/);if(m)resolve('http://127.0.0.1:'+m[1]);});});
 const engines=process.env.REKENHUIS_WEBKIT?[webkit]:[chromium];
 for(const engine of engines){
 browser=await engine.launch(engine===chromium&&process.env.REKENHUIS_BROWSER?{executablePath:process.env.REKENHUIS_BROWSER}:{});
 async function context(width=1280,mode){
  const ctx=await browser.newContext({viewport:{width,height:950},hasTouch:width<1000,acceptDownloads:true});
  if(mode)await ctx.addInitScript(mode=>{
   if(mode==='quota'){
    if(top===window)window.__rejectHouse=true;
    const original=Storage.prototype.setItem;
    Storage.prototype.setItem=function(key,value){if(key==='rekenhuis_v1'&&top.__rejectHouse)throw Error('quota');return original.call(this,key,value);};
   }
   if(mode==='locks')Object.defineProperty(navigator,'locks',{value:undefined});
  },mode);
  ctx.on('page',pg=>{
   pg.on('pageerror',e=>errors.push(e.message));pg.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
   pg.on('request',r=>{if(r.url().endsWith('.mjs'))errors.push('mjs-runtime '+r.url());if(!r.url().startsWith(base)&&!r.url().startsWith('data:')&&!r.url().startsWith('blob:'))errors.push('extern '+r.url());});
  });return ctx;
 }
 const snapshot=pg=>pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenlab_v1')));
 const house=pg=>pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')));
 async function lab(ctx){const pg=await ctx.newPage();await pg.goto(base+'/wiskunde/rekenlab/');await pg.locator('#start').waitFor({state:'visible'});await pg.waitForFunction(()=>!document.querySelector('#start').disabled);return pg;}
 async function series(pg,correct=10,{hint=false,resume=false}={}){
  await pg.locator('#skill').selectOption('a.mul');await pg.locator('#start').click();
  for(let i=0;i<10;i++){
   await pg.locator('#progress').filter({hasText:`Opgave ${i+1} van 10`}).waitFor();const saved=await snapshot(pg),q=generate(saved.session.pending);
   if(hint&&i===0){await pg.locator('#hint').click();await pg.locator('#feedback').filter({hasText:/^! /}).waitFor();assert.equal((await snapshot(pg)).session.pending.helped,true);}
   await pg.locator('#answer').fill(i<correct?q.answer.value:'fout');await pg.locator('#check').press('Enter');await pg.locator('#next').waitFor({state:'visible'});
   if(i>=correct){await pg.locator('#answer').fill(q.answer.value);await pg.locator('#check').press('Enter');await pg.locator('#feedback').filter({hasText:/Goed/}).waitFor();}
   if(resume&&i===4){await pg.reload();continue;}
   await pg.locator('#next').click();
  }
  await pg.locator('#result').waitFor({state:'visible'});assert.match(await pg.locator('#result-text').innerText(),new RegExp(`${correct} van 10`));
 }
 async function confirmed(pg){await pg.locator('#reward-status').filter({hasText:/Beloning verwerkt en opgeslagen/}).waitFor();assert.match(await pg.locator('#reward-status').innerText(),/Permanente muntbonus ×1: \+0 munten/);}
 async function shot(pg,name){if(out){fs.mkdirSync(out,{recursive:true});await pg.screenshot({path:path.join(out,name+'.png'),fullPage:true});}}
 // Echte oefenroute met een oude set, actieve tijdelijke booster en bonusfractie.
 {
  const fixture=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/phase5.json'),'utf8')),ctx=await context(390);
  await ctx.addInitScript(s=>{try{if(!localStorage.getItem('rekenhuis_v1'))localStorage.setItem('rekenhuis_v1',JSON.stringify(s));}catch{}},fixture);
  const pg=await lab(ctx);await series(pg,1);await pg.locator('#reward-status').filter({hasText:/Beloning verwerkt en opgeslagen/}).waitFor();
  assert.match(await pg.locator('#reward-status').innerText(),/Permanente muntbonus ×1,15: \+0 munten/);assert.match(await pg.locator('#reward-status').innerText(),/Delen van een bonusmunt blijven bewaard/);
  const state=await house(pg),receipt=state.receipts.at(-1);assert.equal(receipt.total,11);assert.equal(receipt.extra,4);assert.equal(receipt.bonus.remainderAfter,3000);assert.equal(state.coins,fixture.coins+11);
  await pg.reload();await pg.locator('#reward-status').filter({hasText:/Deze reeks was al verwerkt/}).waitFor();assert.deepEqual(await house(pg),state);
  await pg.getByRole('link',{name:'Naar mijn Rekenhuis',exact:true}).click();await pg.locator('#world .tile').first().waitFor();await pg.getByText('Boosters',{exact:true}).click();await pg.locator('#pupil-reward').filter({hasText:/Delen van een bonusmunt blijven bewaard/}).waitFor();assert.match(await pg.locator('#pupil-reward').innerText(),/Delen van een bonusmunt blijven bewaard/);
  await pg.locator('.album-overview>summary').click();assert.match(await pg.locator('#album-overview h3').first().innerText(),/muntbonus ×1,15/);
  await shot(pg,'permanente-bonus-390');await ctx.close();console.log('Echte bonusroute: oude set ×1,15, tijdelijke ×3 apart, 0,30 munt bewaard, herladen betaalt niet dubbel');
 }
 if(process.env.REKENHUIS_BONUS_ONLY){await browser.close();browser=null;continue;}
 for(const width of [390,768,1280])for(const correct of [0,5,10]){
  const ctx=await context(width),pg=await lab(ctx);await series(pg,correct,{hint:true,resume:true});await confirmed(pg);
  const state=await house(pg);assert.equal(state.earnedCoins,correct*2+5+(correct===10?5:0));assert.equal((await snapshot(pg)).session.results[0].helped,true);
  assert.ok(await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert.ok(await pg.getByRole('link',{name:/Terug naar (Wiskunde|Rekenen)/}).count());
  await shot(pg,`resultaat-${correct}-${width}`);
  const saved=await snapshot(pg);await pg.reload();await confirmed(pg);assert.deepEqual(await house(pg),state);
  await pg.getByRole('link',{name:'Naar mijn Rekenhuis',exact:true}).click();await pg.locator('#world .tile').first().waitFor();assert.equal(await pg.locator('#coins').textContent(),String(state.coins));
  await pg.locator('.huis-acties').getByRole('link',{name:'Rekenen',exact:true}).click();await confirmed(pg);assert.deepEqual(await house(pg),state);
  const resultDownload=pg.waitForEvent('download');await pg.locator('#export').click();const json=fs.readFileSync(await (await resultDownload).path(),'utf8');assert.equal(JSON.parse(json).sessionId,saved.session.sessionId);
  await pg.getByRole('link',{name:'Naar mijn Rekenhuis',exact:true}).click();await pg.locator('#world .tile').first().waitFor();
  await pg.getByText('Opslaan',{exact:true}).click();
  await pg.getByText('Rekenlab-resultaat ontvangen',{exact:true}).click();
  await pg.locator('#result-import').setInputFiles({name:'result.json',mimeType:'application/json',buffer:Buffer.from(json)});await pg.locator('#feedback').filter({hasText:/al beloond/}).waitFor();assert.deepEqual(await house(pg),state);
  const download=pg.waitForEvent('download');await pg.locator('#export').click();const exported=fs.readFileSync(await (await download).path(),'utf8');await pg.locator('#import').setInputFiles({name:'save.json',mimeType:'application/json',buffer:Buffer.from(exported)});await pg.locator('#feedback').filter({hasText:/hersteld/}).waitFor();assert.deepEqual(await house(pg),state);
  await ctx.close();console.log(`${engine.name()} ${width}px ${correct}/10: echte antwoorden, verbeteren, hint, hervatten, ontvangst, huis, terug, herladen en JSON-import één keer beloond`);
 }
 // Meerdere echte reeksen zijn nodig voor het bestaande eerste-beheersingscriterium.
 {const ctx=await context(390),pg=await lab(ctx);let bonus=0;for(let n=0;n<6;n++){await series(pg);await confirmed(pg);bonus+=(await house(pg)).receipts.at(-1).mastery;await pg.locator('#again').tap();}assert.equal(bonus,20);assert.equal((await house(pg)).mastered.length,1);await ctx.close();console.log('Echte beheersing over zes reeksen: één bonus, herhaalde beheersing geen tweede bonus');}
 {const ctx=await context(768),pg=await lab(ctx);await pg.locator('#skill').selectOption('a.mul');await pg.locator('#start').click();await pg.locator('#answer').fill('fout');await pg.locator('#check').click();await pg.locator('#next').waitFor();await pg.locator('#abort').tap();await pg.locator('#reward-status').filter({hasText:/Geen munten/}).waitFor();assert.equal(await house(pg),null);await ctx.close();console.log('Afgebroken reeks ontvangt geen munten');}
 for(const mode of ['quota','locks','corrupt']){
  const ctx=await context(390,mode),pg=await lab(ctx);if(mode==='corrupt')await pg.evaluate(()=>localStorage.setItem('rekenhuis_v1','{broken'));
  await series(pg,5);await pg.locator('#reward-status').filter({hasText:/Beloning niet bevestigd/}).waitFor();assert.doesNotMatch(await pg.locator('#reward-status').innerText(),/\d+ munten verdiend/);
  assert.equal(await pg.evaluate(()=>localStorage.getItem('rekenhuis_v1')),mode==='corrupt'?'{broken':null);await shot(pg,'opslagfout-'+mode);
  if(mode==='quota'){await pg.evaluate(()=>window.__rejectHouse=false);await pg.locator('#reward-retry').tap();await confirmed(pg);assert.equal((await house(pg)).earnedCoins,15);}
  await ctx.close();console.log(mode+': geen onbevestigde munten; waar herstelbaar werkt opnieuw overdragen');
 }
 {const ctx=await context(),pg=await lab(ctx),oldHouse=await ctx.newPage();await oldHouse.goto(base+'/wiskunde/rekenhuis/');await oldHouse.locator('#world .tile').first().waitFor();
  await series(pg);await confirmed(pg);const before=await house(pg),saved=await snapshot(pg);
  await oldHouse.locator('#open-shop').click();await oldHouse.getByRole('button',{name:'Koop Plant',exact:true}).click();await oldHouse.locator('#feedback').filter({hasText:/ander tabblad/}).waitFor();assert.deepEqual(await house(pg),before);
  const a=await ctx.newPage(),b=await ctx.newPage();await Promise.all([a.goto(base+'/wiskunde/rekenlab/'),b.goto(base+'/wiskunde/rekenlab/')]);await Promise.all([confirmed(a),confirmed(b)]);assert.deepEqual(await house(pg),before);
  // Nieuwe overdracht na verlies van alleen Rekenlab's actieve sessie blijft ontdubbeld.
  await pg.evaluate(saved=>localStorage.setItem('rekenlab_v1',JSON.stringify(saved)),saved);await pg.reload();await confirmed(pg);assert.deepEqual(await house(pg),before);
  await ctx.close();console.log('Meerdere tabbladen en stale huis-tab: geen dubbele bonnen of overschreven beloning');
 }
 // De transportpoort negeert verkeerde origin/source en een ontbrekende ontvanger.
 {const ctx=await context(),pg=await lab(ctx),result=simulate();
  await pg.evaluate(async result=>{
   const frame=document.createElement('iframe');frame.hidden=true;
   const ready=new Promise(resolve=>{const listener=e=>{if(e.source===frame.contentWindow&&e.data?.type==='rekenhuis:ready:v1'){removeEventListener('message',listener);resolve();}};addEventListener('message',listener);});
   frame.src='../rekenhuis/ontvangst.html';document.body.append(frame);await ready;
   const data={type:'rekenhuis:submit:v1',requestId:'spoof',result},target=frame.contentWindow;
   target.dispatchEvent(new target.MessageEvent('message',{origin:'https://andere-school.invalid',source:window,data}));
   target.dispatchEvent(new target.MessageEvent('message',{origin:location.origin,source:target,data}));
   await new Promise(resolve=>setTimeout(resolve,50));frame.remove();
  },result);assert.equal(await house(pg),null);
  await ctx.route('**/rekenhuis/ontvangst.html',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><title>Ontvanger tijdelijk onbereikbaar</title>'}));
  const message=await pg.evaluate(async result=>{const {deliverResult}=await import('./browser/delivery.js');try{await deliverResult(result,{timeout:150});return 'onterecht bevestigd';}catch(error){return error.message;}},result);
  assert.match(message,/nog niet bevestigd/);assert.equal(await house(pg),null);await ctx.unroute('**/rekenhuis/ontvangst.html');
  const confirmation=await pg.evaluate(async result=>(await import('./browser/delivery.js')).deliverResult(result),result);assert.equal(confirmation.receipt.total,30);assert.equal((await house(pg)).receipts.length,1);
  await ctx.close();console.log('Verkeerde origin/source genegeerd, transporttimeout betaalt niets, dezelfde overdracht daarna succesvol');
 }
 // Gelijktijdige ontvangst in twee echte frames met nog onbetaald resultaat.
 {const ctx=await context(),pg=await lab(ctx);await series(pg);await confirmed(pg);const saved=await snapshot(pg);await pg.evaluate(async()=>{localStorage.removeItem('rekenhuis_v1');await new Promise((resolve,reject)=>{const r=indexedDB.deleteDatabase('rekenhuis-opslagsynchronisatie-v1');r.onsuccess=resolve;r.onerror=reject;});});
  const a=await ctx.newPage(),b=await ctx.newPage();await Promise.all([a.goto(base+'/wiskunde/rekenlab/'),b.goto(base+'/wiskunde/rekenlab/')]);await Promise.all([confirmed(a),confirmed(b)]);const state=await house(a);assert.equal(state.receipts.length,1);assert.equal(state.earnedCoins,30);assert.equal(state.receipts[0].sessionId,saved.session.sessionId);await ctx.close();console.log('Twee echte ontvangers tegelijk: exact één betaling');
 }
 await browser.close();browser=null;
 }
 assert.deepEqual(errors,[]);console.log('Geen consolefouten, externe verzoeken, 404 of runtime-.mjs; fout MIME bewust actief.');
}
main().catch(e=>{console.error(e);console.error(errors);process.exitCode=1;}).finally(async()=>{await browser?.close();server?.kill();});
