// Echte browseropnamen en metingen; geen gegenereerde tuinmockup.
const {chromium}=require('playwright'),{spawn}=require('node:child_process'),fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os');
let server,browser;
async function main(){
 const code="import http.server,functools,sys;http.server.ThreadingHTTPServer.request_queue_size=128;http.server.test(HandlerClass=functools.partial(http.server.SimpleHTTPRequestHandler,directory=sys.argv[1]),ServerClass=http.server.ThreadingHTTPServer,port=0,bind='127.0.0.1')";
 server=spawn(process.env.PYTHON||'python3',['-u','-c',code,path.resolve('site')],{stdio:['ignore','pipe','ignore']});const base=await new Promise((resolve,reject)=>{server.once('error',reject);server.stdout.on('data',d=>{const p=String(d).match(/port (\d+)/);if(p)resolve('http://127.0.0.1:'+p[1]);});});
 browser=await chromium.launch({executablePath:process.env.REKENHUIS_BROWSER||undefined});const out=path.resolve('overdracht/rekenhuis-4d-beelden');await fs.mkdir(out,{recursive:true});const failures=[];
 if(process.argv.includes('--gallery-only')){for(const width of [390,768,1280]){const c=await browser.newContext({viewport:{width,height:1024},deviceScaleFactor:width===1280?1:2}),p=await c.newPage();await p.goto(base+'/wiskunde/rekenhuis/tuinvergelijking.html');for(let r=0;r<4;r++){await p.locator('#garden-rotation').selectOption(String(r));await p.waitForLoadState('networkidle');await p.locator('.garden-card[data-catalog="garden-fence"]').screenshot({path:path.join(out,`garden-fence-${r}-${width}.png`)});}await p.screenshot({path:path.join(out,`objecten-${width}.png`),fullPage:true});await c.close();}return;}

 if(!process.argv.includes('--perf-only'))await require('../tests/browser-garden-quality.cjs')({browser,base,failures,out:process.argv.includes('--checks-only')?undefined:out});
 if(process.argv.includes('--checks-only'))return;
 const results=[];
 for(const width of [390,768,1280]){
  const c=await browser.newContext({viewport:{width,height:1024},deviceScaleFactor:width===1280?1:2}),p=await c.newPage();await p.goto(base+'/wiskunde/rekenhuis/?tuinproef=1');await p.waitForLoadState('networkidle');
  for(const profile of ['standard','garden-4d'])for(const count of [8,16,32])for(let run=0;run<3;run++){
   const result=await p.evaluate(async({profile,count})=>{
    const {gardenReviewState,gardenIds}=await import('./garden-review.mjs'),{buy}=await import('./shop.mjs'),{placeOutdoor,fitsOutdoor}=await import('./estate.mjs'),{exportGame}=await import('./storage.mjs'),{renderEstate}=await import('./estate-renderer.mjs'),{resolveVisual}=await import('./visual-resolver.mjs'),{product}=await import('./config.mjs');
    const s=gardenReviewState();for(const i of s.inventory)i.placement=null;
    while(s.inventory.length<count)buy(s,gardenIds[s.inventory.length%8],'perf-'+s.inventory.length);
    for(const [n,i]of s.inventory.entries()){const r=Math.floor(n/8)%4;let placed=false;for(let y=-4;y<20&&!placed;y++)for(let x=-4;x<20&&!placed;x++)if(fitsOutdoor(s,i,x,y,r)){placeOutdoor(s,i.id,x,y,r);placed=true;}if(!placed)throw Error('Proef past niet');}exportGame(s);
    const urls=[...new Set(s.inventory.map(i=>resolveVisual(product(i.catalogId),i.placement.rotation,profile).href))];const decodeStart=performance.now();await Promise.all(urls.map(src=>{const image=new Image();image.src=src;return image.decode();}));const decodeMs=performance.now()-decodeStart;
    const svg=document.getElementById('world'),render=[],frames=[],raf=()=>new Promise(requestAnimationFrame);let last=await raf();
    for(let n=0;n<132;n++){const start=performance.now();renderEstate(svg,s,{profile,camera:{x:Math.sin(n/10)*25,y:Math.cos(n/10)*20,zoom:1+Math.sin(n/12)*.15}});const elapsed=performance.now()-start,now=await raf();if(n>=12){render.push(elapsed);frames.push(now-last);}last=now;}
    const stats=a=>{a.sort((x,y)=>x-y);return {median:a[Math.floor(a.length/2)],p95:a[Math.ceil(a.length*.95)-1]};};return {decodeMs,uniqueUrls:urls.length,renderMs:stats(render),frameIntervalMs:stats(frames)};
   },{profile,count});results.push({width,dpr:width===1280?1:2,profile,count,run,...result});console.log(JSON.stringify(results.at(-1)));
  }await c.close();
 }
 const networkContext=await browser.newContext({viewport:{width:768,height:1024},deviceScaleFactor:2}),p=await networkContext.newPage(),cdp=await networkContext.newCDPSession(p);await cdp.send('Network.enable');await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:100,downloadThroughput:10000000/8,uploadThroughput:10000000/8});const start=Date.now();await p.goto(base+'/wiskunde/rekenhuis/?tuinproef=1');await p.waitForFunction(()=>document.querySelectorAll('#world image[href$=".webp"]').length===8);await p.evaluate(async()=>{await Promise.all([...document.querySelectorAll('#world image')].map(el=>{const im=new Image();im.src=el.getAttribute('href');return im.decode();}));});const coldLoadMs=Date.now()-start;await networkContext.close();
 await fs.writeFile(path.join(out,'prestaties.json'),JSON.stringify({browser:browser.version(),cpu:os.cpus()[0].model,platform:os.platform(),method:'3 runs per profiel/aantal/viewport; 12 opwarmframes, 120 meetframes; legale gemengde objecten via bestaande functies. JS/DOM-tijd en rAF apart; decode lokaal HTTP met mogelijk warme cache. Desktophost met viewportemulatie, geen fysiek tablet. Cold load gehele app + acht wereldbeelden: cache uit, 10 Mbit/s, 100 ms latency.',coldLoadMs,results},null,2)+'\n');
 console.log('Koude tabletlaadproef '+coldLoadMs+' ms');
}
main().catch(e=>{console.error(e);process.exitCode=1;}).finally(async()=>{await browser?.close();server?.kill();});
