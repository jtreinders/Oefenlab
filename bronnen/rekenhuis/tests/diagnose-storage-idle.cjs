// Aanvullende diagnose; de bestaande browser-garden-quality.cjs blijft ongewijzigd.
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises'),path=require('node:path');
const {spawn}=require('node:child_process');
async function main(){
 const out=process.env.REKENHUIS_DIAG_OUT||path.resolve(__dirname,'../../../overdracht/rekenhuis-opslagdiagnose-4e/resultaten');
 await fs.mkdir(out,{recursive:true});
 const serve="import http.server,functools,sys;http.server.ThreadingHTTPServer.request_queue_size=128;http.server.test(HandlerClass=functools.partial(http.server.SimpleHTTPRequestHandler,directory=sys.argv[1]),ServerClass=http.server.ThreadingHTTPServer,port=0,bind='127.0.0.1')";
 const server=spawn(process.env.PYTHON||'python3',['-u','-c',serve,path.resolve(__dirname,'../../../site')]);
 server.stderr.on('data',()=>{});
 const base=await new Promise((resolve,reject)=>{server.once('error',reject);server.once('exit',code=>reject(Error('Server gestopt '+code)));server.stdout.on('data',s=>{const m=String(s).match(/port (\d+)/);if(m)resolve('http://127.0.0.1:'+m[1]);});});
 let browser;const results=[];
 try{
  for(const engine of [chromium,webkit]){
   browser=await engine.launch(engine===chromium?{executablePath:process.env.REKENHUIS_BROWSER||'/usr/bin/chromium'}:{});
   for(const width of [375,390,430,768,1280])for(const mode of ['normal','blocked','corrupt']){
    const context=await browser.newContext({viewport:{width,height:900},acceptDownloads:true});
    await context.addInitScript(mode=>{
     window.storageTasks=[];
     if(mode==='blocked')Object.defineProperty(window,'localStorage',{get(){window.storageTasks.push({at:performance.now(),op:'localStorage',status:'blocked'});throw Error('blocked');}});
     else{
      if(mode==='corrupt')localStorage.setItem('rekenhuis_proef_4d_v1','{kapot');
      for(const op of ['getItem','setItem','removeItem']){const original=Storage.prototype[op];Storage.prototype[op]=function(...args){window.storageTasks.push({at:performance.now(),op,key:args[0]});return original.apply(this,args);};}
     }
    },mode);
    const pg=await context.newPage(),events=[],pending=new Map(),errors=[];
    const log=(event,details={})=>events.push({at:Date.now(),event,...details});
    pg.on('request',r=>{pending.set(r,r.url());log('request',{url:r.url()});if(!r.url().startsWith(base+'/')&&!/^(data:|blob:)/.test(r.url()))errors.push('extern '+r.url());});
    pg.on('requestfinished',r=>{pending.delete(r);log('finished',{url:r.url()});});
    pg.on('requestfailed',r=>{pending.delete(r);errors.push(r.failure()?.errorText+' '+r.url());log('requestfailed',{url:r.url(),failure:r.failure()});});
    pg.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
    pg.on('pageerror',e=>{errors.push(e.message);log('pageerror',{message:e.message});});
    pg.on('console',m=>{if(m.type()==='error')errors.push(m.text());log('console',{type:m.type(),text:m.text()});});
    for(const event of ['domcontentloaded','load'])pg.on(event,()=>log(event));
    if(engine===chromium){const cdp=await context.newCDPSession(pg);await cdp.send('Page.enable');await cdp.send('Page.setLifecycleEventsEnabled',{enabled:true});await cdp.send('Network.enable');cdp.on('Page.lifecycleEvent',e=>log('lifecycle',e));for(const name of ['requestWillBeSent','loadingFinished','loadingFailed'])cdp.on('Network.'+name,e=>log('network:'+name,{requestId:e.requestId,url:e.request?.url,timestamp:e.timestamp}));}
    const result={engine:engine.name(),version:browser.version(),width,mode,events};
    try{
     await pg.goto(base+'/wiskunde/rekenhuis/?tuinproef=1');
     try{await pg.waitForLoadState('networkidle');result.networkidle=true;}catch(e){result.networkidle=false;result.idleError=e.message;}
     log('idle-result',{success:result.networkidle,pending:[...pending.values()]});
     result.atIdle={pending:[...pending.values()],state:await pg.evaluate(()=>({ready:document.readyState,busy:document.querySelector('main').getAttribute('aria-busy'),storageTasks:window.storageTasks,resources:performance.getEntriesByType('resource').map(r=>({name:r.name,start:r.startTime,end:r.responseEnd}))}))};
     await require('./wait-garden-ready.cjs')(pg,mode==='normal'?/bewaard/:/geblokkeerd|beschadigd/);
     assert.deepEqual(result.atIdle.pending,[],'Geen open verzoeken op het diagnosemoment');
     assert.equal(await pg.locator('#world image[href$=".webp"]').count(),8);
     // Aanwezige SVG-tags bewijzen niet dat de afbeeldingen werkelijk kunnen laden.
     await pg.evaluate(async()=>{for(const node of document.querySelectorAll('#world image[href$=".webp"]')){const image=new Image();image.src=new URL(node.getAttribute('href'),location.href);await image.decode();}});
     const storage=await pg.locator('#storage-status').textContent();result.storage=storage;
     assert.match(storage,mode==='normal'?/bewaard/:/geblokkeerd|beschadigd/);
     const exportState=async()=>{const download=pg.waitForEvent('download');await pg.locator('#export').click();return JSON.parse(await fs.readFile(await(await download).path(),'utf8'));};
     const before=await exportState();assert.equal(before.inventory.length,8);
     await pg.locator('#open-shop').click();
     await pg.locator('[data-product="garden-tree"] [data-focus="buy:garden-tree"]').click();
     await pg.waitForFunction(()=>document.querySelector('main').getAttribute('aria-busy')!=='true');
     const after=await exportState();assert.equal(after.inventory.length,9);assert.equal(after.coins,before.coins-80);
     if(mode==='normal')assert.deepEqual(await pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_proef_4d_v1'))),after);
     if(mode==='corrupt')assert.equal(await pg.evaluate(()=>localStorage.getItem('rekenhuis_proef_4d_v1')),'{kapot');
     assert.ok(await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
     if([390,1280].includes(width))await pg.screenshot({path:path.join(out,`${engine.name()}-${width}-${mode}.png`),fullPage:true});
     await pg.reload();await pg.locator('#garden-trial').waitFor();await pg.waitForFunction(()=>document.querySelector('main').getAttribute('aria-busy')!=='true');
     const restored=await exportState();
     if(mode==='normal')assert.deepEqual(restored,after);
     else {
      // De proef wordt zonder save opnieuw opgebouwd met verse resultaat-UUID's.
      // Vergelijk de volledige stabiele speltoestand; de vorige onbewaarde aankoop verdwijnt.
      const stable=s=>{const ids=new Map();return JSON.stringify(s).replace(/[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}/g,id=>{if(!ids.has(id))ids.set(id,'uuid-'+ids.size);return ids.get(id);});};
      assert.deepEqual(stable(restored),stable(before));
     }
     result.pending=[...pending.values()];result.storageTasks=await pg.evaluate(()=>window.storageTasks);
     assert.deepEqual(errors,[]);result.application=true;
    }catch(e){result.application=false;result.failure=e.stack;}
    result.errors=errors;results.push(result);
    await fs.writeFile(path.join(out,`${engine.name()}-${width}-${mode}.json`),JSON.stringify(result,null,2)+'\n');
    console.log(JSON.stringify({engine:result.engine,width,mode,networkidle:result.networkidle,application:result.application,failure:result.failure?.split('\n')[0]}));
    await context.close();
   }
   await browser.close();browser=null;
  }
  await fs.writeFile(path.join(out,'samenvatting.json'),JSON.stringify(results.map(({events,storageTasks,...r})=>r),null,2)+'\n');
  assert.equal(results.length,30);assert.ok(results.every(r=>r.application),'Elke engine/breedte/opslagmodus moet werkelijk speelbaar, exporteerbaar en herstelbaar zijn');
  console.log(`30 echte applicatieproeven geslaagd; ${results.filter(r=>!r.networkidle).length} afwijkende networkidle-signalen apart vastgelegd (diagnose, geen applicatietoestand).`);
 }finally{await browser?.close();server.kill();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
