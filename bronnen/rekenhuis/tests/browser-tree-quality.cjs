const assert=require('node:assert/strict'),{pathToFileURL}=require('node:url'),path=require('node:path');
module.exports=async function({page,state,coordinates,drag,feedback,buy}){
 const {treeReviewState}=await import(pathToFileURL(path.resolve(__dirname,'../../../site/wiskunde/rekenhuis/tree-review.mjs')));
 const {refreshProgression}=await import(pathToFileURL(path.resolve(__dirname,'../../../site/wiskunde/rekenhuis/progression.mjs')));
 for(const width of [390,768,1280]){
  const fixture=treeReviewState();
  // Rechtstreekse modelaankopen moeten net als browsertransacties albumclaims verwerken.
  refreshProgression(fixture);assert.deepEqual(fixture.progression.setAwards.map(a=>a.setId),['reading']);
  const {context,pg}=await page(width,{fixture,touch:width!==1280,treeTrial:true});
  assert.equal(await pg.locator('#tree-trial').isVisible(),true);assert.equal(await pg.locator('#world image[data-tree-quality]').count(),4);assert.deepEqual(await state(pg),fixture);
  await pg.locator('#open-inventory').click();await pg.getByRole('button',{name:'Boom · in het landgoed',exact:true}).first().click();
  if(await pg.locator('#collection-panel').isVisible())await pg.locator('#close-panel').click();
  for(let r=1;r<=4;r++){await pg.locator('#rotate').click();assert.equal((await state(pg)).inventory.find(i=>i.id==='review-tree-0').placement.rotation,r%4);assert.match(await pg.locator('[data-instance="review-tree-0"] image').getAttribute('href'),new RegExp('tree-quality/garden-tree-'+r%4+'\\.webp$'));}
  await coordinates(pg,1,1);assert.equal((await state(pg)).inventory.find(i=>i.id==='review-tree-0').placement.x,-4);
  await pg.locator('#cancel').click();await drag(pg,[-3,-3,80],[0,-3,80],width!==1280);assert.equal((await state(pg)).inventory.find(i=>i.id==='review-tree-0').placement.x,-1);
  const beforeInvalid=(await state(pg)).inventory.find(i=>i.id==='review-tree-0').placement;await coordinates(pg,6,6);await feedback(pg,/past.*niet/);assert.deepEqual((await state(pg)).inventory.find(i=>i.id==='review-tree-0').placement,beforeInvalid);
  await pg.locator('#store').click();assert.equal((await state(pg)).inventory.find(i=>i.id==='review-tree-0').placement,null);
  await pg.locator('#open-inventory').click();await pg.getByRole('button',{name:'Boom · opgeborgen',exact:true}).click();await pg.getByRole('button',{name:'Buitentegel 1, 1',exact:true}).focus();await pg.keyboard.press('ArrowRight');await pg.keyboard.press('Enter');assert.equal((await state(pg)).inventory.find(i=>i.id==='review-tree-0').placement.x,-3);
  await buy(pg,'Boom');assert.match(await pg.locator('[data-product="garden-tree"] image').getAttribute('href'),/tree-quality/);
  await pg.getByText('Opslaan',{exact:true}).click();const saved=await state(pg),download=pg.waitForEvent('download');await pg.locator('#export').click();const fs=require('node:fs'),bytes=fs.readFileSync(await(await download).path());assert.deepEqual(JSON.parse(bytes),saved);await pg.reload();assert.deepEqual(await state(pg),saved);await pg.getByText('Opslaan',{exact:true}).click();await pg.locator('#import').setInputFiles({name:'boomproef.json',mimeType:'application/json',buffer:bytes});await feedback(pg,/hersteld/);assert.deepEqual(await state(pg),saved);
  if(new URL(pg.url()).searchParams.has('boomkandidaat')){await pg.locator('#tree-trial a[href="./"]').click();await pg.waitForURL(url=>!url.searchParams.has('boomkandidaat'));}else await require('./navigation-trial-exit.cjs')(pg,'#tree-trial a[href="./"]',state,saved);await pg.locator('#world .tile').first().waitFor();assert.equal(await pg.locator('#world image[data-tree-quality]').count(),0);assert.deepEqual(await state(pg),saved);assert.ok(await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await context.close();console.log('4C '+width+'px: vier aanzichten, touch/muis, toetsenbord, overlap, winkel, opbergen en opslag/export/import zonder gegevenswijziging');
 }
};
