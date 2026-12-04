const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const startServer = require('../tests/browser-server.cjs');

async function run() {
 const {generate} = await import('../../../site/wiskunde/rekenlab/generators.mjs');
 const {oplossing} = await import('./orakel.mjs');
 const server = startServer(8126);
 const browser = await chromium.launch({executablePath:process.env.REKENLAB_BROWSER});
 try {
  for(const width of [390,1280]) for(const skillId of ['rk.m.001','rk.m.002','rk.m.008']) {
   const page = await browser.newPage({viewport:{width,height:900}});
   const errors = [];
   page.on('pageerror', error => errors.push(error.message));
   await page.goto('http://127.0.0.1:8126/wiskunde/rekenlab/');
   await page.locator('#storage').filter({hasText:/bewaard/}).waitFor();
   await page.locator('#module').selectOption('M');
   await page.locator('#skill').selectOption(skillId);
   await page.locator('[data-tab="free"]').click();
   await page.locator('#start').click();
   await page.locator('#progress:visible').filter({hasText:'Vrij proberen'}).waitFor();
   await page.locator('#hint:visible').click();
   await page.locator('#feedback:visible').waitFor();
   await page.locator('[data-tab="practice"]').click();
   await page.locator('#start').click();
   await page.locator('#prompt:visible').waitFor();
   await page.reload();
   await page.locator('#prompt:visible').waitFor();
   const pending = await page.evaluate(()=>JSON.parse(localStorage.getItem('rekenlab_v1')).session.pending);
   assert.equal(pending.skillId,skillId);
   const q = generate(pending);
   assert.equal(await page.locator('#prompt:visible').innerText(),q.prompt);
   const answer = oplossing(q);
   for(const field of q.data.fields) {
    const control=page.locator('[data-field="'+field.id+'"] :is(input,select):visible');
    if(field.options) await control.selectOption(answer[field.id]);
    else {
     await page.locator('#visual svg:visible').waitFor();
     await control.fill(String(answer[field.id]).replace('.',','));
    }
   }
   await page.locator('#check:visible').press('Enter');
   await page.locator('#feedback:visible').filter({hasText:'✓ Goed'}).waitFor();
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   await page.locator('#next:visible').click();
   await page.locator('#progress:visible').filter({hasText:'Opgave 2'}).waitFor();
   if(skillId==='rk.m.008'){
    // Aanvullende hervatproef voor een hogere tier, na de normale startingang.
    const params={skillId,tier:5,variant:'startwaarde',seed:0};
    let vervolg;
    do {params.seed++;vervolg=generate(params);} while(!oplossing(vervolg).waarde.includes(',') ||
      vervolg.data.meetbeeld.schaal.orientation!==(width===390?'vertical':'horizontal'));
    await page.evaluate(params=>{
     const saved=JSON.parse(localStorage.getItem('rekenlab_v1'));
     Object.assign(saved.session.pending,params);
     localStorage.setItem('rekenlab_v1',JSON.stringify(saved));
    },params);
    await page.reload();
    await page.locator('#visual svg:visible').waitFor();
    const input=page.locator('[data-field="waarde"] input:visible');
    assert.equal(await input.getAttribute('inputmode'),'decimal');
    await input.fill('9999');
    await page.locator('#check:visible').click();
    await page.locator('#feedback:visible').waitFor();
    await input.fill(oplossing(vervolg).waarde);
    await page.locator('#check:visible').click();
    await page.locator('#feedback:visible').filter({hasText:'✓ Goed'}).waitFor();
   }
   assert.deepEqual(errors,[]);
   console.log(width,skillId,'vrij, hint, reeks, hervatten en controleren geslaagd');
   await page.close();
  }
 } finally {await browser.close();server.kill();}
}
run().catch(err=>{console.error(err);process.exitCode=1;});
