const {chromium}=require('playwright');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');
const key='rekenhuis_gaming_productie_v1',base=process.env.REKENHUIS_URL||'http://localhost:8000/wiskunde/rekenhuis/';const out=path.join(__dirname,'screenshots');
(async()=>{const browser=await chromium.launch({executablePath:process.env.REKENHUIS_BROWSER||'/usr/bin/chromium',args:['--no-sandbox']});const results=[];try{
 for(const width of [390,768,1280]){
  const ctx=await browser.newContext({viewport:{width,height:1000},hasTouch:width===390});const page=await ctx.newPage(),errors=[],http=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)http.push(r.url())});
  await page.goto(base);await page.waitForSelector('#world image');const normal=await page.evaluate(()=>localStorage.getItem('rekenhuis_v1'));assert(normal);
  await page.evaluate(()=>{localStorage.setItem('rekenhuis_gaming_atelier_v1','oude atelierdata');localStorage.setItem('rekenhuis_gaming_2_voorbeeld_v1','oude voorbeelddata')});
  await page.goto(base+'gaming-atelier.html');await page.waitForSelector('#item option',{state:'attached'});
  const read=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
  assert.equal((await read()).game.inventory.length,12);assert.equal((await read()).mounts.length,2);
  await page.locator('#cancel').click();await page.locator('#illustration').selectOption('hybrid');await page.locator('.stage').screenshot({path:path.join(out,`voor-${width}.png`)});
  await page.locator('#illustration').selectOption('production');await page.locator('.stage').screenshot({path:path.join(out,`na-${width}.png`)});
  // Afzonderlijk kiezen en draaien van apparaten, met bestaande dragercontracten.
  for(const id of ['gaming-monitors','gaming-headset']){await page.selectOption('#item','gaming-2:'+id);for(let r=1;r<=4;r++){await page.click('#rotate');assert.equal((await read()).mounts.find(m=>m.childId==='gaming-2:'+id).rotation,r%4)}}
  await page.selectOption('#item','gaming-2:gaming-desk');await page.click('#rotate');assert.equal((await read()).mounts.length,2);
  await page.click('#store');assert.equal((await read()).mounts.length,0);assert.equal((await read()).game.inventory.length,12);
  // Alle twaalf werkelijk opbergen, plaatsen, selecteren, draaien, weer opbergen.
  const ids=(await read()).game.inventory.map(i=>i.catalogId);
  for(const id of ids){await page.selectOption('#item','gaming-2:'+id);await page.click('#store')}
  for(const id of ids){
   await page.selectOption('#item','gaming-2:'+id);await page.fill('#x','1');await page.fill('#y','1');await page.click('#place');
   assert.equal((await read()).game.inventory.find(i=>i.catalogId===id).placement.x,0);
   const obj=page.locator(`#world [data-catalog="${id}"]`);await page.click('#cancel');await obj.locator('.object-hit').click();assert.equal(await page.locator('#item').inputValue(),'gaming-2:'+id);await obj.focus();await page.keyboard.press('Enter');
   for(let n=1;n<=(id==='gaming-wall-art'?2:4);n++){await page.click('#rotate');assert.equal((await read()).game.inventory.find(i=>i.catalogId===id).placement.rotation,id==='gaming-wall-art'?(n%2?3:0):n%4)}
   await page.click('#store');assert.equal((await read()).game.inventory.find(i=>i.catalogId===id).placement,null);
  }
  await page.click('#reset');
  // Pointerselectie en echte sleepbeweging naar een vrije tegel.
  await page.selectOption('#item','gaming-2:gaming-pc');
  await page.locator('#world').scrollIntoViewIfNeeded();
  const coords=await page.locator('#world').evaluate(svg=>{const pt=svg.createSVGPoint(),g=svg.querySelector('#scene');const at=(x,y)=>{pt.x=300+40*(x-y);pt.y=100+20*(x+y);const q=pt.matrixTransform(g.getScreenCTM());return{x:q.x,y:q.y}};return {from:at(5.5,1.5),to:at(5.5,3.5)}});
  await page.mouse.move(coords.from.x,coords.from.y);await page.mouse.down();await page.mouse.move(coords.to.x,coords.to.y,{steps:10});await page.mouse.up();
  assert.equal((await read()).game.inventory.find(i=>i.catalogId==='gaming-pc').placement.y,3);
  const saved=await read();await page.reload();await page.waitForSelector('#item option',{state:'attached'});assert.deepEqual(await read(),saved);
  assert.equal(await page.evaluate(()=>localStorage.getItem('rekenhuis_v1')),normal);assert.equal(await page.evaluate(()=>localStorage.getItem('rekenhuis_gaming_atelier_v1')),'oude atelierdata');assert.equal(await page.evaluate(()=>localStorage.getItem('rekenhuis_gaming_2_voorbeeld_v1')),'oude voorbeelddata');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);assert.deepEqual(errors,[]);assert.deepEqual(http,[]);
  results.push({width,items:12,pointerSelection:true,keyboardSelection:true,rotations:true,mounts:true,storeReplace:true,drag:true,reload:true,oldSavesUnchanged:true,errors,http});await ctx.close();
 }
 for(const mode of ['corrupt','blocked']){const ctx=await browser.newContext();await ctx.addInitScript(({mode,key})=>{if(mode==='corrupt')localStorage.setItem(key,'beschadigd');else{Storage.prototype.getItem=()=>{throw Error('blocked')};Storage.prototype.setItem=()=>{throw Error('blocked')}}},{mode,key});const p=await ctx.newPage();await p.goto(base+'gaming-atelier.html');await p.waitForSelector('#item option',{state:'attached'});await p.selectOption('#item','gaming-2:gaming-monitors');await p.click('#rotate');assert.match(await p.locator('#status').innerText(),/vensterproef/);if(mode==='corrupt')assert.equal(await p.evaluate(k=>localStorage.getItem(k),key),'beschadigd');results.push({mode,playable:true,noOverwrite:true});await ctx.close()}
 fs.writeFileSync(path.join(__dirname,'browser-results.json'),JSON.stringify({browser:await browser.version(),results},null,2)+'\n');console.log(results);
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
