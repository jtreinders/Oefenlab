// Testafhankelijkheid alleen voor ontwikkeling; het spel laadt geen pakketten.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
const path=require('node:path');
const root=path.resolve(__dirname,'../../..'),base='http://127.0.0.1:8101';
let server,browser;
async function main(){
 server=spawn(process.env.PYTHON||'python',['-m','http.server','8101','--bind','127.0.0.1','--directory',path.join(root,'site')],{stdio:'ignore'});
 await new Promise((resolve,reject)=>{const start=Date.now();async function probe(){try{if((await fetch(base+'/wiskunde/rekenhuis/')).ok)return resolve();}catch{}if(Date.now()-start>10000)return reject(Error('Server start niet'));setTimeout(probe,100);}probe();});
 browser=await chromium.launch(process.env.REKENHUIS_BROWSER?{executablePath:process.env.REKENHUIS_BROWSER}:{});
 const failures=[];
 async function page(width,touch=false,blocked=false){const context=await browser.newContext({viewport:{width,height:1000},hasTouch:touch,acceptDownloads:true});if(blocked)await context.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw Error('blocked');}});});const pg=await context.newPage();pg.on('pageerror',e=>failures.push(e.message));pg.on('response',r=>{if(r.status()>=400)failures.push('HTTP '+r.status()+' '+r.url());});pg.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('blob:')&&!r.url().startsWith('data:'))failures.push('extern '+r.url());});await pg.goto(base+'/wiskunde/rekenhuis/');await pg.locator('#shop button').first().waitFor();return {context,pg};}
 const state=pg=>pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')));
 async function feedback(pg,pattern){await pg.locator('#feedback').filter({hasText:pattern}).waitFor();assert.match(await pg.locator('#feedback').innerText(),pattern);}
 for(const width of [390,768,1280]){
  const {context,pg}=await page(width,width===390);assert.equal(await pg.locator('#coins').textContent(),'25');assert.ok(await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.ok((await pg.locator('a').allTextContents()).some(t=>/Alle onderdelen/.test(t)));
  await pg.getByRole('button',{name:'Activeer ×2-booster (1)',exact:true}).click();await pg.getByRole('button',{name:'Simuleer 10 sommen',exact:true}).click();assert.equal((await state(pg)).coins,75);assert.equal((await state(pg)).earnedCoins,50);await pg.locator('#repeat').click();await feedback(pg,/al beloond/);assert.equal((await state(pg)).coins,75);
  await pg.getByRole('button',{name:'Koop Bureau',exact:true}).click();await pg.getByRole('button',{name:'Bureau · opgeborgen',exact:true}).click();
  const tile=pg.getByRole('button',{name:'Vloertegel 1, 1',exact:true});if(width===390)await tile.tap();else await tile.click();assert.deepEqual((await state(pg)).inventory[0].placement,{roomId:'room-1',x:0,y:0,rotation:0});
  await pg.locator('#rotate').click();assert.equal((await state(pg)).inventory[0].placement.rotation,1);
  await pg.getByRole('button',{name:'Koop Plant',exact:true}).click();await pg.getByRole('button',{name:'Plant · opgeborgen',exact:true}).click();await pg.getByRole('button',{name:'Vloertegel 1, 1',exact:true}).click();await feedback(pg,/past.*niet/);assert.equal((await state(pg)).inventory[1].placement,null);
  await pg.locator('#tile-x').fill('4');await pg.locator('#tile-y').fill('4');await pg.getByRole('button',{name:'Plaats op tegel',exact:true}).click();assert.equal((await state(pg)).inventory[1].placement.x,3);
  // Alleen toetsenbord vanaf vloertegel: bewegen en plaatsen.
  await pg.getByRole('button',{name:'Vloertegel 3, 3',exact:true}).focus();await pg.keyboard.press('ArrowRight');await pg.keyboard.press('ArrowDown');await pg.keyboard.press('Enter');assert.equal((await state(pg)).inventory[1].placement.x,3);assert.equal((await state(pg)).inventory[1].placement.y,3);
  await pg.locator('#store').focus();await pg.keyboard.press('Enter');assert.equal((await state(pg)).inventory[1].placement,null);
  await pg.getByRole('button',{name:'Plant · opgeborgen',exact:true}).focus();await pg.keyboard.press('Space');await pg.getByRole('button',{name:'Vloertegel 5, 5',exact:true}).focus();await pg.keyboard.press('Enter');
  const snapshot=await state(pg);await pg.reload();assert.deepEqual(await state(pg),snapshot);
  const downloadPromise=pg.waitForEvent('download');await pg.locator('#export').click();const download=await downloadPromise;const fs=require('node:fs');const exported=fs.readFileSync(await download.path(),'utf8');assert.deepEqual(JSON.parse(exported),snapshot);
  await pg.locator('#import').setInputFiles({name:'bad.json',mimeType:'application/json',buffer:Buffer.from('{"schemaVersion":999}')});await feedback(pg,/Import mislukt/);assert.deepEqual(await state(pg),snapshot);
  await pg.locator('#simulate button').click();assert.notEqual((await state(pg)).coins,snapshot.coins);await pg.locator('#import').setInputFiles({name:'saved.json',mimeType:'application/json',buffer:Buffer.from(exported)});await feedback(pg,/hersteld/);assert.deepEqual(await state(pg),snapshot);
  const {simulate}=await import(require('node:url').pathToFileURL(path.join(root,'site/wiskunde/rekenhuis/results.mjs')));const result=simulate({correct:8,relation:'above',mastery:true}),buffer=Buffer.from(JSON.stringify(result));await pg.locator('#result-import').setInputFiles({name:'result.json',mimeType:'application/json',buffer});await feedback(pg,/Reeks verwerkt/);const after=await state(pg);assert.equal(after.coins,snapshot.coins+49);await pg.reload();await pg.locator('#result-import').setInputFiles({name:'result.json',mimeType:'application/json',buffer});await feedback(pg,/al beloond/);assert.deepEqual(await state(pg),after);
  if(process.env.REKENHUIS_SCREENSHOT_DIR){await pg.screenshot({path:path.join(process.env.REKENHUIS_SCREENSHOT_DIR,`rekenhuis-${width}.png`),fullPage:true});if(width===1280)await pg.locator('#world').screenshot({path:path.join(process.env.REKENHUIS_SCREENSHOT_DIR,'kamer.png')});}
  await context.close();console.log(`${width}px: muis/touch, toetsenbord, muntregels, plaatsing, export/import en herladen in orde`);
 }
 {const {context,pg}=await page(390,true,true);assert.match(await pg.locator('#storage-status').innerText(),/geblokkeerd/);await pg.getByRole('button',{name:'Simuleer 10 sommen',exact:true}).click();assert.equal(await pg.locator('#coins').textContent(),'55');const promise=pg.waitForEvent('download');await pg.locator('#export').click();await promise;await context.close();console.log('Geblokkeerde opslag: spelen en exporteren in orde');}
 {const {context,pg}=await page(1280);const other=await context.newPage();await other.goto(base+'/wiskunde/rekenhuis/');await other.getByRole('button',{name:'Simuleer 10 sommen',exact:true}).click();await pg.locator('#feedback').filter({hasText:'ander tabblad'}).waitFor();await pg.getByRole('button',{name:'Simuleer 10 sommen',exact:true}).click();await feedback(pg,/ander tabblad/);assert.equal((await state(pg)).coins,55);await context.close();console.log('Gelijktijdig tabblad overschrijft geen voortgang');}
 assert.deepEqual(failures,[]);console.log('Geen JavaScript-fouten, ontbrekende bronnen of externe verzoeken.');
}
main().catch(e=>{console.error(e);process.exitCode=1;}).finally(async()=>{await browser?.close();server?.kill();});
