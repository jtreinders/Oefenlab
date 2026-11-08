// Gerichte acceptatie van beide schaalrepresentaties; geen volledige browsermatrix.
const {chromium}=require('playwright');
const {spawn}=require('node:child_process');
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
(async()=>{
 const root=path.resolve(__dirname,'../../../..');
 const server=spawn('python3',['-u','-m','http.server','8251','--bind','127.0.0.1','--directory',root]);
 let browser;
 try{
  await new Promise((resolve,reject)=>{server.stdout.once('data',resolve);server.once('error',reject);server.once('exit',()=>reject(Error('Server gestopt')));});
  const {generate,publicQuestion}=await import(pathToFileURL(path.join(root,'bronnen/rekenlab/bouwronde4h/index.mjs')));
  const {solve}=await import(pathToFileURL(path.join(root,'bronnen/rekenlab/bouwronde4h/tests/orakel.mjs')));
  browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
  let cases=0;const errors=[];
  for(const width of [390,1280])for(const variant of ['wijzer','verschoven']){
   const page=await browser.newPage({viewport:{width,height:900}});
   page.on('pageerror',e=>errors.push(e.message));
   page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:8251/'))errors.push('Extern verzoek');});
   page.on('response',r=>{if(r.status()>=400)errors.push('HTTP '+r.status());});
   await page.goto(`http://127.0.0.1:8251/bronnen/rekenlab/bouwronde4h/?task=1:${variant}`);
   await page.locator('svg path').waitFor();
   const q=generate({tier:1,variant,seed:17}),answer=solve(publicQuestion(q));
   assert.equal(await page.locator('svg line').count(),q.data.scale.count+1);
   await page.locator('#route').focus();await page.keyboard.press('ArrowDown');await page.keyboard.press('Tab');
   await page.locator('#visual ul').waitFor();
   const rows=await page.locator('#visual li').allTextContents();
   assert.equal(rows.length,q.data.scale.count+1);assert.equal(rows.filter(x=>x.includes('hier staat')).length,1);
   assert.equal(rows.filter(x=>!x.includes('zonder getallabel')).length,3);
   const cdp=await page.context().newCDPSession(page);
   const tree=await cdp.send('Accessibility.getFullAXTree');
   assert.ok(JSON.stringify(tree).includes('Schaalstreepjes van laag naar hoog'));
   assert.ok(JSON.stringify(tree).includes('hier staat de wijzer'));
   await page.locator('[name=step]').fill(answer.step);await page.locator('[name=value]').fill(answer.value);
   await page.locator('#answer button[type=submit]').focus();await page.keyboard.press('Enter');
   await page.locator('#feedback').filter({hasText:'Alle onderdelen zijn juist'}).waitFor();
   assert.match(await page.locator('#first').innerText(),/visual \+ sequential/);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await page.screenshot({path:`/tmp/rekenlab-schaal-${variant}-${width}.png`,fullPage:true});
   cases++;await page.close();
  }
  assert.deepEqual(errors,[]);console.log(JSON.stringify({cases,widths:[390,1280],errors}));
 }finally{if(browser)await browser.close();server.kill();}
})().catch(e=>{console.error(e);process.exitCode=1;});
