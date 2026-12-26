const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const startServer = require('./browser-server.cjs');

const port = 8135;
const lab = `http://127.0.0.1:${port}/wiskunde/rekenlab/`;

async function probe(browser, width) {
 const page = await browser.newPage({viewport:{width,height:900}});
 const errors = [];
 page.on('pageerror', error => errors.push(error.message));
 try {
  await page.goto(lab);
  await page.locator('#start-diagnostic').click();
  await page.locator('#answer').fill('999999');
  await page.locator('#answer').press('Enter');
  await page.locator('#next').waitFor();
  await page.locator('#abort').click();
  const result = page.locator('#diagnostic-result-text');
  await result.filter({hasText:'0 van 1 in één keer goed zonder hulp'}).waitFor();
  assert.match(await result.innerText(), /geen rekenniveau vastgesteld/);
  const advice = page.locator('#diagnostic-evidence ol li').first();
  assert.match(await advice.innerText(), /Rekenen met tafels.*1 fout/);
  await page.locator('#diagnostic-target summary').click();
  const examples = page.locator('#diagnostic-examples');
  assert.equal(await examples.locator('a').count(),0);
  const school = page.locator('#diagnostic-school');
  await school.selectOption('vmbo');
  await examples.filter({hasText:'voor 2F'}).waitFor();
  assert.equal(await examples.locator('a').count(),4);
  await school.selectOption('havo-vwo');
  await examples.filter({hasText:'voor 1S'}).waitFor();
  assert.equal(await examples.locator('a').count(),4);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await advice.getByRole('link').click();
  await page.locator('#start:enabled').waitFor();
  assert.equal(await page.locator('#skill').inputValue(),'a.mul');
  assert.deepEqual(errors,[]);
 } finally {
  await page.close();
 }
}

async function run() {
 const server = startServer(port);
 let browser;
 try {
  for (let i=0; i<80; i++) {
   try { if ((await fetch(lab)).ok) break; } catch {}
   await new Promise(resolve => setTimeout(resolve,100));
  }
  browser = await chromium.launch(process.env.REKENLAB_BROWSER ? {executablePath:process.env.REKENLAB_BROWSER} : {});
  for (const width of [390,1280]) await probe(browser,width);
  console.log('Startadvies en oefenrichtdoelen werken in Chromium op 390 en 1280 px.');
 } finally {
  await browser?.close();
  server.kill();
 }
}
run().catch(error => { console.error(error); process.exitCode=1; });
