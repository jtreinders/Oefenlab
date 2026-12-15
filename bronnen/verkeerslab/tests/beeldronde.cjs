// Start in site/: python3 -m http.server 8765
// node bronnen/verkeerslab/tests/beeldronde.cjs [poort]
const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const port = process.argv[2] || 8765;
const url = `http://127.0.0.1:${port}/natuurkunde/verkeerslab.html`;
(async () => {
 const browser = await chromium.launch(process.env.VERKEERSLAB_CHROMIUM ? {executablePath:process.env.VERKEERSLAB_CHROMIUM,args:['--disable-dev-shm-usage','--no-sandbox']} : {});
 try {
  for (const width of [390,1280]) {
   const p = await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
   const errors=[];
   const cdp=await p.context().newCDPSession(p);
   await cdp.send('Runtime.enable');
   cdp.on('Runtime.exceptionThrown', ({exceptionDetails:x})=>errors.push([x.url,x.lineNumber,x.exception?.description||x.text].join(' ')));
   const fail = [];
   p.on('response', r=>{if(r.url().includes('/verkeerslab-beeld/') && !r.ok()) fail.push(r.url())});
   await p.goto(url,{waitUntil:'domcontentloaded'});
   await p.waitForFunction(()=>window.Verkeerslab);
   // Exact dezelfde afstandsbepaling onafhankelijk van wegdek/beeld.
   const ref = await p.evaluate(()=>Verkeerslab.physics.summary(10,5,1));
   assert.deepEqual(ref,{reaction:10,braking:10,total:20,duration:3});
   const byVehicle = {car:'auto',train:'trein',bike:'fietser',runner:'hardloper'};
   for (const [option, sprite] of Object.entries(byVehicle)) {
    await p.locator('#vehicle').selectOption(option);
    await p.locator(`#scene [data-verkeerssprite="${sprite}"]`).waitFor();
    assert.equal(await p.locator('#scene [data-landschap]').count(),1);
   }
   await p.locator('#vehicle').selectOption('car');
   await p.locator('#mode').selectOption('fixed');
   await p.locator('#start').click();
   await p.waitForFunction(()=>Verkeerslab.getResult(),null,{timeout:20000});
   assert.equal(await p.locator('#results').isVisible(),true);
   await p.locator('#reset').click();
   await p.locator('#deel').selectOption('twee');
   await p.waitForFunction(()=>document.querySelectorAll('#scene [data-verkeerssprite="auto"]').length===2);
   await p.locator('#tgo').click();
   assert.match(await p.locator('#tfb').textContent(),/afstand|seconde/);
   await p.locator('#deel').selectOption('apk');
   for (const [value,name] of [['8','droog'],['5.5','nat'],['2.5','sneeuw'],['1','ijzel']]) {
    await p.locator('#aweg').selectOption(value);
    await p.locator(`#scene [data-wegdek="${name}"]`).waitFor();
    await p.waitForFunction(n=>document.querySelector('#vl-wegmateriaal image')?.getAttribute('href')?.endsWith('weg-'+n+'.webp'),name);
    assert.equal((await p.locator('#afb').textContent()).trim(),'');
    assert.equal(await p.locator('#ago').isEnabled(),true);
   }
   await p.locator('#deel').selectOption('botsing');
   await p.locator('#scene [data-crash-kooi]').waitFor();
   assert.equal(await p.locator('[data-dummy]').count(),1);
   assert.equal(await p.locator('[data-gordel]').count(),1);
   assert.equal(await p.locator('[data-airbag]').count(),0);
   await p.locator('#bgo').click();
   assert.equal(await p.locator('[data-airbag]').count(),1);
   assert.equal(await p.locator('[data-kreukelzone="actief"]').count(),1);
   const beschermd=await p.locator('#bres').textContent();
   assert.match(beschermd,/kracht|Kracht/);
   await p.locator('#bgordel').uncheck();
   await p.locator('#bairbag').uncheck();
   await p.locator('#bkreukel').uncheck();
   await p.locator('#bgo').click();
   assert.equal(await p.locator('[data-gordel]').count(),0);
   assert.equal(await p.locator('[data-airbag]').count(),0);
   assert.notEqual(await p.locator('#bres').textContent(),beschermd);
   await p.locator('#deel').selectOption('veilig');
   await p.locator('#vverkeer').selectOption('school');
   await p.locator('#vweer').selectOption('regen');
   await p.locator('#scene [data-landschap="school"]').waitFor();
   await p.locator('#scene [data-wegdek="nat"]').waitFor();
   await p.locator('#vweer').selectOption('ijzel');
   await p.locator('#scene [data-wegdek="ijzel"]').waitFor();
   await p.locator('[data-tab="oefen"]').click();
   await p.locator('[data-start="1"]').click();
   assert.ok(await p.evaluate(()=>Verkeerslab.oefen()));
   await p.locator('[data-tab="uitleg"]').click();
   await p.locator('#wvol').click();
   assert.match(await p.locator('.wstep h3').textContent(),/reactieafstand/);
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth <= innerWidth));
   assert.deepEqual(errors,[]);
   assert.deepEqual(fail,[]);
   await p.close();
   console.log(`PASS ${width}px: 4 onderwerpen, 5 scènes, 4 wegdekken vóór start, botsvarianten, tabs en meting.`);
  }
  const f = await browser.newPage({reducedMotion:'reduce'});
  await f.route('**/verkeerslab-beeld/*.webp', r=>r.abort());
  await f.goto(url,{waitUntil:'domcontentloaded'});
  await f.waitForFunction(()=>window.Verkeerslab);
  await f.locator('#deel').selectOption('apk');
  await f.locator('#aweg').selectOption('1');
  assert.equal(await f.locator('#scene [data-wegdek="ijzel"]').count(),1);
  assert.equal(await f.locator('#scene [data-landschap]').count(),0);
  await f.locator('#deel').selectOption('botsing');
  await f.locator('#bgo').click();
  assert.match(await f.locator('#bres').textContent(),/Kracht/);
  assert.match(await f.locator('#scene').textContent(),/kreukelzone/);
  console.log('PASS geforceerde beeldfout: 2D terugval én werkende uitslag.');
 } finally {await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
