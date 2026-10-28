// 6A-5C: echte winkelbediening op de productie-.js; fixtures via het bestaande model.
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../../..'),base=process.env.REKENHUIS_BASE||'http://127.0.0.1:8000';
const out=process.env.SHOP_OUTPUT||path.join(root,'overdracht/reken-bouw-6a-5c/implementatie/beelden');
const errors=[];
(async()=>{
 const {catalog,rules,building}=await import(path.join(root,'site/wiskunde/rekenhuis/config.mjs'));
 const {estateRules,outdoorProjects}=await import(path.join(root,'site/wiskunde/rekenhuis/estate-config.mjs'));
 const baseline=JSON.parse(fs.readFileSync(path.join(root,'overdracht/reken-bouw-6a-5c/behoud-baseline.json')));
 for(const [key,value]of Object.entries({catalog,boosters:rules.boosters,building,estateRules,outdoorProjects}))assert.deepEqual(JSON.parse(JSON.stringify(value)),baseline[key],key+' baseline');
 for(const p of catalog)for(const view of p.visual.views)assert(fs.existsSync(path.join(root,'site/wiskunde/rekenhuis',view)));
 const {newGame,exportGame}=await import(path.join(root,'site/wiskunde/rekenhuis/storage.mjs'));
 const {buy}=await import(path.join(root,'site/wiskunde/rekenhuis/shop.mjs'));
 const saved=pg=>pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')));
 const ready=pg=>pg.waitForFunction(()=>document.querySelector('#shop .product')&&document.querySelector('main').getAttribute('aria-busy')!=='true');
 fs.mkdirSync(out,{recursive:true});
 for(const engine of process.env.SHOP_WEBKIT?[webkit]:[chromium]){
  const browser=await engine.launch(engine===chromium?{executablePath:process.env.REKENHUIS_BROWSER||'/usr/bin/chromium'}:{});
  async function page(width=1280,{fixture,mode,height=1000}={}){
   const ctx=await browser.newContext({viewport:{width,height},hasTouch:width<760,reducedMotion:'reduce',acceptDownloads:true});
   if(fixture)await ctx.addInitScript(raw=>{if(!localStorage.getItem('rekenhuis_v1'))localStorage.setItem('rekenhuis_v1',raw);},exportGame(fixture));
   if(mode==='blocked')await ctx.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('blocked');}}));
   const pg=await ctx.newPage();pg.setDefaultTimeout(20000);
   pg.on('pageerror',e=>errors.push(e.message));pg.on('response',r=>{if(r.status()>=400&&!pg.__brokenImage)errors.push(r.status()+' '+r.url());});
   pg.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('blob:')&&!r.url().startsWith('data:'))errors.push('extern '+r.url());});
   await pg.goto(base+'/wiskunde/rekenhuis/index.html#winkel');await ready(pg);return {ctx,pg};
  }
  try{
   for(const width of [320,375,390,430,759,760,768,1024,1280,1920]){
    const {ctx,pg}=await page(width);const original=await saved(pg);
    assert(await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),width+' overloop');
    assert.equal(await pg.locator('#shop .product').count(),catalog.filter(p=>p.locations.includes('indoor')).length);
    if(width>=1024){await pg.locator('#shop-categories').getByRole('button',{name:'Planten',exact:true}).focus();await pg.keyboard.press('Enter');}
    else await pg.locator('#filter-category').selectOption('plants');
    assert.equal(await pg.locator('#shop .product').count(),1);
    const preview=pg.getByRole('button',{name:'Plant bekijken',exact:true});await preview.focus();await pg.keyboard.press('Enter');
    assert.equal(await preview.getAttribute('aria-expanded'),'true');assert.match(await pg.locator('#item-preview').innerText(),/4 munten/);
    await pg.getByRole('button',{name:'Details sluiten',exact:true}).click();assert.equal(await preview.evaluate(e=>e===document.activeElement),true);
    assert.deepEqual(await saved(pg),original,'filters/details veranderen save niet');
    if(width>=1024)await pg.locator('#shop-categories').getByRole('button',{name:'Alle voorwerpen',exact:true}).click();else await pg.locator('#filter-category').selectOption('all');
    if([390,768,1280].includes(width))await pg.screenshot({path:path.join(out,engine.name()+'-'+width+'-winkel.png'),fullPage:true});
    const purchase=pg.getByRole('button',{name:'Koop Plant',exact:true});await purchase.focus();await pg.keyboard.press('Enter');
    await pg.locator('#feedback').filter({hasText:/Plant gekocht/}).waitFor();let s=await saved(pg);assert.equal(s.coins,21);assert.equal(s.inventory.length,1);
    assert.equal(await purchase.evaluate(e=>e===document.activeElement),true,'focus na koop');
    assert.match(await pg.locator('[data-product=plant] .owned').innerText(),/In bezit: 1/);assert.match(await pg.locator('#feedback').innerText(),/21 munten/);
    if([390,1280].includes(width)){await pg.locator('[data-product=plant]').scrollIntoViewIfNeeded();await pg.screenshot({path:path.join(out,engine.name()+'-'+width+'-gekocht.png')});}
    await purchase.click();await pg.waitForFunction(()=>document.querySelector('[data-product=plant] .owned').textContent.includes('2'));s=await saved(pg);assert.equal(s.coins,17);assert.equal(s.inventory.length,2);
    await pg.locator('#shop-place').focus();await pg.keyboard.press('Enter');await pg.locator('#inventory-panel').waitFor({state:'visible'});
    assert.equal(await pg.locator('#panel-title').evaluate(e=>e===document.activeElement),true);
    assert.equal(await pg.locator('#inventory [data-inventory-id]').count(),2);assert.equal((await saved(pg)).design.mode,'own');
    if([390,1280].includes(width))await pg.screenshot({path:path.join(out,engine.name()+'-'+width+'-inventaris.png'),fullPage:true});
    await ready(pg);const beforeReload=await saved(pg);await pg.reload();await ready(pg);assert.deepEqual(await saved(pg),beforeReload);assert.equal((await saved(pg)).coins,17);
    await ctx.close();console.log(engine.name(),width,'layout, filters, detail/toetsenbord, twee aankopen, bezit, inventaris en herladen OK');
   }
   // Elk standaardartikel blijft bereikbaar, ook via de tuincontext.
   {const {ctx,pg}=await page();await pg.locator('#shop-context-toggle').click();await pg.waitForFunction(()=>document.querySelector('#shop-context').textContent.includes('Landgoed'));
    const ids=await pg.locator('#shop [data-product]').evaluateAll(es=>es.map(e=>e.dataset.product));assert.deepEqual(ids,catalog.filter(p=>p.locations.includes('outdoor')).map(p=>p.id));
    await pg.screenshot({path:path.join(out,engine.name()+'-1280-tuin.png'),fullPage:true});await ctx.close();}
   for(const balance of [0,3,4]){
    const fixture=newGame();fixture.coins=balance;fixture.spentCoins=25-balance;
    const {ctx,pg}=await page(390,{fixture});const purchase=pg.getByRole('button',{name:'Koop Plant',exact:true}),before=await saved(pg);
    assert.equal(await purchase.isDisabled(),balance<4);assert.match(await pg.locator('[data-product=plant] .shop-availability').innerText(),balance<4?new RegExp('Je mist nog '+(4-balance)):/Beschikbaar/);
    if(balance<4){await pg.locator('[data-product=plant]').scrollIntoViewIfNeeded();await pg.screenshot({path:path.join(out,engine.name()+'-390-tekort-'+balance+'.png')});assert.deepEqual(await saved(pg),before);}
    else{await purchase.click();await pg.waitForFunction(()=>document.querySelector('#coins').textContent==='0');assert.equal((await saved(pg)).inventory.length,1);}
    await ctx.close();
   }
   // Houd dezelfde bestaande lock vast: een tweede DOM-click mag geen tweede koop starten.
   {const {ctx,pg}=await page(390);await pg.evaluate(()=>{const proto=Object.getPrototypeOf(navigator.locks),request=proto.request;Object.defineProperty(proto,'request',{configurable:true,value:function(name,...args){return name==='rekenhuis:save:v1'?new Promise(resolve=>{window.releasePurchase=()=>resolve(request.call(this,name,...args));}):request.call(this,name,...args);}});});
    const b=pg.getByRole('button',{name:'Koop Plant',exact:true});await b.click();await pg.waitForFunction(()=>window.releasePurchase);await b.dispatchEvent('click');assert.equal(await pg.locator('main').getAttribute('aria-busy'),'true');assert(await pg.locator('#shop-progress').isVisible());
    await pg.screenshot({path:path.join(out,engine.name()+'-390-bezig.png')});await pg.evaluate(()=>window.releasePurchase());await pg.locator('#feedback').filter({hasText:/Plant gekocht/}).waitFor();assert.equal((await saved(pg)).inventory.length,1);assert.equal((await saved(pg)).coins,21);await ctx.close();}
   for(const mode of ['quota','silent','readback','stale']){
    const {ctx,pg}=await page(390);const before=await saved(pg);
    await pg.evaluate(mode=>{const set=Storage.prototype.setItem,get=Storage.prototype.getItem;let written=false;Storage.prototype.setItem=function(k,v){if(k==='rekenhuis_v1'){if(mode==='quota')throw Error('quota');if(mode==='silent')return;set.call(this,k,v);written=true;return;}return set.call(this,k,v);};Storage.prototype.getItem=function(k){if(k==='rekenhuis_v1'&&mode==='readback'&&written)throw Error('readback');return get.call(this,k);};if(mode==='stale'){const s=JSON.parse(get.call(localStorage,'rekenhuis_v1'));s.design.paused=true;set.call(localStorage,'rekenhuis_v1',JSON.stringify(s));}},mode);
    await pg.getByRole('button',{name:'Koop Plant',exact:true}).click();await pg.locator('#feedback.error').waitFor();assert(!/Plant gekocht/.test(await pg.locator('#feedback').innerText()));assert.equal(await pg.locator('#coins').innerText(),'25');
    if(['silent','readback'].includes(mode))assert.match(await pg.locator('#feedback').innerText(),/Controleer na herladen.*voordat je opnieuw koopt/);
    if(['quota','silent'].includes(mode))assert.deepEqual(await saved(pg),before);
    if(mode==='readback')await pg.screenshot({path:path.join(out,engine.name()+'-390-opslagfout.png')});
    assert(await pg.locator('#export').isVisible());await ctx.close();
   }
   {const {ctx,pg}=await page(390,{mode:'blocked'});await pg.getByRole('button',{name:'Koop Plant',exact:true}).click();await pg.locator('#feedback').filter({hasText:/Alleen in dit venster/}).waitFor();assert.match(await pg.locator('#feedback').innerText(),/opslaan is niet bevestigd/);assert.equal(await pg.locator('#coins').innerText(),'21');await ctx.close();}
   // De bestaande 1000-grens blijft een koopfout, zonder afschrijving.
   {const fixture=newGame();fixture.inventory=Array.from({length:1000},(_,i)=>({id:'full-'+i,catalogId:'plant',placement:null}));const {ctx,pg}=await page(390,{fixture});const before=await saved(pg);await pg.getByRole('button',{name:'Koop Plant',exact:true}).click();await pg.locator('#feedback.error').waitFor();assert.deepEqual(await saved(pg),before);await ctx.close();}
   // Axe op het hele winkelscherm, incl. beide kolombreuken, landscape en korte viewport.
   for(const [width,height,textZoom]of [[320,900,1],[390,900,1],[760,900,1],[1280,900,1],[844,390,1],[390,330,1],[1280,900,2]]){
    const {ctx,pg}=await page(width,{height});if(textZoom===2)await pg.addStyleTag({content:'html{font-size:200% !important}'});
    assert(await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'reflow '+width+' '+textZoom);
    await pg.addScriptTag({path:process.env.AXE_PATH||require.resolve('axe-core/axe.min.js')});const violations=await pg.evaluate(async()=> (await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})));assert.deepEqual(violations,[]);
    for(const selector of ['#shop-context-toggle','[data-focus="buy:plant"]','#export']){await pg.locator(selector).focus();await pg.locator(selector).scrollIntoViewIfNeeded();const box=await pg.locator(selector).boundingBox(),nav=await pg.locator('.spel-nav').boundingBox();if(width<760)assert(box.y+box.height<=nav.y+1,'navigatie bedekt '+selector);}
    await ctx.close();
   }
   console.log(engine.name(),'baseline/144 beelden, alle artikelen, saldo 0/prijs−1/prijs, busy/dubbeltik, quota/silent/readback/stale/blocked, 1000-grens, axe en zoom/reflow OK');
  }finally{await browser.close();}
 }
 assert.deepEqual(errors,[]);console.log('Geen consolefouten, 404 of externe verzoeken.');
})().catch(e=>{console.error(e);process.exitCode=1;});
