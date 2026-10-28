// Browserbewijs van de bestaande 4C-beelden in de goedgekeurde winkel.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const root=path.resolve(__dirname,'../../..'),base=process.env.REKENHUIS_BASE||'http://127.0.0.1:8000';
const out=path.join(root,'overdracht/boom-4c-integratie/beelden');
(async()=>{
 const {treeReviewState}=await import(path.join(root,'site/wiskunde/rekenhuis/tree-review.mjs'));
 const {refreshProgression}=await import(path.join(root,'site/wiskunde/rekenhuis/progression.mjs'));
 const b=await chromium.launch({executablePath:process.env.REKENHUIS_BROWSER||'/usr/bin/chromium'}),errors=[];fs.mkdirSync(out,{recursive:true});
 try{for(const width of [390,1280]){
  for(const count of [1,4]){
   const fixture=treeReviewState(count);refreshProgression(fixture);
   const c=await b.newContext({viewport:{width,height:1000},hasTouch:width===390,acceptDownloads:true});await c.addInitScript(s=>{if(!localStorage.getItem('rekenhuis_v1'))localStorage.setItem('rekenhuis_v1',JSON.stringify(s));},fixture);
   const p=await c.newPage();p.setDefaultTimeout(15000);p.setDefaultNavigationTimeout(15000);p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});p.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('data:')&&!r.url().startsWith('blob:'))errors.push('extern '+r.url());});
   const ready=async()=>{await p.waitForFunction(()=>document.querySelector('main')?.getAttribute('aria-busy')!=='true');await p.waitForLoadState('networkidle');};
   const saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')));
   const shot=async name=>{await p.screenshot({path:path.join(out,width+'-'+name+'.png'),fullPage:true});assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));};
   await p.goto(base+'/wiskunde/rekenhuis/?boomkandidaat=1');await p.locator('#world image[data-tree-quality]').first().waitFor();await ready();assert.equal(await p.locator('#world image[data-tree-quality]').count(),count);assert.deepEqual(await saved(),fixture);await shot(count===1?'lege-tuin':'ingerichte-tuin');await p.locator('#world').screenshot({path:path.join(out,width+'-'+(count===1?'lege':'ingerichte')+'-tuin-detail.png')});
   if(count===4){await c.close();continue;}
   await p.locator('#open-shop').click();await ready();assert.match(await p.locator('[data-product="garden-tree"] image').getAttribute('href'),/tree-quality/);await shot('winkel-kandidaat');await p.locator('[data-product="garden-tree"]').screenshot({path:path.join(out,width+'-winkel-boom-detail.png')});
   await p.getByRole('button',{name:'Boom bekijken',exact:true}).click();await ready();assert.match(await p.locator('#item-preview image').getAttribute('href'),/tree-quality/);await shot('winkel-detail');
   const before=await saved();console.log(width,'koop');await p.getByRole('button',{name:'Koop Boom',exact:true}).click();await ready();console.log(width,'gekocht');const bought=await saved();assert.equal(bought.coins,before.coins-80);assert.equal(bought.inventory.length,before.inventory.length+1);
   console.log(width,'inventaris');await p.locator('#shop-place').click();await ready();assert.equal(await p.locator('#inventory image[data-tree-quality]').count(),2);await shot('inventaris');
   await p.locator('#close-panel').click();await p.locator('#view-house').click();await ready();await p.locator('#open-shop').click();if(width<1024)await p.locator('#filter-category').selectOption('all');else await p.locator('#shop-categories').getByRole('button',{name:'Alle voorwerpen',exact:true}).click();await ready();
   // Binnenfilters blijven intact; eigendom van beide bomen blijft in de save.
   await p.locator('#shop-place').click();await ready();assert.equal((await saved()).inventory.filter(i=>i.catalogId==='garden-tree').length,2);
   await p.locator('#close-panel').click();await p.locator('#view-estate').click();await ready();await p.locator('#open-shop').click();await ready();
   await p.goto(base+'/wiskunde/rekenhuis/');await ready();await p.locator('#open-shop').click();await ready();assert.match(await p.locator('[data-product="garden-tree"] image').getAttribute('href'),/outdoor/);await shot('winkel-standaard');
   const stable=await saved();await p.goto(base+'/wiskunde/rekenhuis/boomvergelijking.html');await p.locator('.tree-card').first().waitFor();
   for(let r=0;r<4;r++){await p.locator('#tree-rotation').selectOption(String(r));await p.waitForLoadState('networkidle');await shot('vergelijking-'+r);await p.locator('#tree-comparison').screenshot({path:path.join(out,width+'-aanzichten-'+r+'.png')});}
   assert.deepEqual(await saved(),stable);await c.close();
  }
  console.log(width+'px: lege/ingerichte tuin, winkel standaard/kandidaat/detail, koop 80 munten, inventaris buiten/binnen, vier vergelijkingsaanzichten, save intact, geen overloop');
 }
 assert.deepEqual(errors,[]);console.log('Geen consolefouten, 404 of externe verzoeken.');
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
