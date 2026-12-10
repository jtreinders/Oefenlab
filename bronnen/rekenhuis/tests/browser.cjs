// Playwright is uitsluitend ontwikkelgereedschap. Geen afhankelijkheid van de site.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
const path=require('node:path');
const fs=require('node:fs');
const root=path.resolve(__dirname,'../../..');
let server,browser,base,lastPg,serverLog='';
const failures=[];
async function main(){
 await require('./browser-permanent-bonus.cjs')();
 await require('./browser-landgoed-kwaliteit.cjs')();
 // De algemene browsertests volgen het actuele opslagcontract; migratietests pinnen de historische schema’s.
 const {newGame}=await import(path.join(root,'site/wiskunde/rekenhuis/storage.mjs'));
 const schemaVersion=newGame().schemaVersion;
 const serve="import http.server,functools,sys;http.server.ThreadingHTTPServer.request_queue_size=128;http.server.test(HandlerClass=functools.partial(http.server.SimpleHTTPRequestHandler,directory=sys.argv[1]),ServerClass=http.server.ThreadingHTTPServer,port=0,bind='127.0.0.1')";
 server=spawn(process.env.PYTHON||'python',['-u','-c',serve,path.join(root,'site')],{stdio:['ignore','pipe','pipe']});
 server.stderr.on('data',c=>{serverLog=(serverLog+c).slice(-4000);});
 await new Promise((resolve,reject)=>{let output='';const timeout=setTimeout(()=>reject(Error('Server start niet: '+output)),10000);server.once('error',reject);server.once('exit',code=>{clearTimeout(timeout);reject(Error('Server gestopt '+code+' '+output));});server.stderr.on('data',c=>{output=(output+c).slice(-2000);});server.stdout.on('data',c=>{output+=c;const match=output.match(/port (\d+)/);if(match){base='http://127.0.0.1:'+match[1];clearTimeout(timeout);resolve();}});});
 browser=await chromium.launch(process.env.REKENHUIS_BROWSER?{executablePath:process.env.REKENHUIS_BROWSER}:{});
 const state=async pg=>{await pg.waitForFunction(()=>document.querySelector('main').getAttribute('aria-busy')!=='true');return pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')));};
 async function feedback(pg,pattern){await pg.locator('#feedback').filter({hasText:pattern}).waitFor();}
 async function page(width,{touch=false,blocked=false,own=true,fixture=null,reduced=false,trial=false,treeTrial=false,docent=false}={}){
  const context=await browser.newContext({viewport:{width,height:1000},hasTouch:touch,acceptDownloads:true,reducedMotion:reduced?'reduce':'no-preference'});
  if(blocked)await context.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw Error('blocked');}});});
  if(fixture)await context.addInitScript(value=>{if(!localStorage.getItem('rekenhuis_v1'))localStorage.setItem('rekenhuis_v1',JSON.stringify(value));},fixture);
  const pg=await context.newPage();lastPg=pg;pg.on('pageerror',e=>failures.push(e.message));pg.on('response',r=>{if(r.status()>=400)failures.push(r.status()+' '+r.url());});pg.on('requestfailed',r=>failures.push('laden mislukt '+r.url()+' '+r.failure()?.errorText));pg.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('data:')&&!r.url().startsWith('blob:'))failures.push('extern '+r.url());});
  const params=new URLSearchParams();
  if(treeTrial)params.set('boomproef','1');else if(trial)params.set('ontwerpproef','1');else if(!own)params.set('voorbeeld','cozy-nature');
  if(docent)params.set('docent','1');
  if(own&&fixture?.design?.estate?.view==='estate'&&!trial&&!treeTrial)params.set('inrichten','tuin');
  await pg.goto(base+'/wiskunde/rekenhuis/?'+params);
  await pg.waitForFunction(()=>document.querySelector('#world .tile,#world [data-house-room]'));
  if(!blocked)await state(pg);
  if(own&&!trial&&!treeTrial)await edit(pg);
  if(own&&(trial||treeTrial)&&await pg.locator('#room-mode').inputValue()!=='own'){await pg.locator('#room-mode').selectOption('own');await state(pg);}
  return {context,pg};
 }
 async function edit(pg){if(await pg.locator('#own-room').getAttribute('aria-expanded')!=='true'){await pg.locator('#own-room').click();await pg.locator('#open-inventory').waitFor();}}
 async function panel(pg,type){
  if(type==='shop'){if(!pg.url().endsWith('#winkel')){await pg.locator('#open-shop').click();await pg.waitForURL(/#winkel$/);}await pg.locator('#shop-panel').waitFor();return;}
  if(pg.url().endsWith('#winkel')){await pg.locator('#shop-place').click();await pg.locator('#inventory-panel').waitFor();return;}
  await edit(pg);
  const button=pg.locator('#open-inventory');if(await button.getAttribute('aria-expanded')!=='true')await button.click();
 }
 async function coordinates(pg,x,y){if(!await pg.locator('.coordinate-details').getAttribute('open')){if(!await pg.locator('#tile-x').isVisible())await pg.locator('.coordinate-details summary').click();}await pg.locator('#tile-x').fill(String(x));await pg.locator('#tile-y').fill(String(y));await pg.getByRole('button',{name:'Plaats op tegel',exact:true}).click();}
 async function buy(pg,name){await panel(pg,'shop');await pg.getByRole('button',{name:'Koop '+name,exact:true}).click();}
 async function choose(pg,name){await panel(pg,'inventory');await pg.getByRole('button',{name,exact:true}).click();}
 async function lab(pg){if(!await pg.locator('#simulate').isVisible())await pg.locator('#test-lab summary').click();}
 async function screenPoint(pg,x,y,z=0){return pg.evaluate(({x,y,z})=>{const svg=document.querySelector('#world'),p=svg.createSVGPoint();p.x=300+(x-y)*40;p.y=100+(x+y)*20-z;const q=p.matrixTransform(document.querySelector('#scene').getScreenCTM());return {x:q.x,y:q.y};},{x,y,z});}
 async function drag(pg,from,to,touch){await pg.locator('#world').scrollIntoViewIfNeeded();const a=await screenPoint(pg,...from),b=await screenPoint(pg,...to);if(touch){const cdp=await pg.context().newCDPSession(pg);await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:a.x,y:a.y,id:1}]});for(let i=1;i<=6;i++)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:a.x+(b.x-a.x)*i/6,y:a.y+(b.y-a.y)*i/6,id:1}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}else{await pg.mouse.move(a.x,a.y);await pg.mouse.down();await pg.mouse.move(b.x,b.y,{steps:6});await pg.mouse.up();}}
 {const {context,pg}=await page(390,{touch:true});await pg.locator('#open-shop').tap();await pg.getByRole('button',{name:'Koop Plant',exact:true}).tap();await pg.waitForTimeout(250);assert.equal((await state(pg)).coins,21);assert.equal((await state(pg)).inventory.length,1);await pg.getByRole('button',{name:'Koop Plant',exact:true}).tap();await pg.waitForTimeout(250);assert.equal((await state(pg)).coins,17);assert.equal((await state(pg)).inventory.length,2);await context.close();console.log('Touchknoppen: elke tik koopt precies één voorwerp');}
 {
  const {context,pg}=await page(1280);
  await panel(pg,'shop');
  const plant=pg.getByRole('button',{name:'Koop Plant',exact:true});
  await plant.focus();
  await pg.keyboard.down('Enter');
  const afterFirst=await state(pg);
  assert.equal(afterFirst.coins,21);
  await pg.keyboard.down('Enter'); // Playwright stuurt dezelfde toets nu met repeat=true.
  await pg.keyboard.up('Enter');
  assert.deepEqual(await state(pg),afterFirst);
  await pg.keyboard.press('Enter');
  assert.equal((await state(pg)).coins,17);
  assert.equal((await state(pg)).inventory.length,2);
  await context.close();
  console.log('Enter ingedrukt: één betaling; een nieuwe toetsaanslag koopt een tweede plant');
 }
 for(const width of [390,768,1280]){
  const {context,pg}=await page(width,{touch:width!==1280,docent:true});assert.equal((await state(pg)).coins,25);assert.ok(await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.ok(await pg.locator('.huis-bovenbalk').getByRole('link',{name:'Terug naar Rekenen',exact:true}).isVisible());
  await pg.getByText('Boosters',{exact:true}).click();await pg.getByRole('button',{name:'Activeer ×2-booster (1)',exact:true}).click();await lab(pg);await pg.getByRole('button',{name:'Simuleer 10 sommen',exact:true}).click();assert.equal((await state(pg)).coins,75);assert.equal((await state(pg)).earnedCoins,50);await pg.locator('#repeat').click();await feedback(pg,/al beloond/);assert.equal((await state(pg)).coins,75);
  await buy(pg,'Bureau');await choose(pg,'Bureau · opgeborgen');await coordinates(pg,1,1);assert.equal((await state(pg)).inventory[0].placement.x,0);await pg.locator('#rotate').click();assert.equal((await state(pg)).inventory[0].placement.rotation,1);
  await buy(pg,'Plant');await choose(pg,'Plant · opgeborgen');await coordinates(pg,1,1);await feedback(pg,/past.*niet/);assert.equal((await state(pg)).inventory[1].placement,null);await coordinates(pg,4,4);
  await pg.getByRole('button',{name:'Vloertegel 3, 3',exact:true}).focus();await pg.keyboard.press('ArrowRight');await pg.keyboard.press('ArrowDown');await pg.keyboard.press('Enter');assert.equal((await state(pg)).inventory[1].placement.x,3);assert.equal((await state(pg)).inventory[1].placement.y,3);
  await pg.locator('#store').focus();await pg.keyboard.press('Enter');assert.equal((await state(pg)).inventory[1].placement,null);await choose(pg,'Plant · opgeborgen');await pg.getByRole('button',{name:'Vloertegel 5, 5',exact:true}).focus();await pg.keyboard.press('Enter');
  const snapshot=await state(pg);await pg.reload();await pg.waitForFunction(()=>document.querySelectorAll('#world .tile').length>0||document.querySelectorAll('[data-house-room]').length>0);assert.deepEqual(await state(pg),snapshot);
  await pg.getByText('Opslaan',{exact:true}).click();const promise=pg.waitForEvent('download');await pg.locator('#export').click();const download=await promise,exported=fs.readFileSync(await download.path(),'utf8');assert.deepEqual(JSON.parse(exported),snapshot);
  await pg.locator('#import').setInputFiles({name:'bad.json',mimeType:'application/json',buffer:Buffer.from('{"schemaVersion":999}')});await feedback(pg,/Import mislukt/);assert.deepEqual(await state(pg),snapshot);await lab(pg);await pg.locator('#simulate button').click();await feedback(pg,/Reeks verwerkt/);const beforeRestore=await state(pg);await pg.locator('#import').setInputFiles({name:'saved.json',mimeType:'application/json',buffer:Buffer.from(exported)});await feedback(pg,/hersteld/);const restored=await state(pg);assert.equal(restored.receipts.length,beforeRestore.receipts.length);assert.equal(restored.coins,beforeRestore.coins);Object.assign(snapshot,restored);
  const {simulate}=await import(require('node:url').pathToFileURL(path.join(root,'site/wiskunde/rekenhuis/results.mjs'))),buffer=Buffer.from(JSON.stringify(simulate({correct:8,relation:'above',mastery:true})));await pg.locator('#result-import').setInputFiles({name:'result.json',mimeType:'application/json',buffer});await feedback(pg,/Reeks verwerkt/);const after=await state(pg);assert.equal(after.coins,snapshot.coins+49);await pg.reload();await pg.locator('#result-import').setInputFiles({name:'result.json',mimeType:'application/json',buffer});await feedback(pg,/al beloond/);assert.deepEqual(await state(pg),after);await context.close();console.log(width+'px: fase-1-regressies, munten, toetsenbord, export/import en herstel in orde');
 }
 for(const width of [390,768,1280]){
  const touch=width!==1280,{context,pg}=await page(width,{touch});await buy(pg,'Plant');await choose(pg,'Plant · opgeborgen');await coordinates(pg,2,2);if(await pg.locator('#collection-panel').isVisible())await pg.locator('#close-panel').click();await pg.locator('#cancel').click();
  await drag(pg,[1.5,1.5,45],[3.5,3.5,45],touch);await pg.waitForFunction(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')).inventory[0].placement.x===3);assert.equal((await state(pg)).inventory[0].placement.y,3);
  const before=(await state(pg)).inventory;await drag(pg,[3.5,3.5,45],[6.5,6.5,45],touch);await feedback(pg,/past.*niet/);assert.deepEqual((await state(pg)).inventory,before);
  if(touch)await pg.locator('#rotate').tap();else await pg.locator('#rotate').click();await pg.waitForFunction(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')).inventory[0].placement.rotation===1);assert.equal((await state(pg)).inventory[0].placement.rotation,1);
  await pg.locator('#camera-mode').click();await drag(pg,[1,3,0],[2,3,0],touch);assert.notEqual((await state(pg)).design.cameras.own.x,0);assert.equal((await state(pg)).inventory[0].placement.x,3);
  if(touch){await pg.locator('#world').scrollIntoViewIfNeeded();const rect=await pg.locator('#world').boundingBox(),cx=rect.x+rect.width/2,cy=rect.y+rect.height/2,cdp=await context.newCDPSession(pg);const old=(await state(pg)).design.cameras.own.zoom;await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:cx-30,y:cy,id:1},{x:cx+30,y:cy,id:2}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:cx-65,y:cy,id:1},{x:cx+65,y:cy,id:2}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});assert.ok((await state(pg)).design.cameras.own.zoom>old);assert.equal((await state(pg)).inventory[0].placement.x,3);}
  await pg.locator('#camera-reset').click();assert.deepEqual((await state(pg)).design.cameras.own,{x:0,y:0,zoom:1});await pg.locator('#store').click();assert.equal((await state(pg)).inventory[0].placement,null);await context.close();console.log(width+'px: echt '+(touch?'touch':'muis')+'-slepen, ongeldige drop, draaien, camera en opbergen in orde');
 }
 {const {context,pg}=await page(1280,{own:false});assert.equal(await pg.locator('#world [data-instance]').count(),10);assert.equal(await pg.locator('.grid-visible').count(),0);
  await pg.locator('#room-style').selectOption('hardcore-gaming');assert.equal(await pg.locator('#world [data-instance]').count(),10);assert.equal((await state(pg)).coins,25);await panel(pg,'shop');await pg.locator('#filter-style').selectOption('hardcore-gaming');assert.equal(await pg.locator('#shop .product').count(),16);assert.equal(await pg.getByRole('button',{name:'Koop Rood L-vormig gaminghoekbureau',exact:true}).isVisible(),true);await pg.locator('#shop-categories').getByRole('button',{name:'Gamingapparatuur',exact:true}).click();assert.equal(await pg.locator('#shop .product').count(),4);await pg.locator('#shop-categories').getByRole('button',{name:'Alle voorwerpen',exact:true}).click();await pg.locator('#filter-style').selectOption('all');
  await pg.locator('#close-panel').click();await pg.locator('#room-mode').selectOption('own');await state(pg);await buy(pg,'Plant');await buy(pg,'Gamingstoel');await choose(pg,'Plant · opgeborgen');await coordinates(pg,1,1);await choose(pg,'Gamingstoel · opgeborgen');await coordinates(pg,4,4);const inventory=(await state(pg)).inventory;await pg.locator('#room-style').selectOption('hardcore-gaming');assert.deepEqual((await state(pg)).inventory,inventory);await pg.reload();assert.deepEqual((await state(pg)).inventory,inventory);assert.equal((await state(pg)).design.style,'hardcore-gaming');await context.close();console.log('Stijlfilters, twee collecties combineren en herstel zonder munt-/objectverlies in orde');}
 {const fixture=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/phase1.json'),'utf8')),{context,pg}=await page(768,{fixture});const migrated=await state(pg);assert.equal(migrated.schemaVersion,schemaVersion);for(const k of Object.keys(fixture).filter(k=>!['schemaVersion','world'].includes(k)))assert.deepEqual(migrated[k],fixture[k]);for(const list of ['plots','floors','rooms'])for(const r of fixture.world[list])for(const k of Object.keys(r))assert.deepEqual(migrated.world[list].find(x=>x.id===r.id)[k],r[k]);assert.equal(migrated.design.mode,'own');await pg.reload();assert.deepEqual(await state(pg),migrated);await pg.locator('#import').setInputFiles({name:'fase1.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(fixture))});await feedback(pg,/hersteld/);assert.deepEqual(await state(pg),migrated);await context.close();console.log('Werkelijke fase-1-JSON via localStorage: alles behouden, ook actieve ×3-booster');}
 {
  const {context,pg}=await page(1280);
  await buy(pg,'Plant');
  await buy(pg,'Plant');
  await panel(pg,'inventory');
  await pg.getByRole('button',{name:'Plant 2 · opgeborgen',exact:true}).focus();
  await pg.keyboard.press('Space');
  const s=await state(pg);
  assert.equal(await pg.locator(':focus').getAttribute('data-focus'),'inventory:'+s.inventory[1].id);
  await pg.keyboard.press('Space');
  await pg.getByRole('button',{name:'Vloertegel 3, 3',exact:true}).focus();
  await pg.keyboard.press('Enter');
  const placed=await state(pg);
  assert.equal(placed.inventory[0].placement,null);
  assert.equal(placed.inventory[1].placement.x,2);
  assert.equal(await pg.locator(':focus').getAttribute('aria-label'),'Vloertegel 3, 3');
  assert.ok(await pg.locator('.tile-focus-outline').isVisible());
  await pg.locator('#rotate').focus();
  await pg.keyboard.press('Enter');
  assert.equal((await state(pg)).inventory[1].placement.rotation,1);
  assert.equal(await pg.locator(':focus').getAttribute('id'),'rotate');
  await pg.locator('#camera-mode').focus();
  await pg.keyboard.press('Space');
  await pg.keyboard.press('ArrowRight');
  assert.equal((await state(pg)).design.cameras.own.x,48);
  assert.equal(await pg.locator(':focus').getAttribute('id'),'camera-mode');
  await context.close();
  console.log('Gelijke meubels hebben eigen namen; toetsenbordfocus blijft na plaatsen en draaien');
 }
 {
  const {buy:buyItem}=await import('../../../site/wiskunde/rekenhuis/shop.mjs');
  const {placeOutdoor}=await import('../../../site/wiskunde/rekenhuis/estate.mjs');
  const fixture=newGame();
  const plant=buyItem(fixture,'plant','gekozen-plant');
  const path=buyItem(fixture,'garden-path','gekozen-pad');
  placeOutdoor(fixture,path,8,8,1);
  const {context,pg}=await page(1280,{fixture});
  await choose(pg,'Plant · opgeborgen');
  await pg.locator('#view-estate').click();
  await state(pg);
  const gardenItem=pg.getByRole('button',{name:/^Tuinpad, /});
  await gardenItem.focus();
  await pg.keyboard.press('Space');
  assert.equal(await gardenItem.getAttribute('aria-pressed'),'true');
  await pg.locator('#view-house').click();
  await state(pg);
  await panel(pg,'inventory');
  const plantChoice=pg.locator(`[data-focus="inventory:${plant}"]`);
  assert.equal(await plantChoice.getAttribute('aria-pressed'),'true');
  await panel(pg,'shop');
  await panel(pg,'inventory');
  assert.equal(await plantChoice.getAttribute('aria-pressed'),'true');
  await pg.locator('#view-estate').click();
  const visited=await state(pg);
  assert.equal(await gardenItem.getAttribute('aria-pressed'),'true');
  assert.equal(await pg.locator('#selection').textContent(),'Tuinpad gekozen · 90°');
  assert.deepEqual(visited.inventory,fixture.inventory);
  assert.equal(visited.coins,fixture.coins);
  await context.close();
  console.log('Kamer, winkel en tuin herstellen de objectkeuze zonder inventaris of saldo te wijzigen');
 }
 {const {context,pg}=await page(390,{touch:true,blocked:true,docent:true});await lab(pg);await pg.locator('#simulate button').click();await feedback(pg,/Beloning niet verwerkt/);assert.equal(await pg.locator('#coins').textContent(),'25');await pg.getByText('Opslaan',{exact:true}).click();const download=pg.waitForEvent('download');await pg.locator('#export').click();await download;await context.close();console.log('Geblokkeerde opslag: geen onbevestigde beloning, exporteren blijft werken');}
 {const {context,pg}=await page(1280,{docent:true});const other=await context.newPage();await other.goto(base+'/wiskunde/rekenhuis/?docent=1');await lab(other);await other.locator('#simulate button').click();await feedback(pg,/ander tabblad/);await lab(pg);await pg.locator('#simulate button').click();await feedback(pg,/ander tabblad/);assert.equal((await state(pg)).coins,55);await context.close();console.log('Gelijktijdig tabblad overschrijft geen voortgang');}
 {const {context,pg}=await page(1280,{own:false,reduced:true});await pg.locator('[data-catalog="lamp"]').focus();await pg.keyboard.press('Enter');await pg.locator('#power').click();assert.equal((await state(pg)).design.examples['cozy-nature'].find(i=>i.catalogId==='lamp').powered,false);await pg.locator('#power').click();await state(pg);assert.equal(await pg.locator('[data-catalog="lamp"] .light-glow').evaluate(el=>getComputedStyle(el).animationName),'none');await pg.getByText('Opslaan',{exact:true}).click();await pg.locator('#pause-motion').click();assert.equal((await state(pg)).design.paused,true);await context.close();console.log('Verlichting, pauze en reduced motion');}
 {const {context,pg}=await page(1280);const timing=await pg.evaluate(async()=>{const {newGame}=await import('./storage.mjs'),{renderScene}=await import('./renderer.mjs');const s=newGame();s.inventory=Array.from({length:36},(_,i)=>({id:'perf-'+i,catalogId:i%2?'chair':'gaming-chair',placement:{roomId:'room-1',x:i%6,y:Math.floor(i/6),rotation:i%4}}));const start=performance.now();for(let i=0;i<10;i++)renderScene(document.querySelector('#world'),s,{style:'cozy-nature',camera:{x:0,y:0,zoom:1}});return performance.now()-start;});assert.ok(timing<2000,'36 meubels × 10 renders te traag: '+timing);console.log('36 geplaatste meubels × 10 renders: '+Math.round(timing)+' ms');await context.close();}
 await require('./browser-phase3.cjs')({page,state,buy,choose,coordinates,feedback,drag});
 await require('./browser-phase4.cjs')({page,state,buy,choose,coordinates,feedback,drag});
 await require('./browser-visual-quality.cjs')({page,state,buy,choose,coordinates,feedback,drag});
 await require('./browser-tree-quality.cjs')({page,state,buy,coordinates,feedback,drag});
 await require('./browser-tree-review.cjs')({page,state});
 await require('./browser-garden-quality.cjs')({browser,base,failures});
 if(process.env.REKENHUIS_SCREENSHOT_DIR){const dir=process.env.REKENHUIS_SCREENSHOT_DIR;fs.mkdirSync(dir,{recursive:true});const {context,pg}=await page(1440,{own:false});for(const [style,name]of [['cozy-nature','cozy-nature'],['hardcore-gaming','hardcore-gaming']]){await pg.locator('#room-mode').selectOption(style);await pg.waitForLoadState('networkidle');await pg.waitForTimeout(500);await pg.locator('.studio').screenshot({path:path.join(dir,name+'.png')});}await pg.locator('#open-shop').click();await pg.waitForLoadState('networkidle');await pg.waitForTimeout(500);await pg.locator('.studio').screenshot({path:path.join(dir,'winkel.png')});await pg.setViewportSize({width:390,height:1000});await pg.screenshot({path:path.join(dir,'telefoon.png'),fullPage:true});await context.close();}
 assert.deepEqual(failures,[]);console.log('Geen JavaScript-fouten, ontbrekende bronnen of externe verzoeken.');
}
main().catch(async e=>{console.error(e);console.error('Browserdiagnose:',failures);console.error('Testserver:',serverLog);if(lastPg&&!lastPg.isClosed())console.error(await lastPg.evaluate(()=>({feedback:document.querySelector('#feedback')?.textContent,selection:document.querySelector('#selection')?.textContent,inventory:JSON.parse(localStorage.getItem('rekenhuis_v1'))?.inventory})).catch(()=>null));process.exitCode=1;}).finally(async()=>{await browser?.close();server?.kill();});
