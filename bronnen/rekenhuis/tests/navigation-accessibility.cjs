const assert=require('node:assert/strict');
module.exports=async function accessibility(browser,base){
 // 1280 CSS-pixels bij 200%/400% browserzoom geven 640/320 CSS-pixels reflow.
 for(const [width,height]of [[640,900],[320,900],[844,390],[390,330]]){
  const ctx=await browser.newContext({viewport:{width,height},hasTouch:true,reducedMotion:'reduce'});
  const pg=await ctx.newPage();
  for(const [route,id]of [['rekenen/start/index.html','start'],['wiskunde/rekenlab/index.html','rekenen'],['wiskunde/rekenhuis/index.html','huis'],['wiskunde/rekenhuis/index.html#winkel','winkel'],['wiskunde/rekenhuis/album.html','album']]){
   await pg.goto(base+'/'+route);await pg.locator('.spel-nav').waitFor();
   if(id==='rekenen')await pg.waitForFunction(()=>!document.querySelector('#start').disabled);
   assert(await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`${width}×${height} ${id} reflow`);
   assert.equal(await pg.getByRole('navigation',{name:'Reken & Bouw',exact:true}).count(),1);
   assert.equal(await pg.locator('.spel-nav [aria-current=page]').getAttribute('data-bestemming'),id);
   for(const link of await pg.locator('.spel-nav a').all())assert((await link.boundingBox()).height>=44);
   await pg.locator('.spel-header button').focus();await pg.keyboard.press('Enter');
   assert.equal(await pg.locator('.spel-help>h2').evaluate(e=>e===document.activeElement),true);
   await pg.locator('.spel-help>button').focus();await pg.keyboard.press('Enter');
   if(width<760)assert(await pg.evaluate(()=>parseFloat(getComputedStyle(document.body).paddingBottom)>=document.querySelector('.spel-nav').getBoundingClientRect().height));
  }
  if(width===390){
   await pg.goto(base+'/wiskunde/rekenlab/index.html');await pg.waitForFunction(()=>!document.querySelector('#start').disabled);
   await pg.locator('#skill').selectOption('a.mul');await pg.locator('#start').click();await pg.locator('#answer').fill('123');
   const raw=await pg.evaluate(()=>localStorage.getItem('rekenlab_v1'));
   const newTab=ctx.waitForEvent('page');await pg.locator('.spel-nav [data-bestemming=huis]').click({modifiers:['Control']});
   const other=await newTab;await other.waitForLoadState();assert.equal(await pg.locator('#answer').inputValue(),'123');assert.equal(await pg.evaluate(()=>localStorage.getItem('rekenlab_v1')),raw);assert.equal(await pg.locator('dialog[open]').count(),0);await other.close();
   for(const selector of ['#answer','#check']){
    await pg.locator(selector).focus();await pg.locator(selector).scrollIntoViewIfNeeded();
    const box=await pg.locator(selector).boundingBox(),nav=await pg.locator('.spel-nav').boundingBox();
    assert(box.y+box.height<=nav.y+1,selector+' bereikbaar bij verkleinde toetsenbordviewport');
   }
  }
  await ctx.close();
 }
 console.log('200%/400% reflow, landscape, verkleinde toetsenbordviewport, labels, actieve bestemming en focus OK');
};
