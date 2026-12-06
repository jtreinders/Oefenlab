// Zelfde bediening als het gewone spel, eigen opslagsleutel. Geen privévoortgang.
const assert=require('node:assert/strict'),fs=require('node:fs/promises'),path=require('node:path');
module.exports=async function({browser,base,failures=[],out}){
 const url=base+'/wiskunde/rekenhuis/',key='rekenhuis_proef_4d_v1';
 // Houd de eerste echte Web Lock vast: zichtbare munten betekenen nog geen save.
 // De test bepaalt het vrijgavemoment; er is geen klokafhankelijke slaap nodig.
 const startup=await browser.newContext({viewport:{width:375,height:844}});
 await startup.addInitScript(()=>{
  const request=navigator.locks.request.bind(navigator.locks);
  let first=localStorage.getItem('rekenhuis_v1')===null;
  navigator.locks.request=(name,options,callback)=>request(name,options,async lock=>{
   if(first){first=false;await new Promise(resolve=>{window.releaseInitialSave=resolve;});}
   return callback(lock);
  });
 });
 const opening=await startup.newPage();opening.on('pageerror',e=>failures.push(e.message));
 await opening.goto(url);await opening.waitForFunction(()=>typeof window.releaseInitialSave==='function');
 assert.equal(await opening.locator('#coins').textContent(),'25');
 assert.equal(await opening.evaluate(()=>localStorage.getItem('rekenhuis_v1')),null);
 assert.doesNotMatch(await opening.locator('#storage-status').textContent(),/bewaard/);
 await opening.evaluate(()=>window.releaseInitialSave());
 await opening.locator('#storage-status').filter({hasText:'bewaard'}).waitFor({state:'attached'});
 const firstSave=await opening.evaluate(()=>localStorage.getItem('rekenhuis_v1'));assert.notEqual(firstSave,null);
 await opening.reload();await opening.locator('#storage-status').filter({hasText:'bewaard'}).waitFor({state:'attached'});
 assert.equal(await opening.evaluate(()=>localStorage.getItem('rekenhuis_v1')),firstSave);
 await startup.close();console.log('Opstart: munten vóór eerste opslag, bevestigde save en bytegelijk herstel zonder vaste wachttijd');
 for(const width of [375,390,430,768,1280]){
  const context=await browser.newContext({viewport:{width,height:1024},deviceScaleFactor:width===1280?1:2,hasTouch:width!==1280,acceptDownloads:true});const pg=await context.newPage();
  pg.on('pageerror',e=>failures.push(e.message));pg.on('response',r=>{if(r.status()>=400)failures.push(r.status()+' '+r.url());});pg.on('request',r=>{if(!r.url().startsWith(base+'/')&&!/^(data:|blob:)/.test(r.url()))failures.push('extern '+r.url());});
  await pg.goto(url);await pg.locator('#storage-status').filter({hasText:'bewaard'}).waitFor({state:'attached'});const normal=await pg.evaluate(()=>localStorage.getItem('rekenhuis_v1'));assert.notEqual(normal,null,'Eerste opslag moet klaar zijn vóór de isolatievergelijking');
  await pg.goto(url+'?tuinproef=1');await pg.waitForLoadState('networkidle');assert.equal(await pg.locator('#garden-trial').isVisible(),true);assert.equal(await pg.locator('#world image[href$=".webp"]').count(),8);
  const state=async()=>{await pg.waitForFunction(()=>document.querySelector('main').getAttribute('aria-busy')!=='true');return pg.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);};const initial=await state();assert.equal(initial.inventory.length,8);assert.equal(initial.spentCoins,995);assert.ok(await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  if(out){await fs.mkdir(out,{recursive:true});await pg.locator('#world').screenshot({path:path.join(out,`tuin-${width}.png`)});await pg.screenshot({path:path.join(out,`spelen-${width}.png`),fullPage:true});}
  await pg.locator('#open-shop').click();if(out)await pg.locator('#collection-panel').screenshot({path:path.join(out,`winkel-${width}.png`)});
  const ids=initial.inventory.map(i=>i.catalogId);
  for(const id of ids){
   const before=await state(),price=await pg.locator(`[data-product="${id}"] .shop-price`).textContent();
   const purchase=pg.locator(`[data-product="${id}"] [data-focus="buy:${id}"]`);if(width!==1280)await purchase.tap();else await purchase.click();
   const after=await state();assert.equal(after.coins,before.coins-parseInt(price));const added=after.inventory.at(-1);assert.equal(added.catalogId,id);
   await pg.locator('#shop-place').click();const select=pg.locator(`[data-inventory-id="${added.id}"] button`);if(width!==1280)await select.tap();else await select.click();
   const details=pg.locator('.coordinate-details');if(!await details.evaluate(el=>el.open))await details.locator('summary').click();await pg.locator('#tile-x').fill('20');await pg.locator('#tile-y').fill('20');await pg.locator('#coordinates button').click();assert.deepEqual((await state()).inventory.at(-1).placement,{roomId:'outdoors',x:15,y:15,rotation:0});
   for(let r=1;r<=4;r++){await pg.locator('#rotate').click();assert.equal((await state()).inventory.at(-1).placement.rotation,r%4);}
   await pg.locator('#tile-x').fill('5');await pg.locator('#tile-y').fill('5');await pg.locator('#coordinates button').click();assert.equal((await state()).inventory.at(-1).placement.x,15); // huisbuffer geweigerd
   // Verplaatsen via toetsenbord naar een vrije tegel.
   await pg.locator('#world [data-x="14"][data-y="15"]').focus();await pg.keyboard.press('Enter');assert.equal((await state()).inventory.at(-1).placement.x,14);
   await pg.locator('#store').click();assert.equal((await state()).inventory.at(-1).placement,null);
   await pg.locator('#open-shop').click();
  }
  const done=await state();assert.equal(done.inventory.length,16);await pg.reload();await pg.waitForLoadState('networkidle');assert.deepEqual(await state(),done);
  await pg.getByText('Opslaan',{exact:true}).click();const download=pg.waitForEvent('download');await pg.locator('#export').click();const file=await download;const downloaded=await fs.readFile(await file.path(),'utf8');assert.deepEqual(JSON.parse(downloaded),done);
  // Een oudere backup herstelt de indeling; latere aankopen blijven betaald en opgeborgen.
  const restored=structuredClone(initial);restored.inventory.push(...done.inventory.filter(i=>!initial.inventory.some(old=>old.id===i.id)).map(i=>({...i,placement:null})));restored.spentCoins=done.spentCoins;restored.coins=done.coins;
  await pg.locator('#import').setInputFiles({name:'proef.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(initial))});await pg.locator('#feedback').filter({hasText:'hersteld'}).waitFor();assert.deepEqual(await state(),restored);
  assert.equal(await pg.evaluate(()=>localStorage.getItem('rekenhuis_v1')),normal);
  await pg.goto(url);await pg.waitForLoadState('networkidle');assert.equal(await pg.locator('#world image[href$=".webp"]').count(),0);assert.equal(await pg.evaluate(()=>localStorage.getItem('rekenhuis_v1')),normal);
  await pg.goto(url+'tuinvergelijking.html');await pg.waitForLoadState('networkidle');const trialSave=await pg.evaluate(k=>localStorage.getItem(k),key);
  assert.equal(await pg.locator('.garden-card').count(),8);
  for(let r=0;r<4;r++){await pg.locator('#garden-rotation').selectOption(String(r));await pg.waitForLoadState('networkidle');if(out){for(const id of ids)await pg.locator(`.garden-card[data-catalog="${id}"]`).screenshot({path:path.join(out,`${id}-${r}-${width}.png`)});}}
  if(out)await pg.screenshot({path:path.join(out,`objecten-${width}.png`),fullPage:true});assert.equal(await pg.evaluate(k=>localStorage.getItem(k),key),trialSave);assert.ok(await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await context.close();console.log(`4D ${width}px: acht aankopen, vier rotaties, plaatsing/verplaatsen/opbergen, echte export/import, eigen opslag en 32 aanzichten in orde`);
 }
 const blocked=await browser.newContext({viewport:{width:390,height:844}});await blocked.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('blocked');}}));const pg=await blocked.newPage();pg.on('pageerror',e=>failures.push(e.message));await pg.goto(url+'?tuinproef=1');
 // Zonder opslag is er geen schrijftaak om op te wachten. Networkidle kan
 // uitblijven terwijl alle requests klaar en de UI bruikbaar zijn.
 // Wacht op de echte proef, gereedheid en geladen beelden; behoud alle controles.
 await pg.getByText('Opslaan',{exact:true}).click();
 await require('./wait-garden-ready.cjs')(pg,/geblokkeerd/);
 assert.equal(await pg.locator('#world image[href$=".webp"]').count(),8);assert.match(await pg.locator('#storage-status').textContent(),/geblokkeerd/);const download=pg.waitForEvent('download');await pg.locator('#export').click();await download;await blocked.close();
 assert.deepEqual(failures,[]);console.log('4D: geblokkeerde opslag blijft speelbaar en exporteerbaar');
};
