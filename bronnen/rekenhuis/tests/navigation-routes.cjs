const assert=require('node:assert/strict');
module.exports=async function routes(browser,base){
 const destinations=[['start','rekenen/start/index.html'],['rekenen','wiskunde/rekenlab/index.html'],['huis','wiskunde/rekenhuis/index.html'],['winkel','wiskunde/rekenhuis/index.html#winkel'],['album','wiskunde/rekenhuis/album.html']];
 for(const keyboard of [false,true]){
 const ctx=await browser.newContext({viewport:{width:keyboard?1280:390,height:844},hasTouch:!keyboard});const pg=await ctx.newPage();
 const errors=[];pg.on('pageerror',e=>errors.push(e.message));pg.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
 async function ready(id){
  await pg.locator('.spel-nav [data-bestemming='+id+'][aria-current]').waitFor();
  if(id==='rekenen')await pg.waitForFunction(()=>!document.querySelector('#start').disabled);
  if(id==='huis'||id==='winkel')await pg.waitForFunction(()=>document.querySelector('#world .tile')&&document.querySelector('#storage-status').textContent);
  if(id==='album')await pg.locator('#album-overview h4').first().waitFor();
 }
 async function activate(id){const link=pg.locator('.spel-nav [data-bestemming='+id+']');if(keyboard){await link.focus();await pg.keyboard.press('Enter');}else await link.tap();}
 for(const [source,path]of destinations){
  await pg.goto(base+'/'+path);await ready(source);
  await pg.evaluate(()=>window.__samePage='ongewijzigd');await activate(source);assert.equal(await pg.evaluate(()=>window.__samePage),'ongewijzigd','Actieve omgeving herlaadt niet');
  for(const [target,targetPath]of destinations){
   if(source===target)continue;
   console.log('Navigatie',keyboard?'toetsenbord':'touch',source,'→',target);
   await activate(target);await pg.waitForURL(base+'/'+targetPath);await ready(target);
   // Controleer na de history-commit de echte UI-gereedheid, ook bij bfcache.
   await pg.goBack({waitUntil:'commit'});
   assert.equal(pg.url(),base+'/'+path,source+' ← '+target+' geschiedenis; '+errors.join('; '));
   try{await ready(source);}catch(e){
    console.error('Terugkeerfout',source,'←',target,pg.url(),e.message,errors);
    console.error('Terugkeerdiagnose',await Promise.race([pg.evaluate(()=>({url:location.href,ready:document.readyState,body:document.body.className,active:document.querySelector('.spel-nav [aria-current]')?.dataset.bestemming,nav:!!document.querySelector('.spel-nav'),title:document.title,text:document.body.innerText.slice(0,350)})),new Promise(r=>setTimeout(()=>r('Browsercontext antwoordt niet binnen 5s'),5000))]));
    throw e;
   }
  }
 }
 await pg.goto(base+'/wiskunde/rekenhuis/index.html');await ready('huis');await pg.locator('.spel-header button').click();
 await activate('winkel');await ready('winkel');await pg.locator('.spel-help').waitFor({state:'hidden'});
 await pg.locator('.spel-header button').click();assert.match(await pg.locator('.spel-help').innerText(),/Spaar munten/);await pg.locator('.spel-help>button').click();
 assert.deepEqual(errors,[]);await ctx.close();console.log('Alle 25 bestemmingcombinaties:',keyboard?'toetsenbord':'touch','actieve pagina zonder reload en browserterugkeer OK');
 }
};
