const assert=require('node:assert/strict');
module.exports=async function delivery(browser,base){
 let completed;
 for(const fail of [false,true]){
  const ctx=await browser.newContext();
  if(completed)await ctx.addInitScript(raw=>{if(!localStorage.getItem('rekenlab_v1'))localStorage.setItem('rekenlab_v1',raw);},completed);
  let frame,arrived;const waiting=new Promise(resolve=>arrived=resolve);
  await ctx.route('**/rekenhuis/ontvangst.html',route=>{frame=route;arrived();});
  const pg=await ctx.newPage();await pg.goto(base+'/wiskunde/rekenlab/index.html');
  if(!completed){
   await pg.waitForFunction(()=>!document.querySelector('#start').disabled);await pg.locator('#skill').selectOption('a.mul');await pg.locator('#start').click();
   // Bewust gekozen eerste antwoorden; de bestaande worker bepaalt de uitkomst.
   for(let n=0;n<10;n++){await pg.locator('#answer').fill('0');await pg.locator('#check').click();await pg.locator('#next').waitFor({state:'visible'});if(n===9){await pg.locator('#answer').fill('12345');await pg.locator('.spel-nav [data-bestemming=album]').click();await pg.locator('dialog[open]').waitFor();await pg.locator('dialog button').first().click();assert.equal(await pg.locator('#answer').inputValue(),'12345');}await pg.locator('#next').click();}
  }
  await waiting;await pg.locator('.spel-nav [data-bestemming=huis]').click();await pg.waitForFunction(()=>document.querySelector('.spel-wachten').textContent.includes('wachten'));assert.match(pg.url(),/rekenlab/);
  if(fail){
   await frame.abort();await pg.locator('#reward-retry').waitFor({state:'visible'});await pg.waitForFunction(()=>!document.querySelector('.spel-wachten').textContent);assert.match(pg.url(),/rekenlab/);
   await pg.locator('.spel-nav [data-bestemming=huis]').click();await pg.locator('dialog[open]').waitFor();assert.match(await pg.locator('dialog p').innerText(),/beloning is niet bevestigd/);assert.equal(await pg.evaluate(()=>document.activeElement.textContent),'Blijven en verder rekenen');await pg.locator('dialog button').first().click();
   assert.equal(await pg.evaluate(()=>localStorage.getItem('rekenhuis_v1')),null);
  }else{
   await frame.continue();await pg.waitForURL('**/rekenhuis/index.html');await pg.locator('#shop .product').first().waitFor({state:'attached'});
   const state=await pg.evaluate(()=>JSON.parse(localStorage.getItem('rekenhuis_v1')));assert.equal(state.receipts.length,1);assert.equal(state.coins,25+state.receipts[0].total);completed=await pg.evaluate(()=>localStorage.getItem('rekenlab_v1'));assert.equal(JSON.parse(completed).session.results.length,10);
  }
  await ctx.close();
 }
 console.log('Ontvangst: vertrek wacht op bevestiging; timeout behoudt retry/export en vereist expliciete verlieskeuze');
};
