// Afzonderlijke browsercontexten: eigen voortgang blijft buiten deze proef.
const {chromium}=require('playwright'),fs=require('node:fs/promises'),path=require('node:path'),assert=require('node:assert/strict'),{spawn}=require('node:child_process');
let base=process.env.REKENHUIS_URL,server;const out=path.resolve('overdracht/rekenhuis-4c-beelden');
async function main(){
 if(!base){const code="import http.server,functools,sys;http.server.ThreadingHTTPServer.request_queue_size=128;http.server.test(HandlerClass=functools.partial(http.server.SimpleHTTPRequestHandler,directory=sys.argv[1]),ServerClass=http.server.ThreadingHTTPServer,port=0,bind='127.0.0.1')";server=spawn(process.env.PYTHON||'python',['-u','-c',code,path.resolve('site')],{stdio:['ignore','pipe','pipe']});server.stderr.on('data',()=>{});await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Testserver start niet')),10000);server.once('error',reject);server.once('exit',()=>reject(Error('Testserver gestopt')));server.stdout.on('data',data=>{const port=String(data).match(/port (\d+)/);if(port){clearTimeout(timer);base='http://127.0.0.1:'+port[1]+'/wiskunde/rekenhuis/';resolve();}});});}
 await fs.mkdir(out,{recursive:true});const browser=await chromium.launch(process.env.REKENHUIS_BROWSER?{executablePath:process.env.REKENHUIS_BROWSER}:{}),errors=[],results=[];
 try{
  async function manyTrees(){const c=await browser.newContext({viewport:{width:768,height:1024},deviceScaleFactor:2,hasTouch:true}),p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));await p.goto(base);await p.locator('#room-mode').waitFor();await p.evaluate(async()=>{const {treeReviewState}=await import('./tree-review.mjs');localStorage.setItem('rekenhuis_v1',JSON.stringify(treeReviewState(32)));});await p.goto(base+'?boomproef=1');await p.waitForLoadState('networkidle');assert.equal(await p.locator('#world image[data-tree-quality]').count(),32);await p.locator('.studio').screenshot({path:path.join(out,'bouwen-32-bomen-768.png')});await c.close();}
  if(process.argv.includes('--only-many')){await manyTrees();assert.deepEqual(errors,[]);console.log('32 werkelijk geplaatste bomen in geïsoleerde interactieve tabletproef vastgelegd.');return;}
  for(const width of [1280,768,390]){
   const context=await browser.newContext({viewport:{width,height:1024},deviceScaleFactor:width===768?2:1,hasTouch:width!==1280}),p=await context.newPage();
   p.on('pageerror',e=>{errors.push(e.message);console.error(e.message);});p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});p.on('request',r=>{if(!r.url().startsWith(new URL(base).origin+'/')&&!r.url().startsWith('data:'))errors.push('extern '+r.url());});
   console.log('Vergelijking '+width+' px');await p.goto(base+'boomvergelijking.html');await p.locator('.tree-card').first().waitFor().catch(e=>{console.error({url:p.url(),errors});throw e;});await p.waitForLoadState('networkidle');
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.equal(await p.evaluate(()=>localStorage.getItem('rekenhuis_v1')),null);
   await p.screenshot({path:path.join(out,'vergelijking-'+width+'.png'),fullPage:true});
   if(width===1280){for(let r=0;r<4;r++){await p.locator('#tree-rotation').selectOption(String(r));await p.waitForLoadState('networkidle');await p.locator('#tree-comparison').screenshot({path:path.join(out,'aanzichten-'+r+'.png')});}
    await p.locator('#tree-rotation').selectOption('0');await p.locator('.tree-garden[data-version="4c"]').screenshot({path:path.join(out,'tuin-4c.png')});}
   await context.close();
  }
  for(const width of [768,1280]){
   const context=await browser.newContext({viewport:{width,height:1024},deviceScaleFactor:width===768?2:1,hasTouch:width===768}),p=await context.newPage();p.on('pageerror',e=>errors.push(e.message));
   await p.goto(base+'?boomproef=1');await p.waitForLoadState('networkidle');
   for(const version of ['4','4b','4c'])for(const count of [1,16,32]){
    const result=await p.evaluate(async({version,count})=>{
     const {treeReviewState}=await import('./tree-review.mjs'),{renderEstate}=await import('./estate-renderer.mjs'),{applyVisualQuality}=await import('./visual-quality.mjs'),{applyTreeQuality,treeViews}=await import('./tree-quality.mjs');
     const s=treeReviewState(count),svg=document.getElementById('world');
     const paths=version==='4c'?treeViews.map(v=>v.href):[0,1,2,3].map(r=>'assets/'+(version==='4b'?'visual-quality':'outdoor')+'/garden-tree-'+r+'.svg');
     const decodeStart=performance.now();await Promise.all(paths.map(src=>{const img=new Image();img.src=src;return img.decode();}));const decodeMs=performance.now()-decodeStart;
     const round=n=>Math.round(n*100)/100,stats=values=>{const sorted=values.slice().sort((a,b)=>a-b);return {median:round(sorted[Math.floor(sorted.length/2)]),p95:round(sorted[Math.ceil(sorted.length*.95)-1])};};
     const render=[],frames=[],raf=()=>new Promise(requestAnimationFrame);let last=await raf();
     for(let n=0;n<48;n++){
      const start=performance.now(),camera={x:Math.sin(n/10)*35,y:Math.cos(n/10)*20,zoom:1+Math.sin(n/12)*.15};
      renderEstate(svg,s,{camera});if(version!=='4')applyVisualQuality(svg,s,{outside:true});if(version==='4c')applyTreeQuality(svg,s);
      const elapsed=performance.now()-start,now=await raf();if(n>=8){render.push(elapsed);frames.push(now-last);}last=now;
     }
     return {version,count,decodeMs:round(decodeMs),renderMs:stats(render),frameIntervalMs:stats(frames),samples:40,warmupFrames:8};
    },{version,count});results.push({width,dpr:width===768?2:1,...result});
    assert.ok(result.renderMs.p95<250,'Tekenwerk onverwacht traag: '+JSON.stringify(result));console.log(JSON.stringify(results.at(-1)));
   }
   // Daadwerkelijke interactieve app, met een normale valide beoordelingssave.
   const fixture=await p.evaluate(async()=>{const {treeReviewState}=await import('./tree-review.mjs');return treeReviewState();});
   await p.evaluate(s=>localStorage.setItem('rekenhuis_v1',JSON.stringify(s)),fixture);await p.reload();await p.waitForLoadState('networkidle');assert.equal(await p.locator('#world image[data-tree-quality]').count(),4);
   await p.locator('.studio').screenshot({path:path.join(out,'bouwen-'+width+'.png')});
   fixture.design.estate.camera={x:-320,y:-465,zoom:2};await p.evaluate(s=>localStorage.setItem('rekenhuis_v1',JSON.stringify(s)),fixture);await p.reload();await p.waitForLoadState('networkidle');await p.locator('#world').screenshot({path:path.join(out,'tuin-detail-'+width+'.png')});
   await p.locator('#open-shop').click();await p.locator('[data-product="garden-tree"]').screenshot({path:path.join(out,'winkel-boom-'+width+'.png')});await context.close();
  }
  await manyTrees();assert.deepEqual(errors,[]);
  const report={browser:browser.version(),platform:process.platform,arch:process.arch,cpu:require('node:os').cpus()[0]?.model,method:'Bestaande renderEstate-engine, legale aangekochte bomen, vier afwisselende rotaties, camera/pan/zoom per frame; 8 opwarmframes en 40 gemeten frames. renderMs is JS/DOM-werk inclusief optionele adapters. frameIntervalMs is requestAnimationFrame-interval inclusief scheduling en paintgelegenheid, geen geïsoleerde GPU-tijd. decodeMs is laden+decoderen op lokale HTTP-server, cache kan warm zijn na vorige scenario’s: geen koude-netwerkbenchmark. Desktophost, tabletviewport/DPR-emulatie, geen fysiek tablet.',results};
  await fs.writeFile(path.join(out,'prestaties.json'),JSON.stringify(report,null,2)+'\n');console.log('Vergelijkingen, interactieve tuinscreenshots, beeldladen en alle prestatieproeven geslaagd.');
 }finally{await browser.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>server?.kill());
