// Zelfstandige proef; geen productiecorrector of Rekenhuis-beloningen.
const {chromium,webkit}=require('playwright');
const {spawn}=require('node:child_process');
const {once}=require('node:events');
const path=require('node:path');
const fs=require('node:fs');
const assert=require('node:assert/strict');
(async()=>{
 const root=path.resolve(__dirname,'../../..'),port=8242,url=`http://127.0.0.1:${port}/bronnen/rekenlab/schatten-prototype/`;
 const server=spawn(process.env.PYTHON||'python3',['-m','http.server',String(port),'--bind','127.0.0.1','--directory',root],{stdio:'ignore'});
 try{
  for(let i=0;i<100;i++){try{if((await fetch(url)).ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}
  let checks=0;const files=path.join(__dirname,'resultaten');fs.mkdirSync(files,{recursive:true});
  for(const [engine,type]of [['chromium',chromium],['webkit',webkit]]){
   const browser=await type.launch({headless:true,...(engine==='chromium'?{executablePath:process.env.REKENLAB_BROWSER||'/usr/bin/chromium',args:['--no-sandbox']}:{} )});
   try{
    for(const width of [375,390,430,768,1280]){
     const page=await browser.newPage({viewport:{width,height:900}}),errors=[];
     page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
     await page.route('**/favicon.ico',r=>r.fulfill({status:204}));
     page.on('request',req=>assert.equal(new URL(req.url()).origin,`http://127.0.0.1:${port}`));
     await page.goto(url);await page.locator('#prompt').waitFor();
     assert.equal(await page.locator('h1').textContent(),'Zelf een schatting maken');
     await page.locator('#value').focus();await page.keyboard.press('Tab');assert.equal(await page.locator('#unit').evaluate(e=>e===document.activeElement),true);
     for(const [id,value,unit]of [['deur','200','cm'],['tafel','1.5','m'],['water','500','g'],['kan','1000','ml'],['gang','7.8','m']]){
      await page.selectOption('#task',id);await page.fill('#value',value);await page.selectOption('#unit',unit);
      await page.selectOption('#reference','custom');await page.fill('#explanation','Ik vergelijk de situatie met een eigen bekende maat. De docent beoordeelt mijn aannames.');
      await page.locator('button[type=submit]').focus();await page.keyboard.press('Enter');
      assert.match(await page.locator('#feedback').textContent(),/past binnen een taakband/);
      assert.match(await page.locator('#first').textContent(),new RegExp(value.replace('.','\\.')));
      await page.click('#hint');assert.equal(await page.locator('#hint-text').isVisible(),true);
      await page.fill('#value','999999');await page.click('button[type=submit]');
      assert.match(await page.locator('#feedback').textContent(),/buiten de taakbanden/);
      assert.match(await page.locator('#first').textContent(),/2 poging/);
      assert.doesNotMatch(await page.locator('#first').textContent(),/999999/);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      checks++;
     }
     // Een verkeerde dimensie krijgt nooit numeriek groen, ook niet bij hetzelfde getal.
     await page.selectOption('#task','deur');await page.fill('#value','2');await page.selectOption('#unit','kg');await page.click('button[type=submit]');assert.match(await page.locator('#feedback').textContent(),/gevraagde grootheid/);
     if(width===390||width===1280)await page.screenshot({path:path.join(files,`${engine}-${width}.png`),fullPage:true});
     for(const input of await page.locator('input,select,textarea').all())assert.ok(await input.evaluate(e=>!!document.querySelector(`label[for="${e.id}"]`)));
     assert.deepEqual(errors,[]);await page.close();console.log('PASS',engine,width);
    }
   }finally{await browser.close();}
  }
  console.log(JSON.stringify({checks,engines:2,widths:[375,390,430,768,1280],passed:true}));
 }finally{server.kill('SIGTERM');await once(server,'exit');}
})().catch(e=>{console.error(e);process.exit(1)});
