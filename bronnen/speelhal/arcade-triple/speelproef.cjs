const assert=require('node:assert/strict');
const {chromium,devices}=require('playwright');
const origin=process.env.SITE||'http://127.0.0.1:8754';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--no-sandbox']});
 try{
 for(const mobile of [false,true]){
   const page=await browser.newPage(mobile?devices['iPhone 13']:{viewport:{width:1280,height:950}});
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   for(const game of ['vonkenfabriek','2048-turbo']){
     await page.goto(origin+'/speelhal/');
     await page.locator('#kast-'+game+' a.munt').click();
     await page.waitForURL('**/speelhal/'+game+'/');
     assert.equal(await page.locator('meta[name=robots]').getAttribute('content'),'noindex,nofollow');
     assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
     if(game==='vonkenfabriek'){
       await page.locator('#primary').click();
       assert.equal(await page.locator('#pause').isEnabled(),true);
       if(mobile)await page.locator('[data-key=jump]').tap();
       else await page.keyboard.press('Space');
       if(!mobile&&process.env.VANG_KAST)await page.locator('#game').screenshot({path:process.env.VANG_KAST+'/vonkenfabriek.png'});
       await page.locator('#pause').click();
       assert.equal(await page.locator('#over').isVisible(),true);
     }else{
       for(const [key,dir] of [['ArrowLeft','left'],['ArrowDown','down'],['ArrowRight','right'],['ArrowUp','up'],['ArrowLeft','left'],['ArrowDown','down'],['ArrowRight','right']]){
        if(mobile)await page.locator('[data-dir='+dir+']').tap();else await page.keyboard.press(key);
        await page.waitForTimeout(140);
       }
       assert.ok(await page.locator('#tiles > *').count()>2);
       if(!mobile&&process.env.VANG_KAST)await page.locator('#field').screenshot({path:process.env.VANG_KAST+'/2048-turbo.png'});
       const score=await page.locator('#score').innerText();
       await page.reload();assert.equal(await page.locator('#score').innerText(),score);
     }
     await page.getByRole('link',{name:'Speelhal',exact:true}).click();
     await page.waitForURL('**/speelhal/');
   }
   assert.deepEqual(errors,[]);
 }
 console.log('PASS both hall entries, gameplay, return, desktop keyboard and iPhone-emulated touch');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
