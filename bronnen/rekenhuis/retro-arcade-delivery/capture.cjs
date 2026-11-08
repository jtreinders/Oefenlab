// Expliciet aangevraagde browseracceptatie; alleen tijdelijke browsercontexten.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const out=path.join(__dirname,'screenshots');fs.mkdirSync(out,{recursive:true});
const base=process.env.REKENHUIS_URL||'http://localhost:8000/wiskunde/rekenhuis/';
const key='rekenhuis_retro_voorbeeld_v1';
const report=[];
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.REKENHUIS_BROWSER||'/usr/bin/chromium',args:['--no-sandbox']});
 try{
 for(const width of [390,768,1280]){
  const errors=[],external=[],http=[];
  const ctx=await browser.newContext({viewport:{width,height:width===390?844:1000},hasTouch:width===390,recordVideo:width===1280?{dir:path.join(__dirname,'video'),size:{width:1280,height:1000}}:undefined});
  const page=await ctx.newPage();
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(new URL(r.url()).origin!==new URL(base).origin)external.push(r.url());});
  page.on('response',r=>{if(r.status()>=400)http.push(`${r.status()} ${r.url()}`);});
  const idle=()=>page.waitForFunction(()=>document.querySelector('main').getAttribute('aria-busy')!=='true'&&document.querySelector('#world [data-catalog]'));
  await page.goto(base);await idle();
  const normal=await page.evaluate(()=>localStorage.getItem('rekenhuis_v1'));
  assert(normal);
  await page.goto(base+'?retroproef=1');await idle();
  const read=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
  assert.equal((await read()).inventory.length,3);
  assert.equal(await page.evaluate(()=>localStorage.getItem('rekenhuis_v1')),normal);
  await page.locator('.room-stage').screenshot({path:path.join(out,`room-${width}.png`)});
  if(width===1280){
   await page.goto(base+'?retroproef=1&retrovergelijk=1');await idle();
   await page.locator('.room-stage').screenshot({path:path.join(out,'baseline-1280.png')});
   await page.locator('#retro-compare').click();await page.waitForURL(base+'?retroproef=1');await idle();
   assert.equal(await page.locator('.spel-vertrek[open]').count(),0);
  }
  const placements=[['sofa',0,3],['desk',3,0],['gaming-pc',4,4]];
  for(const [type,x,y]of placements){
   const obj=page.locator(`#world [data-catalog="${type}"]`);
   // Echte pointer/touch selectie, vervolgens ook toetsenbordselectie.
   const hit=obj.locator('.object-hit');
   await hit.scrollIntoViewIfNeeded();
   const target=await hit.evaluate(el=>{const xy=el.getAttribute('points').split(' ')[0].split(',').map(Number),p=el.ownerSVGElement.createSVGPoint();p.x=xy[0];p.y=xy[1]+10;const q=p.matrixTransform(el.getScreenCTM());return {x:q.x,y:q.y};});
   if(width===390)await page.touchscreen.tap(target.x,target.y);else await page.mouse.click(target.x,target.y);
   await page.waitForFunction(type=>document.querySelector(`#world [data-catalog="${type}"]`).getAttribute('aria-pressed')==='true',type,{timeout:2000}).catch(async e=>{console.log({width,type,target,hit:await page.evaluate(p=>document.elementFromPoint(p.x,p.y)?.outerHTML,target)});throw e;});
   await obj.focus();await page.keyboard.press('Enter');
   for(let r=1;r<=4;r++){
    await page.locator('#rotate').click();
    await page.waitForFunction(({key,type,r})=>JSON.parse(localStorage.getItem(key)).inventory.find(i=>i.catalogId===type).placement.rotation===r%4,{key,type,r});
    await idle();
    assert((await obj.locator('.object-image').getAttribute('href')).endsWith(`-${r%4}.webp`));
   }
   await page.locator('.coordinate-details summary').click();
   await page.locator('#tile-x').fill(String(x+1));await page.locator('#tile-y').fill(String(y+1));
   await page.locator('#coordinates button').click();
   await page.waitForFunction(({key,type,x,y})=>{const p=JSON.parse(localStorage.getItem(key)).inventory.find(i=>i.catalogId===type).placement;return p.x===x&&p.y===y;},{key,type,x,y});await idle();
   await page.locator('.coordinate-details summary').click();
  }
  // Een echte sleepbeweging met de pc: één logische tegel richting rechtsboven.
  const pc=page.locator('#world [data-catalog="gaming-pc"] .object-hit');await pc.scrollIntoViewIfNeeded();
  const coords=await page.locator('#world').evaluate(svg=>{const g=svg.querySelector('#scene'),pt=svg.createSVGPoint();const at=(x,y)=>{pt.x=x;pt.y=y;const q=pt.matrixTransform(g.getScreenCTM());return {x:q.x,y:q.y};};return {a:at(300,250),b:at(340,230)};});
  await page.mouse.move(coords.a.x,coords.a.y);await page.mouse.down();await page.mouse.move(coords.b.x,coords.b.y,{steps:12});await page.mouse.up();
  await page.waitForFunction(k=>{const p=JSON.parse(localStorage.getItem(k)).inventory.find(i=>i.catalogId==='gaming-pc').placement;return p.x===4&&p.y===3;},key);await idle();
  // Opbergen en opnieuw plaatsen met de bestaande inventarisbediening.
  const sofa=page.locator('#world [data-catalog="sofa"]');await sofa.focus();await page.keyboard.press('Enter');await page.locator('#store').click();
  await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).inventory.find(i=>i.catalogId==='sofa').placement===null,key);await idle();
  await page.locator('.coordinate-details summary').click();await page.locator('#tile-x').fill('1');await page.locator('#tile-y').fill('4');await page.locator('#coordinates button').click();
  await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).inventory.find(i=>i.catalogId==='sofa').placement?.x===0,key);await idle();
  const saved=(await read()).inventory;
  await page.reload();await idle();assert.deepEqual((await read()).inventory,saved);
  // Alle drie gelijktijdig achteraan, ook op telefoon; daarna terug naar vooraan.
  for(const type of ['sofa','desk','gaming-pc']){const obj=page.locator(`#world [data-catalog="${type}"]`);await obj.focus();await page.keyboard.press('Enter');for(let n=0;n<2;n++){await page.locator('#rotate').click();await idle();}}
  await page.locator('#cancel').click();await idle();
  await page.locator('.room-stage').screenshot({path:path.join(out,`rear-${width}.png`)});
  await page.locator('.room-stage').evaluate(el=>el.scrollIntoView({block:'start'}));
  if(width!==768)await page.screenshot({path:path.join(out,`interaction-${width}.png`)});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  if(width===1280){
   for(const [steps,view]of [[1,3],[2,1]]){
    for(const type of ['sofa','desk','gaming-pc']){await page.locator(`#world [data-catalog="${type}"]`).focus();await page.keyboard.press('Enter');for(let n=0;n<steps;n++){await page.locator('#rotate').click();await idle();}}
    await page.locator('#cancel').click();await idle();await page.locator('.room-stage').screenshot({path:path.join(out,`view-${view}-1280.png`)});
   }
  }
  assert.equal(await page.evaluate(()=>localStorage.getItem('rekenhuis_v1')),normal);
  assert.deepEqual(errors,[]);assert.deepEqual(http,[]);assert.deepEqual(external,[]);
  report.push({width,normalSaveUnchanged:true,selectedByPointerAndKeyboard:true,fourRotationsPerItem:true,threeItemsMoved:true,drag:true,storedAndReplaced:true,reloaded:true,overflow:false,errors,http,external});
  await ctx.close();
  if(width===1280)fs.renameSync(await page.video().path(),path.join(__dirname,'video','retro-interactie-1280.webm'));
 }
 // Geweigerde en beschadigde opslag: werkende vensterproef, geen overschrijven.
 for(const mode of ['blocked','corrupt']){
  const ctx=await browser.newContext({viewport:{width:390,height:844}});const p=await ctx.newPage();
  await ctx.addInitScript(({mode,key})=>{if(mode==='blocked'){Storage.prototype.getItem=function(){throw Error('blocked')};Storage.prototype.setItem=function(){throw Error('blocked')};}else{localStorage.setItem(key,'beschadigde proef');localStorage.setItem('rekenhuis_v1','gewone save niet aanraken');}},{mode,key});
  await p.goto(base+'?retroproef=1&urbanproef=1&tuinproef=1&ontwerpproef=1');await p.waitForSelector('#world [data-catalog="sofa"]');
  await p.locator('#world [data-catalog="sofa"]').focus();await p.keyboard.press('Enter');await p.locator('#rotate').click();
  await p.waitForFunction(()=>document.querySelector('#selection').textContent.includes('90°'));
  assert.match(await p.locator('#storage-status').innerText(),/geblokkeerd|beschadigd/);
  if(mode==='corrupt'){assert.equal(await p.evaluate(k=>localStorage.getItem(k),key),'beschadigde proef');assert.equal(await p.evaluate(()=>localStorage.getItem('rekenhuis_v1')),'gewone save niet aanraken');}
  report.push({mode,windowInteraction:true,noOverwrite:true});await ctx.close();
 }
 fs.writeFileSync(path.join(__dirname,'browser-results.json'),JSON.stringify({browser:await browser.version(),report},null,2)+'\n');console.log(JSON.stringify(report,null,2));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
