const assert = require('node:assert/strict');
const {chromium, webkit, devices} = require('playwright');
const startBrowserServer = require('./browser-server.cjs');

const port = 8127;
const base = `http://127.0.0.1:${port}`;
const lab = base + '/wiskunde/rekenlab/';
const snapshot = page => page.evaluate(() => JSON.parse(localStorage.getItem('rekenlab_v1')));

async function waitForServer() {
 const end = Date.now()+10000;
 while (Date.now()<end) {
  try { if ((await fetch(lab)).ok) return; } catch {}
  await new Promise(resolve => setTimeout(resolve,100));
 }
 throw Error('Testserver start niet');
}

async function smoke(engine, config, finishRepetition=false, finishDiagnostic=false) {
 const context = await engine.newContext(config);
 context.setDefaultTimeout(10000);
 const errors = [];
 context.on('page', page => page.on('pageerror', error => errors.push(error.message)));
 context.on('response', response => {
  if (response.status()>=400 && !response.url().endsWith('/favicon.ico'))
   errors.push(`${response.status()} ${response.url()}`);
 });
 context.on('request', request => {
  if (!request.url().startsWith(base) && !/^(data:|blob:)/.test(request.url()))
   errors.push(`Extern verzoek ${request.url()}`);
 });
 let page = await context.newPage();
 const noOverflow = async () => assert.ok(await page.evaluate(() =>
  document.documentElement.scrollWidth <= document.documentElement.clientWidth));

 try {
  await page.goto(lab);
  await page.locator('#start-diagnostic:enabled').waitFor();
  assert.ok(await page.locator('#start-repetition').isDisabled());
  const back = page.getByRole('link', {name:'Terug naar Rekenen'});
  await back.waitFor();
  assert.ok((await back.getAttribute('href')).endsWith('index.html#vak-rekenen'));
  await noOverflow();

  await page.locator('#start-diagnostic').press('Enter');
  await page.locator('#progress').filter({hasText:'Starttoets'}).waitFor();
  const questionId = (await snapshot(page)).session.pending.questionId;
  await page.locator('#hint').click();
  await page.locator('#feedback').filter({hasText:'!'}).waitFor();
  await page.close();
  // Sluiten en opnieuw openen gebruikt dezelfde browseropslag.
  page = await context.newPage();
  await page.goto(lab);
  await page.locator('#progress').filter({hasText:'Starttoets'}).waitFor();
  assert.equal((await snapshot(page)).session.pending.questionId, questionId);
  assert.equal((await snapshot(page)).session.pending.helped,true);
  await page.locator('#answer').fill('999999');
  await page.locator('#answer').press('Enter');
  await page.locator('#next').waitFor();
  if(finishDiagnostic) {
   const {generate} = await import('../../../site/wiskunde/rekenlab/generators.mjs');
   while ((await snapshot(page)).session.status==='active') {
    await page.locator('#next').click();
    await page.locator('#check').waitFor();
    const question = generate((await snapshot(page)).session.pending);
    if(question.data?.options) await page.locator('[data-choice]').first().click();
    else await page.locator('#answer').fill('999999');
    await page.locator('#check').click();
    await page.locator('#next').waitFor();
   }
   await page.locator('#next').click();
  } else {
   await page.locator('#abort').click();
  }
  await page.getByRole('heading', {name:'Jouw oefenadvies'}).waitFor();
  assert.equal(await page.evaluate(() => localStorage.getItem('rekenhuis_v1')),null);
  const before = await snapshot(page);
  await page.getByRole('link', {name:'Bekijk mijn voortgang en oefentips'}).click();
  await page.getByRole('heading', {name:'Mijn voortgang in Rekenlab'}).waitFor();
  await page.locator('#advice a').first().waitFor();
  assert.ok(await page.evaluate(() =>
   document.documentElement.scrollWidth <= document.documentElement.clientWidth));
  assert.deepEqual(await snapshot(page),before);
  const download = page.waitForEvent('download');
  await page.locator('#progress-export').click();
  assert.equal((await download).suggestedFilename(),'rekenlab-voortgang.json');
  await page.locator('#advice a[href*="vaardigheid=a.mul"]').click();
  await page.locator('#start-repetition:enabled').waitFor();
  assert.equal(await page.locator('#skill').inputValue(),'a.mul');
  await page.locator('#start').click();
  await page.locator('#progress').filter({hasText:'Opgave 1 van 10'}).waitFor();
  assert.equal((await snapshot(page)).session.pending.skillId,'a.mul');
  await page.locator('#abort').click();
  await page.locator('#again').click();
  await page.locator('#start-repetition').click();
  await page.locator('#progress').filter({hasText:'Slim herhalen'}).waitFor();
  if (finishRepetition) {
   const {generate} = await import('../../../site/wiskunde/rekenlab/generators.mjs');
   for (let i=0; i<10; i++) {
    await page.locator('#progress').filter({hasText:`Opgave ${i+1} van 10`}).waitFor();
    const question = generate((await snapshot(page)).session.pending);
    if (i===0) {
     await page.locator('#answer').fill('999999');
     await page.locator('#check').click();
     await page.locator('#next').waitFor();
     await page.locator('#reset').click();
     await page.locator('#feedback').filter({hasText:'Je eerste antwoord blijft voor de voortgang staan'}).waitFor();
    }
    await page.locator('#answer').fill(String(question.answer.value));
    await page.locator('#check').click();
    if (i===0) await page.locator('#feedback').filter({hasText:'Je hebt je antwoord verbeterd'}).waitFor();
    await page.locator('#next').click();
   }
   await page.locator('#reward-status').filter({hasText:'23 munten verdiend'}).waitFor();
   await page.reload();
   await page.locator('#reward-status').filter({hasText:'Je krijgt de munten één keer'}).waitFor();
   const game = await page.evaluate(() => JSON.parse(localStorage.getItem('rekenhuis_v1')));
   assert.equal(game.earnedCoins,23);
   assert.equal(game.receipts.length,1);
   const completed = await snapshot(page);
   assert.equal(completed.session.results[0].correct,false);
   assert.equal(completed.session.improvements[0].result.correct,true);
   await page.locator('#result').getByRole('link',{name:'Bekijk mijn voortgang'}).click();
   await page.getByRole('heading', {name:'Mijn voortgang in Rekenlab'}).waitFor();
   assert.deepEqual(await snapshot(page),completed);
   await noOverflow();
  }
  assert.deepEqual(errors,[]);
 } finally {
  await context.close();
 }
}

async function run() {
 const server = startBrowserServer(port);
 let desktop, tablet;
 try {
  await waitForServer();
  desktop = await chromium.launch(process.env.REKENLAB_BROWSER ? {executablePath:process.env.REKENLAB_BROWSER} : {});
  await smoke(desktop,{viewport:{width:1280,height:900}},false,true);
  await smoke(desktop,{viewport:{width:390,height:844},hasTouch:true},true);
  if (!process.argv.includes('--chromium-only')) {
   tablet = await webkit.launch();
   await smoke(tablet,devices['iPad (gen 7)']);
  }
  console.log('Leerroute geslaagd in Chromium op 1280 en 390 px' + (tablet ? ' en in WebKit met iPad-emulatie.' : '.'));
 } finally {
  await Promise.all([desktop?.close(),tablet?.close()]);
  server.kill();
 }
}
run().catch(error => { console.error(error); process.exitCode=1; });
