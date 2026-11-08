const {chromium}=require('playwright');const {spawn}=require('node:child_process');const assert=require('node:assert/strict');
(async()=>{const server=spawn('python3',['-u','-m','http.server','8254','--bind','127.0.0.1','--directory',process.cwd()]);let browser;const errors=[];let cases=0;
 try{await new Promise((ok,no)=>{server.stdout.once('data',ok);server.once('error',no);});const {definitions,generate,publicQuestion}=await import('../index.mjs'),{solve}=await import('./orakel.mjs');browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
 for(const width of [390,1280]){const page=await browser.newPage({viewport:{width,height:900}});page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push('HTTP '+r.url());});page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:8254/'))errors.push('Extern '+r.url());});
 for(const skillId of Object.keys(definitions))for(const tier of [1,5]){
  await page.goto(`http://127.0.0.1:8254/bronnen/rekenlab/bouwronde4j/?skill=${skillId}&tier=${tier}`);await page.locator('#fields input').first().waitFor();const variant=definitions[skillId].variants[tier===1?0:1];await page.locator('#variant').selectOption(variant);
  const q=generate({skillId,tier,variant,seed:17}),answer=solve(publicQuestion(q));for(const field of q.fields){const input=page.locator(`[name="${field.id}"]`);if(field.kind==='choice')await input.selectOption(answer[field.id]);else await input.fill(answer[field.id]);}
  await page.locator('#answer button[type=submit]').focus();await page.keyboard.press('Enter');await page.locator('#feedback').filter({hasText:'Alle gevraagde uitkomsten kloppen'}).waitFor();assert.match(await page.locator('#first').innerText(),/zelfstandig/);
  for(let i=0;i<3;i++)await page.locator('#hint').click();assert.equal(await page.locator('#hint-text').innerText(),q.hints[2]);await page.locator('#answer button[type=submit]').click();assert.match(await page.locator('#first').innerText(),/zelfstandig/);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));if(skillId==='rk.g.026'&&tier===5)await page.screenshot({path:`/tmp/rekenlab-4j-${width}.png`,fullPage:true});cases++;
 }await page.close();}
 assert.deepEqual(errors,[]);console.log(JSON.stringify({cases,widths:[390,1280],errors}));
 }finally{if(browser)await browser.close();server.kill();}
})().catch(e=>{console.error(e);process.exitCode=1;});
