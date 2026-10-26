/* Lokale HTTP-server vereist; test juist het verschil met Python's goede MIME-map. */
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH||undefined});
 const base=process.env.LAB_URL||'http://127.0.0.1:8765/natuurkunde/stoffenonderzoekslab/';
 try {
  const page=await browser.newPage();
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  // De live server heeft bij .mjs geen Content-Type. De nieuwe app vraagt geen .mjs.
  let mjs=0;
  await page.route('**/*.mjs',async route=>{
   mjs++;const response=await route.fetch();
   await route.fulfill({response,contentType:'application/octet-stream'});
  });
  await page.goto(base);await page.locator('#activity h3').waitFor();
  assert.equal(await page.locator('#modules button').count(),5);
  assert.equal(await page.locator('#scene2 svg').count(),1);
  await page.locator('#dim3').click();await page.locator('#scene3 canvas').waitFor();
  assert.equal(mjs,0);assert.deepEqual(errors,[]);
  // Zowel ontbrekende hoofdingang als een afhankelijkheid geeft een herstelactie.
  for(const resource of ['app.js','data.js']){
   const broken=await browser.newPage();const uncaught=[];
   broken.on('pageerror',e=>uncaught.push(e.message));
   await broken.route('**/'+resource,r=>r.abort());
   await broken.goto(base);
   await broken.locator('#loadStatus[role="alert"]').waitFor();
   assert.match(await broken.locator('#loadStatus').innerText(),/kon niet worden geladen/);
   assert.equal(await broken.locator('#lab').isVisible(),false);
   assert.equal(await broken.getByRole('button',{name:'Pagina opnieuw laden'}).count(),1);
   assert.deepEqual(uncaught,[]);await broken.close();
  }
  console.log('PASS hosting-MIME, 2D/3D, ontbrekende app/afhankelijkheid en zichtbare laadfout zonder ongecontroleerde fouten');
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
