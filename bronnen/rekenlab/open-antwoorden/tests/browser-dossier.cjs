const {chromium}=require('playwright');const {spawn}=require('node:child_process');const assert=require('node:assert/strict');const fs=require('node:fs');
(async()=>{const server=spawn('python3',['-u','-m','http.server','8252','--bind','127.0.0.1','--directory',process.cwd()]);let browser;const errors=[];let cases=0;
 try{await new Promise((ok,no)=>{server.stdout.once('data',ok);server.once('error',no);});browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
 for(const width of [390,1280]){const context=await browser.newContext({viewport:{width,height:900}}),page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(r.url());});page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:8252/'))errors.push(r.url());});
 const base='http://127.0.0.1:8252/bronnen/rekenlab/';await page.goto(base+'bouwronde4i/?task=beste');
 const q=await import('../../bouwronde4i/instrumenten.mjs').then(m=>m.generate({seed:17,variant:'beste'}));
 for(const [key,value]of Object.entries(q.expected)){const field=page.locator(`[name="${key}"]`);if(key.endsWith('Margin'))await field.fill(value);else await field.selectOption(value);}
 await page.locator('#answer button[type=submit]').focus();await page.keyboard.press('Enter');await page.locator('#feedback').filter({hasText:'Alle criteria juist'}).waitFor();cases++;
 await page.goto(base+'open-antwoorden/');for(const [id,value]of Object.entries({value:'200','ref-value':'1,8',count:'1,1',explanation:'De deur is iets hoger dan een persoon.'}))await page.locator('#'+id).fill(value);
 for(const [id,value]of Object.entries({unit:'cm',reference:'persoon','ref-unit':'m'}))await page.locator('#'+id).selectOption(value);
 await page.locator('#answer button[type=submit]').focus();await page.keyboard.press('Enter');await page.locator('#hint').click();
 for(const c of ['eenheid','referentie','aannamen','samenhang','conclusie'])await page.locator('#rating-'+c).selectOption('voldoende');await page.locator('#comment').fill('Versiegebonden docentnotitie.');await page.locator('#teacher button').click();
 const event=page.waitForEvent('download');await page.locator('#download').click();const file=await (await event).path(),raw=JSON.parse(fs.readFileSync(file,'utf8'));assert.equal(raw.attempts[0].helped,false);assert.ok(raw.events.some(e=>e.kind==='hint'));assert.ok(raw.events.some(e=>e.kind==='feedback'));
 await page.reload();assert.equal(await page.locator('#value').inputValue(),'200');assert.match(await page.locator('#response').innerText(),/Versiegebonden docentnotitie/);assert.match(await page.locator('#response').innerText(),/Ongeverifieerde/);assert.ok(await page.locator('#hint-text').innerText());
 await page.locator('#upload').setInputFiles(file);await page.locator('#import-feedback').filter({hasText:'al lokale antwoorden'}).waitFor();
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await page.screenshot({path:`/tmp/rekenlab-dossier-${width}.png`,fullPage:true});
 await page.evaluate(()=>localStorage.clear());await page.reload();await page.locator('#upload').setInputFiles(file);await page.locator('#import-feedback').filter({hasText:'Lokaal dossier geopend'}).waitFor();assert.match(await page.locator('#response').innerText(),/Ongeverifieerde/);
 await page.locator('#upload').setInputFiles({name:'fout.json',mimeType:'application/json',buffer:Buffer.from('{')});await page.locator('#import-feedback').filter({hasText:'niet geladen'}).waitFor();assert.match(await page.locator('#response').innerText(),/Versiegebonden docentnotitie/);
 await page.evaluate(()=>localStorage.setItem('rekenlab_open_antwoorden_v1','{'));await page.reload();await page.locator('#import-feedback').filter({hasText:'niet overschreven'}).waitFor();await page.locator('#value').fill('9');assert.equal(await page.evaluate(()=>localStorage.getItem('rekenlab_open_antwoorden_v1')),'{');cases+=4;await context.close();
 }
 assert.deepEqual(errors,[]);console.log(JSON.stringify({cases,widths:[390,1280],errors}));
 }finally{if(browser)await browser.close();server.kill();}
})().catch(e=>{console.error(e);process.exitCode=1;});
