const assert=require('node:assert/strict');
module.exports=async function routes(browser,base){
 const destinations=[['start','rekenen/start/index.html'],['rekenen','wiskunde/rekenlab/index.html'],['huis','wiskunde/rekenhuis/index.html'],['winkel','wiskunde/rekenhuis/index.html#winkel'],['album','wiskunde/rekenhuis/album.html']];
 const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true});const pg=await ctx.newPage();
 for(const [source,path]of destinations){
  await pg.goto(base+'/'+path);await pg.locator('.spel-nav').waitFor();
  await pg.evaluate(()=>window.__samePage='ongewijzigd');await pg.locator('.spel-nav [data-bestemming='+source+']').tap();assert.equal(await pg.evaluate(()=>window.__samePage),'ongewijzigd','Actieve omgeving herlaadt niet');
  for(const [target,targetPath]of destinations){
   if(source===target)continue;
   await pg.locator('.spel-nav [data-bestemming='+target+']').tap();await pg.waitForURL(base+'/'+targetPath);await pg.locator('.spel-nav').waitFor();assert.equal(await pg.locator('.spel-nav [aria-current]').getAttribute('data-bestemming'),target);
   await pg.goBack();await pg.locator('.spel-nav').waitFor();assert.equal(await pg.locator('.spel-nav [aria-current]').getAttribute('data-bestemming'),source);
  }
 }
 await pg.goto(base+'/wiskunde/rekenhuis/index.html');await pg.locator('.spel-header button').click();
 await pg.locator('.spel-nav [data-bestemming=winkel]').tap();await pg.locator('.spel-help').waitFor({state:'hidden'});
 await pg.locator('.spel-header button').click();assert.match(await pg.locator('.spel-help').innerText(),/Spaar munten/);await pg.locator('.spel-help>button').click();
 await ctx.close();console.log('Alle 25 bestemmingcombinaties: touch, actieve pagina zonder reload en browserterugkeer OK');
};
